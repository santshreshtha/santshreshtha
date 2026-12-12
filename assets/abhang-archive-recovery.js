/* Santshreshtha — resilient local archive recovery and card navigation.
   Keeps the approved Master Design; sorts cards by Gatha number and uses
   capture-phase delegation so dynamically inserted cards always open. */
(function(){
"use strict";
const grid=document.querySelector(".approvedGrid");
if(!grid) return;
const status=document.getElementById("archiveLoadStatus");
const mar=n=>String(n).replace(/[0-9]/g,d=>"०१२३४५६७८९"[+d]);
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const byNumber=new Map();
const studies={};
Object.keys(window).filter(k=>k.indexOf("__abhangLocal")===0).forEach(k=>{
 const batch=window[k];
 if(!Array.isArray(batch)) return;
 batch.forEach(item=>{
  const n=Number(item&&item.number);
  if(!Number.isInteger(n)||n<241||n>4583) return;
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
 const theme=document.createElement("span"); theme.className="cardSub"; theme.textContent=item.theme||"तुकाराम गाथा • स्थानिक संग्रह";
 const open=document.createElement("span"); open.className="cardOpen"; open.textContent="अभ्यास उघडा →";
 card.append(no,title,theme,open);
 grid.append(card);
});
/* Batch files are not guaranteed to execute in numeric order. Reorder the
   finished cards by their actual Gatha number without changing their design. */
[...grid.querySelectorAll(".approvedCard[data-abhang]")]
 .sort((a,b)=>Number(a.dataset.abhang)-Number(b.dataset.abhang))
 .forEach(card=>grid.appendChild(card));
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
const count=grid.querySelectorAll(".approvedCard[data-abhang]").length;
const nums=[...grid.querySelectorAll(".approvedCard[data-abhang]")].map(card=>Number(card.dataset.abhang)).filter(Number.isInteger);
const unique=new Set(nums);
const gaps=[];for(let n=241;n<=4583;n++)if(byNumber.has(n)&&!unique.has(n))gaps.push(n);
window.__santshreshthaArchiveRecovery={localRecords:byNumber.size,cards:count,first:nums.length?Math.min(...nums):null,last:nums.length?Math.max(...nums):null,sorted:nums.every((n,i)=>i===0||nums[i-1]<=n)};
if(status) status.textContent="स्थानिक अभंग कार्डे: "+mar(count)+" • उपलब्ध स्थानिक नोंदी: "+mar(byNumber.size)+" • क्रमांकानुसार मांडणी; अभंग उघडण्यासाठी कार्ड निवडा.";
})();
