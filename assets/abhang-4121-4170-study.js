/* Santshreshtha | 22-part Master Design study for source-collated Tukaram Gatha 4121–4170.
   Sections 1–17 use the approved shared renderer; individualized sections 18–22 are supplied by the local batch asset.
   Source transcription: TransLiteral online Tukaram Gatha 4101–4200; printed critical-edition collation remains pending.
*/
(function(){
"use strict";
const records=window.__abhangLocal41214170||[];
if(records.length!==50||records[0].number!==4121||records[49].number!==4170) throw new Error("Gatha study batch 4121–4170 incomplete");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const extra=window.__abhangExtra41214170||{};
records.forEach(p=>{
 const n=String(p.number);
 extra[n]=window.makeAbhang241340Study(p);
});
window.__abhangExtra41214170=extra;
window.__santshreshthaAbhangStudy41214170Ready=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();
