/* Santshreshtha — Abhang #2 Master Design study data for Gatha 3751–3797.
   Reuses the existing 22-section renderer and established custom sections.
   Verse text is not edited here.
*/
(function(){
"use strict";
const custom=window.__santshreshthaAbhangCustom18to22||{};
const records=(window.__abhangLocal391440||[]).filter(p=>Number(p.number)>=3751&&Number(p.number)<=3797);
records.forEach(p=>{
 const n=String(p.number);
 const theme=String(p.theme||"भक्तिभाव आणि विठ्ठलनिष्ठा").replace(/^तुकाराम गाथा • /,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=String(lines[0]||"मूळ अभंगाचा पहिला चरण");
 const refrain=String(lines.find(x=>String(x).includes("ध्रु."))||"ध्रुवपद");
 const last=String(lines[lines.length-1]||"शेवटचा चरण");
 custom[n]=[
 ["१८. अभंगातील विचारांची क्रमवार उकल","या अभंगाचा केंद्रविचार “"+theme+"” असा आहे. पहिल्या चरणातील “"+first+"” या ओळीने विषयाची सुरुवात होते. ध्रुवपद “"+refrain+"” या विचाराला आधार देते. शेवटचा चरण “"+last+"” आशय पूर्ण करतो."],
 ["१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली","तुकाराम महाराज लोकजीवनातील परिचित प्रतिमा, व्यवहारातील शब्द आणि नेमक्या उपमा वापरतात. “"+first+"” व “"+refrain+"” यांतील शब्दांचा अर्थ संदर्भानुसार समजून घ्यावा. या डिजिटल पाठात स्रोतावरील वाचन जसेच्या तसे ठेवले आहे."],
 ["२०. वारकरी तत्त्वज्ञानाशी संबंध","“"+theme+"” हा विषय वारकरी परंपरेतील नामस्मरण, संतसंग, विठ्ठलनिष्ठा, शरणागती आणि सदाचार यांसारख्या मूल्यांशी जोडून अभ्यासता येतो."],
 ["२१. जीवनव्यवहारातील संदेश","या अभंगातून “"+theme+"” यासंबंधी आत्मपरीक्षणाचा संदेश घेता येतो. तो दैनंदिन व्यवहारात प्रामाणिकपणा, नम्रता, विवेक, संयम आणि परस्पर आदर यांच्या रूपाने आचरणात आणता येतो."],
 ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी","प्रथम अभंगाचा पाठ म्हणावा. “"+first+"” या चरणाचा अर्थ स्पष्ट करून ध्रुवपदातील “"+refrain+"” याचा भाव सांगावा. शेवटी “"+last+"” या चरणाशी मुख्य संदेश जोडावा. स्रोतपाठातील वाचनभेद तपासून दुरुस्ती करावी."]
 ];
});
window.__santshreshthaAbhangCustom18to22=custom;
const extra=window.__abhangExtra391440||{};
if(typeof window.makeAbhang241340Study==="function") records.forEach(p=>{extra[String(p.number)]=window.makeAbhang241340Study(p);});
window.__abhangExtra391440=extra;
window.__santshreshtha37513797StudyReady=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();