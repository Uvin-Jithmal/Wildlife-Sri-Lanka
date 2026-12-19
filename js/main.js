/* Shared header, footer and page renderers. Content comes from js/data.js */

const ICONS = {
  frog:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><circle cx="8" cy="7" r="2.2"/><circle cx="16" cy="7" r="2.2"/><path d="M5 10c-1 2-1 5 1 7h12c2-2 2-5 1-7"/><path d="M9 14c1.5 1 4.5 1 6 0"/><path d="M6 17l-2 3M18 17l2 3"/></svg>',
  mountain:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M2 20l7-12 4 6 3-4 6 10z"/><path d="M7.5 11l1.5 1.5 1.5-1.5"/></svg>',
  water:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 3h16"/><path d="M8 3v12M12 3v14M16 3v12"/><path d="M4 19c2 1.5 4 1.5 6 0s4-1.5 6 0 3 1 4 .5"/></svg>',
  leaf:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M20 4C9 4 4 9 4 16c0 2 1 4 1 4s2-1 4-1c7 0 11-5 11-15z"/><path d="M5 19L14 10"/></svg>',
  sun:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 18h20"/><path d="M6 18a6 6 0 0112 0"/><path d="M12 6V4M5 9L3.6 7.6M19 9l1.4-1.4"/></svg>',
  cave:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 20C3 10 7 5 12 5s9 5 10 15z"/><path d="M8 20c0-4 2-7 4-7s4 3 4 7"/></svg>',
  camera:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 8h4l2-3h6l2 3h4v11H3z"/><circle cx="12" cy="13" r="3.5"/></svg>',
  cup:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M4 9h13v5a5 5 0 01-5 5H9a5 5 0 01-5-5z"/><path d="M17 11h2a2 2 0 010 4h-2"/><path d="M8 3c0 2 2 2 2 4M12 3c0 2 2 2 2 4"/></svg>',
  wave:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M2 9c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/><path d="M2 15c2 2 4 2 6 0s4-2 6 0 4 2 6 0"/></svg>',
  book:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"><path d="M3 5c3-1 6-1 9 1v14c-3-2-6-2-9-1z"/><path d="M21 5c-3-1-6-1-9 1v14c3-2 6-2 9-1z"/></svg>'
};

const LOGO = '<svg viewBox="0 0 40 40" fill="none"><circle cx="20" cy="20" r="19" fill="#1F3B2D"/><path d="M6 28l8-11 5 6 4-5 11 10z" fill="#5E7F4F"/><path d="M20 9c-5 0-8 3-8 7 3 0 6-1 8-4 0 3 2 5 5 5 0-5-2-8-5-8z" fill="#C9E265"/></svg>';

const NAV = [
  ["index.html","Home"],["experiences.html","Experiences"],["destinations.html","Destinations"],
  ["calendar.html","When to Go"],["team.html","Our Naturalists"],["plan.html","Plan Your Trip"],["contact.html","Contact"]
];
const MONTHS = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
const MONTHS_FULL = ["January","February","March","April","May","June","July","August","September","October","November","December"];

const isPlaceholder = s => !s || /^\[.*\]$/.test(String(s).trim());
const ph = s => isPlaceholder(s) ? `<span class="placeholder">${s || "[ to add ]"}</span>` : s;

function header(){
  const page = location.pathname.split("/").pop() || "index.html";
  const notice = (typeof NOTICES!=="undefined" && NOTICES.length)
    ? NOTICES.map(n=>`<div class="notice">⚠ ${n.text} <small>(updated ${n.updated})</small></div>`).join("") : "";
  return `${notice}<header class="site"><div class="container nav">
    <a class="logo" href="index.html">${LOGO}<span>${SITE.name}</span></a>
    <button class="menu-btn" aria-label="Open menu"><span></span><span></span><span></span></button>
    <ul>${NAV.map(([h,t])=>`<li><a href="${h}" class="${h===page?"active":""}">${t}</a></li>`).join("")}
      <li><a class="btn btn-primary" style="padding:.55rem 1.2rem;border:0" href="contact.html">Enquire</a></li></ul>
  </div></header>`;
}

function footer(){
  const wa = SITE.whatsapp ? `<a class="wa" href="https://wa.me/${SITE.whatsapp}" aria-label="Chat on WhatsApp"><svg viewBox="0 0 24 24"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .1-3.3-.8-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.8s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.3 0 .5l-.4.6-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.4 1.8 2.2 1.2 1.1 2.2 1.4 2.5 1.5.3.2.5.1.7-.1l.9-1.1c.2-.3.4-.2.7-.1l2 .9c.3.2.5.2.5.4.1.1.1.7-.1 1.3z"/></svg></a>` : "";
  return `<footer class="site"><div class="container">
    <div class="grid g4">
      <div><a class="logo" href="index.html" style="color:#fff">${LOGO}<span>${SITE.name}</span></a>
        <p style="margin-top:1rem">${SITE.tagline}</p></div>
      <div><h4>Explore</h4><ul>${NAV.slice(1).map(([h,t])=>`<li><a href="${h}">${t}</a></li>`).join("")}</ul></div>
      <div><h4>Contact</h4><ul><li>${ph(SITE.phone)}</li><li>${ph(SITE.email)}</li><li>${SITE.address.replace(/\[[^\]]*\]/g,m=>ph(m))}</li></ul></div>
      <div><h4>Travel responsibly</h4><p>No handling of wildlife. Permits respected. Small groups. Leave no trace.</p></div>
    </div>
    <div class="foot-bottom"><span>© ${new Date().getFullYear()} ${SITE.name}. All rights reserved.</span><span>Tourism registration: ${ph(SITE.registration)}</span></div>
  </div></footer>${wa}`;
}

function catName(id){ return (CATEGORIES.find(c=>c.id===id)||{}).name || id; }

function activityCard(a){
  const months = a.months.length===12 ? "All year" : a.months.map(m=>MONTHS[m-1]).join(", ");
  return `<article class="card reveal">
    <div class="ph">Replace with team photo<br>${a.place}</div>
    <span class="tag">${catName(a.cat)}</span>
    <h3>${a.title}</h3>
    <p>${a.desc}</p>
    <div style="margin-top:.8rem">
      <span class="tag">${a.difficulty}</span><span class="tag">${a.duration}</span>
      ${a.time==="Night"?'<span class="tag night">Night</span>':''}
      ${a.permit?'<span class="tag permit">Permit / ticket</span>':''}
      ${a.family?'<span class="tag">Family-friendly</span>':''}
    </div>
    <p style="margin-top:.7rem;font-size:.85rem;color:var(--stone)">Best: ${months}</p>
  </article>`;
}

/* ---------- Page renderers ---------- */
const R = {
  categories(el){
    el.innerHTML = CATEGORIES.map(c=>`<a href="experiences.html?cat=${c.id}" class="card reveal" style="text-decoration:none">
      <div class="icon">${ICONS[c.icon]}</div><h3>${c.name}</h3><p>${c.blurb}</p></a>`).join("");
  },
  featured(el){
    const picks = ["Morningside Night Herping Walk","Rakwana Waterfall Circuit","Udawalawe Safari + Elephant Transit Home"];
    el.innerHTML = ACTIVITIES.filter(a=>picks.includes(a.title)).map(activityCard).join("");
  },
  monthStrip(el){
    const now = new Date().getMonth()+1;
    el.innerHTML = `<div class="months">${MONTHS.map((m,i)=>`<button data-m="${i+1}" class="${i+1===now?"on":""}">${m}</button>`).join("")}</div><div class="month-panel"></div>`;
    const panel = el.querySelector(".month-panel");
    const show = m => {
      const c = CALENDAR[m];
      const acts = ACTIVITIES.filter(a=>a.months.includes(+m)).slice(0,4);
      panel.innerHTML = `<p class="eyebrow">${MONTHS_FULL[m-1]} · ${c.mood}</p>
        <h3>Why ${MONTHS_FULL[m-1]} is a great time to come</h3>
        <ul>${c.items.map(i=>`<li>${i}</li>`).join("")}</ul>
        ${el.dataset.full ? `<h3 style="margin-top:2rem">Experiences in season</h3><div class="grid g4" style="margin-top:1rem">${acts.map(a=>`<div class="card"><h3 style="font-size:1.05rem">${a.title}</h3><p>${a.place} · ${a.difficulty}</p></div>`).join("")}</div>` : ""}
        <p style="margin-top:1.5rem"><a class="btn btn-outline" href="contact.html?month=${m}">Plan a ${MONTHS_FULL[m-1]} trip</a></p>`;
      el.querySelectorAll(".months button").forEach(b=>b.classList.toggle("on", b.dataset.m==m));
    };
    el.querySelectorAll(".months button").forEach(b=>b.onclick=()=>show(b.dataset.m));
    show(now);
  },
  collections(el){
    el.innerHTML = COLLECTIONS.map(c=>`<div class="card reveal"><p class="eyebrow">${c.months}</p><h3>${c.name}</h3><p>${c.text}</p></div>`).join("");
  },
  team(el){
    el.innerHTML = TEAM.map(t=>{
      const initials = t.name.split(" ").map(w=>w[0]).join("");
      const avatar = t.photo ? `<img class="avatar" src="${t.photo}" alt="${t.name}">` : `<div class="avatar">${initials}</div>`;
      return `<article class="card team-card reveal">${avatar}<h3>${t.name}</h3><p class="role">${t.role}</p>
        ${el.dataset.full ? `<p style="margin-top:.8rem">${ph(t.bio)}</p>
        <p style="margin-top:.8rem;font-size:.9rem"><strong>Speciality:</strong> ${ph(t.speciality)}<br><strong>Languages:</strong> ${ph(t.languages)}<br><strong>Favourite species:</strong> ${ph(t.fav)}</p>` : `<p style="margin-top:.5rem">${ph(t.speciality)}</p>`}
      </article>`;}).join("");
  },
  zones(el){
    el.innerHTML = ZONES.map(z=>`<div class="card zone reveal"><h3>${z.name}</h3><ul>${z.places.map(p=>`<li class="tag">${p}</li>`).join("")}</ul></div>`).join("");
  },
  destinations(el){
    el.innerHTML = DESTINATIONS.map(d=>`<article class="card reveal"><div class="ph">Replace with photo<br>${d.name}</div>
      <p class="eyebrow">${d.type}</p><h3>${d.name}</h3><p>${d.text}</p>
      <p style="margin-top:.7rem;font-size:.9rem"><strong>Best months:</strong> ${ph(d.best)}</p></article>`).join("");
  },
  map(el){
    if (typeof L === "undefined") { el.innerHTML = "<p style='padding:2rem'>Map could not load.</p>"; return; }
    const map = L.map(el, {scrollWheelZoom:false}).setView([7.6, 80.7], 7);
    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png",{attribution:"© OpenStreetMap contributors"}).addTo(map);
    const colour = {base:"#D99A3E",home:"#5E7F4F",island:"#1F3B2D",marine:"#2d7fa3"};
    PINS.forEach(p=>L.circleMarker([p.lat,p.lng],{radius:p.type==="base"?11:8,color:"#fff",weight:2,fillColor:colour[p.type],fillOpacity:.95}).addTo(map).bindPopup(`<strong>${p.name}</strong>`));
  },
  filters(el){
    const params = new URLSearchParams(location.search);
    el.innerHTML = `<div class="filters">
      <select id="f-cat"><option value="">All categories</option>${CATEGORIES.map(c=>`<option value="${c.id}">${c.name}</option>`).join("")}</select>
      <select id="f-diff"><option value="">Any difficulty</option><option>Easy</option><option>Moderate</option><option>Hard</option><option>Expedition</option></select>
      <select id="f-month"><option value="">Any month</option>${MONTHS_FULL.map((m,i)=>`<option value="${i+1}">${m}</option>`).join("")}</select>
      <select id="f-focus"><option value="">Any wildlife focus</option><option value="birds">Birds</option><option value="herps">Frogs & reptiles</option><option value="mammals">Mammals</option><option value="insects">Insects</option><option value="marine">Marine</option><option value="landscape">Landscape</option><option value="culture">Culture</option></select>
      <select id="f-time"><option value="">Day or night</option><option>Day</option><option>Night</option></select>
      <label><input type="checkbox" id="f-family"> Family-friendly</label>
      <input id="f-q" type="search" placeholder="Search…">
    </div><p class="count"></p><div class="grid g3" id="results"></div>`;
    const $ = id => el.querySelector(id);
    if (params.get("cat")) $("#f-cat").value = params.get("cat");
    const run = () => {
      const q = $("#f-q").value.toLowerCase();
      const list = ACTIVITIES.filter(a =>
        (!$("#f-cat").value || a.cat===$("#f-cat").value) &&
        (!$("#f-diff").value || a.difficulty===$("#f-diff").value) &&
        (!$("#f-month").value || a.months.includes(+$("#f-month").value)) &&
        (!$("#f-focus").value || a.focus.includes($("#f-focus").value)) &&
        (!$("#f-time").value || a.time===$("#f-time").value) &&
        (!$("#f-family").checked || a.family) &&
        (!q || (a.title+a.desc+a.place).toLowerCase().includes(q)));
      $(".count").textContent = `${list.length} experience${list.length===1?"":"s"} found`;
      $("#results").innerHTML = list.length ? list.map(activityCard).join("") : "<p>No matches. Try fewer filters.</p>";
      observe();
    };
    el.querySelectorAll("select,input").forEach(i=>i.addEventListener("input",run));
    run();
  },
  enquiry(el){
    const m = new URLSearchParams(location.search).get("month");
    el.innerHTML = `<form class="enquiry" onsubmit="return submitEnquiry(event)">
      <div class="row"><label>Name<input required name="name"></label><label>Email<input required type="email" name="email"></label></div>
      <div class="row"><label>Country<input name="country"></label><label>WhatsApp / phone<input name="phone"></label></div>
      <div class="row"><label>Travel month<select name="month"><option value="">Not sure yet</option>${MONTHS_FULL.map((x,i)=>`<option ${m==i+1?"selected":""}>${x}</option>`).join("")}</select></label>
        <label>Group size<input type="number" min="1" value="2" name="group"></label>
        <label>Days available<input type="number" min="1" name="days"></label></div>
      <label>Interests<div class="checks">${CATEGORIES.map(c=>`<label><input type="checkbox" name="interest" value="${c.name}"> ${c.name}</label>`).join("")}</div></label>
      <label>Tell us about your trip<textarea rows="5" name="message"></textarea></label>
      <button class="btn btn-primary" type="submit">Send enquiry</button>
      <p class="form-msg" style="font-size:.9rem;color:var(--stone)">We'll reply within [ time ]. Your details are only used to plan your trip.</p>
    </form>`;
  }
};

/* Enquiry: opens the visitor's email app until a form service is connected. [ connect Formspree / backend later ] */
function submitEnquiry(e){
  e.preventDefault();
  const f = new FormData(e.target);
  const body = [...f.entries()].map(([k,v])=>`${k}: ${v}`).join("\n");
  if (isPlaceholder(SITE.email)) {
    e.target.querySelector(".form-msg").textContent = "The enquiry form isn't connected yet — add an email address in js/data.js.";
    return false;
  }
  location.href = `mailto:${SITE.email}?subject=${encodeURIComponent("Trip enquiry — "+f.get("name"))}&body=${encodeURIComponent(body)}`;
  return false;
}

let io;
function observe(){
  if(!io) io = new IntersectionObserver(es=>es.forEach(x=>{ if(x.isIntersecting){x.target.classList.add("in"); io.unobserve(x.target);} }),{threshold:.1});
  document.querySelectorAll(".reveal:not(.in)").forEach(n=>io.observe(n));
}

document.addEventListener("DOMContentLoaded",()=>{
  document.getElementById("site-header").innerHTML = header();
  document.getElementById("site-footer").innerHTML = footer();
  document.querySelectorAll("[data-render]").forEach(el=>R[el.dataset.render] && R[el.dataset.render](el));
  const btn = document.querySelector(".menu-btn");
  btn && btn.addEventListener("click",()=>document.querySelector(".nav ul").classList.toggle("open"));
  document.title = document.title.replace("{name}", SITE.name);
  observe();
});
