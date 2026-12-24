/* =====================================================================
   NESTORY'S NATURAL ENGLISH VOICE (Azure neural voices, through Nestory's own "en-tts" function).
   Children choose Sonia or Ryan in "Aa My reading". Each passage is recorded once and kept, so the next child hears it straight away.
   If the voice can't be reached, the device's own voice reads instead.
   ===================================================================== */
const NVoice = (() => {
const URL_ = "https://zmncqutjtgwxlvrdgwiq.supabase.co/functions/v1/en-tts", NAMES = { sonia: "Sonia", ryan: "Ryan" }, URLS = {}, AU = new Audio();
let opened = false, tok = 0, offUntil = 0, timer = 0, end = null;
/* iPads only play sound after a touch, so the player is opened silently on the first one */
["pointerdown", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, () => { if(opened) return; opened = true;
  try{ AU.src = "data:audio/wav;base64,UklGRkQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSAAAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA=="; const p = AU.play(); if(p && p.catch) p.catch(() => { opened = false; }); }catch(e){ opened = false; } }, { capture: true, passive: true }));
const prefsNow = () => { try{ return JSON.parse(localStorage.getItem("ns_prefs") || "{}") || {}; }catch(e){ return {}; } };
const voice = () => NAMES[prefsNow().voice] ? prefsNow().voice : "sonia";
const SKIP = /[\u{1F000}-\u{1FAFF}\u{1F1E6}-\u{1F1FF}\u{2190}-\u{2BFF}\u{FE0F}\u{200D}\u2060]/u;
const clean = t => [...String(t || "")].map(c => c === "\u2060" ? "" : SKIP.test(c) ? " " : c).join("").replace(/\s+/g, " ").trim();
function url(t, slow, v = voice()){ const k = v + (slow ? "|s|" : "|n|") + t; if(URLS[k]) return Promise.resolve(URLS[k]); if(Date.now() < offUntil || !window.fetch) return Promise.reject(0);
  const c = window.AbortController ? new AbortController() : null, w = setTimeout(() => c && c.abort(), 9000);
  return fetch(URL_, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ text: t, voice: v, rate: slow ? -26 : -8 }), signal: c ? c.signal : undefined })
    .then(r => r.ok ? r.json() : Promise.reject(r.status)).then(j => { clearTimeout(w); if(!j || !j.url) throw 0; return URLS[k] = j.url; }, e => { clearTimeout(w); offUntil = Date.now() + 120000; throw e; }); }
/* how long each letter takes: the voice rests at commas, and for longer at full stops */
function clock(t){ const L = []; let n = 0; for(let i = 0; i < t.length; i++){ L.push(n); const c = t[i], nx = t[i + 1]; n += SKIP.test(c) || /[\uD800-\uDFFF]/.test(c) ? 0 : 1; if(/[,;:.!?…]/.test(c) && (!nx || /[\s”"’')]/.test(nx))) n += /[.!?…]/.test(c) ? 9 : c === "," ? 3 : 5; }
  /* no rest after the last full stop */ const tail = (t.match(/[.!?…]+[”"’')]*\s*$/) || [""])[0].match(/[.!?…]/g); n -= tail ? tail.length * 9 : 0; return { L, n: Math.max(1, n) }; }
function stop(){ tok++; clearInterval(timer); end = null; try{ AU.pause(); }catch(e){} }
/* o: slow, voice, at(letter number) while reading, done(), fail() when the device should read instead */
function say(text, o = {}){ stop(); const my = tok, t = clean(text); if(!t){ setTimeout(() => my === tok && o.done && o.done(), 0); return; }
  if(t.length > 850) return my === tok && o.fail && o.fail();
  url(t, o.slow, o.voice).then(u => { if(my !== tok) return; const K = clock(String(text)); let over = false;
    const fin = f => { if(over || my !== tok) return; over = true; clearInterval(timer); f && f(); };
    AU.onended = () => fin(o.done); AU.onerror = () => fin(o.fail); AU.src = u; const p = AU.play(); if(p && p.catch) p.catch(e => { if(my === tok && e && e.name !== "AbortError") fin(o.fail); });
    if(o.at) timer = setInterval(() => { if(my !== tok) return clearInterval(timer); const d = AU.duration; if(!d || !isFinite(d)) return; const x = Math.max(0, Math.min(1, (AU.currentTime - .1) / Math.max(.5, d - .35))) * K.n; let i = K.L.findIndex(v => v > x); if(i < 0) i = K.L.length; o.at(Math.max(0, i - 1)); }, 120);
  }).catch(() => { if(my === tok && o.fail) o.fail(); }); }
/* long text in pieces, cut only at the end of a sentence */
function parts(t){ t = clean(t); if(t.length <= 480) return t ? [t] : []; const out = []; let cur = ""; t.split(/(?<=[.!?…][”"’']?)\s+/).forEach(x => { if(cur && (cur + " " + x).length > 480){ out.push(cur); cur = x; } else cur = cur ? cur + " " + x : x; }); if(cur) out.push(cur); return out; }
function sayAll(text, o = {}){ const P = parts(text); let i = 0; const next = () => { if(i >= P.length) return o.done && o.done(); const k = i++; if(P[i]) url(P[i], o.slow).catch(() => {}); say(P[k], { slow: o.slow, done: next, fail: () => o.fail && o.fail(P.slice(k).join(" ")) }); }; if(P.length) next(); else stop(); }
const warm = (t, slow) => { const c = clean(t); if(c && c.length <= 850) url(c, slow).catch(() => {}); };
return { say, sayAll, stop, warm, voice, NAMES, player: AU };
})();
