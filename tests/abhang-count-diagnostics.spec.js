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

test('trace duplicate card insertions before DOM cleanup', async ({ page }) => {
  await page.addInitScript(() => {
    window.__archiveDuplicateInsertions = [];
    const inspect = (parent, node, method) => {
      if (!parent || !parent.classList || !parent.classList.contains('approvedGrid') || !node) return;
      const candidates = node.nodeType === 11 ? [...node.childNodes] : [node];
      for (const candidate of candidates) {
        if (candidate.nodeType !== 1 || !candidate.classList.contains('approvedCard')) continue;
        const number = String(candidate.dataset.abhang || '');
        if (!number) continue;
        if (parent.querySelector('.approvedCard[data-abhang="' + number + '"]')) {
          window.__archiveDuplicateInsertions.push({
            number,
            method,
            stack: new Error('duplicate archive card insertion').stack
          });
        }
      }
    };
    const append = Element.prototype.append;
    Element.prototype.append = function (...nodes) {
      nodes.forEach(node => inspect(this, node, 'append'));
      return append.apply(this, nodes);
    };
    const appendChild = Element.prototype.appendChild;
    Element.prototype.appendChild = function (node) {
      inspect(this, node, 'appendChild');
      return appendChild.call(this, node);
    };
  });

  await page.goto('/final-abhang.html', { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__santshreshthaArchive3897Rendered === true, { timeout: 120000 });
  await page.waitForFunction(() => window.__santshreshtha3897Audit, { timeout: 30000 });

  const trace = await page.evaluate(() => ({
    duplicateInsertions: window.__archiveDuplicateInsertions || [],
    cleanup: window.__santshreshthaDuplicateCardCleanup || null,
    finalCardCount: document.querySelectorAll('.approvedCard[data-abhang]').length,
    auditDuplicates: window.__santshreshtha3897Audit.duplicateCardNumbers
  }));
  console.log('ARCHIVE_DUPLICATE_INSERTION_TRACE=' + JSON.stringify(trace));
  expect(trace.auditDuplicates).toEqual([]);
});
