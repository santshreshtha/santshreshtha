/* Santshreshtha | Master Design studies for available source-collated Tukaram Gatha entries in 4221–4270.
   The source batch intentionally withholds 4223–4224 because no verified source text is available in this batch.
   48 extant records are processed; missing source entries are not fabricated.
*/
(function(){
"use strict";
const records=window.__abhangLocal42214270||[];
const expected=[4221,4222,...Array.from({length:46},(_,i)=>4225+i)];
if(records.length!==48||records.some((p,i)=>p.number!==expected[i])) throw new Error("Gatha study batch 4221–4270 has unexpected records");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const extra=window.__abhangExtra42214270||{};
records.forEach(p=>{
 extra[String(p.number)]=window.makeAbhang241340Study(p);
});
window.__abhangExtra42214270=extra;
window.__santshreshthaAbhangStudy42214270Ready=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();
