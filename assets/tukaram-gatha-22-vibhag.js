/* Santshreshtha — Tukaram Gatha: exclusive 22-topic classification + serial search.
   All classification and filtering run locally in the visitor's browser. */
(function(){
"use strict";
const groups=[
 {name:"विठ्ठलदर्शन व रूपवर्णन",keys:["विठ्ठल","पांडुरंग","पांडुरंगा","विटेवरी","समचरण","मूर्ती","दर्शन","रूपवर्णन","साजिरी","मुखकमळ"]},
 {name:"नामस्मरण व जप",keys:["नामस्मरण","नामजप","नामघोष","नाम","जप","रामकृष्णहरी","हरीनाम","विठ्ठलनाम","नाममहिमा"]},
 {name:"भक्ती, प्रेम व शरणागती",keys:["भक्ती","भक्ति","प्रेम","शरणागती","अनन्य","आर्त","भक्तभाव","भक्त","भजनी","देवभक्त"]},
 {name:"संतसंग व गुरुसेवा",keys:["संतसंग","सत्संग","संत","गुरु","सद्गुरु","गुरुसेवा","साधुसंग","संतमहिमा","संतकृपा"]},
 {name:"वैराग्य व संसारनिरास",keys:["वैराग्य","विरक्त","विरक्ति","त्याग","आसक्ती","निरास","विषयत्याग","निवृत्ती","संसारत्याग"]},
 {name:"आत्मज्ञान व अद्वैत",keys:["आत्मज्ञान","आत्मा","ब्रह्म","अद्वैत","जीवशिव","सोऽहं","सोहं","परब्रह्म","स्वरूपज्ञान","आत्मस्वरूप"]},
 {name:"मन, इंद्रिये व आत्मसंयम",keys:["मन","इंद्रिय","इंद्रिये","चित्त","वृत्ती","संयम","मनोनिग्रह","वासना","चंचळ","एकाग्र"]},
 {name:"अहंकार, लोभ व मोह",keys:["अहंकार","अहं","लोभ","मोह","मत्सर","मद","दंभ","गर्व","कपट","स्वार्थ","क्रोध"]},
 {name:"सदाचार, सत्य व नीतिधर्म",keys:["सदाचार","सत्य","नीती","नीतिधर्म","धर्माचरण","आचरण","प्रामाणिक","सद्गुण","शुद्धाचार","विवेक"]},
 {name:"दया, क्षमा व समता",keys:["दया","क्षमा","करुणा","समता","समदृष्टी","समभाव","अहिंसा","क्षमाशील","दयाळू","परदुःख"]},
 {name:"सेवा, परोपकार व लोककल्याण",keys:["सेवा","परोपकार","लोककल्याण","दान","उपकार","अन्नदान","जनसेवा","सेवाभाव","परहित"]},
 {name:"कर्म, प्रारब्ध व दैव",keys:["कर्म","प्रारब्ध","दैव","भाग्य","नशीब","कर्मफल","कर्मयोग","कर्तव्य","कर्मधर्म"]},
 {name:"ज्ञान, वेद व शास्त्रविचार",keys:["ज्ञान","वेद","शास्त्र","पुराण","श्रुती","स्मृती","वेदांत","तत्त्वज्ञान","पांडित्य","अध्ययन"]},
 {name:"योग, ध्यान व समाधी",keys:["योग","ध्यान","समाधी","प्राणायाम","योगाभ्यास","धारणा","ध्यानस्थ","समाधिस्थ","अष्टांग"]},
 {name:"संसार, कुटुंब व व्यवहार",keys:["संसार","कुटुंब","गृहस्थ","व्यवहार","माता","पिता","पत्नी","पुत्र","मुलगा","मुलगी","घर","नाते"]},
 {name:"माया, मृत्यु व अनित्यता",keys:["माया","मृत्यू","मरण","अनित्य","नश्वर","क्षणभंगुर","काळ","देह","जन्म","जरा","मरणधर्म"]},
 {name:"पंढरी, वारी व वारकरी परंपरा",keys:["पंढरी","पंढरपूर","वारी","वारकरी","दिंडी","पालखी","आषाढी","कार्तिकी","चंद्रभागा","विठ्ठलनाम"]},
 {name:"कृष्णलीला व गोपाळभाव",keys:["कृष्ण","कान्हा","कान्होबा","गोपाळ","गोकुळ","गोकुळी","गोपिका","यशोदा","कालिय","मुरली","राधा","बालकृष्ण"]},
 {name:"रामभक्ती व अवतारचरित्र",keys:["राम","राघव","सीता","हनुमंत","रामायण","रामभक्ती","अवतार","नृसिंह","वामन","परशुराम"]},
 {name:"सामाजिक प्रबोधन व ढोंगखंडन",keys:["ढोंग","पाखंड","दांभिक","जात","जातिभेद","अस्पृश्य","अंधश्रद्धा","कर्मकांड","बाह्याचार","समाज","अन्याय","शोषण"]},
 {name:"कीर्तन, अभंग व संतवाणी",keys:["कीर्तन","अभंग","ओवी","गाथा","हरिपाठ","प्रवचन","भजन","संतवाणी","कथा","श्रवण"]},
 {name:"जीवनबोध व आत्मपरीक्षण",keys:["जीवन","बोध","आत्मपरीक्षण","अनुभव","शिकवण","विचार","सावध","जाणीव","मानवता","सद्बुद्धी","सुखदुःख"]}
];
const host=document.querySelector(".approvedGrid");
if(!host)return;
const panel=document.createElement("section");
panel.className="gathaFinder";
panel.setAttribute("aria-label","अभंग शोध आणि २२ विषयविभाग");
panel.innerHTML='<div class="finderHeading"><div><span class="finderEyebrow">तुकाराम गाथा • विषयानुसार अभ्यास</span><h2>अभंग शोधा आणि २२ विभागांतून निवडा</h2><p>प्रत्येक अभंगाला आशयानुसार एकच मुख्य विभाग दिला आहे.</p></div><label class="numberSearch"><span>अभंग क्रमांक, नाव किंवा अभंगातील शब्द शोधा</span><input id="gathaNumberSearch" type="search" inputmode="search" autocomplete="off" placeholder="उदा. १२३, केला रावणाचा वध, पांडुरंग" aria-label="अभंग क्रमांक, नाव किंवा अभंगातील शब्द शोधा"><small id="gathaSearchHint">क्रमांक, पहिली ओळ किंवा एखादा शब्द टाइप करा</small></label></div><div class="vibhagGrid" id="gathaVibhagGrid"><button type="button" class="vibhagChip active" data-vibhag="all"><b>सर्व अभंग</b><span class="vibhagCount" data-count="all">०</span></button>'+groups.map((g,i)=>'<button type="button" class="vibhagChip" data-vibhag="'+i+'"><b>'+g.name+'</b><span class="vibhagCount" data-count="'+i+'">०</span></button>').join("")+'</div><div class="finderFoot"><span id="gathaFilterSummary" aria-live="polite">सर्व उपलब्ध अभंग दाखवत आहोत.</span><button type="button" id="gathaClearFilter">फिल्टर काढा</button></div>';
host.parentNode.insertBefore(panel,host);
const style=document.createElement("style");
style.textContent='.approvedCard[hidden]{display:none!important}.gathaFinder{margin:0 0 22px;padding:20px;border:1px solid #d9c69e;border-radius:18px;background:linear-gradient(145deg,#fffdf7,#f1f4e9 58%,#f8f0df);box-shadow:0 8px 24px #304b3510}.finderHeading{display:flex;align-items:flex-end;justify-content:space-between;gap:18px;margin-bottom:17px}.finderEyebrow{font-size:12px;font-weight:800;letter-spacing:.5px;color:#98713d}.finderHeading h2{margin:5px 0;color:#315846;font:700 25px/1.4 Mukta,serif}.finderHeading p{margin:0;color:#748071;font-size:14px}.numberSearch{display:flex;flex-direction:column;gap:5px;min-width:260px;max-width:390px;flex:0 1 390px;color:#52664f;font-size:13px;font-weight:700}.numberSearch input{width:100%;min-height:43px;border:1px solid #c9d5c2;border-radius:10px;padding:9px 12px;background:#fffefa;color:#304538;font:600 17px Mukta,sans-serif;outline:none}.numberSearch input:focus{border-color:#527a59;box-shadow:0 0 0 3px #527a5920}.numberSearch small{font-weight:400;color:#8a806b}.vibhagGrid{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:9px}.vibhagChip{display:flex;align-items:center;justify-content:space-between;gap:7px;min-height:43px;padding:8px 10px;border:1px solid #dce3d4;border-radius:10px;background:#fffefa;color:#405b47;text-align:left;font:600 13px/1.4 Mukta,sans-serif;cursor:pointer}.vibhagChip b{font-weight:700}.vibhagChip.active{background:linear-gradient(135deg,#244b38,#3c684c);border-color:#244b38;color:#fff8e9}.vibhagCount{flex:0 0 auto;min-width:24px;padding:2px 6px;border-radius:20px;background:#eee8d8;color:#75572f;text-align:center;font-size:11px}.vibhagChip.active .vibhagCount{background:#f4e3bd;color:#31513b}.finderFoot{display:flex;align-items:center;justify-content:space-between;gap:12px;margin-top:14px;color:#718073;font-size:13px}.finderFoot button{border:0;background:transparent;color:#8a6332;font:700 13px Mukta,sans-serif;text-decoration:underline;cursor:pointer}@media(max-width:720px){.gathaFinder{padding:15px;border-radius:14px}.finderHeading{display:block}.finderHeading h2{font-size:21px}.numberSearch{margin-top:14px}.vibhagGrid{grid-template-columns:repeat(2,minmax(0,1fr));gap:7px}.vibhagChip{min-height:46px;padding:8px;font-size:12px}.finderFoot{font-size:12px}}';
document.head.appendChild(style);
const input=panel.querySelector("#gathaNumberSearch");
const chips=panel.querySelector("#gathaVibhagGrid");
const summary=panel.querySelector("#gathaFilterSummary");
const hint=panel.querySelector("#gathaSearchHint");
const mar=s=>String(s).replace(/[0-9]/g,d=>"०१२३४५६७८९"[+d]);
const latin=s=>String(s).replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d));
const normalizeSearch=s=>String(s||"").normalize("NFC").toLocaleLowerCase()
 .replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d))
.replace(/[॥।,;:!?“”"'(){}\[\]<>·•—–_\/-]+/g," ")
 .replace(/\s+/g," ").trim();
const abhangTextIndex=new Map();
Object.keys(window).filter(k=>k.indexOf("__abhangLocal")===0).forEach(k=>{
 const batch=window[k]; if(!Array.isArray(batch))return;
 batch.forEach(item=>{
  const n=String(Number(item&&item.number)||""); if(!n||n==="0")return;
  const lines=Array.isArray(item.lines)?item.lines:(typeof item.poem==="string"?item.poem.split(/\n+/):(typeof item.verse==="string"?item.verse.split(/\n+/):[]));
  const text=[item.title,item.theme,item.source,item.poem,item.verse,...lines].filter(Boolean).join(" ");
  const prior=abhangTextIndex.get(n)||"";
  if(text.length>prior.length)abhangTextIndex.set(n,text);
 });
});
let selected="all",search="";
function classify(card){
 const n=card.dataset.abhang||"";
 if(card.dataset.topicVibhag!==undefined)return Number(card.dataset.topicVibhag);
 const raw=(card.innerText||card.textContent||"").toLowerCase();
 const normalized=raw.normalize("NFC");
 const scores=groups.map(g=>g.keys.reduce((sum,k)=>{
  const key=k.normalize("NFC");
  let count=0,pos=0;
  while((pos=normalized.indexOf(key,pos))!==-1){count++;pos+=key.length;if(count>=4)break;}
  return sum+Math.min(count,3)*(key.length<=3?1:2);
 },0));
 let best=0;for(let i=1;i<scores.length;i++)if(scores[i]>scores[best])best=i;
 /* A deterministic single fallback prevents one poem appearing in multiple sections. */
 if(scores[best]===0)best=21;
 card.dataset.topicVibhag=String(best);
 card.dataset.topicVibhagName=groups[best].name;
 return best;
}
/* Build the searchable text once. Reading innerText and normalizing thousands
   of cards on every keystroke was blocking the mobile keyboard. */
const cardRecords=[...host.querySelectorAll(".approvedCard[data-abhang]")].map(card=>{
 const topic=classify(card);
 const n=String(card.dataset.abhang||"");
 const indexedText=abhangTextIndex.get(n)||"";
 const cardText=[card.textContent||"",card.dataset.searchText||"",indexedText].join(" ");
 return {card,n,topic,haystack:normalizeSearch(cardText)};
});
const counts=Array(groups.length).fill(0);
cardRecords.forEach(record=>counts[record.topic]++);
panel.querySelector('[data-count="all"]').textContent=mar(cardRecords.length);
groups.forEach((g,i)=>{const el=panel.querySelector('[data-count="'+i+'"]');if(el)el.textContent=mar(counts[i]);});
let searchTimer=null, refreshToken=0;
function refresh(){
 const token=++refreshToken;
 const numericQuery=/^\\d+$/.test(search);
 const queryWords=search.split(" ").filter(Boolean);
 let visible=0,index=0;
 /* Process a small batch at a time so long archives never monopolize
    the main thread or make the mobile keyboard feel frozen. */
 function processBatch(){
  if(token!==refreshToken)return;
  const stop=Math.min(index+48,cardRecords.length);
  for(;index<stop;index++){
   const {card,n,topic,haystack}=cardRecords[index];
   const matchesText=!search||(numericQuery?(latin(n)===search):(haystack.includes(search)||queryWords.every(word=>haystack.includes(word))));
   const show=matchesText&&(selected==="all"||topic===Number(selected));
   card.hidden=!show;
   if(show)visible++;
  }
  if(index<cardRecords.length){
   setTimeout(processBatch,0);
   return;
  }
  summary.textContent=search?(visible?(visible===1?"१ अभंग सापडला.":"शोधाशी जुळणारे "+mar(visible)+" अभंग सापडले."):"या नावाचा/शब्दाचा/क्रमांकाचा अभंग सापडला नाही."):(selected==="all"?"सर्व उपलब्ध अभंग दाखवत आहोत.":groups[Number(selected)].name+" • "+mar(visible)+" अभंग");
  hint.textContent=search?(visible?"शोध परिणाम खाली दिसत आहेत":"शब्द किंवा क्रमांक तपासा"):"क्रमांक, अभंगाचे नाव किंवा शब्द टाइप करा";
 }
 processBatch();
}
input.addEventListener("input",()=>{
 search=normalizeSearch(input.value);
 if(searchTimer!==null)clearTimeout(searchTimer);
 searchTimer=setTimeout(()=>{searchTimer=null;refresh();},350);
});
chips.addEventListener("click",e=>{
 const button=e.target.closest("button[data-vibhag]");
 if(!button)return;
 selected=button.dataset.vibhag;
 chips.querySelectorAll(".vibhagChip").forEach(x=>x.classList.toggle("active",x===button));
 refresh();
});
panel.querySelector("#gathaClearFilter").addEventListener("click",()=>{
 selected="all";search="";input.value="";
 chips.querySelectorAll(".vibhagChip").forEach(x=>x.classList.toggle("active",x.dataset.vibhag==="all"));
 refresh();
});
/* Archive cards are fully rendered before this local script is injected.
   No background audit or automatic rescanning is needed after initial setup. */
refresh();
window.__santshreshtha22VibhagSearch={groups:groups.map(x=>x.name),refresh};
})();