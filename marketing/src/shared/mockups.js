/* UI replicas of BookletMaker, rendered into #screen by renderBookletMaker.
   Only used for marketing screenshots — not a pixel-perfect copy of SwiftUI,
   but built from the same localized strings as the app. */

const ICON = {
  book: '<svg viewBox="0 0 24 24"><path d="M4 5.5A2.5 2.5 0 0 1 6.5 3H20v14.5H6.5A2.5 2.5 0 0 0 4 20V5.5z"/><path d="M4 20a2.5 2.5 0 0 0 2.5 2.5H20"/></svg>',
  scissors: '<svg viewBox="0 0 24 24"><circle cx="6" cy="6" r="2.4"/><circle cx="6" cy="18" r="2.4"/><path d="M8.2 7.7 20 18M8.2 16.3 20 6"/></svg>',
  merge: '<svg viewBox="0 0 24 24"><path d="M5 4v5a4 4 0 0 0 4 4h10"/><path d="M16 9.5 19.5 13 16 16.5"/><path d="M5 20v-5a4 4 0 0 1 4-4"/></svg>',
  info: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8h.01"/></svg>',
  gear: '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="3.1"/><path d="M12 2.8v2.4M12 18.8v2.4M4.4 7.6l2 1.2M17.6 15.2l2 1.2M4.4 16.4l2-1.2M17.6 8.8l2-1.2"/></svg>',
  file: '<svg viewBox="0 0 24 24"><path d="M6 2.5h8l4 4v15H6z"/><path d="M14 2.5v4h4" fill="none" stroke="rgba(0,0,0,.35)" stroke-width="1.4"/></svg>',
  drop: '<svg viewBox="0 0 24 24"><path d="M12 15V4M7.5 8.5 12 4l4.5 4.5"/><path d="M4 15v4a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-4"/></svg>',
  chevron: '<svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg>',
  back: '<svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7"/></svg>',
};

const fill = (s, n) => String(s).replace("{n}", n);
const rng = (s, a, b) => String(s).replace("{a}", a).replace("{b}", b);

function toolRows(P, active) {
  return P.ui.tools
    .map(([name, desc], i) => {
      const icon = [ICON.book, ICON.scissors, ICON.merge][i];
      return `<div class="tool-row${i === active ? " active" : ""}">
        <span class="tic">${icon}</span>
        <span><span class="tname">${name}</span><br><span class="tdesc">${desc}</span></span>
        <span class="chev">${i === active ? "" : ""}</span>
      </div>`;
    })
    .join("");
}

function fileCard(name, meta) {
  return `<div class="file-card">
    <span class="fc-icon">${ICON.file}</span>
    <span style="min-width:0"><div class="fc-name">${name}</div><div class="fc-meta">${meta}</div></span>
  </div>`;
}

function segments(items, on) {
  return `<div class="segment">${items
    .map((t, i) => `<span class="${(Array.isArray(on) ? on : [on]).includes(i) ? "on" : ""}">${t}</span>`)
    .join("")}</div>`;
}

function toggle(label, isOn) {
  return `<div class="toggle-row"><span>${label}</span><span class="switch${isOn ? " on" : ""}"></span></div>`;
}

function rail(P, view, showToolPicker = true) {
  const u = P.ui;
  const active = { merge: 0, split: 1, booklet: 2 }[view];
  let body = "";
  if (showToolPicker) {
    body += toolRows(P, active === undefined ? -1 : active);
    body += `<div class="hr"></div>`;
  }

  if (view === "booklet") {
    body += fileCard("Field Notes.pdf", `${fill(u.pages, 12)} · A4`);
    body += `<div class="settings">
      <div class="set-title">${u.bt}</div>
      <div class="set-row"><div class="set-label">${u.outputPaper}</div>${segments(["A4", "A5", "Letter"], 0)}</div>
      <div class="set-row"><div class="set-label">${u.layout}</div>${segments([u.fold, u.sectioned, u.simplePair], 0)}</div>
      ${toggle(u.padBlank, true)}
      ${toggle(u.cutMarks, true)}
    </div>
    <div class="primary-btn">${u.exportBooklet}</div>`;
  } else if (view === "split") {
    body += fileCard("Field Notes.pdf", `${fill(u.pages, 12)} · A4`);
    body += `<div class="settings">
      <div class="set-title">${u.st}</div>
      <div class="set-row"><div class="set-label">${u.splitAfter}</div>${segments(["6", "10", "+"], [0, 1])}</div>
    </div>
    <div class="result-card" style="margin-top:auto">
      <div class="rc-head"><span class="rc-title">${u.splitResult}</span><span class="stage-tag">3</span></div>
      <div class="result-row"><span class="idx">01</span><span class="rng">${rng(u.range, 1, 6)}</span></div>
      <div class="result-row"><span class="idx">02</span><span class="rng">${rng(u.range, 7, 10)}</span></div>
    </div>
    <div class="primary-btn">${u.exportPdfs}</div>`;
  } else if (view === "merge") {
    body += `<div class="drop-card">${ICON.drop}<div class="dz-1">${u.dropPdfs}</div><div class="dz-2">${u.demoPdf}</div></div>`;
    body += `<div class="settings">
      <div class="set-title">${u.mt}</div>
      <div class="set-label">${u.mergeOrder}</div>
      ${fileCard("Chapter 01.pdf", fill(u.pages, 12))}
      ${fileCard("Chapter 02.pdf", fill(u.pages, 8))}
    </div>
    <div class="primary-btn">${u.exportMerged}</div>`;
  } else {
    body += fileCard("Field Notes.pdf", `${fill(u.pages, 12)} · A4`);
    body += `<div class="settings">
      <div class="set-title">${u.metadata}</div>
      <div class="set-row"><div class="set-label">${u.title}</div><div style="font-size:8px;color:#e8ecf7">Field Notes</div></div>
      <div class="set-row"><div class="set-label">${u.author}</div><div style="font-size:8px;color:#e8ecf7">Booklet Maker</div></div>
      <div class="set-row"><div class="set-label">${u.pageSize}</div><div style="font-size:8px;color:#e8ecf7">A4 · 595 × 842 pt</div></div>
    </div>
    <div class="primary-btn">${u.exportBooklet}</div>`;
  }
  return body;
}

function miniPage(num, cls) {
  return `<div class="page-mini${cls ? " " + cls : ""}">
    <span class="ln s"></span><span class="ln m"></span><span class="ln"></span>
    <span class="num">${num}</span>
  </div>`;
}

function stage(P, view) {
  const u = P.ui;
  if (view === "booklet") {
    const order = [12, 1, 2, 11, 10, 3, 4, 9];
    return `<div class="stage-head"><span class="stage-title">${u.pageSequence}</span><span class="stage-tag">A4 · ${u.fold}</span></div>
      <div class="page-grid">${order.map((n) => miniPage(n)).join("")}</div>
      <div class="stage-foot"><span>${fill(u.pages, 12)} · ${fill(u.sheets, 3)}</span><span>${fill(u.printSides, 6)}</span></div>`;
  }
  if (view === "split") {
    return `<div class="stage-head"><span class="stage-title">${u.splitResult}</span><span class="stage-tag">${fill(u.filesN, 3)}</span></div>
      <div class="split-strip">
        ${miniPage(1)}<div class="split-cut">${ICON.scissors}</div>
        ${miniPage(2)}<div class="split-cut">${ICON.scissors}</div>
        ${miniPage(3)}<div class="split-cut">${ICON.scissors}</div>
        ${miniPage(4)}
      </div>
      <div class="result-card">
        <div class="rc-head"><span class="rc-title">${u.splitAfter}</span><span class="stage-tag">${fill(u.splits, 2)}</span></div>
        <div class="result-row"><span class="idx">01</span><span class="rng">${rng(u.range, 1, 6)}</span></div>
        <div class="result-row"><span class="idx">02</span><span class="rng">${rng(u.range, 7, 10)}</span></div>
        <div class="result-row"><span class="idx">03</span><span class="rng">${rng(u.range, 11, 12)}</span></div>
      </div>
      <div class="stage-foot"><span>${fill(u.pages, 12)} → ${fill(u.filesN, 3)}</span><span>${u.splitResult}</span></div>`;
  }
  if (view === "merge") {
    const rows = [
      ["Chapter 01.pdf", 12],
      ["Chapter 02.pdf", 8],
      ["Cover.pdf", 4],
    ];
    return `<div class="stage-head"><span class="stage-title">${u.mergeResult}</span><span class="stage-tag">${fill(u.filesN, 3)} · ${fill(u.pages, 24)}</span></div>
      <div class="merge-list">${rows
        .map(
          ([name, pages], i) =>
            `<div class="merge-row"><span class="grip"><i></i><i></i><i></i></span><span class="m-icon">${ICON.file}</span><span class="m-name">${name}</span><span class="m-pages">${fill(u.pages, pages)}</span><span class="m-order">${i + 1}</span></div>`
        )
        .join("")}</div>
      <div class="stage-foot"><span>${fill(u.pages, 24)} · ${fill(u.filesN, 3)}</span><span>${u.mergeOrder}</span></div>`;
  }
  return `<div class="stage-head"><span class="stage-title">${u.pdfInspector}</span><span class="stage-tag">${u.onDevice}</span></div>
    <div class="inspector">
      <div class="insp-page"><span class="hero"></span><span class="ln m"></span><span class="ln"></span><span class="ln s"></span><span class="ln m"></span><span class="ln"></span></div>
      <div class="insp-rows">
        <div class="insp-row"><span class="k">${u.file}</span><span class="v">Field Notes.pdf</span></div>
        <div class="insp-row"><span class="k">${u.pagesLabel}</span><span class="v">12</span></div>
        <div class="insp-row"><span class="k">${u.pageSize}</span><span class="v">A4 · 595 × 842 pt</span></div>
        <div class="insp-row"><span class="k">${u.orientation}</span><span class="v">${u.portrait}</span></div>
        <div class="insp-row"><span class="k">${u.rotation}</span><span class="v">0°</span></div>
        <div class="insp-row"><span class="k">${u.title}</span><span class="v">Field Notes</span></div>
        <div class="insp-row"><span class="k">${u.author}</span><span class="v">Booklet Maker</span></div>
      </div>
    </div>
    <div class="stage-foot"><span>${u.metadata}</span><span>${u.pdfInspector}</span></div>`;
}

/* ---------------- iPhone ---------------- */

const STATUS = `<div class="phone-status"><span>9:41</span><span class="icons">
  <svg viewBox="0 0 24 24"><path d="M2 17h2v4H2zM6.5 14h2v7h-2zM11 11h2v10h-2zM15.5 8h2v13h-2z"/></svg>
  <svg viewBox="0 0 24 24"><path d="M12 19.5 4.5 12a10.6 10.6 0 0 1 15 0z" opacity=".9"/></svg>
  <svg viewBox="0 0 26 13"><rect x="1" y="1" width="21" height="11" rx="3" fill="none" stroke="#fff" stroke-width="1.4"/><rect x="3" y="3" width="17" height="7" rx="1.6"/><rect x="23.4" y="4.4" width="2" height="4" rx="1"/></svg>
</span></div>`;

function iosCards(P, activeIndex) {
  return P.ui.cards
    .map(([name, desc], i) => {
      const icon = [ICON.book, ICON.scissors, ICON.merge][i];
      return `<div class="ios-card${i === activeIndex ? " active" : ""}">
        <span class="card-ic">${icon}</span>
        <span style="min-width:0"><div class="card-name">${name}</div><div class="card-desc">${desc}</div></span>
        <span class="card-chev">${ICON.chevron}</span>
      </div>`;
    })
    .join("");
}

function iosPage(num) {
  return `<div class="ios-page"><span class="ln s"></span><span class="ln"></span><span class="ln"></span></div>`;
}

function ios(P, view, tablet = false) {
  const u = P.ui;
  const activeIndex = { booklet: 0, split: 1, merge: 2 }[view];
  let sheet = "";

  if (view === "booklet") {
    sheet = `<div class="ios-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="sheet-title">${u.pageSequence}</span><span class="stage-tag">A4 · ${u.fold}</span></div>
      <div class="ios-pages">${[12, 1, 2, 11].map((n) => iosPage(n)).join("")}</div>
      <div style="display:flex;justify-content:space-between;font-size:11.5px;color:#a8b1c7"><span>${fill(u.pages, 12)} · ${fill(u.sheets, 3)}</span><span>${fill(u.printSides, 6)}</span></div>
      <div class="ios-primary">${u.exportBooklet}</div>
    </div>`;
  } else if (view === "split") {
    sheet = `<div class="ios-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="sheet-title">${u.splitResult}</span><span class="stage-tag">${fill(u.filesN, 3)}</span></div>
      <div class="ios-pages">
        ${iosPage(1)}<div class="ios-cut">${ICON.scissors}</div>${iosPage(2)}<div class="ios-cut">${ICON.scissors}</div>${iosPage(3)}
      </div>
      <div class="ios-info-row"><span class="k">01 · ${rng(u.range, 1, 6)}</span><span class="v">${fill(u.pages, 6)}</span></div>
      <div class="ios-info-row" style="border-bottom:none"><span class="k">02 · ${rng(u.range, 7, 10)}</span><span class="v">${fill(u.pages, 4)}</span></div>
      <div class="ios-primary">${u.exportPdfs}</div>
    </div>`;
  } else if (view === "merge") {
    sheet = `<div class="ios-sheet">
      <span class="sheet-title">${u.mergeOrder}</span>
      <div class="ios-file"><span class="f-ic">${ICON.file}</span><span class="f-name">Chapter 01.pdf</span><span class="f-pages">${fill(u.pages, 12)}</span></div>
      <div class="ios-file"><span class="f-ic">${ICON.file}</span><span class="f-name">Chapter 02.pdf</span><span class="f-pages">${fill(u.pages, 8)}</span></div>
      <div class="ios-file"><span class="f-ic">${ICON.file}</span><span class="f-name">Cover.pdf</span><span class="f-pages">${fill(u.pages, 4)}</span></div>
      <div class="ios-primary">${u.exportMerged}</div>
    </div>`;
  } else {
    sheet = `<div class="ios-sheet">
      <div style="display:flex;justify-content:space-between;align-items:center"><span class="sheet-title">${u.pdfInspector}</span><span class="stage-tag">${u.onDevice}</span></div>
      <div class="ios-info-row"><span class="k">${u.file}</span><span class="v">Field Notes.pdf</span></div>
      <div class="ios-info-row"><span class="k">${u.pagesLabel}</span><span class="v">12</span></div>
      <div class="ios-info-row"><span class="k">${u.pageSize}</span><span class="v">A4 · 595 × 842 pt</span></div>
      <div class="ios-info-row"><span class="k">${u.orientation}</span><span class="v">${u.portrait}</span></div>
      <div class="ios-info-row" style="border-bottom:none"><span class="k">${u.rotation}</span><span class="v">0°</span></div>
    </div>`;
  }

  return `${tablet ? "" : '<div class="phone-notch"></div>'}${STATUS}
    <div class="ios-body">
      <div class="ios-toolbar">${tablet ? "" : `<span class="back">${ICON.back}</span>`}<span class="tb-title">${u.app}</span><span style="margin-left:auto;display:flex;color:#6f7a93">${ICON.gear}</span></div>
      ${iosCards(P, activeIndex === undefined ? -1 : activeIndex)}
      ${sheet}
      ${tablet ? `<div class="ipad-privacy">${u.privacy}</div>` : ""}
    </div>
    <div class="home-indicator"><span></span></div>`;
}

/* ---------------- Assemblies ---------------- */

function renderHeader(cfg) {
  const P = PACKS[cfg.lang] || PACKS.en;
  const copy = P.copy[cfg.view || "booklet"];
  const el = document.getElementById("header");
  if (!el) return;
  el.innerHTML = `<div class="brand-row">
      <img class="app-icon" src="../../assets/bookletmaker-icon.png" alt="">
      <span class="app-name">${P.ui.app}</span>
      <span class="pill">${copy.badge}</span>
    </div>
    <div class="rule"></div>
    <h1>${copy.h1.replace(/\n/g, "<br>")}</h1>
    <p class="sub">${copy.sub}</p>`;
}

function renderBookletMaker(cfg) {
  const P = PACKS[cfg.lang] || PACKS.en;
  const view = cfg.view || "booklet";
  const screen = document.getElementById(cfg.target || "screen");
  if (!screen) return;

  if (cfg.platform === "iphone" || cfg.platform === "ipad") {
    screen.innerHTML = ios(P, view, cfg.platform === "ipad");
    document.body.dataset.platform = cfg.platform;
    return;
  }

  const actbar = `<div class="actbar"><span class="ab-icon active">${ICON.book}</span><span class="ab-spacer"></span><span class="ab-icon">${ICON.gear}</span></div>`;

  if (cfg.platform === "vision") {
    screen.innerHTML = `<div class="vw-grab"><span class="vw-handle"></span><span class="vw-title">${P.ui.app}</span><span class="vw-gear">${ICON.gear}</span></div>
      <div class="vw-body"><div class="vw-rail">${rail(P, view)}</div><div class="vw-stage">${stage(P, view)}</div></div>`;
    return;
  }

  const tabIndex = { merge: 0, split: 1, booklet: 2 }[view] ?? -1;
  const toolTabs = `<div class="tooltabs">${P.ui.tools
    .map(([name], i) => `<span class="${i === tabIndex ? "on" : ""}">${name}</span>`)
    .join("")}</div>`;
  screen.innerHTML = `<div class="titlebar"><span class="lights"><i class="r"></i><i class="y"></i><i class="g"></i></span>${toolTabs}<span class="win-gear">${ICON.gear}</span></div>
    <div class="win-body">${actbar}<div class="rail">${rail(P, view, false)}</div><div class="stage">${stage(P, view)}</div></div>`;
}

/* ---------------- Hero (no device) ---------------- */

/* The first store slot explains the product with the physical result instead of
   a device photo: a PDF becomes an imposed A4 sheet, then a folded, stapled
   booklet. All three props are drawn with CSS; copy comes from PACKS.hero. */

const HERO_ARROW = '<svg viewBox="0 0 56 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M2 12h46"/><path d="M39 4.5 47 12l-8 7.5"/></svg>';

function renderHero(cfg) {
  const P = PACKS[cfg.lang] || PACKS.en;
  const el = document.getElementById("hero-art");
  if (!el) return;
  const steps = P.copy.hero.steps;
  el.innerHTML = `
    <div class="hero-scene">
      <span class="hs-glow"></span>
      <div class="hs-stage hs-pdf">
        <span class="hs-paper hs-p3"></span>
        <span class="hs-paper hs-p2"></span>
        <span class="hs-paper hs-p1">
          <span class="hs-chip">PDF</span>
          <span class="hs-ln hs-w1"></span>
          <span class="hs-img"></span>
          <span class="hs-ln hs-w2"></span>
          <span class="hs-ln hs-w3"></span>
          <span class="hs-ln hs-w2"></span>
        </span>
      </div>
      <span class="hs-arrow hs-a1">${HERO_ARROW}</span>
      <div class="hs-stage hs-sheet">
        <i class="hs-crop hs-tl"></i><i class="hs-crop hs-tr"></i><i class="hs-crop hs-bl"></i><i class="hs-crop hs-br"></i>
        <span class="hs-fold"></span>
        <i class="hs-sdot hs-sd1"></i><i class="hs-sdot hs-sd2"></i>
        <span class="hs-pane hs-pane-l">
          <span class="hs-num">12</span>
          <span class="hs-ln hs-w1"></span>
          <span class="hs-ln hs-w2"></span>
          <span class="hs-ln hs-w3"></span>
          <span class="hs-ln hs-w2"></span>
        </span>
        <span class="hs-pane hs-pane-r">
          <span class="hs-num">1</span>
          <span class="hs-ln hs-w2"></span>
          <span class="hs-ln hs-w1"></span>
          <span class="hs-ln hs-w4"></span>
          <span class="hs-ln hs-w1"></span>
        </span>
      </div>
      <span class="hs-arrow hs-a2">${HERO_ARROW}</span>
      <div class="hs-booklet">
        <span class="hs-edges"></span>
        <span class="hs-spine"></span>
        <i class="hs-staple hs-st1"></i><i class="hs-staple hs-st2"></i>
        <span class="hs-cover">
          <span class="hs-ln hs-w1"></span>
          <span class="hs-img"></span>
          <span class="hs-ln hs-w2"></span>
          <span class="hs-ln hs-w3"></span>
        </span>
      </div>
    </div>
    <div class="hero-steps">
      <span>${steps[0]}</span><i></i><span>${steps[1]}</span><i></i><span>${steps[2]}</span>
    </div>`;
}
