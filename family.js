/* =====================================================================
   NESTORY FOR FAMILIES (one child and family accounts)
   Parents see their children, never classes. Behind the scenes each child
   has their own small class, because year groups are stored on the class.
   School accounts never use this file.
   ===================================================================== */
const famYear = g => (LK.YEARS.find(y => y[0] === g) || [g, g || ""])[1];
const famKid = id => ((S.fam && S.fam.kids) || []).find(k => k.id === id);
const famRoom = () => famLimit() - ((S.fam && S.fam.kids) || []).length;

async function famLoad(){
  const cl = await db.from("classes").select("id, name, grade, code").order("created_at");
  if(cl.error) S.error = errMsg(cl.error); else S.classes = cl.data || [];
  const ids = (S.classes || []).map(c => c.id), none = { data: [] };
  const from = (t, cols, ord) => ids.length ? db.from(t).select(cols).in("class_id", ids).order(ord) : Promise.resolve(none);
  const each = fn => Promise.all(ids.map(id => db.rpc(fn, { p_class: id }).then(r => Array.isArray(r.data) ? r.data : [], () => []))).then(L => L.flat());
  const [st, rd, ts, re, codes, pcodes, wr, sn] = await Promise.all([
    from("students", "id, class_id, first_name, picture, created_at", "created_at"), from("ns_readers", "*", "student_id"),
    from("ns_tests", "student_id, kind, band, reading_age, created_at", "created_at"), from("ns_reads", "student_id, text_id, band, score, created_at", "created_at"),
    each("ns_class_logins"), each("ns_class_parent_codes"), each("ns_w_class"), each("ns_sounds_class")]);
  const code = (L, id) => (L.find(x => x.student_id === id) || {}).code || "";
  S.fam = { kids: (st.data || []).map(k => { const c = S.classes.find(x => x.id === k.class_id) || {};
    return Object.assign({}, k, { cls: c, code: code(codes, k.id), pcode: code(pcodes, k.id), r: (rd.data || []).find(x => x.student_id === k.id) || { band: 0 },
      tests: (ts.data || []).filter(x => x.student_id === k.id && x.kind === "test"), reads: (re.data || []).filter(x => x.student_id === k.id),
      snd: sn.filter(x => x.k === k.id && x.n === 15),
      wr: wr.filter(x => x.student_id === k.id && x.status === "submitted") }); }) };
}
async function famRefresh(){ await famLoad(); render(); }
async function famGo(tab){
  S.tab = tab; S.fm = null; S.kid = null; render(); window.scrollTo(0, 0);
  if(tab === "start") return famRefresh();
  if(tab === "writing"){ const k = S.fam.kids.find(x => x.wr.length) || S.fam.kids[0]; if(k) return famWriting(k.id); }
}
async function famWriting(id){ const k = famKid(id); S.tab = "writing"; S.wm = null; S.wsc = null; await openClass(k.class_id); loadWriting(true); }

/* ---------- page frame ---------- */
function famRender(){
  document.title = "Nestory · My family";
  const kids = (S.fam && S.fam.kids) || [], waiting = kids.reduce((n, k) => n + k.wr.length, 0);
  const tab = ["start", "writing", "guides"].includes(S.tab) ? S.tab : "start";
  const nav = [["start", "My children"], ["writing", "Writing"], ["guides", "Colour bands"]];
  const body = !S.fam ? `<div class="card empty">Loading…</div>` : tab === "writing" ? famWritingView(kids) : tab === "guides" ? guidesView() : famHome(kids);
  $("#app").innerHTML = `<div class="top"><div class="in"><a class="brand" href="index.html"><img src="bird.png" alt="">Nestory</a>
    <nav class="nav">${nav.map(([t, l]) => `<button class="${t === tab ? "on" : ""}" onclick="famGo('${t}')">${l}${t === "writing" && waiting ? `<span class="n">${waiting}</span>` : ""}</button>`).join("")}</nav><span class="sp"></span>
    <button class="link signout" onclick="signOut()">Sign out</button></div></div>
    <div class="main fam">${tab === "start" ? famBanner() : ""}${S.error ? `<div class="err">${esc(S.error)} <button class="link" onclick="S.error='';render()">OK</button></div>` : ""}${body}</div>
    ${S.fm ? famModal() : ""}${S.spEdit ? supView() : ""}`;
}

/* ---------- my children ---------- */
function famHome(kids){
  if(!kids.length) return `<div class="card hero"><img src="bird.png" alt=""><div><h1 style="margin-bottom:6px">Welcome to Nestory</h1><p>Add your ${famLimit() === 1 ? "child" : "first child"} to get started. It takes less than a minute.</p></div></div>
    <div class="card famadd"><h2>Add your child</h2>${famForm({})}</div>
    <div class="card"><div class="lbl">What happens next</div><div class="how fam3">
      <div><span class="n">1</span><b>A short reading test</b><p class="hint">Your child takes a reading test of about 10 to 15 minutes. It finds their reading age and colour band.</p></div>
      <div><span class="n">2</span><b>Just-right stories</b><p class="hint">They read stories at their level, answer questions and practise grammar.</p></div>
      <div><span class="n">3</span><b>You follow their progress</b><p class="hint">See what they read, how they are doing and how to help at home.</p></div></div></div>`;
  const room = famRoom();
  return `<div class="row between" style="margin:4px 0 14px"><h1>${famLimit() === 1 ? "My child" : "My children"}</h1>${room > 0 ? `<button class="btn soft" onclick="famOpen('add')">+ Add another child</button>` : ""}</div>
    <div class="famgrid">${kids.map(famCard).join("")}</div>`;
}
function famCard(k){
  const n = esc(k.first_name), b = k.r.band, tested = k.tests.length > 0 || b > 0, last = k.tests.slice(-1)[0];
  const week = k.reads.filter(r => Date.parse(r.created_at) > Date.now() - 7 * 864e5).length, lastRead = k.reads.slice(-1)[0], t = lastRead && TEXTS.find(x => x.id === lastRead.text_id);
  const p = k.r.pending, count = k.wr.length, fy = yearOf(k.cls.grade), sl = fy === 0 ? 2 : 1, sn = (k.snd || []).filter(x => x.l === sl).length;
  return `<div class="card famcard"><div class="row" style="gap:14px"><span class="fampic">${esc(k.picture || "⭐")}</span><div style="flex:1"><h2>${n}</h2><p class="hint">${esc(famYear(k.cls.grade))}</p></div><button class="link" onclick="famOpen('set','${k.id}')" aria-label="Settings for ${n}">Settings</button></div>
    ${tested ? `<div class="famstats"><div><small>Colour band</small>${b ? chip(b) : "–"}</div><div><small>Reading age</small><b>${last ? fmtAge(last.reading_age) : "–"}</b></div><div><small>This week</small><b>${week} ${week === 1 ? "story" : "stories"}</b></div></div>
      <p class="hint">${t ? `Last read: ${esc(t.title)}` : "No stories read yet."}${k.r.retest ? ` ${n} will see the reading test next time.` : ""}</p>`
    : `<div class="famnext"><b>Next step: the reading test</b><p class="hint">Open ${n}'s page and let ${n} do it without help. It takes about 10 to 15 minutes.</p></div>`}
    ${fy !== null && fy <= 0 ? `<p style="margin-top:8px"><b>⭐ ${sn} of ${sl === 2 ? 44 : 25}</b> Nest Sounds finished</p>` : ""}
    ${p ? `<div class="famnext"><b>Is this level too hard?</b><p class="hint">${n} found the last few stories difficult. Nestory suggests the ${bandName(p.to)} band for now.</p><div class="row" style="margin-top:8px"><button class="btn small" onclick="famBand('${k.id}', ${+p.to})">Move to ${bandName(p.to)}</button><button class="btn small soft" onclick="famBand('${k.id}', null)">Stay in ${bandName(b)}</button></div></div>` : ""}
    ${count ? `<div class="famnext"><b>${count} ${count === 1 ? "piece of writing" : "pieces of writing"} to read</b><div style="margin-top:8px"><button class="btn small" onclick="famWriting('${k.id}')">Read ${n}'s writing</button></div></div>` : ""}
    <div class="fambtns"><a class="btn green" href="read.html#k=${encodeURIComponent(k.code)}" target="_blank" rel="noopener">Open ${n}'s page ➜</a><a class="btn soft" href="parent.html#p=${encodeURIComponent(k.pcode)}&fam=1">See progress</a><button class="btn soft" onclick="famOpen('ready','${k.id}')">Reading code</button></div></div>`;
}

/* ---------- add a child, reading code, settings ---------- */
function famForm(k){
  const own = ((S.user && S.user.user_metadata && S.user.user_metadata.ns_family) || {}).grades || [], cur = k.id ? k.cls.grade : (own[0] || "Year 1"), bm = k.id && k.r.birth_month ? String(k.r.birth_month).slice(0, 7) : "";
  const [by, bmm] = bm ? bm.split("-") : ["", ""], Y = new Date().getFullYear();
  return `<div class="famform"><div><label for="fn">First name</label><input id="fn" maxlength="40" autocomplete="off" value="${esc(k.first_name || "")}"></div>
    <div><label for="fy">Year group</label><select id="fy">${LK.YEARS.map(([v, l]) => `<option value="${v}" ${v === cur ? "selected" : ""}>${esc(l)}</option>`).join("")}</select></div>
    <div><label for="fbm">Birth month (optional)</label><div class="row" style="flex-wrap:nowrap"><select id="fbm" aria-label="Birth month"><option value="">Month</option>${Array.from({ length: 12 }, (_, i) => { const v = String(i + 1).padStart(2, "0"); return `<option value="${v}" ${v === bmm ? "selected" : ""}>${new Date(2024, i, 1).toLocaleDateString("en-GB", { month: "long" })}</option>`; }).join("")}</select><select id="fby" aria-label="Birth year"><option value="">Year</option>${Array.from({ length: 13 }, (_, i) => Y - 2 - i).map(y => `<option ${String(y) === by ? "selected" : ""}>${y}</option>`).join("")}</select></div></div></div>
    <p class="hint" style="margin-top:6px">The birth month lets us compare their reading age with their real age.</p>
    <p class="err" id="ferr" role="alert" hidden style="margin-top:10px"></p>
    <div class="row" style="margin-top:14px"><button class="btn" id="fgo" onclick="${k.id ? `famSave('${k.id}')` : "famAdd()"}">${k.id ? "Save changes" : "Add my child"}</button></div>`;
}
function famRead(){
  const v = { name: $("#fn").value.replace(/\s+/g, " ").trim(), grade: $("#fy").value, m: $("#fbm").value, y: $("#fby").value }, e = $("#ferr");
  const bad = !v.name ? "Please type your child's first name." : !!v.m !== !!v.y ? "Please choose both the birth month and the year, or leave both empty." : "";
  if(bad){ e.textContent = bad; e.hidden = false; return null; }
  v.birth = v.m ? `${v.y}-${v.m}-01` : null; const b = $("#fgo"); b.disabled = true; b.textContent = "Saving…"; return v;
}
function famFail(msg, label){ const e = $("#ferr"), b = $("#fgo"); if(e){ e.textContent = msg; e.hidden = false; } if(b){ b.disabled = false; b.textContent = label; } }
async function famAdd(){
  if(famRoom() <= 0) return famFail(`Your ${famPlanName()} plan is full.`, "Add my child");
  const v = famRead(); if(!v) return;
  const c = await makeClass(v.name, v.grade), sorry = "We couldn't add your child just now. Please try again, or email info@thinknesthub.com.";
  if(c.error || !c.data) return famFail(sorry, "Add my child");
  const used = S.fam.kids.map(k => k.picture), free = PICTURES.filter(p => !used.includes(p)), picture = free[Math.floor(Math.random() * free.length)];
  const s = await db.from("students").insert([{ class_id: c.data.id, first_name: v.name, picture }]).select("id");
  if(s.error || !s.data || !s.data.length){ await db.rpc("ns_class_delete", { p_class: c.data.id }); return famFail(sorry, "Add my child"); }
  if(v.birth) await db.rpc("ns_set_info", { p_student: s.data[0].id, p_rwi: null, p_birth: v.birth, p_retest: null });
  await famLoad(); S.fm = { type: "ready", id: s.data[0].id, fresh: true }; S.tab = "start"; render(); toast(`${v.name} is ready ✓`);
}
async function famSave(id){
  const k = famKid(id), v = famRead(); if(!v) return;
  const a = await db.from("students").update({ first_name: v.name }).eq("id", id), b = a.error ? a : await db.from("classes").update({ name: v.name, grade: v.grade }).eq("id", k.class_id);
  const r = b.error ? b : v.birth ? await db.rpc("ns_set_info", { p_student: id, p_rwi: null, p_birth: v.birth, p_retest: null }) : b;
  if(r.error) return famFail(errMsg(r.error), "Save changes");
  S.fm = null; toast("Saved ✓"); famRefresh();
}
async function famBand(id, band){
  const { error } = await db.rpc("ns_set_band", { p_student: id, p_band: band, p_note: band === null ? "kept in band by parent" : "moved by parent" });
  if(error) S.error = errMsg(error); else toast(band === null ? "Staying in this band ✓" : `Moved to ${bandName(band)} ✓`); famRefresh();
}
async function famRetest(id){
  const { error } = await db.rpc("ns_set_info", { p_student: id, p_rwi: null, p_birth: null, p_retest: true });
  S.fm = null; if(error) S.error = errMsg(error); else toast("Reading test set ✓"); famRefresh();
}
async function famNewCode(id){
  const k = famKid(id); if(!confirm(`Give ${k.first_name} a new reading code? The old code and card will stop working.`)) return;
  const { error } = await db.rpc("ns_new_login_code", { p_student: id }); if(error){ S.error = errMsg(error); S.fm = null; return render(); }
  toast("New code ✓"); famRefresh();
}
async function famSupport(id){ const k = famKid(id); S.fm = null; await openClass(k.class_id); supEdit(id); }
async function famRemove(id){
  const k = famKid(id), typed = prompt(`Remove ${k.first_name} and delete all their reading, tests and writing? This can't be undone.\n\nType ${k.first_name} to confirm:`);
  if(typed === null) return; if(typed.trim().toLowerCase() !== k.first_name.trim().toLowerCase()) return toast("The name didn't match, so nothing was removed.");
  const only = S.fam.kids.filter(x => x.class_id === k.class_id).length === 1, r = await db.rpc("ns_remove_child", { p_student: id });
  if(r.error || (r.data && r.data.error)){ S.fm = null; S.error = "We couldn't remove your child. Please email info@thinknesthub.com."; return render(); }
  if(only) await db.rpc("ns_class_delete", { p_class: k.class_id });
  if(S.cls && S.cls.id === k.class_id){ S.cls = null; S.kids = []; }
  S.fm = null; toast(`${k.first_name} has been removed ✓`); famRefresh();
}
async function famPrint(id){ const k = famKid(id); S.kids = [k]; S.codes = { [id]: k.code }; S.cls = Object.assign({}, k.cls, { name: famYear(k.cls.grade) }); printCards(id); }
function famOpen(type, id){ S.fm = { type, id }; render(); setTimeout(() => { const el = $("#fn"); if(el && type === "add") el.focus(); }, 50); }
function famModal(){
  const M = S.fm, k = M.id ? famKid(M.id) : null; if(M.id && !k) return ""; const n = k ? esc(k.first_name) : "", url = readUrl(); let h = "";
  if(M.type === "add") h = `<h2>Add another child</h2>${famForm({})}`;
  if(M.type === "ready") h = `<h2>${M.fresh ? `${n} is ready!` : `${n}'s reading code`}</h2><div class="famcode">${k.code ? qrSVG(url + "#k=" + k.code, 150) : ""}<div><p class="hint">Reading code</p><b class="mono">${esc(k.code || "…")}</b><p class="hint" style="margin-top:8px">Point the iPad or phone camera at the QR code. Or go to <b>${esc(url.replace(/^https?:\/\//, ""))}</b> and type the code.</p></div></div>
    <div class="row" style="margin-top:16px"><a class="btn green" href="read.html#k=${encodeURIComponent(k.code)}" target="_blank" rel="noopener">Open ${n}'s page on this device ➜</a><button class="btn soft" onclick="famPrint('${k.id}')">Print the card</button></div>
    <p class="hint" style="margin-top:12px">${k.tests.length ? "Keep the code private." : `First, ${n} will take a short reading test. Please let ${n} do it without help, so the stories are the right level.`}</p>`;
  if(M.type === "set") h = `<h2>${n}'s settings</h2>${famForm(k)}
    <div class="famset"><div><b>Reading support</b><p class="hint">Bigger spacing, a background colour, a reading ruler and more.</p></div><button class="btn small soft" onclick="famSupport('${k.id}')">Choose support</button></div>
    <div class="famset"><div><b>Reading test</b><p class="hint">${k.tests.length ? `Ask ${n} to take the test again to update their reading age.` : `${n} will see the test on their page.`}</p></div>${k.tests.length ? `<button class="btn small soft" ${k.r.retest ? "disabled" : ""} onclick="famRetest('${k.id}')">${k.r.retest ? "Test is set" : "Take it again"}</button>` : ""}</div>
    <div class="famset"><div><b>Reading code</b><p class="hint">If someone else has seen the code, make a new one.</p></div><button class="btn small soft" onclick="famNewCode('${k.id}')">New code</button></div>
    <div class="famset"><div><b>Remove ${n}</b><p class="hint">Deletes all of ${n}'s reading, tests and writing.</p></div><button class="btn small soft" style="color:var(--rink)" onclick="famRemove('${k.id}')">Remove</button></div>`;
  return `<div class="modal" onclick="if(event.target===this){S.fm=null;render()}"><div class="box" role="dialog" aria-modal="true" style="max-width:620px"><div class="row between" style="margin-bottom:10px"><span></span><button class="link" onclick="S.fm=null;render()">✕ Close</button></div><div class="card">${h}</div></div></div>`;
}

/* ---------- writing ---------- */
function famWritingView(kids){
  if(!kids.length) return `<div class="card empty">Add your child first. Their writing will appear here.</div>`;
  if(!S.cls || !kids.some(k => k.class_id === S.cls.id)) return `<div class="card empty">Loading…</div>`;
  return `${kids.length > 1 ? `<div class="row" style="margin-bottom:14px" role="group" aria-label="Choose a child">${kids.map(k => `<button class="btn small ${S.cls.id === k.class_id ? "" : "soft"}" aria-pressed="${S.cls.id === k.class_id}" onclick="famWriting('${k.id}')">${esc(k.first_name)}${k.wr.length ? ` (${k.wr.length})` : ""}</button>`).join("")}</div>` : ""}${writingView()}
    <p class="hint" style="text-align:center">Looking for Arabic writing? <a class="link" href="arabic-teacher.html">Open the Arabic side</a></p>`;
}
