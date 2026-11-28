import { LANGUAGES } from "../../data/registry.js";
import { highlightCode } from "./highlighter.js";
import { initCanvas3D } from "./canvas3d.js";

const $ = s => document.querySelector(s);
const $$ = s => [...document.querySelectorAll(s)];

const canvas3d = initCanvas3D();
const state = { id: null, activeLang: null };
const TOPICS_BASE = new URL("../../data/topics/", import.meta.url);
let renderToken = 0;

// Flatten recursive topic trees into an ordered index for routing, search, and Next/Prev pagination
const FLAT_TOPICS = [];
const TOPIC_MAP = new Map();

function flattenTree(nodes, lang, ancestors = []) {
  for (const node of nodes) {
    const entry = {
      ...node,
      lang,
      ancestors,
      accent: node.accent || lang.theme.accent,
      mono: node.mono || lang.mono
    };
    FLAT_TOPICS.push(entry);
    TOPIC_MAP.set(entry.id, entry);
    if (node.children?.length) {
      flattenTree(node.children, lang, [...ancestors, entry]);
    }
  }
}

LANGUAGES.forEach(lang => flattenTree(lang.topics, lang));

/* ---------- Per-Language & Theme Engine ---------- */
function syncVisualTheme(lang = state.activeLang) {
  if (!lang) return;
  state.activeLang = lang;
  const mode = document.documentElement.dataset.theme === "light" ? "light" : "dark";
  const palette = lang.theme[mode] || lang.theme.dark;

  const root = document.documentElement;
  root.style.setProperty("--t-accent", lang.theme.accent);
  root.style.setProperty("--t-accent-soft", lang.theme.accent + "24");
  root.style.setProperty("--lang-bg", palette.bg);
  root.style.setProperty("--lang-tint", palette.bgTint || "none");

  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = palette.bg;

  canvas3d.setScene({
    isLight: mode === "light",
    particles: palette.particles,
    lineColor: palette.lineColor,
    shape: palette.shape || "sphere"
  });
}

function applyThemeMode(mode) {
  document.documentElement.dataset.theme = mode;
  try { localStorage.setItem("devdict_theme", mode); } catch (e) {}
  syncVisualTheme();
}

$("#themeBtn").addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyThemeMode(next);
});

/* ---------- Recursive Sidebar Tree ---------- */
function renderBranch(nodes, isNested = false) {
  return `<ul class="tree-branch ${isNested ? "nested" : ""}">` +
    nodes.map(node => {
      const hasKids = Array.isArray(node.children) && node.children.length > 0;
      const entry = TOPIC_MAP.get(node.id);
      return `
        <li class="tree-node" data-node-id="${node.id}">
          <div class="tree-row">
            ${hasKids
              ? `<button class="tree-toggle" type="button" aria-label="Expand or collapse">▾</button>`
              : `<span class="tree-spacer"></span>`}
            <a class="nav-item" data-id="${node.id}" href="#/${node.id}">
              <span class="nv-t">${node.title}</span>
            </a>
          </div>
          ${hasKids ? renderBranch(node.children, true) : ""}
        </li>`;
    }).join("") +
  `</ul>`;
}

function buildSidebar() {
  $("#cnt").textContent = `${FLAT_TOPICS.length} entries`;
  $("#topicList").innerHTML = LANGUAGES.map(lang => `
    <section class="lang-group" data-lang="${lang.id}">
      <button class="lang-header" type="button">
        <span class="lang-header-left">
          <span class="mono" style="background:${lang.theme.accent}22;color:${lang.theme.accent};border:1px solid ${lang.theme.accent}55">${lang.mono}</span>
          <span>${lang.name}</span>
        </span>
        <span class="lang-chevron">▾</span>
      </button>
      <div class="lang-children">
        ${renderBranch(lang.topics, false)}
      </div>
    </section>
  `).join("");

  // Toggle collapse on Language headers and nested Module chevrons
  $("#topicList").addEventListener("click", e => {
    const langBtn = e.target.closest(".lang-header");
    if (langBtn) {
      langBtn.closest(".lang-group").classList.toggle("collapsed");
      return;
    }
    const toggleBtn = e.target.closest(".tree-toggle");
    if (toggleBtn) {
      toggleBtn.closest(".tree-node").classList.toggle("collapsed");
    }
  });
}

/* ---------- Topic & Nested Sub-Module Rendering ---------- */
let tocH = [];
function buildToc() {
  tocH = $$("#article h2");
  const rail = $("#tocRail");
  if (!tocH.length) {
    rail.classList.add("hide");
    $("#tocList").innerHTML = "";
    return;
  }
  rail.classList.remove("hide");
  $("#tocList").innerHTML = tocH.map((h, i) => `<button class="toc-i" data-i="${i}">${h.textContent}</button>`).join("");
}

$("#tocList").addEventListener("click", e => {
  const b = e.target.closest(".toc-i");
  if (b) tocH[+b.dataset.i].scrollIntoView({ behavior: "smooth", block: "start" });
});

function copyText(s) {
  if (navigator.clipboard?.writeText) return navigator.clipboard.writeText(s);
  const ta = document.createElement("textarea");
  ta.value = s;
  document.body.appendChild(ta);
  ta.select();
  try { document.execCommand("copy"); } catch (e) {}
  ta.remove();
  return Promise.resolve();
}

function pgCard(dir, t) {
  if (!t) {
    return `<div class="pg ${dir} off"><span>${dir === "prev" ? "← Previous" : "Next →"}</span><strong>${dir === "prev" ? "Start of DevDictionary" : "End of DevDictionary"}</strong></div>`;
  }
  return `<a class="pg ${dir}" href="#/${t.id}"><span>${dir === "prev" ? "← Previous" : "Next →"}</span><strong>${t.title}</strong><em>${t.lang.name} · ${t.difficulty}</em></a>`;
}

function decorateArticle(t) {
  $("#article").querySelectorAll(".codeblock").forEach(b => {
    const code = b.querySelector("code");
    code.innerHTML = highlightCode(code.textContent, (b.dataset.lang || t.lang.id).toLowerCase());
    const btn = document.createElement("button");
    btn.className = "cpy";
    btn.type = "button";
    btn.textContent = "Copy";
    btn.onclick = () => {
      copyText(code.textContent);
      btn.textContent = "Copied ✓";
      btn.classList.add("ok");
      setTimeout(() => { btn.textContent = "Copy"; btn.classList.remove("ok"); }, 1400);
    };
    b.appendChild(btn);
  });
}

async function renderTopic(id, scroll) {
  const t = TOPIC_MAP.get(id);
  if (!t) return;
  const token = ++renderToken;
  state.id = id;
  document.title = `${t.title} · DevDictionary`;

  // Apply language-specific background, accent, watermark, and 3D particle theme
  syncVisualTheme(t.lang);
  $("#wmark").textContent = t.mono;

  // Breadcrumb hierarchy: Language / Parent Topic / Current Module
  const crumbs = [
    `<span>${t.lang.name}</span>`,
    ...t.ancestors.map(a => `<a href="#/${a.id}">${a.title}</a>`),
    `<strong>${t.title}</strong>`
  ];
  $("#breadcrumbs").innerHTML = crumbs.join(` <span>/</span> `);

  $("#topicTitle").textContent = t.title;
  $("#lede").textContent = t.description;
  $("#metaRow").innerHTML = `
    <span class="chip chip-cat">${t.lang.name}</span>
    <span class="chip">${t.difficulty}</span>
    <span class="chip">${t.minutes} min read</span>
  `;

  const art = $("#article");
  art.setAttribute("aria-busy", "true");
  art.innerHTML = `<p class="article-state" role="status">Loading ${t.title}…</p>`;
  buildToc();

  // Render clickable cards for immediate sub-modules if this topic has children
  const subBox = $("#subModules");
  if (t.children?.length) {
    subBox.innerHTML = `
      <p class="sub-grid-title">Modules in ${t.title}</p>
      <div class="sub-grid">
        ${t.children.map(c => `
          <a class="sub-card" href="#/${c.id}">
            <strong>${c.title}</strong>
            <span>${c.description}</span>
          </a>
        `).join("")}
      </div>
    `;
  } else {
    subBox.innerHTML = "";
  }

  const idx = FLAT_TOPICS.indexOf(t);
  $("#pager").innerHTML = pgCard("prev", FLAT_TOPICS[idx - 1]) + pgCard("next", FLAT_TOPICS[idx + 1]);

  // Highlight active item & auto-expand ancestor branches
  $$(".nav-item").forEach(a => a.classList.toggle("on", a.dataset.id === id));
  const act = document.querySelector(`.nav-item[data-id="${id}"]`);
  if (act) {
    let parent = act.closest(".tree-node, .lang-group");
    while (parent) {
      parent.classList.remove("collapsed");
      parent = parent.parentElement?.closest(".tree-node, .lang-group");
    }
    act.scrollIntoView({ block: "nearest" });
  }

  const page = $("#page");
  page.classList.remove("enter");
  void page.offsetWidth;
  page.classList.add("enter");
  document.body.classList.remove("drawer");
  if (scroll) window.scrollTo(0, 0);

  try {
    const res = await fetch(new URL(`${t.lang.id}/${t.page}`, TOPICS_BASE));
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const html = await res.text();
    if (token !== renderToken) return;
    art.innerHTML = html;
    art.removeAttribute("aria-busy");
    decorateArticle(t);
    buildToc();
  } catch (err) {
    if (token !== renderToken) return;
    art.removeAttribute("aria-busy");
    art.innerHTML = `<p class="article-state error" role="alert">Could not load this topic. Check that <code>data/topics/${t.lang.id}/${t.page}</code> exists.</p>`;
    const retry = document.createElement("button");
    retry.className = "retry";
    retry.type = "button";
    retry.textContent = "Try again";
    retry.onclick = () => renderTopic(t.id, false);
    art.appendChild(retry);
    buildToc();
  }
}

function route(initial) {
  const id = location.hash.replace(/^#\/?/, "");
  if (!TOPIC_MAP.has(id)) {
    location.replace("#/" + FLAT_TOPICS[0].id);
    return;
  }
  renderTopic(id, !initial);
}
window.addEventListener("hashchange", () => route(false));

/* ---------- Command Palette ---------- */
const pal = $("#palette"), palInput = $("#palInput"), palList = $("#palList");
let palItems = [], palIdx = 0;

function escRe(s) { return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"); }

function palScore(t, q) {
  const tl = t.title.toLowerCase();
  if (tl.startsWith(q)) return 0;
  if (tl.includes(q)) return 1;
  if (t.lang.name.toLowerCase().includes(q) || (t.tags || []).some(g => g.toLowerCase().includes(q))) return 2;
  if (t.description.toLowerCase().includes(q)) return 3;
  return 9;
}

function renderPal(q) {
  q = q.trim().toLowerCase();
  let items = q
    ? FLAT_TOPICS.map(t => ({ t, s: palScore(t, q) }))
        .filter(x => x.s < 9)
        .sort((a, b) => a.s - b.s)
        .slice(0, 9)
        .map(x => ({ type: "topic", t: x.t }))
    : FLAT_TOPICS.slice(0, 8).map(t => ({ type: "topic", t }));

  if (!q || /theme|dark|light|mode/.test(q)) items.push({ type: "cmd" });
  palItems = items;
  palIdx = 0;
  paintPal(q);
}

function paintPal(q) {
  if (!palItems.length) {
    palList.innerHTML = `<p class="pal-empty">No matches. Try a language, module, or tag.</p>`;
    return;
  }
  palList.innerHTML = palItems.map((it, i) => {
    if (it.type === "cmd") {
      const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
      return `<button class="pal-row ${i === palIdx ? "sel" : ""}" data-i="${i}"><span class="mono" style="background:var(--panel);color:var(--body);border:1px solid var(--line2)">◐</span><span class="pr-t">Switch to ${next} theme</span></button>`;
    }
    const t = it.t;
    let title = t.title;
    if (q) title = title.replace(new RegExp(escRe(q), "i"), m => `<mark>${m}</mark>`);
    const path = [t.lang.name, ...t.ancestors.map(a => a.title)].join(" › ");
    return `<button class="pal-row ${i === palIdx ? "sel" : ""}" data-i="${i}"><span class="mono" style="background:${t.accent}22;color:${t.accent};border:1px solid ${t.accent}55">${t.mono}</span><span class="pr-mid"><span class="pr-t">${title}</span><span class="pr-c">${path} · ${t.difficulty}</span></span></button>`;
  }).join("");
}

function openPal() { pal.classList.add("open"); palInput.value = ""; renderPal(""); setTimeout(() => palInput.focus(), 30); }
function closePal() { pal.classList.remove("open"); palInput.blur(); }
function palGo() {
  const it = palItems[palIdx];
  if (!it) return;
  closePal();
  if (it.type === "cmd") $("#themeBtn").click();
  else location.hash = "#/" + it.t.id;
}

palInput.addEventListener("input", () => renderPal(palInput.value));
palInput.addEventListener("keydown", e => {
  if (e.key === "ArrowDown") { e.preventDefault(); palIdx = Math.min(palIdx + 1, palItems.length - 1); paintPal(palInput.value); }
  else if (e.key === "ArrowUp") { e.preventDefault(); palIdx = Math.max(palIdx - 1, 0); paintPal(palInput.value); }
  else if (e.key === "Enter") { e.preventDefault(); palGo(); }
  else if (e.key === "Escape") closePal();
});
palList.addEventListener("click", e => { const r = e.target.closest(".pal-row"); if (r) { palIdx = +r.dataset.i; palGo(); } });
pal.addEventListener("click", e => { if (e.target === pal) closePal(); });
$("#searchBtn").addEventListener("click", openPal);

/* ---------- Global Shortcuts & Scroll ---------- */
document.addEventListener("keydown", e => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") { e.preventDefault(); pal.classList.contains("open") ? closePal() : openPal(); return; }
  if (e.key === "/" && !e.ctrlKey && !e.metaKey && !e.target.matches("input, textarea") && !pal.classList.contains("open")) { e.preventDefault(); openPal(); return; }
  if (e.target.matches("input, textarea") || pal.classList.contains("open")) return;
  const i = FLAT_TOPICS.findIndex(t => t.id === state.id);
  if (e.key === "ArrowRight" && FLAT_TOPICS[i + 1]) location.hash = "#/" + FLAT_TOPICS[i + 1].id;
  if (e.key === "ArrowLeft" && FLAT_TOPICS[i - 1]) location.hash = "#/" + FLAT_TOPICS[i - 1].id;
});

$("#menuBtn").addEventListener("click", () => document.body.classList.toggle("drawer"));
$("#overlay").addEventListener("click", () => document.body.classList.remove("drawer"));

let ticking = false;
addEventListener("scroll", () => {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    ticking = false;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    $("#progress").style.width = (max > 0 ? (h.scrollTop / max) * 100 : 0) + "%";
    if (tocH.length) {
      let idx = 0;
      for (let i = 0; i < tocH.length; i++) if (tocH[i].getBoundingClientRect().top <= 130) idx = i;
      $$(".toc-i").forEach((b, i) => b.classList.toggle("on", i === idx));
    }
  });
}, { passive: true });

/* ---------- Boot ---------- */
buildSidebar();
route(true);
$("#year").textContent = new Date().getFullYear();
$("#searchKbd").textContent = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent) ? "⌘K" : "Ctrl K";
