const { test, expect } = require('@playwright/test');

async function openArchive(page) {
  const runtimeErrors = [];
  page.on('pageerror', error => runtimeErrors.push(error.message));
  const dataRequests = [];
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
  return { runtimeErrors, dataRequests };
}

test('4,583 archive cards and the built-in audit are complete', async ({ page }) => {
  const { runtimeErrors, dataRequests } = await openArchive(page);
  const cards = page.locator('.approvedCard[data-abhang]');
  await expect(cards).toHaveCount(4583, { timeout: 120000 });

  const ids = await cards.evaluateAll(nodes => nodes.map(node => Number(node.dataset.abhang)));
  expect(ids).toEqual(Array.from({ length: 4583 }, (_, index) => index + 1));

  const audit = await page.evaluate(() => window.__santshreshtha3897Audit);
  const recovery = await page.evaluate(() => window.__santshreshthaArchiveRecoveryAudit);
  expect(audit, 'the study audit object should be present').toBeTruthy();
  expect(recovery, 'the final card recovery audit should be present').toBeTruthy();
  expect(audit.studyRecords).toBe(4583);
  expect(audit.missingStudyNumbers).toEqual([]);
  expect(audit.duplicateStudyNumbers).toEqual([]);
  expect(audit.localSourceRecords).toBeGreaterThan(0);
  expect(audit.missingLocalNumbers).toEqual([]);
  expect(audit.duplicateLocalNumbers).toEqual([]);
  expect(recovery.cards).toBe(4583);
  expect(recovery.first).toBe(1);
  expect(recovery.last).toBe(4583);
  expect(recovery.sorted).toBe(true);
  expect(recovery.missingCardNumbers).toEqual([]);
  expect(recovery.localMissingNumbers).toEqual([]);
  expect(audit.sectionIssues).toEqual([]);
  expect(audit.duplicateVerseGroups).toEqual([]);
  expect(audit.photoIssues).toEqual([]);
  expect(audit.externalLinkRecords).toEqual([]);
  expect(audit.latinLetterIssues.filter(number => number >= 1751 && number <= 3897)).toEqual([]);
  expect(audit.loaderError).toBeFalsy();
  expect(runtimeErrors).toEqual([]);
  expect(dataRequests).toEqual([]);
});

test('final Abhang study typography stays readable at desktop and mobile widths', async ({ page }) => {
  await openArchive(page);
  await page.locator('.approvedCard[data-abhang="2"]').click();
  const bodyText = page.locator('#detailHost .abhangBody p').first();
  await expect(bodyText).toBeVisible();
  await page.setViewportSize({ width: 1280, height: 900 });
  await expect.poll(() => bodyText.evaluate(el => getComputedStyle(el).fontSize)).toBe('20px');
  await page.setViewportSize({ width: 390, height: 844 });
  await expect.poll(() => bodyText.evaluate(el => getComputedStyle(el).fontSize)).toBe('18px');
});

for (const number of [2, 241, 1572, 1651, 1667, 1673, 1685, 1700, 1701, 1711, 1721, 1739, 1750, 1751, 1763, 1777, 1780, 1790, 1800, 1901, 1923, 1945, 1951, 1965, 1985, 2000, 2001, 2017, 2025, 2036, 2040, 2050, 2051, 2067, 2089, 2100, 2101, 2102, 2110, 2117, 2120, 2130, 2143, 2151, 2164, 2170, 2181, 2301, 2314, 2323, 2330, 2345, 2350, 2451, 2500, 2551, 2601, 2651, 2662, 2673, 2689, 2701, 2713, 2725, 2740, 2751, 2763, 2775, 2790, 2801, 2810, 2825, 2831, 2840, 2851, 2860, 2875, 2888, 2901, 2917, 2935, 2950]) {
  test(`abhang ${number} opens with 22 numbered study sections and no photos`, async ({ page }) => {
    await openArchive(page);
    await page.locator(`.approvedCard[data-abhang="${number}"]`).click();
    await expect(page).toHaveURL(/abhang-detail\.html$/);
    await expect(page.locator('#detailHost .abhangItem')).toBeVisible();
    await expect(page.locator('#detailHost .abhangBody .abhangExtra h2')).toHaveCount(22);
    await expect(page.locator('#detailHost .verse')).not.toContainText(/[A-Za-z]/);
    await expect(page.locator('#detailHost .abhangBody img, #detailHost .abhangBody figure, #detailHost .abhangBody picture')).toHaveCount(0);
  });
}

for (const number of [2151, 2200, 3921, 3971, 4021, 4551, 4583]) {
  test(`archive recovery opens abhang ${number} from its local record`, async ({ page }) => {
    await openArchive(page);
    await page.locator(`.approvedCard[data-abhang="${number}"]`).click();
    await expect(page).toHaveURL(/abhang-detail\.html$/);
    await expect(page.locator('#detailHost .abhangItem')).toBeVisible();
    await expect(page.locator('#detailHost .verse')).toBeVisible();
  });
}
