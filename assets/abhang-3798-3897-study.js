/* Santshreshtha — Abhang #2 Master Design study data for Gatha 3798–3897.
   Uses the existing 22-section renderer and established custom sections.
   Sections 18–22 are individualized from each poem's theme and opening/refrain/closing lines.
   Historical derogatory expressions in the source are not endorsed; discuss them contextually.
   Uncertain readings are explicitly marked and must be checked against a printed critical edition.
*/
(function(){
"use strict";
const custom=window.__santshreshthaAbhangCustom18to22||{};
const records=(window.__abhangLocal391440||[]).filter(p=>Number(p.number)>=3798&&Number(p.number)<=3897);
records.forEach(p=>{
 const n=String(p.number);
 const theme=String(p.theme||"भक्तिभाव आणि विठ्ठलनिष्ठा").replace(/^तुकाराम गाथा • /,"");
 const lines=Array.isArray(p.lines)?p.lines:[];
 const first=String(lines[0]||"मूळ अभंगाचा पहिला चरण");
 const refrain=String(lines.find(x=>String(x).includes("ध्रु."))||"या अभंगात स्वतंत्र ध्रुवपद दिलेले नाही");
 const last=String(lines[lines.length-1]||"शेवटचा चरण");
 const hasSensitive=/जातिसूचक|ऐतिहासिक अपमानास्पद|चिकित्सक नोंद/.test(theme);
 const sourceCaution=lines.some(x=>x.includes("[मूळ स्रोतामधील शब्द अस्पष्ट]"))?"पहिल्या चरणातील एक शब्द उपलब्ध डिजिटल प्रतिमध्ये अस्पष्ट आहे. तो अंदाजाने भरलेला नाही; मुद्रित गाथेशी पडताळणी आवश्यक आहे.":"डिजिटल स्रोतांतील जुन्या शब्दरूपांचा अर्थ संदर्भाने घ्यावा; पाठभेद असल्यास मुद्रित आवृत्तीशी जुळवावा.";
 custom[n]=[
 ["१८. अभंगातील विचारांची क्रमवार उकल","या अभंगाचा केंद्रविचार “"+theme+"” असा आहे. पहिल्या चरणातील “"+first+"” या ओळीने विचाराची सुरुवात होते. "+(refrain.includes("स्वतंत्र ध्रुवपद")?"या अभंगात स्वतंत्र ध्रुवपद नाही; म्हणून सर्व चरणांचा सलग भावप्रवाह पाहणे आवश्यक आहे.":"ध्रुवपद “"+refrain+"” मुख्य विचाराला आधार देते.")+" शेवटचा चरण “"+last+"” आशयाला पूर्णत्व देतो. प्रत्येक चरणाचा अर्थ आधीच्या व पुढील चरणाशी जोडून समजावा."],
 ["१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली","या अभंगातील “"+theme+"” हा आशय लोकजीवनातील प्रतिमा, व्यवहारातील उदाहरणे आणि भक्तिभावपूर्ण संबोधनांतून व्यक्त होतो. “"+first+"” आणि “"+last+"” या ओळींतील शब्दांचा अर्थ तत्कालीन मराठी, वाक्प्रचार आणि संपूर्ण चरणरचना यांच्या संदर्भात घ्यावा. "+sourceCaution],
 ["२०. वारकरी तत्त्वज्ञानाशी संबंध","या अभंगाचा वारकरी परंपरेशी संबंध “"+theme+"” या सूत्रातून समजतो. नामस्मरण, विठ्ठलनिष्ठा, संतसंग, समर्पण, विवेक किंवा सदाचार यांपैकी संबंधित तत्त्व मूळ चरणांशी जोडून स्पष्ट करावे. परंपरेतील भावार्थ, पुराणकथा आणि ऐतिहासिक पुरावा हे स्वतंत्र संदर्भस्तर आहेत. "+(hasSensitive?"मूळ पाठातील जातिसूचक किंवा अपमानास्पद शब्द ऐतिहासिक संदर्भात नोंदवावेत; ते आजच्या समाजमान्यतेचे किंवा लेखकाच्या सर्वसमावेशक नैतिकतेचे समर्थन म्हणून मांडू नयेत.":"अभंगात स्पष्ट नसलेली आख्यायिका किंवा तत्त्वविचार तुकाराम महाराजांचे थेट विधान म्हणून जोडू नये.")],
 ["२१. जीवनव्यवहारातील संदेश","“"+theme+"” या विषयातून आत्मपरीक्षण, नम्रता, विवेक, प्रामाणिकपणा, करुणा आणि परस्पर आदर यांचा व्यवहारातील उपयोग शोधता येतो. अभंगाचा मूळ ऐतिहासिक संदर्भ लक्षात ठेवून त्यातील मूल्य आजच्या जीवनाशी संवादात आणावे. मूळ शब्दांचा अर्थ बदलून नवा आदेश तयार करू नये; जिथे पाठभेद किंवा सामाजिक मर्यादा आहेत तिथे चिकित्सक विवेचन करावे."],
 ["२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी","प्रथम अभंगाचा शुद्ध पाठ म्हणावा. “"+first+"” या प्रारंभीच्या चरणातून विषय उलगडावा; "+(refrain.includes("स्वतंत्र ध्रुवपद")?"पुढील चरणांतील भावप्रवाह क्रमाने स्पष्ट करावा.":"ध्रुवपद “"+refrain+"” याचा अर्थ सर्व चरणांशी जोडून सांगावा.")+" त्यानंतर कठीण शब्द, ऐतिहासिक संदर्भ, वारकरी तत्त्व, व्यवहारातील संदेश आणि समारोप मांडावा. शेवटी “"+last+"” या चरणाकडे परत येऊन मुख्य बोध सांगावा. "+(hasSensitive?"ऐतिहासिक अपमानास्पद भाषेचा उल्लेख करताना तिचे चिकित्सक स्पष्टीकरण द्यावे; आजच्या व्यक्ती वा समुदायांवर ती लागू करू नये.":"अस्पष्ट वाचन असल्यास ते स्पष्टपणे नमूद करून अंदाज न बांधता स्रोत पडताळणी करावी.")]
 ];
});
window.__santshreshthaAbhangCustom18to22=custom;
const extra=window.__abhangExtra391440||{};
if(typeof window.makeAbhang241340Study==="function") records.forEach(p=>{extra[String(p.number)]=window.makeAbhang241340Study(p);});
window.__abhangExtra391440=extra;
window.__santshreshtha37983897StudyReady=true;
window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
})();
