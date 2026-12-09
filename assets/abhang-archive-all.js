/* Santshreshtha — deterministic sequential loader for all local Tukaram Gatha batches 441–1500. */
(function(){
"use strict";
const files=["assets/abhang-441-490-local.js","assets/abhang-491-540-local.js","assets/abhang-541-590-local.js","assets/abhang-591-640-local.js","assets/abhang-641-690-local.js","assets/abhang-691-740-local.js","assets/abhang-741-790-local.js","assets/abhang-791-840-local.js","assets/abhang-841-890-local.js","assets/abhang-891-940-local.js","assets/abhang-941-990-local.js","assets/abhang-991-1040-local.js","assets/abhang-1041-1090-local.js","assets/abhang-1091-1140-local.js","assets/abhang-1141-1190-local.js","assets/abhang-1191-1240-local.js","assets/abhang-1241-1290-local.js","assets/abhang-1291-1340-local.js","assets/abhang-1341-1390-local.js","assets/abhang-1391-1440-local.js","assets/abhang-1441-1490-local.js","assets/abhang-1491-1500-local.js"];
let index=0;
function loadNext(){
 if(index>=files.length){
  window.__santshreshthaAllAbhangsReady=true;
  window.dispatchEvent(new Event("santshreshthaAbhangsReady"));
  return;
 }
 const script=document.createElement("script");
 script.src=files[index++];
 script.onload=loadNext;
 script.onerror=function(){
  window.__santshreshthaArchiveLoadError=script.src;
  const status=document.getElementById("archiveLoadStatus");
  if(status) status.textContent="अभंग संग्रह लोड करताना अडथळा: "+script.src+" — पृष्ठ पुन्हा उघडा.";
 };
 document.head.appendChild(script);
}
loadNext();
})();