// CISC3011 Digital Image Processing — Final Exam Study Data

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
      "對題目有任何唔確定，開頭寫低「Assumption: ...」再解，保障邏輯分。",
      "數值題一定要「先寫公式 → 再代入數字」，就算冇計數機，留低 log / 方根式都可穩袋步驟分！"
    ],
    strategies: [
      {
        title: "1. 必背原數＋做法（3 分鐘秒殺）",
        detail: "Prof 好鍾意似 Midterm B-3 咁一字唔改照搬 PPT 例題！熟到合埋眼都寫得出：Hough 5 點、512×512 FFT、RANSAC 168/566、Huffman 6 符號、3×3 Geometric Mean 8.77、CNN 27/2592。"
      },
      {
        title: "2. 改數自測驗收（穩陣防變體）",
        detail: "遮住答案自己做一次 B-1 至 B-10，再用「改數練習器」試下改數字（例如 256×256 FFT、唔同 3×3 矩陣），確保真係識步驟而唔係死記。"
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
      titleZh: "睇圖連線配對＋頻域濾波 Mask 識別與 Ringing 解決方案",
      parts: [
        {
          label: "(a)",
          en: "Look at Figure 1 showing four Before / After image pairs (1)–(4). Match each row to the most likely filter from: [a] Ideal Low-Pass Filter, [b] High-Pass Filter, [c] Notch Reject Filter, [d] Median Filter, [e] Box / Mean Filter, [f] Hough Transform (two distractors will not be used).",
          zh: "睇 Figure 1 嘅 4 對鸚鵡「處理前／後」對比圖 (1)–(4)，從上面 6 個選項揀出最吻合嘅濾波器（有 2 個干擾項唔使揀）。",
          figure: {
            type: "image",
            src: "assets/figure1.png",
            caption: "Figure 1: Four Before / After image filtering pairs (1)–(4) for Question B-1(a)."
          }
        },
        {
          label: "(b)",
          en: "Refer to Figure 2 showing four centered 2D frequency-domain filter masks (A)–(D) (white = 1, black = 0): (i) Identify the filter type of (A), (B), (C), (D); (ii) Which mask best produces Figure 1 Row (3) and why? (iii) Why does Mask (A) cause the artifact in Figure 1 Row (1), and how does Butterworth LPF solve it? Write \\(H_{\\text{BLPF}}(x)\\).",
          zh: "睇 Figure 2（白 = 1 通過, 黑 = 0 阻隔）：(i) 寫出 (A)–(D) 名稱；(ii) 邊個 Mask 做到圖 1 第 (3) 行效果並解釋；(iii) 解釋點解 (A) 會導致圖 1 第 (1) 行波紋偽影，並寫出 Butterworth LPF 點解決同公式。",
          figure: {
            type: "masks",
            caption: "Figure 2: Centered 2D frequency-domain filter masks (A)–(D) (white = pass / 1, black = block / 0)."
          }
        }
      ],
      solution: [
        {
          heading: "(a) Visual Matching (Figure 1)",
          bullets: [
            "<strong>Row (1) → [a] Ideal Low-Pass Filter</strong> (blur + concentric ringing ripples).",
            "<strong>Row (2) → [b] High-Pass Filter</strong> (black background, bright white edges).",
            "<strong>Row (3) → [c] Notch Reject Filter</strong> (diagonal periodic stripes cleanly removed).",
            "<strong>Row (4) → [d] Median Filter</strong> (salt-and-pepper noise cleanly removed while preserving sharp edges)."
          ]
        },
        {
          heading: "(b)(i) Frequency-Domain Masks (Figure 2)",
          bullets: [
            "<strong>(A)</strong> Ideal Low-Pass Filter (LPF) — passes center low frequencies.",
            "<strong>(B)</strong> Ideal High-Pass Filter (HPF) — blocks center low frequencies.",
            "<strong>(C)</strong> Band Reject Filter — blocks a circular ring of frequencies.",
            "<strong>(D)</strong> Notch Reject Filter — blocks a symmetric pair of specific frequency spikes."
          ]
        },
        {
          heading: "(b)(ii) Best Mask for Row (3)",
          bullets: [
            "<strong>Mask (D) Notch Reject Filter</strong>: Periodic diagonal stripes produce a pair of conjugate-symmetric bright spikes in the 2D DFT (perpendicular to the stripe direction). Mask (D) zeros out only those noise spikes without hurting image content."
          ]
        },
        {
          heading: "(b)(iii) Ringing & Butterworth LPF",
          bullets: [
            "Mask (A) has an <strong>abrupt/sharp cutoff</strong> at radius \\(D\\), which corresponds to a sinc-like impulse response in the spatial domain and causes <strong>ringing artifacts</strong>.",
            "<strong>Butterworth LPF</strong> replaces the hard cutoff with a smooth transition controlled by order \\(n\\):",
            "$$H_{\\text{BLPF}}(x) = \\frac{1}{1 + (x / D)^{2n}} \\qquad \\left(\\text{HPF: } H_{\\text{BHPF}}(x) = \\frac{1}{1 + (D / x)^{2n}}\\right)$$"
          ]
        }
      ],
      cantoneseTip: "睇圖口訣：「一圈圈水波紋模糊」= Ideal LPF (Ringing)；「黑底白邊」= High-Pass；「斜條紋消失」= Notch / Band Reject；「黑白點全清兼清脆」= Median！"
    },

    {
      id: "B-2",
      week: "Week 9",
      tag: "圖題＋原裝數字",
      priority: "high",
      titleEn: "2D DFT Spectrum Identification & FFT Convolution Speedup",
      titleZh: "頻譜配對、縮放旋轉性質與 512×512 FFT 捲積加速計算（PPT 原裝數字）",
      parts: [
        {
          label: "(a)",
          en: "Look at Figure 3 showing four centered 2D DFT magnitude spectra (I)–(IV) (\\(\\log(1 + |F(u,v)|)\\)). Match each spectrum to its binary input image: (1) Solid white circle, (2) Upright white square, (3) Vertical black-and-white step edge, (4) White square rotated by \\(45^\\circ\\). Also state how scaling and rotating an image affect its spectrum.",
          zh: "睇 Figure 3 嘅 4 幅 2D DFT 頻譜圖 (I)–(IV)，配對 4 種二值原圖；再解釋圖像放大／縮小同旋轉會點影響頻譜。",
          figure: {
            type: "spectra",
            caption: "Figure 3: Centered 2D DFT magnitude spectra (I)–(IV) for Question B-2(a)."
          }
        },
        {
          label: "(b)",
          en: "Write the 2D DFT Convolution Theorem. Compare the total multiplications to convolve a \\(512 \\times 512\\) image with a \\(32 \\times 32\\) filter using: (i) Direct spatial convolution, and (ii) 2D Fast DFT (FFT). (PPT Original Example; assume 1D FFT of length \\(N\\) takes \\(N \\log_2 N\\) multiplications.)",
          zh: "寫出 2D DFT 捲積定理，並計 512×512 影像配 32×32 濾波器：(i) 直接空間捲積 vs (ii) 2D FFT 捲積各自嘅乘法次數。"
        }
      ],
      solution: [
        {
          heading: "(a) Figure 3 Spectrum Matching & Properties",
          bullets: [
            "<strong>(I) Horizontal bright line → (3) Vertical step edge</strong> (edge orientation is perpendicular to the spectrum line).",
            "<strong>(II) Upright (+) cross → (2) Upright white square</strong>.",
            "<strong>(III) 45° (×) cross → (4) White square rotated by 45°</strong>.",
            "<strong>(IV) Concentric rings → (1) Solid white circle</strong> (sharp circular boundary causes Airy/ringing pattern).",
            "<strong>Scaling & Rotation</strong>: Enlarging the image → spectrum <strong>contracts</strong> (and vice versa). Rotating the image → spectrum <strong>rotates by the same angle</strong>."
          ]
        },
        {
          heading: "(b) Convolution Theorem & Multiplication Comparison",
          bullets: [
            "<strong>Convolution Theorem</strong>: $$M * S = \\mathcal{F}^{-1}\\!\\left(\\mathcal{F}(M) \\cdot \\mathcal{F}(S')\\right)$$ where \\(S'\\) is \\(S\\) zero-padded to \\(512 \\times 512\\).",
            "<strong>(i) Direct Spatial Convolution</strong>: \\(32^2 = 1{,}024\\) mults/pixel:<br>$$512 \\times 512 \\times 1{,}024 = \\mathbf{268{,}435{,}456}\\text{ multiplications}$$",
            "<strong>(ii) 2D FFT Convolution</strong> (Assumption: 1D FFT = \\(N \\log_2 N\\), \\(\\log_2 512 = 9\\)):<br>• 1D FFT per row: \\(512 \\times 9 = 4{,}608\\) → 512 rows = \\(2{,}359{,}296\\)<br>• One 2D FFT (rows + cols, separable): \\(2 \\times 2{,}359{,}296 = 4{,}718{,}592\\)<br>• Need <strong>3 × 2D FFTs</strong> (\\(M, S', \\mathcal{F}^{-1}\\)) + \\(512^2\\) point-wise mults:<br>$$3 \\times 4{,}718{,}592 + 262{,}144 = \\mathbf{14{,}417{,}920}\\text{ multiplications} \\quad (\\approx 18.6\\times \\text{ faster!})$$"
          ]
        }
      ],
      cantoneseTip: "必背速算式：FFT 捲積總乘法 = 6 N² log₂(N) + N²！若改 256×256 配 16×16：直接 = 16,777,216；FFT = 6×256²×8 + 256² = 3,211,264。順便記埋：8×8 全 1 常數圖 2D DFT 得 F(0,0) = 64，其餘全 0！"
    },

    {
      id: "B-3",
      week: "Week 7",
      tag: "PPT 原例",
      priority: "high",
      titleEn: "Hough Transform: Parameter Space, Polar Form & Noise",
      titleZh: "霍夫變換：PPT 5 點原例手算、極座標解決垂直線與累加器去噪",
      parts: [
        {
          label: "(a)",
          en: "Given 5 image edge points: \\((1,0),\\ (1,1),\\ (2,1),\\ (4,1),\\ (3,2)\\) (PPT original example). Using \\(y = kx + d\\), write the corresponding \\((k, d)\\) parameter-space line for each point, find the two intersections shared by 3 lines each, and convert them back to image-space lines.",
          zh: "將 PPT 原裝 5 點轉成 (k, d) 直線，搵出各自過 3 條線嘅兩個交點，再轉返影像直線。"
        },
        {
          label: "(b)",
          en: "Why does \\(y = kx + d\\) fail for vertical lines? Write the polar representation and valid \\(\\theta\\) range.",
          zh: "解釋點解 y = kx + d 處理唔到垂直線，並寫出極座標公式同 θ 範圍。"
        },
        {
          label: "(c)",
          en: "Why do accumulator peaks spread over a small area, and what are the two strategies to handle noise?",
          zh: "解釋累加器噪聲（峰值擴散）嘅成因，以及兩種處理策略。"
        }
      ],
      solution: [
        {
          heading: "(a) Parameter-Space Mapping (d = -xk + y)",
          bullets: [
            "\\((1,0) \\Rightarrow d = -k\\)",
            "\\((1,1) \\Rightarrow d = -k + 1\\)",
            "\\((2,1) \\Rightarrow d = -2k + 1\\)",
            "\\((4,1) \\Rightarrow d = -4k + 1\\)",
            "\\((3,2) \\Rightarrow d = -3k + 2\\)",
            "<strong>Two Intersections (3 lines each)</strong>:<br>• \\((k, d) = (0, 1)\\) [from \\((1,1), (2,1), (4,1)\\)] \\(\\Rightarrow \\mathbf{y = 1}\\)<br>• \\((k, d) = (1, -1)\\) [from \\((1,0), (2,1), (3,2)\\)] \\(\\Rightarrow \\mathbf{y = x - 1}\\)"
          ]
        },
        {
          heading: "(b) Vertical Line Failure & Polar Form",
          bullets: [
            "Vertical lines have slope \\(k \\to \\infty\\), making the accumulator unbounded.",
            "<strong>Polar representation</strong>: $$x \\cos\\theta + y \\sin\\theta = \\rho$$ where \\(\\rho\\) is the perpendicular distance from the origin. Allowing negative \\(\\rho\\), \\(-90^\\circ < \\theta < 90^\\circ\\) (\\([-\\pi/2, \\pi/2]\\)); each image point maps to a <strong>sinusoid</strong>."
          ]
        },
        {
          heading: "(c) Accumulator Noise & Two Strategies",
          bullets: [
            "<strong>Cause</strong>: Rounding / discretization errors and edge noise spread maxima across neighboring accumulator cells.",
            "<strong>Strategy 1 — Thresholding</strong>: Keep cells above a threshold (e.g., \\(> 50\\%\\) of maximum vote).",
            "<strong>Strategy 2 — Non-Maximum Suppression (NMS)</strong>: Keep a cell only if it is strictly greater than all its neighbors, otherwise set to 0."
          ]
        }
      ],
      cantoneseTip: "Circle Hough 順手記埋：已知半徑 r 等價於用圓形模板做 Convolution；未知半徑用 3D (x₀, y₀, r) 累加器，或配合邊緣方向（edge orientation）降回 2D 搵圓心。"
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
          zh: "由 E(u,v) 出發，用一階 Taylor 展開推導 2×2 結構矩陣 M。"
        },
        {
          label: "(b)",
          en: "Write the Harris response \\(R\\) (or \\(Q(u,v)\\)) using \\(\\det(\\bar{M})\\) and \\(\\operatorname{trace}(\\bar{M})\\), and classify Flat, Edge, and Corner using eigenvalues \\((\\lambda_1, \\lambda_2)\\) and \\(R\\).",
          zh: "寫出響應函數 R，並用特徵值同 R 分辨平坦區、邊緣同角點。"
        },
        {
          label: "(c)",
          en: "State whether Harris is invariant to: (i) shift, (ii) rotation, (iii) brightness offset \\(f+c\\), and (iv) scaling.",
          zh: "指出 Harris 對平移、旋轉、亮度偏移 (f+c) 同縮放嘅不變性。"
        }
      ],
      solution: [
        {
          heading: "(a) First-Order Taylor Expansion",
          bullets: [
            "$$I(x+u, y+v) \\approx I(x,y) + u I_x + v I_y$$",
            "$$E(u,v) \\approx \\sum w(x,y)(u I_x + v I_y)^2 = \\sum w(x,y)\\left(u^2 I_x^2 + 2uv I_x I_y + v^2 I_y^2\\right) = \\begin{bmatrix} u & v \\end{bmatrix} M \\begin{bmatrix} u \\\\ v \\end{bmatrix}$$",
            "<strong>Structure Matrix \\(M\\)</strong> (smoothed by Gaussian window \\(w\\)): $$M = \\sum w(x,y) \\begin{bmatrix} I_x^2 & I_x I_y \\\\ I_x I_y & I_y^2 \\end{bmatrix} = \\begin{bmatrix} \\bar{A} & \\bar{C} \\\\ \\bar{C} & \\bar{B} \\end{bmatrix}$$"
          ]
        },
        {
          heading: "(b) Harris Response R & Region Classification",
          bullets: [
            "$$R = \\det(\\bar{M}) - \\alpha \\left(\\operatorname{trace}(\\bar{M})\\right)^2 = \\lambda_1 \\lambda_2 - \\alpha (\\lambda_1 + \\lambda_2)^2$$ where \\(\\alpha \\in [0.04, 0.06]\\) (larger \\(\\alpha\\) → less sensitive to corners).",
            "<strong>Flat</strong>: \\(\\lambda_1, \\lambda_2\\) both small → \\(|R|\\) small (PPT: \\(-10000 < R < 10000\\)).",
            "<strong>Edge</strong>: \\(\\lambda_1 \\gg \\lambda_2\\) (or vice versa) → \\(R \\ll 0\\) large negative (PPT: \\(R < -10000\\)).",
            "<strong>Corner</strong>: \\(\\lambda_1, \\lambda_2\\) both large (\\(\\lambda_1 \\approx \\lambda_2\\)) → \\(R \\gg 0\\) large positive (PPT: \\(R > 10000\\))."
          ]
        },
        {
          heading: "(c) Invariance Properties",
          bullets: [
            "<strong>Invariant</strong> to: (i) Shift, (ii) Rotation, (iii) Brightness offset \\(f + c\\).",
            "<strong>NOT invariant</strong> to: (iv) <strong>Scaling</strong> (zooming in turns a corner into an edge inside a fixed small window)."
          ]
        }
      ],
      cantoneseTip: "R 係大正數 = 角點、大負數 = 邊緣、接近 0 = 平坦區！唔抗縮放因為放大後角點喺固定細窗口內會變成一條邊。"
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
          zh: "寫出 Gaussian 同 Laplacian 金字塔建構步驟、公式及代表嘅頻率帶。"
        },
        {
          label: "(b)",
          en: "Prove why Difference of Gaussian (DoG) approximates Laplacian of Gaussian (LoG) using 1D Gaussian \\(g(x; \\sigma)\\). State the best standard deviation ratio.",
          zh: "用 1D 高斯核證明 DoG ≈ LoG，並寫出最佳標準差比例。"
        },
        {
          label: "(c)",
          en: "List the 4 steps of the Harris-Laplacian algorithm for automatic scale selection.",
          zh: "寫出 Harris-Laplacian 自動尺度選擇嘅 4 個步驟。"
        }
      ],
      solution: [
        {
          heading: "(a) Gaussian & Laplacian Pyramids",
          bullets: [
            "<strong>Gaussian Pyramid</strong> (low-pass hierarchy): (1) Blur with \\(G(\\sigma = 1)\\) → (2) Subsample every 2nd pixel (\\(1/2\\) resolution) → (3) Repeat.",
            "<strong>Laplacian Pyramid</strong> (band-pass frequency details): $$L_i = G_i - \\operatorname{expand}(G_{i+1}) \\quad \\text{(or } G_i - \\operatorname{blur}(G_i)\\text{)}$$"
          ]
        },
        {
          heading: "(b) Proof that DoG ≈ LoG",
          bullets: [
            "For 1D Gaussian \\(g(x; \\sigma) = \\frac{1}{\\sqrt{2\\pi}\\,\\sigma} \\exp\\!\\left(-\\frac{x^2}{2\\sigma^2}\\right)\\):",
            "1) \\(\\displaystyle \\frac{\\partial^2 g}{\\partial x^2} = \\left(\\frac{x^2}{\\sigma^2} - 1\\right) \\frac{1}{\\sigma^2}\\, g(x; \\sigma)\\)",
            "2) \\(\\displaystyle \\frac{\\partial g}{\\partial \\sigma} = \\left(\\frac{x^2}{\\sigma^2} - 1\\right) \\frac{1}{\\sigma}\\, g(x; \\sigma)\\)",
            "Therefore: $$\\frac{\\partial^2 g}{\\partial x^2} = \\frac{1}{\\sigma} \\frac{\\partial g}{\\partial \\sigma} \\approx c \\cdot \\left[g(x; \\sigma) - g(x; \\sigma + \\Delta\\sigma)\\right] \\quad (\\text{DoG})$$",
            "<strong>Best ratio</strong>: \\(\\sigma_1 : \\sigma_2 \\approx \\mathbf{1.6 : 1}\\)."
          ]
        },
        {
          heading: "(c) Harris-Laplacian (4 Steps)",
          bullets: [
            "1. Detect Harris corners at an initial scale.",
            "2. Find the characteristic scale \\(t_h = \\arg\\max_t \\left| t \\cdot \\nabla^2 f^t(x_h, y_h) \\right|\\) (where \\(t = \\sigma^2\\)).",
            "3. Refine corner location \\((x_h, y_h)\\) using Harris detector at scale \\(t_h\\).",
            "4. Repeat Steps 2 and 3 until convergence."
          ]
        }
      ],
      cantoneseTip: "兩個偏導數只差一個 1/σ！Harris-Laplacian 做尺度歸一化一定要記得乘返 t（|t · ∇²fᵗ|）。"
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
          zh: "推導 Template Matching 由 MSE 轉 Area Correlation、與捲積嘅關係，以及點解要先去均值。"
        },
        {
          label: "(b)",
          en: "How does HOG map an \\([H \\times W]\\) image to an \\([H/8 \\times W/8 \\times 9]\\) descriptor? How do we handle varied target sizes and overlapping boxes?",
          zh: "HOG 點樣將 [H × W] 影像變成 [H/8 × W/8 × 9] 描述子？點處理目標大小唔同同重疊框？"
        },
        {
          label: "(c)",
          en: "How does SIFT achieve scale and rotation invariance, and why is its descriptor 128-dimensional?",
          zh: "SIFT 點樣實現尺度不變同旋轉不變？點解佢係 128 維？"
        }
      ],
      solution: [
        {
          heading: "(a) MSE → Area Correlation",
          bullets: [
            "$$E[p,q] = \\sum |s|^2 + \\sum |t|^2 - 2 \\sum s[x,y]\\, t[x-p, y-q]$$",
            "Since \\(\\sum |s|^2\\) and \\(\\sum |t|^2\\) are treated as constant, minimizing \\(E\\) is equivalent to maximizing correlation: $$r[p,q] = \\sum s[x,y]\\, t[x-p, y-q] = s[p,q] * t[-p, -q]$$",
            "<strong>Link to convolution</strong>: Equivalent to convolving \\(s\\) with the <strong>180°-rotated template</strong> \\(t[-x, -y]\\).",
            "<strong>Why remove mean</strong>: To avoid bias toward bright regions with large pixel values."
          ]
        },
        {
          heading: "(b) HOG Descriptor & Detection",
          bullets: [
            "Compute X/Y gradients (\\([-1, 1]\\), \\([-1, 1]^T\\)) → bin gradients in <strong>8×8 pixel cells</strong> into <strong>9 orientation bins</strong> → normalize over <strong>2×2 cell blocks</strong> ⇒ \\([H/8 \\times W/8 \\times 9]\\).",
            "<strong>Varied target sizes</strong> → Image / Feature Pyramid.",
            "<strong>Overlapping bounding boxes</strong> → Non-Maximum Suppression (NMS)."
          ]
        },
        {
          heading: "(c) SIFT Invariance & 128-D Vector",
          bullets: [
            "<strong>Scale invariance</strong>: Extract descriptor at the keypoint's characteristic scale.",
            "<strong>Rotation invariance</strong>: Find dominant peak in local gradient orientation histogram and rotate local coordinates to align with it (multiple strong peaks → spawn extra keypoint).",
            "<strong>128-D</strong>: \\(16 \\times 16\\) window divided into \\(4 \\times 4\\) subregions × \\(8\\) orientation bins = \\(\\mathbf{128}\\)."
          ]
        }
      ],
      cantoneseTip: "記實一對拍檔：目標大小唔同 → Image/Feature Pyramid；同一目標疊多個紅框 → NMS！"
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
          zh: "寫出齊次 3×3 Affine 矩陣、自由度 DoF、保持嘅幾何性質及最少點數對 k。"
        },
        {
          label: "(b)",
          en: "State the 4 steps of RANSAC to robustly estimate an affine mapping despite outliers.",
          zh: "列出 RANSAC 抵抗異常點（outliers）嘅 4 個步驟。"
        },
        {
          label: "(c)",
          en: "Write the formula for required trials \\(S\\). Compute \\(S\\) for \\(P = 0.99,\\ q = 0.3\\) when (i) \\(k = 3\\) and (ii) \\(k = 4\\) (PPT original example).",
          zh: "寫出試驗次數 S 公式，並計 P = 0.99, q = 0.3 時 (i) k = 3 同 (ii) k = 4 嘅 S。"
        }
      ],
      solution: [
        {
          heading: "(a) Homogeneous 3×3 Affine Matrix",
          bullets: [
            "$$\\begin{bmatrix} x' \\\\ y' \\\\ 1 \\end{bmatrix} = \\begin{bmatrix} A_{00} & A_{01} & b_0 \\\\ A_{10} & A_{11} & b_1 \\\\ 0 & 0 & 1 \\end{bmatrix} \\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}$$",
            "<strong>6 DoF</strong>: Combines translation, rotation, scale, aspect ratio, and shear.",
            "<strong>Preserves</strong>: Parallel lines (parallelism).",
            "<strong>Minimum pairs</strong>: \\(k = \\mathbf{3}\\) non-collinear point pairs (gives 6 linear equations)."
          ]
        },
        {
          heading: "(b) RANSAC (4 Steps)",
          bullets: [
            "1. Randomly pick \\(k\\) point correspondences.",
            "2. Fit mapping parameters using linear regression.",
            "3. Transform all points and count inliers (error \\(< \\varepsilon\\), typically 1–3 px).",
            "4. Repeat \\(S\\) times and keep the model with the maximum number of inliers."
          ]
        },
        {
          heading: "(c) Required Trials S (P = 0.99, q = 0.3)",
          bullets: [
            "$$S = \\frac{\\log(1 - P)}{\\log(1 - q^k)}$$",
            "<strong>(i) \\(k = 3\\)</strong>: \\(\\displaystyle S = \\frac{\\log(0.01)}{\\log(1 - 0.3^3)} = \\frac{\\log(0.01)}{\\log(0.973)} \\approx \\mathbf{168}\\text{ trials}\\).",
            "<strong>(ii) \\(k = 4\\)</strong>: \\(\\displaystyle S = \\frac{\\log(0.01)}{\\log(1 - 0.3^4)} = \\frac{\\log(0.01)}{\\log(0.9919)} \\approx \\mathbf{566}\\text{ trials}\\)."
          ]
        }
      ],
      cantoneseTip: "必背 PPT 黑板原數：k = 3 → 168、k = 4 → 566！考場冇計數機寫到 log(0.01)/log(1 − qᵏ) 照樣攞步驟分。"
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
          en: "A grayscale image has 6 symbols (PPT Fig. 8.7 & 8.8): \\(a_2(0.4),\\ a_6(0.3),\\ a_1(0.1),\\ a_4(0.1),\\ a_3(0.06),\\ a_5(0.04)\\). (i) Perform Huffman Coding showing every source reduction & codeword; (ii) Compute \\(L_{\\text{avg}}\\), write Entropy \\(H\\) (verify Shannon's 1st Theorem), and for \\(b = 8\\) bits/pixel compute \\(C\\) and \\(R\\).",
          zh: "對 PPT 6 符號做 Huffman 歸約派碼，計 L_avg、寫 Entropy H（驗證香農第一定理），並以 8-bit 計算壓縮比 C 同冗餘度 R。"
        },
        {
          label: "(b)",
          en: "Explain why chrominance (U, V) can be subsampled in a \\(4 \\times 4\\) block (factor of 4 H & V) and prove it achieves a 62.5% reduction.",
          zh: "解釋點解色度 (U, V) 可以喺 4×4 區塊做水平垂直各 4 倍降採樣，並證明慳咗 62.5%。"
        },
        {
          label: "(c)",
          en: "Why is RLE effective on binary images but ineffective on natural images?",
          zh: "解釋點解 RLE 對二值圖好有效，但對自然照片冇效。"
        }
      ],
      huffmanTable: {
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
      solution: [
        {
          heading: "(a)(i) Source Reductions & Codewords",
          bullets: [
            "Combine lowest two probabilities at each step: \\(0.06+0.04=0.10 \\to 0.10+0.10=0.20 \\to 0.20+0.10=0.30 \\to 0.30+0.30=0.60\\), then assign 0/1 backwards.",
            "<strong>Codewords</strong>: \\(a_2=1\\), \\(a_6=00\\), \\(a_1=011\\), \\(a_4=0100\\), \\(a_3=01010\\), \\(a_5=01011\\).",
            "<strong>Properties</strong>: Block code, Instantaneous (prefix-free), Uniquely decodable."
          ]
        },
        {
          heading: "(a)(ii) L_avg, Entropy H, C & R",
          bullets: [
            "$$L_{\\text{avg}} = 0.4(1) + 0.3(2) + 0.1(3) + 0.1(4) + 0.06(5) + 0.04(5) = \\mathbf{2.2\\text{ bits/pixel}}$$",
            "$$H = -\\sum p_k \\log_2 p_k \\approx \\mathbf{2.14\\text{ bits/pixel}} \\quad (L_{\\text{avg}} \\ge H \\text{ verified})$$",
            "For \\(b = 8\\) bits/pixel: \\(C = \\frac{8}{2.2} \\approx \\mathbf{3.64}\\), \\(R = 1 - \\frac{1}{C} = 1 - \\frac{2.2}{8} = \\mathbf{0.725}\\ (72.5\\%)\\)."
          ]
        },
        {
          heading: "(b) Chroma Subsampling (4×4 Block)",
          bullets: [
            "Human eye has lower chrominance acuity than luminance acuity.",
            "<strong>Original</strong>: \\(16 \\times 8 \\times 3 = 384\\text{ bits}\\).",
            "<strong>Subsampled</strong>: \\(16 \\times 8\\text{ (Y)} + 2 \\times 8\\text{ (1 U, 1 V)} = 144\\text{ bits}\\).",
            "<strong>Reduction</strong>: \\(1 - \\frac{144}{384} = \\mathbf{62.5\\%}\\) (reconstructed via bilinear interpolation)."
          ]
        },
        {
          heading: "(c) RLE Effectiveness",
          bullets: [
            "Encodes consecutive identical pixels as <code>(value, count)</code>.",
            "Effective on <strong>binary / graphic images</strong> (long identical runs, e.g. horizontal stripes \\(C = 128\\)).",
            "Ineffective on <strong>natural photos</strong> (few long runs; count overhead can increase size, e.g. Lena \\(C = 0.98\\))."
          ]
        }
      ],
      cantoneseTip: "壓縮三步曲必記：Mapper（去時空冗餘）→ Quantizer（唯一不可逆 Lossy）→ Symbol Coder（去編碼冗餘）。Objective RMSE 低唔保證 Subjective 主觀評分高！"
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
          en: "Given normalized RGB pink \\((1.0,\\ 0.5,\\ 0.5)\\), compute: (i) CMY, (ii) Weighted Grayscale, and (iii) HSI.",
          zh: "將正規化 RGB 粉紅色 (1.0, 0.5, 0.5) 轉為 (i) CMY、(ii) 加權灰階同 (iii) HSI。"
        },
        {
          label: "(b)",
          en: "Write CIE \\(\\text{XYZ} \\to \\text{xyY}\\) formulas and define Chromaticity, Metamerism, and Color Gamut.",
          zh: "寫出 CIE XYZ 轉 xyY 公式，並解釋 Chromaticity、Metamerism 同 Color Gamut。"
        },
        {
          label: "(c)",
          en: "Why is HSI preferred for intensity/histogram enhancement, and why is CIELAB used for image colorization?",
          zh: "解釋點解亮度／直方圖增強愛用 HSI，而圖像上色（colorization）愛用 CIELAB。"
        }
      ],
      solution: [
        {
          heading: "(a) RGB (1.0, 0.5, 0.5) Conversions",
          bullets: [
            "<strong>(i) CMY</strong>: \\([C, M, Y] = [1-R,\\ 1-G,\\ 1-B] = \\mathbf{(0.0,\\ 0.5,\\ 0.5)}\\).",
            "<strong>(ii) Weighted Grayscale</strong>: $$Y = 0.299R + 0.587G + 0.114B = 0.299(1) + 0.587(0.5) + 0.114(0.5) = \\mathbf{0.6495}$$ (ITU-R: \\(0.2125R + 0.7154G + 0.072B = 0.6062\\); eye is most sensitive to 550nm yellow-green, least to 440nm blue).",
            "<strong>(iii) HSI</strong>:<br>• \\(I = \\frac{1 + 0.5 + 0.5}{3} = \\frac{2}{3} \\approx \\mathbf{0.67}\\)<br>• \\(S = 1 - \\frac{3}{R+G+B}\\min(R,G,B) = 1 - \\frac{3}{2}(0.5) = \\mathbf{0.25}\\)<br>• \\(\\theta = \\arccos\\!\\left(\\frac{0.5[(R-G)+(R-B)]}{\\sqrt{(R-G)^2 + (R-B)(G-B)}}\\right) = \\arccos(1) = 0^\\circ\\); since \\(B \\le G \\Rightarrow H = \\mathbf{0^\\circ}\\)."
          ]
        },
        {
          heading: "(b) CIE xyY & Key Definitions",
          bullets: [
            "$$x = \\frac{X}{X+Y+Z}, \\qquad y = \\frac{Y}{X+Y+Z}, \\qquad z = 1 - x - y \\quad (Y = \\text{luminance})$$",
            "<strong>Chromaticity</strong>: Hue & saturation independent of brightness (white & gray share the same chromaticity).",
            "<strong>Metamerism</strong>: Different spectral power distributions that produce the same tristimulus values (look identical to humans).",
            "<strong>Color Gamut</strong>: Subset of visible colors reproducible by a device (a 3-primary triangle cannot cover all visible colors)."
          ]
        },
        {
          heading: "(c) HSI vs CIELAB Applications",
          bullets: [
            "<strong>HSI</strong> decouples Intensity (\\(I\\)) from Hue & Saturation (\\(H, S\\)) → enhance contrast/brightness without shifting colors.",
            "<strong>CIELAB</strong> is perceptually uniform and separates Lightness (\\(L\\)) from chrominance (\\(a, b\\)) → colorization networks predict \\((a,b)\\) directly from \\(L\\)."
          ]
        }
      ],
      cantoneseTip: "Intrinsic Image Decomposition（內在影像分解）順手記：將自然圖拆成 Reflectance / Albedo（材質固有色）＋ Shading（光線與幾何明暗）。"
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
          zh: "睇 Figure 4，(a) 有椒鹽噪聲，指出 (b)(c)(d) 分別用咗邊 3 種濾波器並講出視覺特徵。",
          figure: {
            type: "image",
            src: "assets/figure4.png",
            caption: "Figure 4: Salt-and-pepper noise (a) and three spatial order-statistic filter results (b), (c), (d)."
          }
        },
        {
          label: "(b)",
          en: "3×3 Hand Calculation: Given \\(S_{xy} = \\begin{bmatrix} 4 & 10 & 20 \\\\ 8 & 255 & 12 \\\\ 6 & 14 & 16 \\end{bmatrix}\\): (i) Compute center output via Median, Alpha-Trimmed Mean (\\(d=2\\)), and Midpoint filters. (ii) If center = 0 (pepper noise), explain why Geometric & Harmonic fail, and state \\(Q\\) sign for Contraharmonic (plus \\(Q=0\\) and \\(Q=-1\\) special cases).",
          zh: "對 3×3 矩陣手算 Median、Alpha-Trimmed Mean (d=2) 同 Midpoint；再分析如果中心變 0（黑點噪聲），Geometric / Harmonic 點解失效，以及 Contraharmonic 嘅 Q 正負號同特例。"
        },
        {
          label: "(c)",
          en: "Deep Learning for DIP: (i) (PPT In-Class Q) Input \\(128 \\times 128 \\times 3\\) passes through 96 filters of size \\(3 \\times 3 \\to\\) output \\(128 \\times 128 \\times 96\\). Compute parameters per filter and in total. (ii) Why does U-Net outperform vanilla Encoder-Decoder, and why prefer interpolation + conv over transposed conv for upsampling?",
          zh: "(i) 計 PPT 原裝 CNN 參數量（27 / 2,592）；(ii) 解釋 U-Net 點解勁過普通 Encoder-Decoder，以及減少 checkerboard artifacts 嘅方法。"
        }
      ],
      solution: [
        {
          heading: "(a) Figure 4 Visual Identification",
          bullets: [
            "<strong>(b) Min Filter</strong>: Removes white salt dots, but widens black pepper dots into dark squares.",
            "<strong>(c) Max Filter</strong>: Removes black pepper dots, but widens white salt dots into bright white squares.",
            "<strong>(d) Median Filter</strong>: Cleanly removes both salt and pepper while preserving sharp edges."
          ]
        },
        {
          heading: "(b)(i) 3×3 Filter Hand Calculation",
          bullets: [
            "Sort \\(mn = 9\\) pixels: <code>[4, 6, 8, 10, 12, 14, 16, 20, 255]</code>",
            "<strong>Median</strong> = middle (5th) value = <strong>12</strong>.",
            "<strong>Alpha-Trimmed Mean (\\(d=2\\))</strong>: drop \\(d/2 = 1\\) lowest (4) and 1 highest (255) ⇒ \\(\\frac{6+8+10+12+14+16+20}{7} = \\frac{86}{7} \\approx \\mathbf{12.29}\\).",
            "<strong>Midpoint</strong> = \\(\\frac{\\min + \\max}{2} = \\frac{4 + 255}{2} = \\mathbf{129.5}\\) (fails on impulse noise)."
          ]
        },
        {
          heading: "(b)(ii) Pepper Noise (0) & Contraharmonic",
          bullets: [
            "<strong>Geometric Mean</strong> \\((\\prod g)^{1/9}\\): any 0 forces the product to <strong>0</strong>.",
            "<strong>Harmonic Mean</strong> \\(9 / \\sum (1/g)\\): any 0 causes <strong>division by zero</strong>.",
            "<strong>Contraharmonic Mean</strong> \\(\\frac{\\sum g^{Q+1}}{\\sum g^Q}\\): use <strong>\\(Q > 0\\) for pepper (black)</strong>, <strong>\\(Q < 0\\) for salt (white)</strong>.",
            "<strong>Special cases</strong>: \\(Q = 0 \\to\\) Arithmetic Mean; \\(Q = -1 \\to\\) Harmonic Mean."
          ]
        },
        {
          heading: "(c) CNN Parameters, U-Net & Upsampling",
          bullets: [
            "<strong>(i) CNN Params</strong> (Assumption: bias excluded):<br>• Per filter: \\(K_h \\times K_w \\times C_{\\text{in}} = 3 \\times 3 \\times 3 = \\mathbf{27}\\)<br>• Total layer: \\(27 \\times 96 = \\mathbf{2{,}592}\\) (if bias included: \\(+96 = 2{,}688\\)).",
            "<strong>(ii) U-Net</strong>: Uses <strong>skip connections</strong> to concatenate early & late feature maps of the same spatial shape channel-wise, preserving fine spatial details lost during downsampling.",
            "<strong>Upsampling</strong>: <strong>Interpolation + Convolution</strong> produces fewer <strong>checkerboard artifacts</strong> than transposed convolution."
          ]
        }
      ],
      cantoneseTip: "PPT 原裝 Geometric Mean 3×3 矩陣：[5, 16, 22; 6, 3, 18; 12, 3, 15] → 答案 8.77！Contraharmonic 口訣：「正去黑 (Q>0)、負去白 (Q<0)」。"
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
