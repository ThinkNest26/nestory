/* =====================================================================
   FAMILY WORDS ON THE CHILDREN'S PAGES (read.html and arabic.html)
   In a family account there is no teacher, so "your teacher" becomes
   "your grown-up" (أهلك). Only the page's own messages are marked, with an
   invisible character (U+2060), so stories and questions never change.
   ===================================================================== */
let FAMK = false;
const FAMK_M = "\u2060";
const FAMK_AR = { "مُعَلِّمِكَ": "أَهْلِكَ", "مُعَلِّمُكَ": "أَهْلُكَ", "مُعَلِّمَكَ": "أَهْلَكَ", "لِمُعَلِّمِي": "لِأَهْلِي", "مُعَلِّمِي": "أَهْلِي", "وَيُرْسِلُ": "وَيُرْسِلُونَ", "لِيُصَحِّحَهَا": "لِيُصَحِّحُوهَا" };
function famText(t){
  t = String(t == null ? "" : t); if(!t.includes(FAMK_M)) return t;
  if(FAMK){ t = t.replace(/(your|my)\u2060 teacher/gi, "$1 grown-up"); Object.keys(FAMK_AR).forEach(k => { t = t.split(FAMK_M + k).join(FAMK_AR[k]); }); }
  return t.split(FAMK_M).join("");
}
function famWords(root){
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); let n;
  while((n = w.nextNode())) if(n.nodeValue.includes(FAMK_M)) n.nodeValue = famText(n.nodeValue);
}
async function famCheck(){ try{ const r = await db.rpc("ns_my_home"); FAMK = !r.error && r.data === true; }catch(e){ FAMK = false; } }
