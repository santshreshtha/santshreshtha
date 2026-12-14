const { test, expect } = require('@playwright/test');

test('print exact archive count diagnostics without changing archive content', async ({ page }) => {
  await page.goto('/final-abhang.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__santshreshthaArchive3897Rendered === true, { timeout: 120000 });
  await page.waitForFunction(() => {
    const audit = window.__santshreshtha3897Audit;
    const recovery = window.__santshreshthaArchiveRecoveryAudit;
    return audit && recovery && document.querySelectorAll('.approvedCard[data-abhang]').length === recovery.cards;
  }, { timeout: 30000 });

  const report = await page.evaluate(() => {
    const audit = window.__santshreshtha3897Audit;
    const recovery = window.__santshreshthaArchiveRecoveryAudit;
    const raw = [];
    const seen = new Set();
    Object.keys(window).filter(k => k.startsWith('__abhangLocal') && Array.isArray(window[k])).forEach(key => {
      window[key].forEach(item => {
        if (!item || typeof item !== 'object' || seen.has(item)) return;
        seen.add(item);
        const n = Number(item.number);
        if (Number.isFinite(n) && n >= 1) raw.push({ number:n, title:item.title || (item.lines || [])[0] || '', source:item.source || '', global:key });
      });
    });
    const counts = new Map();
    raw.forEach(x => counts.set(x.number, (counts.get(x.number) || 0) + 1));
    return {
      studyRecords:audit.studyRecords,
      studyMissing:audit.missingStudyNumbers,
      duplicateStudyNumbers:audit.duplicateStudyNumbers,
      localUnique:audit.localSourceRecords,
      localRaw:raw.length,
      rawExcess:raw.length - audit.localSourceRecords,
      duplicateLocalNumbers:audit.duplicateLocalNumbers,
      duplicateSourceRecords:audit.duplicateSourceRecords,
      rawRepeatedNumbers:[...counts].filter(([,n]) => n > 1).map(([n,count]) => ({number:n,count,records:raw.filter(x=>x.number===n)})),
      recoveryLocalRecords:recovery.localRecords,
      recoveryLocalMissing:recovery.localMissingNumbers,
      recoveryHiddenUnverified:recovery.hiddenUnverifiedNumbers,
      visibleCards:[...document.querySelectorAll('.approvedCard[data-abhang]')].map(x=>Number(x.dataset.abhang)).sort((a,b)=>a-b),
      cardMissing:audit.missingCardNumbers,
      cardDuplicates:audit.duplicateCardNumbers,
      cardCleanup:audit.duplicateCardCleanup,
      loaderError:audit.loaderError
    };
  });
  console.log('ARCHIVE_COUNT_DIAGNOSTIC_JSON=' + JSON.stringify(report));
  expect(report.loaderError).toBeFalsy();
  expect(report.duplicateStudyNumbers).toEqual([]);
  expect(report.cardDuplicates).toEqual([]);
});
