/* Santshreshtha | 22-part study for source-collated Tukaram Gatha 3921–3970.
   Sections 1–17 reuse the approved Master Design renderer.
   Sections 18–22 are generated from each verified verse's theme and text.
   Source transcription is online-collated; printed critical-edition collation remains pending.
*/
(function(){
"use strict";
const records=(window.__abhangLocal39213970||[]);
if(records.length!==50) throw new Error("Gatha study batch 3921–3970 source incomplete");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const custom=window.__santshreshthaAbhangCustom18to22||{};
const extra=window.__abhangExtra39213970||{};
records.forEach(p=>{
 const n=Number(p.number), t=String(p.theme||"तुकाराम गाथेतील भक्तिचिंतन").replace(/^तुकाराम गाथा\s*[•|—-]\s*/,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=lines[0]||"", second=lines[1]||"", third=lines[2]||"", fourth=lines[3]||"";
 const flow="या अभंगात “"+t+"” हा मुख्य आशय क्रमाने उलगडतो. पहिल्या चरणात “"+first+"” या ओळीतून विषयाची सुरुवात होते. पुढील ओळ “"+second+"” पहिल्या विचाराला विस्तार देते. त्यानंतरच्या चरणांत “"+third+"” आणि “"+fourth+"” यांमधून भक्ताचा अनुभव, प्रश्न किंवा निष्कर्ष पुढे येतो. अभंगाचा अर्थ समजताना प्रत्येक चरण स्वतंत्र न वाचता संपूर्ण भावप्रवाह लक्षात घ्यावा.";
 const words="“"+first+"” या ओळीत कवीने विषयाची प्रतिमा उभी केली आहे. “"+second+"” या ओळीत त्या प्रतिमेचा भावार्थ अधिक स्पष्ट होतो. “"+third+"” या चरणातील शब्दयोजना अभंगाच्या आशयाला दिशा देते. जुन्या मराठीतील शब्द, संक्षिप्त प्रयोग आणि पाठभेद यांचे अर्थ संदर्भासह घ्यावेत; मुद्रित आवृत्तीशी अंतिम शब्दताळमेळ आवश्यक आहे.";
 const tatva="“"+t+"” हा विचार वारकरी भक्तिपरंपरेतील नामस्मरण, विठ्ठलनिष्ठा, संतसंग, सदाचार आणि अंतःकरणशुद्धी यांच्या संदर्भात समजता येतो. अभंगातील प्रतिमा केवळ बाह्य आचारावर न थांबता मनातील भाव, आचरण आणि भगवंताशी असलेले नाते तपासण्यास प्रवृत्त करतात. हा अर्थ अभंगाच्या उपलब्ध पाठावर आधारित अभ्यासात्मक विवेचन आहे; वेगवेगळ्या गाथा आवृत्त्यांतील पाठभेद नोंदवणे आवश्यक आहे.";
 const practice="या अभंगाचा जीवनव्यवहारातील उपयोग करताना “"+t+"” हा विचार स्वतःच्या वर्तनाशी जोडून पाहावा. दैनंदिन व्यवहारात प्रामाणिकपणा, संयम, करुणा, जबाबदारी आणि इतरांचा आदर यांचा सराव करावा. अभंगातील आध्यात्मिक संदेश आचरणात उतरवणे हे केवळ वाचनापेक्षा महत्त्वाचे आहे. ऐतिहासिक-सामाजिक संदर्भ असलेल्या ओळींचा अर्थ आजच्या काळात लावताना विवेक आणि संवेदनशीलता राखावी.";
 const kirtan="कीर्तन किंवा अभ्यासवर्गात प्रथम अभंगाचा संपूर्ण प्रमाणित पाठ वाचावा. त्यानंतर “"+t+"” या विषयाची ओळख करून पहिल्या चरणातील प्रतिमा, ध्रुवपदाचा भाव आणि पुढील चरणांतील विचार यांची क्रमाने उकल करावी. “"+first+"” या ओळीवरून श्रोत्यांना विषयाशी संबंधित चिंतनप्रश्न विचारता येईल. कठीण शब्दांचे अर्थ, पाठभेद आणि ऐतिहासिक संदर्भ वेगळे स्पष्ट करावेत. या अभंगाचा उल्लेख तुकाराम गाथेतील ऑनलाइन स्रोत-पाठ म्हणून करावा; मुद्रित चिकित्सक आवृत्तीशी अंतिम पडताळणी झाल्याचा दावा करू नये.";
 extra[String(n)]=window.makeAbhang241340Study(p);
 custom[String(n)]=[
  ["१८. अभंगातील विचारांची क्रमवार उकल",flow],
  ["१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली",words],
  ["२०. वारकरी तत्त्वज्ञानाशी संबंध",tatva],
  ["२१. जीवनव्यवहारातील संदेश",practice],
  ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी",kirtan]
 ];
});
window.__abhangExtra39213970=extra;
window.__santshreshthaAbhangCustom18to22=custom;
window.__santshreshthaAbhangStudy39213970Ready=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();