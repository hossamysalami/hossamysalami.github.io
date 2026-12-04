/* Renders every page from data.js: the Team, Personal and CAD pages, the
   project pages (project.html?id=...), and the pop-up window. */

const esc = (s) =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));

/* ---------- Pop-up window ---------- */

const modal = document.createElement("dialog");
modal.className = "modal";
modal.innerHTML = '<button class="modal-close" aria-label="Close">&times;</button><div class="modal-content"></div><div class="modal-bar" hidden></div>';
document.body.appendChild(modal);
const modalContent = modal.querySelector(".modal-content");
const modalBar = modal.querySelector(".modal-bar");
let closeTimer = 0;

// action is the pop-up's main button. It always sits in the bar along the bottom,
// so it is in the same place in every pop-up however long the text is.
function openModal(html, wide, action) {
  clearTimeout(closeTimer); // a pop-up that was still closing must not close this one
  if (modal.open) modal.close();
  modalContent.innerHTML = html;
  modalBar.innerHTML = action || "";
  modalBar.hidden = !action;
  modal.classList.toggle("wide", Boolean(wide));
  const title = modalContent.querySelector("h2");
  if (title) modal.setAttribute("aria-label", title.textContent);
  showLoading(modalContent);
  modal.showModal();
  modal.scrollTop = 0;
  void modal.offsetWidth; // apply the starting state now, so the fade-in runs without waiting for a frame
  modal.classList.add("open");
}

// Say that a picture is on its way until it arrives.
function showLoading(root) {
  root.querySelectorAll(".frame img").forEach((img) => {
    if (img.complete && img.naturalWidth) return;
    const frame = img.closest(".frame");
    frame.classList.add("loading");
    img.addEventListener("load", () => frame.classList.remove("loading"), { once: true });
  });
}

function closeModal() {
  if (!modal.open) return;
  modal.querySelectorAll("video").forEach((v) => v.pause());
  modal.classList.remove("open");
  clearTimeout(closeTimer);
  closeTimer = setTimeout(() => modal.open && modal.close(), 260);
}

// True when the visitor came back (or reloaded). The browser then restores where they
// were, so the page must not jump to its #section or reopen a pop-up over the top.
const navEntry = performance.getEntriesByType("navigation")[0];
const isReturning = Boolean(navEntry && /^(back_forward|reload)$/.test(navEntry.type));

modal.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("cancel", (e) => { e.preventDefault(); closeModal(); });
modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });

/* ---------- Phone menu: tapping Projects opens its submenu instead of leaving the page ---------- */

document.querySelectorAll(".has-sub").forEach((item) => {
  const link = item.querySelector(":scope > a");
  const sub = item.querySelector(".submenu");
  if (!link || !sub) return;
  const all = document.createElement("li");
  all.className = "phone-only";
  all.innerHTML = `<a href="${link.getAttribute("href")}">All projects</a>`;
  sub.prepend(all);
  const phone = window.matchMedia("(max-width: 720px)");
  const setOpen = (open) => {
    item.classList.toggle("open", open);
    if (phone.matches) link.setAttribute("aria-expanded", String(open));
    else link.removeAttribute("aria-expanded");
  };
  setOpen(false);
  phone.addEventListener("change", () => setOpen(false));
  link.addEventListener("click", (e) => {
    if (!phone.matches) return;
    e.preventDefault();
    setOpen(!item.classList.contains("open"));
  });
  document.addEventListener("click", (e) => { if (!item.contains(e.target)) setOpen(false); });
  item.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && item.classList.contains("open")) { setOpen(false); link.focus(); }
  });

  // On larger screens the menu opens on hover or focus. Escape hides it until both have left.
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape" || phone.matches || modal.open) return;
    if (!item.matches(":hover") && !item.contains(document.activeElement)) return;
    if (sub.contains(document.activeElement)) link.focus(); // before hiding, so focus isn't lost
    item.classList.add("dismissed");
  });
  item.addEventListener("mouseleave", () => {
    if (!item.contains(document.activeElement)) item.classList.remove("dismissed");
  });
  item.addEventListener("focusout", (e) => {
    if (!item.contains(e.relatedTarget) && !item.matches(":hover")) item.classList.remove("dismissed");
  });
});

/* ---------- Mark the current page in the menu ---------- */

const pageFile = location.pathname.split("/").pop() || "index.html";
document.querySelectorAll(".nav-links a").forEach((a) => {
  if (a.getAttribute("href") === pageFile) a.setAttribute("aria-current", "page");
  else if (a.classList.contains("active")) a.setAttribute("aria-current", "true");
});

// On the home page, Contact is marked while the contact section is on screen.
const contactBand = document.getElementById("contact");
const contactLink = document.querySelector('.nav-links a[href="index.html#contact"]');
const homeLink = document.querySelector('.nav-links a[href="index.html"]');
if (contactBand && contactLink && homeLink && "IntersectionObserver" in window) {
  new IntersectionObserver(([en]) => {
    const on = en.intersectionRatio >= 0.5;
    contactLink.classList.toggle("active", on);
    homeLink.classList.toggle("active", !on);
    if (on) contactLink.setAttribute("aria-current", "location");
    else contactLink.removeAttribute("aria-current");
  }, { threshold: [0, 0.5] }).observe(contactBand);
}

/* ---------- Projects: one list for team and personal ---------- */

// Every project that has its own page. Personal projects need an id and steps to get one.
const PROJECTS = [
  ...TEAM.map((p) => ({ ...p, kind: "team" })),
  ...PERSONAL.filter((p) => p.id && p.steps).map((p) => ({ ...p, kind: "personal" }))
];
const findProject = (id) => PROJECTS.find((p) => p.id === id);

// Each project has its own page file (so LinkedIn shows the right preview when it's shared).
// A new project without its own file still works through project.html?id=...
const PAGE_FILES = {
  aerospace: "camera-gimbal.html",
  lapdesk: "lap-desk.html",
  rocketry: "rocketry.html", // the solid rocket team; the old address still works
  liquid: "liquid-rocket.html",
  tbwc: "wheelchair-challenge.html",
  cubics: "cubesat.html",
  hairpick: "hair-pick.html"
};
const projectUrl = (id, anchor) =>
  (PAGE_FILES[id] || `project.html?id=${encodeURIComponent(id)}`) + (anchor ? "#" + anchor : "");

// The project id of the page we are on, so pop-ups there don't link back to it.
const pageProjectId = document.getElementById("project")
  ? document.body.dataset.project || new URLSearchParams(location.search).get("id")
  : null;

// Which project a CAD part belongs to. Set "project" in data.js, or it is worked out from "Made for".
function projectOf(c) {
  if (c.project) return c.project;
  if (/^Gryphon Aerospace/i.test(c.madeFor)) return "aerospace";
  if (/^Gryphon Rocketry/i.test(c.madeFor)) return "rocketry";
  return null;
}

const moreButton = (id, anchor) =>
  id && id !== pageProjectId && findProject(id)
    ? `<a class="btn" href="${projectUrl(id, anchor)}">More details &rarr;</a>`
    : "";

/* ---------- Home page: live counts and scroll fade-in ---------- */

const counts = {
  projects: PROJECTS.length, // one for each card on the home page
  drawings: DRAWINGS.length + PERSONAL.reduce((n, p) => n + (p.drawings ? p.drawings.length : 0), 0),
  cad: CAD.filter((c) => !c.projectOnly).length
};
document.querySelectorAll("[data-count]").forEach((el) => {
  el.textContent = counts[el.dataset.count];
});

const fadeTargets = document.querySelectorAll(".home-hero ~ section .wrap");
if (fadeTargets.length && "IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  fadeTargets.forEach((el) => { el.classList.add("reveal"); io.observe(el); });
}

/* ---------- Drawings ---------- */

const EXTS = [".png", ".webp", ".jpg", ".jpeg", ".svg"];
const hasExt = (path) => /\.[a-z0-9]{2,4}$/i.test(path);

// Gimbal drawings in data.js have no file extension, so try each type in turn.
const drawingImg = (d, lazy) => hasExt(d.image)
  ? `<img src="${esc(d.image)}" alt="Orthographic drawing of ${esc(d.name)}"${lazy ? ' loading="lazy"' : ""}>`
  : `<img data-base="${esc(d.image)}" data-i="0" src="${esc(d.image + EXTS[0])}" alt="Orthographic drawing of ${esc(d.name)}">`;

/* If a picture fails to load, try a drawing's other file types, then say what to do about it. */
document.addEventListener("error", (e) => {
  const img = e.target;
  if (!(img instanceof HTMLImageElement)) return;
  const frame = img.closest(".frame");
  if (!frame) return;
  const next = img.dataset.base ? Number(img.dataset.i) + 1 : EXTS.length;
  if (next < EXTS.length) {
    img.dataset.i = next;
    img.src = img.dataset.base + EXTS[next];
  } else {
    const note = document.createElement("span");
    note.className = "missing";
    note.textContent = "This picture didn't load. Check your connection, then refresh the page.";
    frame.classList.remove("loading");
    img.replaceWith(note);
  }
}, true);

// Newest gimbal set (GMB-000 sheets) first, then the earlier sheets in 00, 01, 02... order.
const rank = (d) => (d.image.includes("/GMB-") ? "0" : "1") + d.image;
DRAWINGS.sort((a, b) => rank(a).localeCompare(rank(b)));

// The drawing set for a project: the gimbal sheets live in DRAWINGS, others on the project.
const drawingsFor = (p) => p.drawings || (p.id === "aerospace" ? DRAWINGS : []);

const drawingTiles = (list) => list.map((d, i) => `
  <button class="tile" data-drawing="${i}" aria-label="Open ${esc(d.name)} drawing">
    <span class="frame sheet">${drawingImg(d, true)}</span>
    <span class="tile-caption"><strong>${esc(d.name)}</strong><span class="label">${esc(d.partNo)}</span></span>
  </button>`).join("");

function openDrawing(d, projectId) {
  const p = findProject(projectId);
  openModal(`
    <div class="modal-sheet">
      <span class="frame sheet">${drawingImg(d)}</span>
      <div class="modal-body">
        <p class="label">Orthographic drawing &middot; ${esc(d.partNo)}</p>
        <h2>${esc(d.name)}</h2>
        ${d.purpose ? `<h4>Purpose</h4><p>${esc(d.purpose)}</p>` : ""}
        ${p ? `<h4>Made for</h4><p>${esc(p.name)}. Drawn by me as part of the project's drawing set.</p>` : ""}
        <p class="hint"><a href="${esc(hasExt(d.image) ? d.image : d.image + EXTS[0])}" target="_blank" rel="noopener">Open the sheet full size &nearr;</a></p>
      </div>
    </div>`, true, moreButton(projectId, "drawings"));
}

// Clicking a drawing tile inside a grid opens it; the grid says which project and list it shows.
function wireDrawingGrid(grid, list, projectId) {
  grid.innerHTML = drawingTiles(list);
  grid.addEventListener("click", (e) => {
    const tile = e.target.closest("[data-drawing]");
    if (tile) openDrawing(list[tile.dataset.drawing], projectId);
  });
}

const drawingGrid = document.getElementById("drawing-gallery");
if (drawingGrid) wireDrawingGrid(drawingGrid, DRAWINGS, "aerospace");

const lapdeskGrid = document.getElementById("lapdesk-drawings");
if (lapdeskGrid) wireDrawingGrid(lapdeskGrid, drawingsFor(findProject("lapdesk")), "lapdesk");

/* ---------- CAD parts ---------- */

const cadTile = (c, i, label) => `
  <button class="tile" data-cad="${i}" aria-label="Open ${esc(c.name)}">
    <span class="frame${c.white ? " sheet" : ""}"><img src="${esc(c.image)}" alt="CAD render of ${esc(c.name)}" loading="lazy"></span>
    <span class="tile-caption"><strong>${esc(c.name)}</strong><span class="label">${esc(label)}</span></span>
  </button>`;

function openCad(c) {
  openModal(`
    <div class="modal-cad">
      <span class="frame${c.white ? " sheet" : ""}"><img src="${esc(c.image)}" alt="CAD render of ${esc(c.name)}"></span>
      <div class="modal-body">
        <p class="label">${esc(c.category)}</p>
        <h2>${esc(c.name)}</h2>
        <h4>Purpose</h4>
        <p>${esc(c.purpose)}</p>
        <h4>Made for</h4>
        <p>${esc(c.madeFor)}</p>
        <h4>Software</h4>
        <p>${esc(c.software)}</p>
      </div>
    </div>`, false, moreButton(projectOf(c), "cad"));
}

const gallery = document.getElementById("cad-gallery");
if (gallery) {
  const filters = document.getElementById("cad-filters");
  const cats = ["All", ...new Set(CAD.map((c) => c.category))];
  // The chosen filter is kept with this page in the browser's history, so coming back
  // shows the same parts and the saved scroll position still lines up with them.
  const saved = history.state && history.state.cadFilter;
  let current = cats.includes(saved) ? saved : "All";

  // Built once and updated in place, so the button you pressed keeps keyboard focus.
  filters.setAttribute("role", "group");
  filters.setAttribute("aria-label", "Filter parts");
  filters.innerHTML = cats.map((c) =>
    `<button class="chip" type="button" data-cat="${esc(c)}">${esc(c)}</button>`).join("");

  const draw = () => {
    filters.querySelectorAll("[data-cat]").forEach((chip) => {
      const on = chip.dataset.cat === current;
      chip.classList.toggle("on", on);
      chip.setAttribute("aria-pressed", String(on));
    });
    const tiles = CAD.map((c, i) => ({ c, i }))
      .filter(({ c }) => !c.projectOnly && (current === "All" || c.category === current))
      .map(({ c, i }) => cadTile(c, i, c.category)).join("");
    gallery.innerHTML = tiles || `
      <div class="empty">
        <p><strong>No parts here yet.</strong> Pick another filter above, or see everything.</p>
        <button class="btn small" type="button" data-cat="All">Show all parts</button>
      </div>`;
  };
  draw();

  const choose = (cat) => {
    current = cat;
    history.replaceState({ ...history.state, cadFilter: cat }, "");
    draw();
  };

  filters.addEventListener("click", (e) => {
    const chip = e.target.closest("[data-cat]");
    if (chip) choose(chip.dataset.cat);
  });

  gallery.addEventListener("click", (e) => {
    if (e.target.closest("[data-cat]")) {
      choose("All");
      return filters.querySelector(".on").focus();
    }
    const tile = e.target.closest("[data-cad]");
    if (tile) openCad(CAD[tile.dataset.cad]);
  });
}

/* ---------- Shared project write-up pieces ---------- */

const factsList = (p) => p.facts
  ? `<ul class="spot-facts">${p.facts.map(([a, b]) => `<li><strong>${esc(a)}</strong><span>${esc(b)}</span></li>`).join("")}</ul>`
  : "";

const stepBlock = (s, n, h) => `
  <div class="step">
    <${h}><span class="step-no">${n + 1}</span>${esc(s.title)}</${h}>
    ${(s.text || []).map((t) => `<p>${esc(t)}</p>`).join("")}
    ${s.list ? `<ul>${s.list.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}
  </div>`;

// The written part of a project: competition, role and contributions for team projects,
// or the numbered Problem / Design / Process / Status steps for personal ones.
// h is the heading level to use, so the project page keeps a proper h1 > h2 > h3 outline.
function writeUp(p, h = "h3") {
  if (p.steps) {
    const role = p.roleText ? `<p class="role-line"><strong>My role:</strong> ${esc(p.roleText)}</p>` : "";
    return role + p.steps.map((s, n) => stepBlock(s, n, h)).join("");
  }
  // A team with no work to show yet: just the role.
  if (!p.contributions) return `<p>${esc(p.roleText)}</p>`;
  return `
    <${h}>The competition</${h}>
    ${p.competition.map((t) => `<p>${esc(t)}</p>`).join("")}
    <${h}>My role: ${esc(p.role)}</${h}>
    <p>${esc(p.roleText)}</p>
    <${h}>${esc(p.contributionsTitle || "What I did")}</${h}>
    <ul>${p.contributions.map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
}

const galleryFigures = (p) => p.gallery
  ? `<div class="modal-gallery">${p.gallery.map((g) => `
      <figure><span class="frame"${g.bg ? ` style="background:${esc(g.bg)}"` : ""}><img src="${esc(g.image)}" alt="${esc(g.caption)}"></span><figcaption class="label">${esc(g.caption)}</figcaption></figure>`).join("")}</div>`
  : "";

// Planning charts and tables. Wide tables scroll inside their own box, so the page doesn't.
const dataTable = (t, n) => `
  <h3 id="table-${n}">${esc(t.title)}</h3>
  ${t.note ? `<p class="table-note">${esc(t.note)}</p>` : ""}
  <div class="table-wrap" role="region" aria-labelledby="table-${n}" tabindex="0">
    <table class="data-table${t.numeric ? " numeric" : ""}" aria-labelledby="table-${n}">
      <thead><tr>${t.head.map((c) => `<th scope="col">${esc(c)}</th>`).join("")}</tr></thead>
      <tbody>${t.rows.map(([first, ...rest]) => `<tr><th scope="row">${esc(first)}</th>${rest.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("")}</tbody>
      ${t.total ? `<tfoot><tr><th scope="row">${esc(t.total[0])}</th>${t.total.slice(1).map((c) => `<td>${esc(c)}</td>`).join("")}</tr></tfoot>` : ""}
    </table>
  </div>`;

const planningSection = ({ intro, image: w, tables }) => `
  <section class="section" id="planning">
    <div class="wrap planning">
      <h2>Project planning</h2>
      <p>${esc(intro)}</p>
      <h3>${esc(w.title)}</h3>
      <a class="plan-image" href="${esc(w.src)}" target="_blank" rel="noopener"><img src="${esc(w.src)}" alt="${esc(w.alt)}" width="${w.width}" height="${w.height}" loading="lazy"><span>Open full size &nearr;</span></a>
      ${tables.map(dataTable).join("")}
    </div>
  </section>`;

const subLine = (p) => p.kind === "team" ? esc(p.org) : "Personal project";

// Pop-up version of a project: a short summary, with the full write-up on its page.
function openProject(p) {
  const cadCount = CAD.filter((c) => projectOf(c) === p.id && !c.galleryOnly).length + (p.parts ? p.parts.length : 0);
  const sheetCount = drawingsFor(p).length;
  const onPage = [
    p.steps || p.contributions ? "the full write-up" : null,
    p.video ? "the animation" : p.gallery ? "pictures" : null,
    cadCount ? `${cadCount} CAD parts` : null,
    sheetCount ? `${sheetCount} drawings` : null
  ].filter(Boolean);
  // Quick look: the problem, my role, and the top of the solution.
  const solution = p.steps ? p.steps.find((s) => /solution/i.test(s.title)) : null;
  const highlights = p.steps
    ? `<h4>Problem</h4>${(p.steps[0].text || []).map((t) => `<p>${esc(t)}</p>`).join("")}
       ${p.roleText ? `<h4>My role</h4><p>${esc(p.roleText)}</p>` : ""}
       ${solution && solution.list ? `<h4>${esc(solution.title)}</h4><ul>${solution.list.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>` : ""}`
    : !p.contributions ? `<h4>My role</h4><p>${esc(p.roleText)}</p>`
    : `<h4>My role: ${esc(p.role)}</h4><p>${esc(p.roleText)}</p>
       <h4>${esc(p.contributionsTitle || "Highlights")}</h4>
       <ul>${p.contributions.slice(0, 3).map((t) => `<li>${esc(t)}</li>`).join("")}</ul>`;
  openModal(`
    <div class="modal-body">
      <p class="label">${esc(p.when || "")} &middot; ${esc(p.status)}</p>
      <h2>${esc(p.name)}</h2>
      <p class="sub">${subLine(p)}</p>
      <p>${esc(p.summary)}</p>
      ${factsList(p)}
      ${highlights}
      ${onPage.length ? `<p class="hint">The project page has ${onPage.join(", ").replace(/, ([^,]*)$/, " and $1")}.</p>` : ""}
    </div>`, false, moreButton(p.id));
}

// A project card: clicking the card opens the pop-up, the Details button goes to the page.
// The title is a real button, so the pop-up also works from the keyboard and screen readers.
const projectCard = (p, extraClass, imageHtml, labelHtml) => `
  <article class="card lift clickable${extraClass}" data-project="${esc(p.id)}">
    ${imageHtml}
    <span class="status">${esc(p.status)}</span>
    <h3><button class="card-open" type="button" aria-haspopup="dialog">${esc(p.name)}</button></h3>
    ${labelHtml}
    <p>${esc(p.summary)}</p>
    <div class="card-actions">
      <a class="btn small" href="${projectUrl(p.id)}">Details &rarr;</a>
    </div>
  </article>`;

function wireCards(grid) {
  const open = (e) => {
    if (e.target.closest("a")) return;
    const card = e.target.closest("[data-project]");
    if (card) openProject(findProject(card.dataset.project));
  };
  grid.addEventListener("click", open);
}

/* ---------- Home page: one card per project ---------- */

const homeGrid = document.getElementById("home-projects");
if (homeGrid) {
  const order = (typeof HOME_ORDER !== "undefined" ? HOME_ORDER : PROJECTS.map((p) => p.id))
    .map(findProject).filter(Boolean);
  const large = typeof HOME_LARGE !== "undefined" ? HOME_LARGE : 0;
  homeGrid.innerHTML = order.map((p, i) => {
    const home = p.home || {};
    const img = home.image || p.image;
    const name = home.name || p.name;
    const kind = home.label ? esc(home.label) : p.kind === "team" ? `Team project &middot; ${esc(p.club || p.org.split(",")[0])}` : "Personal project";
    const fit = img && /\.(png|webp)$/i.test(img) ? " fit" : ""; // renders and logos fit inside, photos fill the frame
    return `
      <a class="feature ${i < large ? "large" : "small"}" href="${projectUrl(p.id)}">
        <span class="frame feature-media${img ? fit : " no-image"}">${img
          ? `<img src="${esc(img)}" alt="${esc(home.alt || name)}"${i < large ? "" : ' loading="lazy"'}>`
          : `<span class="placeholder" aria-hidden="true">${esc(p.club || p.name)}</span>`}</span>
        <div class="feature-body">
          <span class="label">${kind}</span>
          <h3 class="feature-title">${esc(name)}</h3>
          <span class="feature-text">${esc(p.blurb || p.summary)}</span>
          ${p.chips ? `<span class="chips">${p.chips.map((c) => `<span>${esc(c)}</span>`).join("")}</span>` : ""}
          <span class="card-status">${esc(p.status)}</span>
          <span class="arrow">${p.kind === "team" && !p.steps ? "See the team" : "See the project"} &rarr;</span>
        </div>
      </a>`;
  }).join("");
}

/* ---------- Team projects page ---------- */

const teamGrid = document.getElementById("team-grid");
if (teamGrid) {
  teamGrid.innerHTML = PROJECTS.filter((p) => p.kind === "team")
    .map((p) => projectCard(p, " has-image",
      p.image ? `<span class="frame card-image"><img src="${esc(p.image)}" alt="${esc(p.name)}" loading="lazy"></span>`
        : `<span class="frame card-image no-image"><span class="placeholder" aria-hidden="true">${esc(p.club || p.name)}</span></span>`,
      `<p class="label">${esc(p.role)}</p>`)).join("");
  wireCards(teamGrid);
  // Old links like team.html#aerospace still open the pop-up.
  const fromHash = findProject(location.hash.slice(1));
  if (fromHash && !isReturning) openProject(fromHash);
}

/* ---------- Personal projects page ---------- */

const personalGrid = document.getElementById("personal-grid");
if (personalGrid) {
  // Projects with their own page get a full card; the rest go in the short list below.
  personalGrid.innerHTML = PERSONAL.filter((p) => findProject(p.id)).map((p) => {
    const img = p.image ? `<span class="frame card-image"><img src="${esc(p.image)}" alt="Render of the ${esc(p.name)}" loading="lazy"></span>` : "";
    return projectCard(findProject(p.id), p.image ? " has-image" : "", img, "");
  }).join("");
  wireCards(personalGrid);

  const moreList = document.getElementById("personal-more");
  const smaller = PERSONAL.filter((p) => !findProject(p.id));
  if (moreList && smaller.length) {
    moreList.innerHTML = smaller.map((p) => `
      <li><span class="status">${esc(p.status)}</span><strong>${esc(p.name)}</strong><span>${esc(p.summary)}</span></li>`).join("");
  } else if (moreList) {
    document.getElementById("personal-more-section").remove();
  }
  const fromHash = findProject(location.hash.slice(1));
  if (fromHash && !isReturning) openProject(fromHash);
}

/* ---------- Project page (project.html?id=...) ---------- */

const projectRoot = document.getElementById("project");
if (projectRoot) {
  const p = findProject(pageProjectId);
  if (!p) {
    projectRoot.innerHTML = `
      <section class="page-head"><div class="wrap">
        <p class="label crumbs"><a href="projects.html">Projects</a></p>
        <h1>Project not found</h1>
        <p class="lede">That project link doesn't match any project. Pick one below.</p>
        <div class="actions">${PROJECTS.map((x) => `<a class="btn ghost" href="${projectUrl(x.id)}">${esc(x.name)}</a>`).join("")}</div>
      </div></section>`;
  } else {
    document.title = `${p.name} | Hossam Ismail`;
    const listPage = p.kind === "team" ? ["team.html", "Team Projects"] : ["personal.html", "Personal Projects"];
    const cad = CAD.map((c, i) => ({ c, i })).filter(({ c }) => projectOf(c) === p.id && !c.galleryOnly);
    const extraParts = p.parts || [];
    const drawings = drawingsFor(p);
    const others = PROJECTS.filter((x) => x.id !== p.id);

    const jump = [
      p.video || p.gallery ? ["media", p.video ? "Animation" : "Pictures"] : null,
      ["overview", "Overview"],
      p.planning ? ["planning", "Planning"] : null,
      cad.length || extraParts.length ? ["cad", `CAD models (${cad.length + extraParts.length})`] : null,
      drawings.length ? ["drawings", `Drawings (${drawings.length})`] : null
    ].filter(Boolean);

    projectRoot.innerHTML = `
      <section class="page-head project-head">
        <div class="wrap${p.lead ? " head-grid" : p.logo ? " logo-head" : ""}">
          <div>
          <p class="label crumbs"><a href="projects.html">Projects</a> / <a href="${listPage[0]}">${listPage[1]}</a> / ${esc(p.name)}</p>
          <h1>${esc(p.name)}</h1>
          <p class="lede">${esc(p.summary)}</p>
          <p class="project-meta">
            <span class="status">${esc(p.status)}</span>
            ${p.role ? `<span><strong>Role:</strong> ${esc(p.role)}</span>` : ""}
            <span>${subLine(p)}</span>
            ${p.when ? `<span>${esc(p.when)}</span>` : ""}
          </p>
          ${jump.length > 1 ? `<nav class="jump" aria-label="On this page">${jump.map(([a, t]) => `<a href="#${a}">${esc(t)}</a>`).join("")}</nav>` : ""}
          </div>
          ${p.lead ? `<figure class="lead-photo"><img src="${esc(p.lead.image)}" alt="${esc(p.lead.caption)}"><figcaption class="label">${esc(p.lead.caption)}</figcaption></figure>`
            : p.logo ? `<img class="club-logo" src="${esc(p.logo)}" alt="${esc(p.club)} logo" width="480" height="418">` : ""}
        </div>
      </section>

      ${p.video || p.gallery ? `
      <section class="section" id="media">
        <div class="wrap">
          <h2 class="sr-only">${p.video ? "Animation" : "Pictures"}</h2>
          ${p.video ? `<figure class="modal-video project-video">
            <video src="${esc(p.video)}" poster="${esc(p.poster || "")}" width="1280" height="720" autoplay muted loop playsinline controls preload="metadata" aria-label="${esc(p.videoCaption || "Project animation")}"></video>
            <figcaption class="label">${esc(p.videoCaption || "")}</figcaption>
          </figure>` : ""}
          ${galleryFigures(p)}
        </div>
      </section>` : ""}

      <section class="section" id="overview">
        <div class="wrap project-overview">
          <p class="label">Overview</p>
          <h2>${p.steps || p.contributions ? "Problem, process and solution" : "My role"}</h2>
          ${factsList(p)}
          <div class="prose">${writeUp(p, "h3")}</div>
          ${p.tools ? `<h3 class="tools-title">Tools and skills</h3><p class="tags">${p.tools.map((t) => `<span>${esc(t)}</span>`).join("")}</p>` : ""}
        </div>
      </section>

      ${p.planning ? planningSection(p.planning) : ""}

      ${cad.length || extraParts.length ? `
      <section class="section tinted" id="cad">
        <div class="wrap">
          <p class="label">CAD models</p>
          <h2>Parts</h2>
          <p class="hint">Click a part to see what it does.</p>
          <div class="gallery" id="project-cad">
            ${cad.map(({ c, i }) => cadTile(c, i, "SOLIDWORKS")).join("")}
            ${extraParts.map((x, j) => `
              <button class="tile" data-part="${j}" aria-label="Open ${esc(x.name)}">
                <span class="frame sheet"><img src="${esc(x.image)}" alt="3D view of the ${esc(x.name)}" loading="lazy"></span>
                <span class="tile-caption"><strong>${esc(x.name)}</strong><span class="label">${esc(x.partNo)}</span></span>
              </button>`).join("")}
          </div>
        </div>
      </section>` : ""}

      ${drawings.length ? `
      <section class="section" id="drawings">
        <div class="wrap">
          <p class="label">Orthographic drawings</p>
          <h2>Drawing set</h2>
          <p class="hint">Click a sheet to open it larger.</p>
          <div class="gallery" id="project-drawings"></div>
        </div>
      </section>` : ""}

      <section class="section">
        <div class="wrap">
          <p class="label">More projects</p>
          <h2 class="sr-only">More projects</h2>
          <div class="grid three other-projects">
            ${others.map((x) => `
              <a class="card now" href="${projectUrl(x.id)}">
                <p class="label">${x.kind === "team" ? "Team project" : "Personal project"}</p>
                <h3>${esc(x.name)}</h3>
                <span class="arrow">View project &rarr;</span>
              </a>`).join("")}
          </div>
        </div>
      </section>`;

    const cadGrid = document.getElementById("project-cad");
    if (cadGrid) {
      cadGrid.addEventListener("click", (e) => {
        const tile = e.target.closest("[data-cad]");
        if (tile) return openCad(CAD[tile.dataset.cad]);
        const part = e.target.closest("[data-part]");
        if (!part) return;
        const x = extraParts[part.dataset.part];
        openModal(`
          <div class="modal-cad">
            <span class="frame sheet"><img src="${esc(x.image)}" alt="3D view of the ${esc(x.name)}"></span>
            <div class="modal-body">
              <p class="label">${esc(p.name)} &middot; ${esc(x.partNo)}</p>
              <h2>${esc(x.name)}</h2>
              <p>${esc(x.note || "3D view from the project's drawing set. The full dimensions are on its drawing below.")}</p>
            </div>
          </div>`, false, drawings.length ? `<a class="btn" href="#drawings" onclick="closeModal()">See the drawings</a>` : "");
      });
    }

    const drawGrid = document.getElementById("project-drawings");
    if (drawGrid) wireDrawingGrid(drawGrid, drawings, p.id);

    // Jump straight to #cad or #drawings when the link asks for it (the page is built after load).
    if (location.hash && !isReturning) {
      const target = document.getElementById(location.hash.slice(1));
      if (target) requestAnimationFrame(() => target.scrollIntoView());
    }
  }
}

/* ---------- Respect "reduce motion": don't autoplay animations ---------- */

if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll("video[autoplay]").forEach((v) => { v.removeAttribute("autoplay"); v.pause(); });
}
