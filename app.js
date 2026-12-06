// CISC3011 Digital Image Processing — Focused Card-Based Study App

(function () {
  const STORAGE_KEY = "cisc3011_exam_prep_v2";
  const data = window.STUDY_DATA;

  const state = loadState();
  let currentView = "partb";
  let displayMode = "focus"; // "focus" (one question at a time) | "list" (all 10)
  let currentQIndex = 0;
  let pptFilter = "all";
  let quizMode = false;
  let pptMaskAll = false;
  let showZh = true;

  function allSubqKeys() {
    const keys = [];
    data.questions.forEach((q) => {
      q.parts.forEach((p) => keys.push(`${q.id}-${p.label}`));
    });
    return keys;
  }

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        masteredQ: new Set(saved.masteredQ || []),
        masteredPpt: new Set(saved.masteredPpt || []),
        openSubSolutions: new Set(saved.openSubSolutions || allSubqKeys()),
        revealedPpt: new Set(saved.revealedPpt || data.pptExamples.map((p) => p.id))
      };
    } catch {
      return {
        masteredQ: new Set(),
        masteredPpt: new Set(),
        openSubSolutions: new Set(allSubqKeys()),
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
        openSubSolutions: [...state.openSubSolutions],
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

  // --- SVG Figures ---
  function buildMasksFigureHTML() {
    return `
      <div class="svg-figure-grid">
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Mask A Ideal LPF">
            <rect width="160" height="160" fill="#000000"/>
            <circle cx="80" cy="80" r="36" fill="#ffffff"/>
          </svg>
          <span>(A)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Mask B Ideal HPF">
            <rect width="160" height="160" fill="#ffffff"/>
            <circle cx="80" cy="80" r="36" fill="#000000"/>
          </svg>
          <span>(B)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Mask C Band Reject">
            <rect width="160" height="160" fill="#ffffff"/>
            <circle cx="80" cy="80" r="56" fill="#000000"/>
            <circle cx="80" cy="80" r="28" fill="#ffffff"/>
          </svg>
          <span>(C)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Mask D Notch Reject">
            <rect width="160" height="160" fill="#ffffff"/>
            <circle cx="52" cy="52" r="10" fill="#000000"/>
            <circle cx="108" cy="108" r="10" fill="#000000"/>
          </svg>
          <span>(D)</span>
        </div>
      </div>
    `;
  }

  function buildSpectraFigureHTML() {
    return `
      <div class="svg-figure-grid">
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Spectrum I Horizontal line">
            <defs>
              <linearGradient id="hLine1" gradientUnits="userSpaceOnUse" x1="8" y1="80" x2="152" y2="80">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </linearGradient>
              <filter id="glowSpec1" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#hLine1)" stroke-width="6" filter="url(#glowSpec1)"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#hLine1)" stroke-width="2.2"/>
          </svg>
          <span>(I)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Spectrum II Upright cross">
            <defs>
              <linearGradient id="hLine2" gradientUnits="userSpaceOnUse" x1="8" y1="80" x2="152" y2="80">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </linearGradient>
              <linearGradient id="vLine2" gradientUnits="userSpaceOnUse" x1="80" y1="8" x2="80" y2="152">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0"/>
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0"/>
              </linearGradient>
              <filter id="glowSpec2" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#hLine2)" stroke-width="5.5" filter="url(#glowSpec2)"/>
            <line x1="80" y1="8" x2="80" y2="152" stroke="url(#vLine2)" stroke-width="5.5" filter="url(#glowSpec2)"/>
            <line x1="8" y1="80" x2="152" y2="80" stroke="url(#hLine2)" stroke-width="2"/>
            <line x1="80" y1="8" x2="80" y2="152" stroke="url(#vLine2)" stroke-width="2"/>
            <circle cx="80" cy="80" r="4.5" fill="#ffffff"/>
          </svg>
          <span>(II)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Spectrum III Rotated X cross">
            <defs>
              <linearGradient id="hLine3" gradientUnits="userSpaceOnUse" x1="0" y1="80" x2="160" y2="80">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.1"/>
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0.1"/>
              </linearGradient>
              <linearGradient id="vLine3" gradientUnits="userSpaceOnUse" x1="80" y1="0" x2="80" y2="160">
                <stop offset="0%" stop-color="#ffffff" stop-opacity="0.1"/>
                <stop offset="50%" stop-color="#ffffff" stop-opacity="1"/>
                <stop offset="100%" stop-color="#ffffff" stop-opacity="0.1"/>
              </linearGradient>
              <filter id="glowSpec3" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <g transform="rotate(45 80 80)">
              <line x1="-10" y1="80" x2="170" y2="80" stroke="url(#hLine3)" stroke-width="5.5" filter="url(#glowSpec3)"/>
              <line x1="80" y1="-10" x2="80" y2="170" stroke="url(#vLine3)" stroke-width="5.5" filter="url(#glowSpec3)"/>
              <line x1="-10" y1="80" x2="170" y2="80" stroke="url(#hLine3)" stroke-width="2"/>
              <line x1="80" y1="-10" x2="80" y2="170" stroke="url(#vLine3)" stroke-width="2"/>
            </g>
            <circle cx="80" cy="80" r="4.5" fill="#ffffff"/>
          </svg>
          <span>(III)</span>
        </div>
        <div class="svg-panel">
          <svg viewBox="0 0 160 160" role="img" aria-label="Spectrum IV Concentric rings">
            <defs>
              <filter id="glowSpec4" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter>
            </defs>
            <rect width="160" height="160" fill="#05070a"/>
            <circle cx="80" cy="80" r="7" fill="#ffffff" filter="url(#glowSpec4)"/>
            <circle cx="80" cy="80" r="5" fill="#ffffff"/>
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

  // --- Render Logistics ---
  function renderLogistics() {
    document.getElementById("zeroPointList").innerHTML = data.logistics.zeroPointTraps
      .map((t) => `<li><strong>${t}</strong></li>`)
      .join("");
    document.getElementById("examFormatList").innerHTML = data.logistics.format
      .map((f) => `<li><strong>${f.label}：</strong>${f.value}</li>`)
      .join("");
    document.getElementById("examTipsList").innerHTML = data.logistics.examTips
      .map((t) => `<li>${t}</li>`)
      .join("");
    document.getElementById("strategyStrip").innerHTML = data.logistics.strategies
      .map((s) => `<div class="strategy-item"><strong>${s.title}</strong><span>${s.detail}</span></div>`)
      .join("");
  }

  // --- Progress & Sidebar Nav ---
  function updateProgressUI() {
    const qDone = state.masteredQ.size;
    const qTotal = data.questions.length;
    const pptDone = state.masteredPpt.size;
    const pptTotal = data.pptExamples.length;

    document.getElementById("partBProgressText").textContent = `${qDone} / ${qTotal}`;
    document.getElementById("partBProgressBar").style.width = `${(qDone / qTotal) * 100}%`;
    document.getElementById("pptProgressText").textContent = `${pptDone} / ${pptTotal}`;
    document.getElementById("pptProgressBar").style.width = `${(pptDone / pptTotal) * 100}%`;
    document.getElementById("mobileProgress").textContent = `${qDone}/${qTotal}`;

    const navList = document.getElementById("questionNavList");
    navList.innerHTML = data.questions
      .map((q, idx) => {
        const done = state.masteredQ.has(q.id);
        const active = displayMode === "focus" && idx === currentQIndex;
        return `
          <li class="q-nav-item ${done ? "done" : ""} ${active ? "active" : ""}">
            <a href="#${q.id}" data-idx="${idx}">
              <span class="q-nav-dot">${done ? "✓" : ""}</span>
              <span class="q-nav-id">${q.id}</span>
              <span class="q-nav-label">${q.titleZh.split("：")[0]}</span>
            </a>
          </li>
        `;
      })
      .join("");

    navList.querySelectorAll("a[data-idx]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const idx = parseInt(a.dataset.idx, 10);
        switchView("partb");
        currentQIndex = idx;
        closeMobileSidebar();
        if (displayMode === "focus") {
          renderQuestions();
          window.scrollTo({ top: 0, behavior: "smooth" });
        } else {
          const target = document.getElementById(data.questions[idx].id);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Horizontal Stepper
    const stepper = document.getElementById("questionStepper");
    stepper.classList.toggle("hidden", displayMode !== "focus");
    stepper.innerHTML = data.questions
      .map((q, idx) => {
        const done = state.masteredQ.has(q.id);
        const active = idx === currentQIndex;
        return `
          <button class="step-pill ${active ? "active" : ""} ${done ? "done" : ""}" data-step-idx="${idx}">
            ${done ? "✓ " : ""}${q.id}
          </button>
        `;
      })
      .join("");

    stepper.querySelectorAll("[data-step-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        currentQIndex = parseInt(btn.dataset.stepIdx, 10);
        renderQuestions();
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    });

    // Bottom Pager
    const pager = document.getElementById("pagerBar");
    pager.classList.toggle("hidden", displayMode !== "focus");
    document.getElementById("pagerStatus").textContent = `第 ${currentQIndex + 1} / ${qTotal} 題（${data.questions[currentQIndex].id}）`;
    document.getElementById("prevQBtn").disabled = currentQIndex === 0;
    document.getElementById("nextQBtn").disabled = currentQIndex === qTotal - 1;
  }

  // --- Structured Solution Renderer ---
  function renderSolutionBody(sol) {
    if (!sol) return "";

    if (sol.type === "match-table") {
      const topFormula = sol.formulaTop ? `<div class="step-formula" style="margin-bottom:12px;">${sol.formulaTop}</div>` : "";
      const extra = sol.extraNote ? `<div class="extra-note">${sol.extraNote}</div>` : "";
      return `
        ${topFormula}
        <div class="table-wrap">
          <table class="match-table">
            <thead>
              <tr>${sol.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${sol.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
        ${extra}
      `;
    }

    if (sol.type === "huffman") {
      const tableHtml = `
        <div class="table-wrap" style="margin-bottom:14px;">
          <table class="data-table">
            <thead>
              <tr>${sol.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
            </thead>
            <tbody>
              ${sol.table.rows.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`).join("")}
            </tbody>
          </table>
        </div>
      `;
      return tableHtml + renderStepCards(sol.items);
    }

    return renderStepCards(sol.items || []);
  }

  function renderStepCards(items) {
    return `
      <div class="steps-list">
        ${items
          .map(
            (st) => `
          <div class="step-card">
            <span class="step-badge">${st.badge}</span>
            ${st.en ? `<div class="step-en">${st.en}</div>` : ""}
            ${st.formula ? `<div class="step-formula">${st.formula}</div>` : ""}
            ${st.zh ? `<div class="step-zh zh-only">💡 ${st.zh}</div>` : ""}
          </div>
        `
          )
          .join("")}
      </div>
    `;
  }

  // --- Render Questions ---
  function renderQuestions() {
    updateProgressUI();
    const container = document.getElementById("questionsContainer");
    const list = displayMode === "focus" ? [data.questions[currentQIndex]] : data.questions;

    container.innerHTML = list
      .map((q) => {
        const isMastered = state.masteredQ.has(q.id);

        const partsHtml = q.parts
          .map((p) => {
            const subKey = `${q.id}-${p.label}`;
            const isOpen = state.openSubSolutions.has(subKey);

            const optionsHtml = p.options
              ? `
                <div class="options-grid">
                  ${p.options
                    .map(
                      (o) => `
                    <div class="option-chip">
                      <span class="option-key">${o.key}</span>
                      <span><strong>${o.en}</strong><span class="option-zh zh-only">${o.zh}</span></span>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
              : "";

            const subItemsHtml = p.subItems
              ? `
                <div class="subitems-list">
                  ${p.subItems
                    .map(
                      (si) => `
                    <div class="subitem-box">
                      <div class="subitem-en"><span class="subitem-key">${si.key}</span>${si.en}</div>
                      <div class="subitem-zh zh-only">${si.zh}</div>
                    </div>
                  `
                    )
                    .join("")}
                </div>
              `
              : "";

            let figHtml = "";
            if (p.figure) {
              if (p.figure.type === "image") {
                figHtml = `
                  <div class="figure-box">
                    <img src="${p.figure.src}" alt="${p.figure.caption}" data-zoom="true" />
                    <div class="figure-caption">${p.figure.caption}（撳圖可放大）</div>
                  </div>
                `;
              } else if (p.figure.type === "masks") {
                figHtml = `
                  <div class="figure-box">
                    ${buildMasksFigureHTML()}
                    <div class="figure-caption">${p.figure.caption}</div>
                  </div>
                `;
              } else if (p.figure.type === "spectra") {
                figHtml = `
                  <div class="figure-box">
                    ${buildSpectraFigureHTML()}
                    <div class="figure-caption">${p.figure.caption}</div>
                  </div>
                `;
              }
            }

            return `
              <div class="subq-card">
                <div class="subq-header">
                  <span class="subq-badge">小題 ${p.label}</span>
                  <button class="subq-sol-btn" data-subsol="${subKey}">
                    ${isOpen ? `▾ 收起 ${p.label} 答案` : `▸ 顯示 ${p.label} 答案解析`}
                  </button>
                </div>
                <div class="subq-body">
                  <div class="bilingual-prompt">
                    <div class="lang-row">
                      <span class="lang-tag en">EN</span>
                      <div class="lang-text-en">${p.en}</div>
                    </div>
                    <div class="lang-row zh-only">
                      <span class="lang-tag zh">中</span>
                      <div class="lang-text-zh">${p.zh}</div>
                    </div>
                  </div>
                  ${optionsHtml}
                  ${subItemsHtml}
                  ${figHtml}
                </div>
                <div class="subq-solution ${isOpen ? "" : "hidden"}" id="sol-${subKey}">
                  <div class="sol-label-bar">✓ 考場滿分步驟解析 (${p.label})</div>
                  ${renderSolutionBody(p.solution)}
                </div>
              </div>
            `;
          })
          .join("");

        return `
          <article class="q-card ${isMastered ? "mastered" : ""}" id="${q.id}">
            <div class="q-card-header">
              <div>
                <div class="q-meta">
                  <span class="q-id-badge">${q.id}</span>
                  <span class="q-week-badge">${q.week}</span>
                  <span class="q-tag-badge ${q.priority === "critical" ? "critical" : ""}">${q.tag}</span>
                </div>
                <h2 class="q-title-en">${q.titleEn}</h2>
                <p class="q-title-zh">${q.titleZh}</p>
              </div>
              <button class="master-btn ${isMastered ? "done" : ""}" data-master="${q.id}">
                ${isMastered ? "✓ 已溫熟" : "標記已識"}
              </button>
            </div>
            <div class="q-card-body">
              ${partsHtml}
              <div class="tip-callout zh-only">
                <strong>💡 考場避伏貼士：</strong>${q.cantoneseTip}
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Bind events
    container.querySelectorAll("[data-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.master;
        if (state.masteredQ.has(id)) state.masteredQ.delete(id);
        else state.masteredQ.add(id);
        saveState();
        renderQuestions();
      });
    });

    container.querySelectorAll("[data-subsol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const key = btn.dataset.subsol;
        const box = document.getElementById(`sol-${key}`);
        const label = key.split("-").pop();
        if (state.openSubSolutions.has(key)) {
          state.openSubSolutions.delete(key);
          box.classList.add("hidden");
          btn.textContent = `▸ 顯示 ${label} 答案解析`;
        } else {
          state.openSubSolutions.add(key);
          box.classList.remove("hidden");
          btn.textContent = `▾ 收起 ${label} 答案`;
        }
        saveState();
      });
    });

    container.querySelectorAll("img[data-zoom]").forEach((img) => {
      img.addEventListener("click", () => openLightbox(img.src, img.alt));
    });

    renderMath(container);
  }

  // --- Render Original PPT Examples ---
  function renderPptExamples() {
    const grid = document.getElementById("pptGrid");
    const filtered = data.pptExamples.filter((item) => {
      if (pptFilter === "all") return true;
      if (pptFilter === "top6") return item.top6;
      return item.week === pptFilter;
    });

    grid.innerHTML = filtered
      .map((item) => {
        const done = state.masteredPpt.has(item.id);
        const revealed = state.revealedPpt.has(item.id);
        return `
          <div class="ppt-card ${done ? "done" : ""}">
            <div class="ppt-card-top">
              <div class="ppt-badges">
                <span class="q-week-badge">${item.week}</span>
                ${item.top6 ? '<span class="q-tag-badge critical">★ Top 6 必背</span>' : ""}
              </div>
              <button class="master-btn ${done ? "done" : ""}" data-ppt-done="${item.id}" style="padding: 4px 10px; font-size: 0.78rem;">
                ${done ? "✓ 背熟" : "標記背熟"}
              </button>
            </div>
            <h3 class="ppt-title">${item.title}</h3>
            <p class="ppt-prompt">${item.prompt}</p>
            <div class="ppt-answer-box ${revealed ? "" : "masked"}" data-ppt-reveal="${item.id}">
              ${revealed ? item.answer : "撳呢度顯示原裝標準答案"}
            </div>
          </div>
        `;
      })
      .join("");

    grid.querySelectorAll("[data-ppt-done]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.pptDone;
        if (state.masteredPpt.has(id)) state.masteredPpt.delete(id);
        else state.masteredPpt.add(id);
        saveState();
        updateProgressUI();
        renderPptExamples();
      });
    });

    grid.querySelectorAll("[data-ppt-reveal]").forEach((box) => {
      box.addEventListener("click", () => {
        const id = box.dataset.pptReveal;
        if (state.revealedPpt.has(id)) state.revealedPpt.delete(id);
        else state.revealedPpt.add(id);
        saveState();
        renderPptExamples();
      });
    });
  }

  // --- Interactive Calculators ---
  function initLabCalculators() {
    const matrixWrap = document.getElementById("matrixInputs");
    const defaultVals = [4, 10, 20, 8, 255, 12, 6, 14, 16];
    matrixWrap.innerHTML = defaultVals
      .map((v, i) => `<input type="number" class="m-cell" data-idx="${i}" value="${v}" />`)
      .join("");

    function calcMatrix() {
      const vals = [...matrixWrap.querySelectorAll(".m-cell")].map((el) => parseFloat(el.value) || 0);
      const sorted = [...vals].sort((a, b) => a - b);
      const median = sorted[4];
      const alphaTrim = sorted.slice(1, 8).reduce((a, b) => a + b, 0) / 7;
      const midpoint = (sorted[0] + sorted[8]) / 2;
      const arith = vals.reduce((a, b) => a + b, 0) / 9;

      const hasZero = vals.some((v) => v <= 0);
      const geo = hasZero ? "0（有 0 → 失效）" : Math.pow(vals.reduce((a, b) => a * b, 1), 1 / 9).toFixed(2);
      const harm = hasZero ? "除以 0 → 失效" : (9 / vals.reduce((a, b) => a + 1 / b, 0)).toFixed(2);
      const contraPos = (() => {
        const num = vals.reduce((a, b) => a + Math.pow(b, 2.5), 0);
        const den = vals.reduce((a, b) => a + Math.pow(b, 1.5), 0);
        return den === 0 ? "N/A" : (num / den).toFixed(2);
      })();

      document.getElementById("matrixResults").innerHTML = `
        <div class="res-line"><span>排序後</span><strong>[${sorted.join(", ")}]</strong></div>
        <div class="res-line"><span>Median Filter</span><strong>${median}</strong></div>
        <div class="res-line"><span>Alpha-Trimmed (d=2)</span><strong>${alphaTrim.toFixed(2)}</strong></div>
        <div class="res-line"><span>Midpoint Filter</span><strong>${midpoint.toFixed(2)}</strong></div>
        <div class="res-line"><span>Arithmetic Mean (Q=0)</span><strong>${arith.toFixed(2)}</strong></div>
        <div class="res-line"><span>Geometric Mean</span><strong>${geo}</strong></div>
        <div class="res-line"><span>Harmonic Mean (Q=-1)</span><strong>${harm}</strong></div>
        <div class="res-line"><span>Contraharmonic (Q=+1.5)</span><strong>${contraPos}</strong></div>
      `;
    }

    matrixWrap.addEventListener("input", calcMatrix);
    document.querySelectorAll("[data-matrix]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const presets = {
          b10: [4, 10, 20, 8, 255, 12, 6, 14, 16],
          ppt: [5, 16, 22, 6, 3, 18, 12, 3, 15],
          pepper: [4, 10, 20, 8, 0, 12, 6, 14, 16]
        };
        const arr = presets[btn.dataset.matrix];
        matrixWrap.querySelectorAll(".m-cell").forEach((el, i) => (el.value = arr[i]));
        calcMatrix();
      });
    });
    calcMatrix();

    const fftN = document.getElementById("fftN");
    const fftK = document.getElementById("fftK");
    function calcFft() {
      const N = Math.max(2, parseInt(fftN.value, 10) || 512);
      const K = Math.max(1, parseInt(fftK.value, 10) || 32);
      const logN = Math.log2(N);
      const direct = N * N * K * K;
      const one2D = 2 * N * N * logN;
      const fftTotal = Math.round(3 * one2D + N * N);
      document.getElementById("fftResults").innerHTML = `
        <div class="res-line"><span>log₂(N)</span><strong>${logN.toFixed(2)}</strong></div>
        <div class="res-line"><span>直接捲積 N²·K²</span><strong>${direct.toLocaleString()}</strong></div>
        <div class="res-line"><span>單次 2D FFT</span><strong>${Math.round(one2D).toLocaleString()}</strong></div>
        <div class="res-line"><span>3 次 2D FFT + N² 點乘</span><strong>${fftTotal.toLocaleString()}</strong></div>
        <div class="res-line"><span>加速倍數</span><strong>~${(direct / fftTotal).toFixed(2)}×</strong></div>
      `;
    }
    fftN.addEventListener("input", calcFft);
    fftK.addEventListener("input", calcFft);
    document.querySelectorAll("[data-fft]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [n, k] = btn.dataset.fft.split(",");
        fftN.value = n;
        fftK.value = k;
        calcFft();
      });
    });
    calcFft();

    const rP = document.getElementById("ransacP");
    const rQ = document.getElementById("ransacQ");
    const rK = document.getElementById("ransacK");
    function calcRansac() {
      const P = Math.min(0.99999, Math.max(0.001, parseFloat(rP.value) || 0.99));
      const q = Math.min(0.999, Math.max(0.01, parseFloat(rQ.value) || 0.3));
      const k = Math.max(1, parseInt(rK.value, 10) || 3);
      const qk = Math.pow(q, k);
      const S = Math.log(1 - P) / Math.log(1 - qk);
      document.getElementById("ransacResults").innerHTML = `
        <div class="res-line"><span>公式代入</span><strong>log(${(1 - P).toFixed(4)}) / log(${(1 - qk).toFixed(4)})</strong></div>
        <div class="res-line"><span>精確值 S</span><strong>${S.toFixed(2)}</strong></div>
        <div class="res-line"><span>試驗次數 (ceil)</span><strong>${Math.ceil(S)} trials</strong></div>
      `;
    }
    [rP, rQ, rK].forEach((el) => el.addEventListener("input", calcRansac));
    document.querySelectorAll("[data-ransac]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [p, q, k] = btn.dataset.ransac.split(",");
        rP.value = p;
        rQ.value = q;
        rK.value = k;
        calcRansac();
      });
    });
    calcRansac();

    const cCin = document.getElementById("cnnCin");
    const cKh = document.getElementById("cnnKh");
    const cKw = document.getElementById("cnnKw");
    const cF = document.getElementById("cnnF");
    function calcCnn() {
      const cin = Math.max(1, parseInt(cCin.value, 10) || 3);
      const kh = Math.max(1, parseInt(cKh.value, 10) || 3);
      const kw = Math.max(1, parseInt(cKw.value, 10) || 3);
      const f = Math.max(1, parseInt(cF.value, 10) || 96);
      const perFilter = kh * kw * cin;
      const totalNoBias = perFilter * f;
      document.getElementById("cnnResults").innerHTML = `
        <div class="res-line"><span>每個 Filter</span><strong>${perFilter.toLocaleString()}</strong></div>
        <div class="res-line"><span>全層（唔計 Bias）</span><strong>${totalNoBias.toLocaleString()}</strong></div>
        <div class="res-line"><span>全層（計埋 Bias）</span><strong>${(totalNoBias + f).toLocaleString()}</strong></div>
      `;
    }
    [cCin, cKh, cKw, cF].forEach((el) => el.addEventListener("input", calcCnn));
    document.querySelectorAll("[data-cnn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const [cin, kh, kw, f] = btn.dataset.cnn.split(",");
        cCin.value = cin;
        cKh.value = kh;
        cKw.value = kw;
        cF.value = f;
        calcCnn();
      });
    });
    calcCnn();
  }

  // --- Navigation & Global Events ---
  function switchView(view) {
    currentView = view;
    document.querySelectorAll(".mode-btn").forEach((b) => {
      b.classList.toggle("active", b.dataset.view === view);
    });
    document.querySelectorAll(".view-panel").forEach((p) => {
      p.classList.toggle("active", p.id === `view-${view}`);
    });
    document.getElementById("questionNavSection").style.display = view === "partb" ? "block" : "none";
  }

  function openLightbox(src, caption) {
    const lb = document.getElementById("lightbox");
    document.getElementById("lightboxImg").src = src;
    document.getElementById("lightboxCaption").textContent = caption || "";
    lb.classList.add("open");
    lb.setAttribute("aria-hidden", "false");
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    lb.classList.remove("open");
    lb.setAttribute("aria-hidden", "true");
  }

  function closeMobileSidebar() {
    document.getElementById("sidebar").classList.remove("open");
    document.getElementById("sidebarBackdrop").classList.remove("open");
  }

  function bindGlobalEvents() {
    document.querySelectorAll(".mode-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        switchView(btn.dataset.view);
        closeMobileSidebar();
      });
    });

    document.getElementById("toggleLogisticsBtn").addEventListener("click", (e) => {
      const body = document.getElementById("logisticsBody");
      const collapsed = body.classList.toggle("collapsed");
      e.target.textContent = collapsed ? "展開規則" : "收起規則";
    });

    document.getElementById("modeFocusBtn").addEventListener("click", () => {
      displayMode = "focus";
      document.getElementById("modeFocusBtn").classList.add("active");
      document.getElementById("modeListBtn").classList.remove("active");
      renderQuestions();
    });

    document.getElementById("modeListBtn").addEventListener("click", () => {
      displayMode = "list";
      document.getElementById("modeListBtn").classList.add("active");
      document.getElementById("modeFocusBtn").classList.remove("active");
      renderQuestions();
    });

    document.getElementById("prevQBtn").addEventListener("click", () => {
      if (currentQIndex > 0) {
        currentQIndex--;
        renderQuestions();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("nextQBtn").addEventListener("click", () => {
      if (currentQIndex < data.questions.length - 1) {
        currentQIndex++;
        renderQuestions();
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    });

    document.getElementById("toggleQuizModeBtn").addEventListener("click", (e) => {
      quizMode = !quizMode;
      if (quizMode) {
        state.openSubSolutions.clear();
        e.target.textContent = "👁 展開全部答案";
        e.target.classList.add("active");
      } else {
        allSubqKeys().forEach((k) => state.openSubSolutions.add(k));
        e.target.textContent = "🙈 遮住全部答案";
        e.target.classList.remove("active");
      }
      saveState();
      renderQuestions();
    });

    document.getElementById("toggleZhBtn").addEventListener("click", (e) => {
      showZh = !showZh;
      document.body.classList.toggle("hide-zh", !showZh);
      e.target.textContent = showZh ? "中英對照：開" : "只睇英文考題";
    });

    document.querySelectorAll("#pptFilters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        pptFilter = pill.dataset.pptFilter;
        document.querySelectorAll("#pptFilters .pill").forEach((p) => {
          p.classList.toggle("active", p.dataset.pptFilter === pptFilter);
        });
        renderPptExamples();
      });
    });

    document.getElementById("togglePptMaskBtn").addEventListener("click", (e) => {
      pptMaskAll = !pptMaskAll;
      if (pptMaskAll) {
        state.revealedPpt.clear();
        e.target.textContent = "👁 全部顯示答案";
        e.target.classList.add("active");
      } else {
        data.pptExamples.forEach((p) => state.revealedPpt.add(p.id));
        e.target.textContent = "🙈 全部遮住答案（抽背）";
        e.target.classList.remove("active");
      }
      saveState();
      renderPptExamples();
    });

    document.getElementById("resetProgressBtn").addEventListener("click", () => {
      if (confirm("確定重設所有溫習進度嗎？")) {
        state.masteredQ.clear();
        state.masteredPpt.clear();
        saveState();
        renderQuestions();
        renderPptExamples();
      }
    });

    document.getElementById("lightboxClose").addEventListener("click", closeLightbox);
    document.getElementById("lightbox").addEventListener("click", (e) => {
      if (e.target.id === "lightbox") closeLightbox();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeLightbox();
    });

    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.add("open");
      document.getElementById("sidebarBackdrop").classList.add("open");
    });
    document.getElementById("sidebarBackdrop").addEventListener("click", closeMobileSidebar);
  }

  window.addEventListener("DOMContentLoaded", () => {
    renderLogistics();
    renderQuestions();
    renderPptExamples();
    initLabCalculators();
    bindGlobalEvents();
    window.addEventListener("load", () => renderMath(document.body));
  });
})();
