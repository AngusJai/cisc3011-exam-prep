// CISC3011 Final 溫習站 — Single-Column Editorial Interactive App

(function () {
  const STORAGE_KEY = "cisc3011_station_v3";
  const data = window.STUDY_DATA;

  const state = loadState();
  let activeTab = "partb";
  let currentQIdx = 0;
  let langMode = "both"; // "both" | "zh" | "en"
  let pptFilter = "all";
  let pptMaskAll = false;
  let glossaryQuery = "";

  function loadState() {
    try {
      const s = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        masteredQ: new Set(s.masteredQ || []),
        masteredPpt: new Set(s.masteredPpt || []),
        openSol: new Set(s.openSol || ["B-1-(a)"]), // Open first sub-question by default so user immediately sees format
        revealedPpt: new Set(s.revealedPpt || data.pptExamples.map((p) => p.id))
      };
    } catch {
      return {
        masteredQ: new Set(),
        masteredPpt: new Set(),
        openSol: new Set(["B-1-(a)"]),
        revealedPpt: new Set(data.pptExamples.map((p) => p.id))
      };
    }
  }

  function saveState() {
    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({
        masteredQ: [...state.masteredQ],
        masteredPpt: [...state.masteredPpt],
        openSol: [...state.openSol],
        revealedPpt: [...state.revealedPpt]
      })
    );
  }

  function renderMath(el) {
    if (window.renderMathInElement) {
      window.renderMathInElement(el || document.body, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "\\(", right: "\\)", display: false }
        ],
        throwOnError: false
      });
    }
  }

  function updateHeaderProgress() {
    document.getElementById("headerProgress").textContent = `已溫熟 ${state.masteredQ.size} / ${data.questions.length} 題`;
  }

  function applyLangClass() {
    document.body.classList.remove("lang-zh", "lang-en");
    if (langMode === "zh") document.body.classList.add("lang-zh");
    if (langMode === "en") document.body.classList.add("lang-en");
  }

  // --- SVG Figures ---
  function buildMasksSVG() {
    return `
      <div class="svg-figure-grid">
        <div class="svg-panel">
          <svg viewBox="0 0 160 160"><rect width="160" height="160" fill="#000"/><circle cx="80" cy="80" r="36" fill="#fff"/></svg>
          <span>(A)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160"><rect width="160" height="160" fill="#fff"/><circle cx="80" cy="80" r="36" fill="#000"/></svg>
          <span>(B)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160"><rect width="160" height="160" fill="#fff"/><circle cx="80" cy="80" r="56" fill="#000"/><circle cx="80" cy="80" r="28" fill="#fff"/></svg>
          <span>(C)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160"><rect width="160" height="160" fill="#fff"/><circle cx="52" cy="52" r="10" fill="#000"/><circle cx="108" cy="108" r="10" fill="#000"/></svg>
          <span>(D)</span>
        </div>
      </div>
    `;
  }

  function buildSpectraSVG() {
    return `
      <div class="svg-figure-grid">
        <div class="svg-panel">
          <svg viewBox="0 0 160 160">
            <defs>
              <linearGradient id="sH1" gradientUnits="userSpaceOnUse" x1="8" y1="80" x2="152" y2="80">
                <stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="50%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/>
              </linearGradient>
              <filter id="sG1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#sH1)" stroke-width="6" filter="url(#sG1)"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#sH1)" stroke-width="2.2"/>
          </svg>
          <span>(I)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160">
            <defs>
              <linearGradient id="sH2" gradientUnits="userSpaceOnUse" x1="8" y1="80" x2="152" y2="80">
                <stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="50%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="sV2" gradientUnits="userSpaceOnUse" x1="80" y1="8" x2="80" y2="152">
                <stop offset="0%" stop-color="#fff" stop-opacity="0"/><stop offset="50%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/>
              </linearGradient>
              <filter id="sG2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#sH2)" stroke-width="5.5" filter="url(#sG2)"/>
            <line x1="80" y1="8" x2="80" y2="152" stroke="url(#sV2)" stroke-width="5.5" filter="url(#sG2)"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#sH2)" stroke-width="2"/>
            <line x1="80" y1="8" x2="80" y2="152" stroke="url(#sV2)" stroke-width="2"/>
            <circle cx="80" cy="80" r="4.5" fill="#fff"/>
          </svg>
          <span>(II)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160">
            <defs>
              <linearGradient id="sH3" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="160" y2="80">
                <stop offset="0%" stop-color="#fff" stop-opacity="0.1"/><stop offset="50%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0.1"/>
              </linearGradient>
              <linearGradient id="sV3" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="80" y2="160">
                <stop offset="0%" stop-color="#fff" stop-opacity="0.1"/><stop offset="50%" stop-color="#fff" stop-opacity="1"/><stop offset="100%" stop-color="#fff" stop-opacity="0.1"/>
              </linearGradient>
              <filter id="sG3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <g transform="rotate(45 80 80)">
              <line x1="-10" y1="80" x2="170" y2="80" stroke="url(#sH3)" stroke-width="5.5" filter="url(#sG3)"/>
              <line x1="80" y1="-10" x2="80" y2="170" stroke="url(#sV3)" stroke-width="5.5" filter="url(#sG3)"/>
              <line x1="-10" y1="80" x2="170" y2="80" stroke="url(#sH3)" stroke-width="2"/>
              <line x1="80" y1="-10" x2="80" y2="170" stroke="url(#sV3)" stroke-width="2"/>
            </g>
            <circle cx="80" cy="80" r="4.5" fill="#fff"/>
          </svg>
          <span>(III)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160">
            <defs><filter id="sG4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter></defs>
            <rect width="160" height="160" fill="#05070a"/>
            <circle cx="80" cy="80" r="7" fill="#fff" filter="url(#sG4)"/>
            <circle cx="80" cy="80" r="5" fill="#fff"/>
            <circle cx="80" cy="80" r="15" fill="none" stroke="rgba(255,255,255,0.72)" stroke-width="2"/>
            <circle cx="80" cy="80" r="24" fill="none" stroke="rgba(255,255,255,0.48)" stroke-width="1.6"/>
            <circle cx="80" cy="80" r="34" fill="none" stroke="rgba(255,255,255,0.34)" stroke-width="1.4"/>
            <circle cx="80" cy="80" r="44" fill="none" stroke="rgba(255,255,255,0.24)" stroke-width="1.2"/>
            <circle cx="80" cy="80" r="55" fill="none" stroke="rgba(255,255,255,0.16)" stroke-width="1"/>
            <circle cx="80" cy="80" r="66" fill="none" stroke="rgba(255,255,255,0.11)" stroke-width="1"/>
          </svg>
          <span>(IV)</span>
        </div>
      </div>
    `;
  }

  // --- TAB 1: HOME ---
  function renderHome(stage) {
    stage.innerHTML = `
      <div class="trap-banner">
        <h3>⚠️ 考前必睇 · 零分雷區（聽日千萬唔好中伏！）</h3>
        <ul>
          ${data.logistics.zeroPointTraps.map((t) => `<li><strong>${t}</strong></li>`).join("")}
        </ul>
      </div>

      <div class="card">
        <h2>考試結構與搶分秘訣</h2>
        <ul style="margin: 12px 0 0; padding-left: 20px;">
          ${data.logistics.format.map((f) => `<li><strong>${f.label}</strong>：${f.value}</li>`).join("")}
          ${data.logistics.examTips.map((t) => `<li>${t}</li>`).join("")}
        </ul>
      </div>

      <h3 style="margin: 24px 0 12px; font-size: 1rem;">快速進入溫習章節</h3>
      <div class="home-grid">
        <button class="jump-card" data-go-tab="partb">
          <strong>📝 B題庫（10 題手把手拆解）</strong>
          <span>每題逐小題分開、教你點做 ＋ 考場英文寫法</span>
        </button>
        <button class="jump-card" data-go-tab="ppt">
          <strong>🔥 PPT必出（16 條原裝例題＋步驟）</strong>
          <span>Prof 極可能一字唔改照抄上卷：Hough、FFT、RANSAC、Huffman、8.77、27/2592</span>
        </button>
        <button class="jump-card" data-go-tab="glossary">
          <strong>📖 英中術語對照表（30 詞）</strong>
          <span>考場睇英文題唔會唔明專有名詞</span>
        </button>
        <button class="jump-card" data-go-tab="lab">
          <strong>🧮 改數自測計算器</strong>
          <span>3×3 濾波器、FFT、RANSAC、CNN 即時驗算</span>
        </button>
      </div>

      <h3 style="margin: 24px 0 12px; font-size: 1rem;">各週重點速讀 (Weeks 7–14)</h3>
      <div class="home-grid">
        ${data.weekNotes
          .map(
            (w) => `
          <button class="jump-card" data-go-tab="${w.id}">
            <strong>${w.tab}</strong>
            <span>${w.subtitle}</span>
          </button>
        `
          )
          .join("")}
      </div>
    `;

    stage.querySelectorAll("[data-go-tab]").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.goTab));
    });
  }

  // --- TAB: WEEKLY NOTES (w7..w13) ---
  function renderWeekNote(stage, weekId) {
    const w = data.weekNotes.find((x) => x.id === weekId);
    if (!w) return;

    stage.innerHTML = `
      <div style="margin-bottom: 18px;">
        <h2 style="margin: 0 0 4px; font-size: 1.25rem;">${w.title}</h2>
        <p style="margin: 0; font-size: 0.9rem; color: var(--ink-muted);">${w.subtitle}</p>
      </div>

      ${w.blocks
        .map(
          (b) => `
        <div class="week-block">
          <h3>${b.title}</h3>
          <ul>
            ${b.steps.map((s) => `<li>${s}</li>`).join("")}
          </ul>
          ${b.formula ? `<div class="formula-clean">${b.formula}</div>` : ""}
          ${b.note ? `<p class="walk-note">💡 ${b.note}</p>` : ""}
        </div>
      `
        )
        .join("")}

      <div class="card" style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:10px; padding:16px 20px;">
        <span style="font-size:0.9rem; font-weight:600;">睇完概念即刻操對應嘅 Part B 題目：</span>
        <div style="display:flex; gap:8px;">
          ${w.relatedB
            .map(
              (qid) => `<button class="pager-btn primary" data-jump-q="${qid}">去做 ${qid} →</button>`
            )
            .join("")}
        </div>
      </div>
    `;

    stage.querySelectorAll("[data-jump-q]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = data.questions.findIndex((q) => q.id === btn.dataset.jumpQ);
        if (idx >= 0) currentQIdx = idx;
        switchTab("partb");
      });
    });

    renderMath(stage);
  }

  // --- TAB: PART B QUESTIONS (Ref圖 2 clean editorial style!) ---
  function renderWalkthrough(sections) {
    return sections
      .map((sec) => {
        let content = "";

        if (sec.sortedStrip) {
          content += `
            <div class="sorted-strip">
              ${sec.sortedStrip.values
                .map((v, i) => {
                  let cls = "sorted-num";
                  if (sec.sortedStrip.trimEnds && (i === 0 || i === sec.sortedStrip.values.length - 1)) cls += " trimmed";
                  if (i === sec.sortedStrip.medianIdx) cls += " median";
                  return `<span class="${cls}">${v}</span>`;
                })
                .join("")}
            </div>
          `;
        }

        if (sec.tree) {
          content += `<pre class="tree-pre">${sec.tree}</pre>`;
        }

        if (sec.lines) {
          content += sec.lines.map((l) => `<p class="walk-line">${l}</p>`).join("");
        }

        if (sec.formula) {
          content += `<div class="formula-clean">${sec.formula}</div>`;
        }

        if (sec.type === "table") {
          content += `
            <div class="table-scroll">
              <table class="clean-table">
                <thead><tr>${sec.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                <tbody>
                  ${sec.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          `;
        }

        if (sec.type === "huffman-table") {
          content += `
            <div class="table-scroll">
              <table class="clean-table huff-table">
                <thead><tr>${sec.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
                <tbody>
                  ${sec.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
                </tbody>
              </table>
            </div>
          `;
        }

        if (sec.note) {
          content += `<p class="walk-note">${sec.note}</p>`;
        }

        return `
          <div class="walk-section">
            <h4 class="walk-title">${sec.title}</h4>
            ${content}
          </div>
        `;
      })
      .join("");
  }

  function renderPartB(stage) {
    const q = data.questions[currentQIdx];
    const isMastered = state.masteredQ.has(q.id);
    const allPartsOpen = q.parts.every((p) => state.openSol.has(`${q.id}-${p.label}`));

    stage.innerHTML = `
      <div class="q-controls">
        <div class="seg-group" role="group" aria-label="語言顯示">
          <button class="seg-btn ${langMode === "both" ? "active" : ""}" data-lang="both">中英對照</button>
          <button class="seg-btn ${langMode === "zh" ? "active" : ""}" data-lang="zh">純中文</button>
          <button class="seg-btn ${langMode === "en" ? "active" : ""}" data-lang="en">純英文</button>
        </div>
        <div style="display:flex; gap:8px;">
          <button class="outline-btn" id="toggleAllSolBtn">${allPartsOpen ? "收起本題解答" : "展開本題全部解答"}</button>
          <button class="outline-btn ${isMastered ? "done" : ""}" id="masterQBtn">${isMastered ? "✓ 已溫熟" : "標記已溫熟"}</button>
        </div>
      </div>

      <div class="q-pills">
        ${data.questions
          .map((item, idx) => {
            const done = state.masteredQ.has(item.id);
            const active = idx === currentQIdx;
            return `<button class="q-pill ${active ? "active" : ""} ${done ? "done" : ""}" data-qidx="${idx}">${done ? "✓" : ""}${item.id}</button>`;
          })
          .join("")}
      </div>

      <div style="margin-bottom: 18px;">
        <div class="meta-line">
          <span class="tag accent">${q.id}</span>
          <span class="tag">${q.week}</span>
          <span class="tag ${q.priority === "critical" ? "danger" : ""}">${q.tag}</span>
        </div>
        <h2 style="margin: 0; font-size: 1.24rem; line-height: 1.4;">${q.titleZh}</h2>
        <p class="en-line" style="margin: 4px 0 0; font-size: 0.88rem; color: var(--ink-muted);">${q.titleEn}</p>
      </div>

      ${q.parts
        .map((p) => {
          const solKey = `${q.id}-${p.label}`;
          const isOpen = state.openSol.has(solKey);

          const matrixHtml = p.matrix
            ? `
              <div class="pixel-grid" aria-label="3x3 像素矩陣">
                ${p.matrix.values
                  .map(
                    (v, i) => `<div class="pixel-cell ${i === p.matrix.highlightIdx ? "center" : ""}">${v}</div>`
                  )
                  .join("")}
              </div>
            `
            : "";

          const optionsHtml = p.options
            ? `
              <div class="options-grid">
                ${p.options
                  .map(
                    (o) => `
                  <div class="opt-chip">
                    <strong>${o.key}</strong>${o.en}<span class="opt-zh zh-line">${o.zh}</span>
                  </div>
                `
                  )
                  .join("")}
              </div>
            `
            : "";

          const subItemsHtml = p.subItems
            ? `
              <ul class="clean-sublist">
                ${p.subItems
                  .map(
                    (si) => `
                  <li>
                    <div class="sublist-en en-line"><strong>${si.key}</strong> ${si.en}</div>
                    <div class="sublist-zh zh-line"><strong>${si.key}</strong> ${si.zh}</div>
                  </li>
                `
                  )
                  .join("")}
              </ul>
            `
            : "";

          let figHtml = "";
          if (p.figure) {
            if (p.figure.type === "image") {
              figHtml = `
                <div class="figure-wrap">
                  <img src="${p.figure.src}" alt="${p.figure.caption}" data-zoom="true" />
                  <div class="figure-cap">${p.figure.caption}（撳圖放大）</div>
                </div>
              `;
            } else if (p.figure.type === "masks") {
              figHtml = `<div class="figure-wrap">${buildMasksSVG()}<div class="figure-cap">${p.figure.caption}</div></div>`;
            } else if (p.figure.type === "spectra") {
              figHtml = `<div class="figure-wrap">${buildSpectraSVG()}<div class="figure-cap">${p.figure.caption}</div></div>`;
            }
          }

          return `
            <div class="subq-group">
              <div class="question-box">
                <p class="subq-lead en-line"><span class="subq-lead-label">${p.label}</span>${p.en}</p>
                <p class="subq-zh-sub zh-line"><span class="subq-lead-label">${langMode === "zh" ? p.label : ""}</span>${p.zh}</p>
                ${matrixHtml}
                ${optionsHtml}
                ${subItemsHtml}
                ${figHtml}
              </div>

              <div class="solution-box">
                <button class="solution-trigger" data-solkey="${solKey}">
                  <span>${isOpen ? "▾ 完整解答（點做 ＋ 步驟拆解）" : "▸ 展開完整解答（點做 ＋ 步驟拆解）"}</span>
                  <span style="font-size:0.8rem; font-weight:500;">${p.label}</span>
                </button>
                <div class="solution-body ${isOpen ? "" : "hidden"}" id="sol-${solKey}">
                  ${renderWalkthrough(p.walkthrough)}
                  <details class="exam-en-details">
                    <summary>📝 考場極簡英文寫法（可直接抄落試卷）</summary>
                    <ul class="exam-en-list">
                      ${p.examEnglish.map((line) => `<li>${line}</li>`).join("")}
                    </ul>
                  </details>
                </div>
              </div>
            </div>
          `;
        })
        .join("")}

      <div class="tip-strip">💡 <strong>避伏貼士：</strong>${q.tip}</div>

      <div class="pager-row">
        <button class="pager-btn" id="prevQ" ${currentQIdx === 0 ? "disabled" : ""}>← 上一題</button>
        <span style="font-size:0.86rem; color:var(--ink-muted);">${currentQIdx + 1} / ${data.questions.length}</span>
        <button class="pager-btn primary" id="nextQ" ${currentQIdx === data.questions.length - 1 ? "disabled" : ""}>下一題 →</button>
      </div>
    `;

    // Bind Part B events
    stage.querySelectorAll("[data-lang]").forEach((btn) => {
      btn.addEventListener("click", () => {
        langMode = btn.dataset.lang;
        applyLangClass();
        renderPartB(stage);
      });
    });

    stage.querySelectorAll("[data-qidx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentQIdx = parseInt(btn.dataset.qidx, 10);
        renderPartB(stage);
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    document.getElementById("masterQBtn").addEventListener("click", () => {
      if (state.masteredQ.has(q.id)) state.masteredQ.delete(q.id);
      else state.masteredQ.add(q.id);
      saveState();
      updateHeaderProgress();
      renderPartB(stage);
    });

    document.getElementById("toggleAllSolBtn").addEventListener("click", () => {
      if (allPartsOpen) {
        q.parts.forEach((p) => state.openSol.delete(`${q.id}-${p.label}`));
      } else {
        q.parts.forEach((p) => state.openSol.add(`${q.id}-${p.label}`));
      }
      saveState();
      renderPartB(stage);
    });

    stage.querySelectorAll("[data-solkey]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.solkey;
        if (state.openSol.has(key)) state.openSol.delete(key);
        else state.openSol.add(key);
        saveState();
        renderPartB(stage);
      });
    });

    document.getElementById("prevQ").addEventListener("click", () => {
      if (currentQIdx > 0) {
        currentQIdx--;
        renderPartB(stage);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("nextQ").addEventListener("click", () => {
      if (currentQIdx < data.questions.length - 1) {
        currentQIdx++;
        renderPartB(stage);
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    stage.querySelectorAll("img[data-zoom]").forEach((img) => {
      img.addEventListener("click", () => openLightbox(img.src, img.alt));
    });

    renderMath(stage);
  }

  // --- TAB: PPT必出 (ALL 16 VERBATIM PPT EXAMPLES WITH STEPS & TREES) ---
  function renderPpt(stage) {
    const filtered = data.pptExamples.filter((item) => {
      if (pptFilter === "all") return true;
      if (pptFilter === "top6") return item.top6;
      return item.week === pptFilter;
    });

    stage.innerHTML = `
      <div style="margin-bottom: 14px;">
        <h2 style="margin: 0 0 4px; font-size: 1.28rem;">🔥 PPT必出 · Week 7–14 全數 16 條原裝例題</h2>
        <p style="margin: 0; font-size: 0.88rem; color: var(--ink-muted);">已背熟 <strong>${state.masteredPpt.size} / ${data.pptExamples.length}</strong> 題 · 撳黃色答案框可抽背，撳「點計？」睇完整手算步驟。</p>
      </div>

      <div class="ppt-alert-box">
        <strong>點解呢版最緊要？</strong> Midterm B-3 條 Weighted Median Filter 連矩陣都係由 Week 4 PPT <strong>一粒數唔改照抄</strong>！下面係 Week 7–14 全部已經喺 PPT 出過嘅具體數字例題，熟晒佢考場 3 分鐘秒殺！
      </div>

      <div class="filter-bar">
        <div class="filter-pills">
          ${["all", "top6", "W7", "W8", "W9", "W10", "W11", "W13"]
            .map((f) => {
              const label = f === "all" ? "全部 (16)" : f === "top6" ? "🔥 Top 6 最易原題照抄" : f;
              return `<button class="fpill ${pptFilter === f ? "active" : ""}" data-pf="${f}">${label}</button>`;
            })
            .join("")}
        </div>
        <button class="outline-btn" id="maskAllPptBtn">${pptMaskAll ? "👁 全部顯示答案" : "🙈 全部遮住抽背"}</button>
      </div>

      ${filtered
        .map((item, idx) => {
          const done = state.masteredPpt.has(item.id);
          const rev = state.revealedPpt.has(item.id);
          const matHtml = item.matrix
            ? `<div class="pixel-grid" style="margin:8px 0 12px;">${item.matrix.values
                .map((v, i) => `<div class="pixel-cell ${i === item.matrix.highlightIdx ? "center" : ""}">${v}</div>`)
                .join("")}</div>`
            : "";
          return `
            <div class="ppt-item ${done ? "done" : ""}">
              <div class="ppt-item-head">
                <div style="display:flex; gap:6px; align-items:center;">
                  <span class="tag accent">#${idx + 1}</span>
                  <span class="tag">${item.week}</span>
                  ${item.top6 ? '<span class="tag danger">🔥 必背原數</span>' : ""}
                </div>
                <button class="outline-btn ${done ? "done" : ""}" data-pdone="${item.id}" style="padding:3px 10px;">
                  ${done ? "✓ 已背熟" : "標記背熟"}
                </button>
              </div>
              <h3>${item.title}</h3>
              ${item.enPrompt ? `<p class="ppt-en-prompt">${item.enPrompt}</p>` : ""}
              <p>${item.prompt}</p>
              ${matHtml}
              <div class="ppt-ans ${rev ? "" : "masked"}" data-prev="${item.id}">
                ${rev ? item.answer : "撳呢度顯示 PPT 原裝標準答案"}
              </div>
              <details class="ppt-steps-details">
                <summary>▸ 點計？（手把手步驟拆解）</summary>
                ${item.tree ? `<pre class="tree-pre">${item.tree}</pre>` : ""}
                <ul class="ppt-steps-list">
                  ${(item.steps || []).map((s) => `<li>${s}</li>`).join("")}
                </ul>
                ${
                  item.relatedB
                    ? `<div class="ppt-jump-row"><button class="mini-btn" data-ppt-go-b="${item.relatedB}">去 ${item.relatedB} 練完整大題 →</button></div>`
                    : ""
                }
              </details>
            </div>
          `;
        })
        .join("")}
    `;

    stage.querySelectorAll("[data-pf]").forEach((btn) => {
      btn.addEventListener("click", () => {
        pptFilter = btn.dataset.pf;
        renderPpt(stage);
      });
    });

    document.getElementById("maskAllPptBtn").addEventListener("click", () => {
      pptMaskAll = !pptMaskAll;
      if (pptMaskAll) state.revealedPpt.clear();
      else data.pptExamples.forEach((p) => state.revealedPpt.add(p.id));
      saveState();
      renderPpt(stage);
    });

    stage.querySelectorAll("[data-pdone]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.pdone;
        if (state.masteredPpt.has(id)) state.masteredPpt.delete(id);
        else state.masteredPpt.add(id);
        saveState();
        renderPpt(stage);
      });
    });

    stage.querySelectorAll("[data-prev]").forEach((box) => {
      box.addEventListener("click", () => {
        const id = box.dataset.prev;
        if (state.revealedPpt.has(id)) state.revealedPpt.delete(id);
        else state.revealedPpt.add(id);
        saveState();
        renderPpt(stage);
      });
    });

    stage.querySelectorAll("[data-ppt-go-b]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const idx = data.questions.findIndex((q) => q.id === btn.dataset.pptGoB);
        if (idx >= 0) currentQIdx = idx;
        switchTab("partb");
      });
    });
  }

  // --- TAB: EN-ZH GLOSSARY ---
  function renderGlossary(stage) {
    const q = glossaryQuery.trim().toLowerCase();
    const list = data.glossary.filter(
      (g) => !q || g.en.toLowerCase().includes(q) || g.zh.toLowerCase().includes(q) || g.week.toLowerCase().includes(q)
    );

    stage.innerHTML = `
      <div style="margin-bottom: 14px;">
        <h2 style="margin: 0 0 4px; font-size: 1.24rem;">英中術語對照表</h2>
        <p style="margin: 0; font-size: 0.88rem; color: var(--ink-muted);">考卷全英文，溫熟呢 30 個高頻詞就唔會睇唔明題目問咩。</p>
      </div>
      <input type="text" class="search-input" id="glossSearch" placeholder="搜尋英文術語、中文或週數（例如 ringing, huffman, W9）..." value="${glossaryQuery}" />
      <div class="card" style="padding: 8px 18px;">
        <table class="clean-table">
          <thead><tr><th>週數</th><th>英文術語</th><th>中文白話意思</th></tr></thead>
          <tbody>
            ${list.map((g) => `<tr><td>${g.week}</td><td><strong>${g.en}</strong></td><td>${g.zh}</td></tr>`).join("")}
          </tbody>
        </table>
      </div>
    `;

    const input = document.getElementById("glossSearch");
    input.addEventListener("input", () => {
      glossaryQuery = input.value;
      renderGlossary(stage);
      const next = document.getElementById("glossSearch");
      next.focus();
      next.setSelectionRange(next.value.length, next.value.length);
    });
  }

  // --- TAB: LAB CALCULATORS ---
  function renderLab(stage) {
    stage.innerHTML = `
      <div style="margin-bottom: 16px;">
        <h2 style="margin: 0 0 4px; font-size: 1.24rem;">改數自測計算器</h2>
        <p style="margin: 0; font-size: 0.88rem; color: var(--ink-muted);">試下改唔同數字自己手計一次，再用下面即刻對答案。</p>
      </div>

      <div class="lab-card">
        <h3>1. 3×3 空間濾波器手算驗算</h3>
        <div class="preset-row">
          <button class="mini-btn" data-mat="b10">B-10 題目</button>
          <button class="mini-btn" data-mat="ppt">PPT 幾何均值 (8.77)</button>
          <button class="mini-btn" data-mat="pepper">Pepper 中心=0</button>
        </div>
        <div class="matrix-inputs" id="matInputs"></div>
        <div class="lab-out" id="matOut"></div>
      </div>

      <div class="lab-card">
        <h3>2. 2D FFT vs 直接空間捲積乘法量</h3>
        <div class="preset-row">
          <button class="mini-btn" data-fft="512,32">PPT 原題 (512 / 32)</button>
          <button class="mini-btn" data-fft="256,16">改數 (256 / 16)</button>
        </div>
        <div class="lab-form">
          <label>影像邊長 N<input type="number" id="fftN" value="512" /></label>
          <label>濾波器邊長 K<input type="number" id="fftK" value="32" /></label>
        </div>
        <div class="lab-out" id="fftOut"></div>
      </div>

      <div class="lab-card">
        <h3>3. RANSAC 試驗次數 S</h3>
        <div class="preset-row">
          <button class="mini-btn" data-ran="0.99,0.3,3">PPT k=3 (168)</button>
          <button class="mini-btn" data-ran="0.99,0.3,4">PPT k=4 (566)</button>
        </div>
        <div class="lab-form">
          <label>成功率 P<input type="number" id="ranP" value="0.99" step="0.01" /></label>
          <label>內點率 q<input type="number" id="ranQ" value="0.3" step="0.05" /></label>
          <label>點對數 k<input type="number" id="ranK" value="3" step="1" /></label>
        </div>
        <div class="lab-out" id="ranOut"></div>
      </div>

      <div class="lab-card">
        <h3>4. CNN 卷積層參數量</h3>
        <div class="preset-row">
          <button class="mini-btn" data-cnn="3,3,3,96">PPT 原題 (27 / 2592)</button>
          <button class="mini-btn" data-cnn="64,3,3,128">改數 (64ch → 128)</button>
        </div>
        <div class="lab-form">
          <label>C_in<input type="number" id="cnnCin" value="3" /></label>
          <label>K_h<input type="number" id="cnnKh" value="3" /></label>
          <label>K_w<input type="number" id="cnnKw" value="3" /></label>
          <label>Filters<input type="number" id="cnnF" value="96" /></label>
        </div>
        <div class="lab-out" id="cnnOut"></div>
      </div>
    `;

    // Matrix
    const matWrap = document.getElementById("matInputs");
    const initMat = [4, 10, 20, 8, 255, 12, 6, 14, 16];
    matWrap.innerHTML = initMat.map((v) => `<input type="number" value="${v}" />`).join("");
    function calcMat() {
      const vals = [...matWrap.querySelectorAll("input")].map((i) => parseFloat(i.value) || 0);
      const sorted = [...vals].sort((a, b) => a - b);
      const hasZero = vals.some((v) => v <= 0);
      const geo = hasZero ? "0（有 0 → 失效）" : Math.pow(vals.reduce((a, b) => a * b, 1), 1 / 9).toFixed(2);
      const harm = hasZero ? "除以 0 → 失效" : (9 / vals.reduce((a, b) => a + 1 / b, 0)).toFixed(2);
      document.getElementById("matOut").innerHTML = `
        <div class="lab-line"><span>排序後</span><strong>[${sorted.join(", ")}]</strong></div>
        <div class="lab-line"><span>Median</span><strong>${sorted[4]}</strong></div>
        <div class="lab-line"><span>Alpha-Trimmed (d=2)</span><strong>${(sorted.slice(1, 8).reduce((a, b) => a + b, 0) / 7).toFixed(2)}</strong></div>
        <div class="lab-line"><span>Midpoint</span><strong>${((sorted[0] + sorted[8]) / 2).toFixed(2)}</strong></div>
        <div class="lab-line"><span>Geometric Mean</span><strong>${geo}</strong></div>
        <div class="lab-line"><span>Harmonic Mean</span><strong>${harm}</strong></div>
      `;
    }
    matWrap.addEventListener("input", calcMat);
    stage.querySelectorAll("[data-mat]").forEach((b) => {
      b.addEventListener("click", () => {
        const p = { b10: [4, 10, 20, 8, 255, 12, 6, 14, 16], ppt: [5, 16, 22, 6, 3, 18, 12, 3, 15], pepper: [4, 10, 20, 8, 0, 12, 6, 14, 16] }[b.dataset.mat];
        matWrap.querySelectorAll("input").forEach((el, i) => (el.value = p[i]));
        calcMat();
      });
    });
    calcMat();

    // FFT
    const fN = document.getElementById("fftN"), fK = document.getElementById("fftK");
    function calcFft() {
      const N = Math.max(2, parseInt(fN.value, 10) || 512), K = Math.max(1, parseInt(fK.value, 10) || 32);
      const direct = N * N * K * K;
      const fftTotal = Math.round(6 * N * N * Math.log2(N) + N * N);
      document.getElementById("fftOut").innerHTML = `
        <div class="lab-line"><span>直接空間捲積 N²·K²</span><strong>${direct.toLocaleString()}</strong></div>
        <div class="lab-line"><span>2D FFT (6N²log₂N + N²)</span><strong>${fftTotal.toLocaleString()}</strong></div>
        <div class="lab-line"><span>加速倍數</span><strong>~${(direct / fftTotal).toFixed(2)}×</strong></div>
      `;
    }
    [fN, fK].forEach((e) => e.addEventListener("input", calcFft));
    stage.querySelectorAll("[data-fft]").forEach((b) => {
      b.addEventListener("click", () => { const [n, k] = b.dataset.fft.split(","); fN.value = n; fK.value = k; calcFft(); });
    });
    calcFft();

    // RANSAC
    const rP = document.getElementById("ranP"), rQ = document.getElementById("ranQ"), rK = document.getElementById("ranK");
    function calcRan() {
      const P = parseFloat(rP.value) || 0.99, q = parseFloat(rQ.value) || 0.3, k = parseInt(rK.value, 10) || 3;
      const S = Math.log(1 - P) / Math.log(1 - Math.pow(q, k));
      document.getElementById("ranOut").innerHTML = `
        <div class="lab-line"><span>精確值 S</span><strong>${S.toFixed(2)}</strong></div>
        <div class="lab-line"><span>試驗次數 (ceil)</span><strong>${Math.ceil(S)} trials</strong></div>
      `;
    }
    [rP, rQ, rK].forEach((e) => e.addEventListener("input", calcRan));
    stage.querySelectorAll("[data-ran]").forEach((b) => {
      b.addEventListener("click", () => { const [p, q, k] = b.dataset.ran.split(","); rP.value = p; rQ.value = q; rK.value = k; calcRan(); });
    });
    calcRan();

    // CNN
    const c1 = document.getElementById("cnnCin"), c2 = document.getElementById("cnnKh"), c3 = document.getElementById("cnnKw"), c4 = document.getElementById("cnnF");
    function calcCnn() {
      const per = (parseInt(c1.value, 10) || 1) * (parseInt(c2.value, 10) || 1) * (parseInt(c3.value, 10) || 1);
      const f = parseInt(c4.value, 10) || 1;
      document.getElementById("cnnOut").innerHTML = `
        <div class="lab-line"><span>每個 Filter</span><strong>${per.toLocaleString()}</strong></div>
        <div class="lab-line"><span>全層（唔計 Bias）</span><strong>${(per * f).toLocaleString()}</strong></div>
        <div class="lab-line"><span>全層（計 Bias）</span><strong>${(per * f + f).toLocaleString()}</strong></div>
      `;
    }
    [c1, c2, c3, c4].forEach((e) => e.addEventListener("input", calcCnn));
    stage.querySelectorAll("[data-cnn]").forEach((b) => {
      b.addEventListener("click", () => { const [a, x, y, f] = b.dataset.cnn.split(","); c1.value = a; c2.value = x; c3.value = y; c4.value = f; calcCnn(); });
    });
    calcCnn();
  }

  // --- Router & Lightbox ---
  function switchTab(tab) {
    activeTab = tab;
    document.querySelectorAll("#topNav .nav-link").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.tab === tab);
    });
    const stage = document.getElementById("mainStage");
    if (tab === "home") renderHome(stage);
    else if (tab === "partb") renderPartB(stage);
    else if (tab === "ppt") renderPpt(stage);
    else if (tab === "glossary") renderGlossary(stage);
    else if (tab === "lab") renderLab(stage);
    else renderWeekNote(stage, tab);
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function openLightbox(src, cap) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCaption").textContent = cap || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  window.addEventListener("DOMContentLoaded", () => {
    document.querySelectorAll("#topNav .nav-link").forEach((btn) => {
      btn.addEventListener("click", () => switchTab(btn.dataset.tab));
    });
    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => { if (e.target.id === "lightbox") closeLightbox(); });
    document.addEventListener("keydown", (e) => { if (e.key === "Escape") closeLightbox(); });

    updateHeaderProgress();
    applyLangClass();
    switchTab("partb");
    window.addEventListener("load", () => renderMath(document.body));
  });
})();
