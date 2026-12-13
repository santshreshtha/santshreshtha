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

  // All study records remain locally available for audit, even when unverified
  // or AI-authored records are deliberately withheld from the historical archive.
  // These serials are explicitly withheld in the local source-batch notes because their text is unavailable or under editorial review. Do not fabricate them to make the count reach 4,583.
  const intentionallyWithheld = [4223, 4224, 4302, 4315, 4325, 4331, 4335, 4338, 4343, 4367, 4413, 4422, 4438, 4439, 4440, 4443, 4454, 4462, 4471, 4476, 4478, 4480, 4481, 4482, 4483, 4487];
  expect(audit.studyRecords, JSON.stringify({ missingStudyNumbers: audit.missingStudyNumbers, duplicateStudyNumbers: audit.duplicateStudyNumbers, localSourceRecords: audit.localSourceRecords, missingLocalNumbers: audit.missingLocalNumbers, duplicateLocalNumbers: audit.duplicateLocalNumbers, loaderError: audit.loaderError })).toBe(4557);
  expect(audit.missingStudyNumbers).toEqual(intentionallyWithheld);
  expect(audit.missingLocalNumbers).toEqual(intentionallyWithheld);
  expect(audit.duplicateStudyNumbers).toEqual([]);
  expect(audit.localSourceRecords).toBeGreaterThan(0);
  
  expect(audit.duplicateLocalNumbers).toEqual([]);
  expect(audit.sectionIssues).toEqual([]);
  expect(audit.duplicateVerseGroups).toEqual([]);
  expect(audit.photoIssues).toEqual([]);
  expect(audit.externalLinkRecords).toEqual([]);
  expect(audit.latinLetterIssues.filter(number => number >= 1751 && number <= 3897)).toEqual([]);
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
