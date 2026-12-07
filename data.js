// CISC3011 Final Exam 溫習站 — 教學拆解＋題庫＋週次筆記＋英中對照

window.STUDY_DATA = {
  logistics: {
    format: [
      { label: "考試形式", value: "Closed-book（閉卷）· 90 分鐘" },
      { label: "Part A (50%)", value: "10 題不定項選擇（全對先有分）" },
      { label: "Part B (50%)", value: "4 題大題（12 + 12 + 13 + 13）" }
    ],
    zeroPointTraps: [
      "卷面 Pledge 一定要簽名（唔簽 = 0 分）",
      "最後一頁草稿紙必須連試卷一齊交（唔交 = 0 分）"
    ],
    examTips: [
      "題目有任何模糊位，開頭寫低「Assumption: ...」再繼續計，穩袋步驟分。",
      "數值題必守次序：先寫公式 → 再代入數字 → 冇計數機留低 log / 方根式都一樣有步驟分。"
    ]
  },

  // 各週極簡核心筆記（仿「溫習站」章節頁，一頁睇晒該週重點）
  weekNotes: [
    {
      id: "w7",
      tab: "W7 特徵",
      title: "Week 7 · 特徵檢測（Hough Transform & Harris Corner）",
      subtitle: "兩大核心：用投票搵直線/圓形（Hough）、用 2×2 結構矩陣 M 搵角點（Harris）。",
      blocks: [
        {
          title: "1. Hough Transform 搵直線點做？",
          steps: [
            "題目俾你幾個邊緣點 (x, y)，用直線方程 y = kx + d，改寫成參數空間：<strong>d = −x·k + y</strong>。",
            "每個點 (x, y) 都會喺 (k, d) 平面畫出一條直線。",
            "<strong>搵最多線相交嘅點 (k, d)</strong>（考場手算秘訣：先試簡單整數 k = 0, 1, −1，睇有幾多條式得出同一個 d！）。",
            "將搵到嘅 (k, d) 代返入 y = kx + d，就係原圖條直線。"
          ],
          formula: "$$x\\cos\\theta + y\\sin\\theta = \\rho \\quad (-90^\\circ < \\theta < 90^\\circ)$$",
          note: "點解轉極座標？因為垂直線斜率 k → ∞ 會爆位；極座標下每個點變成一條正弦波 (sinusoid)。去噪兩招：Thresholding + NMS。"
        },
        {
          title: "2. Harris Corner Detector 必背 3 樣嘢",
          steps: [
            "<strong>一階 Taylor 推導</strong>：I(x+u, y+v) ≈ I(x,y) + u·Iₓ + v·Iᵧ → 代入平方和整理出 E(u,v) ≈ [u v] M [u v]ᵀ。",
            "<strong>響應值 R 判斷</strong>：大正數 = Corner（兩特徵值都大）；大負數 = Edge（一大一細）；接近 0 = Flat（兩個都細）。",
            "<strong>不變性</strong>：抗平移、抗旋轉、抗亮度加減 (f+c)；<strong>唯一唔抗縮放 (Scaling)</strong>！"
          ],
          formula: "$$M = \\sum w(x,y)\\begin{bmatrix}I_x^2 & I_x I_y\\\\ I_x I_y & I_y^2\\end{bmatrix}, \\qquad R = \\det(\\bar{M}) - \\alpha(\\operatorname{trace}(\\bar{M}))^2$$",
          note: "PPT 玻璃窗建築閾值原數：R < −10000 (Edge) ｜ −10000 < R < 10000 (Flat) ｜ R > 10000 (Corner)。"
        }
      ],
      relatedB: ["B-3", "B-4"]
    },
    {
      id: "w8",
      tab: "W8 金字塔",
      title: "Week 8 · 影像金字塔、DoG ≈ LoG 與自動尺度",
      subtitle: "點解要縮細張圖（金字塔）？點解兩個高斯相減（DoG）可以代替二階微分（LoG）？",
      blocks: [
        {
          title: "1. Gaussian vs Laplacian Pyramid",
          steps: [
            "<strong>Gaussian Pyramid（低通 Low-pass）</strong>：先用 G(σ=1) 模糊 → 隔一個像素抽樣（長闊減半）→ 重複。",
            "<strong>Laplacian Pyramid（帶通 Band-pass 細節）</strong>：保存每層失去嘅細節，公式 Lᵢ = Gᵢ − expand(Gᵢ₊₁)。"
          ],
          formula: "$$L_i = G_i - \\operatorname{expand}(G_{i+1})$$"
        },
        {
          title: "2. DoG ≈ LoG 證明（必記只差 1/σ！）",
          steps: [
            "寫出 1D 高斯 g(x; σ)，對 x 微兩次得 ∂²g/∂x² = (x²/σ² − 1)·(1/σ²)·g。",
            "對 σ 微一次得 ∂g/∂σ = (x²/σ² − 1)·(1/σ)·g。",
            "兩條式對比：<strong>∂²g/∂x² = (1/σ)·(∂g/∂σ)</strong>，而 ∂g/∂σ 可以用差分 [g(x; σ) − g(x; σ+Δσ)] / Δσ 近似，即係 DoG！"
          ],
          formula: "$$\\frac{\\partial^2 g}{\\partial x^2} = \\frac{1}{\\sigma}\\frac{\\partial g}{\\partial \\sigma} \\approx c\\cdot\\left[g(x;\\sigma) - g(x;\\sigma+\\Delta\\sigma)\\right]$$",
          note: "最佳標準差比例（Fig. 10.23）：σ₁ : σ₂ ≈ 1.6 : 1。"
        },
        {
          title: "3. Harris-Laplacian 4 步自動揀尺度",
          steps: [
            "① 喺初始尺度搵 Harris 角點 (xₕ, yₕ)。",
            "② 搵令尺度歸一化拉普拉斯最大嘅尺度 tₕ = argmax |t · ∇²fᵗ(xₕ, yₕ)|（t = σ²）。",
            "③ 喺新尺度 tₕ 再用 Harris 微調角點座標 (xₕ, yₕ)。",
            "④ 重複 ② 同 ③ 直到收斂。"
          ]
        }
      ],
      relatedB: ["B-5"]
    },
    {
      id: "w9",
      tab: "W9 頻域DFT",
      title: "Week 9 · 2D DFT 頻譜、頻域濾波與 FFT 加速",
      subtitle: "考試高頻題型：睇圖認濾波器、睇頻譜估原圖、手計 512×512 FFT 乘法量。",
      blocks: [
        {
          title: "1. 睇頻譜圖 4 條鐵律",
          steps: [
            "<strong>垂直邊緣 ↔ 水平亮線</strong>（原圖邊緣方向同頻譜亮線永遠成 90° 垂直）。",
            "<strong>正放正方形 ↔ 正十字 (+)</strong>；<strong>旋轉 45° 正方形 ↔ 斜交叉 (×)</strong>（原圖轉幾多度，頻譜轉同樣角度）。",
            "<strong>實心圓形 ↔ 同心圓環</strong>（銳利圓邊造成 Ringing）。",
            "<strong>縮放相反</strong>：原圖放大 → 頻譜收縮變細；原圖縮小 → 頻譜擴張變闊。"
          ]
        },
        {
          title: "2. 4 種頻域 Mask（白 = 1 通過，黑 = 0 阻隔）",
          steps: [
            "<strong>Ideal LPF</strong>（中間白圓）：模糊，但因為硬截斷會有「一圈圈水波紋」Ringing 偽影。",
            "<strong>Ideal HPF</strong>（中間黑圓）：變黑底白邊，保留輪廓。",
            "<strong>Band Reject</strong>（黑色圓環）：擋走某個頻率帶。",
            "<strong>Notch Reject</strong>（對稱兩粒黑點）：精準清走週期性斜條紋，唔傷原圖。"
          ],
          formula: "$$H_{\\text{BLPF}}(x) = \\frac{1}{1 + (x/D)^{2n}}, \\qquad H_{\\text{BHPF}}(x) = \\frac{1}{1 + (D/x)^{2n}}$$",
          note: "Butterworth 用平滑過渡曲線解決 Ideal LPF 嘅 Ringing 問題。"
        },
        {
          title: "3. 2D FFT 捲積乘法量速算公式",
          steps: [
            "直接空間捲積：<strong>N² × K²</strong>（512² × 32² = <strong>268,435,456</strong>）。",
            "2D FFT 捲積：每條 1D FFT 要 N log₂N，一次 2D FFT 要做 N 行 + N 列 = 2N² log₂N；總共要 <strong>3 次 2D FFT</strong>（原圖、濾波器、逆變換）＋ <strong>N² 次點乘</strong>。",
            "一條式計晒：<strong>6 N² log₂N + N²</strong>（N=512 時 = <strong>14,417,920</strong>，快 ~18.6 倍！）。"
          ],
          note: "同場加映：8×8 全 1 常數圖做 2D DFT → 只有直流分量 F(0,0) = 64，其餘全部係 0！"
        }
      ],
      relatedB: ["B-1", "B-2"]
    },
    {
      id: "w10",
      tab: "W10 匹配",
      title: "Week 10 · 模板匹配、HOG / SIFT 與 RANSAC",
      subtitle: "MSE 點變相關、HOG/SIFT 維度點計、Affine 3×3 矩陣同 RANSAC 168 / 566。",
      blocks: [
        {
          title: "1. Template Matching（MSE → Area Correlation）",
          steps: [
            "展開 E[p,q] = Σ(s − t)² = Σs² + Σt² − 2Σs·t。",
            "要 E 最小 ⇔ 要相關 r[p,q] = Σs·t 最大 ⇔ 等價於同「旋轉 180° 嘅模板 t[−x, −y]」做捲積。",
            "必須先減均值（Remove mean），否則好光嘅區域乘出嚟會偏大誤中。"
          ]
        },
        {
          title: "2. HOG & SIFT 維度速記",
          steps: [
            "<strong>HOG</strong>：每 8×8 像素格計 9 個梯度方向 → 2×2 格一齊歸一化 → 輸出 <strong>[H/8 × W/8 × 9]</strong>。大細唔同用 Pyramid；重疊框用 NMS。",
            "<strong>SIFT</strong>：特徵尺度達致尺度不變；主方向旋轉坐標達致旋轉不變；16×16 窗口切 4×4 格 × 8 方向 = <strong>128 維</strong>。"
          ]
        },
        {
          title: "3. Affine（6 DoF）＋ RANSAC 試驗次數 S",
          steps: [
            "3×3 齊次仿射矩陣有 6 個自由度（保持平行線），最少需要 <strong>k = 3</strong> 對唔共線嘅點。",
            "RANSAC 4 步：隨機揀 k 對點 → 線性回歸擬合 → 轉換所有點數內點（誤差 < 1–3 px）→ 重複 S 次揀最多內點嘅模型。"
          ],
          formula: "$$S = \\frac{\\log(1 - P)}{\\log(1 - q^k)}$$",
          note: "PPT 黑板必背原數（P=0.99, q=0.3）：k=3 ⇒ S = 168；k=4 ⇒ S = 566。"
        }
      ],
      relatedB: ["B-6", "B-7"]
    },
    {
      id: "w11",
      tab: "W11 壓縮",
      title: "Week 11 · 影像壓縮、Huffman 建樹、Chroma & RLE",
      subtitle: "★ 頭號必考大題！一定要識自己由零畫 Huffman 6 符號歸約表同派 0/1 碼。",
      blocks: [
        {
          title: "1. 壓縮三步曲與評估指標",
          steps: [
            "<strong>Mapper</strong>（去時空冗餘，可逆）→ <strong>Quantizer</strong>（唯一不可逆 Lossy）→ <strong>Symbol Coder</strong>（去編碼冗餘，如 Huffman）。",
            "壓縮比 <strong>C = b / L_avg</strong>；相對冗餘度 <strong>R = 1 − 1/C</strong>。",
            "香農第一定理：任何無損編碼嘅平均碼長必定 <strong>L_avg ≥ Entropy H</strong>。"
          ],
          formula: "$$L_{\\text{avg}} = \\sum p_k l_k, \\qquad H = -\\sum p_k \\log_2 p_k$$"
        },
        {
          title: "2. Huffman 歸約 3 步口訣",
          steps: [
            "① 所有符號按機率<strong>由大到細</strong>排好。",
            "② 每輪將<strong>最底最細兩個機率相加</strong>，重新按大細插入下一欄，直到剩返 2 個數（PPT 例：0.60 同 0.40）。",
            "③ <strong>由最右欄倒推返左邊</strong>：最後兩數分別派 0 同 1；邊個數係上輪合併出嚟，就繼承佢嘅前綴再喺尾加 0 同 1。"
          ],
          note: "PPT 6 符號原例答案：L_avg = 2.2 bpp、H = 2.14 bpp；4 符號 A(0.75), B(0.125), C(0.0625), D(0.0625) → A=1, B=01, C=001, D=000。"
        },
        {
          title: "3. Chroma Subsampling 62.5% & RLE",
          steps: [
            "4×4 像素原本要 16×8×3 = 384 bits；U、V 水平垂直各降 4 倍後只留 1 個 U 同 1 個 V → 16×8 + 2×8 = 144 bits → 慳 1 − 144/384 = <strong>62.5%</strong>。",
            "RLE 記連續相同值 (value, count)：二值條紋圖極勁（C = 128）；自然照片 Lena 反而變大（C = 0.98）。"
          ]
        }
      ],
      relatedB: ["B-8"]
    },
    {
      id: "w12",
      tab: "W12 色彩",
      title: "Week 12 · 色彩空間轉換（CMY / 灰階 / HSI / CIE）",
      subtitle: "記熟 3 條轉換公式，同埋點解唔同任務要轉去 HSI 或 CIELAB。",
      blocks: [
        {
          title: "1. RGB 轉換公式（輸入先正規化至 0–1）",
          steps: [
            "<strong>CMY</strong>：[C, M, Y] = [1−R, 1−G, 1−B]。",
            "<strong>加權灰階</strong>：Y = 0.299R + 0.587G + 0.114B（人眼對 550nm 黃綠最敏感，440nm 藍最唔敏感）。",
            "<strong>HSI</strong>：先計 I = (R+G+B)/3，再計 S = 1 − (3/(R+G+B))·min(R,G,B)，最後計 θ；若 B ≤ G 則 H = θ，否則 H = 360° − θ。"
          ],
          formula: "$$\\theta = \\arccos\\!\\left(\\frac{\\frac{1}{2}[(R-G)+(R-B)]}{\\sqrt{(R-G)^2 + (R-B)(G-B)}}\\right)$$"
        },
        {
          title: "2. CIE xyY、HSI vs CIELAB 應用",
          steps: [
            "<strong>CIE xyY</strong>：x = X/(X+Y+Z)，y = Y/(X+Y+Z)，z = 1−x−y，Y 代表亮度。",
            "<strong>HSI 用於亮度／直方圖增強</strong>：將亮度 I 同色調飽和度 H, S 拆開，拉光暗唔會變色。",
            "<strong>CIELAB 用於圖像上色</strong>：感知均勻，拆開明度 L 同色度 (a, b)，AI 直接由 L 預測 (a, b)。"
          ]
        }
      ],
      relatedB: ["B-9"]
    },
    {
      id: "w13",
      tab: "W13–14 去噪&CNN",
      title: "Week 13–14 · 空間去噪濾波器與深度學習（CNN / U-Net）",
      subtitle: "睇圖分 Min/Max/Median、3×3 像素手算、Contraharmonic 口訣、CNN 27/2592。",
      blocks: [
        {
          title: "1. 睇圖秒認去噪濾波器",
          steps: [
            "<strong>Min Filter</strong>：清走白點 (salt)，但把黑點 (pepper) 放大成一粒粒<strong>黑色方格</strong>。",
            "<strong>Max Filter</strong>：清走黑點 (pepper)，但把白點 (salt) 放大成一粒粒<strong>白色方格</strong>。",
            "<strong>Median Filter</strong>：黑白椒鹽一齊清走，邊緣保持清晰。"
          ]
        },
        {
          title: "2. 3×3 濾波器手算步驟",
          steps: [
            "第一步永遠係<strong>將 9 個像素由細到大排序</strong>。",
            "<strong>Median</strong> = 第 5 個數；<strong>Midpoint</strong> = (最細 + 最大)/2；<strong>Alpha-Trimmed (d=2)</strong> = 刪走頭 1 個同尾 1 個，其餘 7 個取平均。",
            "<strong>Contraharmonic 口訣</strong>：<strong>正去黑 (Q > 0)、負去白 (Q < 0)</strong>；Q = 0 變算術平均，Q = −1 變調和平均。",
            "遇到黑點 0：Geometric（連乘變 0）同 Harmonic（除以 0）全部失效！"
          ]
        },
        {
          title: "3. CNN 參數量與 U-Net",
          steps: [
            "每個 Filter 參數量 = <strong>Kₕ × K_w × C_in</strong>（3×3×3 = <strong>27</strong>）；全層 = 27 × 96 = <strong>2,592</strong>（計 Bias 先再 +96）。",
            "<strong>U-Net 強項</strong>：用 <strong>Skip Connections</strong> 將淺層高解像度特徵同深層特徵喺 channel 維度拼埋（concatenate），保留落採樣失去嘅細節。",
            "<strong>減少 Checkerboard 棋盤格偽影</strong>：上採樣用 <strong>Interpolation + Conv</strong> 代替 Transposed Conv。"
          ]
        }
      ],
      relatedB: ["B-10"]
    }
  ],

  // B-1 ~ B-10 完整題庫（附視覺格仔＋手把手點做教學＋考場英文寫法）
  questions: [
    {
      id: "B-1",
      week: "Week 9 & 13",
      tag: "仿 Midterm B-1",
      priority: "high",
      titleZh: "睇圖連線配對 ＋ 頻域濾波 Mask 識別與 Ringing 解決方案",
      titleEn: "Visual Matching & Frequency-Domain Filtering",
      parts: [
        {
          label: "(a)",
          en: "Look at Figure 1 showing four Before / After image pairs (1)–(4). Match each row to the most likely filter from [a]–[f] (two distractors will not be used).",
          zh: "睇 Figure 1 嘅 4 對鸚鵡處理前後對比圖 (1)–(4)，從以下 6 個濾波器揀出最吻合嘅選項（有 2 個干擾項唔使揀）：",
          options: [
            { key: "[a]", en: "Ideal Low-Pass Filter", zh: "理想低通" },
            { key: "[b]", en: "High-Pass Filter", zh: "高通濾波" },
            { key: "[c]", en: "Notch Reject Filter", zh: "陷波帶阻" },
            { key: "[d]", en: "Median Filter", zh: "中值濾波" },
            { key: "[e]", en: "Box / Mean Filter", zh: "均值濾波" },
            { key: "[f]", en: "Hough Transform", zh: "霍夫變換" }
          ],
          figure: {
            type: "image",
            src: "assets/figure1.png",
            caption: "Figure 1: Four Before / After image filtering pairs (1)–(4)."
          },
          walkthrough: [
            {
              title: "點樣一眼分晒 4 行？",
              type: "table",
              headers: ["行數", "正確配對", "點解？（睇圖關鍵特徵）"],
              rows: [
                ["Row (1)", "[a] Ideal Low-Pass Filter", "畫面變模糊之餘，背景有「一圈圈水波紋」(Ringing) — 只有 Ideal LPF 硬截斷先會有！"],
                ["Row (2)", "[b] High-Pass Filter", "低頻（平坦底色）全變黑，只留高頻（白色羽毛同輪廓邊緣）。"],
                ["Row (3)", "[c] Notch Reject Filter", "原圖滿布週期性斜條紋，處理後條紋消失而且鸚鵡冇變模糊。"],
                ["Row (4)", "[d] Median Filter", "原圖係黑白「椒鹽噪聲」(Salt-and-Pepper)，處理後全清兼邊緣清脆（Box filter 會變濛）。"]
              ]
            }
          ],
          examEnglish: [
            "Row (1) -> [a] Ideal Low-Pass Filter (blurring + concentric ringing artifacts).",
            "Row (2) -> [b] High-Pass Filter (black background with bright white edges).",
            "Row (3) -> [c] Notch Reject Filter (periodic diagonal stripes removed cleanly).",
            "Row (4) -> [d] Median Filter (salt-and-pepper noise removed while preserving edges)."
          ]
        },
        {
          label: "(b)",
          en: "Refer to Figure 2 showing four centered 2D frequency-domain filter masks (A)–(D) (white = 1, black = 0):",
          zh: "睇 Figure 2 嘅 4 個中心化頻域濾波 Mask (A)–(D)（白 = 1 通過，黑 = 0 阻隔）：",
          subItems: [
            { key: "(i)", en: "Identify the filter type of (A), (B), (C), (D).", zh: "寫出 (A)–(D) 嘅濾波器名稱。" },
            { key: "(ii)", en: "Which mask best produces Figure 1 Row (3) and why?", zh: "邊個 Mask 做到圖 1 第 (3) 行去斜紋效果？解釋原因。" },
            { key: "(iii)", en: "Why does Mask (A) cause the artifact in Row (1), and how does Butterworth LPF solve it? Write \\(H_{\\text{BLPF}}(x)\\).", zh: "點解 (A) 會導致水波紋偽影？Butterworth LPF 點解決？寫出公式。" }
          ],
          figure: {
            type: "masks",
            caption: "Figure 2: Centered 2D frequency-domain filter masks (A)–(D) (white = pass / 1, black = block / 0)."
          },
          walkthrough: [
            {
              title: "(i) 認圖心法：中心係低頻、外圍係高頻",
              lines: [
                "<strong>(A) Ideal LPF</strong>：中心白色圓圈 = 放行低頻、擋走高頻。",
                "<strong>(B) Ideal HPF</strong>：中心黑色圓圈 = 擋走低頻、放行高頻。",
                "<strong>(C) Band Reject Filter</strong>：黑色圓環 = 擋走特定半徑嘅一個頻帶。",
                "<strong>(D) Notch Reject Filter</strong>：對稱兩粒黑點 = 只擋走一對特定頻率。"
              ]
            },
            {
              title: "(ii) 點解 Row (3) 揀 Mask (D)？",
              lines: [
                "週期性斜條紋（正弦波）喺 2D DFT 頻譜入面，只會集中喺<strong>一對對稱亮點</strong>（方向同條紋成 90°）。",
                "Mask (D) Notch Reject 剛好將嗰兩粒亮點乘 0 清走，其餘全部放行，所以鸚鵡本身一啲都唔會變矇。"
              ]
            },
            {
              title: "(iii) Ringing 成因 ＋ Butterworth 公式",
              lines: [
                "Mask (A) 喺半徑 D 處由 1 突然垂直跌落 0（<strong>sharp / abrupt cutoff</strong>），逆變換返空間域會變成 sinc 震盪波紋（Ringing）。",
                "Butterworth LPF 改用平滑過渡曲線（由階數 n 控制陡峭度），消除硬截斷："
              ],
              formula: "$$H_{\\text{BLPF}}(x) = \\frac{1}{1 + (x/D)^{2n}}, \\qquad H_{\\text{BHPF}}(x) = \\frac{1}{1 + (D/x)^{2n}}$$"
            }
          ],
          examEnglish: [
            "(i) (A) Ideal LPF; (B) Ideal HPF; (C) Band Reject Filter; (D) Notch Reject Filter.",
            "(ii) Mask (D) Notch Reject Filter. Periodic diagonal stripes form a pair of conjugate-symmetric bright spikes in 2D DFT; Mask (D) zeros out only those noise spikes without harming image content.",
            "(iii) Mask (A) has an abrupt/sharp cutoff at radius D, causing spatial ringing artifacts. Butterworth LPF uses a smooth transition controlled by order n: H_BLPF(x) = 1 / [1 + (x/D)^(2n)]."
          ]
        }
      ],
      tip: "口訣秒殺：「水波紋模糊」= Ideal LPF；「黑底白邊」= High-Pass；「斜條紋消失」= Notch；「黑白點全清」= Median。"
    },

    {
      id: "B-2",
      week: "Week 9",
      tag: "圖題＋原裝數字",
      priority: "high",
      titleZh: "2D DFT 頻譜配對、縮放旋轉性質與 512×512 FFT 捲積加速",
      titleEn: "2D DFT Spectrum Identification & FFT Convolution Speedup",
      parts: [
        {
          label: "(a)",
          en: "Match each centered 2D DFT magnitude spectrum (I)–(IV) in Figure 3 to its binary input image (1)–(4), and state how scaling and rotating an image affect its spectrum.",
          zh: "將 Figure 3 四幅 2D DFT 頻譜圖 (I)–(IV) 配對以下 4 幅二值原圖，再講出縮放同旋轉會點影響頻譜：",
          options: [
            { key: "(1)", en: "Solid white circle", zh: "實心白色圓形" },
            { key: "(2)", en: "Upright white square", zh: "正放白色正方形" },
            { key: "(3)", en: "Vertical step edge", zh: "垂直黑白邊緣" },
            { key: "(4)", en: "Square rotated 45°", zh: "旋轉 45° 正方形" }
          ],
          figure: {
            type: "spectra",
            caption: "Figure 3: Centered 2D DFT magnitude spectra (I)–(IV) (log(1+|F(u,v)|))."
          },
          walkthrough: [
            {
              title: "點樣由原圖估頻譜？（記住「轉 90°」法則！）",
              type: "table",
              headers: ["頻譜圖", "配對原圖", "點解係佢？"],
              rows: [
                ["(I) 水平亮線", "(3) Vertical step edge", "原圖係「垂直」邊緣（左右亮度突變）→ 頻譜亮線必定係「水平」（互相垂直）。"],
                ["(II) 正十字 (+)", "(2) Upright white square", "正放正方形有垂直邊（出水平線）＋水平邊（出垂直線）→ 合成正十字。"],
                ["(III) 斜交叉 (×)", "(4) Square rotated 45°", "正方形旋轉 45°，頻譜十字跟住旋轉 45° 變成 ×。"],
                ["(IV) 同心圓環", "(1) Solid white circle", "圓形邊界喺所有方向都有銳利截斷 → 形成同心圓環 (Airy pattern)。"]
              ]
            },
            {
              title: "縮放與旋轉兩條性質（必寫）",
              lines: [
                "<strong>縮放（相反）</strong>：原圖放大 → 頻譜收縮變細（contracts）；原圖縮小 → 頻譜擴張變闊。",
                "<strong>旋轉（同步）</strong>：原圖旋轉角度 θ → 頻譜跟住旋轉相同角度 θ。"
              ]
            }
          ],
          examEnglish: [
            "(I) -> (3) Vertical step edge; (II) -> (2) Upright white square; (III) -> (4) Square rotated 45 deg; (IV) -> (1) Solid white circle.",
            "Scaling: Enlarging the image contracts its spectrum (and vice versa). Rotation: Rotating the image rotates its spectrum by the same angle."
          ]
        },
        {
          label: "(b)",
          en: "Write the 2D DFT Convolution Theorem. Compare the total multiplications to convolve a \\(512\\times 512\\) image with a \\(32\\times 32\\) filter using (i) Direct spatial convolution vs (ii) 2D FFT (assume 1D FFT takes \\(N\\log_2 N\\)).",
          zh: "寫出 2D DFT 捲積定理，並手算 512×512 影像配 32×32 濾波器：(i) 直接空間捲積 vs (ii) 2D FFT 各自要幾多次乘法？（PPT 原裝數字）",
          walkthrough: [
            {
              title: "Step 1 · 寫出 2D 捲積定理",
              lines: ["空間域捲積 = 頻域逐點相乘（濾波器 S 要先補零 zero-pad 到同原圖一樣大 512×512，寫作 S'）："],
              formula: "$$M * S = \\mathcal{F}^{-1}\\!\\left(\\mathcal{F}(M) \\cdot \\mathcal{F}(S')\\right)$$"
            },
            {
              title: "Step 2 · 計 (i) 直接空間捲積",
              lines: [
                "每個像素要同 32×32 濾波器逐格乘加，即 <strong>32 × 32 = 1,024 次</strong>。",
                "全張圖有 512 × 512 = 262,144 個像素，乘埋就係答案："
              ],
              formula: "$$512 \\times 512 \\times 32^2 = 262{,}144 \\times 1{,}024 = \\mathbf{268{,}435{,}456}$$",
              note: "記住個感覺：直接捲積係「二億六千八百萬」次！"
            },
            {
              title: "Step 3 · 計 (ii) 2D FFT 捲積（跟住 4 步拆，永唔會錯！）",
              lines: [
                "<strong>① 先計 log₂(512)</strong>：因為 2⁹ = 512，所以 log₂(512) = <strong>9</strong>。",
                "<strong>② 計 1 行 1D FFT</strong>：512 × 9 = <strong>4,608 次</strong> → 512 行共 512 × 4,608 = <strong>2,359,296 次</strong>。",
                "<strong>③ 計 1 次 2D FFT（可分離性：先行後列 × 2）</strong>：2 × 2,359,296 = <strong>4,718,592 次</strong>。",
                "<strong>④ 總次數 = 3 次 2D FFT（算 F(M)、F(S')、逆變換 F⁻¹）＋ 1 次頻域點乘 (512²)</strong>："
              ],
              formula: "$$3 \\times 4{,}718{,}592 + 512^2 = 14{,}155{,}776 + 262{,}144 = \\mathbf{14{,}417{,}920}$$",
              note: "快咗足足 18.6 倍！如果 Prof 改數字，記實萬能速算式：6·N²·log₂(N) + N²。"
            }
          ],
          examEnglish: [
            "Convolution Theorem: M * S = F^-1( F(M) · F(S') ), where S' is zero-padded to 512x512.",
            "(i) Direct Conv: 512 x 512 x 32^2 = 268,435,456 multiplications.",
            "(ii) 2D FFT Conv (Assumption: 1D FFT = N log2(N), log2(512) = 9): 1D/row = 512*9 = 4,608; 512 rows = 2,359,296; One 2D FFT (rows+cols) = 4,718,592; Total (3x 2D FFT + 512^2 point-wise) = 3*4,718,592 + 262,144 = 14,417,920 multiplications (~18.6x faster)."
          ]
        }
      ],
      tip: "改數熱身：256×256 配 16×16 → 直接 16,777,216；FFT = 6×256²×8 + 256² = 3,211,264。仲有 8×8 全 1 圖 2D DFT 得 F(0,0) = 64，其餘全 0！"
    },

    {
      id: "B-3",
      week: "Week 7",
      tag: "PPT 5點原例",
      priority: "high",
      titleZh: "霍夫變換：PPT 5 點手算、極座標解決垂直線與累加器去噪",
      titleEn: "Hough Transform: Parameter Space, Polar Form & Noise",
      parts: [
        {
          label: "(a)",
          en: "Given 5 image edge points: (1,0), (1,1), (2,1), (4,1), (3,2). Using \\(y = kx + d\\), write each point's \\((k, d)\\) line, find the two intersections shared by 3 lines each, and convert them back to image lines.",
          zh: "已知 PPT 原裝 5 個點：(1,0), (1,1), (2,1), (4,1), (3,2)。用 y = kx + d 寫出每點嘅 (k, d) 參數直線，搵出各有 3 條線通過嘅兩個交點，再轉返原圖直線。",
          walkthrough: [
            {
              title: "Step 1 · 將每個點 (x, y) 代入 d = −x·k + y",
              lines: [
                "點解係 d = −xk + y？只係將 y = kx + d 移項，把 k 當橫軸、d 當縱軸：",
                "• 點 (1, 0) → <strong>d = −k</strong>",
                "• 點 (1, 1) → <strong>d = −k + 1</strong>",
                "• 點 (2, 1) → <strong>d = −2k + 1</strong>",
                "• 點 (4, 1) → <strong>d = −4k + 1</strong>",
                "• 點 (3, 2) → <strong>d = −3k + 2</strong>"
              ]
            },
            {
              title: "Step 2 · 考場快速搵交點（試 k = 0 同 k = 1！）",
              lines: [
                "<strong>試代入 k = 0</strong>：5 條式嘅 d 分別係 0, <strong>1, 1, 1</strong>, 2 → 有 3 條線同時過 <strong>(k, d) = (0, 1)</strong>！",
                "<strong>試代入 k = 1</strong>：5 條式嘅 d 分別係 <strong>−1</strong>, 0, <strong>−1</strong>, −3, <strong>−1</strong> → 有 3 條線同時過 <strong>(k, d) = (1, −1)</strong>！"
              ]
            },
            {
              title: "Step 3 · 代返入 y = kx + d 還原影像直線",
              formula: "$$(k,d) = (0,1) \\Rightarrow \\mathbf{y = 1} \\qquad|\\qquad (k,d) = (1,-1) \\Rightarrow \\mathbf{y = x - 1}$$",
              note: "驗算：(1,1),(2,1),(4,1) 全部 y=1；(1,0),(2,1),(3,2) 全部滿足 y=x−1，100% 準確！"
            }
          ],
          examEnglish: [
            "Using d = -x*k + y: (1,0)=>d=-k; (1,1)=>d=-k+1; (2,1)=>d=-2k+1; (4,1)=>d=-4k+1; (3,2)=>d=-3k+2.",
            "Two intersections (3 lines each): (k,d)=(0,1) => y = 1; (k,d)=(1,-1) => y = x - 1."
          ]
        },
        {
          label: "(b)",
          en: "Why does \\(y = kx + d\\) fail for vertical lines? Write the polar representation and valid \\(\\theta\\) range.",
          zh: "點解 y = kx + d 處理唔到垂直線？寫出極座標公式同 θ 範圍。",
          walkthrough: [
            {
              title: "原因 ＋ 極座標解法",
              lines: [
                "垂直線（例如 x = 3）嘅斜率 <strong>k → ∞</strong>，電腦冇辦法開一個無限大嘅累加器陣列。",
                "改用「原點到直線嘅垂直距離 ρ」同「法線角度 θ」，就唔會有無限大問題，而每個影像點會喺 (ρ, θ) 空間變成一條<strong>正弦曲線 (sinusoid)</strong>："
              ],
              formula: "$$x\\cos\\theta + y\\sin\\theta = \\rho, \\qquad -90^\\circ < \\theta < 90^\\circ \\ ([-\\pi/2,\\ \\pi/2])$$"
            }
          ],
          examEnglish: [
            "Vertical lines have unbounded slope (k -> infinity). Polar form: x cos(theta) + y sin(theta) = rho, with -90 deg < theta < 90 deg (allowing negative rho); each point maps to a sinusoid."
          ]
        },
        {
          label: "(c)",
          en: "Why do accumulator peaks spread over a small area, and what are the two strategies to handle noise?",
          zh: "點解累加器峰值會擴散去隔離幾格？寫出 2 種去噪方法。",
          walkthrough: [
            {
              title: "成因與兩招對策",
              lines: [
                "<strong>成因</strong>：量化取整（discretization / rounding）同邊緣雜訊，令原本應該落喺同一格嘅票分散到周圍幾格。",
                "<strong>方法 1 · Thresholding（設門檻）</strong>：只保留票數大過某個門檻（例如 > 最大票數嘅 50%）嘅格。",
                "<strong>方法 2 · Non-Maximum Suppression (NMS)</strong>：只保留比周圍全部鄰居都大嘅局部最高點，其餘歸 0。"
              ]
            }
          ],
          examEnglish: [
            "Cause: Rounding/discretization spreads maxima across neighboring cells. Two strategies: (1) Thresholding (e.g. > 50% of max); (2) Non-Maximum Suppression (NMS: keep cell only if strictly greater than all neighbors, else 0)."
          ]
        }
      ],
      tip: "Circle Hough 順手記：已知半徑 r 等價於圓形模板 Convolution；未知半徑用 3D (x₀, y₀, r) 或配合邊緣方向降返 2D。"
    },

    {
      id: "B-4",
      week: "Week 7",
      tag: "必背推導",
      priority: "medium",
      titleZh: "哈里斯角點檢測：泰勒展開推導矩陣 M、特徵值分類與不變性",
      titleEn: "Harris Corner Detector: Taylor Derivation, Eigenvalues & Invariance",
      parts: [
        {
          label: "(a)",
          en: "Starting from \\(E(u,v) = \\sum w(x,y)[I(x+u,y+v) - I(x,y)]^2\\), use a first-order Taylor expansion to derive \\(E(u,v) \\approx [u, v]\\, M\\, [u, v]^T\\) and write \\(M\\) explicitly.",
          zh: "由窗口移動誤差公式 E(u,v) 出發，用一階泰勒展開推導出二次型 [u, v] M [u, v]ᵀ，並寫出結構矩陣 M。",
          walkthrough: [
            {
              title: "3 行完成推導（背熟流程穩攞滿分！）",
              lines: [
                "<strong>Step 1 · 泰勒展開</strong>：當平移 (u, v) 好細時，將 I(x+u, y+v) 展開成 <code>I(x,y) + u·Iₓ + v·Iᵧ</code>。",
                "<strong>Step 2 · 減走 I(x,y) 再展開平方</strong>：括號入面淨返 <code>(u·Iₓ + v·Iᵧ)² = u²Iₓ² + 2uv·IₓIᵧ + v²Iᵧ²</code>。",
                "<strong>Step 3 · 抽出向量 [u, v] 寫成矩陣乘法</strong>："
              ],
              formula: "$$E(u,v) \\approx \\begin{bmatrix} u & v \\end{bmatrix} M \\begin{bmatrix} u \\\\ v \\end{bmatrix}, \\qquad M = \\sum w(x,y) \\begin{bmatrix} I_x^2 & I_x I_y \\\\ I_x I_y & I_y^2 \\end{bmatrix} = \\begin{bmatrix} \\bar{A} & \\bar{C} \\\\ \\bar{C} & \\bar{B} \\end{bmatrix}$$"
            }
          ],
          examEnglish: [
            "1st-order Taylor: I(x+u,y+v) ≈ I(x,y) + u*Ix + v*Iy => E(u,v) ≈ sum w(x,y)(u*Ix + v*Iy)^2 = [u v] M [u; v], where M = sum w(x,y)[Ix^2, Ix*Iy; Ix*Iy, Iy^2]."
          ]
        },
        {
          label: "(b)",
          en: "Write the Harris response \\(R\\) using \\(\\det(\\bar{M})\\) and \\(\\operatorname{trace}(\\bar{M})\\), and classify Flat, Edge, and Corner using eigenvalues \\((\\lambda_1, \\lambda_2)\\) and \\(R\\).",
          zh: "寫出 Harris 響應函數 R，並用特徵值 (λ₁, λ₂) 同 R 分辨平坦區、邊緣同角點。",
          walkthrough: [
            {
              title: "響應公式（唔使直接求特徵值，用 det 同 trace 計更快）",
              formula: "$$R = \\det(\\bar{M}) - \\alpha(\\operatorname{trace}(\\bar{M}))^2 = \\lambda_1\\lambda_2 - \\alpha(\\lambda_1+\\lambda_2)^2 \\quad (\\alpha = 0.04\\text{–}0.06)$$"
            },
            {
              title: "三種區域對照表",
              type: "table",
              headers: ["區域", "特徵值 (λ₁, λ₂)", "R 嘅正負號（PPT 閾值）"],
              rows: [
                ["Flat 平坦區", "λ₁, λ₂ 都好細", "|R| 好細 (−10000 < R < 10000)"],
                ["Edge 邊緣", "一大一細 (λ₁ ≫ λ₂)", "R ≪ 0 大負數 (R < −10000)"],
                ["Corner 角點", "兩個都大 (λ₁ ≈ λ₂)", "R ≫ 0 大正數 (R > 10000)"]
              ]
            }
          ],
          examEnglish: [
            "R = det(M_bar) - alpha*(trace(M_bar))^2 = lambda1*lambda2 - alpha*(lambda1+lambda2)^2 (alpha=0.04-0.06).",
            "Flat: lambda1, lambda2 small => |R| small; Edge: lambda1 >> lambda2 => R << 0; Corner: lambda1, lambda2 both large => R >> 0."
          ]
        },
        {
          label: "(c)",
          en: "State whether Harris is invariant to: (i) shift, (ii) rotation, (iii) brightness offset \\(f+c\\), and (iv) scaling.",
          zh: "指出 Harris 對平移、旋轉、亮度偏移 f+c 同縮放係咪具有不變性。",
          walkthrough: [
            {
              title: "一眼記晒 4 個結果",
              lines: [
                "<strong>✓ Invariant（不變）</strong>：(i) 平移 Shift、(ii) 旋轉 Rotation（特徵值對旋轉不變）、(iii) 亮度加減 f+c（求導會消走常數 c）。",
                "<strong>✕ NOT Invariant（唔抗）</strong>：(iv) <strong>縮放 Scaling</strong>（放大後原本個角點喺固定細窗口入面會睇落似一條直邊！）。"
              ]
            }
          ],
          examEnglish: [
            "Invariant to shift, rotation, and brightness offset (f+c). NOT invariant to scaling (zooming turns a corner into an edge within a fixed window)."
          ]
        }
      ],
      tip: "參數 α 愈大 → 要求愈嚴格 → 檢測出嚟嘅角點愈少。"
    },

    {
      id: "B-5",
      week: "Week 8",
      tag: "數學證明",
      priority: "medium",
      titleZh: "高斯／拉普拉斯金字塔、DoG 近似 LoG 數學證明與 Harris-Laplacian",
      titleEn: "Image Pyramids, DoG ≈ LoG Proof & Harris-Laplacian",
      parts: [
        {
          label: "(a)",
          en: "Describe how to build a Gaussian Pyramid and write the Laplacian Pyramid formula \\(L_i\\). What frequency band does each represent?",
          zh: "講出點建構 Gaussian Pyramid，寫出 Laplacian Pyramid 公式 Lᵢ，並講出兩者代表咩頻率帶。",
          walkthrough: [
            {
              title: "建構步驟同頻率分別",
              lines: [
                "<strong>Gaussian Pyramid（低通 Low-pass）</strong>：① 用 G(σ=1) 模糊 → ② 隔一點取樣（解像度變 1/2）→ ③ 重複。",
                "<strong>Laplacian Pyramid（帶通 Band-pass 細節）</strong>：將原層減去「下一層放大返」嘅圖，拎返中間段頻率細節："
              ],
              formula: "$$L_i = G_i - \\operatorname{expand}(G_{i+1}) \\quad \\text{(or } G_i - \\operatorname{blur}(G_i)\\text{)}$$"
            }
          ],
          examEnglish: [
            "Gaussian Pyramid (low-pass): (1) Blur with G(sigma=1) -> (2) Subsample every 2nd pixel (1/2 res) -> (3) Repeat.",
            "Laplacian Pyramid (band-pass details): L_i = G_i - expand(G_{i+1})."
          ]
        },
        {
          label: "(b)",
          en: "Prove why DoG approximates LoG using 1D Gaussian \\(g(x; \\sigma)\\), and state the best standard deviation ratio.",
          zh: "用 1D 高斯核 g(x; σ) 證明點解 DoG ≈ LoG，並寫出最佳 σ 比例。",
          walkthrough: [
            {
              title: "3 步證明（核心：兩個偏導數只差一個 1/σ！）",
              lines: [
                "由 1D 高斯 \\(g(x;\\sigma) = \\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-x^2/(2\\sigma^2)}\\) 出發：",
                "<strong>① 對 x 微兩次 (LoG)</strong>：係數係 (x²/σ² − 1)·<strong>(1/σ²)</strong>·g",
                "<strong>② 對 σ 微一次</strong>：係數係 (x²/σ² − 1)·<strong>(1/σ)</strong>·g",
                "<strong>③ 對比兩式</strong>：發現 ∂²g/∂x² 只係比 ∂g/∂σ 多乘一個 1/σ，而 ∂g/∂σ 可以用差分（兩個不同 σ 嘅高斯相減 = DoG）近似："
              ],
              formula: "$$\\frac{\\partial^2 g}{\\partial x^2} = \\frac{1}{\\sigma}\\frac{\\partial g}{\\partial \\sigma} \\approx c\\cdot\\left[g(x;\\sigma) - g(x;\\sigma+\\Delta\\sigma)\\right]$$",
              note: "最佳標準差比例必背：σ₁ : σ₂ ≈ 1.6 : 1。"
            }
          ],
          examEnglish: [
            "d^2g/dx^2 = (x^2/sigma^2 - 1)*(1/sigma^2)*g; dg/dsigma = (x^2/sigma^2 - 1)*(1/sigma)*g.",
            "Thus d^2g/dx^2 = (1/sigma)*(dg/dsigma) ≈ c*[g(x; sigma) - g(x; sigma+delta_sigma)] (DoG). Best ratio: sigma1 : sigma2 ≈ 1.6 : 1."
          ]
        },
        {
          label: "(c)",
          en: "List the 4 steps of the Harris-Laplacian algorithm for automatic scale selection.",
          zh: "寫出 Harris-Laplacian 自動尺度選擇嘅 4 個步驟。",
          walkthrough: [
            {
              title: "「搵點 → 揀尺度 → 微調點 → 重複」4 步口訣",
              lines: [
                "<strong>Step 1</strong>：喺初始尺度用 Harris 搵出角點。",
                "<strong>Step 2</strong>：揀出令「尺度歸一化拉普拉斯」最大嘅特徵尺度 tₕ（其中 t = σ²）："
              ],
              formula: "$$t_h = \\arg\\max_t \\left| t \\cdot \\nabla^2 f^t(x_h, y_h) \\right|$$",
              note: "Step 3：喺尺度 tₕ 重新用 Harris 微調 (xₕ, yₕ)；Step 4：重複 Step 2 同 3 直到收斂。"
            }
          ],
          examEnglish: [
            "(1) Detect Harris corners at initial scale; (2) Find characteristic scale t_h = argmax_t |t * nabla^2 f^t(x_h, y_h)| (t=sigma^2); (3) Refine (x_h, y_h) with Harris at scale t_h; (4) Repeat steps 2 & 3 until convergence."
          ]
        }
      ],
      tip: "公式入面一定要記得乘返個 t（|t · ∇²fᵗ|），唔乘 t 就唔係尺度歸一化！"
    },

    {
      id: "B-6",
      week: "Week 10",
      tag: "推導＋特徵描述",
      priority: "medium",
      titleZh: "模板匹配 MSE 轉相關推導、HOG 行人檢測與 SIFT 128 維描述子",
      titleEn: "Template Matching Derivation, HOG & SIFT Descriptors",
      parts: [
        {
          label: "(a)",
          en: "Derive how minimizing MSE \\(E[p,q] = \\sum(s[x,y] - t[x-p,y-q])^2\\) reduces to maximizing Area Correlation, state its link to convolution, and explain why we remove the mean first.",
          zh: "推導點解最小化 MSE 等價於最大化相關 (Area Correlation)、同捲積嘅關係，以及點解要先減均值。",
          walkthrough: [
            {
              title: "一步步展開 (a − b)² = a² + b² − 2ab",
              lines: [
                "將 E[p,q] 展開，前兩項 Σ|s|² 同 Σ|t|² 當常數處理；因為第三項前面有<strong>負號 −2</strong>，所以要令 E 最細 ⇔ 要令相關項 r[p,q] 最大！",
                "對比捲積定義，發現相關其實就係將模板 <strong>旋轉 180°（t[−x, −y]）</strong> 再做捲積："
              ],
              formula: "$$E[p,q] = \\sum|s|^2 + \\sum|t|^2 - 2\\underbrace{\\sum s[x,y]\\,t[x-p,y-q]}_{r[p,q] = s[p,q] * t[-p,-q]}$$",
              note: "點解先減均值 (Remove mean)？因為影像好光嘅位像素值大，直接相乘會得出假高分（偏向光位）。"
            }
          ],
          examEnglish: [
            "E[p,q] = sum|s|^2 + sum|t|^2 - 2*sum(s[x,y]*t[x-p,y-q]) => Min E <=> Max r[p,q] = s[p,q] * t[-p,-q] (convolving s with 180-deg rotated template t[-x,-y]). Remove mean first to avoid bias toward bright regions."
          ]
        },
        {
          label: "(b)",
          en: "How does HOG map an \\([H\\times W]\\) image to \\([H/8 \\times W/8 \\times 9]\\)? How do we handle varied target sizes and overlapping boxes?",
          zh: "HOG 點樣將 [H × W] 變成 [H/8 × W/8 × 9]？點處理唔同大細嘅目標同重疊框？",
          walkthrough: [
            {
              title: "數字點嚟？睇完即明",
              lines: [
                "<strong>1) 算梯度</strong>：用 [-1, 1] 同 [-1, 1]ᵀ 計 X、Y 方向梯度。",
                "<strong>2) 切 8×8 Cell（所以長闊除以 8 → H/8 × W/8）</strong>：每個 8×8 格統計 <strong>9 個梯度方向</strong>直方圖（所以深度係 ×9）。",
                "<strong>3) 2×2 Cell Block 歸一化</strong>：抵抗光暗變化。",
                "<strong>解決大細唔同</strong>：用 Image / Feature Pyramid；<strong>解決多個重疊框</strong>：用 NMS。"
              ]
            }
          ],
          examEnglish: [
            "HOG: Compute X/Y gradients -> bin gradients in 8x8 pixel cells into 9 orientations -> normalize over 2x2 cell blocks => [H/8 x W/8 x 9]. Varied sizes -> Image/Feature Pyramid; Overlapping boxes -> NMS."
          ]
        },
        {
          label: "(c)",
          en: "How does SIFT achieve scale and rotation invariance, and why is its descriptor 128-dimensional?",
          zh: "SIFT 點樣做到尺度不變、旋轉不變？點解係 128 維？",
          walkthrough: [
            {
              title: "兩個不變性 ＋ 4×4×8 = 128",
              lines: [
                "<strong>尺度不變</strong>：喺每個關鍵點自己嘅特徵尺度（characteristic scale）抽取特徵。",
                "<strong>旋轉不變</strong>：計周圍梯度方向直方圖，搵出主方向峰值，將局部坐標轉到對齊主方向（如果有第二個強峰值，就額外開多一個關鍵點）。",
                "<strong>點解 128 維</strong>：取關鍵點周圍 16×16 窗口 → 切成 <strong>4×4 = 16 個小格</strong> → 每格統計 <strong>8 個方向</strong> → 16 × 8 = <strong>128 維</strong>。"
              ]
            }
          ],
          examEnglish: [
            "Scale invariance: extract at characteristic scale. Rotation invariance: align local coordinates to dominant peak in orientation histogram. 128-D: 16x16 window -> 4x4 subregions x 8 orientation bins = 128."
          ]
        }
      ],
      tip: "記實一對拍檔：大細唔同用 Pyramid；重疊紅框用 NMS！"
    },

    {
      id: "B-7",
      week: "Week 10",
      tag: "PPT 黑板原例",
      priority: "high",
      titleZh: "3×3 齊次仿射矩陣、RANSAC 4 步驟與試驗次數 S 計算 (168 / 566)",
      titleEn: "Affine Transformation & RANSAC Trials Calculation",
      parts: [
        {
          label: "(a)",
          en: "Write the \\(3\\times 3\\) Affine Transformation matrix in homogeneous coordinates, its DoF, preserved property, and minimum point pairs \\(k\\).",
          zh: "寫出齊次 3×3 仿射矩陣、自由度 DoF、保持嘅性質同最少點數對 k。",
          walkthrough: [
            {
              title: "記住矩陣結構：上兩行 6 個未知數，最底永遠係 0, 0, 1",
              formula: "$$\\begin{bmatrix} x' \\\\ y' \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} A_{00} & A_{01} & b_0 \\\\ A_{10} & A_{11} & b_1 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}$$",
              lines: [
                "<strong>DoF = 6</strong>（包含平移、旋轉、縮放、長闊比、錯切 shear）。",
                "<strong>保持性質</strong>：平行線變換後依然平行（Preserves parallel lines）。",
                "<strong>最少點對數 k = 3</strong>：每對點俾到 2 條方程（x' 同 y'），所以 3 對唔共線點剛剛好俾 6 條方程解 6 個未知數！"
              ]
            }
          ],
          examEnglish: [
            "Affine Matrix (6 DoF): [x'; y'; 1] = [A00, A01, b0; A10, A11, b1; 0, 0, 1][x; y; 1]. Preserves parallel lines. Requires min k = 3 non-collinear pairs (6 equations)."
          ]
        },
        {
          label: "(b)",
          en: "State the 4 steps of RANSAC to robustly estimate an affine mapping despite outliers.",
          zh: "寫出 RANSAC 喺有異常點下估計仿射變換嘅 4 步。",
          walkthrough: [
            {
              title: "「抽樣 → 擬合 → 數內點 → 重複揀最大」4 步",
              lines: [
                "<strong>Step 1</strong>：隨機抽 k 對匹配點。",
                "<strong>Step 2</strong>：用線性回歸計出呢 k 對點對應嘅變換參數。",
                "<strong>Step 3</strong>：用呢個變換去轉換所有點，數有幾多個點誤差細過門檻 ε（1–3 像素），呢啲叫 Inliers（內點）。",
                "<strong>Step 4</strong>：重複做 S 次，揀最多 Inliers 嗰組模型做最終答案。"
              ]
            }
          ],
          examEnglish: [
            "(1) Randomly pick k correspondences; (2) Fit mapping via linear regression; (3) Transform all points & count inliers (error < epsilon, 1-3 px); (4) Repeat S times and keep model with max inliers."
          ]
        },
        {
          label: "(c)",
          en: "Write the formula for required trials \\(S\\). Compute \\(S\\) for \\(P = 0.99,\\ q = 0.3\\) when (i) \\(k = 3\\) and (ii) \\(k = 4\\) (PPT original example).",
          zh: "寫出試驗次數 S 公式，並計算 P = 0.99, q = 0.3 時 (i) k = 3 同 (ii) k = 4 嘅 S（PPT 黑板原例）。",
          walkthrough: [
            {
              title: "點解條式係咁？10 秒理解唔使死背",
              lines: [
                "抽 1 次全中內點嘅機率 = <strong>qᵏ</strong> → 抽 1 次失敗機率 = <strong>1 − qᵏ</strong> → 連做 S 次全部失敗機率 = <strong>(1 − qᵏ)ˢ = 1 − P</strong> → 兩邊取 log 就得出："
              ],
              formula: "$$S = \\frac{\\log(1 - P)}{\\log(1 - q^k)}$$"
            },
            {
              title: "代入 PPT 黑板原數（P = 0.99, q = 0.3）",
              lines: [
                "<strong>(i) k = 3</strong>：先計 0.3³ = 0.027 → 1 − 0.027 = 0.973：",
                "$$S = \\frac{\\log(0.01)}{\\log(0.973)} \\approx \\mathbf{168\\text{ trials}}$$",
                "<strong>(ii) k = 4</strong>：先計 0.3⁴ = 0.0081 → 1 − 0.0081 = 0.9919：",
                "$$S = \\frac{\\log(0.01)}{\\log(0.9919)} \\approx \\mathbf{566\\text{ trials}}$$"
              ]
            }
          ],
          examEnglish: [
            "S = log(1 - P) / log(1 - q^k).",
            "(i) k=3: log(0.01) / log(1 - 0.3^3) = log(0.01) / log(0.973) ≈ 168 trials.",
            "(ii) k=4: log(0.01) / log(1 - 0.3^4) = log(0.01) / log(0.9919) ≈ 566 trials."
          ]
        }
      ],
      tip: "記實 PPT 兩個原數：168 同 566！考場冇計數機寫到 log(0.01)/log(0.973) 已經攞晒步驟分。"
    },

    {
      id: "B-8",
      week: "Week 11",
      tag: "★ 頭號必考大題",
      priority: "critical",
      titleZh: "霍夫曼 6 符號手把手建樹、Entropy / C / R、色度子採樣 62.5% 與 RLE",
      titleEn: "Huffman Coding, Entropy, Compression Ratio & Chroma Subsampling",
      parts: [
        {
          label: "(a)",
          en: "A grayscale image has 6 symbols (PPT Fig. 8.7 & 8.8): \\(a_2(0.4),\\ a_6(0.3),\\ a_1(0.1),\\ a_4(0.1),\\ a_3(0.06),\\ a_5(0.04)\\).",
          zh: "一幅灰階圖有 6 個符號（PPT 原例）：a₂(0.4), a₆(0.3), a₁(0.1), a₄(0.1), a₃(0.06), a₅(0.04)。",
          subItems: [
            { key: "(i)", en: "Perform Huffman Coding showing every source reduction & codeword.", zh: "展示每一步歸約（Source Reduction）並派發二進制編碼。" },
            { key: "(ii)", en: "Compute \\(L_{\\text{avg}}\\), write Entropy \\(H\\) (verify Shannon's 1st Theorem), and for \\(b=8\\) compute \\(C\\) and \\(R\\).", zh: "計算平均碼長 L_avg、寫出熵 H，並以 8-bit 計算壓縮比 C 同冗餘度 R。" }
          ],
          walkthrough: [
            {
              title: "Step 1 · 先排由大到細，再逐欄將「最底兩個相加」並重排（從左到右）",
              lines: [
                "<strong>初始欄</strong>：0.40, 0.30, 0.10, 0.10, <strong>0.06, 0.04</strong>（把最細 0.06 + 0.04 = <strong>0.10*</strong>）",
                "<strong>Red 1</strong>：0.40, 0.30, 0.10, <strong>0.10, 0.10*</strong>（把最細 0.10 + 0.10* = <strong>0.20*</strong>，排到 0.10 上面！）",
                "<strong>Red 2</strong>：0.40, 0.30, <strong>0.20*, 0.10</strong>（把最細 0.20* + 0.10 = <strong>0.30*</strong>）",
                "<strong>Red 3</strong>：0.40, <strong>0.30, 0.30*</strong>（把最細 0.30 + 0.30* = <strong>0.60*</strong>，排到 0.40 上面！）",
                "<strong>Red 4（終止：只剩兩個數！）</strong>：<strong>0.60*</strong> 同 <strong>0.40</strong>。"
              ]
            },
            {
              title: "Step 2 · 畫樹狀圖秒出密碼（大放左、細放右，打和原符號放左；左=0、右=1）",
              tree: `                      [1.00]  ← 由樹頂出發
                     /      \\
                   (0)      (1)
                   /          \\
               [0.60]        a2 (0.40)   ➔ 1
              /      \\
            (0)      (1)
            /          \\
        a6 (0.30)     [0.30]             ➔ a6 = 00
                     /      \\
                   (0)      (1)
                   /          \\
                [0.20]       a1 (0.10)   ➔ a1 = 011
               /      \\
             (0)      (1)
             /          \\
          a4 (0.10)    [0.10]            ➔ a4 = 0100
                      /      \\
                    (0)      (1)
                    /          \\
                a3 (0.06)    a5 (0.04)   ➔ a3 = 01010, a5 = 01011`,
              lines: [
                "<strong>放心提示</strong>：左右調轉一樣滿分！只要每次合併最細兩個、貫徹左標 0 右標 1，密碼長度同 L_avg (2.2) 必定完全一樣。"
              ]
            },
            {
              title: "Step 3 · 整理成考場標準歸約表",
              type: "huffman-table",
              headers: ["Symbol", "Prob", "Red 1", "Red 2", "Red 3", "Red 4", "Code", "Len"],
              rows: [
                ["a2", "0.40", "0.40", "0.40", "0.40", "0.60 (0)", "1", "1"],
                ["a6", "0.30", "0.30", "0.30", "0.30", "0.40 (1)", "00", "2"],
                ["a1", "0.10", "0.10", "0.20*", "0.30*", "—", "011", "3"],
                ["a4", "0.10", "0.10", "0.10", "—", "—", "0100", "4"],
                ["a3", "0.06", "0.10*", "—", "—", "—", "01010", "5"],
                ["a5", "0.04", "—", "—", "—", "—", "01011", "5"]
              ]
            },
            {
              title: "Step 4 · 代入計 L_avg、Entropy H、C 同 R",
              lines: [
                "每個符號「機率 × 碼長」再全部加埋："
              ],
              formula: "$$L_{\\text{avg}} = 0.4(1) + 0.3(2) + 0.1(3) + 0.1(4) + 0.06(5) + 0.04(5) = \\mathbf{2.2\\text{ bpp}}$$$$H = -\\sum p_k \\log_2 p_k \\approx \\mathbf{2.14\\text{ bpp}} \\quad (L_{\\text{avg}} \\ge H \\text{ 成立！})$$$$C = \\frac{8}{2.2} \\approx \\mathbf{3.64}, \\qquad R = 1 - \\frac{1}{C} = 1 - \\frac{2.2}{8} = \\mathbf{0.725\\ (72.5\\%)}$$"
            }
          ],
          examEnglish: [
            "(i) Reductions: 0.06+0.04=0.10 -> 0.10+0.10=0.20 -> 0.20+0.10=0.30 -> 0.30+0.30=0.60. Codes: a2=1, a6=00, a1=011, a4=0100, a3=01010, a5=01011. Properties: Block code, Instantaneous, Uniquely decodable.",
            "(ii) L_avg = 0.4(1)+0.3(2)+0.1(3)+0.1(4)+0.06(5)+0.04(5) = 2.2 bpp; H = -sum(p_k log2 p_k) ≈ 2.14 bpp (L_avg >= H). For b=8: C = 8/2.2 ≈ 3.64; R = 1 - 2.2/8 = 0.725 (72.5%)."
          ]
        },
        {
          label: "(b)",
          en: "Explain why chrominance (U, V) can be subsampled in a \\(4\\times 4\\) block (factor of 4 H & V) and prove it achieves a 62.5% reduction.",
          zh: "點解色度 (U, V) 可以喺 4×4 區塊做水平垂直各 4 倍降採樣？證明慳咗 62.5%。",
          walkthrough: [
            {
              title: "三行算式證明 62.5%",
              lines: [
                "<strong>原因</strong>：人眼對顏色細節（chrominance）嘅敏感度遠低過光暗（luminance），還原時用雙線性插值（bilinear interpolation）就睇唔出分別。",
                "<strong>原本容量</strong>：4×4 = 16 個像素，每個像素 3 個通道 (Y, U, V)，每通道 8 bits → 16 × 3 × 8 = <strong>384 bits</strong>。",
                "<strong>降採樣後</strong>：保留全部 16 個 Y，但整個 4×4 區只留 <strong>1 個 U 同 1 個 V</strong> → (16 + 1 + 1) × 8 = <strong>144 bits</strong>。"
              ],
              formula: "$$\\text{Reduction} = 1 - \\frac{144}{384} = \\frac{240}{384} = \\mathbf{62.5\\%}$$"
            }
          ],
          examEnglish: [
            "Human eye has lower chrominance acuity than luminance. Original = 16*8*3 = 384 bits; Subsampled = 16*8 (Y) + 2*8 (1 U, 1 V) = 144 bits => 1 - 144/384 = 62.5% reduction."
          ]
        },
        {
          label: "(c)",
          en: "Why is RLE effective on binary images but ineffective on natural images?",
          zh: "點解 RLE 對二值圖有效，但對自然照片無效？",
          walkthrough: [
            {
              title: "睇例子秒明",
              lines: [
                "RLE 將連續相同像素記成 <code>(數值, 次數)</code>，例如七個 54 變 <code>(54, 7)</code>。",
                "<strong>二值圖 / 條紋圖</strong>：大片連續純黑純白，壓縮比極高（PPT 水平條紋圖 <strong>C = 128</strong>）。",
                "<strong>自然照片</strong>：隔籬像素幾乎粒粒唔同，加埋個「次數」反而仲大過原圖（PPT Lena 圖 <strong>C = 0.98</strong>）。"
              ]
            }
          ],
          examEnglish: [
            "RLE encodes consecutive identical pixels as (value, count). Effective on binary images with long runs (e.g. stripes C=128); ineffective on natural photos with few runs where overhead increases size (e.g. Lena C=0.98)."
          ]
        }
      ],
      tip: "考場加分位：Huffman 3 大性質必寫 Block code, Instantaneous, Uniquely decodable！"
    },

    {
      id: "B-9",
      week: "Week 12",
      tag: "公式計算",
      priority: "medium",
      titleZh: "色彩空間：RGB 轉 CMY / 加權灰階 / HSI、CIE xyY 與應用優勢",
      titleEn: "Color Spaces: Conversions, Chromaticity & Applications",
      parts: [
        {
          label: "(a)",
          en: "Given normalized RGB pink \\((1.0,\\ 0.5,\\ 0.5)\\), compute (i) CMY, (ii) Weighted Grayscale, and (iii) HSI.",
          zh: "已知正規化 RGB 粉紅色 (R=1.0, G=0.5, B=0.5)，計算 (i) CMY、(ii) 加權灰階、(iii) HSI。",
          walkthrough: [
            {
              title: "(i) CMY — 用 1 減 RGB 即可",
              formula: "$$C = 1 - 1.0 = 0.0, \\quad M = 1 - 0.5 = 0.5, \\quad Y = 1 - 0.5 = 0.5 \\Rightarrow \\mathbf{(0.0,\\ 0.5,\\ 0.5)}$$"
            },
            {
              title: "(ii) Weighted Grayscale — 綠權重最高 (0.587)，藍最低 (0.114)",
              formula: "$$Y = 0.299(1.0) + 0.587(0.5) + 0.114(0.5) = 0.299 + 0.2935 + 0.057 = \\mathbf{0.6495}$$",
              note: "若用 ITU-R 係數 (0.2125R + 0.7154G + 0.072B) 則為 0.6062。"
            },
            {
              title: "(iii) HSI — 逐個代 I → S → θ → H（唔好漏最後步檢查 B ≤ G！）",
              lines: [
                "<strong>① 亮度 I</strong> = 三個數平均：(1 + 0.5 + 0.5) / 3 = <strong>2/3 ≈ 0.67</strong>。",
                "<strong>② 飽和度 S</strong> = 1 − [3 / (R+G+B)] · min(R,G,B) = 1 − (3/2)·0.5 = <strong>0.25</strong>。",
                "<strong>③ 角度 θ</strong>：分子 = 0.5×[(1−0.5)+(1−0.5)] = 0.5；分母 = √[(1−0.5)² + (1−0.5)(0.5−0.5)] = √0.25 = 0.5 → θ = arccos(0.5/0.5) = arccos(1) = <strong>0°</strong>。",
                "<strong>④ 判斷 H</strong>：因為 B (0.5) ≤ G (0.5)，所以 <strong>H = θ = 0°</strong>（若 B > G 則要計 360° − θ！）。"
              ]
            }
          ],
          examEnglish: [
            "(i) CMY = (1-R, 1-G, 1-B) = (0.0, 0.5, 0.5).",
            "(ii) Y = 0.299(1) + 0.587(0.5) + 0.114(0.5) = 0.6495.",
            "(iii) I = (1+0.5+0.5)/3 = 2/3 ≈ 0.67; S = 1 - (3/2)*0.5 = 0.25; theta = arccos(0.5/0.5) = 0 deg; since B <= G => H = 0 deg."
          ]
        },
        {
          label: "(b)",
          en: "Write CIE \\(\\text{XYZ} \\to \\text{xyY}\\) formulas and define Chromaticity, Metamerism, and Color Gamut.",
          zh: "寫出 CIE XYZ 轉 xyY 公式，並解釋 Chromaticity、Metamerism 同 Color Gamut。",
          walkthrough: [
            {
              title: "公式 ＋ 三個名詞速記表",
              formula: "$$x = \\frac{X}{X+Y+Z}, \\qquad y = \\frac{Y}{X+Y+Z}, \\qquad z = 1 - x - y \\quad (Y = \\text{luminance})$$",
              type: "table",
              headers: ["名詞", "白話意思", "考場英文關鍵字"],
              rows: [
                ["Chromaticity 色度", "撇除光暗後嘅「純色相＋飽和度」（白同灰相同）", "Hue & saturation independent of brightness"],
                ["Metamerism 同色異譜", "兩束唔同光譜，但人眼睇落一模一樣色", "Different spectra with same tristimulus values"],
                ["Color Gamut 色域", "某部顯示器／打印機出到嘅顏色範圍", "Color subset of a device (3-primary triangle)"]
              ]
            }
          ],
          examEnglish: [
            "x = X/(X+Y+Z), y = Y/(X+Y+Z), z = 1-x-y (Y = luminance).",
            "Chromaticity: hue & saturation independent of brightness. Metamerism: different spectra with same tristimulus values. Color Gamut: color subset reproducible by a device."
          ]
        },
        {
          label: "(c)",
          en: "Why is HSI preferred for intensity/histogram enhancement, and why is CIELAB used for image colorization?",
          zh: "點解亮度增強愛用 HSI，而圖像上色愛用 CIELAB？",
          walkthrough: [
            {
              title: "兩個空間點解各有所長",
              lines: [
                "<strong>HSI（亮度增強）</strong>：將亮度 I 獨立拆出嚟，只調 I 嘅對比度／直方圖，完全唔會令顏色走樣。",
                "<strong>CIELAB（圖像上色）</strong>：感知均勻，而且將黑白明度 L 同彩色通道 (a, b) 分開，上色模型只需由灰階圖 L 預測 (a, b)。"
              ]
            }
          ],
          examEnglish: [
            "HSI decouples Intensity (I) from H & S -> enhance contrast without shifting colors. CIELAB is perceptually uniform and separates Lightness (L) from chrominance (a,b) -> colorization predicts (a,b) from L."
          ]
        }
      ],
      tip: "順手記多一個名詞：Intrinsic Image Decomposition = Reflectance/Albedo（材質固有色）＋ Shading（光影明暗）。"
    },

    {
      id: "B-10",
      week: "Week 13 & 14",
      tag: "★ 圖題＋3×3手算＋CNN",
      priority: "critical",
      titleZh: "去噪睇圖辨認、3×3 濾波器手算、CNN 參數量 (27/2592) 與 U-Net",
      titleEn: "Spatial Denoising Filters (Figure 4 + 3×3 Calc) & Deep Learning",
      parts: [
        {
          label: "(a)",
          en: "Panel (a) of Figure 4 has salt-and-pepper noise, and (b), (c), (d) are outputs of three order-statistic filters. Identify each filter and state the visual clue.",
          zh: "睇 Figure 4：(a) 有椒鹽噪聲，指出 (b)、(c)、(d) 分別係邊 3 種排序統計濾波器並講出視覺特徵。",
          figure: {
            type: "image",
            src: "assets/figure4.png",
            caption: "Figure 4: Salt-and-pepper noise (a) and three spatial order-statistic filter results (b), (c), (d)."
          },
          walkthrough: [
            {
              title: "3 個結果一眼分",
              type: "table",
              headers: ["子圖", "濾波器", "點解睇得出來？"],
              rows: [
                ["(b)", "Min Filter", "每個窗口取最細值（0 最細）→ 白點消失，但每粒黑點都被「擴大」成黑色正方形！"],
                ["(c)", "Max Filter", "每個窗口取最大值（255 最大）→ 黑點消失，但每粒白點都被「擴大」成白色正方形！"],
                ["(d)", "Median Filter", "取中間值（0 同 255 排喺頭尾被忽略）→ 黑白點全清而且保留邊緣！"]
              ]
            }
          ],
          examEnglish: [
            "(b) Min Filter (removes white salt, widens black pepper into dark squares); (c) Max Filter (removes black pepper, widens white salt into bright squares); (d) Median Filter (removes both, preserves edges)."
          ]
        },
        {
          label: "(b)",
          en: "Given the 3×3 neighborhood \\(S_{xy}\\) below (center = 255):",
          zh: "已知以下 3×3 像素鄰域 S_xy（中心像素係 255 白點噪聲）：",
          matrix: {
            values: [4, 10, 20, 8, 255, 12, 6, 14, 16],
            highlightIdx: 4
          },
          subItems: [
            { key: "(i)", en: "Compute center output via Median, Alpha-Trimmed Mean (\\(d=2\\)), and Midpoint filters.", zh: "計出 Median、Alpha-Trimmed Mean (d=2) 同 Midpoint 嘅中心輸出值。" },
            { key: "(ii)", en: "If center = 0 (pepper noise), explain why Geometric & Harmonic fail, and state \\(Q\\) sign for Contraharmonic (plus \\(Q=0\\) and \\(Q=-1\\)).", zh: "若中心變 0（黑點），解釋 Geometric 同 Harmonic 點解失效，並寫出 Contraharmonic 嘅 Q 正負號同特例。" }
          ],
          walkthrough: [
            {
              title: "(i) Step 1：先將 9 個像素由細到大排隊！",
              sortedStrip: {
                values: [4, 6, 8, 10, 12, 14, 16, 20, 255],
                trimEnds: true,
                medianIdx: 4
              },
              lines: [
                "<strong>Median（中位數）</strong>：正中間第 5 個數 = <strong>12</strong>。",
                "<strong>Alpha-Trimmed Mean (d=2)</strong>：d=2 即係頭刪 d/2 = 1 個（刪 4）、尾刪 1 個（刪 255），剩低中間 7 個求平均：",
                "$$(6 + 8 + 10 + 12 + 14 + 16 + 20) / 7 = 86 / 7 \\approx \\mathbf{12.29}$$",
                "<strong>Midpoint（中點）</strong>：(最細 + 最大) / 2 = (4 + 255) / 2 = <strong>129.5</strong>（對脈衝噪聲完全失效！）。"
              ]
            },
            {
              title: "(ii) 中心變 0（黑點 Pepper）點算？",
              lines: [
                "<strong>Geometric Mean</strong> \\((\\prod g)^{1/9}\\)：入面有任何一個 0，全部乘埋變 <strong>0</strong>（黑點消唔走仲變全黑）。",
                "<strong>Harmonic Mean</strong> \\(9 / \\sum(1/g)\\)：出現 <strong>1/0 除以零</strong>，直接失效。",
                "<strong>Contraharmonic Mean</strong> \\(\\frac{\\sum g^{Q+1}}{\\sum g^Q}\\)：記口訣「<strong>正去黑 (Q > 0)、負去白 (Q < 0)</strong>」；特例：<strong>Q = 0</strong> 變算術平均，<strong>Q = −1</strong> 變調和平均。"
              ]
            }
          ],
          examEnglish: [
            "(i) Sorted: [4, 6, 8, 10, 12, 14, 16, 20, 255]. Median = 12; Alpha-Trimmed (d=2): (6+8+10+12+14+16+20)/7 = 86/7 ≈ 12.29; Midpoint = (4+255)/2 = 129.5.",
            "(ii) Geometric -> 0; Harmonic -> div-by-zero. Contraharmonic: Q > 0 for pepper (Q < 0 for salt); Q=0 -> Arithmetic Mean; Q=-1 -> Harmonic Mean."
          ]
        },
        {
          label: "(c)",
          en: "Deep Learning for DIP:",
          zh: "深度學習與影像處理：",
          subItems: [
            { key: "(i)", en: "(PPT In-Class Q) Input \\(128\\times 128\\times 3\\) passes through 96 filters of size \\(3\\times 3 \\to\\) output \\(128\\times 128\\times 96\\). Compute parameters per filter and in total.", zh: "(PPT 課堂原題) 輸入 128×128×3 過 96 個 3×3 Filter，計每個 Filter 同全層參數量。" },
            { key: "(ii)", en: "Why does U-Net outperform vanilla Encoder-Decoder, and why prefer interpolation + conv over transposed conv?", zh: "U-Net 點解勁過普通 Encoder-Decoder？上採樣點解用插值+卷積代替轉置卷積？" }
          ],
          walkthrough: [
            {
              title: "(i) CNN 參數量（唔關 128×128 事！只睇 Filter 大小同 Channel 數！）",
              lines: [
                "先寫明 <code>Assumption: Bias excluded</code>（唔計 Bias）：",
                "• <strong>每個 Filter 參數量</strong> = Kₕ × K_w × C_in = 3 × 3 × 3 = <strong>27</strong>（每個 Filter 必須穿透晒全部 3 個輸入 channel！）。",
                "• <strong>全層參數量</strong> = 27 × 96 個 Filter = <strong>2,592</strong>（如果題目話計埋 Bias 就再 +96 = 2,688）。"
              ]
            },
            {
              title: "(ii) U-Net 同去棋盤格偽影",
              lines: [
                "<strong>U-Net</strong>：加入 <strong>Skip Connections</strong>，將 Encoder 早期高解像度嘅特徵圖直接喺 channel 維度拼去（concatenate）Decoder 對應層，補返落採樣失去嘅細緻邊緣。",
                "<strong>Interpolation + Conv</strong>：比 Transposed Conv（轉置卷積）更少產生 <strong>checkerboard（棋盤格）偽影</strong>。"
              ]
            }
          ],
          examEnglish: [
            "(i) Assumption: Bias excluded. Per filter = 3*3*3 = 27. Total = 27*96 = 2,592 (with bias: +96 = 2,688).",
            "(ii) U-Net uses skip connections to concatenate early & late feature maps channel-wise, preserving fine spatial details lost in downsampling. Interpolation + Conv yields fewer checkerboard artifacts than transposed conv."
          ]
        }
      ],
      tip: "PPT 原裝 Geometric Mean 3×3 矩陣：[5,16,22; 6,3,18; 12,3,15] → 答案 8.77！可以去「計算驗算」一鍵睇結果。"
    }
  ],

  pptExamples: [
    {
      id: "ppt-1",
      week: "W7",
      top6: true,
      relatedB: "B-3",
      title: "Hough Transform 5 點求直線",
      enPrompt: "Find lines passing through edge points (1,0), (1,1), (2,1), (4,1), (3,2) using y = kx + d.",
      prompt: "PPT 原裝 5 點座標：(1,0), (1,1), (2,1), (4,1), (3,2)",
      answer: "交點 (k, d) = (0, 1) 同 (1, −1) 各過 3 條線 ⇒ y = 1 同 y = x − 1",
      steps: [
        "將每點代入 <code>d = −x·k + y</code>：<code>(1,0)→d=−k</code>；<code>(1,1)→d=−k+1</code>；<code>(2,1)→d=−2k+1</code>；<code>(4,1)→d=−4k+1</code>；<code>(3,2)→d=−3k+2</code>。",
        "試代 <strong>k = 0</strong>：三條式同時出 d = 1 → 交點 <strong>(0, 1)</strong> ⇒ <strong>y = 1</strong>。",
        "試代 <strong>k = 1</strong>：三條式同時出 d = −1 → 交點 <strong>(1, −1)</strong> ⇒ <strong>y = x − 1</strong>。"
      ]
    },
    {
      id: "ppt-2",
      week: "W7",
      top6: false,
      relatedB: "B-4",
      title: "Harris 玻璃窗建築閾值圖分類",
      enPrompt: "Classify Edges, Corners, and Flat regions of the glass-window building using Harris response R.",
      prompt: "根據 Harris 響應值 R 分辨建築物原圖嘅 Edges / Corners / Flat",
      answer: "R < −10000 (Edges) ｜ R > 10000 (Corners) ｜ −10000 < R < 10000 (Flat)",
      steps: [
        "記口訣：<strong>大正數 = Corner</strong>（λ₁, λ₂ 都大）；<strong>大負數 = Edge</strong>（一大一細）；<strong>接近 0 = Flat</strong>（兩個都細）。",
        "PPT 玻璃窗建築實例用 ±10000 做門檻。"
      ]
    },
    {
      id: "ppt-3",
      week: "W8",
      top6: false,
      relatedB: "B-5",
      title: "DoG 近似 LoG 最佳標準差比例",
      enPrompt: "What is the best standard deviation ratio (σ₁ : σ₂) for DoG to approximate LoG (Fig. 10.23)?",
      prompt: "Fig. 10.23：兩個高斯核標準差 σ₁ 與 σ₂ 嘅最佳比例",
      answer: "σ₁ : σ₂ = 1.6 : 1",
      steps: [
        "因 ∂²g/∂x² = (1/σ)·(∂g/∂σ)，兩個唔同 σ 嘅高斯相減（DoG）可近似拉普拉斯高斯（LoG）。",
        "教科書 Fig. 10.23 指出最佳比例為 <strong>1.6 : 1</strong>。"
      ]
    },
    {
      id: "ppt-4",
      week: "W9",
      top6: false,
      relatedB: "B-2",
      title: "8×8 全 1 常數圖嘅 2D DFT",
      enPrompt: "Compute the 2D DFT of an 8×8 constant image where f(x, y) = 1 everywhere.",
      prompt: "8×8 全 1 常數圖 f(x, y) = 1，求佢嘅 2D DFT 結果 F(u, v)",
      answer: "F(0, 0) = 64（所有像素總和），其餘全部為 0",
      steps: [
        "直流分量 DC component：<code>F(0, 0) = ΣΣ f(x, y) = 8 × 8 × 1 = 64</code>。",
        "因為整張圖冇任何明暗變化（冇交流高頻成分），所以其餘所有 <code>(u, v) ≠ (0, 0)</code> 嘅頻率分量全部為 <strong>0</strong>。"
      ]
    },
    {
      id: "ppt-5",
      week: "W9",
      top6: true,
      relatedB: "B-2",
      title: "2D DFT 捲積加速乘法量比較",
      enPrompt: "Compare multiplications for convolving a 512×512 image with a 32×32 filter: Direct vs 2D FFT.",
      prompt: "影像 512×512 配濾波器 32×32：直接空間捲積 vs 2D FFT 乘法總數",
      answer: "直接：268,435,456 次 ｜ 2D FFT（每行 4,608，做 3 次 2D FFT + 點乘）：14,417,920 次",
      steps: [
        "<strong>直接空間捲積</strong>：<code>512 × 512 × 32² = 262,144 × 1,024 = 268,435,456</code>。",
        "<strong>2D FFT</strong>：log₂(512) = 9 → 每行 <code>512×9 = 4,608</code> → 512 行 = <code>2,359,296</code> → 1 次 2D FFT（橫＋直 ×2）= <code>4,718,592</code>。",
        "<strong>點解 ×3（即公式 6N²log₂N + N²）</strong>：原圖 2D FFT (1) ＋ 濾波器 2D FFT (2) ＋ 逆 2D FFT (3) ＋ 頻域點乘 <code>512²</code> = <code>3×4,718,592 + 262,144 = 14,417,920</code>（快 ~18.6×）。"
      ]
    },
    {
      id: "ppt-6",
      week: "W9",
      top6: false,
      relatedB: "B-1",
      title: "2D DFT 頻譜／濾波視覺圖規律",
      enPrompt: "Match spectra (vertical edge, square, rotated square, circle) and filters (Ideal LPF/HPF, Butterworth, Notch).",
      prompt: "垂直邊緣、正方形、旋轉正方形、圓形；Ideal / Butterworth / Notch 視覺特徵",
      answer: "邊緣與頻譜亮線垂直；圓形/Ideal LPF 有 Ringing；Notch/Band Reject 去週期條紋",
      steps: [
        "垂直邊緣 → 水平亮線；正正方形 → 正十字 (+)；旋轉 45° 正方形 → 斜交叉 (×)；實心圓 → 同心圓環。",
        "原圖放大 → 頻譜收縮；原圖旋轉 → 頻譜轉相同角度。"
      ]
    },
    {
      id: "ppt-7",
      week: "W10",
      top6: false,
      relatedB: "B-6",
      title: "HOG 與 SIFT 特徵維度",
      enPrompt: "State the descriptor dimensions of HOG (8×8 cells, 9 bins) and SIFT (16×16 window).",
      prompt: "HOG 輸出維度同 SIFT 128 維描述子來源",
      answer: "HOG: [H/8 × W/8 × 9] ｜ SIFT: 4 × 4 × 8 = 128-D",
      steps: [
        "<strong>HOG</strong>：每 8×8 像素切一格（長闊各 ÷8），每格計 9 個方向直方圖 → <code>[H/8 × W/8 × 9]</code>。",
        "<strong>SIFT</strong>：16×16 窗口切 4×4 = 16 小格，每格 8 方向 → <code>4 × 4 × 8 = 128</code>。"
      ]
    },
    {
      id: "ppt-8",
      week: "W10",
      top6: true,
      relatedB: "B-7",
      title: "RANSAC 黑板原例試驗次數 S",
      enPrompt: "Compute required RANSAC trials S for P = 0.99, q = 0.3 when k = 3 and k = 4.",
      prompt: "黑板原題：P = 0.99, q = 0.3，求 k = 3 同 k = 4 嘅試驗次數 S",
      answer: "k = 3 ⇒ S = 168 ｜ k = 4 ⇒ S = 566",
      steps: [
        "套用公式：<code>S = log(1 − P) / log(1 − qᵏ)</code>，此處 <code>1 − P = 0.01</code>。",
        "<strong>k = 3</strong>：<code>0.3³ = 0.027</code> → <code>log(0.01) / log(0.973) ≈ 168</code>。",
        "<strong>k = 4</strong>：<code>0.3⁴ = 0.0081</code> → <code>log(0.01) / log(0.9919) ≈ 566</code>。"
      ]
    },
    {
      id: "ppt-9",
      week: "W11",
      top6: false,
      title: "SD 電影未壓縮容量計算（2 小時）",
      enPrompt: "Calculate uncompressed storage for a 2-hour SD movie at 30 fps, 720×480 resolution, 3 bytes/pixel.",
      prompt: "30 fps × 720 × 480 × 3 bytes/pixel，片長 2 小時未壓縮容量",
      answer: "31,104,000 bytes/sec ⇒ 2 小時約 224 GB（HD 1920×1080 > 1 TB）",
      steps: [
        "<strong>每秒數據量</strong>：<code>30 × 720 × 480 × 3 = 31,104,000 bytes/sec</code>（約 31.1 MB/s）。",
        "<strong>2 小時（7,200 秒）總容量</strong>：<code>31,104,000 × 7,200 = 223,948,800,000 bytes ≈ 224 GB</code>。",
        "所以影像壓縮（Compression）係必須嘅！"
      ]
    },
    {
      id: "ppt-10",
      week: "W11",
      top6: false,
      relatedB: "B-8",
      title: "Table 8.1 變長編碼計算 L_avg, C, R",
      enPrompt: "Given r87(0.25, 2b), r128(0.47, 1b), r186(0.25, 3b), r255(0.03, 3b), compute L_avg, C (b=8), and R.",
      prompt: "Table 8.1：r87(0.25, 2bit), r128(0.47, 1bit), r186(0.25, 3bit), r255(0.03, 3bit)",
      answer: "L_avg = 1.81 ｜ C = 8 / 1.81 = 4.42 ｜ R = 1 − 1/C = 0.77",
      steps: [
        "<strong>L_avg</strong> = <code>0.25(2) + 0.47(1) + 0.25(3) + 0.03(3) = 0.50 + 0.47 + 0.75 + 0.09 = 1.81 bits/pixel</code>。",
        "<strong>壓縮比 C</strong> = <code>8 / 1.81 ≈ 4.42</code>。",
        "<strong>冗餘度 R</strong> = <code>1 − 1/4.42 ≈ 0.77 (77%)</code>。"
      ]
    },
    {
      id: "ppt-11",
      week: "W11",
      top6: false,
      relatedB: "B-8",
      title: "Chroma Subsampling 4×4 Block 壓縮率",
      enPrompt: "In a 4×4 block, U and V are subsampled by a factor of 4 horizontally and vertically. Compute storage reduction.",
      prompt: "4×4 區塊，U、V 水平垂直各降採樣 4 倍，原 16×8×3 bits",
      answer: "壓縮後 8×16 (Y) + 8×2 (1 U, 1 V) = 144 bits ⇒ 總共減少 62.5%",
      steps: [
        "<strong>原容量</strong>：16 像素 × 3 通道 × 8 bits = <code>384 bits</code>。",
        "<strong>降採樣後</strong>：保留 16 個 Y + 只留 1 個 U 同 1 個 V = <code>16×8 + 2×8 = 144 bits</code>。",
        "<strong>減少比例</strong>：<code>1 − 144/384 = 240/384 = 62.5%</code>。"
      ]
    },
    {
      id: "ppt-12",
      week: "W11",
      top6: false,
      relatedB: "B-8",
      title: "Huffman 4 符號二元樹",
      enPrompt: "Build the Huffman code for 4 symbols: A(0.75), B(0.125), C(0.0625), D(0.0625).",
      prompt: "4 個符號：A(0.75), B(0.125), C(0.0625), D(0.0625)",
      answer: "A = 1, B = 01, C = 001, D = 000",
      tree: `            [1.0]
           /     \\
         (0)     (1)
         /         \\
      [0.25]       A (0.75)  ➔ 1
      /    \\
    (0)    (1)
    /        \\
 [0.125]     B (0.125)       ➔ 01
  /    \\
(0)    (1)
/        \\
D(0.0625) C(0.0625)          ➔ D=000, C=001`,
      steps: [
        "由最細合併：<code>C(0.0625) + D(0.0625) = 0.125</code> → <code>+ B(0.125) = 0.25</code> → <code>+ A(0.75) = 1.0</code>。",
        "由樹頂向下行（左=0、右=1），得出 <code>A=1, B=01, C=001, D=000</code>；L_avg = 1.375 bits。"
      ]
    },
    {
      id: "ppt-13",
      week: "W11",
      top6: true,
      relatedB: "B-8",
      title: "Huffman 6 符號歸約表（Fig. 8.7 & 8.8）",
      enPrompt: "Perform Huffman coding for a2(0.4), a6(0.3), a1(0.1), a4(0.1), a3(0.06), a5(0.04) and compute L_avg & H.",
      prompt: "6 個符號：a2(0.4), a6(0.3), a1(0.1), a4(0.1), a3(0.06), a5(0.04)",
      answer: "a2=1, a6=00, a1=011, a4=0100, a3=01010, a5=01011 ｜ L_avg = 2.2 bpp, H = 2.14 bpp",
      tree: `                      [1.00]
                     /      \\
                   (0)      (1)
                   /          \\
               [0.60]        a2 (0.40)   ➔ 1
              /      \\
            (0)      (1)
            /          \\
        a6 (0.30)     [0.30]             ➔ a6 = 00
                     /      \\
                   (0)      (1)
                   /          \\
                [0.20]       a1 (0.10)   ➔ a1 = 011
               /      \\
             (0)      (1)
             /          \\
          a4 (0.10)    [0.10]            ➔ a4 = 0100
                      /      \\
                    (0)      (1)
                    /          \\
                a3 (0.06)    a5 (0.04)   ➔ a3 = 01010, a5 = 01011`,
      steps: [
        "每次合併最細兩個：<code>0.06+0.04=0.10</code> → <code>0.10+0.10=0.20</code> → <code>0.20+0.10=0.30</code> → <code>0.30+0.30=0.60</code>。",
        "由樹頂向下讀（左=0、右=1；左右調轉一樣滿分！）。",
        "<code>L_avg = 0.4(1)+0.3(2)+0.1(3)+0.1(4)+0.06(5)+0.04(5) = 2.2 bpp</code>；Entropy <code>H ≈ 2.14 bpp</code>。"
      ]
    },
    {
      id: "ppt-14",
      week: "W11",
      top6: false,
      relatedB: "B-8",
      title: "RLE 編碼例子與效果對比",
      enPrompt: "Encode 17 23 54 54 54 54 54 54 54 22 11 with RLE, and compare compression ratio on Lena vs horizontal stripes.",
      prompt: "數列：17 23 54 54 54 54 54 54 54 22 11；對比 Lena 自然圖 vs 條紋圖",
      answer: "輸出：17 23 (54,7) 22 11 ｜ Lena 自然圖 C = 0.98（變大）｜ 水平條紋圖 C = 128",
      steps: [
        "數清楚連續 7 個 54 → 壓成 <code>(54, 7)</code>，其餘唔連續嘅照抄。",
        "自然照片幾乎冇連續相同像素，計埋次數反而變大（C = 0.98 < 1）；二值條紋圖壓縮率極高（C = 128）。"
      ]
    },
    {
      id: "ppt-15",
      week: "W13",
      top6: true,
      relatedB: "B-10",
      title: "3×3 Geometric Mean Filter 手算",
      enPrompt: "Compute the Geometric Mean Filter output for the 3×3 neighborhood [5, 16, 22; 6, 3, 18; 12, 3, 15].",
      prompt: "PPT 原裝 3×3 矩陣手算幾何平均濾波器（Geometric Mean）：",
      matrix: { values: [5, 16, 22, 6, 3, 18, 12, 3, 15], highlightIdx: 4 },
      answer: "(5 × 16 × 22 × 6 × 3 × 18 × 12 × 3 × 15)^(1/9) = 8.77",
      steps: [
        "公式：<code>ĝ = (∏ g(s, t))^(1 / mn)</code>，此處 3×3 即 <code>mn = 9</code>。",
        "9 個數全乘埋：<code>5 × 16 × 22 × 6 × 3 × 18 × 12 × 3 × 15 = 307,929,600</code>。",
        "開 9 次方：<code>(307,929,600)^(1/9) ≈ 8.77</code>（考場冇計數機留低 1/9 次方已經滿步驟分，記埋原數 <strong>8.77</strong> 更穩！）。"
      ]
    },
    {
      id: "ppt-16",
      week: "W13",
      top6: true,
      relatedB: "B-10",
      title: "CNN Filter 參數量課堂原題",
      enPrompt: "Input 128×128×3 passes through 96 filters of size 3×3 -> output 128×128×96. Find params per filter and in total.",
      prompt: "輸入 128×128×3，96 個 3×3 Filter，輸出 128×128×96",
      answer: "每個 Filter = 27 個參數 (3×3×3) ｜ 全層 = 2,592 個參數 (27×96)",
      steps: [
        "先寫明 <code>Assumption: Bias excluded</code>（注意：同輸入長闊 128×128 完全無關！）。",
        "<strong>每個 Filter</strong> = <code>K_h × K_w × C_in = 3 × 3 × 3 = 27</code>。",
        "<strong>全層總參數</strong> = <code>27 × 96 = 2,592</code>（若計埋 Bias 則 +96 = 2,688）。"
      ]
    }
  ],

  // 英中對照速查表（防考場睇唔明英文題目關鍵字！）
  glossary: [
    { week: "W7", en: "Accumulator array", zh: "累加器陣列（Hough 投票箱）" },
    { week: "W7", en: "Sinusoid", zh: "正弦曲線（極座標下每點對應一條波）" },
    { week: "W7", en: "Non-Maximum Suppression (NMS)", zh: "非極大值抑制（只留局部最高點，清走重疊框／雜點）" },
    { week: "W7", en: "Structure tensor / Matrix M", zh: "結構矩陣 M（Harris 角點用）" },
    { week: "W7", en: "Eigenvalues (λ₁, λ₂)", zh: "特徵值（兩個都大 = 角點；一大一細 = 邊緣）" },
    { week: "W8", en: "Gaussian / Laplacian Pyramid", zh: "高斯金字塔（低通）／ 拉普拉斯金字塔（帶通細節）" },
    { week: "W8", en: "DoG / LoG", zh: "高斯差分 / 高斯拉普拉斯" },
    { week: "W8", en: "Characteristic scale", zh: "特徵尺度（自動揀出最夾目標大細嘅尺度）" },
    { week: "W9", en: "Centered 2D DFT magnitude spectrum", zh: "中心化二維傅立葉幅值頻譜（低頻喺正中間）" },
    { week: "W9", en: "DC component F(0,0)", zh: "直流分量（等於全圖像素總和）" },
    { week: "W9", en: "Ringing artifacts", zh: "振鈴偽影（Ideal LPF 硬截斷造成嘅一圈圈水波紋）" },
    { week: "W9", en: "Notch / Band Reject Filter", zh: "陷波濾波器（點狀阻隔）／ 帶阻濾波器（環狀阻隔）" },
    { week: "W9", en: "Conjugate-symmetric spikes", zh: "共軛對稱亮點（週期條紋喺頻譜嘅表現）" },
    { week: "W9", en: "Zero-padding", zh: "補零（令濾波器同影像一樣大，做頻域點乘）" },
    { week: "W10", en: "Area Correlation", zh: "區域相關（等價於旋轉 180° 模板再捲積）" },
    { week: "W10", en: "Homogeneous coordinates", zh: "齊次座標（2D 點加個 1 變 3 維，方便寫 3×3 仿射矩陣）" },
    { week: "W10", en: "Inliers / Outliers", zh: "內點（啱模型嘅好點）／ 異常點（干擾雜點）" },
    { week: "W11", en: "Source reduction", zh: "信源歸約（Huffman 每步合併最細兩個機率）" },
    { week: "W11", en: "Instantaneous / Prefix-free code", zh: "即時碼／前綴碼（冇任何碼係另一個碼嘅開頭）" },
    { week: "W11", en: "Entropy H", zh: "資訊熵（理論最小平均碼長下限）" },
    { week: "W11", en: "Chrominance acuity", zh: "色度敏感度（人眼對色度冇光暗咁敏感）" },
    { week: "W11", en: "Run-Length Encoding (RLE)", zh: "遊程編碼（記連續相同像素嘅「數值＋次數」）" },
    { week: "W12", en: "Chromaticity", zh: "色度（撇除光暗嘅色調與飽和度）" },
    { week: "W12", en: "Metamerism", zh: "同色異譜（唔同光譜但人眼睇落同色）" },
    { week: "W12", en: "Color Gamut", zh: "色域（裝置能顯示嘅顏色範圍）" },
    { week: "W12", en: "Perceptually uniform", zh: "感知均勻（CIELAB 距離等於人眼覺得嘅色差）" },
    { week: "W13", en: "Order-statistic filter", zh: "排序統計濾波器（先排序再取 Median / Min / Max / Alpha-Trimmed）" },
    { week: "W13", en: "Salt-and-pepper / Impulse noise", zh: "椒鹽噪聲／脈衝噪聲（純白 255 同純黑 0 雜點）" },
    { week: "W14", en: "Skip connections", zh: "跳躍連接（U-Net 拼合淺層同深層特徵）" },
    { week: "W14", en: "Checkerboard artifacts", zh: "棋盤格偽影（Transposed Conv 上採樣常見缺陷）" }
  ]
};
