const S = window.SITE;
const $ = (s, r = document) => r.querySelector(s);
const esc = (t = "") => String(t).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = matchMedia("(hover: hover)").matches;

const SECTIONS = [
  { id: "projects", label: "PROJECTS" },
  { id: "skills", label: "SKILLS" },
  { id: "certificates", label: "CERTIFICATES" },
  { id: "about", label: "ABOUT" },
  { id: "contact", label: "CONTACT" }
].map(s => ({ ...s, hint: S.subtitles?.[s.id] || "" })); // subtitle text lives in data.js

const titleEl = $("#title"), menuEl = $("#menu"), menuVideo = $("#menu-video");
const band = $("#band"), track = $("#band-track"), hint = $("#menu-hint"), backBtn = $("#back-btn");

/* ---------- Sound effects (Web Audio, so they mix with the music on iOS) ---------- */
let ctx = null;
const buffers = {};
function initSfx() {
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  ctx = new AC();
  for (const [k, f] of [["nav", "navigation.wav"], ["close", "close-menu.mp3"], ["start", "menu-utama.mp3"]]) {
    fetch(`assets/sfx/${f}`).then(r => r.arrayBuffer()).then(b => ctx.decodeAudioData(b)).then(d => {
      buffers[k] = d;
      if (k === "start") sfx("start", .8); // first press: play the confirm sound as soon as it's decoded
    }).catch(() => {});
  }
}
function sfx(name, vol = .55) {
  if (!ctx || !buffers[name]) return;
  if (ctx.state === "suspended") ctx.resume();
  const src = ctx.createBufferSource(), g = ctx.createGain();
  g.gain.value = vol;
  src.buffer = buffers[name];
  src.connect(g).connect(ctx.destination);
  src.start();
}

/* ---------- Music player ---------- */
const bgm = $("#bgm"), player = $("#player"), playBtn = $("#play-btn"), trackTitle = $("#track-title");
const playlist = $("#playlist"), listBtn = $("#list-btn"), songs = $("#songs"), vol = $("#vol"), volOut = $("#vol-out");
let ti = 0;

// Volume: saved between visits. (iOS ignores this; phones use their hardware buttons.)
function setVol(v) {
  bgm.volume = v / 100;
  vol.value = v;
  vol.style.setProperty("--p", `${v}%`);
  volOut.textContent = `${v}%`;
  localStorage.setItem("bgm-vol", v);
}
setVol(+(localStorage.getItem("bgm-vol") ?? 50));
vol.addEventListener("input", () => setVol(+vol.value));

// Song list
songs.innerHTML = S.music.map((m, i) => `<li><button class="song" data-i="${i}"><span class="song-no">${String(i + 1).padStart(2, "0")}</span><span class="song-title">${esc(m.title)}</span></button></li>`).join("");
const songBtns = [...songs.querySelectorAll(".song")];
songBtns.forEach((b, i) => b.addEventListener("click", () => { loadTrack(i, true); localStorage.removeItem("bgm-off"); }));
function togglePlaylist(open) {
  playlist.hidden = !open;
  listBtn.setAttribute("aria-expanded", open);
  if (open) songBtns[ti].focus();
}
listBtn.addEventListener("click", () => togglePlaylist(playlist.hidden));
document.addEventListener("pointerdown", e => {
  if (!playlist.hidden && !playlist.contains(e.target) && !listBtn.contains(e.target)) togglePlaylist(false);
});

function loadTrack(i, autoplay) {
  ti = (i + S.music.length) % S.music.length;
  bgm.src = S.music[ti].src;
  trackTitle.textContent = S.music[ti].title;
  songBtns.forEach((b, j) => { b.classList.toggle("on", j === ti); b.setAttribute("aria-current", j === ti ? "true" : "false"); });
  trackTitle.classList.remove("scroll");
  requestAnimationFrame(() => {
    const over = trackTitle.scrollWidth - trackTitle.parentElement.clientWidth;
    if (over > 0) { trackTitle.style.setProperty("--shift", `${-over - 16}px`); trackTitle.classList.add("scroll"); }
  });
  if (autoplay) bgm.play().catch(() => {});
}
bgm.addEventListener("play", () => { player.classList.add("playing"); playBtn.setAttribute("aria-label", "Pause music"); });
bgm.addEventListener("pause", () => { player.classList.remove("playing"); playBtn.setAttribute("aria-label", "Play music"); });
bgm.addEventListener("ended", () => loadTrack(ti + 1, true));
playBtn.addEventListener("click", () => {
  if (bgm.paused) { bgm.play().catch(() => {}); localStorage.removeItem("bgm-off"); }
  else { bgm.pause(); localStorage.setItem("bgm-off", "1"); }
});
$("#prev-btn").addEventListener("click", () => loadTrack(ti - 1, true));
$("#next-btn").addEventListener("click", () => loadTrack(ti + 1, true));

/* ---------- Title screen ---------- */
const TITLE_LOOP_FROM = 3; // seconds: after the first play, loop back here instead of 0
const titleVideo = $("#title-video");
titleVideo.addEventListener("ended", () => {
  titleVideo.play().catch(() => {}); // play() on an ended video rewinds to 0, so jump after it
  titleVideo.currentTime = TITLE_LOOP_FROM;
});
let started = false;
function start() {
  if (started) return;
  started = true;
  initSfx();
  player.hidden = false;
  loadTrack(0, !localStorage.getItem("bgm-off"));
  document.body.classList.remove("at-title");
  titleEl.inert = true;
  menuEl.inert = false;
  menuVideo.play().catch(() => {});
  setTimeout(() => titleVideo.pause(), 800);
  const fromHash = SECTIONS.findIndex(s => `#${s.id}` === location.hash);
  select(fromHash < 0 ? 0 : fromHash, false);
  items[sel].focus({ preventScroll: true });
  if (fromHash >= 0) {
    history.replaceState(null, "", location.pathname); // so Back returns to the menu, not off-site
    openSection(fromHash);
  }
}
$("#start-btn").addEventListener("click", start);
titleEl.addEventListener("pointerup", start);

/* ---------- Main menu band ---------- */
let sel = 0, swiped = false;
$("#menu-name").textContent = S.shortName;
track.innerHTML = SECTIONS.map((s, i) => `<button class="mi" data-i="${i}" aria-label="${s.label.toLowerCase()}"><span>${s.label}</span></button>`).join("");
const items = [...track.children];

function centerTrack() {
  const b = items[sel];
  track.style.setProperty("--tx", `${innerWidth / 2 - (b.offsetLeft + b.offsetWidth / 2)}px`);
}
function select(i, sound = true) {
  sel = (i + items.length) % items.length;
  items.forEach((b, j) => { b.classList.toggle("on", j === sel); b.setAttribute("aria-current", j === sel ? "true" : "false"); });
  hint.textContent = SECTIONS[sel].hint;
  centerTrack();
  if (sound) sfx("nav");
  const v = $(`#page-${SECTIONS[sel].id} video`);
  if (!v.src) v.src = v.dataset.src; // start fetching the section video while the item is highlighted
}
items.forEach((b, i) => {
  if (finePointer) b.addEventListener("mouseenter", () => { if (i !== sel) select(i); });
  b.addEventListener("focus", () => { if (i !== sel) select(i); });
  b.addEventListener("click", e => {
    if (swiped) { swiped = false; return; }
    if (i !== sel) select(i);
    openSection(i, e);
  });
});

// Swipe the band on touch screens
let downX = null;
band.addEventListener("pointerdown", e => { downX = e.clientX; });
band.addEventListener("pointerup", e => {
  if (downX === null) return;
  const dx = e.clientX - downX;
  downX = null;
  if (Math.abs(dx) > 40) { swiped = true; select(sel + (dx < 0 ? 1 : -1)); setTimeout(() => { swiped = false; }, 50); }
});

// Band sits where P3R's own menu band is: 77.6%-85.4% down the video frame.
function placeBand() {
  const vw = menuVideo.videoWidth || 1920, vh = menuVideo.videoHeight || 1098;
  const scale = Math.max(innerWidth / vw, innerHeight / vh), dh = vh * scale, oy = (innerHeight - dh) / 2;
  let top = oy + dh * .776, h = dh * .078;
  if (h < 48) { top -= (48 - h) / 2; h = 48; } // keep a usable touch target on short screens
  menuEl.style.setProperty("--band-top", `${top}px`);
  menuEl.style.setProperty("--band-h", `${h}px`);
  centerTrack();
}
menuVideo.addEventListener("loadedmetadata", placeBand);
addEventListener("resize", placeBand);
document.fonts?.ready.then(placeBand);
placeBand();
select(0, false);

/* ---------- Wavy ripple transition (from the reference site) ---------- */
function wavy(cx, cy, r, phase) {
  const pts = [];
  for (let i = 0; i < 72; i++) {
    const t = i / 72 * Math.PI * 2;
    const w = r <= .5 ? 0 : r * (1 + .085 * Math.sin(7 * t + phase) + .035 * Math.cos(14 * t + phase * 1.6));
    pts.push(`${(cx + w * Math.cos(t) * 1.2).toFixed(1)}px ${(cy + w * Math.sin(t) * 1.05).toFixed(1)}px`);
  }
  return `polygon(${pts.join(",")})`;
}
function ripple(el, o, opening) {
  if (reduced) return Promise.resolve();
  const R = Math.hypot(Math.max(o.x, innerWidth - o.x), Math.max(o.y, innerHeight - o.y)) * 1.3;
  const frames = [wavy(o.x, o.y, 0, 0), wavy(o.x, o.y, R * .5, 1.2), wavy(o.x, o.y, R, 3)].map(clipPath => ({ clipPath }));
  if (!opening) frames.reverse();
  return el.animate(frames, { duration: opening ? 520 : 440, easing: "cubic-bezier(.2,1,.35,1)" }).finished.catch(() => {});
}
const centerOf = el => { const r = el.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; };

/* ---------- Section pages ---------- */
let current = null, busy = false;
const rendered = new Set();

function openSection(i, e, replace = false) {
  if (current || busy) return;
  const s = SECTIONS[i], page = $(`#page-${s.id}`), v = $("video", page);
  if (!rendered.has(s.id)) {
    RENDER[s.id]();
    if (s.hint) $(".banner", page).insertAdjacentHTML("afterend", `<p class="page-sub">${esc(s.hint)}</p>`);
    rendered.add(s.id);
  }
  history[replace ? "replaceState" : "pushState"]({ s: s.id }, "", `#${s.id}`);
  current = page;
  busy = true;
  sfx("nav");
  if (!v.src) v.src = v.dataset.src;
  v.play().catch(() => {});
  page.hidden = false;
  page.classList.add("open");
  $(".page-scroll", page).scrollTop = 0;
  menuEl.inert = true;
  backBtn.hidden = false;
  const o = e && e.clientX ? { x: e.clientX, y: e.clientY } : centerOf(items[i]);
  ripple(page, o, true).then(() => {
    busy = false;
    menuVideo.pause();
    const h = $("h2", page);
    h.tabIndex = -1;
    h.focus({ preventScroll: true });
  });
}

function closeSection() {
  if (!current || busy) return;
  const page = current, origin = centerOf(backBtn);
  current = null;
  busy = true;
  sfx("close", .7);
  backBtn.hidden = true;
  menuEl.inert = false;
  menuVideo.play().catch(() => {});
  ripple(page, origin, false).then(() => {
    page.hidden = true;
    page.classList.remove("open");
    $("video", page).pause();
    busy = false;
    items[sel].focus({ preventScroll: true });
  });
}

// Back button, Esc and the browser/Android back gesture all go through history.
function goBack() { if (history.state?.s) history.back(); else closeSection(); }
backBtn.addEventListener("click", goBack);
addEventListener("popstate", () => {
  const i = SECTIONS.findIndex(s => `#${s.id}` === location.hash);
  if (current && i < 0) closeSection();
  else if (!current && i >= 0 && started) { select(i, false); openSection(i, null, true); }
});

/* ---------- Keyboard ---------- */
addEventListener("keydown", e => {
  if (!started) {
    if (!["Tab", "Shift", "Control", "Alt", "Meta"].includes(e.key)) { e.preventDefault(); start(); }
    return;
  }
  if (!playlist.hidden) {
    if (e.key === "Escape") { togglePlaylist(false); listBtn.focus(); }
    if (playlist.contains(document.activeElement) || e.key === "Escape") return; // let the slider and song list keep their arrow keys
  }
  if (e.key === "Escape" && current) { goBack(); return; }
  if (!current && !busy) {
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key];
    if (d) { e.preventDefault(); select(sel + d); items[sel].focus({ preventScroll: true }); }
    else if (e.key === "Enter") { e.preventDefault(); openSection(sel); }
  }
});

/* ---------- Renderers ---------- */
const roman = n => ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"][n - 1] || n;
const pad = n => String(n).padStart(2, "0");

const RENDER = {
  projects() {
    const cards = $("#project-cards"), detail = $("#project-detail");
    cards.innerHTML = S.projects.map((p, i) => `
      <button class="card" role="option" aria-selected="false" style="--i:${i}">
        <span class="card-num"><span>${roman(i + 1)}</span></span>
        <span class="card-body"><span class="card-title">${esc(p.title)}</span><span class="card-sub">${esc(p.subtitle)}</span></span>
      </button>`).join("");
    const btns = [...cards.children];
    const pick = (i, sound = true) => {
      btns.forEach((b, j) => { b.classList.toggle("on", j === i); b.setAttribute("aria-selected", j === i); });
      const p = S.projects[i];
      detail.innerHTML = `<h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
        <ul class="tags">${p.tags.map(t => `<li>${esc(t)}</li>`).join("")}</ul>
        ${p.url ? `<a class="open-link" href="${esc(p.url)}" target="_blank" rel="noopener">Open project</a>` : `<p class="muted">No live page yet.</p>`}`;
      if (sound) sfx("nav");
      if (sound && innerWidth <= 760) detail.scrollIntoView({ block: "nearest", behavior: reduced ? "auto" : "smooth" }); // detail sits below the list on phones
    };
    btns.forEach((b, i) => {
      b.addEventListener("click", () => pick(i));
      if (finePointer) b.addEventListener("mouseenter", () => { if (!b.classList.contains("on")) pick(i); });
      b.addEventListener("keydown", e => {
        const d = { ArrowDown: 1, ArrowUp: -1 }[e.key];
        if (d) { e.preventDefault(); const n = (i + d + btns.length) % btns.length; btns[n].focus(); pick(n); }
      });
    });
    pick(0, false);
  },

  skills() {
    let k = 0;
    $("#skill-groups").innerHTML = S.skills.map(g => `
      <section class="skill-group">
        <h3>${esc(g.group)}</h3>
        <ul class="skill-grid">${g.items.map(s => `
          <li class="skill" style="--i:${k++}">
            <span class="skill-logo"><img src="${esc(s.img)}" alt="" width="64" height="64" loading="lazy"></span>
            <span class="skill-name">${esc(s.name)}</span>
          </li>`).join("")}
        </ul>
      </section>`).join("");
  },

  certificates() {
    const list = S.certificates, total = Math.max(6, list.length + 2);
    $("#cert-count").textContent = `Registered: ${list.length}`;
    $("#cert-list").innerHTML = Array.from({ length: total }, (_, i) => {
      const c = list[i];
      if (!c) return `<li class="entry locked" style="--i:${i}" aria-label="Empty slot"><span class="entry-no">${pad(i + 1)}</span><span class="entry-text"><span class="entry-title">?????</span><span class="entry-meta">Not registered yet</span></span></li>`;
      return `<li class="entry" style="--i:${i}"><span class="entry-no">${pad(i + 1)}</span>
        <span class="entry-text"><span class="entry-title">${esc(c.title)}</span><span class="entry-meta">${esc([c.issuer, c.year].filter(Boolean).join(", "))}</span></span>
        ${c.url ? `<a class="open-link" href="${esc(c.url)}" target="_blank" rel="noopener">View</a>` : ""}</li>`;
    }).join("");
  },

  about() {
    $("#about-card").innerHTML = `
      <div class="photo"><img src="${esc(S.photo)}" alt="${esc(S.name)} playing guitar on stage" width="910" height="1166"></div>
      <div>
        <h3 class="about-name">${esc(S.name)}</h3>
        <p class="about-role">${esc(S.role)}. ${esc(S.status)}.</p>
        <div class="about-bio">${S.bio.map(p => `<p>${esc(p)}</p>`).join("")}</div>
        <h4 class="links-title">Hobbies</h4>
        <ul class="hobbies">${S.hobbies.map(h => `
          <li class="hobby"><b>${esc(h.name)}</b>
            <span class="rank" aria-label="Rank ${h.rank} of 5">${Array.from({ length: 5 }, (_, k) => `<i class="${k < h.rank ? "on" : ""}"></i>`).join("")}&nbsp;RANK ${h.rank}</span>
            <p>${esc(h.note)}</p></li>`).join("")}
        </ul>
      </div>`;
  },

  contact() {
    const ICON = {
      ig: '<rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8"/>',
      wa: '<path d="M21 11.5a8.4 8.4 0 0 1-12.4 7.4L3 21l2.1-5.4A8.4 8.4 0 1 1 21 11.5z"/>',
      gh: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5-2.6-.5-5.4-.5-8 0C6 2 5 2 5 2c-.3 1.2-.3 2.4 0 3.5A5.4 5.4 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.4.5-.7 1-.9 1.7-.2.6-.2 1.2-.1 1.8v4"/><path d="M9 18c-4.5 2-5-2-7-2"/>'
    };
    const empty = `<li class="mail empty" aria-hidden="true"><span class="mail-icon"></span><span class="mail-body"><span class="mail-from">&nbsp;</span><hr><span class="mail-value">No message</span></span></li>`;
    $("#mail-list").innerHTML = S.contact.map(c => `
      <li><a class="mail" href="${esc(c.url)}" target="_blank" rel="noopener">
        <span class="mail-icon"><svg viewBox="0 0 24 24" aria-hidden="true">${ICON[c.icon] || ""}</svg></span>
        <span class="mail-body"><span class="mail-from">${esc(c.label)}</span><hr><span class="mail-value">${esc(c.value)}</span></span>
      </a></li>`).join("") + empty + empty;
  }
};

// A link straight to a section (#about) still shows the title screen first, so music can start.
if (!SECTIONS.some(s => `#${s.id}` === location.hash) && location.hash) history.replaceState(null, "", location.pathname);
