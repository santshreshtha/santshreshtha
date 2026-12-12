/* Santshreshtha | 22-part study for source-collated Tukaram Gatha 4021–4070.
   Sections 1–17 use the approved Master Design renderer; sections 18–22 are individualized per abhang.
   Source transcription: TransLiteral Tukaram Gatha 4001–4100; printed critical-edition collation remains pending.
*/
(function(){
"use strict";
const records=window.__abhangLocal40214070||[];
if(records.length!==50||records[0].number!==4021||records[49].number!==4070) throw new Error("Gatha study batch 4021–4070 incomplete");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const extra=window.__abhangExtra40214070||{};
const custom=window.__santshreshthaAbhangCustom18to22||{};
records.forEach(p=>{
 const n=String(p.number),theme=String(p.theme||"तुकाराम गाथेतील भक्तिचिंतन");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=lines[0]||"",second=lines[1]||"",last=lines[lines.length-1]||"";
 const lineList=lines.map((line,i)=>"चरण "+(i+1)+" : “"+line+"”").join("\n");
 const sourceNote="स्रोतनोंद: TransLiteral वरील तुकाराम गाथा ४००१–४१०० या ऑनलाइन संग्रहातील पाठ. जुन्या मराठीतील शब्दरूप, विरामचिन्हे आणि पाठभेद मुद्रित चिकित्सक आवृत्तीशी पडताळणे आवश्यक आहे.";
 extra[n]=window.makeAbhang241340Study(p);
 custom[n]=[
 ["१८. अभंगाचा क्रमवार भावप्रवाह","या अभंगाचा केंद्रविषय “"+theme+"” आहे. प्रारंभीची ओळ “"+first+"” वाचकाला मुख्य आशयाकडे घेऊन जाते. पुढील चरण “"+second+"” पहिल्या विचाराला अधिक स्पष्ट करतो. संपूर्ण रचना पुढील क्रमाने वाचावी:\n"+lineList+"\nप्रत्येक चरण स्वतंत्रपणे समजून घेतल्यानंतर त्यांचा परस्परसंबंध पाहावा. ध्रुवपद असल्यास ते संपूर्ण अभंगाचा भावबंध कसा जोडते हे स्पष्ट करावे."],
 ["१९. शब्दार्थ, प्रतिमा आणि काव्यरचना","या अभंगातील शब्द आणि प्रतिमा त्याच्या काळातील भक्तिसंस्कृती, लोकजीवन व संतपरंपरेच्या संदर्भात समजाव्यात. “"+first+"” या प्रारंभीच्या ओळीतून उभे राहणारे चित्र आणि “"+last+"” या अखेरच्या ओळीतील निष्कर्ष यांची सांगड घालावी. जुन्या मराठीतील रूपे आधुनिक अर्थाने सरळ बदलू नयेत; कठीण शब्दांचे अर्थ संदर्भासह नोंदवावेत.\n"+sourceNote],
 ["२०. वारकरी तत्त्वज्ञानाशी अभंगाचा संबंध","“"+theme+"” या विषयाचा वारकरी परंपरेतील नामस्मरण, विठ्ठलनिष्ठा, संतसंग, सदाचार, समता, शरणागती किंवा आत्मपरीक्षण या तत्त्वांशी अभंगात प्रत्यक्ष दिसणाऱ्या मर्यादेत संबंध लावावा. अभंगातील प्रत्यक्ष विधान आणि अभ्यासकाने काढलेला तात्त्विक अर्थ वेगळा दाखवावा. ऐतिहासिक सामाजिक संदर्भ असलेल्या ओळींचे आजच्या काळातील विवेचन संवेदनशीलतेने करावे; कोणताही भेदभाव आजच्या आचरणासाठी समर्थन म्हणून मांडू नये."],
 ["२१. जीवनव्यवहारातील बोध आणि आत्मपरीक्षण","या अभंगाचा व्यवहारातील उपयोग शोधताना “"+theme+"” हा विचार स्वतःच्या वाणी, कृती, कुटुंबजीवन, समाजव्यवहार आणि भक्तिसाधनेशी जोडून पाहावा. अभंगातील शिकवण केवळ घोषवाक्य न ठेवता दैनंदिन आचरणात कशी उतरवता येईल याची उदाहरणे द्यावीत. ज्या ओळी ऐतिहासिक किंवा तत्कालीन सामाजिक परिस्थितीशी संबंधित आहेत त्यांचा संदर्भ स्पष्ट करूनच आजचा बोध सांगावा."],
 ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी निरूपण","निरूपणाची सुरुवात अभंगाचा शुद्ध पाठ आणि विषय “"+theme+"” याच्या ओळखीने करावी. “"+first+"” या ओळीतील प्रतिमा समजावून पुढील चरणांचा क्रमवार अर्थ सांगावा. “"+last+"” या अखेरच्या ओळीशी संपूर्ण अभंगाचा निष्कर्ष जोडावा. श्रोत्यांसाठी कठीण शब्द, पाठभेद आणि आजच्या जीवनातील उपयोग स्वतंत्रपणे स्पष्ट करावेत. हा पाठ TransLiteral वरील ऑनलाइन गाथा संग्रहाशी संबंधित असल्याचे सांगावे; मुद्रित चिकित्सक आवृत्तीशी अंतिम पडताळणी झाल्याचा दावा करू नये.\n"+sourceNote]
 ];
});
window.__abhangExtra40214070=extra;
window.__santshreshthaAbhangCustom18to22=custom;
window.__santshreshthaAbhangStudy40214070Ready=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();