/* Santshreshtha | 4298–4397 | Temporary Master Design 22-section study records */
(function(){
"use strict";
const headings=[
"१. अभंगाचा मूळ पाठ","२. सोपा शब्दार्थ","३. ओळीवार भावार्थ","४. अभंगाचा मध्यवर्ती आशय",
"५. भक्तीभाव आणि शरणागती","६. संतपरंपरेतील संदर्भ","७. वारकरी तत्त्वज्ञानाशी नाते",
"८. जीवनव्यवहारातील संदेश","९. प्रमुख शब्द आणि प्रतिमा","१०. भाषाशैली आणि काव्यवैशिष्ट्ये",
"११. आध्यात्मिक चिंतन","१२. नैतिक आणि सामाजिक संदेश","१३. कुटुंबजीवनातील उपयोग",
"१४. समाजजीवनातील उपयोग","१५. आत्मपरीक्षणासाठी प्रश्न","१६. पाठभेद आणि संदर्भनोंद",
"१७. सखोल अभ्यासविस्तार","१८. अभंगातील विचारांची क्रमवार उकल",
"१९. प्रमुख शब्द, प्रतिमा आणि भाषाशैली","२०. वारकरी तत्त्वज्ञानाशी संबंध",
"२१. जीवनव्यवहारातील संदेश","२२. कीर्तन, प्रवचन आणि अभ्यासवर्गासाठी मांडणी"
];
const extra=window.__abhangExtra391440||{};
(window.__abhangLocal42984397||[]).forEach(p=>{
 const verse=p.lines.join("\n");
 const html='<details class="abhangItem" open><summary><span class="abhangNumber">अभंग क्रमांक '+p.number+'</span><strong>'+p.title+'</strong><span class="abhangTheme">'+p.theme+'</span></summary><div class="abhangBody"><div class="verse">'+verse+'</div>'+
 headings.map((h,i)=>'<section class="abhangExtra"><h2>'+h+'</h2><p>'+(i===0?'हा अभंग तात्पुरत्या स्वरूपात जोडलेला आहे. मूळ पाठ प्रमाणित स्रोताशी तपासून येथे भरायचा आहे.':'या विभागातील विवेचन मूळ अभंगाचा पाठ निश्चित झाल्यानंतर तपासून व दुरुस्त करून पूर्ण करायचे आहे.')+'</p></section>').join('')+'</div></details>';
 extra[String(p.number)]=html;
});
window.__abhangExtra42984397=extra;
window.__santshreshthaAbhangStudy42984397Ready=true;
})();