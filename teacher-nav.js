/* Nestory teacher pages: one side menu for every page, used by app.html (English) and arabic-teacher.html (Arabic A).
   On a phone or an upright iPad the menu opens from a Menu button. It only arranges links; it holds no content of its own. */
(function(){
const ICON = {
  classes: '<rect x="3.500" y="4" width="7" height="7" rx="1.500"/><rect x="13.500" y="4" width="7" height="7" rx="1.500"/><rect x="3.500" y="14" width="7" height="7" rx="1.500"/><rect x="13.500" y="14" width="7" height="7" rx="1.500"/>', tasks: '<path d="M8 4h8v3H8zM8 5.500H5V21h14V5.500h-3M8.500 13.500l2.500 2.500 4.500-5"/>',
  home: '<path d="M3 11l9-8 9 8M5 9.5V20h14V9.5M10 20v-6h4v6"/>', class: '<path d="M4 4h16v16H4zM4 9.5h16M10 9.5V20"/>', children: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c0-4 3-6 6.500-6s6.500 2 6.500 6M16 5a3.500 3.500 0 0 1 0 6.500M18 14.500c2.300.700 3.500 2.700 3.500 5.500"/>',
  alerts: '<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>', progress: '<path d="M4 4v16h16M8 15l4-5 3 3 5-7"/>', sounds: '<path d="M4 9v6h4l5 4V5L8 9zM16.500 8.500a5 5 0 0 1 0 7M19 6a8.500 8.500 0 0 1 0 12"/>',
  objectives: '<path d="M9 6h11M9 12h11M9 18h11M3.500 6l1.200 1.200L7 5M3.500 12l1.200 1.200L7 11M3.500 18l1.200 1.200L7 17"/>', reports: '<path d="M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5"/>', groups: '<circle cx="7" cy="8" r="3"/><circle cx="17" cy="8" r="3"/><circle cx="12" cy="17" r="3"/>',
  grammar: '<path d="M4 17L9 5l5 12M5.700 13h6.600M16 13l2 2.500 3.500-5"/>', writing: '<path d="M4 20l1-4L16 5l3 3L8 19zM14 7l3 3"/>', running: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11a6.500 6.500 0 0 0 13 0M12 17.500V21"/>', library: '<path d="M5 4h4v16H5zM9 4h4v16H9zM14.500 5l3.700-1 3.600 15-3.700 1z"/>',
  guides: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.500 2.300c-.700.300-1 .800-1 1.700M12 17v.100"/>', school: '<path d="M3 20h18M5 20V9l7-5 7 5v11M10 20v-5h4v5M9 11h.100M15 11h.100"/>', papers: '<path d="M6 3h9l4 4v14H6zM15 3v4h4M9 12h7M9 16h7"/>',
  open: '<path d="M14 4h6v6M20 4l-9 9M18 13v7H4V6h7"/>', out: '<path d="M10 4H4v16h6M9 12h11M16 8l4 4-4 4"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', close: '<path d="M6 6l12 12M18 6L6 18"/>' };
const svg = n => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[n] || ICON.class}</svg>`;
const st = document.createElement("style");
st.textContent = `
body.tn-on{--tn:236px}
.tn{position:fixed;left:0;top:0;bottom:0;width:var(--tn);background:#fff;border-right:1px solid #D6E7F5;z-index:30;display:flex;flex-direction:column;font-family:Nunito,system-ui,sans-serif;color:#0A1F4D}
.tn *{box-sizing:border-box}
.tn-h{display:flex;align-items:center;justify-content:space-between;padding:14px 16px 8px}
.tn-b{display:flex;align-items:center;gap:8px;font:600 23px Fredoka,Nunito,sans-serif;color:#0B2A5B;text-decoration:none}.tn-b img{height:38px;width:auto}
.tn-c{padding:0 14px 10px;border-bottom:1px solid #EAF1F8;display:grid;gap:8px}
.tn-c label{font-weight:800;font-size:12px;color:#5A6679;margin:0 0 3px;display:block}
.tn-c select{width:100%;border:1.5px solid #BFD6EA;border-radius:12px;padding:9px 34px 9px 12px;font:800 15px Nunito,system-ui,sans-serif;color:#0B2A5B;min-height:44px;appearance:none;-webkit-appearance:none;background:#F5F9FD url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='14' height='9' fill='none' stroke='%230B2A5B' stroke-width='2.400' stroke-linecap='round'%3E%3Cpath d='M2 2l5 5 5-5'/%3E%3C/svg%3E") no-repeat right 12px center}
.tn-l{display:grid;grid-template-columns:1fr 1fr;background:#EEF2F7;border-radius:12px;padding:3px}.tn-l>*{text-align:center;padding:7px 6px;border-radius:9px;font-weight:800;font-size:14px;color:#5A6679;text-decoration:none}.tn-l .on{background:#fff;color:#0B2A5B;box-shadow:0 1px 3px rgba(10,31,77,.14)}.tn-l a:hover{color:#0B2A5B}
.tn-n{flex:1;overflow-y:auto;padding:6px 10px 12px;overscroll-behavior:contain}
.tn-n h2{font:800 12px Nunito,system-ui,sans-serif;color:#5A6679;margin:12px 0 3px 10px;letter-spacing:.02em}
.tn-n button,.tn-f a,.tn-f button{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;gap:10px;width:100%;min-height:36px;padding:6px 10px;border-radius:10px;font:700 14.500px/1.25 Nunito,system-ui,sans-serif;color:#33455F}
.tn .tn-f svg{width:17px;height:17px}.tn svg{width:19px;height:19px;flex:none;color:#6E86A6}
.tn-n button:hover,.tn-f a:hover,.tn-f button:hover{background:#F3F8FD;color:#0B2A5B}
.tn-n button.on{background:#E6F2FC;color:#0B2A5B;font-weight:800;box-shadow:inset 4px 0 0 #FBB800}.tn-n button.on svg{color:#1670B5}
.tn-n small{display:block;font:700 12.500px/1.500 "Noto Naskh Arabic",Nunito,serif;color:#5A6679}
.tn-n .n{margin-left:auto;background:#1670B5;color:#fff;border-radius:999px;padding:1px 8px;font-size:12.500px;font-weight:800}
.tn button:focus-visible,.tn a:focus-visible,.tn select:focus-visible,.tn-bar button:focus-visible{outline:3px solid #1670B5;outline-offset:1px}
.tn-f{display:flex;border-top:1px solid #EAF1F8;padding:8px 8px 10px 10px}.tn-f a,.tn-f button{gap:6px;padding:6px;white-space:nowrap;font-size:13.500px}.tn-f button{width:auto}.tn-f a{flex:1;color:#1670B5;font-weight:800}.tn-f a svg{color:#1670B5}
.tn-bar,.tn-x,.tn-shade{display:none}
body.tn-on .tshell>.main{margin:0 0 0 var(--tn);max-width:1240px;padding:26px 28px 40px}
body.tn-on #lkBar{margin-left:var(--tn);max-width:1240px}body.tn-on #lkBar .lk-sign{zoom:.600}
@media (min-width:1477px){body.tn-on .tshell>.main{margin-right:auto}}
@media (max-height:880px) and (pointer:fine){.tn-h{padding:10px 16px 6px}.tn-b img{height:32px}.tn-n{padding:4px 10px 6px}.tn-n h2{margin:8px 0 1px 10px}.tn-n button{min-height:31px;padding:3px 10px}}
@media (pointer:coarse){.tn-n button,.tn-f a,.tn-f button{min-height:44px}}
@media (max-width:960px){
 body.tn-on{--tn:0px}
 .tn{width:min(300px,86vw);transform:translateX(-102%);visibility:hidden;transition:transform .2s,visibility .2s;z-index:36;box-shadow:0 0 40px rgba(10,31,77,.25)}
 body.tn-open .tn{transform:none;visibility:visible}
 body.tn-open .tn-shade{display:block;position:fixed;inset:0;background:rgba(10,31,77,.4);z-index:35;border:0}
 .tn-x{all:unset;box-sizing:border-box;cursor:pointer;display:grid;place-items:center;width:44px;height:44px;border-radius:10px}
 .tn-bar{display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:10;background:#fff;border-bottom:1px solid #D6E7F5;padding:8px 16px}
 .tn-bar button{all:unset;flex:none;box-sizing:border-box;cursor:pointer;display:inline-flex;align-items:center;gap:8px;min-height:44px;padding:8px 14px;border-radius:12px;background:#E6F2FC;color:#0B2A5B;font:800 15px Nunito,system-ui,sans-serif}.tn-bar svg{width:20px;height:20px}
 .tn-bar b{font:600 18px Fredoka,Nunito,sans-serif;color:#0B2A5B;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}.tn-bar span{margin-left:auto;min-width:0;max-width:45%;overflow:hidden;text-overflow:ellipsis;font:800 14px Nunito,system-ui,sans-serif;color:#5A6679;white-space:nowrap}
 body.tn-on .tshell>.main{padding:18px 16px 40px;max-width:none}
}
@media (prefers-reduced-motion:reduce){.tn{transition:none}}
@media print{.tn,.tn-bar{display:none!important}body.tn-on .tshell>.main{margin:0}}`;
document.head.appendChild(st);
let scroll = 0, last = null;
window.TNav = {
  icon: svg,
  /* o: { subject:"en"|"ar", other, picker, cls, title, tab, groups:[[heading,[{tab,label,sub,icon,n,go}]]], kid:[href,label], out } */
  html(o){
    const nav = document.querySelector(".tn-n"); if(nav) scroll = nav.scrollTop;
    document.body.classList.add("tn-on");
    const lang = (k, l, title) => o.subject === k ? `<span class="on" aria-current="true">${l}</span>` : `<a href="${o.other}" title="${title}">${l}</a>`;
    setTimeout(() => { const n = document.querySelector(".tn-n"); if(n){ n.scrollTop = scroll; const on = n.querySelector(".on"); if(on && last !== o.tab && (on.offsetTop < n.scrollTop + n.offsetTop || on.offsetTop + on.offsetHeight > n.scrollTop + n.offsetTop + n.clientHeight)) on.scrollIntoView({ block: "nearest" }); } if(last !== null && last !== o.tab && scrollY > 0) scrollTo(0, 0); last = o.tab; }, 0);
    return `<div class="tn-bar"><button type="button" onclick="TNav.open()" aria-expanded="false" aria-controls="tn">${svg("menu")}Menu</button><b>${o.title}</b><span>${o.cls || ""}</span></div>
    <button type="button" class="tn-shade" aria-label="Close the menu" onclick="TNav.close()"></button>
    <aside class="tn" id="tn"><div class="tn-h"><a class="tn-b" href="index.html"><img src="bird.png" alt="">Nestory</a><button type="button" class="tn-x" aria-label="Close the menu" onclick="TNav.close()">${svg("close")}</button></div>
      <div class="tn-c">${o.picker ? `${o.picker.replace("<select", '<select aria-label="Class"')}` : ""}<div class="tn-l" role="group" aria-label="Subject">${lang("en", "English", "English reading")}${lang("ar", "Arabic A", "Arabic A baseline and reading tracker")}</div></div>
      <nav class="tn-n" aria-label="Teacher pages">${o.groups.map(([h, L]) => `${h ? `<h2>${h}</h2>` : ""}${L.map(x => `<button type="button" class="${x.on ? "on" : ""}"${x.on ? ' aria-current="page"' : ""} onclick="TNav.close();${x.go}">${svg(x.icon)}<span>${x.label}${x.sub ? `<small lang="ar">${x.sub}</small>` : ""}</span>${x.n ? `<span class="n" aria-label="${x.n} to look at">${x.n}</span>` : ""}</button>`).join("")}`).join("")}</nav>
      <div class="tn-f"><a href="${o.kid[0]}" target="_blank" rel="noopener" title="Opens in a new tab">${svg("open")}${o.kid[1]}</a>${o.out ? `<button type="button" onclick="${o.out}">${svg("out")}Sign out</button>` : ""}</div></aside>`;
  },
  open(){ document.body.classList.add("tn-open"); const b = document.querySelector(".tn-bar button"); if(b) b.setAttribute("aria-expanded", "true"); const x = document.querySelector(".tn-x"); if(x) x.focus(); },
  close(){ const was = document.body.classList.contains("tn-open"); document.body.classList.remove("tn-open"); const b = document.querySelector(".tn-bar button"); if(b && was){ b.setAttribute("aria-expanded", "false"); b.focus(); } },
  off(){ document.body.classList.remove("tn-on", "tn-open"); last = null; }
};
document.addEventListener("keydown", e => { if(e.key === "Escape" && document.body.classList.contains("tn-open")) TNav.close(); });
})();
