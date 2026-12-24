/* Connects the adventure to the child's Nestory account: their reading level, whether it is unlocked, and saving their stars. Database: nest-quest.sql */
const questDb = window.supabase.createClient("https://zmncqutjtgwxlvrdgwiq.supabase.co", "sb_publishable_blNQT3mGUzNadaRARkRpew_dq-tmD4J", { auth: { storageKey: "nestory-kids" } });
async function questReady(){
  let d = null; try{ const r = await questDb.rpc("ns_my_quest"); d = r.error ? null : r.data; }catch(e){}
  if(!d || !d.ok || d.band < 1){ location.replace("read.html"); await new Promise(() => {}); }
  BAND = d.band; TEASER = !d.open;   // before their first move up, children can play the first part only
}
async function questDone(stars, gems, right, secs){
  let ok = false; try{ const r = await questDb.rpc("ns_quest_save", { p_stars: stars, p_gems: gems, p_right: right, p_time: secs }); ok = !r.error && r.data === true; }catch(e){}
  if(!ok){ const p = document.createElement("p"); p.textContent = "Your stars couldn't be saved this time."; document.querySelector("#et").after(p); }
}
