/* Santshreshtha | Rebuilt study extension for abhangs 1651–1700.
   Reuses the approved 17-part master renderer and fills sections 18–22 in place.
   Never duplicates sections; no images and no external runtime requests.
*/
(function(){
"use strict";
const original=window.makeAbhang241340Study;
if(typeof original!=="function") throw new Error("Base study renderer is unavailable");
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
 const definitions=[
  ["१८. अभंगाचा विशिष्ट आशय",
   "या अभंगाचा केंद्रभाव “"+theme+"” असा आहे. पहिल्या चरणात मांडलेला अनुभव, ध्रुवपदातील भाव आणि शेवटच्या चरणातील निष्कर्ष एकत्र वाचल्यावर आशयाची दिशा स्पष्ट होते. प्रत्येक ओळ स्वतंत्र न पाहता संपूर्ण रचनेच्या प्रवाहात समजावी.",
   "अभ्यास करताना कवी कोणाला उद्देशून बोलतो, कोणती विनंती किंवा निरीक्षण करतो आणि भावनेत कोणता बदल होतो हे मूळ चरणांच्या आधाराने नोंदवावे."],
  ["१९. शब्दार्थ आणि काव्यप्रतिमा",
   "जुन्या मराठीतील शब्दरूपे, संबोधन, म्हणी आणि रूपके यांचा अर्थ त्या काळातील भाषावापर व अभंगाचा संदर्भ लक्षात घेऊन घ्यावा. पहिला चरण, ध्रुवपद आणि पुढील चरण यांतील शब्दसंबंध तपासल्याशिवाय आधुनिक अर्थ लावू नये.",
   "स्रोतप्रतिलिपीत एखादा शब्द OCR मुळे अस्पष्ट असल्यास तो अंदाजाने बदलू नये. अशा ठिकाणी “पाठ अस्पष्ट” ही संपादकीय खूण ठेवून प्रमाणित मुद्रित गाथेशी पडताळणी करावी."],
  ["२०. वारकरी तत्त्वदृष्टी",
   "या अभंगातील विचार वारकरी परंपरेतील नामस्मरण, विठ्ठलनिष्ठा, संतसंग, शरणागती, समता किंवा सदाचार यांपैकी ज्या तत्त्वाशी थेट संबंधित आहे त्याच्याशी जोडून समजावावा. मूळ चरणात स्पष्ट आधार नसलेला सिद्धांत अभंगावर लादू नये.",
   "भक्तिपर काव्यातील अनुभूती, रूपक आणि श्रद्धाविधान यांना ऐतिहासिक घटना म्हणून मांडू नये. तात्त्विक निष्कर्ष सांगताना संबंधित शब्द किंवा चरणाचा आधार दाखवावा."],
  ["२१. आजच्या जीवनातील अर्थ",
   "या अभंगाचा व्यवहारातील उपयोग “"+theme+"” या मूल्याच्या संदर्भात समजावता येतो. कुटुंब, काम, समाज आणि वैयक्तिक निर्णय यांत प्रामाणिकपणा, संयम, करुणा, नम्रता किंवा कृतज्ञता यांचा उपयोग कसा होईल हे उदाहरणांसह स्पष्ट करावे.",
   "अभंगाचा संदेश केवळ ऐकण्यापुरता न ठेवता त्यातील एका मूल्याचा प्रत्यक्ष आचरणात सराव करावा. आधुनिक उदाहरण हे स्पष्टीकरणासाठी आहे, मूळ अभंगातील ऐतिहासिक प्रसंग नाही, हे स्पष्ट ठेवावे."],
  ["२२. कीर्तन व अभ्यासवर्गासाठी मांडणी",
   "पूर्वरंगात अभंगाच्या विषयाशी संबंधित साधा जीवनप्रश्न मांडावा. त्यानंतर संपूर्ण अभंग शुद्ध उच्चाराने म्हणावा, ध्रुवपदाचा भाव स्पष्ट करावा आणि प्रत्येक चरणाचा क्रमाने अर्थ सांगावा. शेवटच्या चरणाशी पुन्हा जोडून मुख्य बोध संक्षेपात मांडावा.",
   "कीर्तनकाराने पाठ, कठीण शब्द आणि चरणक्रम प्रमाणित गाथेशी पडताळावेत. दृष्टांत साधा व विषयाशी संबंधित असावा; अप्रमाणित आख्यायिका किंवा स्रोतामध्ये नसलेली माहिती तुकाराम महाराजांच्या नावाने सांगू नये."]
 ];
 let sections=[...body.querySelectorAll(".abhangExtra")];
 while(sections.length>22){sections.pop().remove();}
 while(sections.length<22){
   const sec=document.createElement("section");
   sec.className="abhangExtra";
   body.append(sec);
   sections.push(sec);
 }
 definitions.forEach(([heading,...paras],i)=>{
   const sec=sections[17+i];
   sec.replaceChildren();
   const h=document.createElement("h2");h.textContent=heading;sec.append(h);
   paras.forEach(t=>{const pEl=document.createElement("p");pEl.textContent=t;sec.append(pEl);});
 });
 return template.innerHTML;
};
})();