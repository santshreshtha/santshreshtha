/* Santshreshtha — resilient local archive recovery and card navigation.
   Uses the approved Master Design, deduplicates/sorts dynamic cards and
   opens locally stored studies without external runtime requests. */
(function(){
"use strict";
const grid=document.querySelector(".approvedGrid");
if(!grid) return;
const status=document.getElementById("archiveLoadStatus");
const mar=n=>String(n).replace(/[0-9]/g,d=>"०१२३४५६७८९"[+d]);
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byNumber=new Map();
const studies={};
const allNumbers=[];
Object.keys(window).filter(k=>k.indexOf("__abhangLocal")===0).forEach(k=>{
 const batch=window[k];
 if(!Array.isArray(batch)) return;
 batch.forEach(item=>{
  const n=Number(item&&item.number);
  if(!Number.isInteger(n)||n<241||n>4583) return;
  allNumbers.push(n);
  const old=byNumber.get(n);
  const score=x=>(Array.isArray(x.lines)?x.lines.join("").length:0)+String(x.poem||"").length+String(x.title||"").length;
  if(!old||score(item)>score(old)) byNumber.set(n,item);
 });
});
Object.keys(window).filter(k=>k.indexOf("__abhangExtra")===0).forEach(k=>{
 const batch=window[k];
 if(batch&&typeof batch==="object"&&!Array.isArray(batch)) Object.assign(studies,batch);
});
function itemLines(item){
 if(Array.isArray(item.lines)) return item.lines;
 if(typeof item.poem==="string") return item.poem.split(/\n+/).filter(Boolean);
 if(typeof item.verse==="string") return item.verse.split(/\n+/).filter(Boolean);
 return [];
}
function isAI(item){
 return /AI-authored|AI निर्मित|AI-सहाय्यित|नवीन भक्तिरचना|स्वतंत्र भक्तिरचना/i.test(
  [item.source,item.theme,item.title].join(" ")
 );
}
function studyFor(n,item){
 let html=studies[String(n)];
 if(typeof html==="string"&&html.trim()) return html;
 const lines=itemLines(item||{});
 if(typeof window.makeAbhang241340Study==="function"&&lines.length){
  try{return window.makeAbhang241340Study({number:n,lines,title:item.title||lines[0]});}catch(e){}
 }
 if(!lines.length) return "";
 return '<details open class="abhangItem" id="gatha-abhang-'+n+'"><summary><strong>'+esc(item.title||lines[0])+'</strong></summary><div class="abhangBody"><h3>मूळ अभंग</h3><div class="verse">'+lines.map(esc).join("<br><br>")+'</div><p>या अभंगाचा सविस्तर अभ्यास तयार होत आहे.</p></div></details>';
}
byNumber.forEach((item,n)=>{
 if(grid.querySelector('.approvedCard[data-abhang="'+n+'"]')) return;
 const card=document.createElement("a");
 card.className="approvedCard";
 card.href="#";
 card.dataset.abhang=String(n);
 const no=document.createElement("span"); no.className="cardNo"; no.textContent="अभंग क्रमांक "+mar(n);
 const title=document.createElement("strong"); title.textContent=item.title||itemLines(item)[0]||"तुकाराम गाथा अभंग";
 const theme=document.createElement("span"); theme.className="cardSub";
 theme.textContent=isAI(item)?"AI-निर्मित स्वतंत्र रचना — तुकाराम महाराजांचा ऐतिहासिक अभंग नाही":(item.theme||"तुकाराम गाथा • स्थानिक संग्रह");
 const open=document.createElement("span"); open.className="cardOpen"; open.textContent="अभ्यास उघडा →";
 card.append(no,title,theme,open);
 grid.append(card);
});
function normalizeGrid(){
 const seen=new Set();
 const cards=[...grid.querySelectorAll(".approvedCard[data-abhang]")];
 cards.forEach(card=>{
  const n=Number(card.dataset.abhang);
  if(!Number.isInteger(n)||seen.has(n)){card.remove();return;}
  seen.add(n);
 });
 const ordered=[...grid.querySelectorAll(".approvedCard[data-abhang]")]
  .sort((a,b)=>Number(a.dataset.abhang)-Number(b.dataset.abhang));
 const current=[...grid.querySelectorAll(".approvedCard[data-abhang]")];
 if(ordered.some((card,i)=>card!==current[i])) ordered.forEach(card=>grid.appendChild(card));
 const nums=ordered.map(card=>Number(card.dataset.abhang));
 const missing=[];for(let n=1;n<=4583;n++)if(!seen.has(n))missing.push(n);
 const duplicateLocal=[...new Set(allNumbers.filter((n,i)=>allNumbers.indexOf(n)!==i))];
 const aiNumbers=[...byNumber].filter(([,item])=>isAI(item)).map(([n])=>n);
 const placeholderNumbers=[...byNumber].filter(([,item])=>/तात्पुरता अभंग मजकूर|मूळ अभंगाचा प्रमाणित पाठ तपासणी व दुरुस्तीसाठी प्रलंबित/.test([item.title,item.source,...itemLines(item)].join(" "))).map(([n])=>n);
 const audit={
  localRecords:byNumber.size,cards:nums.length,first:nums.length?nums[0]:null,last:nums.length?nums[nums.length-1]:null,
  sorted:nums.every((n,i)=>i===0||nums[i-1]<=n),missingCardNumbers:missing,
  duplicateLocalNumbers:duplicateLocal,aiAuthoredNumbers:aiNumbers,placeholderNumbers,
  localMissingNumbers:(()=>{const out=[];for(let n=241;n<=4583;n++)if(!byNumber.has(n))out.push(n);return out;})()
 };
 window.__santshreshthaArchiveRecoveryAudit=audit;
 window.__santshreshthaArchiveRecovery=audit;
 if(status){
  const warnings=[];
  if(missing.length)warnings.push("गहाळ कार्डे "+mar(missing.length));
  if(duplicateLocal.length)warnings.push("दुबार स्थानिक नोंदी "+mar(duplicateLocal.length));
  if(aiNumbers.length)warnings.push("AI-निर्मित स्वतंत्र रचना "+mar(aiNumbers.length)+" (मूळ तुकाराम अभंग नाहीत)");
  if(placeholderNumbers.length)warnings.push("तात्पुरत्या नोंदी "+mar(placeholderNumbers.length));
  status.textContent="दिसणारी कार्डे: "+mar(nums.length)+" • स्थानिक नोंदी: "+mar(byNumber.size)+" • क्रमांकानुसार मांडणी तपासली."+(warnings.length?" लक्ष द्या: "+warnings.join(" • "):"");
 }
}
normalizeGrid();
if(!grid.__santshreshthaDelegatedOpen){
 grid.__santshreshthaDelegatedOpen=true;
 grid.addEventListener("click",function(event){
  const target=event.target instanceof Element?event.target:event.target?.parentElement;
  const card=target?.closest(".approvedCard[data-abhang]");
  if(!card||!grid.contains(card)) return;
  const n=Number(card.dataset.abhang);
  if(!Number.isInteger(n)||n<241||n>4583) return;
  event.preventDefault();
  event.stopImmediatePropagation();
  const item=byNumber.get(n);
  const html=studyFor(n,item);
  if(!html){alert("या अभंगाचा अभ्यास उपलब्ध नाही.");return;}
  try{window.name=html;}catch(e){}
  try{sessionStorage.setItem("santshreshthaSelectedAbhang",html);}catch(e){}
  try{localStorage.setItem("santshreshthaSelectedAbhang",html);}catch(e){}
  try{sessionStorage.setItem("santshreshthaAbhangReturn","final-abhang.html");}catch(e){}
  try{localStorage.setItem("santshreshthaAbhangReturn","final-abhang.html");}catch(e){}
  window.location.assign("abhang-detail.html");
 },true);
}
/* The legacy inline renderer also appends some early batches. Watch those
   insertions, remove duplicate serials and keep the entire archive ordered. */
if(typeof MutationObserver!=="undefined"){
 const observer=new MutationObserver(()=>normalizeGrid());
 observer.observe(grid,{childList:true});
}
})();
