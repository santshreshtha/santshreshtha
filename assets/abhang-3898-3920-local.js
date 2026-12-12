/* Santshreshtha | Local Gatha batch 3898–3920
   Source-reviewed provisional records. The existing archive renderer and Master Design are reused.
   Final printed-edition collation remains pending; do not treat uncertain word-forms as settled.
*/
(function(){
"use strict";
const opening=[
{number:3898,lines:["जायाचें शरीर जाईंल क्षणांत । कां हा गोपिनाथ पावे चि ना ॥१॥","कृपेचे सागर तुम्ही संत सारे । निरोप हा फार सांगा देवा ॥ध्रु.॥","अनाथ अज्ञान कोणी नाहीं त्यासि । पायापें विठ्ठला ठेवीं मज ॥२॥","तुका म्हणे ऐसें करावें निर्वाण । मग तो रक्षण करिल माझें ॥३॥"],theme:"देहाची नश्वरता व संतांचा आश्रय",reviewNote:"'निर्वाण' या शब्दाचा संदर्भ येथे मुक्ती/अंतिम कल्याणाच्या अर्थाने तपासावा."},
{number:3899,lines:["त्रासला हा जीव संसारींच्या सुखा । तुजविण सखा नाहीं कोणी ॥१॥","ऐसें माझें मनीं वाटे नारायणा । घालावी चरणावरि मिठी ॥ध्रु.॥","कइं तें सुंदर देखोनि रूपडें । आवडीच्या कोडें आळंगीन ॥२॥","नाहीं पूर्व पुण्य मज पापरासी । म्हणोनि पायांसी अंतरलों ॥३॥","अलभ्य लाभ कैंचा संचितावेगळा । विनवी गोपाळा दास तुका ॥४॥"],theme:"विठ्ठलदर्शनाची ओढ व शरणागती",reviewNote:"'कइं' आणि 'कैंचा' या जुन्या शब्दरूपांचे प्रमाणित मुद्रित वाचन तपासावे."},
{number:3900,lines:["मोलाचें आयुष्य वेचुनियां जाय । पूर्वपुण्यें होय लाभ याचा ॥१॥","अनंतजन्मींचे शेवट पाहतां । नर देह हातां आला तुझ्या ॥ध्रु.॥","कराल ते जोडी येईंल कार्यासी । ध्यावें विठ्ठलासी सुखालागीं ॥२॥","सांचलिया धन होईंल ठेवणें । तैसा नारायण जोडी करा ॥३॥","करा हरिभक्ती परलोकीं ये कामा । सोडवील यमापासोनियां ॥४॥","तुका म्हणे करा आयुष्याचें मोल । नका वेचूं बोल नामेंविण ॥५॥"],theme:"मानवी जन्माचे मोल व नामस्मरण",reviewNote:"'पूर्वपुण्यें' व 'सांचलिया' या शब्दांचे संदर्भानुसार अर्थ स्पष्ट करावेत."}
];
const drafts=[...(window.__abhangReview39013910||[]),...(window.__abhangReview39113920||[])];
const items=[...opening,...drafts.map(p=>{
 const lines=Array.isArray(p.lines)?p.lines.filter(Boolean):String(p.text||p.verse||"").split(/\n+/).filter(Boolean);
 const title=String(p.title||lines[0]||("अभंग "+p.number)).replace(/॥[०-९0-9]+॥/g,"").trim();
 return {
  number:Number(p.number),lines,title,
  theme:p.theme||"तुकाराम गाथा • भक्ती व जीवनचिंतन",
  source:p.source||"TransLiteral • ३९०१–४००० संग्रह",
  crossCheck:p.crossCheck||"विकिस्रोत • गाथा ३९०१–४२००",
  reviewNote:p.reviewNote||"मुद्रित गाथेशी अंतिम पाठताळमेळ बाकी."
 };
})].sort((a,b)=>a.number-b.number);
if(items.length!==23||items[0].number!==3898||items[items.length-1].number!==3920) throw new Error("Gatha batch 3898–3920 sequence validation failed");
for(let i=1;i<items.length;i++) if(items[i].number!==items[i-1].number+1) throw new Error("Gatha sequence gap at "+items[i].number);
window.__abhangLocal391440=[...(window.__abhangLocal391440||[]),...items];
window.__santshreshthaAbhangLocal38983920Ready=true;
})();