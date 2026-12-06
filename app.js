// CISC3011 Digital Image Processing — Interactive Study App

(function () {
  const STORAGE_KEY = "cisc3011_exam_prep_v1";
  const data = window.STUDY_DATA;

  const state = loadState();
  let currentView = "partb";
  let partBFilter = "all";
  let pptFilter = "all";
  let quizMode = false; // true = hide all solutions by default
  let pptMaskAll = false;
  let showZh = true;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
      return {
        masteredQ: new Set(saved.masteredQ || []),
        masteredPpt: new Set(saved.masteredPpt || []),
        openSolutions: new Set(saved.openSolutions || data.questions.map((q) => q.id)),
        revealedPpt: new Set(saved.revealedPpt || data.pptExamples.map((p) => p.id))
      };
    } catch {
      return {
        masteredQ: new Set(),
        masteredPpt: new Set(),
        openSolutions: new Set(data.questions.map((q) => q.id)),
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
        openSolutions: [...state.openSolutions],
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

  // --- SVG Figures for Figure 2 (Masks) and Figure 3 (2D DFT Spectra) ---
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
      .map(
        (s) => `
        <div class="strategy-item">
          <strong>${s.title}</strong>
          <span>${s.detail}</span>
        </div>
      `
      )
      .join("");
  }

  // --- Update Progress Bars & Sidebar Nav ---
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
      .map((q) => {
        const done = state.masteredQ.has(q.id);
        return `
          <li class="q-nav-item ${done ? "done" : ""}">
            <a href="#${q.id}" data-jump="${q.id}">
              <span class="q-nav-dot">${done ? "✓" : ""}</span>
              <span class="q-nav-id">${q.id}</span>
              <span class="q-nav-label">${q.titleZh.split("：")[0]}</span>
            </a>
          </li>
        `;
      })
      .join("");

    navList.querySelectorAll("a[data-jump]").forEach((a) => {
      a.addEventListener("click", (e) => {
        e.preventDefault();
        const id = a.dataset.jump;
        switchView("partb");
        if (partBFilter !== "all") {
          partBFilter = "all";
          syncFilterPills();
          renderQuestions();
        }
        closeMobileSidebar();
        setTimeout(() => {
          const target = document.getElementById(id);
          if (target) target.scrollIntoView({ behavior: "smooth", block: "start" });
        }, 40);
      });
    });
  }

  // --- Render Part B Questions ---
  function renderQuestions() {
    const container = document.getElementById("questionsContainer");
    const filtered = data.questions.filter((q) => {
      if (partBFilter === "priority") return q.priority === "critical" || q.priority === "high";
      if (partBFilter === "unmastered") return !state.masteredQ.has(q.id);
      return true;
    });

    if (filtered.length === 0) {
      container.innerHTML = `
        <div class="q-card" style="padding: 36px; text-align: center; color: var(--ink-secondary);">
          🎉 呢個分類嘅題目全部溫熟晒！可以切換去「全部 10 題」或者「原裝 PPT 例題」抽背。
        </div>
      `;
      return;
    }

    container.innerHTML = filtered
      .map((q) => {
        const isMastered = state.masteredQ.has(q.id);
        const isOpen = state.openSolutions.has(q.id);
        const partsHtml = q.parts
          .map((p) => {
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
              <div class="q-part">
                <div class="q-part-en"><span class="q-part-label">${p.label}</span>${p.en}</div>
                <div class="q-part-zh">${p.zh}</div>
                ${figHtml}
              </div>
            `;
          })
          .join("");

        let tableHtml = "";
        if (q.huffmanTable) {
          tableHtml = `
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>${q.huffmanTable.headers.map((h) => `<th>${h}</th>`).join("")}</tr>
                </thead>
                <tbody>
                  ${q.huffmanTable.rows
                    .map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join("")}</tr>`)
                    .join("")}
                </tbody>
              </table>
            </div>
          `;
        }

        const solHtml = q.solution
          .map(
            (s) => `
            <div class="sol-block">
              <h4>${s.heading}</h4>
              <ul>${s.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>
            </div>
          `
          )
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
                <h3 class="q-title-en">${q.titleEn}</h3>
                <p class="q-title-zh">${q.titleZh}</p>
              </div>
              <button class="master-btn ${isMastered ? "done" : ""}" data-master="${q.id}">
                ${isMastered ? "✓ 已溫熟" : "標記已識"}
              </button>
            </div>
            <div class="q-card-body">
              ${partsHtml}
              <div class="solution-section">
                <button class="solution-toggle" data-toggle-sol="${q.id}">
                  ${isOpen ? "▾ 收起考場手寫步驟" : "▸ 顯示考場手寫滿分步驟"}
                </button>
                <div class="solution-content ${isOpen ? "" : "hidden"}" id="sol-${q.id}">
                  ${tableHtml}
                  ${solHtml}
                  <div class="tip-callout">
                    <strong>💡 中文避伏貼士：</strong>${q.cantoneseTip}
                  </div>
                </div>
              </div>
            </div>
          </article>
        `;
      })
      .join("");

    // Attach listeners
    container.querySelectorAll("[data-master]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.master;
        if (state.masteredQ.has(id)) state.masteredQ.delete(id);
        else state.masteredQ.add(id);
        saveState();
        updateProgressUI();
        renderQuestions();
      });
    });

    container.querySelectorAll("[data-toggle-sol]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const id = btn.dataset.toggleSol;
        const box = document.getElementById(`sol-${id}`);
        if (state.openSolutions.has(id)) {
          state.openSolutions.delete(id);
          box.classList.add("hidden");
          btn.textContent = "▸ 顯示考場手寫滿分步驟";
        } else {
          state.openSolutions.add(id);
          box.classList.remove("hidden");
          btn.textContent = "▾ 收起考場手寫步驟";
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

  // --- Interactive Calculators (Lab) ---
  function initLabCalculators() {
    // 1. 3x3 Matrix Calculator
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
      const geo = hasZero
        ? "0（有 0 像素 → 失效）"
        : Math.pow(vals.reduce((a, b) => a * b, 1), 1 / 9).toFixed(2);
      const harm = hasZero
        ? "除以 0 → 失效"
        : (9 / vals.reduce((a, b) => a + 1 / b, 0)).toFixed(2);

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
        <div class="res-line"><span>Contraharmonic (Q=+1.5 去黑點)</span><strong>${contraPos}</strong></div>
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

    // 2. FFT vs Direct Conv
    const fftN = document.getElementById("fftN");
    const fftK = document.getElementById("fftK");
    function calcFft() {
      const N = Math.max(2, parseInt(fftN.value, 10) || 512);
      const K = Math.max(1, parseInt(fftK.value, 10) || 32);
      const logN = Math.log2(N);
      const direct = N * N * K * K;
      const oneRow = N * logN;
      const one2D = 2 * N * oneRow;
      const fftTotal = Math.round(3 * one2D + N * N);
      const speedup = (direct / fftTotal).toFixed(2);
      document.getElementById("fftResults").innerHTML = `
        <div class="res-line"><span>log₂(N)</span><strong>${logN.toFixed(2)}</strong></div>
        <div class="res-line"><span>直接捲積 N²·K²</span><strong>${direct.toLocaleString()}</strong></div>
        <div class="res-line"><span>單次 2D FFT (2N² log₂N)</span><strong>${Math.round(one2D).toLocaleString()}</strong></div>
        <div class="res-line"><span>3 次 2D FFT + N² 點乘</span><strong>${fftTotal.toLocaleString()}</strong></div>
        <div class="res-line"><span>加速倍數</span><strong>~${speedup}×</strong></div>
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

    // 3. RANSAC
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
        <div class="res-line"><span>無條件進位試驗次數</span><strong>${Math.ceil(S)} trials</strong></div>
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

    // 4. CNN Params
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
      const totalWithBias = totalNoBias + f;
      document.getElementById("cnnResults").innerHTML = `
        <div class="res-line"><span>每個 Filter (K_h × K_w × C_in)</span><strong>${perFilter.toLocaleString()}</strong></div>
        <div class="res-line"><span>全層參數量（唔計 Bias）</span><strong>${totalNoBias.toLocaleString()}</strong></div>
        <div class="res-line"><span>全層參數量（計埋 +${f} Bias）</span><strong>${totalWithBias.toLocaleString()}</strong></div>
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

  // --- Navigation & Global Controls ---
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

  function syncFilterPills() {
    document.querySelectorAll("#partBFilters .pill").forEach((p) => {
      p.classList.toggle("active", p.dataset.filter === partBFilter);
    });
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

    document.querySelectorAll("#partBFilters .pill").forEach((pill) => {
      pill.addEventListener("click", () => {
        partBFilter = pill.dataset.filter;
        syncFilterPills();
        renderQuestions();
      });
    });

    document.getElementById("toggleQuizModeBtn").addEventListener("click", (e) => {
      quizMode = !quizMode;
      if (quizMode) {
        state.openSolutions.clear();
        e.target.textContent = "👁 展開全部答案";
        e.target.classList.add("active");
      } else {
        data.questions.forEach((q) => state.openSolutions.add(q.id));
        e.target.textContent = "🙈 自測模式：遮住全部答案";
        e.target.classList.remove("active");
      }
      saveState();
      renderQuestions();
    });

    document.getElementById("toggleZhBtn").addEventListener("click", (e) => {
      showZh = !showZh;
      document.body.classList.toggle("hide-zh", !showZh);
      e.target.textContent = showZh ? "中/英對照：開" : "只睇英文考題";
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
        updateProgressUI();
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

  // Boot
  window.addEventListener("DOMContentLoaded", () => {
    renderLogistics();
    updateProgressUI();
    renderQuestions();
    renderPptExamples();
    initLabCalculators();
    bindGlobalEvents();
    // Ensure KaTeX renders once deferred scripts finish
    window.addEventListener("load", () => renderMath(document.body));
  });
})();
