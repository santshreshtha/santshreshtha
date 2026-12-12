/* Santshreshtha | 22-section study extension for AI-authored compositions 3921–3970.
   Sections 1–17 use the existing approved Master Design study renderer.
   Sections 18–22 are individualized to each composition's theme.
*/
(function(){
"use strict";
const records=(window.__abhangLocal39213970||[]);
if(records.length!==50) throw new Error("AI study batch 3921–3970 source incomplete");
if(typeof window.makeAbhang241340Study!=="function") throw new Error("Master study renderer unavailable");
const custom=window.__santshreshthaAbhangCustom18to22||{};
const extra=window.__abhangExtra39213970||{};
records.forEach(p=>{
 const n=Number(p.number), t=p.theme.replace("नवीन भक्तिरचना • ","");
 if(p.attribution==="तुकाराम गाथेतील ऑनलाइन स्रोत-पाठ"){
  extra[String(n)]=window.makeAbhang241340Study(p);
  continue;
 }
 const first=p.lines[0], second=p.lines[1], third=p.lines[2], fourth=p.lines[3];
 const flow="पहिल्या चरणात “"+first+"” या ओळीतून "+t+" या विषयाची सुरुवात होते. ध्रुवपद “"+second+"” या भावनेला केंद्रस्थानी ठेवते. पुढील चरणांत विचार कृती, विवेक आणि भक्तीशी जोडला जातो; शेवटची ओळ या रचनेचा व्यावहारिक निष्कर्ष स्पष्ट करते. ही आधुनिक स्वतंत्र रचना असल्याने तिचा अभ्यास भावार्थाच्या दृष्टीने करावा.";
 const words="“"+first+"” आणि “"+second+"” या ओळीतील प्रतिमा संपूर्ण रचनेचा भावबंध तयार करतात. “"+third+"” या चरणात विचार कृतीकडे वळतो, तर “"+fourth+"” या ओळीत समारोपाचा संदेश आहे. येथे वापरलेली भाषा आधुनिक, सुबोध मराठी आहे; जुन्या गाथेतील प्रमाणित पाठ किंवा ऐतिहासिक शब्दरूप असल्याचा दावा नाही.";
 const tatva=t+" या विषयातून वारकरी परंपरेतील नामस्मरण, सदाचार, समता, सेवा आणि अंतःशुद्धी यांचा व्यापक विचार पुढे येतो. भक्ती ही केवळ विधी किंवा उच्चार न राहता मन, वाणी आणि कृती यांत उतरावी, हा या रचनेचा तात्त्विक धागा आहे. या विवेचनात संत तुकाराम महाराजांच्या नावावर नवीन ओळी ठेवलेल्या नाहीत.";
 const practice="दैनंदिन जीवनात "+t+" याचा अर्थ कृतीत आणण्यासाठी एक छोटा संकल्प ठरवा. बोलण्यात प्रामाणिकपणा, व्यवहारात जबाबदारी आणि इतरांशी आदर राखा. केवळ भावनिक प्रेरणेवर न थांबता त्या विचाराची रोजच्या वर्तनात तपासणी करा. ही रचना चिंतनासाठी आहे; वैयक्तिक निर्णयात विवेक व योग्य मार्गदर्शन महत्त्वाचे.";
 const kirtan="कीर्तन किंवा अभ्यासवर्गात सुरुवातीला या रचनेचा आधुनिक आणि AI-सहाय्यित स्वरूपाचा स्पष्ट परिचय द्यावा. त्यानंतर “"+first+"” ही ओळ वाचून "+t+" या विषयावर प्रश्नमंथन सुरू करावे. ध्रुवपदातील भाव, पुढील चरणांतील कृतीसूचना आणि शेवटचा निष्कर्ष समजावावा. याला तुकाराम महाराजांचा मूळ अभंग म्हणून सादर करू नये.";
 extra[String(n])='<p><strong>स्पष्ट सूचना: ही AI-सहाय्यित स्वतंत्र भक्तिरचना आहे; संत तुकाराम महाराजांचा ऐतिहासिक मूळ अभंग नाही.</strong></p>'+window.makeAbhang241340Study(p);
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