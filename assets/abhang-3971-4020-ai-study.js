/* Santshreshtha | individualized 22-part study for source-collated Tukaram Gatha 3971–4020.
   Sections 1–17 use the approved Master Design renderer; sections 18–22 are individualized.
   Online source transcription is recorded; printed critical-edition collation remains pending.
*/
(function(){
"use strict";
const records=window.__abhangLocal39714020||[];
if(records.length!==50) throw new Error("Gatha study batch 3971–4020 source incomplete");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const extra=window.__abhangExtra39714020||{};
const custom=window.__santshreshthaAbhangCustom18to22||{};
records.forEach(p=>{
 const n=String(p.number),t=String(p.theme||"तुकाराम गाथेतील भक्तिचिंतन").replace(/^तुकाराम गाथा\s*[•|—-]\s*/,"");
 const lines=p.lines||[],first=lines[0]||"",second=lines[1]||"",last=lines[lines.length-1]||"";
 const sourceNote="उपलब्ध डिजिटल पाठ TransLiteral वरील तुकाराम गाथा संग्रहाशी जुळवलेला आहे. जुन्या मराठीतील शब्दरूप आणि संभाव्य पाठभेद मुद्रित चिकित्सक आवृत्तीशी तपासणे आवश्यक आहे.";
 extra[n]=window.makeAbhang241340Study(p);
 custom[n]=[
 ["१८. अभंगातील विचारांची क्रमवार उकल","“"+t+"” हा या अभंगाचा अभ्यासविषय आहे. प्रारंभीचा चरण “"+first+"” विषयाची दिशा दाखवतो. पुढील चरण “"+second+"” पहिल्या विचाराला विस्तार देतो. अखेरचा चरण “"+last+"” अभंगाचा भावार्थ पूर्ण करतो. प्रत्येक चरणाचा अर्थ आधीच्या व पुढील चरणाशी जोडून समजावून सांगावा."],
 ["१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली","या अभंगातील शब्दयोजना तत्कालीन मराठी, लोकजीवनातील प्रतिमा आणि भक्तिपरंपरेतील संबोधन यांच्या संदर्भात वाचावी. “"+first+"” या ओळीतील प्रतिमा आणि शेवटच्या चरणातील निष्कर्ष यांची तुलना करावी. कठीण किंवा आजच्या वापरात नसलेल्या शब्दांचा अर्थ संदर्भाशिवाय ठरवू नये. "+sourceNote],
 ["२०. वारकरी तत्त्वज्ञानाशी संबंध","“"+t+"” या आशयाचा संबंध वारकरी परंपरेतील नामस्मरण, विठ्ठलनिष्ठा, संतसंग, सदाचार, समर्पण किंवा विवेक यांपैकी अभंगाला लागू होणाऱ्या तत्त्वांशी जोडता येतो. अभंगात प्रत्यक्ष नसलेली आख्यायिका किंवा तत्त्वविचार तुकाराम महाराजांचे थेट विधान म्हणून जोडू नये. ऐतिहासिक सामाजिक संदर्भ आणि आजचा नैतिक दृष्टिकोन स्वतंत्र स्पष्ट करावा."],
 ["२१. जीवनव्यवहारातील संदेश","या अभंगाचा व्यवहारातील उपयोग शोधताना “"+t+"” हा विचार स्वतःच्या कृती, वाणी, कुटुंब आणि समाजजीवनाशी जोडून पाहावा. मूळ अभंगाचा ऐतिहासिक संदर्भ न पुसता त्यातील मूल्य आजच्या जीवनात कसे लागू होते हे विवेकाने सांगावे. जिथे सामाजिक किंवा कालसापेक्ष उल्लेख आहेत तिथे चिकित्सक स्पष्टीकरण द्यावे."],
 ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी","प्रथम संपूर्ण अभंग शुद्ध पाठाने म्हणावा. “"+first+"” या प्रारंभीच्या चरणातून विषयाची ओळख करून द्यावी; पुढील चरणांचा क्रमवार अर्थ, कठीण शब्द, मध्यवर्ती तत्त्व आणि व्यवहारातील संदेश स्पष्ट करावा. शेवटी “"+last+"” या चरणाकडे परत येऊन मुख्य बोध सांगावा. स्रोत म्हणून TransLiteral वरील ऑनलाइन गाथा पाठाचा उल्लेख करावा; मुद्रित चिकित्सक आवृत्तीशी अंतिम पडताळणी झाल्याचा दावा करू नये."]
 ];
});
window.__abhangExtra39714020=extra;
window.__santshreshthaAbhangCustom18to22=custom;
window.__santshreshthaAbhangStudy39714020Ready=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();