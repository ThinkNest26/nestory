/* =====================================================================
   NESTORY KEEP: a child's work is never lost
   1. A test in progress is kept on the device after every answer, so a refresh or a closed page carries on from the same question.
   2. A finished piece of work that can't be sent (no internet) is kept on the device and sent by itself later.
   Everything is stored under the child's own id, so children can share an iPad.
   ===================================================================== */
const Keep = (() => {
const get = k => { try{ return JSON.parse(localStorage.getItem(k) || "null"); }catch(e){ return null; } };
const set = (k, v) => { try{ if(v == null || (Array.isArray(v) && !v.length)) localStorage.removeItem(k); else localStorage.setItem(k, JSON.stringify(v)); return true; }catch(e){ return false; } };
const now_ = (app, sid) => `ns_now_${app}_${sid}`, out_ = (app, sid) => `ns_out_${app}_${sid}`;
const wait = n => new Promise(r => setTimeout(r, n)), quick = () => window.__tapGap != null;
/* the test in progress */
const hold = (app, sid, o) => set(now_(app, sid), Object.assign({ at: Date.now() }, o));
const held = (app, sid) => { const o = get(now_(app, sid)); if(!o) return null; if(Date.now() - o.at > 864e5){ set(now_(app, sid)); return null; } return o; };
const drop = (app, sid) => set(now_(app, sid));
/* finished work waiting to be sent */
const list = (app, sid) => get(out_(app, sid)) || [];
const waiting = (app, sid, kinds) => list(app, sid).filter(j => !kinds || kinds.includes(j.kind)).length;
/* one try. answer: { done, ok, data }. done = the server gave a clear answer */
async function once(db, j){ let r = null; try{ r = await db.rpc(j.fn, j.args); }catch(e){}
  if(r && r.error && r.error.code === "PGRST202" && j.args && "p_band" in j.args && j.fn === "ns_save_read"){ const a = Object.assign({}, j.args); delete a.p_band; try{ r = await db.rpc(j.fn, a); }catch(e){ r = null; } }
  return r && !r.error && r.data != null ? { done: true, ok: r.data.ok !== false && !r.data.error, data: r.data } : { done: false }; }
/* did an earlier try arrive after all? count = how many of these the child has now */
async function arrived(j, counts){ const f = counts && counts[j.kind]; if(!f || j.had == null) return false; try{ const n = await f(j); return n != null && n > j.had; }catch(e){ return false; } }
/* send now: up to 3 tries, then keep it on the device. answer: { ok, data } or { queued: true } or { ok: false } */
async function send(db, app, sid, job, counts, say){
  const j = Object.assign({ at: Date.now(), tries: 0 }, job);
  for(let k = 0; k < 3; k++){ const r = await once(db, j); if(r.done) return r;
    if(k < 2){ if(!k && say) say(); await wait(quick() ? 20 : k ? 3500 : 1200); }
    if(await arrived(j, counts)) return { done: true, ok: true, data: { ok: true, again: true } }; }
  if(job.noqueue) return { ok: false };
  return set(out_(app, sid), list(app, sid).concat(j).slice(-40)) ? { ok: false, queued: true } : { ok: false }; }
/* send what is waiting, oldest first. answer: how many were sent */
let busy = false;
async function flush(db, app, sid, counts){
  if(busy || !list(app, sid).length) return 0; busy = true; let sent = 0;
  try{ for(const j of list(app, sid)){ let r = await arrived(j, counts) ? { done: true, ok: true } : await once(db, j);
      const L = list(app, sid), i = L.findIndex(x => x.at === j.at && x.fn === j.fn); if(i < 0) continue;
      if(r.done){ L.splice(i, 1); if(r.ok) sent++; } else { L[i].tries++; if(Date.now() - j.at > 30 * 864e5) L.splice(i, 1); }
      set(out_(app, sid), L); if(!r.done) break; } }finally{ busy = false; }
  return sent; }
return { hold, held, drop, waiting, send, flush };
})();
