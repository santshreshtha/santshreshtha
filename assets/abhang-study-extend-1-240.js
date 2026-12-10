/* Santshreshtha — extend the first 240 abhang studies to the same 22-part study structure.
   This extension synthesizes existing per-abhang sections; it does not alter the original verse or existing commentary. */
(function(){
"use strict";
const esc=s=>String(s||"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const clean=s=>String(s||"").replace(/\s+/g," ").trim();
const digits=n=>String(n).replace(/[0-9]/g,d=>"०१२३४५६७८९"[+d]);
function sectionText(body, pattern){
 const section=[...body.querySelectorAll(".abhangExtra")].find(el=>{
  const h=el.querySelector("h2");
  return h && pattern.test(h.textContent||"");
 });
 if(!section) return "";
 const copy=section.cloneNode(true);
 const heading=copy.querySelector("h2");
 if(heading) heading.remove();
 return clean(copy.innerText||copy.textContent||"");
}
window.extendAbhangStudiesTo22=function(studies, maxNumber){
 if(!studies || typeof studies!=="object") return;
 const max=Math.min(Number(maxNumber)||240,240);
 for(let n=1;n<=max;n++){
  const key=String(n), html=studies[key];
  if(typeof html!=="string" || !html) continue;
  const root=document.createElement("div");
  root.innerHTML=html;
  const body=root.querySelector(".abhangBody");
  if(!body) continue;
  /* Keep section 17 inside the study body. Older entries placed it after the
     closing .abhangBody tag, which made the generated 18–22 sections appear
     before section 17 on the detail page. Move the existing section; do not
     recreate or overwrite its original study text. */
  [...root.querySelectorAll(".abhangExtra")].forEach(section=>{
   const heading=section.querySelector("h2");
   if(heading && /^१७\s*[.।]/.test(clean(heading.textContent||"")) && !body.contains(section)){
    body.appendChild(section);
   }
  });
  const existing=[...body.querySelectorAll(".abhangExtra h2")].length;
  if(existing>=22) continue;
  const verse=clean(body.querySelector(".verse")?.innerText||body.querySelector(".verse")?.textContent||"");
  const main=sectionText(body,/मध्यवर्ती विचार/);
  const words=sectionText(body,/शब्दार्थ|कठीण शब्द/);
  const poetry=sectionText(body,/प्रतिमा|रूपक|काव्यभूमिका/);
  const philosophy=sectionText(body,/तात्त्विक विचार|तत्त्वज्ञान/);
  const warkari=sectionText(body,/वारकरी दृष्टी|भक्तीभाव/);
  const life=sectionText(body,/जीवनव्यवहार|जीवनाशी संबंध|जीवनसंदेश/);
  const practice=sectionText(body,/आचरणासाठी|भक्ती-अभ्यास/);
  const questions=sectionText(body,/चिंतनप्रश्न|श्रोत्यांशी संवाद/);
  const pre=sectionText(body,/पूर्वरंग/);
  const nirupan=sectionText(body,/निरूपण/);
  const example=sectionText(body,/दृष्टांत/);
  const ending=sectionText(body,/समारोप|उत्तररंग/);
  const caution=sectionText(body,/गैरसमज|मर्यादा/);
  const safe=(value,fallback)=>esc(value||fallback);
  const additions=[
   ["१८. चरणरचना आणि भावप्रवाह",
    "<p>या अभंगाचा अर्थ ठरवताना प्रत्येक चरण स्वतंत्रपणे वाचून थांबू नये. प्रारंभीचा विचार, ध्रुवपदातील भाव आणि शेवटच्या चरणातील निष्कर्ष यांचा परस्परसंबंध पाहावा. मूळ पाठात ज्या ठिकाणी ध्रुवपद दिले आहे, तेथे त्याचा भावार्थ इतर चरणांशी जोडून समजावावा.</p><p><strong>या अभंगाचा आधी नोंदवलेला मुख्य आशय:</strong> "+safe(main,"मध्यवर्ती विचाराचा स्वतंत्र आधार मूळ अभंगातील शब्दांशी जोडून तपासावा.")+"</p><p><strong>मूळ पाठाचा अभ्यास:</strong> "+safe(verse,"मूळ अभंगाचा पाठ उपलब्ध अभ्यासपानावरून वाचून चरणक्रम नोंदवावा.")+"</p>"],
   ["१९. शब्दसंपदा, प्रतिमा आणि काव्यभाषा",
    "<p>जुन्या मराठीतील शब्द, बोलीरूपे, उपमा आणि प्रतिमा यांचा अर्थ संदर्भासह घ्यावा. एखाद्या शब्दाचा आजचा अर्थ थेट जुन्या पाठावर लादू नये. प्रतिमा भक्तिपर, लोकजीवनाशी निगडित किंवा तात्त्विक आहे का, हे तिच्या आधी-पुढील चरणांवरून ठरवावे.</p><p><strong>शब्दार्थ व भाषिक नोंद:</strong> "+safe(words,"कठीण शब्द आढळल्यास प्रमाणित शब्दकोश व मुद्रित गाथेशी तुलना करून अर्थ निश्चित करावा.")+"</p><p><strong>काव्यप्रतिमा:</strong> "+safe(poetry,"प्रतिमा व रूपकांचा अर्थ मूळ चरणांच्या संदर्भातच स्पष्ट करावा.")+"</p>"],
   ["२०. तात्त्विक धागा आणि वारकरी परंपरेतील संदर्भ",
    "<p>अभंगातील भक्ती, विवेक, नामस्मरण, समता, संतसंग किंवा शरणागती यांपैकी जे सूत्र मूळ पाठातून स्पष्ट होते त्यालाच केंद्रस्थानी ठेवावे. सर्व संतविचार प्रत्येक अभंगात आहेत असे गृहीत धरू नये. परंपरेतील भावार्थ आणि ऐतिहासिक पुरावा यांत फरक राखावा.</p><p><strong>तात्त्विक विचार:</strong> "+safe(philosophy,"तात्त्विक निष्कर्ष मूळ चरणांच्या आधाराने स्वतंत्रपणे तपासावा.")+"</p><p><strong>वारकरी दृष्टी:</strong> "+safe(warkari,"वारकरी संदर्भ मांडताना अभंगातील प्रत्यक्ष शब्द आणि परंपरेतील स्पष्टीकरण वेगळे दाखवावे.")+"</p>"],
   ["२१. जीवनव्यवहार, आचरण आणि आत्मपरीक्षण",
    "<p>अभंगाचा संदेश केवळ वाचनापुरता न ठेवता विचार, वाणी, निर्णय आणि कृतीत कसा उतरवता येईल हे पाहावे. उपदेशाचा उपयोग करताना मूळ कवीचा आशय बदलू नये आणि आजच्या सामाजिक मूल्यांशी विसंगत वाटणाऱ्या विधानांना अंधानुकरणाचा नियम मानू नये.</p><p><strong>जीवनव्यवहारातील संदेश:</strong> "+safe(life,"या अभंगाचा व्यवहारातील उपयोग मूळ पाठाशी जोडून स्वतंत्रपणे स्पष्ट करावा.")+"</p><p><strong>आचरण व चिंतन:</strong> "+safe(practice,"अभंगातील संदेशातून एक व्यवहार्य कृती निवडून तिचे आत्मपरीक्षण करावे.")+" "+safe(questions,"अभंगातील मुख्य विचार आजच्या जीवनात कुठे लागू होतो, हा प्रश्न स्वतःला विचारावा.")+"</p><p><strong>अर्थमर्यादा:</strong> "+safe(caution,"संदिग्ध शब्द किंवा पाठभेद असल्यास अंदाजाने निश्चित अर्थ देऊ नये.")+"</p>"],
   ["२२. कीर्तनकारासाठी विस्तारित मांडणी",
    "<p>कीर्तन किंवा अभ्यासवर्गात प्रथम मूळ अभंग शुद्ध पाठाने म्हणावा. नंतर प्रसंग, शब्दार्थ, चरणनिहाय भाव, तात्त्विक सूत्र आणि जीवनोपयोग यांची क्रमवार मांडणी करावी. दृष्टांत हा अभंगातील विचार स्पष्ट करण्यापुरताच वापरावा; तो ऐतिहासिक घटना असल्याचा पुरावा नसल्यास तसे स्पष्ट सांगावे.</p><p><strong>पूर्वरंग:</strong> "+safe(pre,"अभंगातील मुख्य प्रश्न किंवा प्रतिमेपासून पूर्वरंग सुरू करावा.")+"</p><p><strong>निरूपण व दृष्टांत:</strong> "+safe(nirupan,"प्रत्येक मुद्दा मूळ चरणाशी जोडून निरूपण करावे.")+" "+safe(example,"दृष्टांत वापरताना तो आधुनिक, काल्पनिक किंवा परंपरागत आहे हे स्पष्ट करावे.")+"</p><p><strong>उत्तररंग:</strong> "+safe(ending,"अभंगाचा मुख्य संदेश एका वाक्यात सांगून मूळ शेवटचा चरण पुन्हा म्हणावा.")+"</p>"]
  ];
  const htmlAdd=additions.map(([title,content])=>'<section class="abhangExtra"><h2>'+title+'</h2>'+content+'</section>').join("");
  body.insertAdjacentHTML("beforeend",htmlAdd);
  studies[key]=root.innerHTML;
 }
};
window.applyAbhangCustomSections=function(studies){
 const custom=window.__santshreshthaAbhangCustom18to22||{};
 /* A consistent second layer of study guidance makes sections 18–22 useful
    for self-study and kirtan preparation, while each first paragraph remains
    individualized to the particular Abhang. */
 const sectionExpansion={
  "१८":"या भावक्रमाचा अभ्यास करताना प्रत्येक चरणातील प्रतिमा, भाव आणि शेवटचा निष्कर्ष यांची साखळी स्पष्ट करावी. ध्रुवपदाची पुनरावृत्ती असल्यास प्रत्येक वेळी त्याचा अर्थ नव्या चरणाशी जोडावा. त्यामुळे अभंग स्वतंत्र ओळींचा समूह न राहता एकसंध विचाररचना म्हणून समजतो.",
  "१९":"शब्दार्थ ठरवताना जुन्या मराठीतील रूप, बोली, व्याकरण आणि शेजारील शब्दांचा संदर्भ लक्षात घ्यावा. उपमा किंवा रूपकाचा अर्थ शब्दशः घेऊ नये. पाठभेद अथवा संदिग्ध वाचन असल्यास पर्यायी रूप नोंदवून प्रमाणित आवृत्तीशी पडताळणी करावी; अंदाजाला अंतिम अर्थ मानू नये.",
  "२०":"परंपरेतील तात्त्विक संदर्भ सांगताना मूळ चरणातील आधार स्पष्ट दाखवावा. वारकरी संकल्पना, पुराणातील उल्लेख आणि नंतरच्या टीकाकारांचे विवेचन हे वेगवेगळे संदर्भस्तर आहेत. अभंगात स्पष्ट नसलेली आख्यायिका किंवा तत्त्वविचार तुकाराम महाराजांचे थेट विधान म्हणून मांडू नये.",
  "२१":"व्यवहारातील उपयोग सांगताना संदेशाचे ठोस कृतीत रूपांतर करावे—वाणीतील नम्रता, नात्यांतील परस्पर आदर, कामातील प्रामाणिकपणा आणि अडचणीत विवेक. मात्र मूळ अभंगाचा अर्थ बदलून आजच्या संदर्भात अतिरेकी आदेश तयार करू नयेत; प्रसंगानुसार समतोल राखावा.",
  "२२":"कीर्तन किंवा अभ्यासवर्गात प्रथम शुद्ध पाठ, नंतर प्रसंग व शब्दार्थ, मग चरणनिहाय निरूपण, तात्त्विक सूत्र, दृष्टांत आणि जीवनोपयोग असा क्रम ठेवावा. दृष्टांत हा विचार स्पष्ट करणारा असावा; ऐतिहासिक घटना किंवा संतचरित्र म्हणून सांगण्यापूर्वी स्रोत तपासावा. शेवटी अभंगाचा शेवटचा चरण पुन्हा म्हणत मुख्य बोध संक्षेपात सांगावा."
 };
 Object.keys(custom).forEach(function(key){
  const entries=custom[key];
  if(!Array.isArray(entries)||entries.length!==5||typeof studies[key]!=="string") return;
  const root=document.createElement("div");
  root.innerHTML=studies[key];
  const body=root.querySelector(".abhangBody");
  if(!body) return;
  body.querySelectorAll(".abhangExtra").forEach(function(section){
   const heading=section.querySelector("h2");
   if(heading&&/^(?:१८|१९|२०|२१|२२)\./.test((heading.textContent||"").trim())) section.remove();
  });
  entries.forEach(function(entry){
   if(!Array.isArray(entry)||entry.length<2) return;
   const section=document.createElement("section");
   section.className="abhangExtra";
   const heading=document.createElement("h2");
   heading.textContent=String(entry[0]||"");
   const paragraph=document.createElement("p");
   paragraph.textContent=String(entry[1]||"");
   section.append(heading,paragraph);
   const expansion=sectionExpansion[String(entry[0]||"").trim().slice(0,2)];
   if(expansion){
    const detail=document.createElement("p");
    detail.className="studyExpansion";
    detail.textContent=expansion;
    section.append(detail);
   }
   body.append(section);
  });
  studies[key]=root.innerHTML;
 });
};

/* For Abhangs 1–240, move section 16 to the final position and section 22 into position 16.
   The former section 22 becomes section 16; the former section 16 becomes 22. */
window.swapAbhangSections16And22=function(studies,maxNumber){
 const max=Math.min(Number(maxNumber)||240,240);
 for(let n=1;n<=max;n++){
  const key=String(n),html=studies&&studies[key];
  if(typeof html!=="string"||!html) continue;
  const root=document.createElement("div");
  root.innerHTML=html;
  const body=root.querySelector(".abhangBody");
  if(!body) continue;
  const sections=[...body.querySelectorAll(".abhangExtra")];
  const getTitle=section=>(section.querySelector("h2")?.textContent||"").trim();
  /* Match the exact intended section titles. Do not mistake section 3, "कीर्तनासाठी पूर्वरंगाची मांडणी", for section 22. */
  const reference=sections.find(section=>getTitle(section).includes("संदर्भ आणि पाठभेदाची नोंद"));
  const kirtan=sections.find(section=>getTitle(section).includes("कीर्तन व अभ्यासवर्गासाठी मांडणी"));
  if(!reference||!kirtan) continue;
  const rh=reference.querySelector("h2"),kh=kirtan.querySelector("h2");
  rh.textContent=rh.textContent.replace(/^(?:१६|२२)\s*[.।]?\s*/,"२२. ");
  kh.textContent=kh.textContent.replace(/^(?:१६|२२)\s*[.।]?\s*/,"१६. ");
  /* Put the former section 22 exactly where the former section 16 stood. */
  reference.remove();
  kirtan.remove();
  const before=sections.find(section=>section!==reference && section!==kirtan && getTitle(section).startsWith("१७."));
  if(before) body.insertBefore(kirtan,before);
  else {
   const ordered=[...body.querySelectorAll(".abhangExtra")];
   const sixteenth=ordered[15];
   if(sixteenth) body.insertBefore(kirtan,sixteenth); else body.append(kirtan);
  }
  body.append(reference);
  studies[key]=root.innerHTML;
 }
};

})();