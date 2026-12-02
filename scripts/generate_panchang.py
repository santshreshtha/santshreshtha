"""Generate a verified daily Panchang snapshot for Umarga, Maharashtra.

The calculation is performed locally in the GitHub Actions runner by the
open-source Vedic Panchang engine. No API key or public runtime service is used.
"""
from __future__ import annotations

import json
import subprocess
import sys
import time
import urllib.error
import urllib.request
from datetime import datetime
from pathlib import Path
from zoneinfo import ZoneInfo

HOST = "127.0.0.1"
PORT = 8765
BASE_URL = f"http://{HOST}:{PORT}"
LATITUDE = 17.83841
LONGITUDE = 76.62331
TIMEZONE = "Asia/Kolkata"
PROFILE = "maharashtrian-smarta"
OUTPUT = Path("panchang/umarga.json")


def wait_for_server(process: subprocess.Popen[str]) -> None:
    for _ in range(60):
        if process.poll() is not None:
            raise RuntimeError("Panchang calculation service stopped before becoming ready.")
        try:
            with urllib.request.urlopen(f"{BASE_URL}/health", timeout=2) as response:
                if response.status == 200:
                    return
        except (OSError, urllib.error.URLError):
            time.sleep(1)
    raise TimeoutError("Panchang calculation service did not become ready.")


def main() -> None:
    today = datetime.now(ZoneInfo(TIMEZONE)).date().isoformat()
    process = subprocess.Popen(
        [
            sys.executable, "-m", "uvicorn", "vedic_panchang.main:app",
            "--host", HOST, "--port", str(PORT),
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.PIPE,
        text=True,
    )
    try:
        wait_for_server(process)
        query = (
            f"{BASE_URL}/v1/panchang/daily?lat={LATITUDE}&lon={LONGITUDE}"
            f"&tz={TIMEZONE}&date={today}&profile={PROFILE}"
        )
        with urllib.request.urlopen(query, timeout=90) as response:
            payload = json.load(response)

        required = ("date", "vara", "masa", "tithi", "year", "sun", "profile", "engine")
        missing = [key for key in required if key not in payload]
        if missing:
            raise ValueError(f"Panchang response is missing required fields: {missing}")
        if payload.get("profile", {}).get("id") != PROFILE:
            raise ValueError("The calculation engine did not apply the Maharashtrian Amanta profile.")
        if payload.get("location", {}).get("timezone") != TIMEZONE:
            raise ValueError("Unexpected timezone in Panchang response.")

        OUTPUT.parent.mkdir(parents=True, exist_ok=True)
        OUTPUT.write_text(
            json.dumps(payload, ensure_ascii=False, indent=2) + "\n",
            encoding="utf-8",
        )
        print(
            f"Generated Panchang for {today}; profile={PROFILE}; "
            f"engine={payload['engine'].get('name')}."
        )
    finally:
        process.terminate()
        try:
            process.wait(timeout=10)
        except subprocess.TimeoutExpired:
            process.kill()
            process.wait(timeout=5)


if __name__ == "__main__":
    main()
