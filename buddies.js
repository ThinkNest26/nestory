/* =====================================================================
   NESTORY READING BUDDIES (the ThinkNest League)
   Each child chooses an explorer who travels the reading journey with them,
   and collects one explorer card for every 5 different stories finished.
   Buddies never appear while a child is reading, or in any test, check, paper or quiz.
   Pictures: img/explorers/<id>.webp and <id>-face.webp. Database: nest-buddy.sql
   ===================================================================== */
const NSBuddy = (() => {
const PER_CARD = 5;
// id, name, title, superpower, loves, finds tricky, what helps, saying. This is also the order the cards are earned in.
const TEAM = [
  ["aria","Aria","The calm problem solver","Like water, she always finds a way around a problem.","Reading and writing stories","Speaking in front of a big group","She practises with one friend first.","There’s always a way through."],
  ["zeno","Zeno","The quick spark","He spots number patterns in a flash.","Mental maths and times tables","Slowing down to check his work","He counts to three, then checks it once.","Quick spark, careful check!"],
  ["ember","Ember","The inventor","She can turn everyday objects into clever gadgets.","Design and technology","Sticking with one idea","She finishes one small part before starting the next.","What if we tried it this way?"],
  ["orin","Orin","The steady one","He is strong, dependable and never gives up.","Mountains, rocks and PE","Asking for help","He remembers that strong teams help each other.","Steady steps get us there."],
  ["naya","Naya","The grower","She can help any plant grow, and any friend too.","Plants and nature","Waiting","She writes down one small change every day.","Small seeds, big changes."],
  ["kiro","Kiro","The cool head","He stays calm when everything feels difficult.","Science experiments","Telling others when he is worried","He chooses one person he trusts and tells them.","Stay cool, think clearly."],
  ["viola","Viola","The bright performer","She helps other people feel brave.","Drama and storytelling","Letting others go first","She listens to two ideas before sharing her own.","Step up and let’s shine together!"],
  ["rayan","Rayan","The animal friend","He understands how animals feel and what they need.","Animals and their habitats","Sitting still for a long time","He takes a short movement break, then comes back.","Every creature has a story."],
  ["sonara","Sonara","The super listener","She hears tiny sounds that everyone else misses.","Music and spelling","Working in noisy places","She finds a quiet corner and takes three slow breaths.","Listen closely. There’s more to hear."],
  ["atlas","Atlas","The big thinker","He sees how everything fits together.","Space and planets","Small details","He uses a checklist and ticks things off.","Zoom out, then zoom in."],
  ["lumi","Lumi","The light finder","She brings light to dark places and to tricky questions.","History and mysteries","Admitting when she doesn’t know","She adds one word: “I don’t know yet.”","I don’t know yet, so let’s find out!"],
  ["mason","Mason","The careful builder","He can build almost anything, safely and well.","Measuring and making","Reading long pages of writing","He reads one paragraph at a time, with a ruler under the line.","Measure twice, build once."],
  ["pixa","Pixa","The code explorer","She breaks big problems into small steps.","Computing and robots","Taking a break from her screen","She sets a timer, then goes for a walk outside.","One step at a time."],
  ["jasper","Jasper","The patient observer","He notices what other people walk past.","Rocks, crystals and fossils","Joining a new group","He starts by asking one friendly question.","Look again. There’s always more to see."],
  ["mira","Mira","The deep dreamer","She asks big questions that make everyone think.","Poetry and stargazing","Making quick decisions","She picks her two best choices, then chooses one.","Big questions are worth the wait."],
  ["tima","Tima","The time keeper","She can plan anything, down to the last minute.","Maths and telling the time","When plans change suddenly","She always keeps a Plan B.","There’s time, if we plan it."],
  ["joya","Joya","The cheerleader","She lifts the whole team’s mood.","Dance and team games","Working quietly","She saves her celebration for the end.","Let’s celebrate every try!"],
  ["skye","Skye","The weather watcher","She finds something good in every kind of weather.","Weather and maps","Finishing a job she finds boring","She turns it into a challenge.","Every cloud is a new adventure."],
  ["hana","Hana","The paper artist","Her calm focus turns a flat sheet into something wonderful.","Origami and geometry","When things aren’t perfect","She keeps her first tries to see how far she has come.","Breathe, fold, try again."],
  ["hilal","Hilal","The story dreamer","He imagines whole worlds before breakfast.","Arabic, stories and poems","Getting started in the morning","He begins with just five minutes.","Dream it, then write it."],
  ["iris","Iris","The colour maker","She can show any feeling with colour.","Art and design","Planning before she starts","She makes a quick sketch first.","There’s no wrong first brushstroke."],
  ["saqr","Saqr","The pathfinder","With his falcon, he can find the way anywhere.","Maps and deserts","Letting someone else lead","He takes turns being the leader.","See the path, then share it."],
  ["aila","Aila","The friend maker","She makes friends wherever she goes.","Languages and cultures","Saying goodbye","She writes letters to her friends.","Hello! Tell me your story."],
  ["zuri","Zuri","The bounce-back runner","She bounces back from every mistake.","Running and spelling races","Losing","She tries to beat her own best score, not other people.","Fall, bounce, go again!"]
];
const BY = Object.fromEntries(TEAM.map(t => [t[0], t]));
let mine = null, on = false, later = false, before = 0, open = null, who = null;
const full = id => `img/explorers/${id}.webp`, face = id => `img/explorers/${id}-face.webp`;
const js = t => esc(JSON.stringify(t));
const stories = () => new Set(reads.map(r => r.text_id)).size;
const cards = () => Math.min(TEAM.length, Math.floor(stories() / PER_CARD));
const cardText = t => `${t[1]}, ${t[2].toLowerCase()}. Superpower: ${t[3]} Loves: ${t[4]}. Finds tricky: ${t[5]}. What helps: ${t[6]} ${t[1]} says: ${t[7]}`;

const CSS = `
.bud{display:flex;align-items:flex-end;gap:14px;background:linear-gradient(120deg,#E6F2FC,#FFF7DF);border-radius:22px;padding:14px 16px 0;margin-bottom:14px}
.bud>img{height:176px;width:32%;object-fit:contain;object-position:center bottom;margin-bottom:10px;flex:none}
.bub{position:relative;background:#fff;border:2px solid var(--line);border-radius:20px;padding:12px 14px;margin-bottom:20px;flex:1;min-width:0}
.bub:before{content:"";position:absolute;left:-9px;bottom:34px;width:14px;height:14px;background:#fff;border-left:2px solid var(--line);border-bottom:2px solid var(--line);transform:rotate(45deg)}
.bub .sayq{font-family:Fredoka,Nunito,sans-serif;font-weight:600;font-size:18px;color:var(--navy);margin-bottom:8px}
.bub .nextstep{background:none;border:0;padding:0;margin:0;flex-wrap:wrap}.bub .nextstep .nsx{flex:1 1 180px}.bub .nextstep b{font-size:18px}
.bub .nshide{position:absolute;top:2px;right:4px}.bub .sayq{padding-right:34px}
.path .me{overflow:visible;position:relative}.path .me img{position:absolute;left:50%;top:50%;width:40px;height:40px;max-width:none;transform:translate(-50%,-50%);border-radius:50%;background:#fff;border:3px solid var(--sun)}
.budpic{display:block;margin:0 auto;height:200px;max-width:80%;object-fit:contain}
.budrow{display:flex;align-items:center;gap:14px;text-align:left}.budrow>img{width:64px;height:64px;border-radius:50%;background:var(--sky);flex:none}.budrow>div{flex:1;min-width:0}.budrow b{font-weight:900;color:var(--navy);font-size:18px;display:block}.budrow small{font-weight:700;color:var(--muted);font-size:15px}
.budbtns{display:flex;gap:10px;margin-top:12px;flex-wrap:wrap}.budbtns .btn{flex:1 1 180px;font-size:17px;padding:13px}
.cprog{display:flex;align-items:center;gap:12px;background:#FFF7DF;border-radius:18px;padding:12px 14px;margin:12px 0;text-align:left}.cprog b{font-weight:900;color:var(--navy)}
.cprog .cq{width:46px;height:60px;border-radius:10px;background:#CFE6F8;border:3px solid #fff;box-shadow:0 1px 4px rgba(11,42,91,.2);display:grid;place-items:center;font:600 26px Fredoka,sans-serif;color:var(--blue2);flex:none}
.cdots{display:flex;gap:6px;margin-top:6px}.cdots i{width:20px;height:20px;border-radius:50%;background:#fff;border:2px solid #E9D28C}.cdots i.on{background:var(--sun);border-color:var(--sun)}
.budg{display:grid;grid-template-columns:repeat(auto-fill,minmax(98px,1fr));gap:10px}.budg button{background:#fff;border:2px solid var(--line);border-radius:18px;padding:8px 4px;font-weight:800;color:var(--navy);font-size:15px;min-height:44px}.budg img{width:72px;height:72px;border-radius:50%;background:var(--sky);display:block;margin:0 auto 4px}.budg button.on{border-color:var(--sun);background:#FFF7DF}.budg button:disabled{cursor:default;color:var(--muted)}.budg .lock{width:72px;height:72px;border-radius:50%;background:#EDF3F9;display:grid;place-items:center;margin:0 auto 4px;font:600 30px Fredoka,sans-serif;color:#7C8CA5}
.excard{background:#fff;border-radius:22px;border:4px solid #CFE6F8;overflow:hidden;text-align:left;max-width:560px;margin:0 auto 14px;display:grid;grid-template-columns:200px 1fr}.excard .xp{background:var(--sky);display:grid;place-items:end center;padding:12px}.excard .xp img{max-height:270px;max-width:176px}
.excard .xt{padding:16px 18px;font-size:16px;line-height:1.45;font-weight:600}.excard h2{font-size:28px;margin:0}.excard p{margin:0 0 7px}.excard em{font-style:normal;font-weight:900;color:var(--blue2)}.excard .xl{color:var(--blue2);font-weight:800}.excard .xs{background:#FFF3C4;border-radius:12px;padding:8px 12px;font-weight:900;color:var(--navy);margin-top:10px}
@media(max-width:520px){.bud{padding:12px 10px 0;gap:10px}.bud>img{height:132px;width:28%}.excard{grid-template-columns:1fr}.excard .xp img{max-height:190px}.path .me img{width:30px;height:30px;border-width:2px}}`;

/* ---------- the buddy speaks the "next step" on the home page ---------- */
function nextWithBuddy(html){
  if(!on || !mine) return html;
  const t = BY[mine];
  if(!html && (ns.retest || !ns.band)){ const w = "I’ll be right here when you finish your reading quest. Take your time!"; html = `<div class="nextstep"><div class="nsx"><b>${w}</b></div><button class="speak" onclick="speak(${js(w)})" aria-label="Read this to me">🔊</button></div>`; }
  if(!html) return html;
  return `<div class="bud"><img src="${full(mine)}" alt="${t[1]}"><div class="bub"><div class="sayq">“${t[7]}”</div>${html}</div></div>`;
}
function homeCard(){
  if(!on) return "";
  const n = cards();
  if(!mine) return `<div class="card"><div class="budrow"><img src="${face("naya")}" alt=""><div><b>Choose your reading buddy</b><small>A friend to travel your reading journey with you.</small></div></div><div class="budbtns"><button class="btn green" onclick="go('buddy')">Choose my buddy ➜</button></div></div>`;
  return `<div class="card"><div class="budrow"><img src="${face(mine)}" alt=""><div><b>My explorer cards: ${n} of ${TEAM.length}</b><small>You get a new card for every ${PER_CARD} stories you finish.</small></div></div><div class="budbtns"><button class="btn" onclick="go('cards')">See my cards</button><button class="btn ghost" onclick="go('buddy')">Change my buddy</button></div></div>`;
}
/* ---------- choosing ---------- */
function pickView(){
  return head("Choose your reading buddy", `Hello, ${esc(me.first_name)}`, mine ? "home" : "") + `<div class="body"><div class="card"><p class="sub">Your buddy will travel your reading journey with you. You can change your buddy any time.</p>
    <div class="budg">${TEAM.map(t => `<button class="${mine === t[0] ? "on" : ""}" aria-pressed="${mine === t[0]}" onclick="NSBuddy.choose('${t[0]}')"><img src="${face(t[0])}" alt="">${t[1]}</button>`).join("")}</div>
    ${mine ? "" : `<button class="btn ghost" style="margin-top:14px" onclick="NSBuddy.notNow()">Not now</button>`}</div></div>`;
}
async function choose(id){
  if(!BY[id]) return;
  const old = mine; mine = id; go("home");
  let bad = false; try{ const r = await db.rpc("ns_set_buddy", { p_buddy: id }); bad = !!r.error || r.data !== true; }catch(e){ bad = true; }
  if(bad){ mine = old; toast("I couldn't save your buddy. Try again later."); if(screen === "home") draw(); }
}
/* ---------- the cards ---------- */
function cardHTML(t){
  return `<div class="excard"><div class="xp"><img src="${full(t[0])}" alt="${t[1]}"></div><div class="xt"><h2>${t[1]}</h2><p class="xl">${t[2]}</p><p><em>Superpower:</em> ${t[3]}</p><p><em>Loves:</em> ${t[4]}</p><p><em>Finds tricky:</em> ${t[5]}</p><p><em>What helps:</em> ${t[6]}</p><div class="xs">“${t[7]}”</div></div></div>`;
}
function cardsView(){
  const n = cards(), left = PER_CARD - stories() % PER_CARD;
  return head("My explorer cards", `${n} of ${TEAM.length} cards`) + `<div class="body"><div class="card"><p class="sub">${n >= TEAM.length ? "You've collected every card. What a reader!" : n ? `Tap a card to read it. ${left} more ${left === 1 ? "story" : "stories"} to your next one.` : `Finish ${left} more ${left === 1 ? "story" : "stories"} to get your first card.`}</p>
    <div class="budg">${TEAM.map((t, i) => i < n ? `<button onclick="NSBuddy.show('${t[0]}')"><img src="${face(t[0])}" alt="">${t[1]}</button>` : `<button disabled aria-label="Card ${i + 1}, not found yet"><span class="lock">?</span>Card ${i + 1}</button>`).join("")}</div></div></div>`;
}
function cardView(){
  const t = BY[open]; if(!t) return cardsView();
  const i = TEAM.indexOf(t);
  return head(t[1], `Card ${i + 1} of ${TEAM.length}`, "cards") + `<div class="body"><div class="card center">${cardHTML(t)}<button class="mic" style="margin:0 auto 12px" onclick="speak(${js(cardText(t))})">🔊 Read to me</button><button class="btn green" onclick="stopRead();go('cards')">Back to my cards ➜</button></div></div>`;
}
function show(id){ if(TEAM.findIndex(t => t[0] === id) < cards()){ open = id; go("card"); } }
/* ---------- "Book finished", band check and reading quest results ---------- */
function cardProgress(){
  const n = cards(), s = stories();
  if(n > before) return `<div class="cprog"><div class="cq">🎉</div><div style="flex:1"><b>You found a new explorer card!</b><div style="margin-top:8px"><button class="btn green" style="padding:11px;font-size:17px" onclick="NSBuddy.show('${TEAM[n - 1][0]}')">Meet ${TEAM[n - 1][1]} ➜</button></div></div></div>`;
  if(n >= TEAM.length) return "";
  const d = s % PER_CARD, left = PER_CARD - d;
  return `<div class="cprog"><div class="cq">?</div><div><b>${left} more ${left === 1 ? "story" : "stories"} to your next explorer card</b><div class="cdots" aria-hidden="true">${Array.from({ length: PER_CARD }, (_, i) => `<i class="${i < d ? "on" : ""}"></i>`).join("")}</div></div></div>`;
}
function result(html){
  if(!on || !R || R.kind === "assess") return html;
  if(mine){
    const t = BY[mine], good = R.kind === "test" || (R.kind === "check" ? R.up : R.score >= 50);
    html = html.replace(/<div class="confetti">[^<]*<\/div>(\s*<h2 class="big">[\s\S]*?<\/h2>)/, (m, h) => `<img class="budpic" src="${full(mine)}" alt="${t[1]}">${h}<p class="sub" style="margin-bottom:8px">${good ? `${t[1]} is so proud of you!` : `${t[1]} is proud of you for trying! “${t[7]}”`}</p>`);
  }
  if(R.kind === "read") html = html.replace('<div class="card wlike">', () => cardProgress() + '<div class="card wlike">');
  return html;
}
/* ---------- connect to Nestory (called once, just before it starts) ---------- */
function init(){
  const st = document.createElement("style"); st.textContent = CSS; document.head.appendChild(st);
  const _load = window.loadMe, _next = window.kidNext, _path = window.bandPath, _hide = window.nsHide, _open = window.openText, _home = SCREENS.home, _res = SCREENS.result;
  window.loadMe = async function(){
    await _load.apply(this, arguments);
    if(me && who !== me.student_id){ who = me.student_id; mine = null; later = false; }
    try{ const r = await db.rpc("ns_my_buddy"); on = !r.error && !!r.data && r.data.ok === true; if(on) mine = BY[r.data.buddy] ? r.data.buddy : null; }catch(e){ on = false; }
  };
  window.kidNext = function(){ return nextWithBuddy(_next.apply(this, arguments)); };
  window.bandPath = function(){ const h = _path.apply(this, arguments); return on && mine ? h.replace(/<span class="on"([^>]*)>/, (m, r) => `<span class="on me"${r}><img src="${face(mine)}" alt="">`) : h; };
  window.nsHide = function(){ const b = document.querySelector(".bud"); _hide.apply(this, arguments); if(b) b.remove(); };
  window.openText = function(){ before = cards(); return _open.apply(this, arguments); };
  SCREENS.home = function(){
    if(on && !mine && !later) return pickView();
    const h = _home(); return ns.band && !ns.retest ? (h.includes('<div class="card wcard"') ? h.replace('<div class="card wcard"', m => homeCard() + m) : h.replace(/(\s*<\/div>\s*)$/, m => homeCard() + m)) : h;
  };
  SCREENS.result = function(){ return result(_res()); };
  Object.assign(SCREENS, { buddy: pickView, cards: cardsView, card: cardView });
}
return { init, choose, show, notNow(){ later = true; go("home"); }, TEAM };
})();
