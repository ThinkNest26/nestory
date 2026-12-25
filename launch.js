/* =====================================================================
   NESTORY LAUNCH KIT
   free: true  = free launch (prices hidden, everything open)
   free: false = the plans and prices come back. When you do this, also put
                 the date in freeEnded (for example "2027-06-01") so every
                 family gets a fresh 7-day trial from that day.
   ===================================================================== */
const LAUNCH = { free: true, freeEnded: "" };
document.documentElement.classList.add(LAUNCH.free ? "is-free" : "is-paid");
(function(){
  "use strict";
  const e = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const YEARS = [["FS1", "FS1 (Pre-K)"], ["FS2", "FS2 (KG1)"], ["Year 1", "Year 1 (KG2)"], ["Year 2", "Year 2 (Grade 1)"], ["Year 3", "Year 3 (Grade 2)"], ["Year 4", "Year 4 (Grade 3)"], ["Year 5", "Year 5 (Grade 4)"], ["Year 6", "Year 6 (Grade 5)"]];
  const CURR = ["British", "American", "IB", "UAE Ministry of Education", "Egyptian", "Indian", "Home education", "Other"];
  const HEARD = ["A friend or family", "My child's school", "Facebook or Instagram", "WhatsApp", "Google search", "Another ThinkNest platform", "An event", "Other"];
  const CC = "AE,EG,QA,SA,KW,OM,BH,GB,US,|,AF,AL,DZ,AD,AO,AR,AM,AU,AT,AZ,BS,BD,BB,BY,BE,BZ,BJ,BT,BO,BA,BW,BR,BN,BG,BF,BI,KH,CM,CA,CV,CF,TD,CL,CN,CO,KM,CG,CD,CR,CI,HR,CU,CY,CZ,DK,DJ,DM,DO,EC,SV,GQ,ER,EE,SZ,ET,FJ,FI,FR,GA,GM,GE,DE,GH,GR,GD,GT,GN,GW,GY,HT,HN,HK,HU,IS,IN,ID,IR,IQ,IE,IT,JM,JP,JO,KZ,KE,KI,KG,LA,LV,LB,LS,LR,LY,LI,LT,LU,MG,MW,MY,MV,ML,MT,MR,MU,MX,MD,MC,MN,ME,MA,MZ,MM,NA,NP,NL,NZ,NI,NE,NG,KP,MK,NO,PK,PS,PA,PG,PY,PE,PH,PL,PT,RO,RU,RW,WS,SM,ST,SN,RS,SC,SL,SG,SK,SI,SB,SO,ZA,KR,SS,ES,LK,SD,SR,SE,CH,SY,TW,TJ,TZ,TH,TL,TG,TO,TT,TN,TR,TM,UG,UA,UY,UZ,VU,VE,VN,YE,ZM,ZW".split(",");
  const TZ = { "Asia/Dubai": "AE", "Africa/Cairo": "EG", "Asia/Qatar": "QA", "Asia/Riyadh": "SA", "Asia/Kuwait": "KW", "Asia/Muscat": "OM", "Asia/Bahrain": "BH", "Europe/London": "GB" };
  let DN = null; try{ DN = new Intl.DisplayNames(["en"], { type: "region" }); }catch(x){}
  const cName = c => { try{ return DN ? DN.of(c) : c; }catch(x){ return c; } };
  function countryOptions(sel){
    let g = ""; try{ g = TZ[Intl.DateTimeFormat().resolvedOptions().timeZone] || ""; }catch(x){}
    const cur = sel || (g ? cName(g) : ""), i = CC.indexOf("|"), top = CC.slice(0, i).map(cName), rest = CC.slice(i + 1).map(cName).sort((a, b) => a.localeCompare(b));
    const o = n => `<option${n === cur ? " selected" : ""}>${e(n)}</option>`;
    return `<option value="">Choose a country</option>${top.map(o).join("")}<option disabled>──────</option>${rest.map(o).join("")}`;
  }
  const opts = (L, sel, first) => `<option value="">${first}</option>` + L.map(x => `<option${x === sel ? " selected" : ""}>${e(x)}</option>`).join("");
  const yearChips = (sel, name) => YEARS.map(([v, l]) => `<label class="lk-chip"><input type="checkbox" name="${name}" value="${v}"${(sel || []).includes(v) ? " checked" : ""}><span>${l}</span></label>`).join("");
  const picked = (root, name) => [...root.querySelectorAll(`input[name="${name}"]:checked`)].map(x => x.value);

  /* ---- the ThinkNest bird carrying the feedback sign (her own artwork: tn-bird-*.webp, beside this file) ---- */
  const HERE = (document.currentScript || {}).src || location.href;
  const signCss = `.tnsign{display:block;position:relative;width:210px;pointer-events:none;transform-origin:55% 20%}.tnsign.big{width:224px}
  .tnsign img{display:block;width:100%;height:auto;max-width:none;margin:0;padding:0;border:0;border-radius:0;background:none;box-shadow:none;pointer-events:auto;clip-path:polygon(0 30%,19% 30%,38% 18%,38% 0,82% 0,100% 38%,100% 100%,0 100%)}
  button:focus-visible>.tnsign{outline:3px solid #1670B5;outline-offset:3px;border-radius:14px}
  @media(max-width:600px){.tnsign{width:158px}.tnsign.big{width:176px}}
  @media(prefers-reduced-motion:no-preference){.tnsign.fly{animation:tnsFly 2.4s cubic-bezier(.3,.6,.35,1) both}.tnsign.fly.rt{animation-name:tnsFlyR}.tnsign.fly img{animation:tnsSwing .8s ease-in-out 3}
  button:hover>.tnsign img,button:focus-visible>.tnsign img{animation:tnsSwing .8s ease-in-out 2}}
  .tnsign img{transform-origin:55% 25%}
  @keyframes tnsFly{0%{transform:translate(-280px,-150px)}55%{transform:translate(-40px,-46px)}80%{transform:translate(0,-10px)}100%{transform:none}}
  @keyframes tnsFlyR{0%{transform:translate(280px,-150px)}55%{transform:translate(44px,-46px)}80%{transform:translate(0,-10px)}100%{transform:none}}
  @keyframes tnsSwing{0%,100%{transform:none}30%{transform:rotate(3deg)}70%{transform:rotate(-3deg)}}`;
  document.addEventListener("animationend", e => { if(/^tnsFly/.test(e.animationName)) e.target.classList.remove("fly"); });
  const SIGNS = { feedback: ["tn-bird-give-feedback.webp?v=2", "Give feedback", 520, 323], rate: ["tn-bird-rate-us.webp?v=2", "Rate us and give feedback", 520, 336], ar: ["tn-bird-arabic.webp?v=2", "قيّم تجربتك وشاركنا رأيك", 520, 336] };
  /* which: feedback, rate or ar. It flies in once per visit */
  function birdSign(which, right){
    let first = false; try{ first = !sessionStorage.getItem("tn-bird-in"); sessionStorage.setItem("tn-bird-in", "1"); }catch(e){}
    const [f, words, w, h] = SIGNS[which];
    return `<span class="tnsign${which === "feedback" ? "" : " big"}${first ? " fly" : ""}${right ? " rt" : ""}"><img src="${new URL(f, HERE).href}" width="${w}" height="${h}" alt="${words}" draggable="false"></span>`;
  }
  const css = document.createElement("style");
  css.textContent = `${signCss}
  .lk-sign{all:unset;box-sizing:border-box;cursor:pointer;pointer-events:none;display:block;width:max-content;max-width:100%;margin:0 auto 10px}
  .is-free .paid-only,.is-paid .free-only{display:none!important}
  .lk-chips{display:flex;flex-wrap:wrap;gap:8px}label.lk-chip{display:inline-block;margin:0;cursor:pointer}.lk-chip input{position:absolute;opacity:0;width:1px;height:1px}.lk-chip span{display:block;border:1.5px solid #D6E7F5;border-radius:999px;padding:7px 13px;font:700 14px Nunito,system-ui,sans-serif;color:#0B2A5B;background:#fff}
  .lk-chip input:checked+span{background:#0B2A5B;border-color:#0B2A5B;color:#fff}.lk-chip input:focus-visible+span{outline:3px solid #1670B5;outline-offset:2px}
  .lk-back{position:fixed;inset:0;background:rgba(10,31,77,.45);z-index:9000;display:flex;align-items:center;justify-content:center;padding:16px}
  .lk-box{background:#fff;color:#0A1F4D;border-radius:22px;width:100%;max-width:520px;max-height:92vh;overflow:auto;padding:24px;font:600 16px/1.5 Nunito,system-ui,sans-serif;text-align:start}
  .lk-box h2{font:600 24px/1.2 Fredoka,Nunito,sans-serif;color:#0B2A5B;margin:0 0 4px}.lk-box p{margin:0 0 10px;color:#5A6679}.lk-box .lk-l{display:block;font-weight:800;color:#0B2A5B;font-size:15px;margin:14px 0 6px}
  .lk-box textarea,.lk-box select,.lk-box input[type=text]{width:100%;box-sizing:border-box;border:1.5px solid #D6E7F5;border-radius:12px;padding:10px 12px;font:600 16px Nunito,system-ui,sans-serif;color:#0A1F4D;background:#fff;text-align:start;text-transform:none;letter-spacing:0}
  .lk-stars{display:flex;gap:4px;border:0;padding:0;margin:0}.lk-stars button{background:none;border:0;cursor:pointer;font-size:38px;line-height:1;color:#CBD5E1;padding:2px 4px}.lk-stars button.on{color:#FBB800}
  .lk-row{display:flex;gap:10px;margin-top:18px;align-items:center;flex-wrap:wrap}.lk-b{background:#0B2A5B;color:#fff;border:0;border-radius:12px;padding:12px 20px;font:800 16px Nunito,system-ui,sans-serif;cursor:pointer}.lk-b:disabled{opacity:.6}.lk-n{background:none;border:0;color:#1670B5;font:800 15px Nunito,system-ui,sans-serif;cursor:pointer;padding:12px 8px}
  .lk-c{display:flex;gap:10px;align-items:flex-start;margin-top:14px;font-weight:700;color:#0A1F4D;font-size:15px;cursor:pointer}.lk-c input{width:19px;height:19px;margin:2px 0 0;flex:none}
  .lk-share{background:#F5F9FD;border:1px solid #D6E7F5;border-radius:14px;padding:2px 14px 14px;margin-top:14px}.lk-err{color:#A2402F;font-weight:800;margin-top:10px}
  .lk-bar{text-align:center;padding:4px 16px 26px;font:700 14px Nunito,system-ui,sans-serif;color:#5A6679}`;
  document.head.appendChild(css);

  const TXT = {
    en: { t: "How is Nestory going?", p: "Your answers help us make it better. It takes a minute.", s: "How many stars would you give it?", l: "What do you like about it?", i: "What could be better?", sh: "Yes, Nestory may share what I like about it on its website and social media.", shp: "Leave this empty to keep your feedback private.", n: "Name to show", nh: "For example: Sara, mum of two. Leave empty to show no name. Please don't include your child's name.", send: "Send feedback", no: "Not now", e1: "Please choose a number of stars.", e2: "That didn't send. Please try again in a moment.", ok: "Thank you!", okp: "We read every message.", okc: "If you change your mind about sharing, email info@thinknesthub.com and we'll take it down.", c: "Close", b: "Give feedback", sn: (n) => `${n} ${n === 1 ? "star" : "stars"}` },
    ar: { t: "ما رأيك في Nestory؟", p: "إجاباتك تساعدنا على تحسينه. لن يستغرق الأمر سوى دقيقة.", s: "كم نجمة تعطيه؟", l: "ما الذي يعجبك فيه؟", i: "ما الذي يمكن تحسينه؟", sh: "نعم، يمكن لـ Nestory نشر ما أعجبني على موقعه ووسائل التواصل الاجتماعي.", shp: "اترك هذا المربّع فارغًا ليبقى رأيك خاصًّا.", n: "الاسم الذي يظهر", nh: "مثلًا: سارة، أم لطفلين. اتركه فارغًا كي لا يظهر أي اسم. يرجى عدم كتابة اسم طفلك.", send: "أرسل رأيك", no: "ليس الآن", e1: "يرجى اختيار عدد النجوم.", e2: "لم يُرسل. يرجى المحاولة بعد قليل.", ok: "شكرًا لك!", okp: "نقرأ كل رسالة.", okc: "إذا غيّرت رأيك بشأن النشر، راسلنا على info@thinknesthub.com وسنزيله.", c: "إغلاق", b: "شاركنا رأيك", sn: (n) => n === 1 ? "نجمة واحدة" : n === 2 ? "نجمتان" : `${n} نجوم` }
  };
  function box(html, ar){
    const b = document.createElement("div"), was = document.activeElement; b.className = "lk-back"; b.innerHTML = `<div class="lk-box" role="dialog" aria-modal="true" dir="${ar ? "rtl" : "ltr"}">${html}</div>`;
    const key = x => { if(x.key === "Escape") shut(); };
    function shut(){ b.remove(); document.removeEventListener("keydown", key); try{ was && was.focus(); }catch(x){} }
    document.addEventListener("keydown", key); document.body.appendChild(b); return { el: b.firstElementChild, shut };
  }
  const snooze = () => { try{ localStorage.setItem("ns-fb-later", String(Date.now() + 14 * 864e5)); }catch(x){} };

  function feedback(db, lang){
    if(document.querySelector(".lk-back")) return;
    const T = TXT[lang === "ar" ? "ar" : "en"]; let stars = 0;
    const { el, shut } = box(`<h2>${T.t}</h2><p>${T.p}</p><span class="lk-l">${T.s}</span><div class="lk-stars">${[1, 2, 3, 4, 5].map(n => `<button type="button" data-n="${n}" aria-label="${T.sn(n)}" aria-pressed="false">★</button>`).join("")}</div>
      <label class="lk-l" for="lkL">${T.l}</label><textarea id="lkL" rows="3" maxlength="800"></textarea><label class="lk-l" for="lkI">${T.i}</label><textarea id="lkI" rows="2" maxlength="800"></textarea>
      <div class="lk-share"><label class="lk-c"><input type="checkbox" id="lkS"><span>${T.sh}<br><small style="color:#5A6679">${T.shp}</small></span></label><div id="lkN" hidden><label class="lk-l" for="lkNm">${T.n}</label><input type="text" id="lkNm" maxlength="60"><small style="color:#5A6679">${T.nh}</small></div></div>
      <div class="lk-err" role="alert"></div><div class="lk-row"><button type="button" class="lk-b">${T.send}</button><button type="button" class="lk-n">${T.no}</button></div>`, lang === "ar");
    const q = s => el.querySelector(s), er = q(".lk-err");
    el.querySelectorAll(".lk-stars button").forEach(b => b.onclick = () => { stars = +b.dataset.n; el.querySelectorAll(".lk-stars button").forEach(x => { x.classList.toggle("on", +x.dataset.n <= stars); x.setAttribute("aria-pressed", +x.dataset.n === stars); }); });
    q("#lkS").onchange = () => { q("#lkN").hidden = !q("#lkS").checked; };
    q(".lk-n").onclick = () => { snooze(); shut(); };
    q(".lk-b").onclick = async () => {
      if(!stars){ er.textContent = T.e1; return; } er.textContent = ""; q(".lk-b").disabled = true; const shared = q("#lkS").checked && !!q("#lkL").value.trim();
      let ok = false; try{ const r = await db.rpc("ns_feedback_send", { p: { stars, liked: q("#lkL").value, improve: q("#lkI").value, share_ok: shared, show_name: q("#lkNm").value } }); ok = !r.error && r.data && r.data.ok; }catch(x){}
      if(!ok){ er.textContent = T.e2; q(".lk-b").disabled = false; return; }
      snooze(); el.innerHTML = `<h2>${T.ok}</h2><p>${T.okp}</p>${shared ? `<p>${T.okc}</p>` : ""}<div class="lk-row"><button type="button" class="lk-b">${T.c}</button></div>`; el.querySelector(".lk-b").onclick = shut; el.querySelector(".lk-b").focus();
    };
    q(".lk-stars button").focus();
  }

  /* the adult's own details: new teachers are asked once, everyone can change them later */
  function details(db, rec, kind, name){
    if(document.querySelector(".lk-back")) return; const c = rec || {}, fam = (c.kind || kind) === "family";
    const { el, shut } = box(`<h2>${rec ? "Your details" : "Tell us a little about you"}</h2><p>This helps us plan the right texts and support. It stays with the ThinkNest team.</p>
      <label class="lk-l" for="lkNa">Your name</label><input type="text" id="lkNa" maxlength="80" value="${e(c.name || name || "")}"><label class="lk-l" for="lkCo">Country</label><select id="lkCo">${countryOptions(c.country)}</select>
      <label class="lk-l" for="lkCu">Curriculum</label><select id="lkCu">${opts(CURR, c.curriculum, "Choose a curriculum")}</select><span class="lk-l">${fam ? "Your children's year groups" : "Year groups you teach"}</span><div class="lk-chips">${yearChips(c.grades, "lkY")}</div>
      <label class="lk-l" for="lkHe">How did you hear about us?</label><select id="lkHe">${opts(HEARD, c.heard, "Choose one")}</select>
      <label class="lk-c"><input type="checkbox" id="lkNe"${c.news_ok ? " checked" : ""}><span>Email me ThinkNest news and offers. I can stop this any time.</span></label>
      <div class="lk-err" role="alert"></div><div class="lk-row"><button type="button" class="lk-b">Save</button><button type="button" class="lk-n">${rec ? "Cancel" : "Not now"}</button></div>`);
    const v = s => el.querySelector(s).value.trim();
    el.querySelector(".lk-n").onclick = () => { try{ if(!rec) localStorage.setItem("ns-det-later", String(Date.now() + 14 * 864e5)); }catch(x){} shut(); };
    el.querySelector(".lk-b").onclick = async () => { const b = el.querySelector(".lk-b"); if(!v("#lkCo") || !v("#lkCu")){ el.querySelector(".lk-err").textContent = "Please choose a country and a curriculum."; return; } b.disabled = true;
      const p = { kind: fam ? "family" : "teacher", name: v("#lkNa"), country: v("#lkCo"), curriculum: v("#lkCu"), grades: picked(el, "lkY"), heard: v("#lkHe"), news_ok: el.querySelector("#lkNe").checked };
      let ok = false; try{ const r = await db.rpc("ns_customer_save", { p }); ok = !r.error && r.data && r.data.ok; }catch(x){}
      if(!ok){ b.disabled = false; el.querySelector(".lk-err").textContent = "That didn't save. Please try again in a moment."; return; } me = Object.assign({}, rec, p); shut(); };
  }
  let me = null;
  const later = k => { try{ return +(localStorage.getItem(k) || 0) > Date.now(); }catch(x){ return false; } };
  function bar(html){ let b = document.getElementById("lkBar"); if(!b){ b = document.createElement("div"); b.id = "lkBar"; b.className = "lk-bar"; document.body.appendChild(b); } b.innerHTML = html; return b; }

  /* signed-in parents and teachers (app.html) */
  async function adult(db, user, isFamily){
    try{
      const m = await db.rpc("ns_customer_me"); if(m.error) return; me = m.data;
      const nf = (user.user_metadata || {}).ns_family;
      if(!me && nf && nf.country){ const p = { kind: "family", name: nf.contact || "", country: nf.country, curriculum: nf.curriculum || "", grades: nf.grades || [], heard: nf.heard || "", news_ok: !!nf.news_ok }; const r = await db.rpc("ns_customer_save", { p }); if(!r.error && r.data && r.data.ok) me = p; }
      const um = user.user_metadata || {}, sf = um.ns_school || um.ns_solo || um.ns_join;
      if(!me && sf && sf.country){ const p = { kind: "teacher", name: sf.contact || "", country: sf.country, curriculum: sf.curriculum || "", grades: sf.grades || [], heard: sf.heard || "", news_ok: !!sf.news_ok }; const r = await db.rpc("ns_customer_save", { p }); if(!r.error && r.data && r.data.ok) me = p; }
      const own = await db.rpc("ns_is_owner"), v = await db.rpc("ns_visit");
      const b = bar(`<button type="button" class="lk-sign" data-f>${birdSign("feedback")}</button><button type="button" class="lk-n" data-d>Your details</button>`);
      b.querySelector("[data-f]").onclick = () => feedback(db, "en"); b.querySelector("[data-d]").onclick = () => details(db, me, isFamily ? "family" : "teacher", nf && nf.contact);
      if(own.data === true) return;
      if(!me && !later("ns-det-later")) return details(db, null, isFamily ? "family" : "teacher", nf && nf.contact);
      if(v.data && v.data.ask && !later("ns-fb-later")) setTimeout(() => feedback(db, "en"), 20000);
    }catch(x){}
  }
  /* parents with a parent code (parent.html) */
  async function parent(db, lang){
    try{ const v = await db.rpc("ns_visit"); if(v.error || !v.data || !v.data.adult) return; parentBar(db, lang); if(v.data && v.data.ask && !later("ns-fb-later")) setTimeout(() => { if(document.getElementById("lkBar")) feedback(db, lang()); }, 20000); }catch(x){}
  }
  function parentBar(db, lang){ const b = bar(`<button type="button" class="lk-sign">${birdSign(lang() === "ar" ? "ar" : "feedback", lang() === "ar")}</button>`); b.querySelector("button").onclick = () => feedback(db, lang()); }
  function clear(){ const b = document.getElementById("lkBar"); if(b) b.remove(); }

  /* front page: real, approved words only. The section stays hidden until there is one. */
  async function testimonials(db, sec, grid){
    try{ const { data, error } = await db.rpc("ns_testimonials"); if(error || !Array.isArray(data) || !data.length) return;
      grid.innerHTML = data.map(t => `<figure class="lk-t" dir="auto"><div role="img" aria-label="${t.stars} out of 5 stars" style="color:#B98500;font-size:20px;letter-spacing:2px">${"★".repeat(t.stars)}<span style="color:#CBD5E1">${"★".repeat(5 - t.stars)}</span></div><blockquote>${e(t.quote)}</blockquote><figcaption>${e([t.name, t.who === "teacher" ? "Teacher" : "Parent", t.country].filter(Boolean).join(" · "))}</figcaption></figure>`).join("");
      sec.hidden = false; }catch(x){}
  }
  window.LK = { esc: e, YEARS, CURR, HEARD, countryOptions, opts, yearChips, picked, feedback, details, adult, parent, parentBar, clear, testimonials };
})();
