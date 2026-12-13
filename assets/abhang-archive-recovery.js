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
/* Static bundles also keep a compatibility aggregate (__abhangLocal391440)
   containing the very same record objects as their individual batch arrays.
   Count each object once; retain distinct objects with the same serial so
   genuine duplicate-source records are still reported. */
const seenRecordObjects=new WeakSet();
Object.keys(window).filter(k=>k.indexOf("__abhangLocal")===0).forEach(k=>{
 const batch=window[k];
 if(!Array.isArray(batch)) return;
 batch.forEach(item=>{
  if(item&&typeof item==="object"){
   if(seenRecordObjects.has(item)) return;
   seenRecordObjects.add(item);
  }
  const n=Number(item&&item.number);
  if(!Number.isInteger(n)||n<241||n>4583) return;
  allNumbers.push(n);
  const old=byNumber.get(n);
  const score=x=>(Array.isArray(x.lines)?x.lines.join("").length:0)+String(x.poem||"").length+String(x.title||"").length;
  const rank=x=>isPlaceholder(x)?0:(isAI(x)?1:2);
  if(!old||rank(item)>rank(old)||(rank(item)===rank(old)&&score(item)>score(old))) byNumber.set(n,item);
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
  [item.source,item.theme,item.title,item.attribution,item.reviewNote].join(" ")
 );
}
function isPlaceholder(item){
 return /तात्पुरता अभंग मजकूर|तात्पुरती नोंद|मूळ अभंगाचा प्रमाणित पाठ.*प्रलंबित|मूळ अभंगाचा पाठ.*प्रलंबित/i.test(
  [item.title,item.source,item.theme,...itemLines(item)].join(" ")
 );
}
function normalizeStudySections(html){
 if(typeof html!=="string") return html;
 const pattern=/<section\b[^>]*class=["'][^"']*abhangExtra[^"']*["'][^>]*>[\s\S]*?<\/section>/gi;
 const sections=[...html.matchAll(pattern)].map(m=>m[0]);
 if(sections.length<2) return html;
 const isReference=section=>{
  const match=section.match(/<h2[^>]*>([\s\S]*?)<\/h2>/i);
  const heading=match?match[1].replace(/<[^>]*>/g," ").replace(/&nbsp;/gi," ").replace(/\s+/g," ").trim():"";
  return heading.includes("संदर्भ")&&heading.includes("पाठभेद");
 };
 const references=sections.filter(isReference);
 if(!references.length) return html;
 /* Approved Master Design: 21 numbered study sections followed by one
    final source/textual-variant note. Remove five appended numbered extras
    when a generated record contains 26 numbered sections plus that note. */
 const numbered=sections.filter(section=>!isReference(section));
 const keptNumbered=numbered.length>21?numbered.slice(0,21):numbered;
 const ordered=keptNumbered.concat(references.slice(0,1));
 let index=0;
 let out=html.replace(pattern,()=>ordered[index++]||"");
 let serial=0;
 out=out.replace(/(<section\b[^>]*class=["'][^"']*abhangExtra[^"']*["'][^>]*>[\s\S]*?<h2[^>]*>)\s*[०-९0-9]+\s*[.।)]?\s*/gi,(all,prefix)=>prefix+mar(++serial)+". ");
 return out;
}
function studyFor(n,item){
 let html=studies[String(n)];
 if(typeof html==="string"&&html.trim()) return normalizeStudySections(html);
 const lines=itemLines(item||{});
 if(typeof window.makeAbhang241340Study==="function"&&lines.length){
  try{return normalizeStudySections(window.makeAbhang241340Study({number:n,lines,title:item.title||lines[0]}));}catch(e){}
 }
 if(!lines.length) return "";
 return '<details open class="abhangItem" id="gatha-abhang-'+n+'"><summary><strong>'+esc(item.title||lines[0])+'</strong></summary><div class="abhangBody"><h3>मूळ अभंग</h3><div class="verse">'+lines.map(esc).join("<br><br>")+'</div><p>या अभंगाचा सविस्तर अभ्यास तयार होत आहे.</p></div></details>';
}
byNumber.forEach((item,n)=>{
 /* Never present placeholder records or independently AI-authored compositions as historical Tukaram Gatha. Keep them in the audit map so missing/unverified serials remain visible in the status report. */
 if(isPlaceholder(item)||isAI(item)){
  const unverifiedCard=grid.querySelector('.approvedCard[data-abhang="'+n+'"]');
  if(unverifiedCard) unverifiedCard.remove();
  return;
 }
 let card=grid.querySelector('.approvedCard[data-abhang="'+n+'"]');
 if(!card){
  card=document.createElement("a");
  card.className="approvedCard";
  card.href="#";
  card.dataset.abhang=String(n);
  const no=document.createElement("span"); no.className="cardNo"; no.textContent="अभंग क्रमांक "+mar(n);
  const title=document.createElement("strong");
  const theme=document.createElement("span"); theme.className="cardSub";
  const open=document.createElement("span"); open.className="cardOpen"; open.textContent="अभ्यास उघडा →";
  card.append(no,title,theme,open);
  grid.append(card);
 }
 card.dataset.recordType=isPlaceholder(item)?"placeholder":(isAI(item)?"independent":"source-review");
 const title=card.querySelector("strong");
 const theme=card.querySelector(".cardSub");
 if(title) title.textContent=item.title||itemLines(item)[0]||"तुकाराम गाथा अभंग";
 if(theme) theme.textContent=isPlaceholder(item)
  ?"तात्पुरती नोंद — मूळ पाठ पडताळलेला नाही"
  :(isAI(item)?"स्वतंत्र भक्तिरचना — तुकाराम महाराजांचा ऐतिहासिक अभंग नाही":(item.theme||"तुकाराम गाथा • स्थानिक संग्रह"));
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
 const localCounts=new Map();
 allNumbers.forEach(n=>localCounts.set(n,(localCounts.get(n)||0)+1));
 const duplicateLocal=[...localCounts].filter(([,count])=>count>1).map(([n])=>n);
 const duplicateLocalExtraRecords=[...localCounts.values()].reduce((sum,count)=>sum+Math.max(0,count-1),0);
 const aiNumbers=[...byNumber].filter(([,item])=>isAI(item)).map(([n])=>n);
 const placeholderNumbers=[...byNumber].filter(([,item])=>isPlaceholder(item)).map(([n])=>n);
 const hiddenUnverified=[...byNumber].filter(([,item])=>isPlaceholder(item)||isAI(item)).map(([n])=>n).sort((a,b)=>a-b);
 const audit={
  localRecords:byNumber.size,hiddenUnverifiedNumbers:hiddenUnverified,cards:nums.length,first:nums.length?nums[0]:null,last:nums.length?nums[nums.length-1]:null,
  sorted:nums.every((n,i)=>i===0||nums[i-1]<=n),missingCardNumbers:missing,
  duplicateLocalNumbers:duplicateLocal,duplicateSourceNumbers:[],duplicateLocalExtraRecords,aiAuthoredNumbers:aiNumbers,placeholderNumbers,
  localMissingNumbers:(()=>{const out=[];for(let n=241;n<=4583;n++)if(!byNumber.has(n))out.push(n);return out;})()
 };
 window.__santshreshthaArchiveRecoveryAudit=audit;
 window.__santshreshthaArchiveRecovery=audit;
 if(status){
  const warnings=[];
  if(missing.length)warnings.push("गहाळ कार्डे "+mar(missing.length));
  if(duplicateLocal.length)warnings.push("दुबार क्रमांक "+mar(duplicateLocal.length)+" (अतिरिक्त नोंदी "+mar(duplicateLocalExtraRecords)+" एकाच कार्डात एकत्रित)");
  if(aiNumbers.length)warnings.push("स्वतंत्र भक्तिरचना "+mar(aiNumbers.length)+" — तुकाराम गाथेचे मूळ अभंग नाहीत; स्पष्ट वेगळी खूण");
  if(placeholderNumbers.length)warnings.push("तात्पुरत्या/अपडताळलेल्या नोंदी "+mar(placeholderNumbers.length)+"");
  status.textContent="दिसणारी कार्डे: "+mar(nums.length)+" • निवडलेल्या स्थानिक नोंदी: "+mar(byNumber.size)+" • क्रमांकानुसार मांडणी तपासली."+(warnings.length?" लक्ष द्या: "+warnings.join(" • "):"");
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
