// CISC3011 Digital Image Processing — Structured Bilingual Exam Study Data

window.STUDY_DATA = {
  logistics: {
    format: [
      { label: "考試形式", value: "Closed-book · 90 分鐘" },
      { label: "Part A (50%)", value: "10 題不定項選擇（全中先有分）" },
      { label: "Part B (50%)", value: "4 題大題（12 + 12 + 13 + 13）" }
    ],
    zeroPointTraps: [
      "卷面 Pledge 一定要簽名（唔簽 = 0 分）",
      "最後一頁草稿紙必須連試卷一齊交（唔交 = 0 分）"
    ],
    examTips: [
      "有唔確定嘅地方，開頭寫「Assumption: ...」再解，穩攞邏輯分。",
      "數值題一定「先寫公式 → 再代入數字」，冇計數機留低 log / 方根式都可袋步驟分！"
    ],
    strategies: [
      {
        title: "1. 必背原數＋做法（3 分鐘秒殺）",
        detail: "Prof 鍾意似 Midterm B-3 咁照搬 PPT 例題：Hough 5 點、512×512 FFT、RANSAC 168/566、Huffman 6 符號、3×3 Geometric Mean 8.77、CNN 27/2592。"
      },
      {
        title: "2. 逐題自測＋改數驗收",
        detail: "用「自測模式」遮住每小題答案自己試答，再用「改數計算器」試新數字。"
      }
    ]
  },

  questions: [
    {
      id: "B-1",
      week: "Week 9 & 13",
      tag: "仿 Midterm B-1",
      priority: "high",
      titleEn: "Visual Matching & Frequency-Domain Filtering",
      titleZh: "睇圖連線配對 ＋ 頻域濾波 Mask 識別與 Ringing 解決方案",
      parts: [
        {
          label: "(a)",
          en: "Look at Figure 1 showing four Before / After image pairs (1)–(4). Match each row to the most likely filter below (two distractors will not be used).",
          zh: "睇 Figure 1 嘅 4 對鸚鵡「處理前／後」對比圖 (1)–(4)，從下面 6 個濾波器選項配對最吻合嘅效果（有 2 個干擾項唔使揀）。",
          options: [
            { key: "[a]", en: "Ideal Low-Pass Filter", zh: "理想低通濾波器" },
            { key: "[b]", en: "High-Pass Filter", zh: "高通濾波器" },
            { key: "[c]", en: "Notch Reject Filter", zh: "陷波帶阻濾波器" },
            { key: "[d]", en: "Median Filter", zh: "中值濾波器" },
            { key: "[e]", en: "Box / Mean Filter", zh: "均值濾波器（干擾項）" },
            { key: "[f]", en: "Hough Transform", zh: "霍夫變換（干擾項）" }
          ],
          figure: {
            type: "image",
            src: "assets/figure1.png",
            caption: "Figure 1: Four Before / After image filtering pairs (1)–(4)."
          },
          solution: {
            type: "match-table",
            headers: ["對比圖", "正確選項", "考場必寫視覺線索 (Visual Clue)"],
            rows: [
              ["Row (1)", "[a] Ideal Low-Pass Filter", "畫面模糊 ＋ 一圈圈水波紋偽影 (Blur + concentric ringing)"],
              ["Row (2)", "[b] High-Pass Filter", "全黑背景 ＋ 白色輪廓邊緣 (Black bg, bright white edges)"],
              ["Row (3)", "[c] Notch Reject Filter", "斜向週期性條紋被清走，主體保持清晰 (Periodic diagonal stripes removed)"],
              ["Row (4)", "[d] Median Filter", "黑白椒鹽噪聲全清，邊緣依然銳利 (Salt-and-pepper cleanly removed)"]
            ]
          }
        },
        {
          label: "(b)",
          en: "Refer to Figure 2 showing four centered 2D frequency-domain filter masks (A)–(D) (white = 1 / pass, black = 0 / block):",
          zh: "睇 Figure 2 嘅 4 個中心化 2D 頻域濾波 Mask (A)–(D)（白色 = 1 通過，黑色 = 0 阻隔）：",
          subItems: [
            {
              key: "(i)",
              en: "Identify the filter type of (A), (B), (C), (D).",
              zh: "寫出 (A)、(B)、(C)、(D) 各自嘅濾波器名稱。"
            },
            {
              key: "(ii)",
              en: "Which mask best produces Figure 1 Row (3) and why?",
              zh: "邊一個 Mask 最能做到 Figure 1 第 (3) 行嘅去斜條紋效果？解釋原因。"
            },
            {
              key: "(iii)",
              en: "Why does Mask (A) cause the artifact in Figure 1 Row (1), and how does Butterworth LPF solve it? Write \\(H_{\\text{BLPF}}(x)\\).",
              zh: "解釋點解 Mask (A) 會導致圖 1 第 (1) 行嘅波紋偽影，並寫出 Butterworth LPF 點解決及公式。"
            }
          ],
          figure: {
            type: "masks",
            caption: "Figure 2: Centered 2D frequency-domain filter masks (A)–(D) (white = 1, black = 0)."
          },
          solution: {
            type: "steps",
            items: [
              {
                badge: "(i) Mask 名稱",
                en: "(A) Ideal LPF · (B) Ideal HPF · (C) Band Reject Filter · (D) Notch Reject Filter",
                zh: "記法：中心白 = 低頻通過 (LPF)；中心黑 = 擋低頻 (HPF)；黑圓環 = 帶阻 (Band Reject)；對稱兩黑點 = 陷波 (Notch Reject)。"
              },
              {
                badge: "(ii) Row (3) 最佳 Mask",
                en: "Mask (D) Notch Reject Filter. Periodic diagonal stripes produce a pair of conjugate-symmetric bright spikes in 2D DFT (perpendicular to the stripe direction). Mask (D) zeros out only those spikes without hurting image content.",
                zh: "週期性斜條紋喺頻譜度係「一對對稱亮點」，Notch 精準打走呢兩粒點就唔會傷到原圖細節。"
              },
              {
                badge: "(iii) Ringing 成因 & Butterworth 解法",
                en: "Mask (A) has an abrupt/sharp cutoff at radius \\(D\\), causing spatial ringing artifacts. Butterworth LPF replaces it with a smooth transition controlled by order \\(n\\):",
                formula: "$$H_{\\text{BLPF}}(x) = \\frac{1}{1 + (x/D)^{2n}} \\qquad \\text{HPF: } H_{\\text{BHPF}}(x) = \\frac{1}{1 + (D/x)^{2n}}$$",
                zh: "Ideal LPF 邊界切得太硬（sharp cutoff）→ 空間域變成 sinc 波紋。Butterworth 用平滑過渡曲線解決。"
              }
            ]
          }
        }
      ],
      cantoneseTip: "睇圖秒認口訣：「一圈圈水波紋模糊」= Ideal LPF；「黑底白邊」= High-Pass；「斜條紋消失」= Notch / Band Reject；「黑白點全清兼清脆」= Median！"
    },

    {
      id: "B-2",
      week: "Week 9",
      tag: "圖題＋原裝數字",
      priority: "high",
      titleEn: "2D DFT Spectrum Identification & FFT Convolution Speedup",
      titleZh: "2D DFT 頻譜配對、縮放旋轉性質與 512×512 FFT 捲積加速計算",
      parts: [
        {
          label: "(a)",
          en: "Look at Figure 3 showing four centered 2D DFT magnitude spectra (I)–(IV) (\\(\\log(1 + |F(u,v)|)\\)). Match each spectrum to its binary input image below, and state how scaling and rotating an image affect its spectrum.",
          zh: "睇 Figure 3 嘅 4 幅 2D DFT 頻譜圖 (I)–(IV)，配對下面 4 種二值原圖；並說明圖像「縮放」同「旋轉」對頻譜嘅影響。",
          options: [
            { key: "(1)", en: "Solid white circle", zh: "實心白色圓形" },
            { key: "(2)", en: "Upright white square", zh: "正放白色正方形" },
            { key: "(3)", en: "Vertical black-and-white step edge", zh: "垂直黑白階梯邊緣" },
            { key: "(4)", en: "White square rotated by 45°", zh: "旋轉 45° 白色正方形" }
          ],
          figure: {
            type: "spectra",
            caption: "Figure 3: Centered 2D DFT magnitude spectra (I)–(IV)."
          },
          solution: {
            type: "match-table",
            headers: ["頻譜圖", "對應原圖", "原理 (Exam Key Point)"],
            rows: [
              ["(I) 水平亮線", "(3) Vertical step edge", "邊緣方向與頻譜亮線互相垂直 (Perpendicular)"],
              ["(II) 正十字 (+)", "(2) Upright white square", "有垂直＋水平邊，形成水平＋垂直兩條亮線"],
              ["(III) 斜交叉 (×)", "(4) Square rotated 45°", "圖像旋轉 θ，頻譜跟住旋轉相同角度 θ"],
              ["(IV) 同心圓環", "(1) Solid white circle", "銳利圓形截斷產生圓形 Ringing / Airy 圖案"]
            ],
            extraNote: "<strong>縮放與旋轉性質</strong>：Enlarging image → spectrum <strong>contracts</strong> (放大變窄、縮小變闊)；Rotating image → spectrum <strong>rotates by the same angle</strong>."
          }
        },
        {
          label: "(b)",
          en: "Write the 2D DFT Convolution Theorem. Compare the total multiplications to convolve a \\(512 \\times 512\\) image with a \\(32 \\times 32\\) filter (PPT Original Example; assume 1D FFT of length \\(N\\) takes \\(N \\log_2 N\\) multiplications):",
          zh: "寫出 2D DFT 捲積定理，並計算 512×512 影像與 32×32 濾波器捲積所需嘅乘法總次數（PPT 原裝數字）：",
          subItems: [
            {
              key: "(i)",
              en: "Direct spatial convolution",
              zh: "直接空間域捲積"
            },
            {
              key: "(ii)",
              en: "2D Fast DFT (FFT) convolution",
              zh: "使用 2D FFT 頻域捲積"
            }
          ],
          solution: {
            type: "steps",
            items: [
              {
                badge: "Step 1 · 捲積定理",
                en: "Convolution in spatial domain equals point-wise multiplication in frequency domain (\\(S'\\) is \\(S\\) zero-padded to \\(512 \\times 512\\)):",
                formula: "$$M * S = \\mathcal{F}^{-1}\\!\\left(\\mathcal{F}(M) \\cdot \\mathcal{F}(S')\\right)$$"
              },
              {
                badge: "Step 2 · (i) 直接空間捲積",
                en: "Each pixel needs \\(32^2 = 1{,}024\\) multiplications across \\(512 \\times 512\\) pixels:",
                formula: "$$512 \\times 512 \\times 32^2 = 262{,}144 \\times 1{,}024 = \\mathbf{268{,}435{,}456}\\text{ mults}$$"
              },
              {
                badge: "Step 3 · (ii) 2D FFT 捲積",
                en: "Assumption: 1D FFT = \\(N \\log_2 N\\), \\(\\log_2 512 = 9\\).<br>• 1 row = \\(512 \\times 9 = 4{,}608\\) → 512 rows = \\(2{,}359{,}296\\)<br>• One 2D FFT (rows + cols) = \\(2 \\times 2{,}359{,}296 = 4{,}718{,}592\\)<br>• Total = <strong>3 × 2D FFTs</strong> (\\(M, S', \\mathcal{F}^{-1}\\)) + \\(512^2\\) point-wise mults:",
                formula: "$$3 \\times 4{,}718{,}592 + 262{,}144 = \\mathbf{14{,}417{,}920}\\text{ mults} \\quad (\\approx 18.6\\times \\text{ faster!})$$",
                zh: "速算公式：\\(6 N^2 \\log_2 N + N^2\\)！記實 3 次 2D FFT 唔好漏咗最後一次 Inverse FFT。"
              }
            ]
          }
        }
      ],
      cantoneseTip: "改數熱身：如果 Prof 改成 256×256 配 16×16 → 直接 = 16,777,216；FFT = 6×256²×8 + 256² = 3,211,264。另外 8×8 全 1 常數圖 2D DFT 得 F(0,0) = 64，其餘全 0！"
    },

    {
      id: "B-3",
      week: "Week 7",
      tag: "PPT 5點原例",
      priority: "high",
      titleEn: "Hough Transform: Parameter Space, Polar Form & Noise",
      titleZh: "霍夫變換：PPT 5 點原例手算、極座標解決垂直線與累加器去噪",
      parts: [
        {
          label: "(a)",
          en: "Given 5 image edge points: \\((1,0),\\ (1,1),\\ (2,1),\\ (4,1),\\ (3,2)\\) (PPT original example). Using \\(y = kx + d\\), write the corresponding \\((k, d)\\) parameter-space line for each point, find the two intersections shared by 3 lines each, and convert them back to image-space lines.",
          zh: "已知 PPT 原裝 5 個邊緣點 (1,0), (1,1), (2,1), (4,1), (3,2)。用 y = kx + d 寫出每點對應嘅 (k, d) 參數空間直線，搵出各有 3 條線相交嘅兩個交點，再轉返原圖直線方程。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "Step 1 · 寫出 5 條參數直線",
                en: "Map each point \\((x, y)\\) via \\(d = -xk + y\\):",
                formula: "$$(1,0) \\Rightarrow d = -k \\quad|\\quad (1,1) \\Rightarrow d = -k+1 \\quad|\\quad (2,1) \\Rightarrow d = -2k+1$$$$(4,1) \\Rightarrow d = -4k+1 \\quad|\\quad (3,2) \\Rightarrow d = -3k+2$$"
              },
              {
                badge: "Step 2 · 搵出 3 線交點 → 轉返影像直線",
                en: "• Intersection 1: \\((k, d) = (0, 1)\\) shared by \\((1,1), (2,1), (4,1)\\) \\(\\Rightarrow\\) <strong>\\(y = 1\\)</strong><br>• Intersection 2: \\((k, d) = (1, -1)\\) shared by \\((1,0), (2,1), (3,2)\\) \\(\\Rightarrow\\) <strong>\\(y = x - 1\\)</strong>",
                zh: "驗算好簡單：將點代返入 y = 1 同 y = x − 1，各自剛好中 3 點！"
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "Why does \\(y = kx + d\\) fail for vertical lines? Write the polar representation and valid \\(\\theta\\) range.",
          zh: "解釋點解 y = kx + d 處理唔到垂直線，並寫出極座標表達式同 θ 嘅有效範圍。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "失效原因",
                en: "Vertical lines have infinite slope (\\(k \\to \\infty\\)), making the accumulator array unbounded."
              },
              {
                badge: "極座標解法",
                en: "Use perpendicular distance \\(\\rho\\) from origin and angle \\(\\theta\\); each point maps to a <strong>sinusoid</strong>:",
                formula: "$$x \\cos\\theta + y \\sin\\theta = \\rho, \\qquad -90^\\circ < \\theta < 90^\\circ \\ ([-\\pi/2,\\ \\pi/2])$$",
                zh: "容許 ρ 為負數時，θ 只需由 −90° 到 +90°。"
              }
            ]
          }
        },
        {
          label: "(c)",
          en: "Why do accumulator peaks spread over a small area, and what are the two strategies to handle noise?",
          zh: "點解累加器峰值會擴散到周圍幾格？寫出兩種處理噪聲嘅策略。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "成因",
                en: "Rounding / discretization errors and noisy edge positions spread votes across neighboring cells."
              },
              {
                badge: "兩種去噪策略",
                en: "<strong>1. Thresholding</strong>: Keep cells above a threshold (e.g. \\(> 50\\%\\) of max vote).<br><strong>2. Non-Maximum Suppression (NMS)</strong>: Keep a cell only if it is greater than all its neighbors; otherwise set to 0."
              }
            ]
          }
        }
      ],
      cantoneseTip: "Circle Hough 順手記：已知半徑 r 等價於用圓形模板做 Convolution；未知半徑用 3D (x₀, y₀, r)，或配合邊緣方向（edge orientation）降返 2D 搵圓心。"
    },

    {
      id: "B-4",
      week: "Week 7",
      tag: "必背推導",
      priority: "medium",
      titleEn: "Harris Corner Detector: Taylor Derivation, Eigenvalues & Invariance",
      titleZh: "哈里斯角點檢測：泰勒展開推導矩陣 M、特徵值分類與不變性",
      parts: [
        {
          label: "(a)",
          en: "Starting from \\(E(u,v) = \\sum w(x,y)[I(x+u,y+v) - I(x,y)]^2\\), use a first-order Taylor expansion to derive \\(E(u,v) \\approx [u, v]\\, M\\, [u, v]^T\\) and write \\(M\\) explicitly.",
          zh: "由 E(u,v) 出發，用一階 Taylor 展開推導出二次型 \\([u, v] M [u, v]^T\\)，並完整寫出結構矩陣 M。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "Step 1 · 一階泰勒展開",
                en: "Approximate the shifted intensity for small shift \\((u, v)\\):",
                formula: "$$I(x+u, y+v) \\approx I(x,y) + u I_x + v I_y$$"
              },
              {
                badge: "Step 2 · 代入展開成矩陣形式",
                en: "Substitute into \\(E(u,v)\\) and factor out \\([u,\\ v]\\):",
                formula: "$$E(u,v) \\approx \\sum w(x,y)(u I_x + v I_y)^2 = \\begin{bmatrix} u & v \\end{bmatrix} M \\begin{bmatrix} u \\\\ v \\end{bmatrix}$$"
              },
              {
                badge: "Step 3 · 結構矩陣 M",
                en: "Smoothed by Gaussian window \\(w(x,y)\\):",
                formula: "$$M = \\sum w(x,y) \\begin{bmatrix} I_x^2 & I_x I_y \\\\ I_x I_y & I_y^2 \\end{bmatrix} = \\begin{bmatrix} \\bar{A} & \\bar{C} \\\\ \\bar{C} & \\bar{B} \\end{bmatrix}$$"
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "Write the Harris response \\(R\\) using \\(\\det(\\bar{M})\\) and \\(\\operatorname{trace}(\\bar{M})\\), and classify Flat, Edge, and Corner using eigenvalues \\((\\lambda_1, \\lambda_2)\\) and \\(R\\).",
          zh: "用 det 同 trace 寫出 Harris 響應函數 R，並用特徵值 (λ₁, λ₂) 同 R 分類平坦區、邊緣同角點。",
          solution: {
            type: "match-table",
            formulaTop: "$$R = \\det(\\bar{M}) - \\alpha \\left(\\operatorname{trace}(\\bar{M})\\right)^2 = \\lambda_1 \\lambda_2 - \\alpha(\\lambda_1 + \\lambda_2)^2 \\quad (\\alpha = 0.04\\text{–}0.06)$$",
            headers: ["區域類型", "特徵值 (λ₁, λ₂)", "響應值 R（PPT 建築物閾值）"],
            rows: [
              ["Flat (平坦區)", "λ₁, λ₂ 都好細", "|R| 接近 0 (−10000 < R < 10000)"],
              ["Edge (邊緣)", "一個大、一個細 (λ₁ ≫ λ₂)", "R ≪ 0 大負數 (R < −10000)"],
              ["Corner (角點)", "λ₁, λ₂ 都好大 (λ₁ ≈ λ₂)", "R ≫ 0 大正數 (R > 10000)"]
            ]
          }
        },
        {
          label: "(c)",
          en: "State whether Harris is invariant to: (i) shift, (ii) rotation, (iii) brightness offset \\(f+c\\), and (iv) scaling.",
          zh: "指出 Harris 對以下 4 種變換係咪具有不變性：(i) 平移、(ii) 旋轉、(iii) 亮度偏移 f+c、(iv) 縮放。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "✓ 具不變性 (Invariant)",
                en: "(i) Shift · (ii) Rotation · (iii) Brightness offset \\(f + c\\) (derivatives cancel constant \\(c\\))."
              },
              {
                badge: "✕ 唔抗縮放 (NOT Invariant)",
                en: "(iv) <strong>Scaling</strong>: Zooming in turns a corner into an edge inside a fixed-size window.",
                zh: "口訣：平移、旋轉、加常數亮度都 OK，唯獨「縮放」唔得！"
              }
            ]
          }
        }
      ],
      cantoneseTip: "α 愈大 → 對角點愈唔敏感（揀出嚟嘅角點愈少）。記實：大正 = Corner、大負 = Edge、近 0 = Flat！"
    },

    {
      id: "B-5",
      week: "Week 8",
      tag: "數學證明",
      priority: "medium",
      titleEn: "Image Pyramids, DoG ≈ LoG Proof & Harris-Laplacian",
      titleZh: "高斯／拉普拉斯金字塔、DoG 近似 LoG 數學證明與自動尺度選擇",
      parts: [
        {
          label: "(a)",
          en: "Describe how to build a Gaussian Pyramid and write the Laplacian Pyramid formula \\(L_i\\). What frequency band does each represent?",
          zh: "寫出 Gaussian 同 Laplacian 金字塔嘅建構步驟、公式 Lᵢ，以及各自代表嘅頻率範圍。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "Gaussian Pyramid (低通 Low-pass)",
                en: "(1) Blur image with \\(G(\\sigma=1)\\) → (2) Subsample every 2nd pixel (\\(1/2\\) resolution) → (3) Repeat."
              },
              {
                badge: "Laplacian Pyramid (帶通 Band-pass details)",
                en: "Stores high/band-pass details lost between levels:",
                formula: "$$L_i = G_i - \\operatorname{expand}(G_{i+1}) \\quad \\text{(or } G_i - \\operatorname{blur}(G_i)\\text{)}$$"
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "Prove why Difference of Gaussian (DoG) approximates Laplacian of Gaussian (LoG) using 1D Gaussian \\(g(x; \\sigma)\\). State the best standard deviation ratio.",
          zh: "用一維高斯函數 g(x; σ) 證明點解 DoG 可以近似 LoG，並寫出最佳標準差比例。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "Step 1 · 對 x 求二階偏導 (LoG)",
                en: "For \\(g(x;\\sigma) = \\frac{1}{\\sqrt{2\\pi}\\sigma}e^{-x^2/(2\\sigma^2)}\\):",
                formula: "$$\\frac{\\partial^2 g}{\\partial x^2} = \\left(\\frac{x^2}{\\sigma^2} - 1\\right) \\frac{1}{\\sigma^2}\\, g(x;\\sigma)$$"
              },
              {
                badge: "Step 2 · 對 σ 求一階偏導",
                formula: "$$\\frac{\\partial g}{\\partial \\sigma} = \\left(\\frac{x^2}{\\sigma^2} - 1\\right) \\frac{1}{\\sigma}\\, g(x;\\sigma)$$"
              },
              {
                badge: "Step 3 · 兩式對比 → 得出 DoG ≈ LoG",
                en: "They differ only by a factor of \\(1/\\sigma\\):",
                formula: "$$\\frac{\\partial^2 g}{\\partial x^2} = \\frac{1}{\\sigma}\\frac{\\partial g}{\\partial \\sigma} \\approx c \\cdot \\left[g(x;\\sigma) - g(x;\\sigma+\\Delta\\sigma)\\right]$$",
                zh: "最佳標準差比例（Fig. 10.23）：<strong>σ₁ : σ₂ ≈ 1.6 : 1</strong>。"
              }
            ]
          }
        },
        {
          label: "(c)",
          en: "List the 4 steps of the Harris-Laplacian algorithm for automatic scale selection.",
          zh: "寫出 Harris-Laplacian 自動尺度選擇演算法嘅 4 個步驟。",
          solution: {
            type: "steps",
            items: [
              { badge: "Step 1", en: "Detect Harris corners at an initial scale." },
              {
                badge: "Step 2",
                en: "Find the characteristic scale maximizing the scale-normalized Laplacian (\\(t = \\sigma^2\\)):",
                formula: "$$t_h = \\arg\\max_t \\left| t \\cdot \\nabla^2 f^t(x_h, y_h) \\right|$$"
              },
              { badge: "Step 3", en: "Refine corner location \\((x_h, y_h)\\) using Harris detector at scale \\(t_h\\)." },
              { badge: "Step 4", en: "Repeat Steps 2 and 3 until convergence." }
            ]
          }
        }
      ],
      cantoneseTip: "兩個偏導數只差一個 1/σ！寫 Harris-Laplacian 公式記得一定要乘返 t（|t · ∇²fᵗ|），否則冇尺度歸一化。"
    },

    {
      id: "B-6",
      week: "Week 10",
      tag: "推導＋特徵描述",
      priority: "medium",
      titleEn: "Template Matching Derivation, HOG & SIFT Descriptors",
      titleZh: "模板匹配 MSE 轉相關推導、HOG 行人檢測與 SIFT 128 維描述子",
      parts: [
        {
          label: "(a)",
          en: "Derive how minimizing MSE \\(E[p,q] = \\sum(s[x,y] - t[x-p,y-q])^2\\) reduces to maximizing Area Correlation, state its link to convolution, and explain why we remove the mean first.",
          zh: "推導點解最小化 MSE 等價於最大化區域相關 (Area Correlation)，寫出佢同捲積嘅關係，並解釋點解要先減去均值。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "Step 1 · 展開平方項",
                formula: "$$E[p,q] = \\sum |s|^2 + \\sum |t|^2 - 2\\sum s[x,y]\\,t[x-p, y-q]$$"
              },
              {
                badge: "Step 2 · 化簡為最大化相關 & 捲積關係",
                en: "Minimizing \\(E\\) ⇔ Maximizing cross-correlation \\(r[p,q]\\):",
                formula: "$$r[p,q] = \\sum s[x,y]\\,t[x-p,y-q] = s[p,q] * t[-p,-q]$$",
                zh: "等價於將原圖 s 同「旋轉 180° 嘅模板 t[−x, −y]」做捲積！"
              },
              {
                badge: "Step 3 · 點解要先去均值 (Remove Mean)",
                en: "Avoids false high correlation / bias toward bright regions with large pixel intensities."
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "How does HOG map an \\([H \\times W]\\) image to an \\([H/8 \\times W/8 \\times 9]\\) descriptor? How do we handle varied target sizes and overlapping boxes?",
          zh: "HOG 點樣將 [H × W] 影像轉成 [H/8 × W/8 × 9] 描述子？點樣處理唔同大小嘅目標同重疊框？",
          solution: {
            type: "steps",
            items: [
              {
                badge: "HOG 構造流程",
                en: "1) Compute X/Y gradients (\\([-1,1]\\), \\([-1,1]^T\\)) → 2) Bin gradients in <strong>8×8 pixel cells</strong> into <strong>9 orientations</strong> → 3) Normalize over <strong>2×2 cell blocks</strong> ⇒ \\([H/8 \\times W/8 \\times 9]\\)."
              },
              {
                badge: "大小唔同 & 重疊框解法",
                en: "• Varied target sizes → <strong>Image / Feature Pyramid</strong><br>• Overlapping bounding boxes → <strong>Non-Maximum Suppression (NMS)</strong>"
              }
            ]
          }
        },
        {
          label: "(c)",
          en: "How does SIFT achieve scale and rotation invariance, and why is its descriptor 128-dimensional?",
          zh: "SIFT 點樣實現尺度不變同旋轉不變？點解佢嘅描述子係 128 維？",
          solution: {
            type: "steps",
            items: [
              {
                badge: "尺度 & 旋轉不變性",
                en: "• <strong>Scale invariance</strong>: Extract descriptor at the keypoint's characteristic scale.<br>• <strong>Rotation invariance</strong>: Find dominant peak in gradient orientation histogram and rotate local coordinates to align with it (multiple strong peaks → spawn extra keypoint)."
              },
              {
                badge: "128 維來源",
                formula: "$$16 \\times 16\\text{ window} \\rightarrow (4 \\times 4\\text{ subregions}) \\times 8\\text{ orientation bins} = \\mathbf{128\\text{-D}}$$"
              }
            ]
          }
        }
      ],
      cantoneseTip: "必記一對拍檔：目標大細唔同 → Image/Feature Pyramid；同一目標疊幾個紅框 → NMS！"
    },

    {
      id: "B-7",
      week: "Week 10",
      tag: "PPT 黑板原例",
      priority: "high",
      titleEn: "Affine Transformation & RANSAC Trials Calculation",
      titleZh: "3×3 齊次仿射矩陣、RANSAC 4 步驟與 PPT 黑板原例試驗次數 S 計算",
      parts: [
        {
          label: "(a)",
          en: "Write the \\(3 \\times 3\\) Affine Transformation matrix in homogeneous coordinates, its DoF, preserved property, and minimum point pairs \\(k\\).",
          zh: "寫出齊次座標 3×3 仿射變換矩陣、自由度 DoF、保持嘅幾何性質及最少需要嘅點對數 k。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "3×3 齊次仿射矩陣",
                formula: "$$\\begin{bmatrix} x' \\\\ y' \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} A_{00} & A_{01} & b_0 \\\\ A_{10} & A_{11} & b_1 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}$$"
              },
              {
                badge: "3 個必寫重點",
                en: "• <strong>DoF</strong>: <strong>6</strong> (translation, rotation, scale, aspect ratio, shear)<br>• <strong>Preserves</strong>: <strong>Parallel lines</strong><br>• <strong>Min pairs</strong>: \\(k = \\mathbf{3}\\) non-collinear point pairs (gives 6 equations)"
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "State the 4 steps of RANSAC to robustly estimate an affine mapping despite outliers.",
          zh: "寫出 RANSAC 喺有異常點（outliers）下估計仿射變換嘅 4 個步驟。",
          solution: {
            type: "steps",
            items: [
              { badge: "Step 1", en: "Randomly pick \\(k\\) point correspondences." },
              { badge: "Step 2", en: "Fit the affine mapping parameters via linear regression." },
              { badge: "Step 3", en: "Transform all points and count inliers (error \\(< \\varepsilon\\), typically 1–3 px)." },
              { badge: "Step 4", en: "Repeat \\(S\\) times and keep the model with the maximum number of inliers." }
            ]
          }
        },
        {
          label: "(c)",
          en: "Write the formula for required trials \\(S\\). Compute \\(S\\) for \\(P = 0.99,\\ q = 0.3\\) (PPT original example):",
          zh: "寫出試驗次數 S 公式，並計 P = 0.99, q = 0.3 時嘅試驗次數（PPT 黑板原例）：",
          subItems: [
            { key: "(i)", en: "When \\(k = 3\\)", zh: "當 k = 3 時" },
            { key: "(ii)", en: "When \\(k = 4\\)", zh: "當 k = 4 時" }
          ],
          solution: {
            type: "steps",
            items: [
              {
                badge: "通用公式",
                formula: "$$S = \\frac{\\log(1 - P)}{\\log(1 - q^k)}$$"
              },
              {
                badge: "(i) k = 3",
                formula: "$$S = \\frac{\\log(0.01)}{\\log(1 - 0.3^3)} = \\frac{\\log(0.01)}{\\log(0.973)} \\approx \\mathbf{168\\text{ trials}}$$"
              },
              {
                badge: "(ii) k = 4",
                formula: "$$S = \\frac{\\log(0.01)}{\\log(1 - 0.3^4)} = \\frac{\\log(0.01)}{\\log(0.9919)} \\approx \\mathbf{566\\text{ trials}}$$"
              }
            ]
          }
        }
      ],
      cantoneseTip: "必背 PPT 黑板原數：k=3 → 168、k=4 → 566！冇計數機寫到 log(0.01)/log(1−qᵏ) 照攞步驟分。"
    },

    {
      id: "B-8",
      week: "Week 11",
      tag: "★ 頭號必考大題",
      priority: "critical",
      titleEn: "Huffman Coding, Entropy, Compression Ratio & Chroma Subsampling",
      titleZh: "霍夫曼 6 符號歸約建樹（PPT 原例）、Entropy/C/R、色度子採樣 62.5% 與 RLE",
      parts: [
        {
          label: "(a)",
          en: "A grayscale image has 6 symbols (PPT Fig. 8.7 & 8.8): \\(a_2(0.4),\\ a_6(0.3),\\ a_1(0.1),\\ a_4(0.1),\\ a_3(0.06),\\ a_5(0.04)\\).",
          zh: "一幅灰階圖有 6 個符號（PPT 原例）：a₂(0.4), a₆(0.3), a₁(0.1), a₄(0.1), a₃(0.06), a₅(0.04)。",
          subItems: [
            {
              key: "(i)",
              en: "Perform Huffman Coding showing every source reduction & codeword.",
              zh: "列出每一步歸約（Source Reduction）同最終二進制編碼。"
            },
            {
              key: "(ii)",
              en: "Compute \\(L_{\\text{avg}}\\), write Entropy \\(H\\) (verify Shannon's 1st Theorem), and for \\(b = 8\\) bits/pixel compute \\(C\\) and \\(R\\).",
              zh: "計算平均碼長 L_avg、寫出熵 H（驗證香農第一定理），並以 8-bit 計算壓縮比 C 同冗餘度 R。"
            }
          ],
          solution: {
            type: "huffman",
            table: {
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
            items: [
              {
                badge: "(i) 歸約與性質",
                en: "Merge two smallest each step: \\(0.06+0.04=0.10 \\to 0.20 \\to 0.30 \\to 0.60\\), then assign 0/1 backwards. <strong>Properties</strong>: Block code, Instantaneous, Uniquely decodable."
              },
              {
                badge: "(ii) 平均碼長、熵、C & R",
                formula: "$$L_{\\text{avg}} = 0.4(1)+0.3(2)+0.1(3)+0.1(4)+0.06(5)+0.04(5) = \\mathbf{2.2\\text{ bpp}}$$$$H = -\\sum p_k \\log_2 p_k \\approx \\mathbf{2.14\\text{ bpp}} \\quad (L_{\\text{avg}} \\ge H \\text{ verified})$$$$C = \\frac{8}{2.2} \\approx \\mathbf{3.64}, \\qquad R = 1 - \\frac{1}{C} = 1 - \\frac{2.2}{8} = \\mathbf{0.725\\ (72.5\\%)}$$"
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "Explain why chrominance (U, V) can be subsampled in a \\(4 \\times 4\\) block (factor of 4 H & V) and prove it achieves a 62.5% reduction.",
          zh: "解釋點解色度 (U, V) 可以喺 4×4 區塊做水平垂直各 4 倍降採樣，並證明減少咗 62.5% 容量。",
          solution: {
            type: "steps",
            items: [
              {
                badge: "視覺原理",
                en: "Human eye has lower chrominance acuity than luminance acuity (reconstructed via bilinear interpolation)."
              },
              {
                badge: "62.5% 證明",
                formula: "$$\\text{Original} = 16 \\times 8 \\times 3 = 384\\text{ bits}$$$$\\text{Subsampled} = 16 \\times 8\\text{ (Y)} + 2 \\times 8\\text{ (1 U, 1 V)} = 144\\text{ bits}$$$$\\text{Reduction} = 1 - \\frac{144}{384} = \\mathbf{62.5\\%}$$"
              }
            ]
          }
        },
        {
          label: "(c)",
          en: "Why is RLE effective on binary images but ineffective on natural images?",
          zh: "點解 RLE 對二值圖好有效，但對自然照片反而無效（甚至變大）？",
          solution: {
            type: "steps",
            items: [
              {
                badge: "RLE 原理與對比",
                en: "Encodes consecutive identical pixels as <code>(value, count)</code>.<br>• <strong>Binary / graphic images</strong>: Long runs of identical pixels (e.g. horizontal stripes \\(C = 128\\)).<br>• <strong>Natural photos</strong>: Few consecutive identical pixels; count overhead increases size (e.g. Lena \\(C = 0.98\\))."
              }
            ]
          }
        }
      ],
      cantoneseTip: "壓縮三步必背：Mapper（時空冗餘）→ Quantizer（唯一不可逆 Lossy）→ Symbol Coder（編碼冗餘）。Objective RMSE 低唔保證 Subjective 主觀評分高！"
    },

    {
      id: "B-9",
      week: "Week 12",
      tag: "公式計算",
      priority: "medium",
      titleEn: "Color Spaces: Conversions, Chromaticity & Applications",
      titleZh: "色彩空間：RGB 轉 CMY / Grayscale / HSI、CIE xyY 色度與應用場景",
      parts: [
        {
          label: "(a)",
          en: "Given normalized RGB pink \\((1.0,\\ 0.5,\\ 0.5)\\), compute:",
          zh: "已知正規化 RGB 粉紅色 (1.0, 0.5, 0.5)，計算以下 3 種轉換結果：",
          subItems: [
            { key: "(i)", en: "CMY values", zh: "CMY 數值" },
            { key: "(ii)", en: "Weighted Grayscale", zh: "加權灰階值" },
            { key: "(iii)", en: "HSI values (H, S, I)", zh: "HSI 數值 (色調、飽和度、亮度)" }
          ],
          solution: {
            type: "steps",
            items: [
              {
                badge: "(i) CMY",
                formula: "$$[C, M, Y] = [1-R,\\ 1-G,\\ 1-B] = \\mathbf{(0.0,\\ 0.5,\\ 0.5)}$$"
              },
              {
                badge: "(ii) Weighted Grayscale",
                en: "Human eye is most sensitive to 550nm yellow-green, least to 440nm blue:",
                formula: "$$Y = 0.299(1) + 0.587(0.5) + 0.114(0.5) = \\mathbf{0.6495}$$",
                zh: "（若用 ITU-R：0.2125R + 0.7154G + 0.072B = 0.6062）"
              },
              {
                badge: "(iii) HSI",
                formula: "$$I = \\frac{1 + 0.5 + 0.5}{3} = \\frac{2}{3} \\approx \\mathbf{0.67}, \\qquad S = 1 - \\frac{3}{2}\\min(1,0.5,0.5) = \\mathbf{0.25}$$$$\\theta = \\arccos\\!\\left(\\frac{0.5[(0.5)+(0.5)]}{\\sqrt{0.25 + 0}}\\right) = \\arccos(1) = 0^\\circ \\xrightarrow{B \\le G} H = \\mathbf{0^\\circ}$$"
              }
            ]
          }
        },
        {
          label: "(b)",
          en: "Write CIE \\(\\text{XYZ} \\to \\text{xyY}\\) formulas and define Chromaticity, Metamerism, and Color Gamut.",
          zh: "寫出 CIE XYZ 轉 xyY 公式，並解釋 Chromaticity（色度）、Metamerism（同色異譜）同 Color Gamut（色域）。",
          solution: {
            type: "match-table",
            formulaTop: "$$x = \\frac{X}{X+Y+Z}, \\qquad y = \\frac{Y}{X+Y+Z}, \\qquad z = 1 - x - y \\quad (Y = \\text{luminance})$$",
            headers: ["名詞", "考場精簡英文定義", "粵語速記"],
            rows: [
              ["Chromaticity", "Hue & saturation independent of brightness (white & gray share same chromaticity).", "唔受光暗影響嘅色調＋飽和度（白同灰一樣）"],
              ["Metamerism", "Different spectral distributions producing the same tristimulus values.", "唔同光譜但人眼睇落完全同色"],
              ["Color Gamut", "Subset of visible colors a device can reproduce (3-primary triangle cannot cover all).", "裝置顯示到嘅顏色範圍（三原色三角形包唔晒）"]
            ]
          }
        },
        {
          label: "(c)",
          en: "Why is HSI preferred for intensity/histogram enhancement, and why is CIELAB used for image colorization?",
          zh: "點解亮度／直方圖增強愛用 HSI，而圖像上色（Colorization）愛用 CIELAB？",
          solution: {
            type: "steps",
            items: [
              {
                badge: "HSI 優勢",
                en: "Decouples Intensity (\\(I\\)) from Hue & Saturation (\\(H, S\\)) → enhance brightness/contrast without shifting colors."
              },
              {
                badge: "CIELAB 優勢",
                en: "Perceptually uniform and separates Lightness (\\(L\\)) from chrominance (\\(a, b\\)) → colorization directly predicts \\((a,b)\\) from \\(L\\)."
              }
            ]
          }
        }
      ],
      cantoneseTip: "Intrinsic Image Decomposition（內在影像分解）順手記：拆成 Reflectance/Albedo（材質固有色）＋ Shading（光線與幾何明暗）。"
    },

    {
      id: "B-10",
      week: "Week 13 & 14",
      tag: "★ 圖題＋3×3手算＋CNN",
      priority: "critical",
      titleEn: "Spatial Denoising Filters (Figure 4 + 3×3 Calc) & Deep Learning",
      titleZh: "去噪睇圖辨認、3×3 濾波器手算、CNN 參數量計算與 U-Net 架構",
      parts: [
        {
          label: "(a)",
          en: "Visual Identification (Figure 4): Panel (a) has salt-and-pepper noise, and (b), (c), (d) are outputs of three order-statistic filters. Identify each filter and state the visual clue.",
          zh: "睇 Figure 4：(a) 有椒鹽噪聲，指出 (b)、(c)、(d) 分別用咗邊 3 種排序統計濾波器並講出視覺特徵。",
          figure: {
            type: "image",
            src: "assets/figure4.png",
            caption: "Figure 4: Salt-and-pepper noise (a) and three order-statistic filter results (b), (c), (d)."
          },
          solution: {
            type: "match-table",
            headers: ["子圖", "濾波器名稱", "視覺特徵 (Visual Clue)"],
            rows: [
              ["(b)", "Min Filter", "清走白點 (salt)，但將黑點 (pepper) 放大成黑色方塊"],
              ["(c)", "Max Filter", "清走黑點 (pepper)，但將白點 (salt) 放大成白色方塊"],
              ["(d)", "Median Filter", "黑白椒鹽噪聲一次過清晒，而且保持邊緣清晰"]
            ]
          }
        },
        {
          label: "(b)",
          en: "3×3 Hand Calculation: Given \\(S_{xy} = \\begin{bmatrix} 4 & 10 & 20 \\\\ 8 & 255 & 12 \\\\ 6 & 14 & 16 \\end{bmatrix}\\):",
          zh: "3×3 濾波器手算題：",
          subItems: [
            {
              key: "(i)",
              en: "Compute center output via Median, Alpha-Trimmed Mean (\\(d=2\\)), and Midpoint filters.",
              zh: "計算中心像素經 Median、Alpha-Trimmed Mean (d=2) 同 Midpoint 嘅輸出。"
            },
            {
              key: "(ii)",
              en: "If center = 0 (pepper noise), explain why Geometric & Harmonic fail, and state \\(Q\\) sign for Contraharmonic (plus \\(Q=0\\) and \\(Q=-1\\) special cases).",
              zh: "若中心變 0（黑點噪聲），解釋 Geometric 同 Harmonic 點解失效，並寫出 Contraharmonic 嘅 Q 正負號同兩個特例。"
            }
          ],
          solution: {
            type: "steps",
            items: [
              {
                badge: "(i) 先排序 → 逐個計",
                en: "Sort \\(mn=9\\) pixels: <code>[4, 6, 8, 10, 12, 14, 16, 20, 255]</code>",
                formula: "$$\\text{Median} = \\mathbf{12} \\quad|\\quad \\text{Alpha-Trimmed }(d=2) = \\frac{6+8+10+12+14+16+20}{7} = \\frac{86}{7} \\approx \\mathbf{12.29}$$$$\\text{Midpoint} = \\frac{4 + 255}{2} = \\mathbf{129.5}\\ \\text{(fails on impulse noise)}$$"
              },
              {
                badge: "(ii) 黑點 0 失效 & Contraharmonic",
                en: "• <strong>Geometric</strong> \\((\\prod g)^{1/9} \\to \\mathbf{0}\\)；<strong>Harmonic</strong> \\(9/\\sum(1/g) \\to\\) <strong>div-by-zero</strong>.<br>• <strong>Contraharmonic</strong> \\(\\frac{\\sum g^{Q+1}}{\\sum g^Q}\\): <strong>\\(Q > 0\\)</strong> removes pepper (black); <strong>\\(Q < 0\\)</strong> removes salt (white).<br>• <strong>Special cases</strong>: \\(Q=0 \\to\\) Arithmetic Mean；\\(Q=-1 \\to\\) Harmonic Mean.",
                zh: "口訣：正去黑 (Q>0)、負去白 (Q<0)！"
              }
            ]
          }
        },
        {
          label: "(c)",
          en: "Deep Learning for DIP:",
          zh: "深度學習與影像處理：",
          subItems: [
            {
              key: "(i)",
              en: "(PPT In-Class Q) Input \\(128 \\times 128 \\times 3\\) passes through 96 filters of size \\(3 \\times 3 \\to\\) output \\(128 \\times 128 \\times 96\\). Compute parameters per filter and in total.",
              zh: "(PPT 課堂原題) 輸入 128×128×3 經過 96 個 3×3 Filter，計每個 Filter 同全層參數量。"
            },
            {
              key: "(ii)",
              en: "Why does U-Net outperform vanilla Encoder-Decoder, and why prefer interpolation + conv over transposed conv for upsampling?",
              zh: "解釋 U-Net 點解勁過普通 Encoder-Decoder，以及點解上採樣偏好「插值 + 卷積」多過轉置卷積。"
            }
          ],
          solution: {
            type: "steps",
            items: [
              {
                badge: "(i) CNN 參數量（PPT 原數）",
                en: "Assumption: Bias excluded.",
                formula: "$$\\text{Per filter} = K_h \\times K_w \\times C_{\\text{in}} = 3 \\times 3 \\times 3 = \\mathbf{27}$$$$\\text{Total layer} = 27 \\times 96 = \\mathbf{2{,}592} \\quad (\\text{with bias: } +96 = 2{,}688)$$"
              },
              {
                badge: "(ii) U-Net & Upsampling",
                en: "• <strong>U-Net</strong>: Uses <strong>skip connections</strong> to concatenate early & late feature maps of the same spatial shape channel-wise, preserving fine spatial details lost during downsampling.<br>• <strong>Upsampling</strong>: <strong>Interpolation + Conv</strong> produces fewer <strong>checkerboard artifacts</strong> than transposed convolution."
              }
            ]
          }
        }
      ],
      cantoneseTip: "PPT 原裝 Geometric Mean 3×3 矩陣：[5, 16, 22; 6, 3, 18; 12, 3, 15] → 答案 8.77！可以去「改數計算器」一鍵驗算。"
    }
  ],

  pptExamples: [
    {
      id: "ppt-1",
      week: "W7",
      top6: true,
      title: "Hough Transform 5 點求直線",
      prompt: "5 點座標：(1,0), (1,1), (2,1), (4,1), (3,2)",
      answer: "兩個交點 (k, d) = (0, 1) 同 (1, -1) 各過 3 條線 ⇒ y = 1 同 y = x − 1"
    },
    {
      id: "ppt-2",
      week: "W7",
      top6: false,
      title: "Harris 玻璃窗建築閾值圖分類",
      prompt: "根據響應值 R 分辨 Edges / Corners / Flat",
      answer: "R < −10000 (Edges) ｜ R > 10000 (Corners) ｜ −10000 < R < 10000 (Flat)"
    },
    {
      id: "ppt-3",
      week: "W8",
      top6: false,
      title: "DoG 近似 LoG 最佳標準差比例",
      prompt: "Fig. 10.23：兩個高斯核 σ₁ 與 σ₂ 嘅最佳比例",
      answer: "σ₁ : σ₂ = 1.6 : 1"
    },
    {
      id: "ppt-4",
      week: "W9",
      top6: false,
      title: "8×8 全 1 常數圖嘅 2D DFT",
      prompt: "f(x, y) = 1（8×8 全 1 影像）嘅 2D DFT 結果",
      answer: "DC 分量 F(0, 0) = 64（所有像素總和），其餘全部為 0"
    },
    {
      id: "ppt-5",
      week: "W9",
      top6: true,
      title: "2D DFT 捲積加速乘法量比較",
      prompt: "影像 512×512 配濾波器 32×32：直接捲積 vs 2D FFT",
      answer: "直接：268,435,456 次 ｜ FFT（每行 4,608，做 3 次 2D FFT + 點乘）：14,417,920 次（快 ~18.6×）"
    },
    {
      id: "ppt-6",
      week: "W9",
      top6: false,
      title: "2D DFT 頻譜／濾波視覺圖規律",
      prompt: "垂直邊緣、正方形、旋轉正方形、圓形；Ideal / Butterworth / Notch",
      answer: "邊緣方向同頻譜亮線垂直；圓形 / Ideal LPF 有 Ringing；Notch / Band Reject 去週期條紋"
    },
    {
      id: "ppt-7",
      week: "W10",
      top6: false,
      title: "HOG 與 SIFT 特徵維度",
      prompt: "HOG 輸出維度（8×8 cell, 9 bins）同 SIFT 維度（4×4×8）",
      answer: "HOG: [H/8 × W/8 × 9] ｜ SIFT: 4 × 4 × 8 = 128-D"
    },
    {
      id: "ppt-8",
      week: "W10",
      top6: true,
      title: "RANSAC 黑板原例試驗次數 S",
      prompt: "P = 0.99, q = 0.3 時，求 k = 3 及 k = 4 嘅試驗次數 S",
      answer: "k = 3 ⇒ S = 168 ｜ k = 4 ⇒ S = 566"
    },
    {
      id: "ppt-9",
      week: "W11",
      top6: false,
      title: "SD 電影未壓縮容量計算",
      prompt: "30 fps × 720 × 480 × 3 bytes/pixel，片長 2 小時",
      answer: "31,104,000 bytes/sec ⇒ 2 小時約 224 GB（HD 1920×1080 > 1 TB）"
    },
    {
      id: "ppt-10",
      week: "W11",
      top6: false,
      title: "Table 8.1 變長編碼 L_avg, C, R",
      prompt: "r87(0.25, 2b), r128(0.47, 1b), r186(0.25, 3b), r255(0.03, 3b)",
      answer: "L_avg = 1.81 ｜ C = 8 / 1.81 = 4.42 ｜ R = 1 − 1/C = 0.77"
    },
    {
      id: "ppt-11",
      week: "W11",
      top6: false,
      title: "Chroma Subsampling 4×4 Block 壓縮率",
      prompt: "U、V 水平垂直各降採樣 4 倍，原 16×8×3 bits",
      answer: "壓縮後 8×16 + 8×2 = 144 bits ⇒ 總共減少 62.5%"
    },
    {
      id: "ppt-12",
      week: "W11",
      top6: false,
      title: "Huffman 4 符號二元樹",
      prompt: "A(0.75), B(0.125), C(0.0625), D(0.0625)",
      answer: "A = 1, B = 01, C = 001, D = 000"
    },
    {
      id: "ppt-13",
      week: "W11",
      top6: true,
      title: "Huffman 6 符號歸約表（Fig. 8.7 & 8.8）",
      prompt: "a2(0.4), a6(0.3), a1(0.1), a4(0.1), a3(0.06), a5(0.04)",
      answer: "a2=1, a6=00, a1=011, a4=0100, a3=01010, a5=01011 ｜ L_avg = 2.2 bpp, H = 2.14 bpp"
    },
    {
      id: "ppt-14",
      week: "W11",
      top6: false,
      title: "RLE 編碼例子與壓縮比對比",
      prompt: "序列：17 23 54 54 54 54 54 54 54 22 11；Lena vs 條紋圖",
      answer: "輸出 17 23 (54,7) 22 11 ｜ Lena 自然圖 C = 0.98（變大）｜ 水平條紋圖 C = 128"
    },
    {
      id: "ppt-15",
      week: "W13",
      top6: true,
      title: "3×3 Geometric Mean Filter 手算",
      prompt: "3×3 矩陣：[5, 16, 22; 6, 3, 18; 12, 3, 15]",
      answer: "(5 × 16 × 22 × 6 × 3 × 18 × 12 × 3 × 15)^(1/9) = 8.77"
    },
    {
      id: "ppt-16",
      week: "W13",
      top6: true,
      title: "CNN Filter 參數量課堂原題",
      prompt: "輸入 128×128×3，96 個 3×3 Filter，輸出 128×128×96",
      answer: "每個 Filter = 27 個參數 (3×3×3) ｜ 全層 = 2,592 個參數 (27×96)"
    }
  ]
};
