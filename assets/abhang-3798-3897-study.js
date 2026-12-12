/* Santshreshtha — Abhang #2 Master Design study data for Gatha 3798–3847.
   Uses the existing 22-section renderer and the established custom sections.
   The first 17 sections are produced by the site's existing study generator;
   sections 18–22 below are individualized from each source-checked poem.
*/
(function(){
"use strict";
const custom=window.__santshreshthaAbhangCustom18to22||{};
const records=(window.__abhangLocal391440||[]).filter(p=>Number(p.number)>=3798&&Number(p.number)<=3847);
records.forEach(p=>{
 const n=String(p.number);
 const theme=String(p.theme||"भक्तिभाव आणि विठ्ठलनिष्ठा").replace(/^तुकाराम गाथा • /,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=String(lines[0]||"मूळ अभंगाचा पहिला चरण");
 const refrain=String(lines.find(x=>String(x).includes("ध्रु."))||"ध्रुवपद या अभंगात स्वतंत्रपणे दिलेले नाही");
 const last=String(lines[lines.length-1]||"शेवटचा चरण");
 custom[n]=[
 ["१८. अभंगातील विचारांची क्रमवार उकल","या अभंगाचा केंद्रविचार “"+theme+"” असा आहे. पहिल्या चरणातील “"+first+"” या ओळीने विषयाची सुरुवात होते. "+(refrain.includes("स्वतंत्रपणे")?"या अभंगात स्वतंत्र ध्रुवपद नाही; म्हणून चरणांचा सलग विचार महत्त्वाचा आहे.":"ध्रुवपद “"+refrain+"” या विचाराला आधार देते.")+" शेवटचा चरण “"+last+"” आशय पूर्ण करतो. सर्व चरणांचा परस्परसंबंध लक्षात घेऊनच निष्कर्ष काढावा."],
 ["१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली","या अभंगात तुकाराम महाराज “"+theme+"” हा विचार लोकजीवनातील परिचित शब्द, प्रतिमा आणि व्यवहारातील उदाहरणांतून मांडतात. “"+first+"” व “"+last+"” यांतील शब्दांचा अर्थ त्यांच्या काळातील भाषाप्रयोग आणि शेजारील चरण यांच्या संदर्भात समजून घ्यावा. जुन्या मराठीतील वाचनभेद असल्यास मूळ स्रोताशी पडताळणी करावी; अंदाजाने शब्द बदलू नयेत."],
 ["२०. वारकरी तत्त्वज्ञानाशी संबंध","“"+theme+"” हा विषय वारकरी परंपरेतील विठ्ठलनिष्ठा, नामस्मरण, संतसंग, समर्पण, विवेक किंवा सदाचार यांपैकी संबंधित मूल्याशी जोडून अभ्यासता येतो. या अभंगातील प्रत्यक्ष शब्द आणि परंपरेतील विस्तृत तात्त्विक अर्थ वेगळे ठेवावेत. अभंगात स्पष्ट नसलेली आख्यायिका किंवा मत तुकाराम महाराजांचे थेट विधान म्हणून सांगू नये."],
 ["२१. जीवनव्यवहारातील संदेश","या अभंगातून “"+theme+"” यासंबंधी आत्मपरीक्षणाचा संदेश घेता येतो. तो दैनंदिन व्यवहारात प्रामाणिकपणा, नम्रता, विवेक, संयम, न्याय आणि परस्पर आदर यांच्या रूपाने आचरणात आणता येतो. मूळ अभंगाचा ऐतिहासिक-सामाजिक संदर्भ लक्षात ठेवून आजच्या मानवी प्रतिष्ठा व समतेच्या मूल्यांशी चिकित्सक संवाद साधावा."],
 ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी","प्रथम अभंगाचा शुद्ध पाठ म्हणावा. “"+first+"” या चरणाचा अर्थ स्पष्ट करून "+(refrain.includes("स्वतंत्रपणे")?"पुढील चरणांतील भावप्रवाह":"ध्रुवपद “"+refrain+"”")+" याचा भाव सांगावा. शेवटी “"+last+"” या चरणाशी मुख्य संदेश जोडावा. शब्दार्थ, संदर्भ, तात्त्विक सूत्र आणि जीवनोपयोग असा क्रम ठेवावा. पाठभेद असल्यास तो स्पष्ट नमूद करावा."]
 ];
});
window.__santshreshthaAbhangCustom18to22=custom;
const extra=window.__abhangExtra391440||{};
if(typeof window.makeAbhang241340Study==="function") records.forEach(p=>{extra[String(p.number)]=window.makeAbhang241340Study(p);});
window.__abhangExtra391440=extra;
window.__santshreshtha37983897StudyReady=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();
