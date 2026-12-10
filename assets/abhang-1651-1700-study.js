/* Santshreshtha | Abhang 1651–1700: extend the approved 22-part study design.
   The base study renderer remains authoritative for sections 1–17.
   This file adds abhang-specific contextual reading for sections 18–22 and replaces pending line notes.
*/
(function(){
"use strict";
const original=window.makeAbhang241340Study;
if(typeof original!=="function") throw new Error("Base study renderer is unavailable");
const roles=["प्रारंभीचा चरण अभंगाचा विषय आणि भावभूमी उघडतो","ध्रुवपद संपूर्ण अभंगातील मुख्य भाव पुन्हा अधोरेखित करते","मधला चरण आधीच्या विचाराला अनुभव किंवा कारणाची भर घालतो","पुढील चरण विचाराचा विस्तार करून भक्ताच्या मनःस्थितीचे सूक्ष्म रूप दाखवतो","समारोपाचा चरण कवीचा निष्कर्ष किंवा भगवंताशी संवाद पूर्ण करतो"];
const esc=s=>String(s||"").replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
window.makeAbhang241340Study=function(p){
 const base=original(p);
 if(typeof base!=="string"||!p||p.number<1651||p.number>1700) return base;
 const template=document.createElement("template");
 template.innerHTML=base;
 const body=template.content.querySelector(".abhangBody");
 if(!body) return base;
 const theme=String(p.theme||"भक्तिभाव आणि आत्मचिंतन").replace(/^तुकाराम गाथा • /,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 body.querySelectorAll(".lineMeaningPending").forEach((el,i)=>{
   const line=lines[i]||"या चरणातील मूळ शब्द";
   const role=roles[Math.min(i,roles.length-1)];
   el.textContent=role+". “"+line+"” या शब्दरचनेचा अर्थ स्वतंत्रपणे घेताना अभंगाचा मुख्य विषय — "+theme+" — आणि आधी-पुढील चरण यांचा परस्परसंबंध लक्षात घ्यावा. जुन्या मराठीतील रूपे किंवा OCR-संशयित अक्षरे प्रमाणित गाथेशी पडताळल्याशिवाय बदलू नयेत.";
 });
 const sections=[
  ["१८. अभंगविशिष्ट आशय आणि मध्यवर्ती विचार",
   "या अभंगाचा केंद्रबिंदू “"+theme+"” हा आहे. पहिल्या चरणातील संबोधन/विधान, ध्रुवपदातील मुख्य भाव आणि शेवटच्या चरणातील तुकाराम महाराजांचा निष्कर्ष एकत्र वाचल्यावर आशयाची दिशा स्पष्ट होते.",
   "अभंगातील प्रत्येक प्रतिमा स्वतंत्र अर्थाने न पाहता संपूर्ण रचनेच्या प्रवाहात समजावी. भक्ताची भूमिका, भगवंताशी असलेला संवाद आणि व्यक्त होणारी भावछटा यांची सांगड घालावी."],
  ["१९. शब्दार्थ, प्रतिमा आणि चरणरचना",
   "मूळ पाठातील जुनी मराठी, बोलीतील शब्द, संबोधन आणि रूपक यांचा अर्थ संदर्भानुसार घ्यावा. “"+(lines[0]||"पहिला चरण")+"” या प्रारंभीच्या ओळीला ध्रुवपद व पुढील चरणांशी जोडून वाचावे.",
   "ओळीवार अभ्यासात प्रत्येक चरणाचा सरळ अर्थ, त्यातील महत्त्वाचे शब्द, काव्यप्रतिमा आणि भावार्थ वेगळे नोंदवावेत. विकृत किंवा संदिग्ध अक्षर दिसल्यास ते अंदाजाने शुद्ध न करता संपादकीय नोंद करावी."],
  ["२०. वारकरी तत्त्वदृष्टी आणि अर्थमर्यादा",
   "या अभंगातील “"+theme+"” हा विचार वारकरी परंपरेतील नामस्मरण, विठ्ठलनिष्ठा, संतसंग, शरणागती, समता किंवा सदाचार यांपैकी संबंधित तत्त्वाशी जोडून समजावावा. अभंगात स्पष्टपणे नसलेला सिद्धांत त्यावर लादू नये.",
   "भक्तिपर काव्यातील अनुभूती, रूपक आणि श्रद्धाविधान यांना ऐतिहासिक घटना किंवा अक्षरशः घडलेला प्रसंग समजू नये. तात्त्विक निष्कर्ष मांडताना मूळ चरणांचा आधार दाखवावा."],
  ["२१. आजच्या जीवनातील आचरण",
   "या अभंगाचा आजच्या जीवनातील उपयोग “"+theme+"” या मूल्याच्या व्यवहार्य रूपातून समजावता येतो. कुटुंब, काम, समाज आणि वैयक्तिक निर्णय यांत नम्रता, प्रामाणिकपणा, संयम, करुणा किंवा कृतज्ञता यांचा योग्य उपयोग कसा होईल हे स्पष्ट करावे.",
   "अभंगाचा संदेश केवळ ऐकण्यापुरता न ठेवता एक लहान आचरण-संकल्प ठरवावा. मूळ काव्याचा अर्थ बदलणार नाही याची काळजी घ्यावी."],
  ["२२. कीर्तन आणि अभ्यासवर्गासाठी मांडणी",
   "पूर्वरंगात “"+theme+"” यासंबंधी रोजच्या जीवनातील प्रश्न मांडावा. त्यानंतर अभंगाचा शुद्ध पाठ म्हणावा, ध्रुवपदाचा भाव उलगडावा आणि प्रत्येक चरणाचा क्रमाने अर्थ सांगावा.",
   "दृष्टांत निवडताना तो अभंगातील विचार स्पष्ट करणारा, साधा आणि आजच्या जीवनाशी संबंधित असावा. तो आधुनिक समजावणीचा दाखला आहे हे स्पष्ट करावे; तुकाराम महाराजांच्या जीवनातील ऐतिहासिक घटना म्हणून सांगू नये. समारोपात अभंगाच्या शेवटच्या चरणाशी पुन्हा जोडून मुख्य बोध संक्षेपात मांडावा."]
 ];
 sections.forEach(([heading,...paras])=>{
   const sectionToken=(heading.match(/^([0-9०-९]+)/)||[])[1];
   const sectionNumber=sectionToken?Number(sectionToken.replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d))):NaN;
   const existing=[...body.querySelectorAll(".abhangExtra")].find(sec=>{
     const h=sec.querySelector("h2");
     if(!h) return false;
     const raw=(h.textContent.match(/^([0-9०-९]+)/)||[])[1];
     return raw && Number(raw.replace(/[०-९]/g,d=>"०१२३४५६७८९".indexOf(d)))===sectionNumber;
   });
   const sec=existing||document.createElement("section");
   sec.className="abhangExtra";
   sec.replaceChildren();
   const h=document.createElement("h2");h.textContent=heading;sec.append(h);
   paras.forEach(t=>{const el=document.createElement("p");el.textContent=t;sec.append(el);});
   if(!existing) body.append(sec);
 });
 const note=document.createElement("p");note.className="subtle";
 note.textContent="संपादकीय नोंद: अभंग १६५१–१७०० चा मूळ पाठ मराठी विकिस्रोताच्या गाथा १५०१–१८०० प्रतिलिपीशी जोडलेला आहे. काही ठिकाणी OCR-वाचन संशयित आहे. अंतिम पाठशुद्धीसाठी उपलब्ध मुद्रित गाथेशी स्वतंत्र तुलना आवश्यक आहे.";
 body.append(note);
 return template.innerHTML;
};
})();