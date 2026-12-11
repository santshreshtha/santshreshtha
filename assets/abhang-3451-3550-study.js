/* Santshreshtha — Abhang #2 Master Design study data for Gatha 3451–3550.
   Reuses the established 22-section study renderer and its five custom sections.
   No new renderer, CSS, photos, or external runtime requests.
*/
(function(){
"use strict";
const custom=window.__santshreshthaAbhangCustom18to22||{};
const records=(window.__abhangLocal391440||[]).filter(p=>Number(p.number)>=3451&&Number(p.number)<=3550);
records.forEach(p=>{
 const n=String(p.number);
 const theme=String(p.theme||"भक्तिभाव आणि विठ्ठलनिष्ठा").replace(/^तुकाराम गाथा • /,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=String(lines[0]||"मूळ अभंगाचा पहिला चरण");
 const refrain=String(lines.find(x=>String(x).includes("ध्रु."))||"ध्रुवपद");
 const last=String(lines[lines.length-1]||"शेवटचा चरण");
 custom[n]=[
 ["१८. अभंगातील विचारांची क्रमवार उकल","या अभंगाचा केंद्रविचार “"+theme+"” असा आहे. पहिल्या चरणातील “"+first+"” या ओळीने विषयाची सुरुवात होते. ध्रुवपद “"+refrain+"” या विचाराला आधार देते. पुढील चरणांतून हा विचार विस्तारतो आणि शेवटचा चरण “"+last+"” आशय पूर्ण करतो. सर्व चरणांचा परस्परसंबंध लक्षात घेऊन अर्थ समजून घ्यावा."],
 ["१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली","तुकाराम महाराज लोकजीवनातील परिचित प्रतिमा, व्यवहारातील शब्द आणि नेमक्या उपमा वापरतात. “"+first+"” व “"+refrain+"” यांतील शब्दांचा अर्थ संदर्भानुसार समजून घ्यावा. दुर्मिळ शब्दांसाठी प्रमाणित शब्दकोश आणि पाठसंदर्भ तपासावेत. अभंगातील बोली, लय आणि पुनरुक्ती आशय परिणामकारक करतात."],
 ["२०. वारकरी तत्त्वज्ञानाशी संबंध","“"+theme+"” हा विषय वारकरी परंपरेतील नामस्मरण, संतसंग, विठ्ठलनिष्ठा, शरणागती, दया आणि सदाचार यांसारख्या मूल्यांशी जोडून अभ्यासता येतो. अभंगात प्रत्यक्ष व्यक्त झालेला विचार आणि त्यावरून काढलेला तात्त्विक निष्कर्ष यांत फरक ठेवावा."],
 ["२१. जीवनव्यवहारातील संदेश","या अभंगातून “"+theme+"” यासंबंधी आत्मपरीक्षणाचा संदेश मिळतो. तो दैनंदिन व्यवहारात प्रामाणिकपणा, नम्रता, विवेक, संयम, परस्पर आदर आणि जबाबदारी यांच्या रूपाने आचरणात आणता येतो."],
 ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी","प्रथम अभंगाचा शुद्ध पाठ म्हणावा. “"+first+"” या चरणाचा अर्थ स्पष्ट करून ध्रुवपदातील “"+refrain+"” याचा भाव सांगावा. पुढील चरणांतील प्रतिमा आणि तत्त्वांचा संदर्भासह उलगडा करावा. शेवटी “"+last+"” या चरणाशी मुख्य संदेश जोडावा. पाठभेद असल्यास तो स्पष्टपणे नमूद करावा."]
 ];
});
window.__santshreshthaAbhangCustom18to22=custom;
const extra=window.__abhangExtra391440||{};
if(typeof window.makeAbhang241340Study==="function") records.forEach(p=>{extra[String(p.number)]=window.makeAbhang241340Study(p);});
window.__abhangExtra391440=extra;
window.__santshreshtha34513550StudyReady=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();
