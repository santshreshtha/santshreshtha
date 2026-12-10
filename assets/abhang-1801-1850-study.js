/* Santshreshtha — Abhang #2 Master Design study data for Gatha 1801–1850.
   Uses the existing approved 22-section renderer; supplies sections 18–22.
   No replacement renderer, photos, or external runtime requests.
*/
(function(){
"use strict";
const custom=window.__santshreshthaAbhangCustom18to22||{};
const records=(window.__abhangLocal391440||[]).filter(p=>Number(p.number)>=1801&&Number(p.number)<=1850);
records.forEach(p=>{
 const n=String(p.number);
 const theme=String(p.theme||"भक्तिभाव आणि विठ्ठलनिष्ठा").replace(/^तुकाराम गाथा • /,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=String(lines[0]||"मूळ अभंगाचा पहिला चरण");
 const refrain=String(lines.find(x=>String(x).includes("ध्रु."))||"ध्रुवपद");
 const last=String(lines[lines.length-1]||"शेवटचा चरण");
 custom[n]=[
  ["१८. अभंगातील विचारांची क्रमवार उकल","या अभंगाचा मध्यवर्ती विषय “"+theme+"” आहे. प्रारंभीचा चरण “"+first+"” अभंगाचा भावविश्व उघडतो. ध्रुवपदातील “"+refrain+"” हा भाव पुढील चरणांशी जोडून वाचावा. शेवटच्या चरणातील “"+last+"” या निष्कर्षाशी संपूर्ण रचनेचा भावप्रवाह जोडल्यास अभंगाचा आशय अधिक स्पष्ट होतो."],
  ["१९. प्रमुख शब्द, अलंकार आणि प्रतिमा","या अभंगातील जुन्या मराठी शब्दांचे अर्थ त्यांच्या संदर्भानुसार समजून घ्यावेत. “"+first+"” या चरणातील प्रतिमा आणि “"+refrain+"” मधील भाव यांचा संबंध तपासावा. उपमा, रूपक, दृष्टांत किंवा संबोधन असल्यास त्यांचा काव्यात्मक अर्थ स्पष्ट करावा. पाठातील अस्पष्ट वाचनाचा अंदाजाने अंतिम निर्णय करू नये."],
  ["२०. सगुण भक्ती आणि वारकरी संदर्भ","“"+theme+"” या विषयाचा वारकरी परंपरेतील नामस्मरण, विठ्ठलनिष्ठा, संतसंग, शरणागती, समता किंवा सदाचार यांपैकी मूळ चरणांशी थेट संबंध असलेल्या तत्त्वाशी विचारपूर्वक संबंध जोडावा. अभंगात स्पष्ट आधार नसलेली आख्यायिका किंवा तात्त्विक कल्पना तुकाराम महाराजांचे थेट विधान म्हणून मांडू नये."],
  ["२१. आजच्या जीवनातील उपयोग","या अभंगातील “"+theme+"” हा विचार आजच्या जीवनात वाणी, निर्णय, कुटुंबव्यवहार, काम आणि समाजातील वर्तन यांत कसा उतरवता येईल हे पाहावे. संदेशाला एका ठोस कृतीशी जोडावे. भक्तीचा अभ्यास दैनंदिन कर्तव्यांपासून दूर नेणारा नसून त्यांत प्रामाणिकपणा, नम्रता आणि करुणा वाढवणारा असावा."],
  ["२२. कीर्तन व अभ्यासवर्गासाठी मांडणी","प्रथम अभंगाचा संपूर्ण पाठ शुद्ध उच्चाराने म्हणावा. “"+first+"” या प्रारंभीच्या चरणाचा अर्थ सांगून ध्रुवपदाचा भाव स्पष्ट करावा; नंतर प्रत्येक चरण क्रमाने उलगडावा. “"+last+"” या शेवटच्या चरणाशी पुन्हा जोडून “"+theme+"” या मुख्य विचाराचा निष्कर्ष द्यावा. पाठभेद किंवा अस्पष्ट शब्द असल्यास प्रमाणित गाथेशी पडताळणीची नोंद करावी."]
 ];
});
window.__santshreshthaAbhangCustom18to22=custom;
/* The base 17-section renderer is loaded before this file. Rebuild each
   batch record with the approved Master #2 renderer; the archive then appends
   the five custom sections above to complete the 22-part structure. */
const extra=window.__abhangExtra391440||{};
if(typeof window.makeAbhang241340Study==="function"){
 records.forEach(p=>{extra[String(p.number)]=window.makeAbhang241340Study(p);});
}
window.__abhangExtra391440=extra;
})();