/* =====================================================================
   NESTORY ADVENTURE CARD: a child who moves up a reading level unlocks "Saqr and the Ink King" (quest.html).
   Shown on the home page and on the "You moved up!" page. Never shown while reading or in any test. Database: nest-quest.sql
   ===================================================================== */
const NSQuest = (() => {
let D = null;
const pic = "img/quest/saqr-art.webp", CSS = `.qst{display:flex;gap:16px;align-items:center;background:#FFF4DE}.qst>img{width:132px;flex-shrink:0}.qst h2{margin:0 0 4px;text-align:left}.qst p{margin:0 0 10px;font-weight:700;color:var(--muted)}.qst a.btn{text-decoration:none}.qst .new{display:inline-block;background:var(--sun);color:var(--navy);font-weight:900;font-size:13px;border-radius:999px;padding:3px 11px;margin-bottom:6px}.qst .st{font-size:26px;letter-spacing:3px;color:#D98200;line-height:1}@media(max-width:480px){.qst>img{width:92px}}`;
function card(){
  if(!D || !D.ok || !ns.band || ns.retest) return "";
  if(!D.open) return `<div class="card qst"><img src="${pic}" alt="Saqr and his falcon"><div style="flex:1"><h2>Saqr and the Ink King</h2><p>Try the first part now. 🔒 Move up a reading level to unlock the whole adventure!</p><a class="btn green" href="quest.html">Play the first part ➜</a></div></div>`;
  const b = D.best;
  return `<div class="card qst"><img src="${pic}" alt="Saqr and his falcon"><div style="flex:1">${b ? "" : `<span class="new">New for ${bandName(ns.band)} level</span>`}<h2>Saqr and the Ink King</h2>${b ? `<div class="st" role="img" aria-label="Best: ${b.stars} of 3 stars">${"★".repeat(b.stars)}${"☆".repeat(3 - b.stars)}</div>` : ""}<p>${b ? "Can you beat your best run?" : "You've unlocked an adventure! Run, jump and win back the stolen words."}</p><a class="btn green" href="quest.html">${b ? "Play again" : "Play now"} ➜</a></div></div>`;
}
function init(){
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  const _load = window.loadMe, _home = SCREENS.home, _res = SCREENS.result;
  window.loadMe = async function(){ await _load.apply(this, arguments); try{ const r = await db.rpc("ns_my_quest"); D = r.error ? null : r.data; }catch(e){ D = null; } };
  const put = h => { const c = card(); return !c || !h.includes('class="hi">Hello,') ? h : D.open && !D.best && h.includes('<div class="card"><div class="bandcard">') ? h.replace('<div class="card"><div class="bandcard">', m => c + m) : h.includes('<div class="card wcard"') ? h.replace('<div class="card wcard"', m => c + m) : h.replace(/(\s*<\/div>\s*)$/, m => c + m); };
  SCREENS.home = function(){ return put(_home()); };
  SCREENS.result = function(){ const h = _res(); return R && R.kind === "check" && R.up && D && D.open ? h.replace(/(\s*<\/div>\s*)$/, m => card() + m) : h; };
}
return { init };
})();
