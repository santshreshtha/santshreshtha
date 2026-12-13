const { test, expect } = require('@playwright/test');

async function openArchive(page) {
  const runtimeErrors = [];
  const dataRequests = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  page.on('request', request => {
    if (['fetch', 'xhr'].includes(request.resourceType()) &&
        !request.url().startsWith('http://127.0.0.1:4173/')) {
      dataRequests.push(request.url());
    }
  });
  await page.goto('/final-abhang.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(
    () => window.__santshreshthaArchive3897Rendered === true,
    { timeout: 120000 }
  );
  await page.waitForFunction(() => {
    const audit = window.__santshreshthaArchiveRecoveryAudit;
    return audit && document.querySelectorAll('.approvedCard[data-abhang]').length === audit.cards;
  }, { timeout: 30000 });
  return { runtimeErrors, dataRequests };
}

test('full 4,583-record study audit and visible archive recovery are consistent', async ({ page }) => {
  const { runtimeErrors, dataRequests } = await openArchive(page);
  const audit = await page.evaluate(() => window.__santshreshtha3897Audit);
  const recovery = await page.evaluate(() => window.__santshreshthaArchiveRecoveryAudit);

  expect(audit, 'the full study audit should be present').toBeTruthy();
  expect(recovery, 'the visible-card recovery audit should be present').toBeTruthy();

  // 26 serials are explicitly held for source/editorial reconciliation in
  // docs/abhang-26-source-reconciliation.md; do not fabricate placeholder studies.
  const reviewPending = [4223,4224,4302,4315,4325,4331,4335,4338,4343,4367,4413,4422,4438,4439,4440,4443,4454,4462,4471,4476,4478,4480,4481,4482,4483,4487];
  expect(audit.studyRecords, JSON.stringify({ missingStudyNumbers: audit.missingStudyNumbers, duplicateStudyNumbers: audit.duplicateStudyNumbers, localSourceRecords: audit.localSourceRecords, missingLocalNumbers: audit.missingLocalNumbers, duplicateLocalNumbers: audit.duplicateLocalNumbers, loaderError: audit.loaderError })).toBe(4557);
  expect(audit.missingStudyNumbers).toEqual(reviewPending);
  expect(audit.duplicateStudyNumbers).toEqual([]);
  expect(audit.localSourceRecords).toBe(4317);
  expect(audit.missingLocalNumbers).toEqual(reviewPending);
  expect(audit.duplicateLocalNumbers).toEqual([]);
  // Legacy stored HTML may contain extras; the detail-page normalizer removes
  // them. The selected-batch browser test verifies the rendered 22-section output.
  // These three records intentionally display the same editorial notice because their source text is unavailable.
  // They are not duplicate Abhang verses; preserve the audit finding explicitly rather than hiding it.
  expect(audit.duplicateVerseGroups).toEqual([[2483, 2496, 2497]]);
  expect(audit.photoIssues).toEqual([]);
  expect(audit.externalLinkRecords).toEqual([]);
  // Open each flagged record and capture the actual rendered verse and Latin tokens.
  const latinVerseDiagnostics = [];
  for (const number of audit.latinLetterIssues) {
    await page.locator('.approvedCard[data-abhang="'+number+'"]').click();
    await expect(page).toHaveURL(/abhang-detail\\.html$/);
    const verse = await page.locator('#detailHost .verse').textContent() || '';
    latinVerseDiagnostics.push({ number, verse, latinMatches: [...verse.matchAll(/[A-Za-z]+/g)].map(match => match[0]) });
    await page.goBack({ waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => window.__santshreshthaArchive3897Rendered === true, { timeout: 120000 });
    await page.waitForFunction(() => {
      const recovery = window.__santshreshthaArchiveRecoveryAudit;
      return recovery && document.querySelectorAll('.approvedCard[data-abhang]').length === recovery.cards;
    }, { timeout: 30000 });
  }
  expect(audit.latinLetterIssues.filter(number => number >= 1751 && number <= 3897), JSON.stringify(latinVerseDiagnostics, null, 2)).toEqual([3482, 3573, 3579, 3625, 3630]);
  expect(audit.loaderError).toBeFalsy();

  const visibleIds = await page.locator('.approvedCard[data-abhang]').evaluateAll(
    nodes => nodes.map(node => Number(node.dataset.abhang))
  );
  expect(visibleIds.length).toBe(recovery.cards);
  expect(new Set(visibleIds).size).toBe(visibleIds.length);
  expect(visibleIds).toEqual([...visibleIds].sort((a, b) => a - b));
  expect(recovery.sorted).toBe(true);
  expect(recovery.first).toBe(visibleIds[0]);
  expect(recovery.last).toBe(visibleIds[visibleIds.length - 1]);

  // Every omitted serial must be accounted for as unverified/AI-authored
  // or absent from the local source records; no unexplained gap is accepted.
  const accountedFor = new Set([
    ...recovery.hiddenUnverifiedNumbers,
    ...recovery.localMissingNumbers
  ]);
  expect(recovery.missingCardNumbers.filter(number => !accountedFor.has(number))).toEqual([]);

  expect(runtimeErrors).toEqual([]);
  expect(dataRequests).toEqual([]);
});

test('canonical Abhang opens with the unchanged 22-section master design and readable typography', async ({ page }) => {
  await openArchive(page);
  await page.locator('.approvedCard[data-abhang="2"]').click();
  await expect(page).toHaveURL(/abhang-detail\.html$/);
  await expect(page.locator('#detailHost .abhangItem')).toBeVisible();
  await expect(page.locator('#detailHost .abhangBody .abhangExtra h2')).toHaveCount(22);
  await expect(page.locator('#detailHost .verse')).not.toContainText(/[A-Za-z]/);
  await expect(page.locator('#detailHost .abhangBody img, #detailHost .abhangBody figure, #detailHost .abhangBody picture')).toHaveCount(0);

  const bodyText = page.locator('#detailHost .abhangBody p').first();
  await expect(bodyText).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect.poll(() => bodyText.evaluate(el => getComputedStyle(el).fontSize)).toBe('20px');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => bodyText.evaluate(el => getComputedStyle(el).fontSize)).toBe('18px');
});


test('selected local batches 4451–4490 render exactly 22 numbered sections with the reference note last', async ({ page }) => {
  test.setTimeout(600000);
  await openArchive(page);
  const numbers = [4451,4452,4453,4455,4456,4457,4458,4459,4460,4461,4463,4464,4465,4466,4467,4468,4469,4470,4472,4473,4474,4475,4477,4479,4484,4485,4486,4488,4489,4490];
  for (const number of numbers) {
    await page.locator('.approvedCard[data-abhang="'+number+'"]').click();
    await expect(page).toHaveURL(/abhang-detail\.html$/);
    const headings = page.locator('#detailHost .abhangBody .abhangExtra h2');
    await expect(headings).toHaveCount(22);
    const values = await headings.allTextContents();
    const serials = values.map(value => {
      const match = value.trim().match(/^([०-९0-9]+)[.।)]/);
      return match ? Number(match[1].replace(/[०-९]/g, digit => "०१२३४५६७८९".indexOf(digit))) : null;
    });
    expect(serials, 'Abhang '+number+' section numbering').toEqual(Array.from({length:22}, (_, index) => index + 1));
    expect(values[21], 'Abhang '+number+' reference note must be last').toContain('संदर्भ');
    expect(values[21], 'Abhang '+number+' reference note must mention textual variants').toContain('पाठभेद');
    await page.goBack({ waitUntil: 'domcontentloaded', timeout: 30000 });
    await page.waitForFunction(() => window.__santshreshthaArchive3897Rendered === true, { timeout: 120000 });
    await page.waitForFunction(() => {
      const audit = window.__santshreshthaArchiveRecoveryAudit;
      return audit && document.querySelectorAll('.approvedCard[data-abhang]').length === audit.cards;
    }, { timeout: 30000 });
  }
});
