/* Santshreshtha | 22-part Master Design study for source-collated Tukaram Gatha 4071–4120.
   Sections 1–17 use the approved shared renderer; individualized sections 18–22 are supplied by the local batch asset.
   Source transcription: TransLiteral online Tukaram Gatha 4001–4200; printed critical-edition collation remains pending.
*/
(function(){
"use strict";
const records=window.__abhangLocal40714120||[];
if(records.length!==50||records[0].number!==4071||records[49].number!==4120) throw new Error("Gatha study batch 4071–4120 incomplete");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const extra=window.__abhangExtra40714120||{};
records.forEach(p=>{
 const n=String(p.number);
 extra[n]=window.makeAbhang241340Study(p);
});
window.__abhangExtra40714120=extra;
window.__santshreshthaAbhangStudy40714120Ready=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();
