"use strict";
const data = window.GDG_DATA;
const $ = (id) => document.getElementById(id);
const el = (tag, cls, txt) => {
  const e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
};
const icons = new Set([
  "star",
  "coin",
  "block",
  "mushroom",
  "shell",
  "flower",
  "pipe",
]);
function art(icon, cls) {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("class", cls || "");
  svg.setAttribute("aria-hidden", "true");
  const use = document.createElementNS(svg.namespaceURI, "use");
  use.setAttribute("href", "#" + (icons.has(icon) ? icon : "star"));
  svg.append(use);
  return svg;
}
function domainOf(p) {
  return data.domains.find((d) => d.id === p.domain);
}
function visual(p, container, showCorner, cornerText) {
  if (p.photo) {
    const img = el("img");
    img.src = p.photo;
    img.alt = p.name;
    img.loading = "lazy";
    img.addEventListener(
      "error",
      () => img.replaceWith(art(p.icon, "avatar-icon")),
      { once: true },
    );
    container.append(img);
  } else container.append(art(p.icon, "avatar-icon"));
  if (showCorner)
    container.append(
      el("span", "corner", cornerText || (p.photo ? "PROFILE" : "DEMO")),
    );
}
const dlg = $("profile-dialog");
let lastCard = null;
function buildLinks(linksArr) {
  const links = el("div", "profile-links");
  (linksArr || []).forEach((link) => {
    try {
      const u = new URL(link.url);
      if (!["https:", "http:"].includes(u.protocol)) return;
      const a = el("a", "", link.label);
      a.href = u.href;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.append(a);
    } catch {}
  });
  return links;
}
function openProfile(p, card) {
  lastCard = card;
  dlg.classList.remove("team-wide");
  const d = domainOf(p),
    content = $("profile-content");
  content.replaceChildren();
  const color = d?.color || "#fbd000";
  content.style.setProperty("--accent", color);
  const v = el("div", "profile-visual");
  visual(p, v, false);
  const label = el(
    "div",
    "profile-label mono",
    `${p.role.toUpperCase()} · ${d?.name || p.domain}`,
  );
  const name = el("h2", "profile-title", p.name);
  name.id = "profile-name";
  const power = el("div", "mono", `POWER-UP: ${p.power}`);
  const bio = el("p", "profile-bio", p.bio);
  content.append(v, label, name, power, bio, buildLinks(p.links));
  dlg.showModal();
  dlg.querySelector(".close-dialog").focus();
}
function openTeamModal(lead, card) {
  lastCard = card;
  dlg.classList.add("team-wide");
  const d = domainOf(lead),
    content = $("profile-content");
  content.replaceChildren();
  const color = d?.color || "#fbd000";
  content.style.setProperty("--accent", color);

  const head = el("div", "team-lead-head");
  const photoBox = el("div", "team-lead-photo");
  visual(lead, photoBox, false);
  const info = el("div");
  const label = el(
    "div",
    "profile-label mono",
    `${(d?.name || lead.domain).toUpperCase()} TEAM · ${lead.role.toUpperCase()}`,
  );
  const name = el("h2", "profile-title", lead.name);
  name.id = "profile-name";
  const power = el("div", "mono", `POWER-UP: ${lead.power}`);
  const bio = el("p", "profile-bio", lead.bio);
  info.append(label, name, power, bio, buildLinks(lead.links));
  head.append(photoBox, info);

  const teamMembers = data.members.filter((m) => m.domain === lead.domain);
  const rosterLabel = el(
    "div",
    "team-roster-label mono",
    `★ FULL TEAM (${teamMembers.length} MEMBER${teamMembers.length === 1 ? "" : "S"})`,
  );
  const grid = el("div", "mini-team-grid");
  const detail = el("div", "mini-member-detail");
  detail.hidden = true;

  teamMembers.forEach((m, i) => {
    const mc = el("button", "mini-card");
    mc.type = "button";
    mc.style.setProperty("--accent", color);
    mc.style.setProperty("--stagger", `${Math.min(i, 12) * 55}ms`);
    const mp = el("div", "mini-card-photo");
    visual(m, mp, false);
    mc.append(mp, el("h4", "", m.name), el("p", "", m.role));
    mc.addEventListener("click", () => {
      [...grid.children].forEach((c) => c.classList.remove("selected"));
      mc.classList.add("selected");
      triggerAnim(mc, "tab-hit");
      spawnCoinPop(mc, "★ +50");
      detail.hidden = false;
      triggerAnim(detail, "intro-pop");
      detail.replaceChildren(
        el("strong", "", `${m.name} · ${m.role}`),
        document.createTextNode(m.bio),
        buildLinks(m.links),
      );
    });
    grid.append(mc);
  });

  content.append(head, rosterLabel, grid, detail);
  dlg.showModal();
  dlg.querySelector(".close-dialog").focus();
}
dlg.querySelector(".close-dialog").addEventListener("click", () => dlg.close());
dlg.addEventListener("click", (e) => {
  if (e.target === dlg) dlg.close();
});
dlg.addEventListener("close", () => {
  $("profile-content").replaceChildren();
  dlg.classList.remove("team-wide");
  window.resumeHomeSlider?.();
  lastCard?.focus();
});
const reduce = matchMedia("(prefers-reduced-motion: reduce)");

function triggerAnim(node, cls) {
  if (!node || reduce.matches) return;
  node.classList.remove(cls);
  void node.offsetWidth;
  node.classList.add(cls);
}
function spawnCoinPop(target, label = "+100") {
  if (!target || reduce.matches) return;
  const r = target.getBoundingClientRect();
  const pop = el("span", "coin-pop", label);
  pop.style.left = `${r.left + r.width / 2}px`;
  pop.style.top = `${Math.max(8, r.top - 4)}px`;
  document.body.append(pop);
  pop.addEventListener("animationend", () => pop.remove(), { once: true });
}

window.GDG_SECTION_UI = { openProfile, openTeamModal };
(data.upcomingEvents || []).forEach((ev) => {
  const card = el("article", "upcoming-card");
  const top = el("div", "upcoming-top");
  const badge = el(
    "span",
    `upcoming-badge mono${ev.status !== "UPCOMING" ? " soon" : ""}`,
    ev.status,
  );
  top.append(art(ev.icon), badge);
  const title = el("h4", "", ev.title);
  const meta = el("div", "upcoming-meta mono");
  meta.append(
    el("span", "", `📅 ${ev.date}`),
    el("span", "", `⏰ ${ev.time}`),
    el("span", "", `📍 ${ev.location}`),
  );
  const desc = el("p", "", ev.desc);
  card.append(top, title, meta, desc);
  $("upcoming-events").append(card);
});

const menu = document.querySelector(".menu"),
  nav = $("navlinks");
menu.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menu.setAttribute("aria-expanded", String(open));
});
const navTabs = [...nav.querySelectorAll("a")];
const tabPanels = [...document.querySelectorAll(".tab-panel")];
const hashToTab = {
  top: "home",
  home: "home",
  about: "about",
  team: "team",
  events: "events",
  upcoming: "upcoming",
  tenures: "tenures",
  photos: "photos",
  join: "join",
  game: "game",
};
const tabToHash = {
  home: "top",
  about: "about",
  team: "team",
  events: "events",
  upcoming: "upcoming",
  tenures: "tenures",
  photos: "photos",
  join: "join",
  game: "game",
};

function showTab(tabName, triggerEl, animate = true) {
  const target = hashToTab[tabName] || "home";
  tabPanels.forEach((panel) => {
    const match = panel.dataset.tab === target;
    panel.hidden = !match;
    if (match && animate) {
      triggerAnim(panel, "tab-enter");
    }
  });
  navTabs.forEach((a) => {
    const isActive = a.dataset.tabTarget === target;
    a.classList.toggle("active", isActive);
    if (isActive) a.setAttribute("aria-current", "page");
    else a.removeAttribute("aria-current");
  });
  if (target === "home") window.resumeHomeSlider?.();
  else window.pauseHomeSlider?.();
  if (animate && target === "team")
    window.dispatchEvent(new Event("gdg:team-enter"));
  if (animate && triggerEl) {
    triggerAnim(triggerEl, "tab-pop");
    spawnCoinPop(triggerEl, "+100");
  }
}

document.querySelectorAll("[data-tab-target]").forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    nav.classList.remove("open");
    menu.setAttribute("aria-expanded", "false");
    const target = link.dataset.tabTarget;
    const h = tabToHash[target] || "top";
    history.replaceState(null, "", `#${h}`);
    showTab(target, link, true);
    window.scrollTo({ top: 0, behavior: reduce.matches ? "auto" : "smooth" });
  });
});

function syncFromHash(animate = false) {
  const raw = (location.hash || "#top").slice(1).toLowerCase();
  showTab(hashToTab[raw] || "home", null, animate);
}
window.addEventListener("hashchange", () => syncFromHash(true));
syncFromHash(false);

// Footer social links (Instagram, LinkedIn, WhatsApp Community)
(function initFooterSocials() {
  const box = $("footer-socials");
  if (!box || !Array.isArray(data.socials)) return;
  const svgPaths = {
    instagram:
      '<rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" stroke-width="2"/><circle cx="17.5" cy="6.5" r="1.2" fill="currentColor"/>',
    linkedin:
      '<rect x="3" y="3" width="18" height="18" rx="4" fill="none" stroke="currentColor" stroke-width="2"/><path d="M8 10v7M8 7v.5M12 17v-4.2a2.3 2.3 0 0 1 4.6 0V17M12 10v7" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/>',
    whatsapp:
      '<path d="M12 3a9 9 0 0 0-7.8 13.5L3 21l4.7-1.2A9 9 0 1 0 12 3Z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M9.2 8.8c.3-.5.6-.5.9-.5h.5c.2 0 .4.1.5.4l.7 1.7c.1.2.1.4 0 .6l-.4.5c-.1.2-.1.3 0 .5.4.8 1.2 1.5 2 2 .2.1.3.1.5 0l.6-.6c.2-.2.4-.2.6-.1l1.6.8c.3.1.4.3.4.5 0 .7-.5 1.5-1.3 1.7-.9.2-2.2 0-3.7-.9-1.5-.9-2.8-2.3-3.4-3.8-.5-1.1-.4-2.1.1-2.8Z" fill="currentColor"/>',
  };
  box.replaceChildren(
    ...data.socials.map((s) => {
      const a = el("a", `social-pill ${s.id}`);
      a.href = s.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      a.setAttribute("aria-label", `${s.label}: ${s.handle}`);
      const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
      svg.setAttribute("viewBox", "0 0 24 24");
      svg.setAttribute("aria-hidden", "true");
      svg.innerHTML = svgPaths[s.id] || "";
      a.append(
        svg,
        el("span", "", `${s.label}${s.handle ? ` · ${s.handle}` : ""}`),
      );
      return a;
    }),
  );
})();

$("join-button").addEventListener("click", () => {
  if (data.registrationUrl) {
    try {
      const u = new URL(data.registrationUrl);
      if (["https:", "http:"].includes(u.protocol)) {
        location.href = u.href;
        return;
      }
    } catch {}
  }
  $("join-note").textContent =
    "Quest not unlocked yet! The official registration link has not been added.";
});

// Tenures & Big Events controller
(function initTenures() {
  const filterBar = $("tenure-filters"),
    listEl = $("tenures-list");
  if (!filterBar || !listEl || !Array.isArray(data.tenures)) return;
  let activeYear = "all";

  function openTenurePreview(title, badge, photo, info, card) {
    lastCard = card;
    dlg.classList.add("team-wide");
    const content = $("profile-content");
    content.replaceChildren();
    content.style.setProperty("--accent", "#fbd000");
    const box = el("div", "media-modal-box");
    const img = el("img");
    img.src = photo;
    img.alt = title;
    box.append(img);
    const label = el("div", "profile-label mono", badge);
    const h2 = el("h2", "profile-title", title);
    h2.id = "profile-name";
    const bio = el("p", "profile-bio", info);
    content.append(box, label, h2, bio);
    dlg.showModal();
    dlg.querySelector(".close-dialog").focus();
  }

  function renderFilters(clicked) {
    const defs = [
      { val: "all", label: "All tenures" },
      ...data.tenures.map((t) => ({ val: t.id, label: t.year })),
    ];
    filterBar.replaceChildren(
      ...defs.map((d) => {
        const b = el("button", "", d.label);
        b.type = "button";
        b.setAttribute("aria-pressed", String(activeYear === d.val));
        b.addEventListener("click", () => {
          activeYear = d.val;
          renderFilters(b);
          renderTenures();
        });
        return b;
      }),
    );
    if (clicked) {
      triggerAnim(clicked, "tab-hit");
      spawnCoinPop(clicked, "★");
    }
  }

  function renderTenures() {
    const list =
      activeYear === "all"
        ? data.tenures
        : data.tenures.filter((t) => t.id === activeYear);
    listEl.replaceChildren(
      ...list.map((t, idx) => {
        const card = el("article", "tenure-card");
        card.style.setProperty("--stagger", `${idx * 60}ms`);

        const hero = el("div", "tenure-hero");
        const pBtn = el("button", "tenure-photo-btn");
        pBtn.type = "button";
        pBtn.setAttribute("aria-label", `View ${t.title} photo`);
        const pImg = el("img");
        pImg.src = t.photo;
        pImg.alt = t.title;
        pImg.loading = "lazy";
        pBtn.append(pImg);
        pBtn.addEventListener("click", () =>
          openTenurePreview(
            t.title,
            `${t.year} · ${t.badge}`,
            t.photo,
            t.info,
            pBtn,
          ),
        );

        const info = el("div", "tenure-info");
        info.append(
          el("span", "tenure-badge mono", `${t.year} · ${t.badge}`),
          el("h3", "", t.title),
          el("p", "", t.info),
        );
        hero.append(pBtn, info);

        const evLabel = el(
          "div",
          "tenure-events-label mono",
          `★ BIG EVENTS (${(t.bigEvents || []).length})`,
        );
        const evGrid = el("div", "tenure-events-grid");
        (t.bigEvents || []).forEach((ev) => {
          const ec = el("button", "tenure-event-card");
          ec.type = "button";
          ec.setAttribute("aria-label", `View ${ev.title}`);
          const ep = el("div", "tenure-event-photo");
          const eImg = el("img");
          eImg.src = ev.photo;
          eImg.alt = ev.title;
          eImg.loading = "lazy";
          ep.append(eImg);
          const eb = el("div", "tenure-event-body");
          eb.append(
            el("span", "tenure-event-date mono", `📅 ${ev.date} · ${t.year}`),
            el("h4", "", ev.title),
            el("p", "", ev.info),
          );
          ec.append(ep, eb);
          ec.addEventListener("click", () =>
            openTenurePreview(
              ev.title,
              `BIG EVENT · ${ev.date} · TENURE ${t.year}`,
              ev.photo,
              ev.info,
              ec,
            ),
          );
          evGrid.append(ec);
        });

        card.append(hero, evLabel, evGrid);
        return card;
      }),
    );
  }

  renderFilters();
  renderTenures();
})();

// Photo & Reel Vault controller
(function initMediaVault() {
  const filterBar = $("media-filters"),
    grid = $("media-grid");
  if (!grid) return;
  const STORAGE_KEY = "gdg_mario_gallery_v1";
  const DELETED_KEY = "gdg_mario_deleted_gallery_v1";
  const IDB_NAME = "gdg_mario_media_db",
    IDB_STORE = "videos";

  let saved = [],
    deletedIds = [];
  try {
    saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(saved)) saved = [];
  } catch {
    saved = [];
  }
  try {
    deletedIds = JSON.parse(localStorage.getItem(DELETED_KEY) || "[]");
    if (!Array.isArray(deletedIds)) deletedIds = [];
  } catch {
    deletedIds = [];
  }
  const delSet = new Set(deletedIds);
  let items = [
    ...saved,
    ...(data.gallery || []).filter((g) => !delSet.has(g.id)),
  ];
  let typeFilter = "all",
    catFilter = "all";

  function openMediaDb() {
    return new Promise((resolve, reject) => {
      if (!("indexedDB" in window)) return reject(new Error("No IndexedDB"));
      const req = indexedDB.open(IDB_NAME, 1);
      req.onupgradeneeded = () => {
        if (!req.result.objectStoreNames.contains(IDB_STORE))
          req.result.createObjectStore(IDB_STORE);
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error);
    });
  }
  async function getVideoBlob(id) {
    try {
      const db = await openMediaDb();
      return await new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readonly");
        const req = tx.objectStore(IDB_STORE).get(id);
        req.onsuccess = () => res(req.result || null);
        req.onerror = () => rej(req.error);
      });
    } catch {
      return null;
    }
  }
  async function deleteVideoBlob(id) {
    try {
      const db = await openMediaDb();
      await new Promise((res, rej) => {
        const tx = db.transaction(IDB_STORE, "readwrite");
        tx.objectStore(IDB_STORE).delete(id);
        tx.oncomplete = res;
        tx.onerror = () => rej(tx.error);
      });
    } catch {}
  }

  function persist() {
    const userItems = items
      .filter((it) => !it.sample)
      .map((it) => (it.hasVideoBlob ? { ...it, src: "" } : it));
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userItems));
    } catch {}
    try {
      localStorage.setItem(DELETED_KEY, JSON.stringify([...delSet]));
    } catch {}
  }

  function hasPlayableVideo(item) {
    return (
      item.type === "reel" &&
      (item.hasVideoBlob ||
        String(item.src).startsWith("blob:") ||
        /\.(mp4|webm|mov|m4v|ogv|ogg|mkv|avi)(\?|$)/i.test(
          String(item.src || ""),
        ))
    );
  }

  async function openMediaModal(item, card) {
    lastCard = card;
    if (item.hasVideoBlob && !item.src) {
      const blob = await getVideoBlob(item.id);
      if (blob) item.src = URL.createObjectURL(blob);
    }
    dlg.classList.add("team-wide");
    const content = $("profile-content");
    content.replaceChildren();
    content.style.setProperty(
      "--accent",
      item.type === "reel" ? "#ff4b47" : "#fbd000",
    );

    const box = el("div", "media-modal-box");
    if (hasPlayableVideo(item) && item.src) {
      const vid = el("video");
      vid.src = item.src;
      vid.controls = true;
      vid.autoplay = true;
      vid.playsInline = true;
      if (item.poster) vid.poster = item.poster;
      box.append(vid);
    } else {
      const img = el("img");
      img.src = item.poster || item.src || "assets/gallery/reel-highlight.svg";
      img.alt = item.title;
      box.append(img);
    }

    const label = el(
      "div",
      "profile-label mono",
      `${item.type.toUpperCase()} · ${item.category.toUpperCase()} · ${item.event.toUpperCase()}`,
    );
    const title = el("h2", "profile-title", item.title);
    title.id = "profile-name";
    const meta = el(
      "div",
      "mono",
      `LOCATION: ${item.location}  ·  DATE: ${item.date}`,
    );
    const info = el("p", "profile-bio", item.info);
    content.append(box, label, title, meta, info);
    dlg.showModal();
    dlg.querySelector(".close-dialog").focus();
  }

  function renderFilters(clicked) {
    const cats = [...new Set(items.map((it) => it.category).filter(Boolean))];
    const defs = [
      { kind: "type", val: "all", label: "All media" },
      { kind: "type", val: "photo", label: "Photos" },
      { kind: "type", val: "reel", label: "Reels" },
      ...cats.map((c) => ({ kind: "cat", val: c, label: c })),
    ];
    filterBar.replaceChildren(
      ...defs.map((d) => {
        const b = el("button", "", d.label);
        b.type = "button";
        const pressed =
          d.kind === "type"
            ? typeFilter === d.val && catFilter === "all"
            : catFilter === d.val;
        b.setAttribute("aria-pressed", String(pressed));
        b.addEventListener("click", () => {
          if (d.kind === "type") {
            typeFilter = d.val;
            catFilter = "all";
          } else {
            catFilter = catFilter === d.val ? "all" : d.val;
            typeFilter = "all";
          }
          renderFilters(b);
          renderGallery();
        });
        return b;
      }),
    );
    if (clicked) {
      triggerAnim(clicked, "tab-hit");
      spawnCoinPop(clicked, "★");
    }
  }

  function renderGallery() {
    const list = items.filter(
      (it) =>
        (typeFilter === "all" || it.type === typeFilter) &&
        (catFilter === "all" || it.category === catFilter),
    );
    if (!list.length) {
      grid.replaceChildren(
        el("div", "media-empty mono", "NO MATCHING PHOTOS OR REELS FOUND."),
      );
      return;
    }
    grid.replaceChildren(
      ...list.map((it, i) => {
        const card = el("article", "media-card");
        card.style.setProperty("--stagger", `${Math.min(i, 11) * 45}ms`);
        const thumb = el("button", "media-thumb");
        thumb.type = "button";
        thumb.setAttribute("aria-label", `Open ${it.type}: ${it.title}`);
        const thumbImg = it.poster || (!hasPlayableVideo(it) ? it.src : "");
        if (thumbImg) {
          const img = el("img");
          img.src = thumbImg;
          img.alt = it.title;
          img.loading = "lazy";
          thumb.append(img);
        } else if (it.src) {
          const vid = el("video");
          vid.src = it.src;
          vid.muted = true;
          vid.playsInline = true;
          vid.preload = "auto";
          vid.addEventListener(
            "loadeddata",
            () => {
              try {
                vid.currentTime = 0.1;
              } catch {}
            },
            { once: true },
          );
          thumb.append(vid);
        } else {
          const img = el("img");
          img.src = "assets/gallery/reel-highlight.svg";
          img.alt = it.title;
          thumb.append(img);
        }
        thumb.append(
          el(
            "span",
            `media-type-badge mono${it.type === "reel" ? " reel" : ""}`,
            it.type === "reel" ? "▶ REEL" : "★ PHOTO",
          ),
        );
        thumb.addEventListener("click", () => openMediaModal(it, thumb));

        const body = el("div", "media-body");
        const tags = el("div", "media-tags");
        tags.append(
          el("span", "media-pill mono", it.category),
          el("span", "media-pill ev mono", it.event),
        );
        const h3 = el("h3", "", it.title);
        const meta = el("div", "media-meta-line mono");
        meta.append(
          el("span", "", `📍 ${it.location}`),
          el("span", "", `📅 ${it.date}`),
        );
        const p = el("p", "", it.info);

        const actions = el("div", "media-actions-row");
        const viewBtn = el("button", "media-open-btn mono", "View");
        viewBtn.type = "button";
        viewBtn.addEventListener("click", () => openMediaModal(it, viewBtn));
        const del = el("button", "media-del mono", "🗑 Delete");
        del.type = "button";
        del.setAttribute("aria-label", `Delete ${it.title}`);
        del.addEventListener("click", () => {
          if (String(it.src).startsWith("blob:")) URL.revokeObjectURL(it.src);
          if (it.hasVideoBlob) deleteVideoBlob(it.id);
          if (it.sample) delSet.add(it.id);
          items = items.filter((x) => x.id !== it.id);
          persist();
          renderFilters();
          renderGallery();
          window.refreshHomeSlider?.();
        });
        actions.append(viewBtn, del);

        body.append(tags, h3, meta, p, actions);
        card.append(thumb, body);
        return card;
      }),
    );
  }

  // Rehydrate any saved video reels from IndexedDB on reload
  (async function restoreVideos() {
    let changed = false;
    for (const it of items) {
      if (it.hasVideoBlob && !it.src) {
        const blob = await getVideoBlob(it.id);
        if (blob) {
          it.src = URL.createObjectURL(blob);
          changed = true;
        }
      }
    }
    if (changed) {
      renderGallery();
      window.refreshHomeSlider?.();
    }
  })();

  renderFilters();
  renderGallery();

  // Homepage Recent Photos & Reels Slider (4.5s fade, dots + arrows + live reel playback)
  (function initHomeSlider() {
    const slider = $("home-slider"),
      track = $("slider-track"),
      prev = $("slider-prev"),
      next = $("slider-next"),
      dots = $("slider-dots");
    if (!slider || !track || !dots) return;
    let idx = 0,
      timer = null,
      slides = [];

    function syncVideos() {
      [...track.children].forEach((slide, i) => {
        const vid = slide.querySelector("video.slider-media");
        if (!vid) return;
        if (i === idx) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
          try {
            vid.currentTime = 0;
          } catch {}
        }
      });
    }

    function go(nextIdx) {
      if (!slides.length) return;
      idx = ((nextIdx % slides.length) + slides.length) % slides.length;
      [...track.children].forEach((s, i) =>
        s.classList.toggle("active", i === idx),
      );
      [...dots.children].forEach((d, i) =>
        d.setAttribute("aria-selected", String(i === idx)),
      );
      syncVideos();
    }
    function stop() {
      if (timer) {
        clearInterval(timer);
        timer = null;
      }
    }
    function start() {
      stop();
      if (reduce.matches || slides.length < 2) return;
      timer = setInterval(() => go(idx + 1), 4500);
    }

    function build() {
      slides = items.length ? items : data.gallery || [];
      if (idx >= slides.length) idx = 0;
      track.replaceChildren(
        ...slides.map((it, i) => {
          const isVideo = hasPlayableVideo(it) && Boolean(it.src);
          const slide = el(
            "div",
            `slider-slide clickable${i === idx ? " active" : ""}${it.type === "reel" && !isVideo ? " is-reel-anim" : ""}`,
          );
          const bgSrc = it.poster || (!isVideo ? it.src : "");
          if (bgSrc) {
            const bg = el("img", "slider-bg");
            bg.src = bgSrc;
            bg.alt = "";
            bg.setAttribute("aria-hidden", "true");
            slide.append(bg);
          }
          if (isVideo) {
            const vid = el("video", "slider-media");
            vid.src = it.src;
            if (it.poster) vid.poster = it.poster;
            vid.muted = true;
            vid.loop = true;
            vid.playsInline = true;
            vid.preload = "auto";
            slide.append(vid);
          } else {
            const img = el("img", "slider-media");
            img.src = it.poster || it.src;
            img.alt = it.title;
            slide.append(img);
          }
          const overlay = el("div", "slider-overlay");
          const cap = el("div", "slider-caption");
          const kicker = el("div", "slider-kicker");
          kicker.append(
            el(
              "span",
              `slider-badge mono${it.type === "reel" ? " reel" : ""}`,
              it.type === "reel" ? "▶ RECENT REEL" : "★ RECENT PHOTO",
            ),
            el("span", "slider-event mono", `${it.event} · ${it.category}`),
          );
          cap.append(
            kicker,
            el("h3", "", it.title),
            el("div", "slider-sub mono", `📍 ${it.location}  ·  📅 ${it.date}`),
          );

          if (it.type === "reel") {
            const playBtn = el(
              "button",
              "slider-play-btn mono",
              isVideo ? "▶ Watch Reel (Sound)" : "▶ View Reel",
            );
            playBtn.type = "button";
            playBtn.addEventListener("click", (e) => {
              e.stopPropagation();
              stop();
              openMediaModal(it, playBtn);
            });
            cap.append(playBtn);
          }

          slide.addEventListener("click", () => {
            stop();
            openMediaModal(it, slide);
          });

          slide.append(overlay, cap);
          return slide;
        }),
      );

      dots.replaceChildren(
        ...slides.map((it, i) => {
          const d = el("button", "slider-dot");
          d.type = "button";
          d.setAttribute("role", "tab");
          d.setAttribute("aria-label", `Slide ${i + 1}: ${it.title}`);
          d.setAttribute("aria-selected", String(i === idx));
          d.addEventListener("click", () => {
            go(i);
            start();
          });
          return d;
        }),
      );

      const many = slides.length > 1;
      if (prev) prev.hidden = !many;
      if (next) next.hidden = !many;
      dots.hidden = !many;
      syncVideos();
      start();
    }

    prev?.addEventListener("click", () => {
      go(idx - 1);
      start();
    });
    next?.addEventListener("click", () => {
      go(idx + 1);
      start();
    });
    slider.addEventListener("mouseenter", stop);
    slider.addEventListener("mouseleave", start);
    slider.addEventListener("focusin", stop);
    slider.addEventListener("focusout", start);
    slider.addEventListener("keydown", (e) => {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        go(idx - 1);
        start();
      }
      if (e.key === "ArrowRight") {
        e.preventDefault();
        go(idx + 1);
        start();
      }
    });

    window.refreshHomeSlider = build;
    window.pauseHomeSlider = () => {
      stop();
      track.querySelectorAll("video.slider-media").forEach((v) => v.pause());
    };
    window.resumeHomeSlider = () => {
      if (slider.closest("[hidden]")) return;
      syncVideos();
      start();
    };
    build();
  })();
})();

// Bonus Stage: Real 2D Super Mario Platformer (Up, Down, Front, Back)
(function initMarioGame() {
  const canvas = $("mario-game"),
    scoreEl = $("game-score"),
    coinsEl = $("game-coins"),
    livesEl = $("game-lives"),
    bestEl = $("game-best"),
    statusEl = $("game-status"),
    startBtn = $("game-start");
  const btnLeft = $("btn-left"),
    btnUp = $("btn-up"),
    btnDown = $("btn-down"),
    btnRight = $("btn-right");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  const W = canvas.width,
    H = canvas.height,
    GROUND_Y = 268,
    TILE = 34;
  let best = 0;
  try {
    best = Number(localStorage.getItem("gdg_mario_best") || 0);
  } catch {}
  const pad = (n, len) => String(Math.floor(n)).padStart(len, "0");
  bestEl.textContent = pad(best, 5);

  const keys = { left: false, right: false, up: false, down: false };
  let prevUp = false,
    prevDown = false;
  const state = {
    mode: "ready", // ready | playing | cleared | over
    area: "overworld", // overworld | bonus
    score: 0,
    coins: 0,
    lives: 3,
    camX: 0,
    time: 0,
    flagSlide: 0,
    warpCooldown: 0,
    lastSafeX: 80,
    solids: [],
    blocks: [],
    pipes: [],
    enemies: [],
    coinsList: [],
    items: [],
    popups: [],
    bonusSaved: null,
  };
  const player = {
    x: 64,
    y: GROUND_Y - 36,
    w: 26,
    h: 36,
    vx: 0,
    vy: 0,
    facing: 1,
    grounded: false,
    crouching: false,
    big: false,
    invuln: 0,
    star: 0,
    jumpBuf: 0,
    coyote: 0,
    walkTick: 0,
  };

  function setStatus(mode, text) {
    state.mode = mode;
    statusEl.textContent = text;
    statusEl.className =
      "game-status" +
      (mode === "playing"
        ? " playing"
        : mode === "cleared"
          ? " win"
          : mode === "over"
            ? " over"
            : "");
  }
  function updateHud() {
    scoreEl.textContent = pad(state.score, 5);
    coinsEl.textContent = pad(state.coins, 2);
    livesEl.textContent = "♥".repeat(Math.max(0, state.lives)) || "0";
    if (state.score > best) {
      best = Math.floor(state.score);
      bestEl.textContent = pad(best, 5);
      try {
        localStorage.setItem("gdg_mario_best", String(best));
      } catch {}
    }
  }
  function addPopup(x, y, txt, color = "#fbd000") {
    state.popups.push({ x, y, txt, color, life: 0.85 });
  }

  function buildOverworld() {
    state.area = "overworld";
    state.solids = [
      { x: 0, y: GROUND_Y, w: 1080, h: 52, kind: "ground" },
      { x: 1180, y: GROUND_Y, w: 880, h: 52, kind: "ground" },
      { x: 2160, y: GROUND_Y, w: 940, h: 52, kind: "ground" },
      // Stepping bridge over Pit 1
      { x: 1086, y: 212, w: 88, h: 18, kind: "stone" },
      // Mid-level platforms
      { x: 1460, y: 192, w: 136, h: 20, kind: "stone" },
      { x: 1840, y: 170, w: 102, h: 20, kind: "stone" },
      // Staircase before Flagpole
      { x: 2480, y: GROUND_Y - 34, w: 34, h: 34, kind: "stone" },
      { x: 2514, y: GROUND_Y - 68, w: 34, h: 68, kind: "stone" },
      { x: 2548, y: GROUND_Y - 102, w: 34, h: 102, kind: "stone" },
      { x: 2582, y: GROUND_Y - 136, w: 34, h: 136, kind: "stone" },
    ];
    state.blocks = [
      {
        x: 280,
        y: 174,
        w: TILE,
        h: TILE,
        kind: "brick",
        hit: false,
        bob: 0,
        dead: false,
      },
      {
        x: 314,
        y: 174,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "coin",
        hit: false,
        bob: 0,
      },
      {
        x: 348,
        y: 174,
        w: TILE,
        h: TILE,
        kind: "brick",
        hit: false,
        bob: 0,
        dead: false,
      },
      {
        x: 382,
        y: 174,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "mushroom",
        hit: false,
        bob: 0,
      },
      {
        x: 416,
        y: 174,
        w: TILE,
        h: TILE,
        kind: "brick",
        hit: false,
        bob: 0,
        dead: false,
      },
      {
        x: 348,
        y: 90,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "coin",
        hit: false,
        bob: 0,
      },
      {
        x: 910,
        y: 168,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "coin",
        hit: false,
        bob: 0,
      },
      {
        x: 944,
        y: 168,
        w: TILE,
        h: TILE,
        kind: "brick",
        hit: false,
        bob: 0,
        dead: false,
      },
      {
        x: 1320,
        y: 172,
        w: TILE,
        h: TILE,
        kind: "brick",
        hit: false,
        bob: 0,
        dead: false,
      },
      {
        x: 1354,
        y: 172,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "star",
        hit: false,
        bob: 0,
      },
      {
        x: 1510,
        y: 104,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "coin",
        hit: false,
        bob: 0,
      },
      {
        x: 1680,
        y: 172,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "mushroom",
        hit: false,
        bob: 0,
      },
      {
        x: 2280,
        y: 172,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "coin",
        hit: false,
        bob: 0,
      },
      {
        x: 2314,
        y: 172,
        w: TILE,
        h: TILE,
        kind: "brick",
        hit: false,
        bob: 0,
        dead: false,
      },
    ];
    state.pipes = [
      { x: 540, y: GROUND_Y - 48, w: 48, h: 48, warp: false },
      { x: 740, y: GROUND_Y - 68, w: 52, h: 68, warp: true, label: "↓ BONUS" },
      { x: 2000, y: GROUND_Y - 54, w: 48, h: 54, warp: false },
      { x: 2200, y: GROUND_Y - 54, w: 48, h: 54, warp: false },
    ];
    state.enemies = [
      {
        type: "goomba",
        x: 470,
        y: GROUND_Y - 28,
        w: 28,
        h: 28,
        vx: -52,
        dead: false,
        squash: 0,
      },
      {
        type: "koopa",
        x: 650,
        y: GROUND_Y - 32,
        w: 30,
        h: 32,
        vx: -64,
        dead: false,
        shell: false,
      },
      {
        type: "goomba",
        x: 950,
        y: GROUND_Y - 28,
        w: 28,
        h: 28,
        vx: -56,
        dead: false,
        squash: 0,
      },
      {
        type: "goomba",
        x: 1500,
        y: 192 - 28,
        w: 28,
        h: 28,
        vx: 48,
        dead: false,
        squash: 0,
      },
      {
        type: "koopa",
        x: 1760,
        y: GROUND_Y - 32,
        w: 30,
        h: 32,
        vx: -68,
        dead: false,
        shell: false,
      },
      {
        type: "goomba",
        x: 2320,
        y: GROUND_Y - 28,
        w: 28,
        h: 28,
        vx: -62,
        dead: false,
        squash: 0,
      },
    ];
    state.coinsList = [
      { x: 180, y: 225 },
      { x: 212, y: 225 },
      { x: 348, y: 52 },
      { x: 610, y: 176 },
      { x: 642, y: 156 },
      { x: 674, y: 176 },
      { x: 1106, y: 170 },
      { x: 1136, y: 154 },
      { x: 1166, y: 170 },
      { x: 1500, y: 150 },
      { x: 1532, y: 150 },
      { x: 1564, y: 150 },
      { x: 1872, y: 126 },
      { x: 1904, y: 126 },
      { x: 2106, y: 168 },
      { x: 2136, y: 146 },
      { x: 2565, y: 130 },
      { x: 2599, y: 96 },
    ].map((c) => ({ ...c, r: 10, got: false }));
    state.items = [];
  }

  function enterBonusRoom() {
    state.bonusSaved = {
      solids: state.solids,
      blocks: state.blocks,
      pipes: state.pipes,
      enemies: state.enemies,
      coinsList: state.coinsList,
      items: state.items,
    };
    state.area = "bonus";
    state.camX = 0;
    state.solids = [
      { x: 0, y: GROUND_Y, w: 840, h: 52, kind: "ground" },
      { x: 0, y: 0, w: 840, h: 26, kind: "stone" },
      { x: 170, y: 186, w: 220, h: 22, kind: "stone" },
      { x: 430, y: 146, w: 180, h: 22, kind: "stone" },
    ];
    state.blocks = [
      {
        x: 260,
        y: 92,
        w: TILE,
        h: TILE,
        kind: "q",
        reward: "star",
        hit: false,
        bob: 0,
      },
    ];
    state.pipes = [
      {
        x: 720,
        y: GROUND_Y - 64,
        w: 56,
        h: 64,
        warp: true,
        exit: true,
        label: "↓ EXIT",
      },
    ];
    state.enemies = [];
    state.coinsList = [];
    for (let i = 0; i < 6; i++)
      state.coinsList.push({ x: 190 + i * 36, y: 150, r: 10, got: false });
    for (let i = 0; i < 5; i++)
      state.coinsList.push({ x: 445 + i * 34, y: 110, r: 10, got: false });
    for (let i = 0; i < 4; i++)
      state.coinsList.push({ x: 230 + i * 42, y: 230, r: 10, got: false });
    state.items = [];
    player.x = 70;
    player.y = 60;
    player.vx = 0;
    player.vy = 0;
    addPopup(120, 90, "BONUS ROOM!", "#5c94fc");
  }

  function exitBonusRoom() {
    if (!state.bonusSaved) return;
    const s = state.bonusSaved;
    state.area = "overworld";
    state.solids = s.solids;
    state.blocks = s.blocks;
    state.pipes = s.pipes;
    state.enemies = s.enemies;
    state.coinsList = s.coinsList;
    state.items = s.items;
    state.bonusSaved = null;
    player.x = 1220;
    player.y = GROUND_Y - player.h - 6;
    player.vx = 0;
    player.vy = -240;
    state.camX = Math.max(0, player.x - W * 0.35);
    addPopup(player.x + 14, player.y - 10, "WARP OUT!", "#43b047");
  }

  function resetGame() {
    state.score = 0;
    state.coins = 0;
    state.lives = 3;
    state.camX = 0;
    state.flagSlide = 0;
    state.warpCooldown = 0;
    state.lastSafeX = 64;
    state.popups = [];
    state.bonusSaved = null;
    player.x = 64;
    player.y = GROUND_Y - 36;
    player.w = 26;
    player.h = 36;
    player.vx = 0;
    player.vy = 0;
    player.facing = 1;
    player.grounded = false;
    player.crouching = false;
    player.big = false;
    player.invuln = 0;
    player.star = 0;
    player.jumpBuf = 0;
    player.coyote = 0;
    buildOverworld();
    setStatus("playing", "PLAYING");
    startBtn.innerHTML =
      '<span class="question-mini">?</span> Restart <span>↻</span>';
    updateHud();
  }

  buildOverworld();

  function allObstacles() {
    const list = [...state.solids, ...state.pipes];
    state.blocks.forEach((b) => {
      if (!b.dead) list.push(b);
    });
    return list;
  }
  function hits(ax, ay, aw, ah, bx, by, bw, bh) {
    return ax < bx + bw && ax + aw > bx && ay < by + bh && ay + ah > by;
  }

  function hurtPlayer() {
    if (player.invuln > 0 || player.star > 0) return;
    if (player.big) {
      player.big = false;
      player.h = 36;
      player.y += 12;
      player.invuln = 1.6;
      addPopup(player.x + 12, player.y - 8, "SHRUNK!", "#ff8c24");
      return;
    }
    state.lives -= 1;
    if (state.lives <= 0) {
      state.lives = 0;
      setStatus("over", "GAME OVER");
      updateHud();
      return;
    }
    player.invuln = 1.8;
    player.vx = 0;
    player.vy = -340;
    if (state.area === "bonus") {
      exitBonusRoom();
    } else {
      player.x = Math.max(40, state.lastSafeX);
      player.y = GROUND_Y - player.h - 40;
    }
    addPopup(player.x + 12, player.y - 10, "-1 LIFE", "#ff4b47");
    updateHud();
  }

  function update(dt) {
    state.time += dt;
    if (state.mode === "cleared") {
      if (player.y + player.h < GROUND_Y) {
        player.y = Math.min(GROUND_Y - player.h, player.y + 210 * dt);
      }
      state.popups.forEach((p) => {
        p.y -= 32 * dt;
        p.life -= dt;
      });
      state.popups = state.popups.filter((p) => p.life > 0);
      return;
    }
    if (state.mode !== "playing") return;

    if (player.invuln > 0) player.invuln = Math.max(0, player.invuln - dt);
    if (player.star > 0) player.star = Math.max(0, player.star - dt);
    if (state.warpCooldown > 0)
      state.warpCooldown = Math.max(0, state.warpCooldown - dt);

    // Crouch (Down key) & Resize hitbox cleanly
    const wantCrouch = keys.down && player.grounded;
    if (wantCrouch !== player.crouching) {
      const oldH = player.h;
      player.crouching = wantCrouch;
      const fullH = player.big ? 48 : 36;
      const crouchH = player.big ? 30 : 24;
      player.h = wantCrouch ? crouchH : fullH;
      player.y += oldH - player.h;
    }

    // Horizontal Front/Back movement
    const maxSpeed = player.star > 0 ? 320 : player.crouching ? 115 : 245;
    const accel = player.grounded ? 1450 : 980;
    if (keys.left && !keys.right) {
      player.vx = Math.max(-maxSpeed, player.vx - accel * dt);
      player.facing = -1;
    } else if (keys.right && !keys.left) {
      player.vx = Math.min(maxSpeed, player.vx + accel * dt);
      player.facing = 1;
    } else {
      const drag = player.grounded ? 1650 : 420;
      if (Math.abs(player.vx) <= drag * dt) player.vx = 0;
      else player.vx -= Math.sign(player.vx) * drag * dt;
    }
    if (Math.abs(player.vx) > 10 && player.grounded) player.walkTick += dt * 14;

    // Jump (Up key) with coyote time & jump buffer
    if (keys.up && !prevUp) player.jumpBuf = 0.14;
    if (!keys.up && prevUp && player.vy < -220) player.vy *= 0.56;
    prevUp = keys.up;

    if (player.jumpBuf > 0) player.jumpBuf -= dt;
    if (player.grounded) player.coyote = 0.1;
    else if (player.coyote > 0) player.coyote -= dt;

    if (player.jumpBuf > 0 && player.coyote > 0) {
      player.vy = player.big ? -580 : -555;
      player.grounded = false;
      player.coyote = 0;
      player.jumpBuf = 0;
    }

    // Move X & resolve solid collisions
    const worldLimit = state.area === "bonus" ? W : 3100;
    player.x += player.vx * dt;
    if (player.x < 0) {
      player.x = 0;
      player.vx = 0;
    }
    if (player.x + player.w > worldLimit) {
      player.x = worldLimit - player.w;
      player.vx = 0;
    }

    const obs = allObstacles();
    for (const o of obs) {
      if (hits(player.x, player.y, player.w, player.h, o.x, o.y, o.w, o.h)) {
        if (player.vx > 0) {
          player.x = o.x - player.w;
          player.vx = 0;
        } else if (player.vx < 0) {
          player.x = o.x + o.w;
          player.vx = 0;
        }
      }
    }

    // Move Y & resolve vertical collisions + block bonks
    player.vy += 1520 * dt;
    player.y += player.vy * dt;
    player.grounded = false;
    for (const o of obs) {
      if (hits(player.x, player.y, player.w, player.h, o.x, o.y, o.w, o.h)) {
        if (player.vy > 0) {
          player.y = o.y - player.h;
          player.vy = 0;
          player.grounded = true;
          if (o.kind === "ground")
            state.lastSafeX = Math.max(40, player.x - 24);
          // Pipe warp check on Down key press
          if (o.warp && keys.down && !prevDown && state.warpCooldown <= 0) {
            state.warpCooldown = 0.5;
            if (o.exit) exitBonusRoom();
            else enterBonusRoom();
            prevDown = keys.down;
            return;
          }
        } else if (player.vy < 0) {
          player.y = o.y + o.h;
          player.vy = 40;
          if (o.kind === "q" && !o.hit) {
            o.hit = true;
            o.bob = 1;
            if (o.reward === "mushroom") {
              state.items.push({
                type: "mushroom",
                x: o.x + 4,
                y: o.y - 26,
                w: 26,
                h: 26,
                vx: 86,
                vy: -120,
              });
            } else if (o.reward === "star") {
              state.items.push({
                type: "star",
                x: o.x + 4,
                y: o.y - 28,
                w: 26,
                h: 26,
                vx: 110,
                vy: -220,
              });
            } else {
              state.coins += 1;
              state.score += 100;
              addPopup(o.x + 16, o.y - 10, "+100", "#fbd000");
            }
          } else if (o.kind === "brick") {
            o.bob = 1;
            if (player.big) {
              o.dead = true;
              state.score += 50;
              addPopup(o.x + 16, o.y - 8, "+50", "#ff8c24");
            }
          }
        }
      }
    }
    prevDown = keys.down;

    state.blocks.forEach((b) => {
      if (b.bob > 0) b.bob = Math.max(0, b.bob - dt * 6);
    });

    // Pit fall
    if (player.y > H + 40) {
      hurtPlayer();
      return;
    }

    // Collect coins
    for (const c of state.coinsList) {
      if (
        !c.got &&
        hits(
          player.x,
          player.y,
          player.w,
          player.h,
          c.x - c.r,
          c.y - c.r,
          c.r * 2,
          c.r * 2,
        )
      ) {
        c.got = true;
        state.coins += 1;
        state.score += 50;
        addPopup(c.x, c.y - 10, "+50", "#fbd000");
      }
    }

    // Power-up items
    for (let i = state.items.length - 1; i >= 0; i--) {
      const it = state.items[i];
      it.x += it.vx * dt;
      for (const o of obs) {
        if (hits(it.x, it.y, it.w, it.h, o.x, o.y, o.w, o.h)) {
          if (it.vx > 0) it.x = o.x - it.w;
          else it.x = o.x + o.w;
          it.vx *= -1;
        }
      }
      it.vy += 1200 * dt;
      it.y += it.vy * dt;
      for (const o of obs) {
        if (hits(it.x, it.y, it.w, it.h, o.x, o.y, o.w, o.h) && it.vy > 0) {
          it.y = o.y - it.h;
          it.vy = it.type === "star" ? -360 : 0;
        }
      }
      if (
        hits(player.x, player.y, player.w, player.h, it.x, it.y, it.w, it.h)
      ) {
        if (it.type === "mushroom") {
          if (!player.big) {
            player.big = true;
            player.y -= 12;
            player.h = 48;
          }
          state.score += 200;
          addPopup(player.x + 12, player.y - 10, "POWER UP!", "#ff4b47");
        } else {
          player.star = 6;
          state.score += 250;
          addPopup(player.x + 12, player.y - 10, "STAR POWER!", "#fbd000");
        }
        state.items.splice(i, 1);
      }
    }

    // Enemies
    for (const e of state.enemies) {
      if (e.dead) {
        if (e.squash > 0) e.squash -= dt;
        continue;
      }
      e.x += e.vx * dt;
      if (e.x < 0) {
        e.x = 0;
        e.vx *= -1;
      }
      for (const o of obs) {
        if (hits(e.x, e.y, e.w, e.h, o.x, o.y, o.w, o.h)) {
          if (e.vx > 0) e.x = o.x - e.w;
          else e.x = o.x + o.w;
          e.vx *= -1;
        }
      }
      // Keep patrolling on platforms/ground edge
      const probeX = e.vx > 0 ? e.x + e.w + 2 : e.x - 2;
      const supported = obs.some(
        (o) =>
          probeX >= o.x &&
          probeX <= o.x + o.w &&
          Math.abs(o.y - (e.y + e.h)) < 6,
      );
      if (!supported) e.vx *= -1;

      if (
        hits(
          player.x + 2,
          player.y + 2,
          player.w - 4,
          player.h - 2,
          e.x,
          e.y,
          e.w,
          e.h,
        )
      ) {
        if (player.star > 0) {
          e.dead = true;
          e.squash = 0.4;
          state.score += 150;
          addPopup(e.x + 12, e.y - 8, "+150★", "#fbd000");
        } else if (player.vy > 40 && player.y + player.h - e.y < 18) {
          player.vy = -380;
          if (e.type === "koopa" && !e.shell) {
            e.shell = true;
            e.vx = 0;
            e.h = 22;
            e.y += 10;
            state.score += 100;
            addPopup(e.x + 12, e.y - 8, "+100", "#43b047");
          } else if (e.type === "koopa" && e.shell && e.vx === 0) {
            e.vx = player.x < e.x ? 250 : -250;
            state.score += 100;
            addPopup(e.x + 12, e.y - 8, "KICK!", "#43b047");
          } else {
            e.dead = true;
            e.squash = 0.5;
            state.score += 100;
            addPopup(e.x + 12, e.y - 8, "+100", "#fbd000");
          }
        } else if (!(e.type === "koopa" && e.shell && e.vx === 0)) {
          hurtPlayer();
        } else {
          // Kick stationary shell from the side
          e.vx = player.x < e.x ? 250 : -250;
          addPopup(e.x + 12, e.y - 8, "KICK!", "#43b047");
        }
      }
    }

    // Flagpole win condition in Overworld
    if (
      state.area === "overworld" &&
      player.x + player.w >= 2836 &&
      player.x <= 2856
    ) {
      const heightBonus = Math.max(100, Math.round((GROUND_Y - player.y) * 3));
      state.score += heightBonus;
      addPopup(2842, player.y, `+${heightBonus} GOAL!`, "#fbd000");
      setStatus("cleared", "COURSE CLEAR!");
      startBtn.innerHTML =
        '<span class="question-mini">?</span> Play again <span>↻</span>';
    }

    // Smooth horizontal camera follow (Front & Back!)
    if (state.area === "bonus") {
      state.camX = 0;
    } else {
      const targetCam = Math.max(0, Math.min(3100 - W, player.x - W * 0.36));
      state.camX += (targetCam - state.camX) * Math.min(1, dt * 10);
    }

    state.popups.forEach((p) => {
      p.y -= 34 * dt;
      p.life -= dt;
    });
    state.popups = state.popups.filter((p) => p.life > 0);
    updateHud();
  }

  function draw() {
    const isBonus = state.area === "bonus";
    const sky = ctx.createLinearGradient(0, 0, 0, H);
    sky.addColorStop(0, isBonus ? "#060b1c" : "#0e1f52");
    sky.addColorStop(1, isBonus ? "#122048" : "#2558bd");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, W, H);

    // Parallax clouds & hills in overworld
    if (!isBonus) {
      ctx.fillStyle = "#163a70";
      for (let x = -((state.camX * 0.3) % 280); x < W + 220; x += 280) {
        ctx.beginPath();
        ctx.arc(x + 70, GROUND_Y, 95, Math.PI, 0);
        ctx.fill();
      }
      ctx.fillStyle = "rgba(255,249,239,0.22)";
      for (let x = -((state.camX * 0.45) % 320); x < W + 220; x += 320) {
        ctx.beginPath();
        ctx.arc(x + 60, 64, 18, 0, Math.PI * 2);
        ctx.arc(x + 80, 58, 23, 0, Math.PI * 2);
        ctx.arc(x + 102, 64, 17, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    ctx.save();
    ctx.translate(-Math.round(state.camX), 0);

    // Solids (ground & stone platforms)
    state.solids.forEach((s) => {
      if (s.kind === "ground") {
        ctx.fillStyle = isBonus ? "#27559e" : "#43b047";
        ctx.fillRect(s.x, s.y, s.w, 10);
        ctx.fillStyle = isBonus ? "#1a3366" : "#c84c0c";
        ctx.fillRect(s.x, s.y + 10, s.w, s.h - 10);
        ctx.strokeStyle = isBonus ? "#0e1d40" : "#7a2804";
        ctx.lineWidth = 2;
        for (let bx = s.x; bx < s.x + s.w; bx += 32) {
          ctx.strokeRect(bx, s.y + 10, 32, 21);
          if (bx + 16 < s.x + s.w)
            ctx.strokeRect(
              bx + 16,
              s.y + 31,
              Math.min(32, s.x + s.w - (bx + 16)),
              21,
            );
        }
      } else {
        ctx.fillStyle = isBonus ? "#243d7a" : "#7488ba";
        ctx.fillRect(s.x, s.y, s.w, s.h);
        ctx.strokeStyle = "#1b2952";
        ctx.lineWidth = 2;
        ctx.strokeRect(s.x, s.y, s.w, s.h);
      }
    });

    // Flagpole & Castle in overworld
    if (!isBonus) {
      // Flagpole
      ctx.fillStyle = "#dfe8ff";
      ctx.fillRect(2842, GROUND_Y - 190, 6, 190);
      ctx.fillStyle = "#fbd000";
      ctx.beginPath();
      ctx.arc(2845, GROUND_Y - 194, 8, 0, Math.PI * 2);
      ctx.fill();
      const flagY = state.mode === "cleared" ? GROUND_Y - 44 : GROUND_Y - 182;
      ctx.fillStyle = "#e52521";
      ctx.beginPath();
      ctx.moveTo(2848, flagY);
      ctx.lineTo(2892, flagY + 14);
      ctx.lineTo(2848, flagY + 28);
      ctx.closePath();
      ctx.fill();
      // Castle
      ctx.fillStyle = "#a84214";
      ctx.fillRect(2950, GROUND_Y - 108, 110, 108);
      ctx.fillStyle = "#782a08";
      ctx.fillRect(2988, GROUND_Y - 48, 34, 48);
      for (let cx = 2950; cx < 3060; cx += 22)
        ctx.fillRect(cx, GROUND_Y - 122, 14, 14);
      ctx.fillStyle = "#fbd000";
      ctx.font = "bold 10px Consolas, monospace";
      ctx.textAlign = "center";
      ctx.fillText("GDG", 3005, GROUND_Y - 76);
    }

    // Blocks (? and Brick)
    state.blocks.forEach((b) => {
      if (b.dead) return;
      const by = b.y - Math.sin(b.bob * Math.PI) * 8;
      if (b.kind === "q") {
        ctx.fillStyle = b.hit ? "#875b34" : "#fbd000";
        ctx.fillRect(b.x, by, b.w, b.h);
        ctx.strokeStyle = "#5c3108";
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, by, b.w, b.h);
        if (!b.hit) {
          ctx.fillStyle = "#5c3108";
          ctx.font = "bold 20px Consolas, monospace";
          ctx.textAlign = "center";
          ctx.fillText("?", b.x + b.w / 2, by + 24);
        }
      } else {
        ctx.fillStyle = "#c84c0c";
        ctx.fillRect(b.x, by, b.w, b.h);
        ctx.strokeStyle = "#6e2304";
        ctx.lineWidth = 2;
        ctx.strokeRect(b.x, by, b.w, b.h);
        ctx.beginPath();
        ctx.moveTo(b.x, by + b.h / 2);
        ctx.lineTo(b.x + b.w, by + b.h / 2);
        ctx.stroke();
      }
    });

    // Pipes
    state.pipes.forEach((p) => {
      ctx.fillStyle = "#43b047";
      ctx.fillRect(p.x + 4, p.y + 14, p.w - 8, p.h - 14);
      ctx.fillRect(p.x, p.y, p.w, 16);
      ctx.fillStyle = "#8ef582";
      ctx.fillRect(p.x + 8, p.y + 16, 6, p.h - 18);
      ctx.strokeStyle = "#0d5428";
      ctx.lineWidth = 2;
      ctx.strokeRect(p.x, p.y, p.w, 16);
      ctx.strokeRect(p.x + 4, p.y + 16, p.w - 8, p.h - 16);
      if (p.label) {
        ctx.fillStyle = "#fbd000";
        ctx.font = "bold 10px Consolas, monospace";
        ctx.textAlign = "center";
        ctx.fillText(p.label, p.x + p.w / 2, p.y - 8);
      }
    });

    // Coins
    state.coinsList.forEach((c) => {
      if (c.got) return;
      const rx = Math.max(
        3,
        Math.abs(Math.cos(state.time * 5 + c.x * 0.03)) * c.r,
      );
      ctx.fillStyle = "#fbd000";
      ctx.beginPath();
      ctx.ellipse(c.x, c.y, rx, c.r, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = "#a86600";
      ctx.lineWidth = 2;
      ctx.stroke();
    });

    // Items (Mushroom / Star)
    state.items.forEach((it) => {
      if (it.type === "mushroom") {
        ctx.fillStyle = "#ffe3b7";
        ctx.fillRect(it.x + 6, it.y + 14, 14, 12);
        ctx.fillStyle = "#e52521";
        ctx.beginPath();
        ctx.arc(it.x + 13, it.y + 14, 13, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#fff9ef";
        ctx.beginPath();
        ctx.arc(it.x + 13, it.y + 8, 4, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = "#fbd000";
        ctx.beginPath();
        ctx.arc(it.x + 13, it.y + 13, 12, 0, Math.PI * 2);
        ctx.fill();
      }
    });

    // Enemies
    state.enemies.forEach((e) => {
      if (e.dead) {
        if (e.squash > 0) {
          ctx.fillStyle = "#8c4a1c";
          ctx.fillRect(e.x, e.y + e.h - 8, e.w, 8);
        }
        return;
      }
      if (e.type === "goomba") {
        ctx.fillStyle = "#9c4e1a";
        ctx.beginPath();
        ctx.arc(e.x + e.w / 2, e.y + 13, 13, Math.PI, 0);
        ctx.fill();
        ctx.fillRect(e.x + 2, e.y + 12, e.w - 4, 10);
        ctx.fillStyle = "#ffd7ad";
        ctx.fillRect(e.x + 6, e.y + 18, e.w - 12, 6);
        ctx.fillStyle = "#1f1209";
        ctx.fillRect(e.x + 4, e.y + 23, 8, 5);
        ctx.fillRect(e.x + e.w - 12, e.y + 23, 8, 5);
      } else {
        ctx.fillStyle = "#43b047";
        ctx.beginPath();
        ctx.arc(e.x + e.w / 2, e.y + e.h - 4, e.w / 2, Math.PI, 0);
        ctx.fill();
        ctx.fillStyle = "#fff2cd";
        ctx.fillRect(e.x + 2, e.y + e.h - 8, e.w - 4, 8);
        ctx.strokeStyle = "#12592c";
        ctx.lineWidth = 2;
        ctx.strokeRect(e.x + 2, e.y + e.h - 8, e.w - 4, 8);
      }
    });

    // Mario Player
    if (!(player.invuln > 0 && Math.floor(state.time * 16) % 2)) {
      ctx.save();
      if (player.star > 0) {
        ctx.shadowColor = "#fbd000";
        ctx.shadowBlur = 16;
      }
      const px = player.x,
        py = player.y,
        pw = player.w,
        ph = player.h;
      const capColor =
        player.star > 0 && Math.floor(state.time * 14) % 2
          ? "#fbd000"
          : "#e52521";
      // Cap
      ctx.fillStyle = capColor;
      ctx.fillRect(px + 2, py, pw - 4, Math.round(ph * 0.24));
      if (player.facing > 0) ctx.fillRect(px + 6, py + 3, pw - 2, 4);
      else ctx.fillRect(px - 4, py + 3, pw - 2, 4);
      // Head
      ctx.fillStyle = "#ffd7ad";
      ctx.fillRect(
        px + 4,
        py + Math.round(ph * 0.24),
        pw - 8,
        Math.round(ph * 0.28),
      );
      ctx.fillStyle = "#241811";
      ctx.fillRect(
        player.facing > 0 ? px + pw - 10 : px + 7,
        py + Math.round(ph * 0.29),
        3,
        4,
      );
      // Overalls
      ctx.fillStyle = "#2b68ff";
      ctx.fillRect(
        px + 3,
        py + Math.round(ph * 0.52),
        pw - 6,
        Math.round(ph * 0.3),
      );
      ctx.fillStyle = "#fbd000";
      ctx.fillRect(px + 7, py + Math.round(ph * 0.56), 3, 3);
      ctx.fillRect(px + pw - 10, py + Math.round(ph * 0.56), 3, 3);
      // Shoes
      const stride =
        player.grounded && Math.abs(player.vx) > 15
          ? Math.sin(player.walkTick) * 4
          : 0;
      ctx.fillStyle = "#6e3511";
      ctx.fillRect(px + 2 + stride, py + ph - 7, 10, 7);
      ctx.fillRect(px + pw - 12 - stride, py + ph - 7, 10, 7);
      ctx.restore();
    }

    // Popups
    ctx.font = "bold 13px Consolas, monospace";
    ctx.textAlign = "center";
    state.popups.forEach((p) => {
      ctx.globalAlpha = Math.max(0, p.life / 0.85);
      ctx.fillStyle = p.color;
      ctx.fillText(p.txt, p.x, p.y);
    });
    ctx.globalAlpha = 1;
    ctx.restore();

    // Ready / Clear / Game Over overlay
    if (state.mode !== "playing") {
      ctx.fillStyle = "rgba(11,20,43,0.72)";
      ctx.fillRect(0, 0, W, H);
      ctx.textAlign = "center";
      ctx.fillStyle = state.mode === "cleared" ? "#43b047" : "#fbd000";
      ctx.font = "bold 32px Arial, sans-serif";
      const title =
        state.mode === "cleared"
          ? "COURSE CLEAR!"
          : state.mode === "over"
            ? "GAME OVER"
            : "SUPER MARIO WORLD";
      ctx.fillText(title, W / 2, H / 2 - 18);
      ctx.fillStyle = "#fff9ef";
      ctx.font = "bold 13px Consolas, monospace";
      const sub =
        state.mode === "ready"
          ? "USE ◀ BACK · ▶ FRONT · ▲ UP · ▼ DOWN (CROUCH / WARP PIPE)"
          : "SCORE " +
            pad(state.score, 5) +
            "  ·  COINS " +
            pad(state.coins, 2) +
            "  ·  PRESS START OR SPACE TO PLAY AGAIN";
      ctx.fillText(sub, W / 2, H / 2 + 18);
    }
  }

  let last = performance.now();
  function loop(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    update(dt);
    draw();
    requestAnimationFrame(loop);
  }
  requestAnimationFrame(loop);

  function startOrFocus() {
    if (state.mode !== "playing") resetGame();
    canvas.focus({ preventScroll: true });
  }
  startBtn.addEventListener("click", () => {
    resetGame();
    canvas.focus({ preventScroll: true });
  });
  canvas.addEventListener("pointerdown", startOrFocus);

  function bindHold(btn, keyName) {
    if (!btn) return;
    const on = (e) => {
      e.preventDefault();
      if (state.mode === "ready") resetGame();
      keys[keyName] = true;
      btn.classList.add("pressed");
    };
    const off = () => {
      keys[keyName] = false;
      btn.classList.remove("pressed");
    };
    btn.addEventListener("pointerdown", on);
    btn.addEventListener("pointerup", off);
    btn.addEventListener("pointerleave", off);
    btn.addEventListener("pointercancel", off);
  }
  bindHold(btnLeft, "left");
  bindHold(btnRight, "right");
  bindHold(btnUp, "up");
  bindHold(btnDown, "down");

  const keyMap = {
    ArrowLeft: "left",
    KeyA: "left",
    ArrowRight: "right",
    KeyD: "right",
    ArrowUp: "up",
    KeyW: "up",
    Space: "up",
    ArrowDown: "down",
    KeyS: "down",
  };
  document.addEventListener("keydown", (e) => {
    const mapped = keyMap[e.code];
    if (!mapped) return;
    const tag = document.activeElement?.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA" || dlg?.open) return;
    const inGameArea =
      document.activeElement === canvas ||
      document.activeElement?.closest?.(".game-shell");
    if (state.mode === "playing" || inGameArea) {
      e.preventDefault();
      if (
        state.mode !== "playing" &&
        (e.code === "Space" || e.code === "ArrowUp")
      )
        resetGame();
      keys[mapped] = true;
    }
  });
  document.addEventListener("keyup", (e) => {
    const mapped = keyMap[e.code];
    if (mapped) keys[mapped] = false;
  });
})();
