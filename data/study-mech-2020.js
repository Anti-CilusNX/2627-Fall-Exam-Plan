/* ==========================================================================
   MECH 2020 — Statics and Dynamics
   Comprehensive Bilingual Detailed Notes (7 Chapters) & 100-Mark Mock Exam Paper
   Aligned with MECH 2020 F2F Lectures 2-13, Tutorials 1-12, and Assignments 1-7.
   ========================================================================== */

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["mech-2020"] = {
  detailedNotes: [
    // ======================================================================
    // CHAPTER 1: 2D & 3D Force Vectors, Components & Particle Equilibrium
    // ======================================================================
    {
      id: "m2020-note-1",
      title: {
        en: "Chapter 1: 2D & 3D Force Vectors, Components & Particle Equilibrium",
        zh: "第 1 章：二維與三維力向量、分量分解及質點平衡"
      },
      subtitle: {
        en: "Cartesian Vectors, Direction Cosines, Unit Position Vectors & Concurrent Force Equilibrium (Assignments 1–2, Tutorials 1–2)",
        zh: "笛卡兒向量、方向餘弦、位置單位向量及共點力系平衡（功課 1–2、導修課 1–2）"
      },
      concepts: [
        {
          en: "**Cartesian Force Vector & Unit Vectors:** In 3D space, any force $\\mathbf{F}$ acting along a line from point $A(x_A, y_A, z_A)$ to point $B(x_B, y_B, z_B)$ is resolved using its position vector $\\mathbf{r}_{AB} = (x_B - x_A)\\mathbf{i} + (y_B - y_A)\\mathbf{j} + (z_B - z_A)\\mathbf{k}$ and unit vector $\\mathbf{u}_{AB} = \\frac{\\mathbf{r}_{AB}}{|\\mathbf{r}_{AB}|}$. Multiplying by the scalar magnitude $F$ yields $\\mathbf{F} = F\\mathbf{u}_{AB} = F_x\\mathbf{i} + F_y\\mathbf{j} + F_z\\mathbf{k}$, allowing vector addition $\\mathbf{F}_R = \\sum \\mathbf{F}$ directly by component summation.",
          zh: "**笛卡兒力向量與單位向量：**在三維空間中，任何沿直線由點 $A(x_A, y_A, z_A)$ 指向點 $B(x_B, y_B, z_B)$ 的力 $\\mathbf{F}$，均可透過位置向量 $\\mathbf{r}_{AB} = (x_B - x_A)\\mathbf{i} + (y_B - y_A)\\mathbf{j} + (z_B - z_A)\\mathbf{k}$ 及單位向量 $\\mathbf{u}_{AB} = \\frac{\\mathbf{r}_{AB}}{|\\mathbf{r}_{AB}|}$ 表達。將純量大小 $F$ 乘以 $\\mathbf{u}_{AB}$ 即得 $\\mathbf{F} = F\\mathbf{u}_{AB} = F_x\\mathbf{i} + F_y\\mathbf{j} + F_z\\mathbf{k}$，隨後只需把各分量直接相加即可求得合力 $\\mathbf{F}_R = \\sum \\mathbf{F}$。"
        },
        {
          en: "**Coordinate Direction Angles ($\\alpha, \\beta, \\gamma$):** The orientation of a 3D vector $\\mathbf{F}$ relative to the positive $+x, +y, +z$ axes is uniquely defined by three angles between $0^\\circ$ and $180^\\circ$: $\\cos\\alpha = \\frac{F_x}{F}$, $\\cos\\beta = \\frac{F_y}{F}$, and $\\cos\\gamma = \\frac{F_z}{F}$. Because $\\mathbf{u}$ has unit length, the direction cosines always satisfy the identity $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.",
          zh: "**坐標方向角（$\\alpha, \\beta, \\gamma$）：**三維向量 $\\mathbf{F}$ 相對於正 $+x, +y, +z$ 軸的方向由三個介乎 $0^\\circ$ 至 $180^\\circ$ 的角度唯一確定：$\\cos\\alpha = \\frac{F_x}{F}$、$\\cos\\beta = \\frac{F_y}{F}$ 及 $\\cos\\gamma = \\frac{F_z}{F}$。由於單位向量 $\\mathbf{u}$ 長度為 $1$，三個方向餘弦必然滿足恆等式 $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$。"
        },
        {
          en: "**Equilibrium of a Particle:** A particle (or concurrent knot/ring where all lines of action intersect) remains at rest or moves at constant velocity iff $\\sum \\mathbf{F} = \\mathbf{0}$. In 2D this provides two independent scalar equations ($\\sum F_x = 0, \\sum F_y = 0$), and in 3D it provides three scalar equations ($\\sum F_x = 0, \\sum F_y = 0, \\sum F_z = 0$)—capable of solving at most 2 unknowns in 2D or 3 unknowns in 3D.",
          zh: "**質點平衡條件：**當所有力的作用線交於同一點（如繩結、吊環）時，系統可簡化為質點；其保持靜止或等速直線運動的充要條件為 $\\sum \\mathbf{F} = \\mathbf{0}$。在二維問題中提供兩條獨立純量方程（$\\sum F_x = 0, \\sum F_y = 0$），在三維問題中則提供三條獨立方程（$\\sum F_x = 0, \\sum F_y = 0, \\sum F_z = 0$），故最多可求解 2 個（2D）或 3 個（3D）未知數。"
        },
        {
          en: "**Cables, Springs & Frictionless Pulleys:** Flexible cables can only carry tension (pulling away from the particle along the cable). A continuous cable passing over a smooth (frictionless) pulley maintains constant tension $T$ on both sides. Linear elastic springs follow Hooke's law $F_s = k\\,s = k(L - L_0)$, where $k$ is stiffness and $s$ is stretch or compression from unstretched length $L_0$.",
          zh: "**纜索、彈簧與無摩擦滑輪：**柔性纜索只能承受拉力（沿纜索方向拉離質點）。同一條連續纜索繞過無摩擦滑輪時，兩側張力 $T$ 相等。線性彈性彈簧遵守虎克定律 $F_s = k\\,s = k(L - L_0)$，其中 $k$ 為勁度係數，$s$ 為相對於原長 $L_0$ 的伸長或壓縮量。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" role="img" aria-label="3D Cartesian force vector showing coordinate direction angles alpha beta gamma and concurrent cable node" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c1-arrK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker>
          <marker id="m2020-c1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
        </defs>
        <rect x="0" y="0" width="560" height="250" rx="8" fill="#ffffff"/>
        <!-- Axes -->
        <line x1="150" y1="160" x2="150" y2="28" stroke="#1e293b" stroke-width="2" marker-end="url(#m2020-c1-arrK)"/>
        <line x1="150" y1="160" x2="310" y2="160" stroke="#1e293b" stroke-width="2" marker-end="url(#m2020-c1-arrK)"/>
        <line x1="150" y1="160" x2="72" y2="222" stroke="#1e293b" stroke-width="2" marker-end="url(#m2020-c1-arrK)"/>
        <text x="157" y="34" font-size="13" font-weight="700" fill="#0f172a">z</text>
        <text x="315" y="164" font-size="13" font-weight="700" fill="#0f172a">y</text>
        <text x="58" y="232" font-size="13" font-weight="700" fill="#0f172a">x</text>
        <!-- Projection box -->
        <polygon points="150,160 250,160 212,190 112,190" fill="#eff6ff" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
        <line x1="212" y1="190" x2="212" y2="85" stroke="#64748b" stroke-dasharray="4 3" stroke-width="1.4"/>
        <line x1="150" y1="55" x2="212" y2="85" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
        <!-- Force Vector F -->
        <line x1="150" y1="160" x2="212" y2="85" stroke="#2563eb" stroke-width="3" marker-end="url(#m2020-c1-arrB)"/>
        <circle cx="150" cy="160" r="4" fill="#0f172a"/>
        <text x="220" y="80" font-size="14" font-weight="700" fill="#2563eb">F = F u</text>
        <text x="220" y="96" font-size="11.5" fill="#334155">(Fx i + Fy j + Fz k)</text>
        <!-- Direction Angle Arcs -->
        <path d="M 150 112 A 48 48 0 0 1 178 124" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="163" y="108" font-size="12" font-weight="700" fill="#dc2626">&#947;</text>
        <path d="M 183 120 A 52 52 0 0 1 200 160" fill="none" stroke="#059669" stroke-width="1.8"/>
        <text x="198" y="142" font-size="12" font-weight="700" fill="#059669">&#946;</text>
        <path d="M 125 180 A 32 32 0 0 0 176 128" fill="none" stroke="#d97706" stroke-width="1.6"/>
        <text x="122" y="152" font-size="12" font-weight="700" fill="#d97706">&#945;</text>
        <!-- Right side callout box -->
        <rect x="342" y="34" width="198" height="175" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="356" y="58" font-size="12.5" font-weight="700" fill="#0f172a">3D Vector Toolkit</text>
        <text x="356" y="80" font-size="11.5" fill="#1e293b">1. r_AB = B - A</text>
        <text x="356" y="100" font-size="11.5" fill="#1e293b">2. u_AB = r_AB / |r_AB|</text>
        <text x="356" y="120" font-size="11.5" fill="#2563eb" font-weight="600">3. F = F &#183; u_AB</text>
        <line x1="356" y1="134" x2="524" y2="134" stroke="#cbd5e1" stroke-width="1"/>
        <text x="356" y="154" font-size="11.5" fill="#dc2626" font-weight="600">&#931;Fx = 0, &#931;Fy = 0, &#931;Fz = 0</text>
        <text x="356" y="176" font-size="11" fill="#475569">cos&#178;&#945; + cos&#178;&#946; + cos&#178;&#947; = 1</text>
        <text x="356" y="196" font-size="11" fill="#475569">Always draw FBD first (-5m rule)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 1.1: 3D Cartesian force vector representation showing position-to-unit conversion, coordinate direction angles (α, β, γ), and scalar equilibrium equations.",
        zh: "圖 1.1：三維笛卡兒力向量表示法，展示由位置向量轉換為單位向量、三個坐標方向角（α, β, γ）及平衡方程。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Draw a Complete Particle FBD:** Isolate the concurrent junction (ring, knot, or hook) from all supports and cables, and label every known force, unknown cable tension (pointing away from the particle), and coordinate axes.",
          zh: "**步驟 1 — 繪畫完整質點自由體圖（FBD）：**將交匯節點（吊環、繩結或掛鉤）從支座與纜索中隔離出來，標註所有已知外力、未知纜索張力（一律背離節點）及坐標軸。"
        },
        {
          en: "**Step 2 — Convert Every Force to Cartesian Form:** For angled 2D forces use $F_x = F\\cos\\theta$ or slope triangles; for 3D cable forces compute $\\mathbf{r}_{AB} = (x_B-x_A)\\mathbf{i} + (y_B-y_A)\\mathbf{j} + (z_B-z_A)\\mathbf{k}$, divide by $|\\mathbf{r}_{AB}|$ to get $\\mathbf{u}_{AB}$, and write $\\mathbf{F} = F\\mathbf{u}_{AB}$.",
          zh: "**步驟 2 — 將所有力轉為笛卡兒向量：**二維力可利用三角函數或斜率三角形分解；三維纜索力則計算 $\\mathbf{r}_{AB} = (x_B-x_A)\\mathbf{i} + (y_B-y_A)\\mathbf{j} + (z_B-z_A)\\mathbf{k}$，除以 $|\\mathbf{r}_{AB}|$ 求單位向量 $\\mathbf{u}_{AB}$，再寫出 $\\mathbf{F} = F\\mathbf{u}_{AB}$。"
        },
        {
          en: "**Step 3 — Sum Components & Apply Equilibrium:** Collect $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ coefficients separately: $\\sum F_x = 0$, $\\sum F_y = 0$, $\\sum F_z = 0$ (or for resultant problems, $\\mathbf{F}_R = \\sum \\mathbf{F}$).",
          zh: "**步驟 3 — 分量求和並應用平衡條件：**分別整合 $\\mathbf{i}, \\mathbf{j}, \\mathbf{k}$ 各項係數，列出 $\\sum F_x = 0$、$\\sum F_y = 0$ 及 $\\sum F_z = 0$（若為求合力問題，則計算 $\\mathbf{F}_R = \\sum \\mathbf{F}$）。"
        },
        {
          en: "**Step 4 — Solve Strategically & Verify Signs:** Solve the scalar equation with the fewest unknowns first (e.g., if one cable lies in the $xz$-plane, use $\\sum F_y = 0$ first!). Ensure all cable tensions turn out positive—a negative cable tension indicates a geometry or sign error.",
          zh: "**步驟 4 — 選擇最簡方程求解並核對正負號：**優先求解未知數最少的那一條方程（例如若某纜索位於 $xz$ 平面內，先解 $\\sum F_y = 0$！）。所有纜索張力結果必須為正值；若出現負號代表幾何坐標或方向假設有誤。"
        },
        {
          en: "**Step 5 — Report Magnitudes, Angles & 2 d.p. Rounding:** Compute resultant magnitude $F_R = \\sqrt{F_{Rx}^2 + F_{Ry}^2 + F_{Rz}^2}$ and angles via $\\alpha = \\cos^{-1}(F_{Rx}/F_R)$ etc., keeping 4+ significant digits internally and rounding final answers to **2 decimal places**.",
          zh: "**步驟 5 — 輸出大小、方向角並保留兩位小數：**利用 $F_R = \\sqrt{F_{Rx}^2 + F_{Ry}^2 + F_{Rz}^2}$ 及 $\\alpha = \\cos^{-1}(F_{Rx}/F_R)$ 等公式求角度；中間過程保留至少 4 位有效數字，最終答案四捨五入至**小數點後兩位**。"
        }
      ],
      workedExample: {
        problem: {
          en: "Two forces act on a structural bracket at point $A$. Force $\\mathbf{F}_1$ has magnitude $400\\text{ N}$ and acts along the line from $A(0, 0, 3)\\text{ m}$ to $B(2, -2, 0)\\text{ m}$. Force $\\mathbf{F}_2 = \\{150\\mathbf{i} + 240\\mathbf{j} - 180\\mathbf{k}\\}\\text{ N}$. Determine the magnitude of the resultant force $\\mathbf{F}_R$ and its coordinate direction angles $\\alpha, \\beta, \\gamma$ (to 2 decimal places).",
          zh: "兩個力同時作用於結構支架的 $A$ 點。力 $\\mathbf{F}_1$ 大小為 $400\\text{ N}$，方向沿點 $A(0, 0, 3)\\text{ m}$ 指向點 $B(2, -2, 0)\\text{ m}$；另一力為 $\\mathbf{F}_2 = \\{150\\mathbf{i} + 240\\mathbf{j} - 180\\mathbf{k}\\}\\text{ N}$。求合力 $\\mathbf{F}_R$ 的大小及其坐標方向角 $\\alpha, \\beta, \\gamma$（取至小數點後兩位）。"
        },
        steps: [
          {
            en: "**1. Position & unit vector for $\\mathbf{F}_1$:** $\\mathbf{r}_{AB} = (2-0)\\mathbf{i} + (-2-0)\\mathbf{j} + (0-3)\\mathbf{k} = \\{2\\mathbf{i} - 2\\mathbf{j} - 3\\mathbf{k}\\}\\text{ m}$. Magnitude $|\\mathbf{r}_{AB}| = \\sqrt{2^2 + (-2)^2 + (-3)^2} = \\sqrt{17} = 4.1231\\text{ m}$. Hence $\\mathbf{u}_{AB} = \\frac{2}{\\sqrt{17}}\\mathbf{i} - \\frac{2}{\\sqrt{17}}\\mathbf{j} - \\frac{3}{\\sqrt{17}}\\mathbf{k}$.",
            zh: "**1. 求 $\\mathbf{F}_1$ 的位置及單位向量：**$\\mathbf{r}_{AB} = (2-0)\\mathbf{i} + (-2-0)\\mathbf{j} + (0-3)\\mathbf{k} = \\{2\\mathbf{i} - 2\\mathbf{j} - 3\\mathbf{k}\\}\\text{ m}$，長度 $|\\mathbf{r}_{AB}| = \\sqrt{2^2 + (-2)^2 + (-3)^2} = \\sqrt{17} = 4.1231\\text{ m}$，故 $\\mathbf{u}_{AB} = \\frac{2}{\\sqrt{17}}\\mathbf{i} - \\frac{2}{\\sqrt{17}}\\mathbf{j} - \\frac{3}{\\sqrt{17}}\\mathbf{k}$。"
          },
          {
            en: "**2. Express $\\mathbf{F}_1$ in Cartesian form:** $\\mathbf{F}_1 = 400\\,\\mathbf{u}_{AB} = \\{194.03\\mathbf{i} - 194.03\\mathbf{j} - 291.04\\mathbf{k}\\}\\text{ N}$ (retaining full precision: $194.0285\\mathbf{i} - 194.0285\\mathbf{j} - 291.0428\\mathbf{k}$).",
            zh: "**2. 以笛卡兒向量寫出 $\\mathbf{F}_1$：**$\\mathbf{F}_1 = 400\\,\\mathbf{u}_{AB} = \\{194.03\\mathbf{i} - 194.03\\mathbf{j} - 291.04\\mathbf{k}\\}\\text{ N}$（中間保留高精度 $194.0285\\mathbf{i} - 194.0285\\mathbf{j} - 291.0428\\mathbf{k}$）。"
          },
          {
            en: "**3. Resultant vector $\\mathbf{F}_R = \\mathbf{F}_1 + \\mathbf{F}_2$:** $$\\mathbf{F}_R = (194.0285 + 150)\\mathbf{i} + (-194.0285 + 240)\\mathbf{j} + (-291.0428 - 180)\\mathbf{k} = \\{344.03\\mathbf{i} + 45.97\\mathbf{j} - 471.04\\mathbf{k}\\}\\text{ N}$$",
            zh: "**3. 計算合力向量 $\\mathbf{F}_R = \\mathbf{F}_1 + \\mathbf{F}_2$：**$$\\mathbf{F}_R = (194.0285 + 150)\\mathbf{i} + (-194.0285 + 240)\\mathbf{j} + (-291.0428 - 180)\\mathbf{k} = \\{344.03\\mathbf{i} + 45.97\\mathbf{j} - 471.04\\mathbf{k}\\}\\text{ N}$$"
          },
          {
            en: "**4. Magnitude & direction angles:** $F_R = \\sqrt{344.0285^2 + 45.9715^2 + (-471.0428)^2} = 585.11\\text{ N}$. Then $\\alpha = \\cos^{-1}\\!\\left(\\frac{344.0285}{585.1066}\\right) = 53.99^\\circ$, $\\beta = \\cos^{-1}\\!\\left(\\frac{45.9715}{585.1066}\\right) = 85.49^\\circ$, and $\\gamma = \\cos^{-1}\\!\\left(\\frac{-471.0428}{585.1066}\\right) = 143.62^\\circ$.",
            zh: "**4. 計算合力大小與方向角：**$F_R = \\sqrt{344.0285^2 + 45.9715^2 + (-471.0428)^2} = 585.11\\text{ N}$。接著 $\\alpha = \\cos^{-1}\\!\\left(\\frac{344.0285}{585.1066}\\right) = 53.99^\\circ$，$\\beta = \\cos^{-1}\\!\\left(\\frac{45.9715}{585.1066}\\right) = 85.49^\\circ$，$\\gamma = \\cos^{-1}\\!\\left(\\frac{-471.0428}{585.1066}\\right) = 143.62^\\circ$。"
          }
        ],
        answer: {
          en: "$F_R = 585.11\\text{ N}$, $\\alpha = 53.99^\\circ$, $\\beta = 85.49^\\circ$, $\\gamma = 143.62^\\circ$ (Check: $\\cos^2 53.99^\\circ + \\cos^2 85.49^\\circ + \\cos^2 143.62^\\circ = 1.00$).",
          zh: "$F_R = 585.11\\text{ N}$，$\\alpha = 53.99^\\circ$，$\\beta = 85.49^\\circ$，$\\gamma = 143.62^\\circ$（驗算：$\\cos^2 53.99^\\circ + \\cos^2 85.49^\\circ + \\cos^2 143.62^\\circ = 1.00$）。"
        }
      },
      examTraps: [
        {
          en: "**Reversed Head-minus-Tail Subtraction:** Computing $\\mathbf{r}_{AB} = A - B$ instead of $B - A$ flips all three force component signs. Always check the physical quadrant of each component against your sketch.",
          zh: "**位置向量「終點減起點」反轉：**誤寫成 $A - B$ 而非 $B - A$ 會令三個力分量正負號全錯，務必與立體草圖的象限方向核對。"
        },
        {
          en: "**Mass vs. Weight ($\\text{kg}$ vs. $\\text{N}$):** Assignments frequently give crate mass (e.g., $1600\\text{ kg}$ or $200\\text{ kg}$). Never add kilograms directly into $\\sum F_z = 0$ without multiplying by $g = 9.81\\text{ m/s}^2$!",
          zh: "**混淆質量與重力（$\\text{kg}$ 與 $\\text{N}$）：**題目常給出貨物質量（如 $1600\\text{ kg}$ 或 $200\\text{ kg}$），切勿未乘 $g = 9.81\\text{ m/s}^2$ 就直接代入平衡方程！"
        },
        {
          en: "**Dropping the Minus Sign in $\\cos^{-1}$:** If $F_{Rz} < 0$, the angle $\\gamma = \\cos^{-1}(F_{Rz}/F_R)$ MUST be obtuse ($> 90^\\circ$). Dropping the sign gives an acute angle in the wrong half-space.",
          zh: "**求反餘弦時漏掉負號：**當 $F_{Rz} < 0$ 時，$\\gamma = \\cos^{-1}(F_{Rz}/F_R)$ 必為鈍角（$> 90^\\circ$）；若忽略負號便會得出錯誤的銳角。"
        },
        {
          en: "**Omitting the FBD or Rounding Early:** Under MECH 2020 marking rules, omitting a labeled FBD costs **-5 marks**, and rounding intermediate components to 2 d.p. early can shift final angles by $0.05^\\circ$—violating the **2 d.p. accuracy rule (-5 marks)**.",
          zh: "**漏畫 FBD 或過早四捨五入：**按 MECH 2020 評分標準，缺少標示清楚的自由體圖會扣 **5 分**；若在中間步驟過早取兩位小數，可能令最終角度偏差，亦會因**未達兩位小數精度而被扣 5 分**。"
        }
      ]
    },

    // ======================================================================
    // CHAPTER 2: Moments, Couples & 3D Equivalent Systems
    // ======================================================================
    {
      id: "m2020-note-2",
      title: {
        en: "Chapter 2: Moments, Couples & 3D Equivalent Systems",
        zh: "第 2 章：力矩、力偶及三維等效力系簡化"
      },
      subtitle: {
        en: "Scalar & Vector Moments (r × F), Moment About an Axis, Couples & Equivalent Force-Couple Reduction (Assignment 3, Tutorial 3)",
        zh: "純量與向量力矩（r × F）、對軸力矩、力偶及等效力－力偶系統（功課 3、導修課 3）"
      },
      concepts: [
        {
          en: "**Moment of a Force About a Point ($\\mathbf{M}_O = \\mathbf{r} \\times \\mathbf{F}$):** In 2D, the scalar moment about point $O$ is $M_O = \\pm F\\,d$, where $d$ is the perpendicular distance from $O$ to the force's line of action (usually $+\\text{CCW}$, $-\\text{CW}$). In 3D, $\\mathbf{M}_O = \\mathbf{r}_{OA} \\times \\mathbf{F}$ is evaluated as a $3\\times 3$ determinant where $\\mathbf{r}_{OA}$ points from reference point $O$ to any point $A$ on the line of action of $\\mathbf{F}$ (Principle of Transmissibility).",
          zh: "**力對一點的力矩（$\\mathbf{M}_O = \\mathbf{r} \\times \\mathbf{F}$）：**在二維問題中，對 $O$ 點的純量力矩為 $M_O = \\pm F\\,d$，其中 $d$ 為 $O$ 至力作用線的垂直距離（一般取逆時針為正）。在三維空間中，$\\mathbf{M}_O = \\mathbf{r}_{OA} \\times \\mathbf{F}$ 可用 $3\\times 3$ 行列式計算，而 $\\mathbf{r}_{OA}$ 可由參考點 $O$ 指向力 $\\mathbf{F}$ 作用線上的任意一點 $A$（力的可傳性原理）。"
        },
        {
          en: "**Varignon's Theorem (Principle of Moments):** The moment of a force about a point equals the sum of the moments of its orthogonal components about that same point: $M_O = F_y x - F_x y$ (2D). Resolving $\\mathbf{F}$ into horizontal and vertical components at a known coordinate often eliminates tedious trigonometry for perpendicular distances.",
          zh: "**伐里農定理（力矩定理）：**一個力對某點的力矩等於其各正交分力對同一點力矩的代數和（二維：$M_O = F_y x - F_x y$）。在已知坐標點將力分解為水平與鉛垂分力，通常比直接找斜向垂直力臂更快捷準確。"
        },
        {
          en: "**Moment About a Specified Axis ($M_a$):** The scalar tendency of $\\mathbf{F}$ to rotate a body about an axis $a$ (defined by unit vector $\\mathbf{u}_a$) is the scalar triple product $M_a = \\mathbf{u}_a \\cdot (\\mathbf{r} \\times \\mathbf{F})$, where $\\mathbf{r}$ runs from any point on axis $a$ to any point on the line of action of $\\mathbf{F}$. Written as a vector, $\\mathbf{M}_a = M_a \\mathbf{u}_a$.",
          zh: "**力對指定軸的力矩（$M_a$）：**力 $\\mathbf{F}$ 使剛體繞指定軸 $a$（單位向量為 $\\mathbf{u}_a$）轉動的純量趨勢由混合積給出：$M_a = \\mathbf{u}_a \\cdot (\\mathbf{r} \\times \\mathbf{F})$，其中 $\\mathbf{r}$ 由軸 $a$ 上任一點指向力作用線上任一點；向量形式為 $\\mathbf{M}_a = M_a \\mathbf{u}_a$。"
        },
        {
          en: "**Couple Moments & Force-Couple Reduction:** A couple consists of two equal, opposite, parallel, non-collinear forces of magnitude $F$ separated by perpendicular distance $d$. Its moment $\\mathbf{M} = \\mathbf{r} \\times \\mathbf{F}$ ($M = F\\,d$) is a free vector independent of reference point! Any general 3D system can be reduced at a chosen point $O$ to a single resultant force $\\mathbf{F}_R = \\sum \\mathbf{F}$ and resultant couple moment $\\mathbf{M}_{RO} = \\sum (\\mathbf{r} \\times \\mathbf{F}) + \\sum \\mathbf{M}_c$.",
          zh: "**力偶矩與等效力－力偶簡化：**力偶由一對大小相等、方向相反、平行且不共線的力組成，垂直間距為 $d$，其力偶矩 $\\mathbf{M} = \\mathbf{r} \\times \\mathbf{F}$（大小 $M = F\\,d$）屬於自由向量，對空間任一點產生的轉動效應皆相同。任何三維力系均可簡化為作用於指定點 $O$ 的單一合力 $\\mathbf{F}_R = \\sum \\mathbf{F}$ 與合力偶矩 $\\mathbf{M}_{RO} = \\sum (\\mathbf{r} \\times \\mathbf{F}) + \\sum \\mathbf{M}_c$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 245" role="img" aria-label="3D moment arm r cross F diagram showing bent pipe and transmissibility of cable force" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c2-arrK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker>
          <marker id="m2020-c2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
        </defs>
        <rect x="0" y="0" width="560" height="245" rx="8" fill="#ffffff"/>
        <!-- Axes -->
        <line x1="120" y1="165" x2="120" y2="30" stroke="#1e293b" stroke-width="1.8" marker-end="url(#m2020-c2-arrK)"/>
        <line x1="120" y1="165" x2="310" y2="165" stroke="#1e293b" stroke-width="1.8" marker-end="url(#m2020-c2-arrK)"/>
        <line x1="120" y1="165" x2="50" y2="220" stroke="#1e293b" stroke-width="1.8" marker-end="url(#m2020-c2-arrK)"/>
        <text x="126" y="34" font-size="13" font-weight="700" fill="#0f172a">z</text>
        <text x="315" y="169" font-size="13" font-weight="700" fill="#0f172a">y</text>
        <text x="37" y="228" font-size="13" font-weight="700" fill="#0f172a">x</text>
        <!-- Bent Pipe O -> A -> B -->
        <polyline points="120,165 225,165 182,198 182,92" fill="none" stroke="#475569" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="120" cy="165" r="4" fill="#0f172a"/>
        <circle cx="225" cy="165" r="3.5" fill="#0f172a"/>
        <circle cx="182" cy="92" r="4.5" fill="#2563eb"/>
        <circle cx="70" cy="204" r="4" fill="#dc2626"/>
        <text x="104" y="156" font-size="12" font-weight="700" fill="#0f172a">O</text>
        <text x="228" y="156" font-size="12" font-weight="700" fill="#0f172a">A</text>
        <text x="188" y="84" font-size="12" font-weight="700" fill="#0f172a">B(0.9, 1.2, 0.8)</text>
        <text x="56" y="196" font-size="12" font-weight="700" fill="#dc2626">C(1.5, 0, 0)</text>
        <!-- Position vectors r_OB and r_OC -->
        <line x1="120" y1="165" x2="177" y2="97" stroke="#059669" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#m2020-c2-arrK)"/>
        <text x="122" y="116" font-size="12" font-weight="700" fill="#059669">r_OB</text>
        <!-- Force T_BC -->
        <line x1="182" y1="92" x2="82" y2="192" stroke="#dc2626" stroke-width="2.8" marker-end="url(#m2020-c2-arrR)"/>
        <text x="90" y="138" font-size="12.5" font-weight="700" fill="#dc2626">T = 650 N</text>
        <!-- Moment M_O arrow -->
        <path d="M 103 158 C 94 176, 118 188, 134 175" fill="none" stroke="#2563eb" stroke-width="2.4" marker-end="url(#m2020-c2-arrB)"/>
        <text x="72" y="176" font-size="12" font-weight="700" fill="#2563eb">M_O</text>
        <!-- Determinant Card -->
        <rect x="336" y="26" width="208" height="192" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="350" y="50" font-size="12.5" font-weight="700" fill="#0f172a">Cross Product &amp; Transmissibility</text>
        <text x="350" y="74" font-size="12" font-weight="700" fill="#2563eb">M_O = r_OB &#215; T = r_OC &#215; T</text>
        <text x="352" y="98" font-size="11.5" font-family="monospace" fill="#1e293b">|  i    j    k  |</text>
        <text x="352" y="114" font-size="11.5" font-family="monospace" fill="#1e293b">| rx   ry   rz  |</text>
        <text x="352" y="130" font-size="11.5" font-family="monospace" fill="#1e293b">| Fx   Fy   Fz  |</text>
        <line x1="350" y1="146" x2="528" y2="146" stroke="#cbd5e1" stroke-width="1"/>
        <text x="350" y="166" font-size="11.5" fill="#dc2626" font-weight="600">Watch middle term sign:</text>
        <text x="350" y="184" font-size="11.5" fill="#1e293b">-j (rx&#183;Fz - rz&#183;Fx)</text>
        <text x="350" y="204" font-size="11" fill="#475569">M_axis = u_a &#183; (r &#215; F)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 2.1: 3D moment calculation M_O = r × T on a bent pipe, illustrating that any point along the force's line of action (such as B or C) gives the exact same moment.",
        zh: "圖 2.1：彎管上的三維力矩 M_O = r × T，顯示沿力作用線上的任意點（如 B 或 C）均得出完全相同的力矩向量。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Pick the Simplest Reference Vector $\\mathbf{r}$:** Start $\\mathbf{r}$ at the moment center $O$ and end at the simplest coordinate on the force's line of action (often an axis intercept like $C(1.5, 0, 0)$, saving algebra via Transmissibility!).",
          zh: "**步驟 1 — 選取最簡單的位置向量 $\\mathbf{r}$：**由力矩中心 $O$ 出發，終點可選在力作用線上坐標最簡潔的一點（例如軸截點 $C(1.5, 0, 0)$），善用力的可傳性大幅減少代數運算。"
        },
        {
          en: "**Step 2 — Convert Force $\\mathbf{F}$ into Cartesian Components:** Compute $\\mathbf{F} = F\\mathbf{u}_{BC} = F_x\\mathbf{i} + F_y\\mathbf{j} + F_z\\mathbf{k}$ before assembling the cross product.",
          zh: "**步驟 2 — 將力 $\\mathbf{F}$ 化為笛卡兒分量：**先計算 $\\mathbf{F} = F\\mathbf{u}_{BC} = F_x\\mathbf{i} + F_y\\mathbf{j} + F_z\\mathbf{k}$，再代入外積行列式。"
        },
        {
          en: "**Step 3 — Expand $\\mathbf{r} \\times \\mathbf{F}$ Carefully:** Use $\\mathbf{M}_O = (r_y F_z - r_z F_y)\\mathbf{i} - (r_x F_z - r_z F_x)\\mathbf{j} + (r_x F_y - r_y F_x)\\mathbf{k}$, double-checking the negative sign on the $\\mathbf{j}$ cofactor.",
          zh: "**步驟 3 — 小心展開外積 $\\mathbf{r} \\times \\mathbf{F}$：**依公式 $\\mathbf{M}_O = (r_y F_z - r_z F_y)\\mathbf{i} - (r_x F_z - r_z F_x)\\mathbf{j} + (r_x F_y - r_y F_x)\\mathbf{k}$ 展開，特別留意 $\\mathbf{j}$ 項前的負號。"
        },
        {
          en: "**Step 4 — Check Orthogonality & Axis Projection:** Verify $\\mathbf{M}_O \\cdot \\mathbf{r} = 0$ and $\\mathbf{M}_O \\cdot \\mathbf{F} = 0$. If the moment about axis $a$ is required, take the dot product $M_a = \\mathbf{u}_a \\cdot \\mathbf{M}_O$.",
          zh: "**步驟 4 — 正交檢驗與軸向投影：**核對 $\\mathbf{M}_O \\cdot \\mathbf{r} = 0$ 及 $\\mathbf{M}_O \\cdot \\mathbf{F} = 0$ 作為驗算；若題目要求對某軸 $a$ 的力矩，再取點積 $M_a = \\mathbf{u}_a \\cdot \\mathbf{M}_O$。"
        },
        {
          en: "**Step 5 — Add Free Couple Moments (for Equivalent Systems):** Remember couples are already moments; add $\\sum \\mathbf{M}_c$ directly into $\\mathbf{M}_{RO}$ (never multiply a couple moment by a distance again!).",
          zh: "**步驟 5 — 疊加自由力偶矩（等效力系）：**力偶本身已經是力矩，計算合簡化力矩 $\\mathbf{M}_{RO}$ 時直接將 $\\sum \\mathbf{M}_c$ 相加，切勿再乘距離！"
        }
      ],
      workedExample: {
        problem: {
          en: "A bent pipe $OAB$ runs from the origin $O(0, 0, 0)$ to $A(0, 1.2, 0)\\text{ m}$ and then to $B(0.9, 1.2, 0.8)\\text{ m}$. A taut cable pulls from $B$ toward anchor $C(1.5, 0, 0)\\text{ m}$ with tension $T = 650\\text{ N}$. Determine the moment $\\mathbf{M}_O$ about $O$ in Cartesian vector form and its magnitude $|\\mathbf{M}_O|$ (to 2 d.p.).",
          zh: "一根彎管 $OAB$ 由原點 $O(0, 0, 0)$ 延伸至 $A(0, 1.2, 0)\\text{ m}$，再彎折至 $B(0.9, 1.2, 0.8)\\text{ m}$。一條拉緊的纜索由 $B$ 拉向地錨 $C(1.5, 0, 0)\\text{ m}$，張力 $T = 650\\text{ N}$。求該拉力對原點 $O$ 的力矩向量 $\\mathbf{M}_O$ 及其大小 $|\\mathbf{M}_O|$（取兩位小數）。"
        },
        steps: [
          {
            en: "**1. Cable vector $\\mathbf{T}_{BC}$:** $\\mathbf{r}_{BC} = (1.5 - 0.9)\\mathbf{i} + (0 - 1.2)\\mathbf{j} + (0 - 0.8)\\mathbf{k} = \\{0.6\\mathbf{i} - 1.2\\mathbf{j} - 0.8\\mathbf{k}\\}\\text{ m}$. Length $L_{BC} = \\sqrt{0.6^2 + (-1.2)^2 + (-0.8)^2} = \\sqrt{2.44} = 1.5620\\text{ m}$. Thus $\\mathbf{T}_{BC} = 650\\,\\frac{\\mathbf{r}_{BC}}{1.56205} = \\{249.67\\mathbf{i} - 499.34\\mathbf{j} - 332.90\\mathbf{k}\\}\\text{ N}$.",
            zh: "**1. 求纜索力向量 $\\mathbf{T}_{BC}$：**$\\mathbf{r}_{BC} = (1.5 - 0.9)\\mathbf{i} + (0 - 1.2)\\mathbf{j} + (0 - 0.8)\\mathbf{k} = \\{0.6\\mathbf{i} - 1.2\\mathbf{j} - 0.8\\mathbf{k}\\}\\text{ m}$，長度 $L_{BC} = \\sqrt{0.6^2 + 1.2^2 + 0.8^2} = \\sqrt{2.44} = 1.5620\\text{ m}$，故 $\\mathbf{T}_{BC} = \\{249.67\\mathbf{i} - 499.34\\mathbf{j} - 332.90\\mathbf{k}\\}\\text{ N}$。"
          },
          {
            en: "**2. Set up $\\mathbf{M}_O = \\mathbf{r}_{OB} \\times \\mathbf{T}_{BC}$ with $\\mathbf{r}_{OB} = \\{0.9\\mathbf{i} + 1.2\\mathbf{j} + 0.8\\mathbf{k}\\}\\text{ m}$:** $$\\mathbf{M}_O = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 0.9 & 1.2 & 0.8 \\\\ 249.672 & -499.344 & -332.896 \\end{vmatrix}$$",
            zh: "**2. 以 $\\mathbf{r}_{OB} = \\{0.9\\mathbf{i} + 1.2\\mathbf{j} + 0.8\\mathbf{k}\\}\\text{ m}$ 建立外積行列式：**$$\\mathbf{M}_O = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 0.9 & 1.2 & 0.8 \\\\ 249.672 & -499.344 & -332.896 \\end{vmatrix}$$"
          },
          {
            en: "**3. Expand components (and verify via $\\mathbf{r}_{OC} = 1.5\\mathbf{i}$):** $M_{Ox} = (1.2)(-332.896) - (0.8)(-499.344) = 0.00\\text{ N}\\cdot\\text{m}$; $M_{Oy} = -[(0.9)(-332.896) - (0.8)(249.672)] = +499.34\\text{ N}\\cdot\\text{m}$; $M_{Oz} = (0.9)(-499.344) - (1.2)(249.672) = -749.02\\text{ N}\\cdot\\text{m}$. (Notice sliding $\\mathbf{T}$ to $C(1.5,0,0)$ immediately gives $1.5\\mathbf{i}\\times\\mathbf{T} = 499.34\\mathbf{j} - 749.02\\mathbf{k}$, confirming $M_{Ox}=0$!)",
            zh: "**3. 展開各分量（並以 $\\mathbf{r}_{OC} = 1.5\\mathbf{i}$ 驗算）：**$M_{Ox} = 0.00\\text{ N}\\cdot\\text{m}$；$M_{Oy} = +499.34\\text{ N}\\cdot\\text{m}$；$M_{Oz} = -749.02\\text{ N}\\cdot\\text{m}$。（留意將 $\\mathbf{T}$ 滑移至 $C(1.5,0,0)$ 即得 $1.5\\mathbf{i}\\times\\mathbf{T} = 499.34\\mathbf{j} - 749.02\\mathbf{k}$，直接確認 $M_{Ox}=0$！）"
          },
          {
            en: "**4. Compute magnitude:** $|\\mathbf{M}_O| = \\sqrt{0^2 + 499.344^2 + (-749.016)^2} = 900.20\\text{ N}\\cdot\\text{m}$.",
            zh: "**4. 計算力矩大小：**$|\\mathbf{M}_O| = \\sqrt{0^2 + 499.344^2 + (-749.016)^2} = 900.20\\text{ N}\\cdot\\text{m}$。"
          }
        ],
        answer: {
          en: "$\\mathbf{M}_O = \\{0.00\\mathbf{i} + 499.34\\mathbf{j} - 749.02\\mathbf{k}\\}\\text{ N}\\cdot\\text{m}$, $|\\mathbf{M}_O| = 900.20\\text{ N}\\cdot\\text{m}$.",
          zh: "對原點力矩向量 $\\mathbf{M}_O = \\{0.00\\mathbf{i} + 499.34\\mathbf{j} - 749.02\\mathbf{k}\\}\\text{ N}\\cdot\\text{m}$，力矩大小 $|\\mathbf{M}_O| = 900.20\\text{ N}\\cdot\\text{m}$。"
        }
      },
      examTraps: [
        {
          en: "**Reversing Cross-Product Order ($\\mathbf{F} \\times \\mathbf{r}$):** Computing $\\mathbf{F} \\times \\mathbf{r}$ negates every component because $\\mathbf{F} \\times \\mathbf{r} = -(\\mathbf{r} \\times \\mathbf{F})$. Position vector $\\mathbf{r}$ (pointing FROM moment center TO the force) ALWAYS goes in row 2!",
          zh: "**外積次序顛倒（誤算 $\\mathbf{F} \\times \\mathbf{r}$）：**由於 $\\mathbf{F} \\times \\mathbf{r} = -(\\mathbf{r} \\times \\mathbf{F})$，順序錯了會令三個分量全數反號。第二行永遠放「由力矩中心指向受力點」的 $\\mathbf{r}$！"
        },
        {
          en: "**Forgetting the Minus Sign on the $\\mathbf{j}$-Component:** The middle determinant term is $-(r_x F_z - r_z F_x)\\mathbf{j} = (r_z F_x - r_x F_z)\\mathbf{j}$. Missing that negative sign is the single most common Assignment 3 slip.",
          zh: "**漏掉 $\\mathbf{j}$ 分量的負號：**行列式中間項為 $-(r_x F_z - r_z F_x)\\mathbf{j}$，這是功課 3 最常見的計算失誤。"
        },
        {
          en: "**Multiplying a Couple Moment by Position $\\mathbf{r}$:** Couples already have units of $\\text{N}\\cdot\\text{m}$; add them straight to $\\sum (\\mathbf{r} \\times \\mathbf{F})$, never cross them with $\\mathbf{r}$.",
          zh: "**將力偶矩再乘力臂：**力偶矩單位已是 $\\text{N}\\cdot\\text{m}$，簡化時直接與 $\\sum (\\mathbf{r} \\times \\mathbf{F})$ 相加，不可再與 $\\mathbf{r}$ 作外積。"
        }
      ]
    },

    // ======================================================================
    // CHAPTER 3: Rigid Body Equilibrium & Mandatory Free Body Diagrams (2D/3D)
    // ======================================================================
    {
      id: "m2020-note-3",
      title: {
        en: "Chapter 3: Rigid Body Equilibrium & Mandatory Free Body Diagrams",
        zh: "第 3 章：剛體平衡及強制性自由體圖（FBD）"
      },
      subtitle: {
        en: "Support Reactions (Roller, Pin, Fixed), Two- & Three-Force Members, Distributed Loads & 3D Bearings (Assignment 4, Tutorial 4)",
        zh: "支座反力（滾軸、鉸鏈、固定端）、二力及三力構件、分佈載荷與三維軸承（功課 4、導修課 4）"
      },
      concepts: [
        {
          en: "**Equations of Rigid Body Equilibrium:** Unlike particles, rigid bodies can translate and rotate. In 2D, equilibrium requires $\\sum F_x = 0$, $\\sum F_y = 0$, and $\\sum M_O = 0$ about any point $O$ (3 independent equations). In 3D, $\\sum \\mathbf{F} = \\mathbf{0}$ and $\\sum \\mathbf{M}_O = \\mathbf{0}$ give 6 scalar equations.",
          zh: "**剛體平衡方程：**剛體除了平動之外亦會轉動。二維剛體平衡須滿足三條獨立方程：$\\sum F_x = 0$、$\\sum F_y = 0$ 及對任一點的 $\\sum M_O = 0$；三維剛體則由 $\\sum \\mathbf{F} = \\mathbf{0}$ 與 $\\sum \\mathbf{M}_O = 0$ 提供共 6 條純量方程。"
        },
        {
          en: "**Standard 2D Support Reactions:** Match each constraint to the degree(s) of freedom it prevents: (1) **Cable / Link**: 1 unknown tension along cable; (2) **Roller / Smooth Surface / Rocker**: 1 unknown normal force $N$ perpendicular to surface; (3) **Smooth Pin / Hinge**: 2 unknown perpendicular components $(A_x, A_y)$; (4) **Fixed / Cantilever Support**: 3 unknowns $(A_x, A_y, M_A)$.",
          zh: "**常見二維支座反力類型：**每種約束對應其阻止的運動自由度：(1) **纜索／鏈桿**：1 個沿線方向的未知拉力；(2) **滾軸／光滑接觸面**：1 個垂直於支承面的正壓力 $N$；(3) **光滑鉸鏈（Pin）**：2 個正交反力分量 $(A_x, A_y)$；(4) **固定端（Fixed）**：3 個未知量 $(A_x, A_y, M_A)$。"
        },
        {
          en: "**Two-Force Members & Three-Force Members:** Any weightless member pin-connected at only two points with no intermediate loads or couples is a **two-force member**—its internal force MUST act along the straight line joining the two pins (pure tension or compression, reducing 4 pin components to 1 scalar magnitude!). A **three-force member** in equilibrium must have all three forces either concurrent or parallel.",
          zh: "**二力構件與三力構件：**若輕質構件僅在兩端點受鉸接且中間無外力或力偶，則必為**二力構件**——其受力方向必定沿兩鉸接點連線（純拉或純壓，將 4 個未知分量大幅簡化為 1 個未知大小！）。處於平衡的三力構件，其三個力必定匯交於一點或互相平行。"
        },
        {
          en: "**Distributed Loads & Constraints (Redundancy):** A distributed load $w(x)$ ($\\text{N/m}$) is replaced for external reaction calculation by a single resultant $F_R = \\int w(x)\\,dx$ (the area under the loading diagram) acting through its centroid $\\bar{x}$ (midpoint $\\frac{L}{2}$ for uniform rectangle; $\\frac{1}{3}$ from tall end for triangle). A 2D body with $>3$ unknown reactions is statically indeterminate; parallel or concurrent reactions represent improper constraints.",
          zh: "**分佈載荷與靜不定判斷：**計算外部支座反力時，分佈載荷 $w(x)$（$\\text{N/m}$）可等效替代為集中力 $F_R = \\int w(x)\\,dx$（載荷圖面積），作用於形心 $\\bar{x}$（矩形為中點 $\\frac{L}{2}$，三角形為距高端 $\\frac{1}{3}$ 處）。若二維剛體未知反力超過 3 個，則屬靜不定；若所有反力線平行或交於一點，則為不當約束。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" role="img" aria-label="Cantilever boom rigid body Free Body Diagram showing pin reactions Ax Ay cable tension T_BC and loads" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c3-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c3-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
          <marker id="m2020-c3-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
          <pattern id="m2020-c3-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1.5"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="560" height="250" rx="8" fill="#ffffff"/>
        <!-- Wall hatch on left (dashed reference for FBD) -->
        <rect x="52" y="25" width="16" height="190" fill="url(#m2020-c3-hatch)" stroke="#94a3b8" stroke-dasharray="3 3"/>
        <text x="20" y="20" font-size="11" font-weight="700" fill="#059669">FBD: Boom AB isolated</text>
        <!-- Boom AB -->
        <rect x="108" y="134" width="230" height="14" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
        <circle cx="114" cy="141" r="4" fill="#0f172a"/>
        <circle cx="223" cy="141" r="3" fill="#0f172a"/>
        <circle cx="332" cy="141" r="4" fill="#0f172a"/>
        <text x="116" y="164" font-size="12" font-weight="700" fill="#0f172a">A</text>
        <text x="228" y="164" font-size="12" font-weight="700" fill="#0f172a">D</text>
        <text x="340" y="145" font-size="12" font-weight="700" fill="#0f172a">B</text>
        <!-- Pin Reactions Ax, Ay -->
        <line x1="74" y1="141" x2="105" y2="141" stroke="#059669" stroke-width="2.5" marker-end="url(#m2020-c3-arrG)"/>
        <text x="74" y="131" font-size="12" font-weight="700" fill="#059669">Ax</text>
        <line x1="114" y1="184" x2="114" y2="152" stroke="#059669" stroke-width="2.5" marker-end="url(#m2020-c3-arrG)"/>
        <text x="122" y="184" font-size="12" font-weight="700" fill="#059669">Ay</text>
        <!-- Cable Tension T_BC (3-4-5 toward C) -->
        <line x1="332" y1="141" x2="215" y2="53" stroke="#2563eb" stroke-width="2.8" marker-end="url(#m2020-c3-arrB)"/>
        <line x1="215" y1="53" x2="114" y2="41" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3"/>
        <circle cx="114" cy="41" r="3.5" fill="#64748b"/>
        <text x="122" y="45" font-size="11.5" fill="#475569">C (3.0 m above A)</text>
        <text x="255" y="72" font-size="12.5" font-weight="700" fill="#2563eb">T_BC</text>
        <!-- 3-4-5 triangle -->
        <polyline points="295,113 265,113 265,91" fill="none" stroke="#2563eb" stroke-width="1.3"/>
        <text x="275" y="126" font-size="10.5" fill="#2563eb">4</text>
        <text x="253" y="106" font-size="10.5" fill="#2563eb">3</text>
        <text x="282" y="96" font-size="10.5" fill="#2563eb">5</text>
        <!-- Applied Loads -->
        <line x1="223" y1="148" x2="223" y2="194" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-c3-arrR)"/>
        <text x="196" y="210" font-size="11.5" font-weight="700" fill="#dc2626">P = 1200 N</text>
        <line x1="332" y1="148" x2="332" y2="202" stroke="#dc2626" stroke-width="2.8" marker-end="url(#m2020-c3-arrR)"/>
        <text x="294" y="220" font-size="11.5" font-weight="700" fill="#dc2626">W = 5886 N</text>
        <!-- Dimensions -->
        <line x1="114" y1="232" x2="332" y2="232" stroke="#64748b" stroke-width="1.2"/>
        <line x1="114" y1="226" x2="114" y2="238" stroke="#64748b" stroke-width="1.2"/>
        <line x1="223" y1="226" x2="223" y2="238" stroke="#64748b" stroke-width="1.2"/>
        <line x1="332" y1="226" x2="332" y2="238" stroke="#64748b" stroke-width="1.2"/>
        <text x="160" y="244" font-size="11" fill="#334155">2.0 m</text>
        <text x="268" y="244" font-size="11" fill="#334155">2.0 m</text>
        <!-- Key Support Box -->
        <rect x="372" y="26" width="174" height="196" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="384" y="48" font-size="12" font-weight="700" fill="#0f172a">Support Unknowns</text>
        <text x="384" y="70" font-size="11" fill="#1e293b">&#8226; Roller / Smooth: 1 (N)</text>
        <text x="384" y="90" font-size="11" fill="#1e293b">&#8226; Cable / Link: 1 (T)</text>
        <text x="384" y="110" font-size="11" fill="#059669" font-weight="600">&#8226; Pin / Hinge: 2 (Ax, Ay)</text>
        <text x="384" y="130" font-size="11" fill="#1e293b">&#8226; Fixed Wall: 3 (Ax, Ay, M)</text>
        <line x1="384" y1="144" x2="532" y2="144" stroke="#cbd5e1" stroke-width="1"/>
        <text x="384" y="164" font-size="11.5" font-weight="700" fill="#2563eb">Smart First Equation:</text>
        <text x="384" y="182" font-size="11" fill="#1e293b">&#931;M_A = 0 eliminates</text>
        <text x="384" y="198" font-size="11" fill="#1e293b">both Ax and Ay at once!</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 3.1: Isolated Free Body Diagram (FBD) of boom AB replacing pin A with (Ax, Ay) and cable BC with tension T_BC, ready for ΣM_A = 0.",
        zh: "圖 3.1：懸臂桿 AB 的完整隔離自由體圖，將鉸鏈 A 以反力分量 (Ax, Ay) 替代、纜索 BC 以張力 T_BC 替代，並對 A 點取力矩平衡。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Draw the Mandatory Isolated FBD:** Sketch the body separated from walls, ground, and ropes. Replace every support by its exact reaction symbols, replace distributed loads by $F_R$ at $\\bar{x}$, and include body weight $W = mg$ if non-negligible.",
          zh: "**步驟 1 — 繪製強制性隔離自由體圖：**將剛體完全與牆面、地面及繩索分離；按約束類型畫出對應支座反力符號，將分佈載荷化為作用於形心 $\\bar{x}$ 的等效集中力 $F_R$，若桿重不可忽略亦須標出 $W = mg$。"
        },
        {
          en: "**Step 2 — Spot Two-Force Members Immediately:** Check whether any connected strut or link is pinned only at its two ends with zero loads in between. If so, collapse its 4 pin unknowns down to 1 axial force along the link.",
          zh: "**步驟 2 — 立即識別二力構件：**檢查是否有僅在兩端受鉸接且中間無任何外載荷的支撐桿；若有，立即將其兩端合共 4 個未知分量簡化為沿桿軸線方向的單一未知軸力。"
        },
        {
          en: "**Step 3 — Take Moments at the Unknown Intersection ($\\sum M_A = 0$):** Choose the moment center where the maximum number of unknown lines of action intersect (typically a pin support $A$). This gives a 1-unknown equation directly!",
          zh: "**步驟 3 — 於最多未知力交匯點取力矩（$\\sum M_A = 0$）：**選取最多條未知反力作用線相交的點（通常是鉸鏈支座 $A$）作矩心，可直接寫出僅含單一未知數的方程！"
        },
        {
          en: "**Step 4 — Solve $\\sum F_x = 0$ and $\\sum F_y = 0$:** Back-substitute the first solved force into horizontal and vertical force equilibrium to obtain pin reactions $(A_x, A_y)$ and resultant pin load $A = \\sqrt{A_x^2 + A_y^2}$.",
          zh: "**步驟 4 — 求解 $\\sum F_x = 0$ 及 $\\sum F_y = 0$：**將首步求得的外力代回水平與鉛垂方向平衡方程，解出鉸鏈反力 $(A_x, A_y)$ 及總鉸鏈反力大小 $A = \\sqrt{A_x^2 + A_y^2}$。"
        },
        {
          en: "**Step 5 — Independent Moment Check:** Take moments about a second point (e.g., $B$) to confirm $\\sum M_B = 0.00$. A negative reaction simply means the actual force acts opposite to your FBD arrow.",
          zh: "**步驟 5 — 獨立力矩驗算：**另選第二點（例如 $B$ 點）檢驗 $\\sum M_B = 0.00$；若解出負值，代表該支座反力的真實方向與你在 FBD 上假設的箭頭相反。"
        }
      ],
      workedExample: {
        problem: {
          en: "A uniform horizontal boom $AB$ of length $4.0\\text{ m}$ and negligible mass is pin-supported to a vertical wall at $A$ and held horizontal by a cable $BC$ anchored to the wall at $C$, $3.0\\text{ m}$ vertically above $A$. A $600\\text{ kg}$ crate hangs at tip $B$, and an additional downward service load $P = 1200\\text{ N}$ acts at midpoint $D$ ($2.0\\text{ m}$ from $A$). Draw the FBD and determine the cable tension $T_{BC}$ and the magnitude of the pin reaction at $A$ (to 2 d.p.).",
          zh: "一根長 $4.0\\text{ m}$、質量可忽略的水平吊桿 $AB$ 在 $A$ 點鉸接於豎直牆上，並由繫於 $A$ 點正上方 $3.0\\text{ m}$ 處牆錨 $C$ 的纜索 $BC$ 拉住。端部 $B$ 懸掛一個 $600\\text{ kg}$ 的貨箱，而中點 $D$（距 $A$ 點 $2.0\\text{ m}$）另受一向下的維修載荷 $P = 1200\\text{ N}$。試繪製 FBD 並求纜索張力 $T_{BC}$ 及 $A$ 處鉸鏈總反力大小（取兩位小數）。"
        },
        steps: [
          {
            en: "**1. FBD & Geometry:** Weight of crate $W = 600 \\times 9.81 = 5886.00\\text{ N}$ downward at $B$. Cable $BC$ forms a $3\\text{–}4\\text{–}5$ right triangle ($L_{BC} = \\sqrt{3^2 + 4^2} = 5.0\\text{ m}$), so $T_{BCx} = -\\frac{4}{5}T_{BC}$ (left) and $T_{BCy} = +\\frac{3}{5}T_{BC}$ (up). Pin $A$ carries $(A_x, A_y)$.",
            zh: "**1. FBD 與幾何關係：**貨箱重力 $W = 600 \\times 9.81 = 5886.00\\text{ N}$ 向下作用於 $B$。纜索 $BC$ 構成 $3\\text{–}4\\text{–}5$ 直角三角形（$L_{BC} = 5.0\\text{ m}$），故拉力分量為 $T_{BCx} = -\\frac{4}{5}T_{BC}$（向左）及 $T_{BCy} = +\\frac{3}{5}T_{BC}$（向上），鉸鏈 $A$ 具反力分量 $(A_x, A_y)$。"
          },
          {
            en: "**2. Moment Equilibrium about Pin $A$ ($\\sum M_A = 0$, $+\\text{CCW}$):** $$\\left(\\frac{3}{5}T_{BC}\\right)(4.0) - (1200)(2.0) - (5886)(4.0) = 0$$ $$2.4\\,T_{BC} = 2400 + 23544 = 25944 \\implies T_{BC} = \\frac{25944}{2.4} = 10810.00\\text{ N}$$",
            zh: "**2. 對鉸鏈 $A$ 取力矩平衡（$\\sum M_A = 0$，逆時針為正）：**$$\\left(\\frac{3}{5}T_{BC}\\right)(4.0) - (1200)(2.0) - (5886)(4.0) = 0$$ $$2.4\\,T_{BC} = 2400 + 23544 = 25944 \\implies T_{BC} = 10810.00\\text{ N}$$"
          },
          {
            en: "**3. Force Equilibrium ($\\sum F_x = 0$, $\\sum F_y = 0$):** $$A_x - \\frac{4}{5}(10810) = 0 \\implies A_x = +8648.00\\text{ N}$$ $$A_y + \\frac{3}{5}(10810) - 1200 - 5886 = 0 \\implies A_y = 7086 - 6486 = +600.00\\text{ N}$$",
            zh: "**3. 力平衡方程（$\\sum F_x = 0, \\sum F_y = 0$）：**$$A_x - \\frac{4}{5}(10810) = 0 \\implies A_x = +8648.00\\text{ N}$$ $$A_y + \\frac{3}{5}(10810) - 1200 - 5886 = 0 \\implies A_y = 7086 - 6486 = +600.00\\text{ N}$$"
          },
          {
            en: "**4. Resultant Pin Reaction & Verification:** $A = \\sqrt{8648^2 + 600^2} = 8668.79\\text{ N}$. Check $\\sum M_B = -A_y(4.0) + 1200(2.0) = -2400 + 2400 = 0.00\\text{ N}\\cdot\\text{m}$. Exact!",
            zh: "**4. 求鉸鏈總反力及驗算：**$A = \\sqrt{8648^2 + 600^2} = 8668.79\\text{ N}$。對 $B$ 點驗算力矩：$\\sum M_B = -A_y(4.0) + 1200(2.0) = -2400 + 2400 = 0.00\\text{ N}\\cdot\\text{m}$，完全符合平衡！"
          }
        ],
        answer: {
          en: "$T_{BC} = 10810.00\\text{ N}$ ($10.81\\text{ kN}$); $A_x = 8648.00\\text{ N}$, $A_y = 600.00\\text{ N}$, resultant pin reaction $A = 8668.79\\text{ N}$.",
          zh: "$T_{BC} = 10810.00\\text{ N}$（$10.81\\text{ kN}$）；$A_x = 8648.00\\text{ N}$，$A_y = 600.00\\text{ N}$，鉸鏈總反力大小 $A = 8668.79\\text{ N}$。"
        }
      },
      examTraps: [
        {
          en: "**Missing Internal/Support Labels on FBD:** Drawing the original wall or ground instead of cutting the body free and labeling $(A_x, A_y)$ or $M_A$ loses the mandatory **-5 marks FBD penalty**.",
          zh: "**FBD 未有徹底解除約束或漏標反力：**僅照抄牆面或地面而未以反力分量 $(A_x, A_y)$、$M_A$ 替代約束，將被直接扣除 **5 分 FBD 罰分**。"
        },
        {
          en: "**Applying Both $T_{BC}$ Components at the Wrong Moment Arm:** Notice $T_{BCx}$ passes straight through $A$ (lever arm $= 0$)! Only $T_{BCy}$ creates moment about $A$—if boom $AB$ were sloped, BOTH components create moments about $A$.",
          zh: "**斜向拉力的分力力臂混淆：**當 $AB$ 為水平桿時，水平分力 $T_{BCx}$ 通過 $A$ 點（力臂為零）；但若吊桿本身是傾斜的，兩個分力對 $A$ 點皆有力矩，必須分開計算。"
        },
        {
          en: "**Treating a Pulley Pin as Frictionless for the Frame Without Cutting the Cable:** When a pulley is pinned to a boom or frame (like Assignment 4 Q2 & Assignment 6 Q1), include the pulley with the frame and cut the external cable ends cleanly, OR draw the pulley's own FBD first.",
          zh: "**未正確處理滑輪與支架的相互作用：**如功課 4 第 2 題與功課 6 第 1 題所示，應將滑輪連同支架一併劃入 FBD 並切斷外接繩端，或先單獨畫出滑輪 FBD 求銷軸反力再反作用於桿件。"
        }
      ]
    },

    // ======================================================================
    // CHAPTER 4: Structural Analysis — Trusses, Frames & Internal Forces
    // ======================================================================
    {
      id: "m2020-note-4",
      title: {
        en: "Chapter 4: Structural Analysis — Trusses, Frames & Internal Forces",
        zh: "第 4 章：結構分析 — 桁架、剛架與內力（軸力、剪力及彎矩）"
      },
      subtitle: {
        en: "Method of Joints, Method of Sections, Zero-Force Members, Pulley Frames & Internal N, V, M (Assignments 5 & 6, Tutorials 5–6)",
        zh: "節點法、截面法、零力桿識別、滑輪剛架拆解及截面內力 N, V, M（功課 5–6、導修課 5–6）"
      },
      concepts: [
        {
          en: "**Simple Trusses & Zero-Force Members:** Trusses consist of straight two-force members joined at pins and loaded only at joints. Two quick inspection rules save huge exam time: (1) If only **2 non-collinear** members meet at an unloaded joint, **both are zero-force members**; (2) If **3 members** meet at an unloaded joint with **2 collinear**, the 3rd non-collinear member is a **zero-force member**.",
          zh: "**簡桁架與零力桿（Zero-Force Members）：**桁架假設所有桿件皆為直二力構件且外載荷僅作用於節點。兩條快速判別法則：(1) 若無外載荷節點僅連接 **2 根不共線**桿件，兩者皆為**零力桿**；(2) 若無外載荷節點連接 **3 根**桿件且其中 **2 根共線**，則第 3 根不共線桿件為**零力桿**。"
        },
        {
          en: "**Method of Joints vs. Method of Sections:** Use **Method of Joints** ($\\sum F_x=0, \\sum F_y=0$ at each pin; max 2 unknowns per joint) when all member forces are requested (as in Assignment 5). Always assume unknown members are in tension (pulling away from the joint) so a positive result means Tension (T) and negative means Compression (C). Use **Method of Sections** (cut $\\le 3$ members, apply $\\sum F_x=0, \\sum F_y=0, \\sum M_P=0$) to jump straight to 1–3 interior members.",
          zh: "**節點法與截面法比較：**當需解出全部桿件內力時（如功課 5），應採用**節點法**（每節點有兩條平衡方程，故選取未知桿數 $\\le 2$ 的節點推進）；畫節點 FBD 時建議統一假設未知桿為拉力（箭頭背離節點），則正值為拉力（T）、負值為壓力（C）。若只求中間某幾根桿力，則用**截面法**切斷不超過 3 根桿，並巧選矩心直接消去其餘兩未知力。"
        },
        {
          en: "**Frames & Machines with Pulleys:** Unlike trusses, frames contain at least one multi-force member (members with $\\ge 3$ forces or bending). Disassemble the frame into individual members, drawing Newton's 3rd-law equal-and-opposite pin reactions $(C_x, C_y)$ on mating parts. Remember a pulley of radius $r$ offsets cable tension lines by $r$, altering moments on the frame!",
          zh: "**剛架、機構與滑輪組拆解：**剛架與桁架不同，必包含至少一根多力構件（受三個或以上力／彎矩）。分析時須將各桿及滑輪拆解並分別畫出 FBD，相連鉸鏈處的反力必須遵從牛頓第三定律畫成大小相等、方向相反的一對分量 $(C_x, C_y)$。注意滑輪半徑 $r$ 會使繩張力作用線偏離圓心 $r$，切勿忽略其產生的額外力矩！"
        },
        {
          en: "**Internal Forces $(N, V, M)$ & Sign Conventions:** Cutting a beam or frame member exposes internal **Normal Force ($N$)**, **Shear Force ($V$)**, and **Bending Moment ($M$)**. Standard beam sign convention: $+N$ causes tension (pulls away from cut), $+V$ rotates the segment clockwise (down on right-facing cut, up on left-facing cut), and $+M$ causes concave-up sagging (CCW on right-facing cut, CW on left-facing cut). Also remember $\\frac{dV}{dx} = -w(x)$ and $\\frac{dM}{dx} = V(x)$.",
          zh: "**截面內力 $(N, V, M)$ 與正負號慣例：**將樑或剛架在指定點切開後，截面出現**軸力 $N$**、**剪力 $V$** 及**彎矩 $M$**。標準正號規定：$+N$ 為截面受拉（背離截面）；$+V$ 使微段呈順時針錯動（左段右切面朝下、右段左切面朝上）；$+M$ 使樑呈現上凹「微笑」形下撓（左段右切面呈逆時針、右段左切面呈順時針）。另具微分關係 $\\frac{dV}{dx} = -w(x)$ 及 $\\frac{dM}{dx} = V(x)$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" role="img" aria-label="Warren truss Method of Sections cut and internal force sign convention N V M" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c4-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c4-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
          <marker id="m2020-c4-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
        </defs>
        <rect x="0" y="0" width="560" height="250" rx="8" fill="#ffffff"/>
        <!-- Left half: Warren Truss Section Cut -->
        <text x="16" y="22" font-size="12" font-weight="700" fill="#0f172a">Method of Sections (Left FBD: A-B-C)</text>
        <!-- Solid left truss part -->
        <line x1="48" y1="175" x2="188" y2="175" stroke="#1e293b" stroke-width="3"/>
        <line x1="48" y1="175" x2="118" y2="70" stroke="#1e293b" stroke-width="3"/>
        <line x1="118" y1="70" x2="188" y2="175" stroke="#1e293b" stroke-width="3"/>
        <!-- Cut dashed section line -->
        <line x1="215" y1="44" x2="215" y2="205" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 4"/>
        <text x="200" y="38" font-size="11" font-weight="700" fill="#dc2626">Cut a-a</text>
        <!-- Cut member stubs & force arrows (assumed tension) -->
        <line x1="118" y1="70" x2="215" y2="70" stroke="#1e293b" stroke-width="2.5"/>
        <line x1="215" y1="70" x2="265" y2="70" stroke="#2563eb" stroke-width="2.5" marker-end="url(#m2020-c4-arrB)"/>
        <text x="234" y="62" font-size="11.5" font-weight="700" fill="#2563eb">F_BD</text>
        <line x1="188" y1="175" x2="215" y2="134" stroke="#1e293b" stroke-width="2.5"/>
        <line x1="215" y1="134" x2="246" y2="88" stroke="#2563eb" stroke-width="2.5" marker-end="url(#m2020-c4-arrB)"/>
        <text x="242" y="108" font-size="11.5" font-weight="700" fill="#2563eb">F_CD</text>
        <line x1="188" y1="175" x2="215" y2="175" stroke="#1e293b" stroke-width="2.5"/>
        <line x1="215" y1="175" x2="265" y2="175" stroke="#2563eb" stroke-width="2.5" marker-end="url(#m2020-c4-arrB)"/>
        <text x="234" y="167" font-size="11.5" font-weight="700" fill="#2563eb">F_CE</text>
        <!-- Nodes & Loads on Truss -->
        <circle cx="48" cy="175" r="4" fill="#0f172a"/><text x="34" y="192" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
        <circle cx="118" cy="70" r="4" fill="#0f172a"/><text x="108" y="60" font-size="11.5" font-weight="700" fill="#0f172a">B</text>
        <circle cx="188" cy="175" r="4" fill="#0f172a"/><text x="182" y="194" font-size="11.5" font-weight="700" fill="#0f172a">C</text>
        <line x1="48" y1="218" x2="48" y2="183" stroke="#059669" stroke-width="2.5" marker-end="url(#m2020-c4-arrG)"/>
        <text x="16" y="214" font-size="11.5" font-weight="700" fill="#059669">Ay=14kN</text>
        <line x1="118" y1="24" x2="118" y2="62" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-c4-arrR)"/>
        <text x="124" y="42" font-size="11.5" font-weight="700" fill="#dc2626">12 kN</text>
        <!-- Right half: Positive Internal Forces Sign Convention -->
        <rect x="304" y="20" width="242" height="214" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="318" y="42" font-size="12" font-weight="700" fill="#0f172a">Positive Beam Sign Convention</text>
        <!-- Left cut segment -->
        <rect x="322" y="74" width="66" height="24" fill="#dbeafe" stroke="#1e293b" stroke-width="1.6"/>
        <line x1="388" y1="86" x2="416" y2="86" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-c4-arrB)"/>
        <text x="394" y="76" font-size="11" font-weight="700" fill="#2563eb">+N</text>
        <line x1="392" y1="90" x2="392" y2="122" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2020-c4-arrR)"/>
        <text x="397" y="122" font-size="11" font-weight="700" fill="#dc2626">+V</text>
        <path d="M 378 112 A 18 18 0 0 0 378 60" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#m2020-c4-arrG)"/>
        <text x="348" y="64" font-size="11" font-weight="700" fill="#059669">+M (CCW)</text>
        <!-- Right cut segment -->
        <rect x="462" y="74" width="66" height="24" fill="#dbeafe" stroke="#1e293b" stroke-width="1.6"/>
        <line x1="462" y1="86" x2="434" y2="86" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-c4-arrB)"/>
        <text x="440" y="76" font-size="11" font-weight="700" fill="#2563eb">+N</text>
        <line x1="458" y1="82" x2="458" y2="50" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2020-c4-arrR)"/>
        <text x="464" y="60" font-size="11" font-weight="700" fill="#dc2626">+V</text>
        <path d="M 472 112 A 18 18 0 0 1 472 60" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#m2020-c4-arrG)"/>
        <text x="476" y="122" font-size="11" font-weight="700" fill="#059669">+M (CW)</text>
        <!-- Summary rules -->
        <line x1="316" y1="142" x2="534" y2="142" stroke="#cbd5e1" stroke-width="1"/>
        <text x="318" y="162" font-size="11" fill="#1e293b">Truss tension (+) pulls away from cut.</text>
        <text x="318" y="180" font-size="11" fill="#1e293b">Zero-force: 2 non-collinear unloaded,</text>
        <text x="318" y="196" font-size="11" fill="#1e293b">or 3rd member at 2-collinear T-joint.</text>
        <text x="318" y="218" font-size="11" fill="#dc2626" font-weight="600">dV/dx = -w(x),  dM/dx = V(x)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 4.1: Left — Method of Sections FBD isolating truss members BD, CD, and CE; Right — Standard positive internal force sign convention (N, V, M) on left vs. right cut segments.",
        zh: "圖 4.1：左 — 截面法隔離桁架桿件 BD、CD 與 CE 之自由體圖；右 — 左段與右段截面處的標準正號內力慣例（軸力 N、剪力 V、彎矩 M）。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Solve Global Support Reactions First:** Draw an FBD of the entire truss or frame as a single rigid body and find external reactions ($A_x, A_y, G_y$). Note: for overhanging or multi-pin frames with no simple global solution, disassemble immediately into member FBDs.",
          zh: "**步驟 1 — 先求整體支座反力：**將整座桁架或剛架視作單一剛體畫出整體 FBD，求出外部支座反力（如 $A_x, A_y, G_y$）。（註：對於部分雙固定鉸支承的多連桿剛架，若整體未知數多於 3 個，則直接拆解各構件逐一列方程。）"
        },
        {
          en: "**Step 2 — Prune Zero-Force Members (Trusses):** Inspect unloaded joints before calculating. Eliminating zero-force members simplifies both Method of Joints and Method of Sections.",
          zh: "**步驟 2 — 預先識別零力桿（桁架）：**計算前先掃視無外載荷節點，剔除零力桿可令後續節點法與截面法大幅簡化。"
        },
        {
          en: "**Step 3 — Method of Joints / Sections Execution:** Draw every cut member arrow pulling away from the joint or cut section (assuming tension). For Method of Sections, cut $\\le 3$ unknowns and take moments at the intersection of the two members you do NOT want to solve yet!",
          zh: "**步驟 3 — 執行節點法／截面法：**畫圖時將切斷的未知桿力一律假設為拉力（箭頭背離節點或截面）。截面法每次切斷不超過 3 根桿，並巧妙選取其中兩未知桿延長線的交點作為力矩中心，即可一舉算出第 3 根桿力！"
        },
        {
          en: "**Step 4 — Frames & Internal Forces $(N, V, M)$:** Disassemble frames at pins (reversing $(B_x, B_y)$ across mating members). To find $(N, V, M)$ at point $J$, cut perpendicular to the member axis at $J$, draw ONLY the simpler half (either left or right of $J$) with standard $+N, +V, +M$ arrows, and apply $\\sum F_x = 0, \\sum F_y = 0, \\sum M_J = 0$.",
          zh: "**步驟 4 — 剛架拆解與截面內力 $(N, V, M)$：**在各鉸鏈處拆解剛架並確保交互作用力成對反向。求指定點 $J$ 處內力時，於 $J$ 點垂直構件軸線切開，僅選取受力較簡單的一側半段繪畫 FBD，按標準正號畫出 $N, V, M$ 後應用三條平衡方程求解。"
        },
        {
          en: "**Step 5 — Label (T) / (C) Explicitly & Round to 2 d.p.:** Never leave a truss answer as just \"$-9.60\\text{ kN}$\"—state \"$9.60\\text{ kN (C)}$\" clearly!",
          zh: "**步驟 5 — 明確標註拉力 (T) 或壓力 (C) 並保留兩位小數：**桁架答案切勿僅寫「$-9.60\\text{ kN}$」，必須清晰寫明「$9.60\\text{ kN}$ (壓力 C)」！"
        }
      ],
      workedExample: {
        problem: {
          en: "A Warren truss spans $9.0\\text{ m}$ with three $3.0\\text{ m}$ bottom bays: $A(0,0), C(3,0), E(6,0), G(9,0)$ and top joints at height $2.5\\text{ m}$: $B(1.5, 2.5), D(4.5, 2.5), F(7.5, 2.5)$. It is supported by a pin at $A$ and roller at $G$, carrying downward vertical loads of $12.0\\text{ kN}$ at $B$ and $8.0\\text{ kN}$ at $D$. Using the Method of Sections, determine the forces in members $BD$, $CD$, and $CE$ (state Tension T or Compression C, to 2 d.p.).",
          zh: "一座華倫（Warren）桁架跨度 $9.0\\text{ m}$，底弦分為三段各 $3.0\\text{ m}$：$A(0,0), C(3,0), E(6,0), G(9,0)$；上弦高 $2.5\\text{ m}$，節點為 $B(1.5, 2.5), D(4.5, 2.5), F(7.5, 2.5)$。桁架在 $A$ 點為鉸鏈支座、$G$ 點為滾軸支座，並在 $B$ 點受 $12.0\\text{ kN}$ 向下力、$D$ 點受 $8.0\\text{ kN}$ 向下力。試用截面法求桿件 $BD$、$CD$ 及 $CE$ 的內力，並說明為拉力（T）或壓力（C）（取兩位小數）。"
        },
        steps: [
          {
            en: "**1. Global Support Reactions:** $\\sum F_x = 0 \\implies A_x = 0$. Taking $\\sum M_A = 0$: $G_y(9.0) - 12.0(1.5) - 8.0(4.5) = 0 \\implies 9G_y = 54 \\implies G_y = 6.00\\text{ kN}$. Then $\\sum F_y = 0 \\implies A_y = 12.0 + 8.0 - 6.00 = 14.00\\text{ kN}$.",
            zh: "**1. 求整體支座反力：**$\\sum F_x = 0 \\implies A_x = 0$。對 $A$ 取矩 $\\sum M_A = 0$：$G_y(9.0) - 12.0(1.5) - 8.0(4.5) = 0 \\implies G_y = 6.00\\text{ kN}$；由 $\\sum F_y = 0$ 得 $A_y = 14.00\\text{ kN}$。"
          },
          {
            en: "**2. Cut Section a-a & Find $F_{BD}$ (take $\\sum M_C = 0$ on left FBD):** Both $F_{CD}$ and $F_{CE}$ pass through joint $C(3,0)$! Assuming tension (pointing right) for $F_{BD}$ at $y = 2.5\\text{ m}$: $$-A_y(3.0) + 12.0(3.0 - 1.5) - F_{BD}(2.5) = 0 \\implies -42 + 18 = 2.5\\,F_{BD} \\implies F_{BD} = -9.60\\text{ kN} = 9.60\\text{ kN (C)}$$",
            zh: "**2. 沿截面 a-a 切開並取左半段 FBD，對 $C(3,0)$ 點取矩消去 $F_{CD}$ 與 $F_{CE}$：**假設 $F_{BD}$ 受拉向右，位於 $y = 2.5\\text{ m}$：$$-A_y(3.0) + 12.0(1.5) - F_{BD}(2.5) = 0 \\implies -42 + 18 = 2.5\\,F_{BD} \\implies F_{BD} = -9.60\\text{ kN} = 9.60\\text{ kN (C)}$$"
          },
          {
            en: "**3. Find $F_{CD}$ via $\\sum F_y = 0$:** Member $CD$ goes from $C(3,0)$ to $D(4.5, 2.5)$, so $L_{CD} = \\sqrt{1.5^2 + 2.5^2} = \\sqrt{8.5} = 2.9155\\text{ m}$ and $\\sin\\theta = \\frac{2.5}{\\sqrt{8.5}}$, $\\cos\\theta = \\frac{1.5}{\\sqrt{8.5}}$. $$A_y - 12.0 + F_{CD}\\sin\\theta = 0 \\implies F_{CD} = \\frac{-2.0}{2.5/\\sqrt{8.5}} = -2.33\\text{ kN} = 2.33\\text{ kN (C)}$$",
            zh: "**3. 由 $\\sum F_y = 0$ 求 $F_{CD}$：**桿件 $CD$ 由 $C(3,0)$ 至 $D(4.5, 2.5)$，長 $L_{CD} = \\sqrt{1.5^2 + 2.5^2} = \\sqrt{8.5} = 2.9155\\text{ m}$，故 $\\sin\\theta = \\frac{2.5}{\\sqrt{8.5}}$、$\\cos\\theta = \\frac{1.5}{\\sqrt{8.5}}$。$$14.00 - 12.0 + F_{CD}\\sin\\theta = 0 \\implies F_{CD} = -2.33\\text{ kN} = 2.33\\text{ kN (C)}$$"
          },
          {
            en: "**4. Find $F_{CE}$ via $\\sum M_D = 0$ (independent of $F_{BD}, F_{CD}$!):** Both $F_{BD}$ and $F_{CD}$ intersect at $D(4.5, 2.5)$: $$-A_y(4.5) + 12.0(3.0) + F_{CE}(2.5) = 0 \\implies 2.5\\,F_{CE} = 63 - 36 = 27 \\implies F_{CE} = +10.80\\text{ kN (T)}$$ (Cross-check $\\sum F_x = -9.60 + 10.80 + (-2.3324)\\frac{1.5}{\\sqrt{8.5}} = 0.00\\text{ kN}$!)",
            zh: "**4. 對 $D(4.5, 2.5)$ 點取矩求 $F_{CE}$（完全不依賴前兩步結果！）：**$F_{BD}$ 與 $F_{CD}$ 均過 $D$ 點：$$-14.00(4.5) + 12.0(3.0) + F_{CE}(2.5) = 0 \\implies 2.5\\,F_{CE} = 27 \\implies F_{CE} = +10.80\\text{ kN (T)}$$（由 $\\sum F_x = -9.60 + 10.80 - 1.20 = 0.00\\text{ kN}$ 驗算無誤！）"
          }
        ],
        answer: {
          en: "$F_{BD} = 9.60\\text{ kN (C)}$, $F_{CD} = 2.33\\text{ kN (C)}$, $F_{CE} = 10.80\\text{ kN (T)}$.",
          zh: "$F_{BD} = 9.60\\text{ kN}$ (壓力 C)，$F_{CD} = 2.33\\text{ kN}$ (壓力 C)，$F_{CE} = 10.80\\text{ kN}$ (拉力 T)。"
        }
      },
      examTraps: [
        {
          en: "**Omitting the Joint or Section FBD:** Writing $\\sum F_x=0$ without drawing the isolated joint or cut-section FBD triggers the **-5 marks FBD deduction** even if the numbers are right!",
          zh: "**未繪畫節點或截面自由體圖：**即使數值計算正確，若沒有畫出獨立的節點 FBD 或截面 FBD，仍會被扣 **5 分**！"
        },
        {
          en: "**Assuming a Truss Member Force Is Zero When Loaded:** A T-joint where a vertical external load acts on the stem is NOT a zero-force member—the vertical stem carries the load directly!",
          zh: "**有外載荷時誤判為零力桿：**T 形節點若有外力直接作用於該處，則第三根桿件必須平衡該外力，絕非零力桿。"
        },
        {
          en: "**Forgetting to Reverse Pin Reactions on Mating Frame Members:** If $C_x$ is drawn right on member $ABC$, it MUST point left on member $CDE$.",
          zh: "**拆解剛架時相鄰桿件的反力忘記反向：**若在桿 $ABC$ 上將 $C_x$ 畫成向右，在相連的桿 $CDE$ 上必須畫成向左。"
        }
      ]
    },

    // ======================================================================
    // CHAPTER 5: Friction, Centroids & Moments of Inertia
    // ======================================================================
    {
      id: "m2020-note-5",
      title: {
        en: "Chapter 5: Dry Friction, Composite Centroids & Moments of Inertia",
        zh: "第 5 章：乾摩擦、組合截面形心與慣性矩"
      },
      subtitle: {
        en: "Coulomb Friction (Impending Slip vs. Tipping), Composite Area Centroids (x̄, ȳ) & Parallel-Axis Theorem (Tutorials 7–8)",
        zh: "庫侖摩擦（臨界滑動與傾覆判別）、組合面積形心 (x̄, ȳ) 及平行軸定理（導修課 7–8）"
      },
      concepts: [
        {
          en: "**Dry (Coulomb) Friction — Static vs. Impending vs. Kinetic:** The friction force $F$ always opposes relative motion or impending motion. For static equilibrium not at the verge of slipping, $F$ is determined purely from $\\sum F = 0$ and satisfies $F \\le \\mu_s N$ (do NOT plug $F = \\mu_s N$ unless motion is stated as impending!). Once sliding begins, $F_k = \\mu_k N$ with $\\mu_k < \\mu_s$.",
          zh: "**乾摩擦（庫侖摩擦）的三種狀態：**摩擦力 $F$ 永遠阻礙物體的相對滑動或滑動趨勢。當物體處於一般靜止狀態（非臨界滑動）時，必須由平衡方程 $\\sum F = 0$ 直接求出 $F$，並檢驗 $F \\le \\mu_s N$（切勿盲目代入 $F = \\mu_s N$！）。僅當題目說明「剛要滑動（impending）」時才用 $F_{\\max} = \\mu_s N$；開始滑動後則為動摩擦 $F_k = \\mu_k N$（通常 $\\mu_k < \\mu_s$）。"
        },
        {
          en: "**Slipping vs. Tipping Criterion:** When a block of width $b$ and center of gravity at height $h_G$ is pushed horizontally at height $h$, the normal reaction $N$ shifts by offset $x$ from the centerline to maintain $\\sum M = 0$. Test BOTH failure modes independently: compute $P_{\\text{slip}}$ (setting $F = \\mu_s N$ with $N$ inside the base) and $P_{\\text{tip}}$ (setting $N$ at the tipping corner $x = b/2$, ignoring $F = \\mu_s N$); whichever requires the **smaller** force $P$ occurs first!",
          zh: "**滑動與傾覆（Tipping）判別準則：**當寬度為 $b$ 的物塊受水平推力 $P$ 作用於高度 $h$ 時，地面的法向反力 $N$ 會向受力方向偏移一段距離 $x$ 以平衡力矩。判別何者先發生時應**分別求解**：計算臨界滑動推力 $P_{\\text{slip}}$（令 $F = \\mu_s N$）及臨界傾覆推力 $P_{\\text{tip}}$（令 $N$ 移至邊角 $x = b/2$，且不代 $F = \\mu_s N$）；**較小**的 $P$ 即為先發生的失穩模式！"
        },
        {
          en: "**Centroids of Composite Areas ($\\bar{x}, \\bar{y}$):** Subdivide complex cross-sections (I-beams, T-sections, plates with holes) into simple rectangles, triangles, and circles with known areas $A_i$ and local centroids $(\\tilde{x}_i, \\tilde{y}_i)$ (treat cutouts/holes as negative areas $A_i < 0$). Then: $$\\bar{x} = \\frac{\\sum \\tilde{x}_i A_i}{\\sum A_i}, \\qquad \\bar{y} = \\frac{\\sum \\tilde{y}_i A_i}{\\sum A_i}$$",
          zh: "**組合面積形心（$\\bar{x}, \\bar{y}$）：**將複雜截面（工字樑、T 型截面、帶孔板）拆分為面積 $A_i$ 與形心 $(\\tilde{x}_i, \\tilde{y}_i)$ 已知的基本矩形、三角形及圓形（挖空孔洞記為負面積 $A_i < 0$），再計算面積加權平均：$$\\bar{x} = \\frac{\\sum \\tilde{x}_i A_i}{\\sum A_i}, \\qquad \\bar{y} = \\frac{\\sum \\tilde{y}_i A_i}{\\sum A_i}$$"
        },
        {
          en: "**Area Moment of Inertia & Parallel-Axis Theorem:** For a rectangle of base $b$ and height $h$, its centroidal second moment of area about the horizontal axis is $\\bar{I}_{x'} = \\frac{1}{12}b h^3$ (and $\\frac{1}{36}b h^3$ for a triangle; $\\frac{1}{4}\\pi r^4$ for a circle). To transfer each part's inertia to the composite centroidal axis $\\bar{x}$ separated by $d_y = \\tilde{y}_i - \\bar{y}$, apply the **Parallel-Axis Theorem**: $$I_{\\bar{x}} = \\sum \\left(\\bar{I}_{x'i} + A_i d_{yi}^2\\right)$$",
          zh: "**截面慣性矩與平行軸定理：**寬 $b$ 高 $h$ 的矩形對自身水平形心軸的慣性矩為 $\\bar{I}_{x'} = \\frac{1}{12}b h^3$（三角形為 $\\frac{1}{36}b h^3$，圓形為 $\\frac{1}{4}\\pi r^4$）。若各子塊形心與組合截面總形心軸的垂直距離為 $d_y = \\tilde{y}_i - \\bar{y}$，須利用**平行軸定理**疊加：$$I_{\\bar{x}} = \\sum \\left(\\bar{I}_{x'i} + A_i d_{yi}^2\\right)$$"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" role="img" aria-label="Composite T-beam cross section showing centroid y-bar and Parallel Axis Theorem distance d1 d2 alongside Friction Slip vs Tip diagram" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c5-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c5-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
          <marker id="m2020-c5-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
          <pattern id="m2020-c5-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
            <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1.4"/>
          </pattern>
        </defs>
        <rect x="0" y="0" width="560" height="250" rx="8" fill="#ffffff"/>
        <!-- Left side: T-Beam Centroid & Parallel Axis -->
        <text x="20" y="22" font-size="12" font-weight="700" fill="#0f172a">T-Section Centroid &amp; I_x&#772;</text>
        <!-- Flange (top) -->
        <rect x="70" y="50" width="140" height="30" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <!-- Web (bottom) -->
        <rect x="125" y="80" width="30" height="120" fill="#eff6ff" stroke="#1e293b" stroke-width="2"/>
        <!-- Bottom baseline y=0 -->
        <line x1="45" y1="200" x2="245" y2="200" stroke="#475569" stroke-width="1.5"/>
        <text x="234" y="213" font-size="10.5" fill="#475569">y=0</text>
        <!-- Centroids -->
        <circle cx="140" cy="65" r="3.5" fill="#2563eb"/>
        <text x="216" y="69" font-size="11" font-weight="600" fill="#2563eb">y&#771;2 = 135 mm</text>
        <circle cx="140" cy="140" r="3.5" fill="#2563eb"/>
        <text x="160" y="144" font-size="11" font-weight="600" fill="#2563eb">y&#771;1 = 60 mm</text>
        <!-- Composite Centroidal Axis y-bar = 100.38 mm (from bottom 200: 200-100.38 = 99.6) -->
        <line x1="45" y1="100" x2="262" y2="100" stroke="#dc2626" stroke-width="2" stroke-dasharray="6 3"/>
        <text x="164" y="95" font-size="11.5" font-weight="700" fill="#dc2626">NA: y&#772; = 100.38 mm</text>
        <!-- Dimension labels -->
        <text x="116" y="43" font-size="10.5" fill="#334155">140 mm</text>
        <text x="40" y="70" font-size="10.5" fill="#334155">30</text>
        <text x="100" y="165" font-size="10.5" fill="#334155">120</text>
        <text x="132" y="216" font-size="10.5" fill="#334155">30</text>
        <!-- Right side: Friction Slip vs Tip FBD -->
        <rect x="292" y="18" width="252" height="216" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="306" y="38" font-size="12" font-weight="700" fill="#0f172a">Dry Friction: Slip vs. Tip FBD</text>
        <!-- Ground hatch -->
        <rect x="330" y="178" width="180" height="10" fill="url(#m2020-c5-hatch)"/>
        <line x1="330" y1="178" x2="510" y2="178" stroke="#1e293b" stroke-width="2"/>
        <!-- Block -->
        <rect x="382" y="88" width="76" height="90" fill="#fef3c7" stroke="#1e293b" stroke-width="2"/>
        <!-- Push P -->
        <line x1="342" y1="112" x2="380" y2="112" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-c5-arrR)"/>
        <text x="346" y="104" font-size="11.5" font-weight="700" fill="#dc2626">P</text>
        <!-- Weight W -->
        <line x1="420" y1="133" x2="420" y2="165" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-c5-arrB)"/>
        <text x="425" y="154" font-size="11" font-weight="700" fill="#2563eb">W</text>
        <!-- Normal N offset x and Friction F -->
        <line x1="444" y1="208" x2="444" y2="181" stroke="#059669" stroke-width="2.4" marker-end="url(#m2020-c5-arrG)"/>
        <text x="450" y="204" font-size="11" font-weight="700" fill="#059669">N (offset x)</text>
        <line x1="436" y1="178" x2="394" y2="178" stroke="#dc2626" stroke-width="2.4" marker-end="url(#m2020-c5-arrR)"/>
        <text x="366" y="174" font-size="11" font-weight="700" fill="#dc2626">F</text>
        <text x="306" y="224" font-size="10.5" fill="#334155">Check x &#8804; b/2 (no tip) &amp; F &#8804; &#956;s&#183;N (no slip)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 5.1: Left — Composite T-section subdivided into flange & web for centroid ȳ and Parallel-Axis Theorem; Right — Friction FBD showing normal offset x used to distinguish slipping from tipping.",
        zh: "圖 5.1：左 — T 型組合截面拆分為翼緣與腹板以求形心 ȳ 與平行軸慣性矩；右 — 摩擦自由體圖展示法向反力偏移量 x，用於區分滑動與傾覆。"
      },
      methodSteps: [
        {
          en: "**Step 1 (Friction) — Draw FBD with Offset $x$ for Normal $N$:** Whenever a body of finite width can tip, do NOT place $N$ automatically at the center! Place $N$ at unknown distance $x$ from the centerline toward the impending tipping corner.",
          zh: "**步驟 1（摩擦）— 在 FBD 上標出偏移 $x$ 的法向反力 $N$：**當物體具有有限寬度且可能傾覆時，切勿預設 $N$ 在中心點！應將 $N$ 畫在距中心線偏移未知距離 $x$（偏向潛在傾覆邊角）的位置。"
        },
        {
          en: "**Step 2 (Friction) — Solve Both Cases Separately:** Case A (impending slip): set $F = \\mu_s N$, find $P_{\\text{slip}}$ and verify $x \\le b/2$. Case B (impending tip): set $x = b/2$, take $\\sum M_{\\text{corner}} = 0$ to find $P_{\\text{tip}}$ and verify $F \\le \\mu_s N$. Whichever $P$ is smaller controls!",
          zh: "**步驟 2（摩擦）— 分別求解兩種失穩模式：**情況 A（臨界滑動）：令 $F = \\mu_s N$ 求 $P_{\\text{slip}}$ 並檢驗 $x \\le b/2$；情況 B（臨界傾覆）：令 $x = b/2$ 對邊角取矩求 $P_{\\text{tip}}$ 並檢驗 $F \\le \\mu_s N$。較小的 $P$ 即為實際失穩載荷！"
        },
        {
          en: "**Step 3 (Centroids) — Build a Composite Table:** List each primitive part ($i = 1, 2, \\dots$) with columns $A_i, \\tilde{x}_i, \\tilde{y}_i, \\tilde{x}_i A_i, \\tilde{y}_i A_i$ (using negative $A_i$ for holes) measured from a single clearly marked origin.",
          zh: "**步驟 3（形心）— 建立組合面積表格：**選定同一坐標原點，列表寫出各基本圖形的 $A_i, \\tilde{x}_i, \\tilde{y}_i, \\tilde{x}_i A_i, \\tilde{y}_i A_i$（孔洞取負面積）。"
        },
        {
          en: "**Step 4 (Inertia) — Apply Parallel-Axis Theorem About Composite Centroid:** Compute $d_{yi} = \\tilde{y}_i - \\bar{y}$ and add $\\bar{I}_{x'i} + A_i d_{yi}^2$ for every part. Remember: $d_y$ is the distance from each part's centroid to the composite centroidal axis $\\bar{y}$, NOT to the bottom edge!",
          zh: "**步驟 4（慣性矩）— 對組合形心軸應用平行軸定理：**計算各部分與總形心的距離 $d_{yi} = \\tilde{y}_i - \\bar{y}$，並對每部分疊加 $\\bar{I}_{x'i} + A_i d_{yi}^2$。切記 $d_y$ 是對組合總形心軸 $\\bar{y}$ 的距離，而非對底邊的距離！"
        }
      ],
      workedExample: {
        problem: {
          en: "A structural T-beam cross section consists of a vertical web ($b_1 = 30\\text{ mm}$ wide, $h_1 = 120\\text{ mm}$ tall, from $y = 0$ to $120\\text{ mm}$) topped symmetrically by a horizontal flange ($b_2 = 140\\text{ mm}$ wide, $h_2 = 30\\text{ mm}$ thick, from $y = 120$ to $150\\text{ mm}$). Determine: (a) the centroid location $\\bar{y}$ measured from the bottom edge $y = 0$, and (b) the centroidal moment of inertia $I_{\\bar{x}}$ about the horizontal neutral axis (in $\\text{mm}^4$ and $10^6\\text{ mm}^4$, to 2 d.p.).",
          zh: "一結構 T 型樑截面由豎直腹板（寬 $b_1 = 30\\text{ mm}$、高 $h_1 = 120\\text{ mm}$，位於 $y = 0$ 至 $120\\text{ mm}$）及頂部對稱水平翼緣（寬 $b_2 = 140\\text{ mm}$、厚 $h_2 = 30\\text{ mm}$，位於 $y = 120$ 至 $150\\text{ mm}$）組成。求：(a) 由底邊 $y = 0$ 量度的總形心高度 $\\bar{y}$；(b) 截面繞水平形心軸的慣性矩 $I_{\\bar{x}}$（分別以 $\\text{mm}^4$ 及 $10^6\\text{ mm}^4$ 表示，取兩位小數）。"
        },
        steps: [
          {
            en: "**1. Subdivide areas & local centroids (from $y = 0$):** Web (Part 1): $A_1 = 30 \\times 120 = 3600\\text{ mm}^2$, $\\tilde{y}_1 = 60.00\\text{ mm}$. Flange (Part 2): $A_2 = 140 \\times 30 = 4200\\text{ mm}^2$, $\\tilde{y}_2 = 120 + 15 = 135.00\\text{ mm}$. Total area $A = 3600 + 4200 = 7800\\text{ mm}^2$.",
            zh: "**1. 拆分截面並求各塊面積與局部形心（由底邊 $y = 0$ 起算）：**腹板（部分 1）：$A_1 = 30 \\times 120 = 3600\\text{ mm}^2$，$\\tilde{y}_1 = 60.00\\text{ mm}$。翼緣（部分 2）：$A_2 = 140 \\times 30 = 4200\\text{ mm}^2$，$\\tilde{y}_2 = 120 + 15 = 135.00\\text{ mm}$。總面積 $A = 3600 + 4200 = 7800\\text{ mm}^2$。"
          },
          {
            en: "**2. Composite centroid $\\bar{y}$:** $$\\bar{y} = \\frac{A_1 \\tilde{y}_1 + A_2 \\tilde{y}_2}{A_1 + A_2} = \\frac{3600(60) + 4200(135)}{7800} = \\frac{216000 + 567000}{7800} = \\frac{783000}{7800} = 100.3846\\text{ mm} \\approx 100.38\\text{ mm}$$",
            zh: "**2. 計算總形心高度 $\\bar{y}$：**$$\\bar{y} = \\frac{3600(60) + 4200(135)}{7800} = \\frac{783000}{7800} = 100.3846\\text{ mm} \\approx 100.38\\text{ mm}$$"
          },
          {
            en: "**3. Apply Parallel-Axis Theorem to Web ($d_1 = 60 - 100.3846 = -40.3846\\text{ mm}$):** $$I_{\\bar{x}1} = \\frac{1}{12}(30)(120)^3 + 3600(-40.3846)^2 = 4\\,320\\,000 + 5\\,871\\,301.78 = 10\\,191\\,301.78\\text{ mm}^4$$",
            zh: "**3. 腹板應用平行軸定理（$d_1 = 60 - 100.3846 = -40.3846\\text{ mm}$）：**$$I_{\\bar{x}1} = \\frac{1}{12}(30)(120)^3 + 3600(-40.3846)^2 = 4\\,320\\,000 + 5\\,871\\,301.78 = 10\\,191\\,301.78\\text{ mm}^4$$"
          },
          {
            en: "**4. Apply Parallel-Axis Theorem to Flange ($d_2 = 135 - 100.3846 = +34.6154\\text{ mm}$) & Sum:** $$I_{\\bar{x}2} = \\frac{1}{12}(140)(30)^3 + 4200(34.6154)^2 = 315\\,000 + 5\\,032\\,544.38 = 5\\,347\\,544.38\\text{ mm}^4$$ $$I_{\\bar{x}} = 10\\,191\\,301.78 + 5\\,347\\,544.38 = 15\\,538\\,846.15\\text{ mm}^4 = 15.54 \\times 10^6\\text{ mm}^4$$",
            zh: "**4. 翼緣應用平行軸定理（$d_2 = 135 - 100.3846 = +34.6154\\text{ mm}$）並求和：**$$I_{\\bar{x}2} = \\frac{1}{12}(140)(30)^3 + 4200(34.6154)^2 = 315\\,000 + 5\\,032\\,544.38 = 5\\,347\\,544.38\\text{ mm}^4$$ $$I_{\\bar{x}} = 15\\,538\\,846.15\\text{ mm}^4 = 15.54 \\times 10^6\\text{ mm}^4$$"
          }
        ],
        answer: {
          en: "$\\bar{y} = 100.38\\text{ mm}$ above bottom; $I_{\\bar{x}} = 15\\,538\\,846.15\\text{ mm}^4$ ($15.54 \\times 10^6\\text{ mm}^4$).",
          zh: "$\\bar{y} = 100.38\\text{ mm}$（自底邊起）；$I_{\\bar{x}} = 15\\,538\\,846.15\\text{ mm}^4$（$15.54 \\times 10^6\\text{ mm}^4$）。"
        }
      },
      examTraps: [
        {
          en: "**Always Assuming $F = \\mu_s N$:** $F = \\mu_s N$ holds ONLY at impending slip! If a problem asks for the friction force on a stationary ramp where the block isn't slipping, $F = W\\sin\\theta$ from $\\sum F_x = 0$, NOT $\\mu_s W\\cos\\theta$.",
          zh: "**誤以為任何靜止情況都有 $F = \\mu_s N$：**$F = \\mu_s N$ 僅在「剛要滑動（臨界狀態）」才成立！若物塊穩定靜止在斜面上，實際摩擦力等於下滑分量 $W\\sin\\theta$，而非 $\\mu_s W\\cos\\theta$。"
        },
        {
          en: "**Using $\\frac{1}{12}b^3 h$ Instead of $\\frac{1}{12}bh^3$:** The dimension perpendicular to the bending axis is ALWAYS cubed! For horizontal axis $x$, height $h$ is cubed ($\\frac{1}{12}bh^3$).",
          zh: "**$\\frac{1}{12}bh^3$ 與 $\\frac{1}{12}b^3h$ 次方顛倒：**永遠是「垂直於轉軸」的那個尺寸取立方！繞水平 $x$ 軸彎曲時，鉛垂高度 $h$ 取三次方。"
        },
        {
          en: "**Adding Instead of Subtracting Hole Inertia:** When cutting out a circle or notch, subtract BOTH its local inertia AND its parallel-axis term: $-( \\bar{I}_{x'\\text{hole}} + A_{\\text{hole}} d^2 )$.",
          zh: "**挖空孔洞的慣性矩忘記減去平行軸項：**扣除圓孔或凹槽時，必須把「局部慣性矩與平行軸項兩者一併」減去：$-(\\bar{I}_{x'\\text{hole}} + A_{\\text{hole}} d^2)$。"
        }
      ]
    },

    // ======================================================================
    // CHAPTER 6: Particle Kinematics — Rectilinear, Projectile, Curvilinear & Relative Motion
    // ======================================================================
    {
      id: "m2020-note-6",
      title: {
        en: "Chapter 6: Particle Kinematics — Rectilinear, Projectile, Curvilinear & Relative Motion",
        zh: "第 6 章：質點運動學 — 直線、拋體、曲線（n-t）與相對運動"
      },
      subtitle: {
        en: "SUVAT & Calculus Kinematics, Sloped-Terrain Projectiles, n-t Acceleration (v²/ρ) & Relative Velocity/Acceleration (Assignments 6–7, Tutorials 9–10)",
        zh: "勻變速與微積分運動學、斜面拋體、法向／切向加速度 (v²/ρ) 及相對速度／加速度（功課 6–7、導修課 9–10）"
      },
      concepts: [
        {
          en: "**Rectilinear & Calculus Kinematics:** Velocity is $v = \\frac{ds}{dt}$ and acceleration is $a = \\frac{dv}{dt} = v\\frac{dv}{ds}$. When $a = a_c$ is constant, the three kinematic equations apply: $v = v_0 + a_c t$, $s = s_0 + v_0 t + \\frac{1}{2}a_c t^2$, and $v^2 = v_0^2 + 2a_c(s - s_0)$. Remember to convert $\\text{km/h} \\div 3.6 = \\text{m/s}$ immediately!",
          zh: "**直線與微積分運動學：**速度與加速度定義為 $v = \\frac{ds}{dt}$、$a = \\frac{dv}{dt} = v\\frac{dv}{ds}$。當加速度為常數 $a_c$ 時適用勻變速公式：$v = v_0 + a_c t$、$s = s_0 + v_0 t + \\frac{1}{2}a_c t^2$ 及 $v^2 = v_0^2 + 2a_c(s - s_0)$。讀題後緊記先將 $\\text{km/h} \\div 3.6$ 換算為 $\\text{m/s}$！"
        },
        {
          en: "**Projectile Motion (Horizontal & Sloped Terrain):** Neglecting air drag, $a_x = 0$ ($x = x_0 + v_{0x}t$) and $a_y = -g = -9.81\\text{ m/s}^2$ ($y = y_0 + v_{0y}t - \\frac{1}{2}gt^2$). For sloped terrain inclined at angle $\\beta$ below horizontal (as in Assignment 7 Q1), substitute landing coordinates $x_B = d\\cos\\beta$ and $y_B = -d\\sin\\beta$ (or $y/x = -\\tan\\beta$) to solve flight time $t_{AB}$ and slope distance $d$ cleanly!",
          zh: "**拋體運動（水平及斜坡地形）：**不計空氣阻力時，水平方向 $a_x = 0$（$x = x_0 + v_{0x}t$），鉛垂方向 $a_y = -g = -9.81\\text{ m/s}^2$（$y = y_0 + v_{0y}t - \\frac{1}{2}gt^2$）。若如功課 7 第 1 題般落於下傾角 $\\beta$ 的斜坡上，只需代入落點坐標 $x_B = d\\cos\\beta$ 與 $y_B = -d\\sin\\beta$（即 $y/x = -\\tan\\beta$），即可直接解出飛行時間 $t_{AB}$ 與斜坡距離 $d$！"
        },
        {
          en: "**Curvilinear Motion in Normal-Tangential ($n$-$t$) Coordinates:** Along any curved path of instantaneous radius of curvature $\\rho$, velocity is strictly tangent ($\\mathbf{v} = v\\,\\mathbf{u}_t$), while acceleration has two orthogonal components: $$\\mathbf{a} = a_t\\,\\mathbf{u}_t + a_n\\,\\mathbf{u}_n, \\qquad a_t = \\dot{v}, \\qquad a_n = \\frac{v^2}{\\rho}$$ Here $a_t$ changes the speed (positive if speeding up, negative if braking), and $a_n$ ALWAYS points inward toward the center of curvature $O'$!",
          zh: "**法向－切向（$n$-$t$）坐標曲線運動：**沿曲率半徑為 $\\rho$ 的曲線運動時，速度永遠沿切線方向（$\\mathbf{v} = v\\,\\mathbf{u}_t$），而加速度則由兩個正交分量組成：$$\\mathbf{a} = a_t\\,\\mathbf{u}_t + a_n\\,\\mathbf{u}_n, \\qquad a_t = \\dot{v}, \\qquad a_n = \\frac{v^2}{\\rho}$$ 其中切向加速度 $a_t$ 改變速率大小（加速為正、減速為負），而法向加速度 $a_n$ 永遠指向曲率中心（彎道內側）！"
        },
        {
          en: "**Relative Velocity & Acceleration ($\\mathbf{v}_{B/A}, \\mathbf{a}_{B/A}$):** Using translating axes attached to observer $A$ (Assignment 7 Q2): $$\\mathbf{v}_B = \\mathbf{v}_A + \\mathbf{v}_{B/A} \\implies \\mathbf{v}_{B/A} = \\mathbf{v}_B - \\mathbf{v}_A, \\qquad \\mathbf{a}_{B/A} = \\mathbf{a}_B - \\mathbf{a}_A$$ Always convert car $B$'s $\\mathbf{u}_t$ and inward $\\mathbf{u}_n$ components into global $(x, y)$ vectors BEFORE subtracting $\\mathbf{v}_A$ or $\\mathbf{a}_A$!",
          zh: "**相對速度與相對加速度（$\\mathbf{v}_{B/A}, \\mathbf{a}_{B/A}$）：**以跟隨 $A$ 車平動的坐標系為參考（功課 7 第 2 題）：$$\\mathbf{v}_B = \\mathbf{v}_A + \\mathbf{v}_{B/A} \\implies \\mathbf{v}_{B/A} = \\mathbf{v}_B - \\mathbf{v}_A, \\qquad \\mathbf{a}_{B/A} = \\mathbf{a}_B - \\mathbf{a}_A$$ 計算彎道車輛 $B$ 與直線車輛 $A$ 的相對量時，務必先把 $B$ 的 $\\mathbf{u}_t$ 與向內 $\\mathbf{u}_n$ 向量全部投影至全局 $(x, y)$ 直角坐標，再進行向量相減！"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" role="img" aria-label="Curvilinear n-t coordinates on highway ramp and relative velocity vector triangle vB minus vA" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c6-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c6-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
          <marker id="m2020-c6-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
        </defs>
        <rect x="0" y="0" width="560" height="250" rx="8" fill="#ffffff"/>
        <!-- Highway & Curved Interchange -->
        <line x1="25" y1="196" x2="295" y2="196" stroke="#94a3b8" stroke-width="14"/>
        <line x1="25" y1="196" x2="295" y2="196" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="8 6"/>
        <!-- Car A -->
        <rect x="74" y="187" width="32" height="18" rx="4" fill="#2563eb" stroke="#0f172a" stroke-width="1.5"/>
        <text x="84" y="200" font-size="11" font-weight="700" fill="#ffffff">A</text>
        <line x1="106" y1="196" x2="192" y2="196" stroke="#2563eb" stroke-width="2.6" marker-end="url(#m2020-c6-arrB)"/>
        <text x="128" y="182" font-size="11.5" font-weight="700" fill="#2563eb">vA = 35 m/s, aA</text>
        <!-- Curved ramp -->
        <path d="M 65 155 Q 110 65, 250 56" fill="none" stroke="#94a3b8" stroke-width="14" stroke-linecap="round"/>
        <path d="M 65 155 Q 110 65, 250 56" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-dasharray="8 6"/>
        <!-- Center of curvature O' -->
        <circle cx="215" cy="145" r="3.5" fill="#475569"/>
        <text x="220" y="152" font-size="11" fill="#475569">O' (&#961;=220 m)</text>
        <line x1="215" y1="145" x2="128" y2="95" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.2"/>
        <!-- Car B rotated along 55 deg -->
        <g transform="translate(128,95) rotate(-55)">
          <rect x="-15" y="-8" width="30" height="16" rx="3" fill="#dc2626" stroke="#0f172a" stroke-width="1.5"/>
          <text x="-4" y="4" font-size="10.5" font-weight="700" fill="#ffffff">B</text>
        </g>
        <!-- Tangent vB and braking a_t -->
        <line x1="128" y1="95" x2="174" y2="30" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-c6-arrR)"/>
        <text x="174" y="34" font-size="11.5" font-weight="700" fill="#dc2626">vB (55&#176;)</text>
        <!-- Inward a_n toward O' -->
        <line x1="128" y1="95" x2="176" y2="123" stroke="#059669" stroke-width="2.5" marker-end="url(#m2020-c6-arrG)"/>
        <text x="150" y="128" font-size="11" font-weight="700" fill="#059669">a_n = vB&#178;/&#961;</text>
        <!-- Angle arc 55 deg -->
        <line x1="128" y1="95" x2="195" y2="95" stroke="#64748b" stroke-dasharray="3 3" stroke-width="1.1"/>
        <path d="M 158 95 A 30 30 0 0 0 146 70" fill="none" stroke="#1e293b" stroke-width="1.3"/>
        <text x="160" y="84" font-size="10.5" font-weight="700" fill="#1e293b">55&#176;</text>
        <!-- Right Vector Triangle Card -->
        <rect x="315" y="20" width="230" height="212" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="329" y="42" font-size="12" font-weight="700" fill="#0f172a">Relative Velocity Triangle</text>
        <!-- Triangle: vB = vA + v_{B/A} -->
        <line x1="340" y1="128" x2="485" y2="128" stroke="#2563eb" stroke-width="2.4" marker-end="url(#m2020-c6-arrB)"/>
        <text x="405" y="143" font-size="11" font-weight="700" fill="#2563eb">vA</text>
        <line x1="340" y1="128" x2="395" y2="62" stroke="#dc2626" stroke-width="2.4" marker-end="url(#m2020-c6-arrR)"/>
        <text x="342" y="90" font-size="11" font-weight="700" fill="#dc2626">vB</text>
        <line x1="485" y1="128" x2="398" y2="64" stroke="#059669" stroke-width="2.6" marker-end="url(#m2020-c6-arrG)"/>
        <text x="438" y="84" font-size="11.5" font-weight="700" fill="#059669">v_B/A = vB - vA</text>
        <line x1="329" y1="158" x2="531" y2="158" stroke="#cbd5e1" stroke-width="1"/>
        <text x="329" y="176" font-size="11" fill="#1e293b">1. Convert km/h &#247; 3.6 = m/s</text>
        <text x="329" y="194" font-size="11" fill="#1e293b">2. Project u_t and inward u_n</text>
        <text x="329" y="212" font-size="11" fill="#1e293b">3. Subtract vectors componentwise</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 6.1: Left — Car A on straight highway vs. Car B on curved interchange ramp (radius ρ) showing tangent velocity and inward normal acceleration; Right — Relative velocity vector triangle v_{B/A} = v_B − v_A.",
        zh: "圖 6.1：左 — 直路車輛 A 與彎道匝道車輛 B（曲率半徑 ρ），標出切向速度與向內法向加速度；右 — 相對速度向量三角形 v_{B/A} = v_B − v_A。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Unify Units & Sketch Kinematic Geometry:** Convert $\\text{km/h}$ to $\\text{m/s}$ ($\\div 3.6$) immediately. Sketch the trajectory or road axes clearly showing angles and positive directions.",
          zh: "**步驟 1 — 統一單位並繪製運動幾何圖：**立即將 $\\text{km/h}$ 換算為 $\\text{m/s}$（除以 $3.6$），並畫出軌跡或道路平面圖，明確標示角度與正方向。"
        },
        {
          en: "**Step 2 — Resolve Tangent & Normal Axes ($u_t, u_n$):** Unit tangent $\\mathbf{u}_t$ always points in the direction of motion ($\\cos\\theta\\,\\mathbf{i} + \\sin\\theta\\,\\mathbf{j}$). Unit normal $\\mathbf{u}_n$ is perpendicular to $\\mathbf{u}_t$ and points strictly toward the inside of the curve.",
          zh: "**步驟 2 — 確定切向與法向單位向量（$u_t, u_n$）：**切向 $\\mathbf{u}_t$ 永遠沿前進方向；法向 $\\mathbf{u}_n$ 與之垂直並永遠指向彎道內側（曲率中心）。"
        },
        {
          en: "**Step 3 — Compute $a_n = v^2/\\rho$ and Combine with $a_t = \\dot{v}$:** Remember if the vehicle is slowing down, $a_t$ is negative (opposite $\\mathbf{u}_t$), whereas $a_n = v^2/\\rho$ is ALWAYS positive along $+\\mathbf{u}_n$.",
          zh: "**步驟 3 — 計算 $a_n = v^2/\\rho$ 並與 $a_t = \\dot{v}$ 合成：**當車輛減速時，$a_t$ 為負值（與 $\\mathbf{u}_t$ 反向），但向心加速度 $a_n = v^2/\\rho$ 永遠沿 $+\\mathbf{u}_n$ 指向彎心。"
        },
        {
          en: "**Step 4 — Subtract Componentwise for Relative Motion:** Compute $\\mathbf{v}_{B/A} = (v_{Bx}-v_{Ax})\\mathbf{i} + (v_{By}-v_{Ay})\\mathbf{j}$ and $\\mathbf{a}_{B/A} = (a_{Bx}-a_{Ax})\\mathbf{i} + (a_{By}-a_{Ay})\\mathbf{j}$, then report magnitude and quadrant-correct angle via $\\text{atan2}$.",
          zh: "**步驟 4 — 依分量相減求相對量：**計算 $\\mathbf{v}_{B/A} = \\mathbf{v}_B - \\mathbf{v}_A$ 及 $\\mathbf{a}_{B/A} = \\mathbf{a}_B - \\mathbf{a}_A$，並按各分量正負確定象限後計算大小與角度。"
        }
      ],
      workedExample: {
        problem: {
          en: "At the instant shown in Figure 6.1, Car $A$ travels east ($+x$) along a straight highway at $v_A = 35.0\\text{ m/s}$ while accelerating at $a_A = 2.40\\text{ m/s}^2$. Simultaneously, Car $B$ travels northeast along an interchange ramp of radius $\\rho = 220\\text{ m}$ (curving toward the right/southeast) at speed $v_B = 22.0\\text{ m/s}$, which is decreasing at $1.10\\text{ m/s}^2$. At this instant Car $B$'s tangent makes $\\theta = 55^\\circ$ above the $+x$ axis. Determine the velocity $\\mathbf{v}_{B/A}$ and acceleration $\\mathbf{a}_{B/A}$ of $B$ relative to $A$ (magnitudes and angles measured from $+x$, to 2 d.p.).",
          zh: "如圖 6.1 所示瞬間，汽車 $A$ 沿筆直公路向東（$+x$ 方向）以速率 $v_A = 35.0\\text{ m/s}$ 行駛，同時以 $a_A = 2.40\\text{ m/s}^2$ 加速。與此同時，汽車 $B$ 沿曲率半徑 $\\rho = 220\\text{ m}$ 的彎道匝道行駛（向右下方轉彎），速率 $v_B = 22.0\\text{ m/s}$ 且正以 $1.10\\text{ m/s}^2$ 減速，此刻切線與 $+x$ 軸成 $\\theta = 55^\\circ$（向上偏東）。求汽車 $B$ 相對汽車 $A$ 的速度 $\\mathbf{v}_{B/A}$ 及加速度 $\\mathbf{a}_{B/A}$（大小與相對 $+x$ 軸的角度，取兩位小數）。"
        },
        steps: [
          {
            en: "**1. Velocity Vectors & Relative Velocity $\\mathbf{v}_{B/A}$:** $\\mathbf{v}_A = 35.0\\mathbf{i}\\text{ m/s}$. For Car $B$: $\\mathbf{v}_B = 22.0(\\cos 55^\\circ\\mathbf{i} + \\sin 55^\\circ\\mathbf{j}) = \\{12.6187\\mathbf{i} + 18.0213\\mathbf{j}\\}\\text{ m/s}$. Subtracting: $$\\mathbf{v}_{B/A} = \\mathbf{v}_B - \\mathbf{v}_A = (12.6187 - 35.0)\\mathbf{i} + 18.0213\\mathbf{j} = \\{-22.38\\mathbf{i} + 18.02\\mathbf{j}\\}\\text{ m/s}$$ Magnitude $v_{B/A} = \\sqrt{(-22.3813)^2 + 18.0213^2} = 28.73\\text{ m/s}$, angle $\\theta_v = 180^\\circ - \\tan^{-1}\\!\\left(\\frac{18.0213}{22.3813}\\right) = 141.16^\\circ$ (Quadrant II).",
            zh: "**1. 速度向量與相對速度 $\\mathbf{v}_{B/A}$：**$\\mathbf{v}_A = 35.0\\mathbf{i}\\text{ m/s}$；$\\mathbf{v}_B = 22.0(\\cos 55^\\circ\\mathbf{i} + \\sin 55^\\circ\\mathbf{j}) = \\{12.6187\\mathbf{i} + 18.0213\\mathbf{j}\\}\\text{ m/s}$。相減得：$$\\mathbf{v}_{B/A} = \\{-22.38\\mathbf{i} + 18.02\\mathbf{j}\\}\\text{ m/s}$$ 大小 $v_{B/A} = \\sqrt{(-22.3813)^2 + 18.0213^2} = 28.73\\text{ m/s}$，方向角（由 $+x$ 逆時針）為 $\\theta_v = 141.16^\\circ$（第二象限）。"
          },
          {
            en: "**2. Normal & Tangential Acceleration of Car $B$:** Since $B$ decelerates, $a_{Bt} = -1.10\\text{ m/s}^2$. Normal acceleration toward curve center $O'$ is $a_{Bn} = \\frac{v_B^2}{\\rho} = \\frac{22.0^2}{220} = 2.20\\text{ m/s}^2$. With $\\mathbf{u}_t = \\cos 55^\\circ\\mathbf{i} + \\sin 55^\\circ\\mathbf{j}$ and inward $\\mathbf{u}_n = \\sin 55^\\circ\\mathbf{i} - \\cos 55^\\circ\\mathbf{j}$ (at $-35^\\circ$): $$\\mathbf{a}_B = -1.10(\\cos 55^\\circ\\mathbf{i} + \\sin 55^\\circ\\mathbf{j}) + 2.20(\\sin 55^\\circ\\mathbf{i} - \\cos 55^\\circ\\mathbf{j}) = \\{1.1712\\mathbf{i} - 2.1629\\mathbf{j}\\}\\text{ m/s}^2$$",
            zh: "**2. 汽車 $B$ 的切向與法向加速度：**因減速故 $a_{Bt} = -1.10\\text{ m/s}^2$；指向彎心 $O'$ 的法向加速度 $a_{Bn} = \\frac{22.0^2}{220} = 2.20\\text{ m/s}^2$。因向右轉彎，內法向 $\\mathbf{u}_n = \\sin 55^\\circ\\mathbf{i} - \\cos 55^\\circ\\mathbf{j}$（指向 $-35^\\circ$），故：$$\\mathbf{a}_B = -1.10\\mathbf{u}_t + 2.20\\mathbf{u}_n = \\{1.1712\\mathbf{i} - 2.1629\\mathbf{j}\\}\\text{ m/s}^2$$"
          },
          {
            en: "**3. Relative Acceleration $\\mathbf{a}_{B/A} = \\mathbf{a}_B - \\mathbf{a}_A$:** With $\\mathbf{a}_A = 2.40\\mathbf{i}\\text{ m/s}^2$: $$\\mathbf{a}_{B/A} = (1.1712 - 2.40)\\mathbf{i} - 2.1629\\mathbf{j} = \\{-1.23\\mathbf{i} - 2.16\\mathbf{j}\\}\\text{ m/s}^2$$ Magnitude $a_{B/A} = \\sqrt{(-1.2288)^2 + (-2.1629)^2} = 2.49\\text{ m/s}^2$, angle $\\theta_a = -119.60^\\circ$ (or $119.60^\\circ$ CW from $+x$, Quadrant III).",
            zh: "**3. 計算相對加速度 $\\mathbf{a}_{B/A} = \\mathbf{a}_B - \\mathbf{a}_A$：**代入 $\\mathbf{a}_A = 2.40\\mathbf{i}\\text{ m/s}^2$：$$\\mathbf{a}_{B/A} = \\{-1.23\\mathbf{i} - 2.16\\mathbf{j}\\}\\text{ m/s}^2$$ 大小 $a_{B/A} = 2.49\\text{ m/s}^2$，角度 $\\theta_a = -119.60^\\circ$（第三象限，即 $+x$ 軸順時針 $119.60^\\circ$）。"
          }
        ],
        answer: {
          en: "$v_{B/A} = 28.73\\text{ m/s}$ at $141.16^\\circ$ CCW from $+x$; $a_{B/A} = 2.49\\text{ m/s}^2$ at $-119.60^\\circ$ ($119.60^\\circ$ CW from $+x$).",
          zh: "$v_{B/A} = 28.73\\text{ m/s}$（相對 $+x$ 軸逆時針 $141.16^\\circ$）；$a_{B/A} = 2.49\\text{ m/s}^2$（相對 $+x$ 軸順時針 $119.60^\\circ$）。"
        }
      },
      examTraps: [
        {
          en: "**Pointing $a_n$ Outward Instead of Toward the Center of Curvature:** A turning car accelerates inward toward the center of the curve ($+v^2/\\rho$), never outward! Sketch the curve center $O'$ first so $\\mathbf{u}_n$ never flips $180^\\circ$.",
          zh: "**將法向加速度 $a_n$ 畫成向外甩出：**轉彎時法向加速度永遠指向曲率中心（彎道內側）！解題前先在草圖點出圓心 $O'$ 即可徹底避免反號。"
        },
        {
          en: "**Forgetting to Convert km/h to m/s:** Mixing $54\\text{ km/h}$ with $\\rho = 250\\text{ m}$ and $a = 3\\text{ m/s}^2$ causes a $3.6\\times$ (or $12.96\\times$ in $v^2/\\rho$) error!",
          zh: "**忘記將 km/h 換算為 m/s：**若直接將 $\\text{km/h}$ 代入 $v^2/\\rho$，誤差會高達 $3.6^2 = 12.96$ 倍！"
        },
        {
          en: "**Computing $\\mathbf{v}_A - \\mathbf{v}_B$ Instead of $\\mathbf{v}_B - \\mathbf{v}_A$:** Read carefully: \"velocity of $B$ relative to $A$\" ALWAYS means $\\mathbf{v}_{B/A} = \\mathbf{v}_B - \\mathbf{v}_A$.",
          zh: "**混淆相對次序（$\\mathbf{v}_{A/B}$ 與 $\\mathbf{v}_{B/A}$）：**「$B$ 相對於 $A$ 的速度」恆為 $\\mathbf{v}_{B/A} = \\mathbf{v}_B - \\mathbf{v}_A$，即被觀察者減觀察者。"
        }
      ]
    },

    // ======================================================================
    // CHAPTER 7: Kinetics of Particles & Planar Rigid Bodies
    // ======================================================================
    {
      id: "m2020-note-7",
      title: {
        en: "Chapter 7: Kinetics of Particles & Planar Rigid Bodies",
        zh: "第 7 章：質點與平面剛體動力學（F = ma、功能原理及衝量動量）"
      },
      subtitle: {
        en: "Newton's Second Law (F = ma, M_G = I_G α), Work-Energy, Rolling Without Slipping & Impulse-Momentum (Tutorials 11–12, F2F 11–13)",
        zh: "牛頓第二定律（F = ma、M_G = I_G α）、功能原理、純滾動與衝量－動量定理（導修課 11–12、講課 11–13）"
      },
      concepts: [
        {
          en: "**Equations of Motion for Particles & Rigid Bodies (FBD + Kinetic Diagram):** For a particle, $\\sum \\mathbf{F} = m\\mathbf{a}$ (in $x$-$y$ or $n$-$t$ coordinates). For a planar rigid body rotating and translating, three coupled equations govern motion: $$\\sum F_x = m a_{Gx}, \\qquad \\sum F_y = m a_{Gy}, \\qquad \\sum M_G = I_G \\alpha$$ Alternatively, taking moments about any non-centroidal point $P$ gives $\\sum M_P = I_G \\alpha + m\\,a_G\\,d$ (using the $m\\mathbf{a}_G$ vector from your Kinetic Diagram!). Standard mass moments of inertia: solid cylinder/disk $I_G = \\frac{1}{2}mr^2$; slender rod $I_G = \\frac{1}{12}mL^2$.",
          zh: "**質點及平面剛體運動方程（必須配合 FBD 與動能圖 KD）：**質點遵守 $\\sum \\mathbf{F} = m\\mathbf{a}$；平面剛體同時具備平動與轉動，受三條方程支配：$$\\sum F_x = m a_{Gx}, \\qquad \\sum F_y = m a_{Gy}, \\qquad \\sum M_G = I_G \\alpha$$ 若對非質心點 $P$ 取矩，必須把動能圖上的慣性向量 $m\\mathbf{a}_G$ 一併計入力矩：$\\sum M_P = I_G \\alpha + m\\,a_G\\,d$。常用質量轉動慣量：實心圓柱／圓盤 $I_G = \\frac{1}{2}mr^2$，均勻細桿 $I_G = \\frac{1}{12}mL^2$。"
        },
        {
          en: "**Kinematics Coupling ($a = r\\alpha$ & Rolling Without Slipping):** Whenever an inextensible cord unwraps from a drum of radius $r$ without slip, $a_{\\text{cord}} = r\\alpha$ and $v_{\\text{cord}} = r\\omega$. Similarly, for a wheel rolling without slipping on flat ground, $a_G = r\\alpha$ and the bottom contact point $C$ is the instantaneous center of zero velocity, so static friction $F_s \\le \\mu_s N$ does **zero work**!",
          zh: "**運動學幾何耦合（$a = r\\alpha$ 與純滾動條件）：**當無彈性繩索從半徑 $r$ 的捲筒展開而不打滑時，繩端加速度與角加速度滿足 $a_{\\text{cord}} = r\\alpha$（速度 $v = r\\omega$）。若輪子在地面純滾動而不打滑，質心加速度 $a_G = r\\alpha$，且接觸點瞬時速度為零，故靜摩擦力 $F_s \\le \\mu_s N$ **不做功**！"
        },
        {
          en: "**Principle of Work & Energy ($T_1 + U_{1\\to 2} = T_2$):** Best used whenever a problem relates velocity, force, and displacement (no time or acceleration needed!). Kinetic energy of a rigid body combines translation and rotation: $T = \\frac{1}{2}m v_G^2 + \\frac{1}{2}I_G \\omega^2$. Work done by constant force/weight/spring/torque: $U = F_s\\Delta s - mgh - \\frac{1}{2}k(s_2^2 - s_1^2) + M\\Delta\\theta$.",
          zh: "**功能原理（$T_1 + U_{1\\to 2} = T_2$）：**當問題涉及速度、外力與位移（無須求時間或加速度）時最為快捷！平面剛體總動能為平動動能加轉動動能：$T = \\frac{1}{2}m v_G^2 + \\frac{1}{2}I_G \\omega^2$。各力作功總和 $U_{1\\to 2}$ 包括牽引力／摩擦力功、重力勢能變化（$-\\Delta V_g$）、彈簧彈性勢能及外力矩作功 $M\\Delta\\theta$。"
        },
        {
          en: "**Principle of Impulse & Momentum & Impact:** Best used for problems involving force, velocity, and time or short-duration collisions: $$m\\mathbf{v}_1 + \\int_{t_1}^{t_2}\\mathbf{F}\\,dt = m\\mathbf{v}_2, \\qquad I_G\\omega_1 + \\int_{t_1}^{t_2} M_G\\,dt = I_G\\omega_2$$ For central impact with coefficient of restitution $e$, $e = \\frac{(v_B)_2 - (v_A)_2}{(v_A)_1 - (v_B)_1}$ along the line of impact while total momentum along that line is conserved.",
          zh: "**衝量－動量定理與碰撞：**適用於涉及力、速度與時間或短時間撞擊的問題：$$m\\mathbf{v}_1 + \\int_{t_1}^{t_2}\\mathbf{F}\\,dt = m\\mathbf{v}_2, \\qquad I_G\\omega_1 + \\int_{t_1}^{t_2} M_G\\,dt = I_G\\omega_2$$ 在兩物體正碰中，沿碰撞線總動量守恆，相對分離速度與接近速度之比由恢復係數 $e = \\frac{(v_B)_2 - (v_A)_2}{(v_A)_1 - (v_B)_1}$ 聯繫。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" role="img" aria-label="FBD equals Kinetic Diagram for solid drum and hanging block showing T mg and IG alpha" style="width:100%;max-width:560px;height:auto;display:block;margin:0 auto;">
        <defs>
          <marker id="m2020-c7-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          <marker id="m2020-c7-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
          <marker id="m2020-c7-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
          <marker id="m2020-c7-arrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/></marker>
        </defs>
        <rect x="0" y="0" width="560" height="250" rx="8" fill="#ffffff"/>
        <!-- Titles -->
        <text x="58" y="24" font-size="12.5" font-weight="700" fill="#0f172a">Free Body Diagram (FBD)</text>
        <text x="275" y="106" font-size="22" font-weight="700" fill="#0f172a">=</text>
        <text x="334" y="24" font-size="12.5" font-weight="700" fill="#d97706">Kinetic Diagram (KD)</text>
        <!-- Left: FBD Drum + Block -->
        <circle cx="115" cy="90" r="42" fill="#e2e8f0" stroke="#1e293b" stroke-width="2.2"/>
        <circle cx="115" cy="90" r="4" fill="#0f172a"/>
        <!-- Drum reactions Ox, Oy and W_d -->
        <line x1="78" y1="90" x2="108" y2="90" stroke="#059669" stroke-width="2" marker-end="url(#m2020-c7-arrG)"/>
        <text x="64" y="84" font-size="10.5" font-weight="700" fill="#059669">Ox</text>
        <line x1="115" y1="54" x2="115" y2="83" stroke="#059669" stroke-width="2" marker-end="url(#m2020-c7-arrG)"/>
        <text x="120" y="66" font-size="10.5" font-weight="700" fill="#059669">Oy</text>
        <line x1="115" y1="94" x2="115" y2="128" stroke="#2563eb" stroke-width="2" marker-end="url(#m2020-c7-arrB)"/>
        <text x="72" y="124" font-size="10.5" font-weight="700" fill="#2563eb">W_d</text>
        <!-- Cord to block -->
        <line x1="157" y1="90" x2="157" y2="150" stroke="#1e293b" stroke-width="2"/>
        <line x1="157" y1="90" x2="157" y2="128" stroke="#dc2626" stroke-width="2.4" marker-end="url(#m2020-c7-arrR)"/>
        <text x="164" y="114" font-size="11" font-weight="700" fill="#dc2626">T</text>
        <!-- Block FBD (separated!) -->
        <line x1="157" y1="176" x2="157" y2="150" stroke="#dc2626" stroke-width="2.4" marker-end="url(#m2020-c7-arrR)"/>
        <text x="164" y="162" font-size="11" font-weight="700" fill="#dc2626">T</text>
        <rect x="139" y="176" width="36" height="28" rx="3" fill="#dbeafe" stroke="#1e293b" stroke-width="2"/>
        <text x="148" y="194" font-size="11" font-weight="700" fill="#0f172a">mb</text>
        <line x1="157" y1="204" x2="157" y2="236" stroke="#2563eb" stroke-width="2.4" marker-end="url(#m2020-c7-arrB)"/>
        <text x="164" y="226" font-size="11" font-weight="700" fill="#2563eb">mb&#183;g</text>
        <!-- Right: KD Drum + Block -->
        <circle cx="385" cy="90" r="42" fill="#fffbeb" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <circle cx="385" cy="90" r="3.5" fill="#0f172a"/>
        <!-- IG alpha CW -->
        <path d="M 358 68 A 35 35 0 0 1 412 68" fill="none" stroke="#d97706" stroke-width="2.8" marker-end="url(#m2020-c7-arrO)"/>
        <text x="394" y="54" font-size="11.5" font-weight="700" fill="#d97706">IG &#945;</text>
        <text x="352" y="110" font-size="10.5" fill="#475569">a_G = 0 (fixed)</text>
        <!-- Block KD -->
        <rect x="409" y="176" width="36" height="28" rx="3" fill="#fffbeb" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4 3"/>
        <text x="418" y="194" font-size="11" font-weight="700" fill="#0f172a">mb</text>
        <line x1="427" y1="204" x2="427" y2="236" stroke="#d97706" stroke-width="2.8" marker-end="url(#m2020-c7-arrO)"/>
        <text x="434" y="226" font-size="11.5" font-weight="700" fill="#d97706">mb&#183;a</text>
        <!-- Formula note bottom right -->
        <text x="308" y="156" font-size="11" font-weight="700" fill="#0f172a">a = r&#183;&#945;   |   IG = &#189; md r&#178;</text>
        <text x="308" y="172" font-size="10.5" fill="#475569">T&#183;r = IG&#183;&#945;  &amp;  mb&#183;g - T = mb&#183;a</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 7.1: Paired Free Body Diagram (FBD) and Kinetic Diagram (KD) for a rotating solid drum and falling block, isolating tension T and linking motion via a = rα.",
        zh: "圖 7.1：轉動實心圓筒與下落物塊的「自由體圖 (FBD) ＝ 動能圖 (KD)」配對圖，隔離繩張力 T 並透過 a = rα 聯繫平動與轉動。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Choose Your Kinetics Tool (Force-Mass-Accel vs. Work-Energy vs. Impulse):** Need acceleration or bearing reaction right now? Use **FBD = KD** ($F=ma, M=I\\alpha$). Relates speed to distance? Use **Work-Energy** ($T_1+U=T_2$). Relates speed to time or collision? Use **Impulse-Momentum**.",
          zh: "**步驟 1 — 選對動力學方法：**要求瞬間加速度或軸承反力，選 **FBD = KD（牛頓第二定律）**；若聯繫速度與距離，選**功能原理**；若聯繫速度與時間或碰撞問題，選**衝量－動量定理**。"
        },
        {
          en: "**Step 2 — Draw BOTH the FBD and Kinetic Diagram (KD):** Place all real external forces on the FBD, and place ONLY the inertial vectors $m\\mathbf{a}_G$ and $I_G\\boldsymbol{\\alpha}$ on the KD. This makes signs foolproof!",
          zh: "**步驟 2 — 同時畫出 FBD 與動能圖（KD）：**在 FBD 上畫所有真實外力，在 KD 上只畫慣性效應 $m\\mathbf{a}_G$ 及 $I_G\\boldsymbol{\\alpha}$，兩圖等號對應列方程可徹底避免正負號出錯！"
        },
        {
          en: "**Step 3 — Compute Mass Moment of Inertia $I_G$:** Always check whether radius $r$ or diameter $d$ is given, and apply the Parallel-Axis Theorem $I_O = I_G + m d^2$ if pivoting about an offset axis $O$.",
          zh: "**步驟 3 — 準確計算轉動慣量 $I_G$：**仔細核對題目給出的是半徑 $r$ 還是直徑 $d$；若繞偏心軸 $O$ 轉動，別忘記使用平行軸定理 $I_O = I_G + m d^2$。"
        },
        {
          en: "**Step 4 — Write Kinematic Constraints ($a = r\\alpha$, $s = r\\theta$):** Link translation of blocks to rotation of drums/pulleys before solving simultaneously.",
          zh: "**步驟 4 — 寫出運動約束關係（$a = r\\alpha$、$s = r\\theta$）：**在聯立求解前，先把物塊的直線加速度／位移與捲筒／滑輪的角加速度／轉角關聯起來。"
        },
        {
          en: "**Step 5 — Cross-Check Speed via Work-Energy:** Whenever acceleration is constant, verify final velocity $v = \\sqrt{2as}$ against $T_1 + U_{1\\to 2} = T_2$!",
          zh: "**步驟 5 — 用功能原理交叉驗算速率：**若為恆定加速度運動，可用運動學 $v = \\sqrt{2as}$ 與功能原理 $T_1 + U_{1\\to 2} = T_2$ 互相核對結果。"
        }
      ],
      workedExample: {
        problem: {
          en: "A uniform solid cylindrical drum of mass $m_d = 40.0\\text{ kg}$ and radius $r = 0.30\\text{ m}$ ($I_G = \\frac{1}{2}m_d r^2$) rotates smoothly about its fixed horizontal axle $G$. A light inextensible cord wrapped around the drum supports a hanging block of mass $m_b = 15.0\\text{ kg}$ released from rest. Determine: (a) the downward acceleration $a$ of the block, (b) the angular acceleration $\\alpha$ of the drum and cable tension $T$, and (c) the block's speed $v$ after falling $h = 2.00\\text{ m}$ (verified using Work-Energy, to 2 d.p.).",
          zh: "一個質量 $m_d = 40.0\\text{ kg}$、半徑 $r = 0.30\\text{ m}$ 的均勻實心圓筒捲筒（$I_G = \\frac{1}{2}m_d r^2$）可繞其固定水平軸 $G$ 無摩擦轉動。一條繞於捲筒上的輕質不可伸長細繩懸掛著質量 $m_b = 15.0\\text{ kg}$ 的物塊，系統從靜止釋放。求：(a) 物塊向下的加速度 $a$；(b) 捲筒的角加速度 $\\alpha$ 及繩張力 $T$；(c) 物塊下落 $h = 2.00\\text{ m}$ 時的速率 $v$（並以功能原理驗算，取兩位小數）。"
        },
        steps: [
          {
            en: "**1. Moment of Inertia & Kinematics Coupling:** $I_G = \\frac{1}{2}(40.0)(0.30)^2 = 1.80\\text{ kg}\\cdot\\text{m}^2$. Because the cord unwraps without slip, $a = r\\alpha = 0.30\\alpha$.",
            zh: "**1. 計算轉動慣量及運動耦合：**$I_G = \\frac{1}{2}(40.0)(0.30)^2 = 1.80\\text{ kg}\\cdot\\text{m}^2$。因細繩不打滑，故 $a = r\\alpha = 0.30\\alpha$。"
          },
          {
            en: "**2. Equations of Motion (from FBD = KD):** Drum ($\\sum M_G = I_G\\alpha$, $+\\text{CW}$): $T\\,r = I_G\\alpha \\implies T(0.30) = 1.80\\left(\\frac{a}{0.30}\\right) \\implies T = 20.0\\,a$. Block ($\\sum F_y = m_b a$, $+\\text{down}$): $m_b g - T = m_b a \\implies 15.0(9.81) - 20.0\\,a = 15.0\\,a$.",
            zh: "**2. 由 FBD = KD 列運動方程：**捲筒（$\\sum M_G = I_G\\alpha$，順時針為正）：$T\\,r = I_G\\alpha \\implies T(0.30) = 1.80\\left(\\frac{a}{0.30}\\right) \\implies T = 20.0\\,a$。物塊（$\\sum F_y = m_b a$，向下為正）：$15.0(9.81) - 20.0\\,a = 15.0\\,a$。"
          },
          {
            en: "**3. Solve for $a, \\alpha, T$:** $$35.0\\,a = 147.15 \\implies a = \\frac{147.15}{35.0} = 4.2043\\text{ m/s}^2 \\approx 4.20\\text{ m/s}^2$$ $$\\alpha = \\frac{4.2043}{0.30} = 14.01\\text{ rad/s}^2, \\qquad T = 20.0(4.2043) = 84.09\\text{ N}$$",
            zh: "**3. 求解 $a, \\alpha, T$：**$$35.0\\,a = 147.15 \\implies a = 4.2043\\text{ m/s}^2 \\approx 4.20\\text{ m/s}^2$$ $$\\alpha = \\frac{4.2043}{0.30} = 14.01\\text{ rad/s}^2, \\qquad T = 20.0(4.2043) = 84.09\\text{ N}$$"
          },
          {
            en: "**4. Speed after $h = 2.00\\text{ m}$ (Work-Energy Verification):** $T_1 = 0$; $U_{1\\to 2} = m_b g h = 15.0(9.81)(2.00) = 294.30\\text{ J}$ (internal cord tension $T$ cancels!). With $\\omega = v/r$: $$T_2 = \\frac{1}{2}m_b v^2 + \\frac{1}{2}I_G\\left(\\frac{v}{r}\\right)^2 = \\frac{1}{2}(15.0 + 20.0)v^2 = 17.5\\,v^2 = 294.30 \\implies v = 4.10\\text{ m/s}$$ Check kinematics: $v = \\sqrt{2(4.2043)(2.00)} = 4.10\\text{ m/s}$. Identical!",
            zh: "**4. 下落 $h = 2.00\\text{ m}$ 後的速率（功能原理驗算）：**初動能 $T_1 = 0$；系統內張力 $T$ 作功互相抵消，僅重力作功 $U_{1\\to 2} = m_b g h = 294.30\\text{ J}$。代入 $\\omega = v/r$：$$T_2 = \\frac{1}{2}m_b v^2 + \\frac{1}{2}I_G\\left(\\frac{v}{r}\\right)^2 = 17.5\\,v^2 = 294.30 \\implies v = 4.10\\text{ m/s}$$ 運動學驗算：$v = \\sqrt{2(4.2043)(2.00)} = 4.10\\text{ m/s}$，完全一致！"
          }
        ],
        answer: {
          en: "$a = 4.20\\text{ m/s}^2$ downward, $\\alpha = 14.01\\text{ rad/s}^2$ CW, $T = 84.09\\text{ N}$, and $v = 4.10\\text{ m/s}$.",
          zh: "$a = 4.20\\text{ m/s}^2$（向下），$\\alpha = 14.01\\text{ rad/s}^2$（順時針），$T = 84.09\\text{ N}$，$v = 4.10\\text{ m/s}$。"
        }
      },
      examTraps: [
        {
          en: "**Assuming Static Tension $T = m_b g$ When Accelerating:** Because the hanging block accelerates downward, $m_b g - T = m_b a > 0$, so $T < m_b g$! Setting $T = m_b g$ violates Newton's 2nd Law.",
          zh: "**加速下落時誤以為繩張力 $T = m_b g$：**由於物塊正在向下加速，必有 $m_b g - T = m_b a > 0$，即張力 $T$ 必定小於物塊重量 $m_b g$！"
        },
        {
          en: "**Forgetting Rotational Kinetic Energy $\\frac{1}{2}I_G\\omega^2$:** In Work-Energy problems involving pulleys, drums, or rolling wheels, omitting $\\frac{1}{2}I_G\\omega^2$ overestimates the block speed significantly.",
          zh: "**功能原理漏計轉動動能 $\\frac{1}{2}I_G\\omega^2$：**凡題目出現有質量轉動慣量的滑輪、捲筒或滾輪，必須計入 $\\frac{1}{2}I_G\\omega^2$。"
        },
        {
          en: "**Putting $m\\mathbf{a}_G$ or $I_G\\alpha$ Inside the FBD:** Inertial terms belong on the Kinetic Diagram (right-hand side of $\\text{FBD} = \\text{KD}$), NOT as extra forces on the FBD.",
          zh: "**把 $m\\mathbf{a}_G$ 或 $I_G\\alpha$ 混畫進自由體圖：**慣性項屬於動能圖（等號右側），切勿與真實外力混畫在 FBD 上。"
        }
      ]
    }
  ],

  // ========================================================================
  // PRACTICE PAPER — 100-Mark Written Exam Mock (Assignments 1-7 Aligned)
  // 5 Multi-Part Dimensioned Problems x 20 Marks = 100 Marks (ZERO MCQs!)
  // ========================================================================
  practicePaper: {
    title: {
      en: "MECH 2020 — Final Exam Mock Paper (Statics & Dynamics)",
      zh: "MECH 2020 — 期末模擬試卷（靜力學與動力學）"
    },
    durationMinutes: 150,
    totalMarks: 100,
    instructions: {
      en: "Attempt ALL FIVE (5) structured problems (20 marks each; Total = 100 marks). Time allowed: 2 hours 30 minutes (150 minutes). There are NO multiple-choice questions. Show all intermediate steps clearly, draw complete Free Body Diagrams (and Kinetic / Kinematic Diagrams) using the sketch pads provided, and obey all deduction rules strictly.",
      zh: "全部五道大題皆為必答（每題 20 分，總分 100 分）。考試時間：2 小時 30 分鐘（150 分鐘），不設選擇題。請清晰列寫完整運算步驟，務必使用繪圖板畫出完整且標示清楚的自由體圖（及動能圖／運動圖），並嚴格遵守各項扣分規則。"
    },
    usefulInfo: [
      {
        en: "Gravitational acceleration: $g = 9.81\\text{ m/s}^2$ (unless otherwise stated).",
        zh: "重力加速度：$g = 9.81\\text{ m/s}^2$（除另有說明外）。"
      },
      {
        en: "Unit conversions & geometry: $1\\text{ m/s} = 3.6\\text{ km/h}$; $\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$.",
        zh: "單位換算與幾何恆等式：$1\\text{ m/s} = 3.6\\text{ km/h}$；$\\cos^2\\alpha + \\cos^2\\beta + \\cos^2\\gamma = 1$。"
      },
      {
        en: "Area moments of inertia & parallel-axis theorem: Rectangle $\\bar{I}_{x'} = \\frac{1}{12}bh^3$; Triangle $\\bar{I}_{x'} = \\frac{1}{36}bh^3$; $I_x = \\bar{I}_{x'} + A d_y^2$.",
        zh: "截面慣性矩與平行軸定理：矩形 $\\bar{I}_{x'} = \\frac{1}{12}bh^3$；三角形 $\\bar{I}_{x'} = \\frac{1}{36}bh^3$；$I_x = \\bar{I}_{x'} + A d_y^2$。"
      },
      {
        en: "Curvilinear & rigid-body kinetics: $a_t = \\dot{v}$, $a_n = \\frac{v^2}{\\rho}$; Solid cylinder/disk $I_G = \\frac{1}{2}mr^2$; Slender rod $I_G = \\frac{1}{12}mL^2$; $\\sum M_G = I_G\\alpha$; $T = \\frac{1}{2}mv_G^2 + \\frac{1}{2}I_G\\omega^2$.",
        zh: "曲線運動與剛體動力學：$a_t = \\dot{v}$、$a_n = \\frac{v^2}{\\rho}$；實心圓柱／圓盤 $I_G = \\frac{1}{2}mr^2$；細直桿 $I_G = \\frac{1}{12}mL^2$；$\\sum M_G = I_G\\alpha$；$T = \\frac{1}{2}mv_G^2 + \\frac{1}{2}I_G\\omega^2$。"
      }
    ],
    deductionRules: [
      {
        en: "**Mandatory Free Body Diagram (FBD):** Draw a complete, clearly labeled Free Body Diagram (and Kinetic / Kinematic Diagram where applicable) for **EVERY** problem; **otherwise, 5 marks will be deducted per question**.",
        zh: "**強制繪製自由體圖（FBD）：**每道題目必須先繪畫完整且標示清楚的自由體圖（動力學及運動學題目須附上動能圖／運動矢圖）；**否則每題扣 5 分**。"
      },
      {
        en: "**2 Decimal Places Accuracy:** Correct **ALL** final numerical answers to **2 decimal places** (e.g., 402.49 N, 23.50 kN, 42.18°); **otherwise, 5 marks will be deducted per question**.",
        zh: "**小數點後兩位精度規定：**所有最終數值答案必須四捨五入至**小數點後兩位**（例如 402.49 N、23.50 kN、42.18°）；**否則每題扣 5 分**。"
      }
    ],
    questions: [
      // ------------------------------------------------------------------
      // Q1: 3D Cable Equilibrium & 3D Moment (Assignments 2 & 3 Style)
      // ------------------------------------------------------------------
      {
        id: "m2020-pp-q1",
        number: 1,
        title: {
          en: "3D Tethered Buoyancy Equilibrium & 3D Moment Analysis",
          zh: "三維繫留氣球空間靜力平衡與力矩分析"
        },
        marks: 20,
        topic: {
          en: "3D Force Vectors, Equilibrium & Moments (Ch. 1–2)",
          zh: "三維力向量、平衡及空間力矩（第 1–2 章）"
        },
        type: "graph",
        stem: {
          en: "An instrument weather balloon located at $A(0,\\, 0,\\, 6)\\text{ m}$ develops a net vertical upward buoyancy force $F_B = 900\\text{ N}$ ($+z$ direction) and is held in static equilibrium by three taut ground cables $AB$, $AC$, and $AD$. The ground anchor coordinates on the $xy$-plane ($z = 0$) are $B(3,\\, 0,\\, 0)\\text{ m}$, $C(-2,\\, 4,\\, 0)\\text{ m}$, and $D(-2,\\, -3,\\, 0)\\text{ m}$.",
          zh: "一具位於 $A(0,\\, 0,\\, 6)\\text{ m}$ 的氣象儀器氣球產生豎直向上（$+z$ 方向）的淨浮力 $F_B = 900\\text{ N}$，並由三條拉緊的地面纜索 $AB$、$AC$ 及 $AD$ 固定於靜力平衡狀態。位於地面 $xy$ 平面（$z = 0$）的三個地錨坐標分別為 $B(3,\\, 0,\\, 0)\\text{ m}$、$C(-2,\\, 4,\\, 0)\\text{ m}$ 及 $D(-2,\\, -3,\\, 0)\\text{ m}$。"
        },
        diagramSvg: `<svg viewBox="0 0 540 250" role="img" aria-label="3D tethered balloon at A(0,0,6) anchored by cables AB, AC, AD on z=0 plane" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">
          <defs>
            <marker id="m2020-q1-arrK" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/></marker>
            <marker id="m2020-q1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
          </defs>
          <rect x="0" y="0" width="540" height="250" rx="8" fill="#ffffff"/>
          <!-- Axes -->
          <line x1="255" y1="168" x2="255" y2="28" stroke="#1e293b" stroke-width="1.8" marker-end="url(#m2020-q1-arrK)"/>
          <line x1="255" y1="168" x2="430" y2="168" stroke="#1e293b" stroke-width="1.8" marker-end="url(#m2020-q1-arrK)"/>
          <line x1="255" y1="168" x2="105" y2="168" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.4"/>
          <line x1="255" y1="168" x2="152" y2="226" stroke="#1e293b" stroke-width="1.8" marker-end="url(#m2020-q1-arrK)"/>
          <line x1="255" y1="168" x2="320" y2="132" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.3"/>
          <text x="262" y="34" font-size="12.5" font-weight="700" fill="#0f172a">z</text>
          <text x="436" y="172" font-size="12.5" font-weight="700" fill="#0f172a">y</text>
          <text x="140" y="236" font-size="12.5" font-weight="700" fill="#0f172a">x</text>
          <!-- Ground footprint lines -->
          <circle cx="255" cy="168" r="3" fill="#0f172a"/><text x="261" y="182" font-size="11" fill="#475569">O(0,0,0)</text>
          <!-- B(3, 0, 0) along +x -->
          <circle cx="182" cy="210" r="4.5" fill="#0f172a"/>
          <text x="190" y="218" font-size="11.5" font-weight="700" fill="#0f172a">B(3, 0, 0)</text>
          <!-- C(-2, 4, 0) -->
          <circle cx="385" cy="140" r="4.5" fill="#0f172a"/>
          <text x="392" y="140" font-size="11.5" font-weight="700" fill="#0f172a">C(-2, 4, 0)</text>
          <!-- D(-2, -3, 0) -->
          <circle cx="176" cy="138" r="4.5" fill="#0f172a"/>
          <text x="88" y="138" font-size="11.5" font-weight="700" fill="#0f172a">D(-2, -3, 0)</text>
          <!-- Point E(0, 2, 0) -->
          <circle cx="330" cy="168" r="4" fill="#dc2626"/>
          <text x="326" y="184" font-size="11" font-weight="700" fill="#dc2626">E(0, 2, 0)</text>
          <!-- Cables AB, AC, AD -->
          <line x1="255" y1="84" x2="182" y2="210" stroke="#334155" stroke-width="2.2"/>
          <line x1="255" y1="84" x2="385" y2="140" stroke="#334155" stroke-width="2.2"/>
          <line x1="255" y1="84" x2="176" y2="138" stroke="#334155" stroke-width="2.2"/>
          <!-- Balloon at A(0,0,6) -->
          <ellipse cx="255" cy="54" rx="22" ry="26" fill="#dbeafe" stroke="#2563eb" stroke-width="2"/>
          <circle cx="255" cy="84" r="4.5" fill="#0f172a"/>
          <text x="200" y="76" font-size="11.5" font-weight="700" fill="#0f172a">A(0, 0, 6)</text>
          <!-- Upward Buoyancy -->
          <line x1="255" y1="28" x2="255" y2="6" stroke="#2563eb" stroke-width="2.8" marker-end="url(#m2020-q1-arrB)"/>
          <text x="282" y="22" font-size="12" font-weight="700" fill="#2563eb">F_B = 900 N</text>
          <text x="370" y="232" font-size="10.5" fill="#475569">All coordinates in metres (m)</text>
        </svg>`,
        diagramCaption: {
          en: "Problem 1 Diagram: Balloon node A(0, 0, 6) m tethered by cables AB, AC, and AD to ground anchors B, C, and D.",
          zh: "第 1 題附圖：位於 A(0, 0, 6) m 的氣球節點由三條纜索 AB、AC、AD 繫留於地面錨點 B、C、D。"
        },
        sketchPrompt: {
          en: "Sketch Pad (Mandatory FBD — -5 marks if omitted): Draw a clearly labeled 3D Free Body Diagram of node A showing F_B and cable tension vectors T_AB, T_AC, T_AD.",
          zh: "繪圖板（強制繪製 FBD，缺圖扣 5 分）：請繪畫節點 A 的完整三維自由體圖，標明浮力 F_B 及三股纜索拉力向量 T_AB、T_AC、T_AD。"
        },
        parts: [
          {
            label: "(a)",
            text: {
              en: "Draw a complete, clearly labeled 3D Free Body Diagram (FBD) of the balloon junction at $A$ showing the upward buoyancy force $F_B$ and the three cable tension vectors.",
              zh: "繪製氣球節點 $A$ 完整且標示清楚的三維自由體圖（FBD），示出向上的浮力 $F_B$ 及三條纜索的張力向量。"
            },
            marks: 4
          },
          {
            label: "(b)",
            text: {
              en: "Express the unit vectors $\\mathbf{u}_{AB}$, $\\mathbf{u}_{AC}$, and $\\mathbf{u}_{AD}$ in Cartesian form, and determine the coordinate direction angles $(\\alpha, \\beta, \\gamma)$ of cable $AC$ (measured from $A$ toward $C$).",
              zh: "以笛卡兒向量形式寫出單位向量 $\\mathbf{u}_{AB}$、$\\mathbf{u}_{AC}$ 與 $\\mathbf{u}_{AD}$，並求纜索 $AC$（由 $A$ 指向 $C$）的三個坐標方向角 $(\\alpha, \\beta, \\gamma)$。"
            },
            marks: 6
          },
          {
            label: "(c)",
            text: {
              en: "Using the 3D particle equilibrium equations ($\\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum F_z = 0$), solve for the cable tensions $T_{AB}$, $T_{AC}$, and $T_{AD}$ (to 2 decimal places).",
              zh: "應用三維質點平衡方程（$\\sum F_x = 0,\\; \\sum F_y = 0,\\; \\sum F_z = 0$），求解纜索張力 $T_{AB}$、$T_{AC}$ 及 $T_{AD}$（取小數點後兩位）。"
            },
            marks: 6
          },
          {
            label: "(d)",
            text: {
              en: "Determine the moment vector $\\mathbf{M}_E = \\mathbf{r}_{EA} \\times \\mathbf{T}_{AB}$ produced about ground point $E(0,\\, 2,\\, 0)\\text{ m}$ by the tension $\\mathbf{T}_{AB}$ acting at $A$ toward $B$, and calculate its magnitude $|\\mathbf{M}_E|$.",
              zh: "求由 $A$ 指向 $B$ 的纜索拉力 $\\mathbf{T}_{AB}$ 對地面參考點 $E(0,\\, 2,\\, 0)\\text{ m}$ 產生的力矩向量 $\\mathbf{M}_E = \\mathbf{r}_{EA} \\times \\mathbf{T}_{AB}$ 及其大小 $|\\mathbf{M}_E|$。"
            },
            marks: 4
          }
        ],
        solution: {
          steps: [
            {
              en: "**(a) Mandatory FBD [+4 marks]:** Isolate node $A(0,0,6)$ with $+x, +y, +z$ axes, upward $F_B = 900\\text{ N}$ along $+z$, and tensions $T_{AB}, T_{AC}, T_{AD}$ pulling away from $A$ toward $B, C, D$ (see Figure below). (Deduction reminder: -5 marks if FBD is omitted or unlabeled.)",
              zh: "**(a) 強制性 FBD [+4 分]：**隔離節點 $A(0,0,6)$，標明 $+x, +y, +z$ 軸、沿 $+z$ 向上的浮力 $F_B = 900\\text{ N}$，以及分別指向 $B, C, D$ 的三個拉力向量 $T_{AB}, T_{AC}, T_{AD}$（見下方解答圖）。（扣分提示：漏畫或未標示 FBD 者扣 5 分。）"
            },
            {
              en: "**(b) Unit vectors & $AC$ direction angles [+6 marks]:** $\\mathbf{r}_{AB} = 3\\mathbf{i} - 6\\mathbf{k}$, $L_{AB} = \\sqrt{3^2 + (-6)^2} = \\sqrt{45} = 6.7082\\text{ m} \\implies \\mathbf{u}_{AB} = \\frac{3}{\\sqrt{45}}\\mathbf{i} - \\frac{6}{\\sqrt{45}}\\mathbf{k} = 0.4472\\mathbf{i} - 0.8944\\mathbf{k}$ [+1.5]. $\\mathbf{r}_{AC} = -2\\mathbf{i} + 4\\mathbf{j} - 6\\mathbf{k}$, $L_{AC} = \\sqrt{(-2)^2 + 4^2 + (-6)^2} = \\sqrt{56} = 7.4833\\text{ m} \\implies \\mathbf{u}_{AC} = \\frac{-2}{\\sqrt{56}}\\mathbf{i} + \\frac{4}{\\sqrt{56}}\\mathbf{j} - \\frac{6}{\\sqrt{56}}\\mathbf{k} = -0.2673\\mathbf{i} + 0.5345\\mathbf{j} - 0.8018\\mathbf{k}$ [+1.5]. $\\mathbf{r}_{AD} = -2\\mathbf{i} - 3\\mathbf{j} - 6\\mathbf{k}$, $L_{AD} = \\sqrt{(-2)^2 + (-3)^2 + (-6)^2} = \\sqrt{49} = 7.0000\\text{ m} \\implies \\mathbf{u}_{AD} = -\\frac{2}{7}\\mathbf{i} - \\frac{3}{7}\\mathbf{j} - \\frac{6}{7}\\mathbf{k}$ [+1]. Coordinate direction angles of $AC$: $\\alpha = \\cos^{-1}\\!\\left(\\frac{-2}{\\sqrt{56}}\\right) = 105.50^\\circ$, $\\beta = \\cos^{-1}\\!\\left(\\frac{4}{\\sqrt{56}}\\right) = 57.69^\\circ$, $\\gamma = \\cos^{-1}\\!\\left(\\frac{-6}{\\sqrt{56}}\\right) = 143.30^\\circ$ [+2].",
              zh: "**(b) 單位向量與 $AC$ 方向角 [+6 分]：**$\\mathbf{r}_{AB} = 3\\mathbf{i} - 6\\mathbf{k}$，$L_{AB} = \\sqrt{45} = 6.7082\\text{ m} \\implies \\mathbf{u}_{AB} = 0.4472\\mathbf{i} - 0.8944\\mathbf{k}$ [+1.5]。$\\mathbf{r}_{AC} = -2\\mathbf{i} + 4\\mathbf{j} - 6\\mathbf{k}$，$L_{AC} = \\sqrt{56} = 7.4833\\text{ m} \\implies \\mathbf{u}_{AC} = -0.2673\\mathbf{i} + 0.5345\\mathbf{j} - 0.8018\\mathbf{k}$ [+1.5]。$\\mathbf{r}_{AD} = -2\\mathbf{i} - 3\\mathbf{j} - 6\\mathbf{k}$，$L_{AD} = 7.0000\\text{ m} \\implies \\mathbf{u}_{AD} = -\\frac{2}{7}\\mathbf{i} - \\frac{3}{7}\\mathbf{j} - \\frac{6}{7}\\mathbf{k}$ [+1]。纜索 $AC$ 方向角：$\\alpha = 105.50^\\circ$，$\\beta = 57.69^\\circ$，$\\gamma = 143.30^\\circ$ [+2]。"
            },
            {
              en: "**(c) Equilibrium Equations [+6 marks]:** $\\sum F_y = 0$: $\\frac{4}{\\sqrt{56}}T_{AC} - \\frac{3}{7}T_{AD} = 0 \\implies T_{AC} = \\frac{3\\sqrt{56}}{28} T_{AD} = 0.80178\\,T_{AD}$ [+1.5]. $\\sum F_x = 0$: $\\frac{3}{\\sqrt{45}}T_{AB} - \\frac{2}{\\sqrt{56}}T_{AC} - \\frac{2}{7}T_{AD} = 0 \\implies \\frac{3}{\\sqrt{45}}T_{AB} = \\left(\\frac{6}{28} + \\frac{2}{7}\\right)T_{AD} = \\frac{1}{2}T_{AD} \\implies T_{AB} = \\frac{\\sqrt{45}}{6}T_{AD} = 1.11803\\,T_{AD}$ [+1.5]. $\\sum F_z = 0$: $900 - 6\\!\\left(\\frac{T_{AB}}{\\sqrt{45}} + \\frac{T_{AC}}{\\sqrt{56}} + \\frac{T_{AD}}{7}\\right) = 0 \\implies 900 = 6\\!\\left(\\frac{1}{6} + \\frac{3}{28} + \\frac{1}{7}\\right)T_{AD} = 6\\!\\left(\\frac{5}{12}\\right)T_{AD} = 2.5\\,T_{AD}$ [+1.5]. Solving: $T_{AD} = \\frac{900}{2.5} = 360.00\\text{ N}$, $T_{AC} = 288.64\\text{ N}$, $T_{AB} = 402.49\\text{ N}$ [+1.5].",
              zh: "**(c) 求解三維平衡方程 [+6 分]：**由 $\\sum F_y = 0$：$\\frac{4}{\\sqrt{56}}T_{AC} = \\frac{3}{7}T_{AD} \\implies T_{AC} = \\frac{3\\sqrt{56}}{28}T_{AD} = 0.80178\\,T_{AD}$ [+1.5]。由 $\\sum F_x = 0$：$\\frac{3}{\\sqrt{45}}T_{AB} = \\frac{2}{\\sqrt{56}}T_{AC} + \\frac{2}{7}T_{AD} = \\frac{1}{2}T_{AD} \\implies T_{AB} = \\frac{\\sqrt{45}}{6}T_{AD}$ [+1.5]。代入 $\\sum F_z = 0$：$900 = 6\\!\\left(\\frac{1}{6} + \\frac{3}{28} + \\frac{1}{7}\\right)T_{AD} = 2.5\\,T_{AD}$ [+1.5]。解得：$T_{AD} = 360.00\\text{ N}$，$T_{AC} = 288.64\\text{ N}$，$T_{AB} = 402.49\\text{ N}$ [+1.5]。"
            },
            {
              en: "**(d) 3D Moment $\\mathbf{M}_E$ about $E(0, 2, 0)$ [+4 marks]:** $\\mathbf{T}_{AB} = 402.4922\\,\\mathbf{u}_{AB} = \\{180.00\\mathbf{i} - 360.00\\mathbf{k}\\}\\text{ N}$ [+1]. Position vector $\\mathbf{r}_{EA} = A - E = \\{0\\mathbf{i} - 2\\mathbf{j} + 6\\mathbf{k}\\}\\text{ m}$ [+1]. $\\mathbf{M}_E = \\begin{vmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 0 & -2 & 6 \\\\ 180 & 0 & -360 \\end{vmatrix} = \\{720.00\\mathbf{i} + 1080.00\\mathbf{j} + 360.00\\mathbf{k}\\}\\text{ N}\\cdot\\text{m}$ [+1]. $|\\mathbf{M}_E| = \\sqrt{720^2 + 1080^2 + 360^2} = 1347.00\\text{ N}\\cdot\\text{m}$ [+1]. (All final answers must be 2 d.p., else -5 marks.)",
              zh: "**(d) 對 $E(0, 2, 0)$ 的三維力矩 $\\mathbf{M}_E$ [+4 分]：**$\\mathbf{T}_{AB} = 402.4922\\,\\mathbf{u}_{AB} = \\{180.00\\mathbf{i} - 360.00\\mathbf{k}\\}\\text{ N}$ [+1]。位置向量 $\\mathbf{r}_{EA} = A - E = \\{0\\mathbf{i} - 2\\mathbf{j} + 6\\mathbf{k}\\}\\text{ m}$ [+1]。展開外積得 $\\mathbf{M}_E = \\{720.00\\mathbf{i} + 1080.00\\mathbf{j} + 360.00\\mathbf{k}\\}\\text{ N}\\cdot\\text{m}$ [+1]。力矩大小 $|\\mathbf{M}_E| = \\sqrt{720^2 + 1080^2 + 360^2} = 1347.00\\text{ N}\\cdot\\text{m}$ [+1]。（最終答案未取兩位小數扣 5 分。）"
            }
          ],
          diagramSvg: `<svg viewBox="0 0 500 215" role="img" aria-label="Solution FBD for balloon node A showing FB and three cable tensions" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">
            <defs>
              <marker id="m2020-s1-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="m2020-s1-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
              <marker id="m2020-s1-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
            </defs>
            <rect x="0" y="0" width="500" height="215" rx="8" fill="#ffffff"/>
            <text x="16" y="22" font-size="12" font-weight="700" fill="#0f172a">Solution FBD: Node A(0, 0, 6) Isolated</text>
            <!-- Node A -->
            <circle cx="170" cy="86" r="5" fill="#0f172a"/>
            <text x="179" y="83" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
            <!-- Buoyancy -->
            <line x1="170" y1="86" x2="170" y2="24" stroke="#2563eb" stroke-width="2.8" marker-end="url(#m2020-s1-arrB)"/>
            <text x="178" y="38" font-size="11.5" font-weight="700" fill="#2563eb">F_B = 900.00 N (+k)</text>
            <!-- Three cable tension arrows -->
            <line x1="170" y1="86" x2="122" y2="176" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-s1-arrR)"/>
            <text x="64" y="192" font-size="11" font-weight="700" fill="#dc2626">T_AB = 402.49 N</text>
            <line x1="170" y1="86" x2="255" y2="148" stroke="#059669" stroke-width="2.5" marker-end="url(#m2020-s1-arrG)"/>
            <text x="234" y="166" font-size="11" font-weight="700" fill="#059669">T_AC = 288.64 N</text>
            <line x1="170" y1="86" x2="90" y2="128" stroke="#d97706" stroke-width="2.5" marker-end="url(#m2020-s1-arrR)"/>
            <text x="14" y="138" font-size="11" font-weight="700" fill="#d97706">T_AD = 360.00 N</text>
            <!-- Summary box -->
            <rect x="308" y="28" width="176" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="320" y="50" font-size="11.5" font-weight="700" fill="#0f172a">Equilibrium Check</text>
            <text x="320" y="72" font-size="11" fill="#1e293b">&#931;Fx = 180.00 - 77.14 - 102.86 = 0</text>
            <text x="320" y="92" font-size="11" fill="#1e293b">&#931;Fy = 154.29 - 154.29 = 0</text>
            <text x="320" y="112" font-size="11" fill="#1e293b">&#931;Fz = 900 - 360 - 231.43 - 308.57 = 0</text>
            <line x1="320" y1="126" x2="470" y2="126" stroke="#cbd5e1"/>
            <text x="320" y="146" font-size="11" font-weight="700" fill="#2563eb">M_E = r_EA &#215; T_AB</text>
            <text x="320" y="166" font-size="11" fill="#1e293b">(720i + 1080j + 360k) N&#183;m</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 1: Labeled 3D Free Body Diagram of node A with exact equilibrium balance.",
            zh: "解答圖 1：節點 A 標示完整之三維自由體圖與三分量平衡驗算。"
          },
          finalAnswer: {
            en: "(b) $\\alpha=105.50^\\circ, \\beta=57.69^\\circ, \\gamma=143.30^\\circ$; (c) $T_{AB}=402.49\\text{ N}, T_{AC}=288.64\\text{ N}, T_{AD}=360.00\\text{ N}$; (d) $\\mathbf{M}_E = \\{720.00\\mathbf{i} + 1080.00\\mathbf{j} + 360.00\\mathbf{k}\\}\\text{ N}\\cdot\\text{m}$, $|\\mathbf{M}_E| = 1347.00\\text{ N}\\cdot\\text{m}$.",
            zh: "(b) 方向角 $\\alpha=105.50^\\circ, \\beta=57.69^\\circ, \\gamma=143.30^\\circ$；(c) 纜索張力 $T_{AB}=402.49\\text{ N}, T_{AC}=288.64\\text{ N}, T_{AD}=360.00\\text{ N}$；(d) 力矩 $\\mathbf{M}_E = \\{720.00\\mathbf{i} + 1080.00\\mathbf{j} + 360.00\\mathbf{k}\\}\\text{ N}\\cdot\\text{m}$，$|\\mathbf{M}_E| = 1347.00\\text{ N}\\cdot\\text{m}$。"
          }
        }
      },

      // ------------------------------------------------------------------
      // Q2: Gambrel Roof Truss (Assignment 5 Style — Method of Joints + Sections)
      // ------------------------------------------------------------------
      {
        id: "m2020-pp-q2",
        number: 2,
        title: {
          en: "Gambrel Roof Truss Analysis (Method of Joints & Method of Sections)",
          zh: "摺線型屋頂桁架分析（節點法與截面法）"
        },
        marks: 20,
        topic: {
          en: "Trusses, Zero-Force Members & Sections (Ch. 4)",
          zh: "桁架結構、零力桿及截面法（第 4 章）"
        },
        type: "graph",
        stem: {
          en: "The symmetric Gambrel roof truss shown below spans $12.0\\text{ m}$ across four $3.0\\text{ m}$ bottom chord bays ($AC = CE = EG = GH = 3.0\\text{ m}$) and is supported by a pin at $A$ and a roller at $H$. The vertical heights of joints $B$, $D$, and $F$ above the bottom chord are $3.0\\text{ m}$, $4.0\\text{ m}$, and $3.0\\text{ m}$, respectively. The truss carries vertical downward roof loads of $10.0\\text{ kN}$ at $B$, $15.0\\text{ kN}$ at $D$, and $10.0\\text{ kN}$ at $F$, together with a horizontal wind load of $8.0\\text{ kN}$ acting to the right at joint $B$.",
          zh: "如圖所示的對稱摺線型屋頂桁架跨度為 $12.0\\text{ m}$，下弦均分為四段各長 $3.0\\text{ m}$（$AC = CE = EG = GH = 3.0\\text{ m}$），左端 $A$ 為固定鉸支座，右端 $H$ 為水平滾軸支座。上弦節點 $B, D, F$ 距下弦的垂直高度分別為 $3.0\\text{ m}$、$4.0\\text{ m}$ 及 $3.0\\text{ m}$。桁架在 $B, D, F$ 分別受向下的屋面載荷 $10.0\\text{ kN}$、$15.0\\text{ kN}$ 及 $10.0\\text{ kN}$，同時在 $B$ 點受一向右的水平風力 $8.0\\text{ kN}$。"
        },
        diagramSvg: `<svg viewBox="0 0 540 240" role="img" aria-label="Gambrel roof truss with four 3m bays, heights 3m and 4m, pin at A, roller at H, vertical loads and 8kN horizontal wind load" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">
          <defs>
            <marker id="m2020-q2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
            <pattern id="m2020-q2-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1.4"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="540" height="240" rx="8" fill="#ffffff"/>
          <!-- Scale: A=(70,180), C=(170,180), E=(270,180), G=(370,180), H=(470,180) [100px = 3m -> 33.33px/m] -->
          <!-- B=(170, 80), D=(270, 47), F=(370, 80) -->
          <!-- Members -->
          <line x1="70" y1="180" x2="470" y2="180" stroke="#1e293b" stroke-width="2.5"/>
          <polyline points="70,180 170,80 270,47 370,80 470,180" fill="none" stroke="#1e293b" stroke-width="2.5"/>
          <line x1="170" y1="80" x2="170" y2="180" stroke="#1e293b" stroke-width="2.2"/>
          <line x1="270" y1="47" x2="270" y2="180" stroke="#1e293b" stroke-width="2.2"/>
          <line x1="370" y1="80" x2="370" y2="180" stroke="#1e293b" stroke-width="2.2"/>
          <line x1="170" y1="80" x2="270" y2="180" stroke="#1e293b" stroke-width="2.2"/>
          <line x1="370" y1="80" x2="270" y2="180" stroke="#1e293b" stroke-width="2.2"/>
          <!-- Pin at A & Roller at H -->
          <polygon points="70,180 60,196 80,196" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="54" y="196" width="32" height="7" fill="url(#m2020-q2-hatch)"/>
          <circle cx="470" cy="189" r="6.5" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.5"/>
          <rect x="454" y="196" width="32" height="7" fill="url(#m2020-q2-hatch)"/>
          <!-- Joints -->
          <circle cx="70" cy="180" r="3.5" fill="#0f172a"/><text x="52" y="177" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
          <circle cx="170" cy="180" r="3.5" fill="#0f172a"/><text x="164" y="197" font-size="11.5" font-weight="700" fill="#0f172a">C</text>
          <circle cx="270" cy="180" r="3.5" fill="#0f172a"/><text x="266" y="197" font-size="11.5" font-weight="700" fill="#0f172a">E</text>
          <circle cx="370" cy="180" r="3.5" fill="#0f172a"/><text x="366" y="197" font-size="11.5" font-weight="700" fill="#0f172a">G</text>
          <circle cx="470" cy="180" r="3.5" fill="#0f172a"/><text x="478" y="177" font-size="11.5" font-weight="700" fill="#0f172a">H</text>
          <circle cx="170" cy="80" r="3.5" fill="#0f172a"/><text x="155" y="75" font-size="11.5" font-weight="700" fill="#0f172a">B</text>
          <circle cx="270" cy="47" r="3.5" fill="#0f172a"/><text x="278" y="47" font-size="11.5" font-weight="700" fill="#0f172a">D</text>
          <circle cx="370" cy="80" r="3.5" fill="#0f172a"/><text x="378" y="75" font-size="11.5" font-weight="700" fill="#0f172a">F</text>
          <!-- External Loads -->
          <line x1="170" y1="36" x2="170" y2="74" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-q2-arrR)"/>
          <text x="148" y="29" font-size="11" font-weight="700" fill="#dc2626">10.0 kN</text>
          <line x1="270" y1="8" x2="270" y2="41" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-q2-arrR)"/>
          <text x="278" y="20" font-size="11" font-weight="700" fill="#dc2626">15.0 kN</text>
          <line x1="370" y1="36" x2="370" y2="74" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-q2-arrR)"/>
          <text x="348" y="29" font-size="11" font-weight="700" fill="#dc2626">10.0 kN</text>
          <line x1="112" y1="80" x2="162" y2="80" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-q2-arrR)"/>
          <text x="72" y="75" font-size="11" font-weight="700" fill="#dc2626">8.0 kN</text>
          <!-- Dimensions -->
          <text x="108" y="220" font-size="10.5" fill="#334155">3.0 m</text>
          <text x="208" y="220" font-size="10.5" fill="#334155">3.0 m</text>
          <text x="308" y="220" font-size="10.5" fill="#334155">3.0 m</text>
          <text x="408" y="220" font-size="10.5" fill="#334155">3.0 m</text>
          <text x="492" y="90" font-size="10.5" fill="#334155">yB = 3.0 m</text>
          <text x="492" y="60" font-size="10.5" fill="#334155">yD = 4.0 m</text>
        </svg>`,
        diagramCaption: {
          en: "Problem 2 Diagram: Gambrel roof truss under asymmetric vertical & wind loads.",
          zh: "第 2 題附圖：承受豎直屋面載荷及水平風力之摺線型屋頂桁架。"
        },
        sketchPrompt: {
          en: "Sketch Pad (Mandatory FBDs — -5 marks if omitted): Draw (1) Global FBD with reactions Ax, Ay, Hy; (2) Joint A & C FBDs; (3) Method-of-Sections cut FBD through BD, BE, CE.",
          zh: "繪圖板（強制繪製 FBD，缺圖扣 5 分）：請繪出 (1) 整體桁架 FBD 與支座反力 Ax, Ay, Hy；(2) 節點 A、C 之 FBD；(3) 切過桿 BD、BE、CE 之截面 FBD。"
        },
        parts: [
          {
            label: "(a)",
            text: {
              en: "Draw the complete global Free Body Diagram of the truss and determine the support reactions at pin $A$ ($A_x, A_y$) and roller $H$ ($H_y$).",
              zh: "繪製整座桁架的完整自由體圖，並計算固定鉸支座 $A$ 的反力分量（$A_x, A_y$）及滾軸支座 $H$ 的反力（$H_y$）。"
            },
            marks: 5
          },
          {
            label: "(b)",
            text: {
              en: "Using the **Method of Joints** at joints $A$ and $C$ (with clearly labeled joint FBDs), find the forces in members $AB$, $AC$, $BC$, and $CE$, clearly stating Tension (T), Compression (C), or zero-force.",
              zh: "於節點 $A$ 及節點 $C$ 運用**節點法**（須繪製節點 FBD），求出桿件 $AB$、$AC$、$BC$ 及 $CE$ 的內力，並明確註明拉力 (T)、壓力 (C) 或零力桿。"
            },
            marks: 7
          },
          {
            label: "(c)",
            text: {
              en: "Using the **Method of Sections** (cutting through members $BD$, $BE$, and $CE$ with a labeled section FBD), determine the forces in members $BD$ and $BE$, clearly stating (T) or (C) to 2 decimal places.",
              zh: "運用**截面法**切斷桿件 $BD$、$BE$ 及 $CE$（須繪製截面 FBD），計算桿件 $BD$ 及 $BE$ 的內力，並註明拉力 (T) 或壓力 (C)（取兩位小數）。"
            },
            marks: 8
          }
        ],
        solution: {
          steps: [
            {
              en: "**(a) Global FBD & Support Reactions [+5 marks]:** Draw global FBD removing pin $A$ (replace with $A_x, A_y$) and roller $H$ (replace with upward $H_y$) [+1.5]. $\\sum F_x = 0 \\implies A_x + 8.0 = 0 \\implies A_x = -8.00\\text{ kN}$ ($8.00\\text{ kN}$ acting left) [+1]. $\\sum M_A = 0$ ($+\\text{CCW}$): $H_y(12.0) - 10.0(3.0) - 15.0(6.0) - 10.0(9.0) - 8.0(3.0) = 0 \\implies 12\\,H_y = 30 + 90 + 90 + 24 = 234 \\implies H_y = 19.50\\text{ kN}$ (upward) [+1.5]. $\\sum F_y = 0 \\implies A_y + 19.50 - 10.0 - 15.0 - 10.0 = 0 \\implies A_y = 15.50\\text{ kN}$ (upward) [+1].",
              zh: "**(a) 整體 FBD 及支座反力 [+5 分]：**繪出整體 FBD，於 $A$ 標示 $A_x, A_y$、於 $H$ 標示向上 $H_y$ [+1.5]。$\\sum F_x = 0 \\implies A_x = -8.00\\text{ kN}$（$8.00\\text{ kN}$ 向左）[+1]。$\\sum M_A = 0$：$12\\,H_y = 10.0(3) + 15.0(6) + 10.0(9) + 8.0(3) = 234 \\implies H_y = 19.50\\text{ kN}$（向上）[+1.5]。$\\sum F_y = 0 \\implies A_y = 35.0 - 19.50 = 15.50\\text{ kN}$（向上）[+1]。"
            },
            {
              en: "**(b) Method of Joints ($A$ and $C$) [+7 marks]:** **Joint A FBD** ($AB$ at $45^\\circ$ since $\\Delta x=3, \\Delta y=3$) [+1.5]: $\\sum F_y = 15.50 + F_{AB}\\sin 45^\\circ = 0 \\implies F_{AB} = -21.92\\text{ kN} = 21.92\\text{ kN (C)}$ [+1.5]. Then $\\sum F_x = -8.00 + F_{AC} + F_{AB}\\cos 45^\\circ = 0 \\implies F_{AC} = 8.00 + 15.50 = +23.50\\text{ kN (T)}$ [+1.5]. **Joint C FBD** (unloaded T-joint!) [+1]: $\\sum F_y = F_{BC} = 0.00\\text{ kN}$ (Zero-Force Member!) [+1]; $\\sum F_x = F_{CE} - F_{AC} = 0 \\implies F_{CE} = +23.50\\text{ kN (T)}$ [+0.5].",
              zh: "**(b) 節點法（節點 $A$ 與 $C$）[+7 分]：****節點 A 之 FBD**（$AB$ 與水平成 $45^\\circ$）[+1.5]：由 $\\sum F_y = 15.50 + F_{AB}\\sin 45^\\circ = 0 \\implies F_{AB} = 21.92\\text{ kN (C)}$ [+1.5]；再由 $\\sum F_x = -8.00 + F_{AC} - 15.50 = 0 \\implies F_{AC} = 23.50\\text{ kN (T)}$ [+1.5]。**節點 C 之 FBD**（無外載荷 T 型節點）[+1]：由 $\\sum F_y = 0$ 得 $F_{BC} = 0.00\\text{ kN}$（零力桿）[+1]；由 $\\sum F_x = 0$ 得 $F_{CE} = 23.50\\text{ kN (T)}$ [+0.5]。"
            },
            {
              en: "**(c) Method of Sections (cut $BD, BE, CE$; Left FBD $A-B-C$) [+8 marks]:** Draw left section FBD showing $A_x=-8.00\\text{ kN}, A_y=15.50\\text{ kN}$, $8.0\\text{ kN}$ right & $10.0\\text{ kN}$ down at $B$, and cut tension vectors $F_{BD}, F_{BE}, F_{CE}$ [+2]. Slope of $BD$ from $B(3,3)$ to $D(6,4)$: $(\\Delta x, \\Delta y) = (3, 1)$, $L_{BD} = \\sqrt{10} = 3.1623\\text{ m}$ ($\\cos\\theta_{BD} = 3/\\sqrt{10},\\; \\sin\\theta_{BD} = 1/\\sqrt{10}$). Slope of $BE$ from $B(3,3)$ to $E(6,0)$ is $45^\\circ$ down-right. Take $\\sum M_E = 0$ at $E(6,0)$ (eliminates $F_{BE}$ and $F_{CE}$! Slide $F_{BD}$ to $B(3,3)$ or $D(6,4)$): Using $D(6,4)$, $F_{BDx}$ passes vertically above $E$ with arm $4.0\\text{ m}$ (CW, $-$) while $F_{BDy}$ passes right through $E$! Thus: $$-A_y(6.0) + 10.0(3.0) - 8.0(3.0) - F_{BDx}(4.0) = 0 \\implies -93 + 30 - 24 = 4.0\\left(\\frac{3}{\\sqrt{10}}F_{BD}\\right)$$ $$F_{BD} = \\frac{-87\\sqrt{10}}{12} = -22.93\\text{ kN} = 22.93\\text{ kN (C)}$$ [+3.5]. Apply $\\sum F_x = 0$ on section: $(-8.00 + 8.00) + F_{CE} + F_{BD}\\frac{3}{\\sqrt{10}} + F_{BE}\\cos 45^\\circ = 0 \\implies 23.50 - 21.75 + \\frac{F_{BE}}{\\sqrt{2}} = 0 \\implies F_{BE} = -1.75\\sqrt{2} = -2.47\\text{ kN} = 2.47\\text{ kN (C)}$ [+2.5]. (Check $\\sum F_y = 15.50 - 10.0 + (-22.9265)\\frac{1}{\\sqrt{10}} - (-2.4749)\\frac{1}{\\sqrt{2}} = 0.00\\text{ kN}$!)",
              zh: "**(c) 截面法（切斷 $BD, BE, CE$ 取左段 $A-B-C$）[+8 分]：**繪出左段截面 FBD，標明支座反力、$B$ 點載荷及假設受拉之切斷桿力 $F_{BD}, F_{BE}, F_{CE}$ [+2]。$BD$ 斜率為 $(3, 1)$，$L_{BD} = \\sqrt{10}$；$BE$ 向下傾角 $45^\\circ$。對 $E(6,0)$ 點取矩消去 $F_{BE}$ 與 $F_{CE}$（將 $F_{BD}$ 沿作用線滑移至 $D(6,4)$，使 $F_{BDy}$ 通過 $E$）：$$-15.50(6.0) + 10.0(3.0) - 8.0(3.0) - \\left(\\frac{3}{\\sqrt{10}}F_{BD}\\right)(4.0) = 0 \\implies F_{BD} = -22.93\\text{ kN} = 22.93\\text{ kN (C)}$$ [+3.5]。由 $\\sum F_x = 0$：$(-8.00+8.00) + 23.50 - 21.75 + \\frac{F_{BE}}{\\sqrt{2}} = 0 \\implies F_{BE} = -2.47\\text{ kN} = 2.47\\text{ kN (C)}$ [+2.5]。（驗算 $\\sum F_y = 15.50 - 10.0 - 7.25 + 1.75 = 0.00\\text{ kN}$，完全正確！）"
            }
          ],
          diagramSvg: `<svg viewBox="0 0 500 215" role="img" aria-label="Solution FBDs for Truss Section and Joints A and C" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">
            <defs>
              <marker id="m2020-s2-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="m2020-s2-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
              <marker id="m2020-s2-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
            </defs>
            <rect x="0" y="0" width="500" height="215" rx="8" fill="#ffffff"/>
            <text x="16" y="20" font-size="11.5" font-weight="700" fill="#0f172a">Section FBD (Cut BD, BE, CE)</text>
            <!-- Left truss piece -->
            <polygon points="60,165 160,165 160,68" fill="#f8fafc" stroke="#1e293b" stroke-width="2.2"/>
            <circle cx="60" cy="165" r="3.5" fill="#0f172a"/><text x="46" y="160" font-size="11" font-weight="700">A</text>
            <circle cx="160" cy="68" r="3.5" fill="#0f172a"/><text x="148" y="60" font-size="11" font-weight="700">B</text>
            <circle cx="160" cy="165" r="3.5" fill="#0f172a"/><text x="155" y="182" font-size="11" font-weight="700">C</text>
            <!-- Reactions & Loads -->
            <line x1="60" y1="202" x2="60" y2="171" stroke="#059669" stroke-width="2.2" marker-end="url(#m2020-s2-arrG)"/>
            <text x="20" y="198" font-size="10.5" font-weight="700" fill="#059669">Ay=15.50</text>
            <line x1="54" y1="165" x2="20" y2="165" stroke="#059669" stroke-width="2.2" marker-end="url(#m2020-s2-arrG)"/>
            <text x="10" y="156" font-size="10.5" font-weight="700" fill="#059669">8.00 kN</text>
            <line x1="160" y1="28" x2="160" y2="62" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2020-s2-arrR)"/>
            <text x="166" y="42" font-size="10.5" font-weight="700" fill="#dc2626">10.0</text>
            <line x1="115" y1="68" x2="152" y2="68" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2020-s2-arrR)"/>
            <text x="106" y="62" font-size="10.5" font-weight="700" fill="#dc2626">8.0</text>
            <!-- Cut member arrows -->
            <line x1="215" y1="28" x2="215" y2="190" stroke="#dc2626" stroke-dasharray="5 4" stroke-width="1.6"/>
            <line x1="160" y1="68" x2="262" y2="34" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s2-arrB)"/>
            <text x="234" y="34" font-size="10.5" font-weight="700" fill="#2563eb">F_BD</text>
            <line x1="160" y1="68" x2="255" y2="162" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s2-arrB)"/>
            <text x="242" y="142" font-size="10.5" font-weight="700" fill="#2563eb">F_BE</text>
            <line x1="160" y1="165" x2="265" y2="165" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s2-arrB)"/>
            <text x="234" y="182" font-size="10.5" font-weight="700" fill="#2563eb">F_CE</text>
            <!-- Joint A & C summary box -->
            <rect x="302" y="22" width="184" height="175" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="314" y="44" font-size="11.5" font-weight="700" fill="#0f172a">Member Summary (2 d.p.)</text>
            <text x="314" y="68" font-size="11" fill="#1e293b">F_AB = 21.92 kN (C)</text>
            <text x="314" y="88" font-size="11" fill="#1e293b">F_AC = 23.50 kN (T)</text>
            <text x="314" y="108" font-size="11" fill="#059669" font-weight="600">F_BC = 0.00 kN (Zero-Force)</text>
            <text x="314" y="128" font-size="11" fill="#1e293b">F_CE = 23.50 kN (T)</text>
            <text x="314" y="148" font-size="11" fill="#2563eb" font-weight="600">F_BD = 22.93 kN (C)</text>
            <text x="314" y="168" font-size="11" fill="#2563eb" font-weight="600">F_BE = 2.47 kN (C)</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 2: Left-side Section FBD cutting BD, BE, and CE with member summary.",
            zh: "解答圖 2：切過 BD、BE、CE 之左段截面 FBD 及各桿件內力結果總結。"
          },
          finalAnswer: {
            en: "(a) $A_x = 8.00\\text{ kN}$ (left), $A_y = 15.50\\text{ kN}$ (up), $H_y = 19.50\\text{ kN}$ (up); (b) $F_{AB} = 21.92\\text{ kN (C)}$, $F_{AC} = 23.50\\text{ kN (T)}$, $F_{BC} = 0.00\\text{ kN}$, $F_{CE} = 23.50\\text{ kN (T)}$; (c) $F_{BD} = 22.93\\text{ kN (C)}$, $F_{BE} = 2.47\\text{ kN (C)}$.",
            zh: "(a) $A_x = 8.00\\text{ kN}$（向左），$A_y = 15.50\\text{ kN}$（向上），$H_y = 19.50\\text{ kN}$（向上）；(b) $F_{AB} = 21.92\\text{ kN (C)}$，$F_{AC} = 23.50\\text{ kN (T)}$，$F_{BC} = 0.00\\text{ kN}$，$F_{CE} = 23.50\\text{ kN (T)}$；(c) $F_{BD} = 22.93\\text{ kN (C)}$，$F_{BE} = 2.47\\text{ kN (C)}$。"
          }
        }
      },

      // ------------------------------------------------------------------
      // Q3: Frame with Pulley & Internal Forces N, V, M at J (Assignment 6 Q1 Style)
      // ------------------------------------------------------------------
      {
        id: "m2020-pp-q3",
        number: 3,
        title: {
          en: "Frame with Frictionless Pulley & Internal Forces at Cut J",
          zh: "帶無摩擦滑輪剛架反力與指定截面 J 內力計算"
        },
        marks: 20,
        topic: {
          en: "Frame Disassembly, Pulleys & Internal N, V, M (Ch. 3–4)",
          zh: "剛架拆解、滑輪組及截面內力 N, V, M（第 3–4 章）"
        },
        type: "graph",
        stem: {
          en: "A rigid horizontal beam $ABC$ ($AB = 2.0\\text{ m}$, $BK = 2.0\\text{ m}$, $KC = 2.0\\text{ m}$; total length $6.0\\text{ m}$) is pin-supported to a vertical wall at $A(0,\\,0)$ and braced at $B(2.0,\\,0)\\text{ m}$ by a uniform two-force strut $BD$ pinned to the wall at $D(0,\\,-2.0)\\text{ m}$. A vertical downward load $P = 2000\\text{ N}$ acts at $K(4.0,\\,0)\\text{ m}$. At end $C(6.0,\\,0)\\text{ m}$, a frictionless pulley of radius $r = 0.25\\text{ m}$ is pinned to the beam. A light continuous cable runs horizontally from a wall anchor $E(0,\\,0.25)\\text{ m}$ tangent to the top of pulley $C$, wraps $90^\\circ$ around the pulley, and hangs vertically downward supporting a $400\\text{ kg}$ crate. Neglect the weights of the beam, strut, and pulley.",
          zh: "一根剛性水平樑 $ABC$（$AB = 2.0\\text{ m}$、$BK = 2.0\\text{ m}$、$KC = 2.0\\text{ m}$，總長 $6.0\\text{ m}$）在 $A(0,\\,0)$ 鉸接於豎直牆面，並在 $B(2.0,\\,0)\\text{ m}$ 處由二力斜撐桿 $BD$ 支撐（$D$ 鉸接於牆面 $(0,\\,-2.0)\\text{ m}$）。在 $K(4.0,\\,0)\\text{ m}$ 處受向下的集中力 $P = 2000\\text{ N}$。樑右端 $C(6.0,\\,0)\\text{ m}$ 處鉸接一個半徑 $r = 0.25\\text{ m}$ 的無摩擦滑輪；一條輕質連續纜索由牆錨 $E(0,\\,0.25)\\text{ m}$ 水平出發相切於滑輪頂部，繞過 $90^\\circ$ 後豎直下垂懸吊一個質量為 $400\\text{ kg}$ 的貨箱。忽略樑、斜撐桿及滑輪自身重量。"
        },
        diagramSvg: `<svg viewBox="0 0 540 245" role="img" aria-label="Horizontal beam ABC pinned at A supported by 45 degree strut BD with pulley at C carrying 400kg crate and cut section J at x=3.0m" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">
          <defs>
            <marker id="m2020-q3-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
            <pattern id="m2020-q3-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#94a3b8" stroke-width="1.4"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="540" height="245" rx="8" fill="#ffffff"/>
          <!-- Wall on left x=45..65 -->
          <rect x="45" y="28" width="18" height="190" fill="url(#m2020-q3-hatch)" stroke="#64748b" stroke-width="1.2"/>
          <line x1="63" y1="28" x2="63" y2="218" stroke="#0f172a" stroke-width="2"/>
          <!-- Scale: x=0->63, x=2m->183, x=3m(J)->243, x=4m(K)->303, x=6m(C)->423 (60px/m) -->
          <!-- Beam ABC at y=98 -->
          <rect x="63" y="91" width="365" height="14" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <!-- Strut BD: B=(183, 98), D=(63, 210) -> Wait 2m=120px, let's use 55px/m so 2m=110px fits nicely:
               x=0->63, x=2->173, x=3(J)->228, x=4(K)->283, x=6(C)->393; yA=98, yD=208 -->
          <rect x="63" y="91" width="335" height="14" rx="3" fill="#e2e8f0" stroke="#0f172a" stroke-width="2"/>
          <rect x="173" y="91" width="230" height="14" fill="#e2e8f0" stroke="none"/>
          <rect x="63" y="91" width="335" height="14" rx="3" fill="none" stroke="#0f172a" stroke-width="2"/>
          <!-- Strut BD -->
          <line x1="63" y1="208" x2="173" y2="98" stroke="#334155" stroke-width="7" stroke-linecap="round"/>
          <line x1="63" y1="208" x2="173" y2="98" stroke="#cbd5e1" stroke-width="3" stroke-linecap="round"/>
          <!-- Pins A, B, D -->
          <circle cx="63" cy="98" r="4" fill="#0f172a"/><text x="48" y="96" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
          <circle cx="173" cy="98" r="4" fill="#0f172a"/><text x="167" y="84" font-size="11.5" font-weight="700" fill="#0f172a">B</text>
          <circle cx="63" cy="208" r="4" fill="#0f172a"/><text x="47" y="210" font-size="11.5" font-weight="700" fill="#0f172a">D</text>
          <!-- Cut J at x=3.0m (228) -->
          <line x1="228" y1="80" x2="228" y2="116" stroke="#2563eb" stroke-width="2" stroke-dasharray="4 3"/>
          <text x="223" y="75" font-size="11.5" font-weight="700" fill="#2563eb">J (3.0 m)</text>
          <!-- Load P at K(4.0m = 283) -->
          <circle cx="283" cy="98" r="3" fill="#0f172a"/><text x="278" y="84" font-size="11.5" font-weight="700" fill="#0f172a">K</text>
          <line x1="283" y1="105" x2="283" y2="148" stroke="#dc2626" stroke-width="2.5" marker-end="url(#m2020-q3-arrR)"/>
          <text x="242" y="164" font-size="11" font-weight="700" fill="#dc2626">P = 2000 N</text>
          <!-- Pulley at C(6.0m = 393), r = 16px representing 0.25 m -->
          <circle cx="393" cy="98" r="16" fill="#dbeafe" stroke="#0f172a" stroke-width="2"/>
          <circle cx="393" cy="98" r="3.5" fill="#0f172a"/><text x="380" y="128" font-size="11.5" font-weight="700" fill="#0f172a">C</text>
          <!-- Cable from wall E(63, 82) to top of pulley (393, 82) and hanging at (409, 98) down to crate -->
          <line x1="63" y1="82" x2="393" y2="82" stroke="#b45309" stroke-width="2"/>
          <circle cx="63" cy="82" r="3" fill="#0f172a"/><text x="48" y="80" font-size="11" font-weight="700" fill="#0f172a">E</text>
          <line x1="409" y1="98" x2="409" y2="164" stroke="#b45309" stroke-width="2"/>
          <rect x="387" y="164" width="44" height="34" rx="4" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
          <text x="392" y="185" font-size="11" font-weight="700" fill="#0f172a">400 kg</text>
          <text x="418" y="84" font-size="10.5" fill="#334155">r = 0.25 m</text>
          <!-- Dimensions -->
          <text x="110" y="232" font-size="10.5" fill="#334155">AB = 2.0 m</text>
          <text x="200" y="232" font-size="10.5" fill="#334155">BK = 2.0 m</text>
          <text x="315" y="232" font-size="10.5" fill="#334155">KC = 2.0 m</text>
          <text x="78" y="160" font-size="10.5" fill="#334155">AD = 2.0 m</text>
        </svg>`,
        diagramCaption: {
          en: "Problem 3 Diagram: Frame ABC + two-force strut BD + pulley C (r = 0.25 m) carrying a 400 kg crate.",
          zh: "第 3 題附圖：水平樑 ABC、二力斜撐桿 BD 與半徑 r = 0.25 m 之滑輪組，右端懸掛 400 kg 貨箱。"
        },
        sketchPrompt: {
          en: "Sketch Pad (Mandatory FBDs — -5 marks if omitted): Draw (1) Pulley C FBD; (2) Beam ABC FBD showing Ax, Ay, F_BD, and pulley pin forces; (3) Cut-segment FBD at J (x = 3.0 m) showing N_J, V_J, M_J.",
          zh: "繪圖板（強制繪製 FBD，缺圖扣 5 分）：請繪出 (1) 滑輪 C 自由體圖；(2) 樑 ABC 自由體圖（標明 Ax, Ay, F_BD 及滑輪銷軸力）；(3) J 點截面自由體圖（標明 N_J, V_J, M_J）。"
        },
        parts: [
          {
            label: "(a)",
            text: {
              en: "Draw complete, clearly labeled Free Body Diagrams of (i) the pulley at $C$, and (ii) beam $ABC$ (treating $BD$ as a two-force member and transferring the pulley pin reactions to $C$).",
              zh: "繪製以下各構件完整且標示清楚的自由體圖：(i) 滑輪 $C$；(ii) 樑 $ABC$（將 $BD$ 視為二力構件，並將滑輪對銷軸的反力傳遞至 $C$ 點）。"
            },
            marks: 5
          },
          {
            label: "(b)",
            text: {
              en: "Determine the compressive force $F_{BD}$ in strut $BD$ and the pin reaction components $(A_x, A_y)$ at wall pin $A$ (to 2 decimal places).",
              zh: "計算斜撐桿 $BD$ 承受的壓力 $F_{BD}$ 及牆壁鉸鏈 $A$ 處的反力分量 $(A_x, A_y)$（取兩位小數）。"
            },
            marks: 7
          },
          {
            label: "(c)",
            text: {
              en: "Cut the beam at point $J$ ($x = 3.0\\text{ m}$ from $A$), draw the FBD of the cut segment, and calculate the internal normal force $N_J$, shear force $V_J$, and bending moment $M_J$ (using standard beam sign conventions, to 2 decimal places).",
              zh: "在距離 $A$ 點 $x = 3.0\\text{ m}$ 的 $J$ 點切開水平樑，繪出所選截段的 FBD，並依標準正負號慣例計算內部軸力 $N_J$、剪力 $V_J$ 及彎矩 $M_J$（取兩位小數）。"
            },
            marks: 8
          }
        ],
        solution: {
          steps: [
            {
              en: "**(a) Disassembled FBDs [+5 marks]:** **Pulley C FBD** [+2]: Weight of crate $W = 400 \\times 9.81 = 3924.00\\text{ N}$, so cable tension $T = 3924.00\\text{ N}$ pulls left at top $(0, +0.25)$ and down at right $(+0.25, 0)$. Equilibrium of pulley: $C_x = +3924.00\\text{ N}$ (right) and $C_y = +3924.00\\text{ N}$ (up) on the pulley. **Beam ABC FBD** [+3]: Pin $A$ carries $(A_x, A_y)$; two-force strut $BD$ ($45^\\circ$ from $D(0,-2)$ to $B(2,0)$) exerts compressive force $F_{BD}$ up-right along $\\frac{1}{\\sqrt{2}}(\\mathbf{i}+\\mathbf{j})$; $P = 2000\\text{ N}$ down at $K(4,0)$; by Newton's 3rd law, pulley exerts $-C_x = 3924.00\\text{ N}$ LEFT and $-C_y = 3924.00\\text{ N}$ DOWN at pin $C(6,0)$! (Notice both rope moments about $C$ cancel: $T r - T r = 0$.)",
              zh: "**(a) 拆解自由體圖 [+5 分]：****滑輪 C 之 FBD** [+2]：貨箱重量 $W = 400 \\times 9.81 = 3924.00\\text{ N}$，繩張力 $T = 3924.00\\text{ N}$ 分別向左拉滑輪頂部及向下拉右側，故銷軸對滑輪之反力為 $C_x = 3924.00\\text{ N}$（右）、$C_y = 3924.00\\text{ N}$（上）。**樑 ABC 之 FBD** [+3]：$A$ 處有 $(A_x, A_y)$；二力桿 $BD$（傾角 $45^\\circ$）在 $B$ 處施加沿右上 $45^\\circ$ 的壓力 $F_{BD}$；$K$ 點受向下 $P = 2000\\text{ N}$；依牛頓第三定律，滑輪對樑 $C$ 點施加向左 $3924.00\\text{ N}$ 與向下 $3924.00\\text{ N}$ 的銷軸力。"
            },
            {
              en: "**(b) Solve $F_{BD}, A_x, A_y$ on Beam ABC [+7 marks]:** $\\sum M_A = 0$ ($+\\text{CCW}$): $(F_{BD}\\sin 45^\\circ)(2.0) - 2000(4.0) - 3924.00(6.0) = 0$ [+2] $\\implies \\sqrt{2}\\,F_{BD} = 8000 + 23544 = 31544 \\implies F_{BD} = 22304.98\\text{ N}$ ($22.30\\text{ kN}$ Compression) [+2]. $\\sum F_x = 0$: $A_x + F_{BD}\\cos 45^\\circ - 3924.00 = 0 \\implies A_x + 15772.00 - 3924.00 = 0 \\implies A_x = -11848.00\\text{ N}$ ($11848.00\\text{ N}$ left) [+1.5]. $\\sum F_y = 0$: $A_y + F_{BD}\\sin 45^\\circ - 2000 - 3924.00 = 0 \\implies A_y + 15772.00 - 5924.00 = 0 \\implies A_y = -9848.00\\text{ N}$ ($9848.00\\text{ N}$ downward) [+1.5].",
              zh: "**(b) 求 $F_{BD}, A_x, A_y$ [+7 分]：**對 $A$ 取矩 $\\sum M_A = 0$：$(F_{BD}\\sin 45^\\circ)(2.0) - 2000(4.0) - 3924.00(6.0) = 0$ [+2] $\\implies \\sqrt{2}\\,F_{BD} = 31544 \\implies F_{BD} = 22304.98\\text{ N}$（壓力）[+2]。$\\sum F_x = 0$：$A_x + 15772.00 - 3924.00 = 0 \\implies A_x = -11848.00\\text{ N}$（向左 $11848.00\\text{ N}$）[+1.5]。$\\sum F_y = 0$：$A_y + 15772.00 - 2000 - 3924.00 = 0 \\implies A_y = -9848.00\\text{ N}$（向下 $9848.00\\text{ N}$）[+1.5]。"
            },
            {
              en: "**(c) Cut at $J$ ($x = 3.0\\text{ m}$) — Right Segment $JC$ ($3.0\\text{ m}$ long) [+8 marks]:** Draw FBD of right segment $JC$ ($x = 3.0\\text{ to }6.0\\text{ m}$) showing standard positive internal actions on the left-facing cut: $N_J$ pointing left, $V_J$ pointing up, $M_J$ acting CW, plus $P = 2000\\text{ N}$ down at $1.0\\text{ m}$ right of $J$ and $(C_x = 3924.00\\text{ N left},\\; C_y = 3924.00\\text{ N down})$ at $3.0\\text{ m}$ right of $J$ [+2]. $\\sum F_x = 0$: $-N_J - 3924.00 = 0 \\implies N_J = -3924.00\\text{ N}$ (Compression) [+2]. $\\sum F_y = 0$: $V_J - 2000.00 - 3924.00 = 0 \\implies V_J = +5924.00\\text{ N}$ [+2]. $\\sum M_J = 0$ ($+\\text{CCW}$): $-M_J - 2000(1.0) - 3924.00(3.0) = 0 \\implies M_J = -13772.00\\text{ N}\\cdot\\text{m}$ [+2]. (Check left segment $AJ$: $N_J = -15772 + 11848 = -3924.00\\text{ N}$, $V_J = 15772 - 9848 = +5924.00\\text{ N}$, $M_J = -9848(3) + 15772(1) = -13772.00\\text{ N}\\cdot\\text{m}$. Exact!)",
              zh: "**(c) 於 $J$ 點（$x = 3.0\\text{ m}$）取右段 $JC$ 計算內力 [+8 分]：**繪出右段 $JC$ 之 FBD，左側切面標出標準正號內力（$N_J$ 向左、$V_J$ 向上、$M_J$ 順時針），並標出 $K$ 點 $2000\\text{ N}$ 與 $C$ 點銷軸力 [+2]。$\\sum F_x = 0$：$-N_J - 3924.00 = 0 \\implies N_J = -3924.00\\text{ N}$（受壓）[+2]。$\\sum F_y = 0$：$V_J - 2000 - 3924.00 = 0 \\implies V_J = +5924.00\\text{ N}$ [+2]。$\\sum M_J = 0$：$-M_J - 2000(1.0) - 3924.00(3.0) = 0 \\implies M_J = -13772.00\\text{ N}\\cdot\\text{m}$ [+2]。（以左段 $AJ$ 驗算：$N_J = -3924.00\\text{ N}$、$V_J = +5924.00\\text{ N}$、$M_J = -13772.00\\text{ N}\\cdot\\text{m}$，完全一致！）"
            }
          ],
          diagramSvg: `<svg viewBox="0 0 500 215" role="img" aria-label="Solution FBDs for Pulley C, Beam ABC, and Cut Segment JC" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">
            <defs>
              <marker id="m2020-s3-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="m2020-s3-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
              <marker id="m2020-s3-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
            </defs>
            <rect x="0" y="0" width="500" height="215" rx="8" fill="#ffffff"/>
            <!-- Top: Pulley FBD (right) and Beam FBD (left) -->
            <text x="16" y="20" font-size="11.5" font-weight="700" fill="#0f172a">1) Beam ABC FBD</text>
            <rect x="48" y="54" width="230" height="12" fill="#e2e8f0" stroke="#1e293b" stroke-width="1.8"/>
            <line x1="18" y1="60" x2="45" y2="60" stroke="#059669" stroke-width="2" marker-end="url(#m2020-s3-arrG)"/><text x="10" y="52" font-size="10" font-weight="700" fill="#059669">Ax</text>
            <line x1="48" y1="90" x2="48" y2="68" stroke="#059669" stroke-width="2" marker-end="url(#m2020-s3-arrG)"/><text x="54" y="88" font-size="10" font-weight="700" fill="#059669">Ay</text>
            <line x1="94" y1="96" x2="120" y2="70" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s3-arrB)"/><text x="104" y="102" font-size="10" font-weight="700" fill="#2563eb">F_BD</text>
            <line x1="201" y1="66" x2="201" y2="96" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="180" y="107" font-size="10" font-weight="700" fill="#dc2626">2000 N</text>
            <line x1="278" y1="60" x2="246" y2="60" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="240" y="47" font-size="10" font-weight="700" fill="#dc2626">3924</text>
            <line x1="278" y1="66" x2="278" y2="98" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="282" y="96" font-size="10" font-weight="700" fill="#dc2626">3924</text>
            <!-- Top right: Pulley C FBD -->
            <text x="332" y="20" font-size="11.5" font-weight="700" fill="#0f172a">2) Pulley C FBD</text>
            <circle cx="408" cy="64" r="18" fill="#dbeafe" stroke="#1e293b" stroke-width="1.8"/>
            <line x1="408" y1="46" x2="368" y2="46" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="342" y="49" font-size="10" font-weight="700" fill="#dc2626">T=3924</text>
            <line x1="426" y1="64" x2="426" y2="104" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="432" y="98" font-size="10" font-weight="700" fill="#dc2626">T=3924</text>
            <line x1="408" y1="64" x2="444" y2="64" stroke="#059669" stroke-width="2" marker-end="url(#m2020-s3-arrG)"/><text x="446" y="67" font-size="10" font-weight="700" fill="#059669">Cx</text>
            <line x1="408" y1="64" x2="408" y2="28" stroke="#059669" stroke-width="2" marker-end="url(#m2020-s3-arrG)"/><text x="413" y="36" font-size="10" font-weight="700" fill="#059669">Cy</text>
            <!-- Bottom: Cut segment JC FBD -->
            <line x1="16" y1="122" x2="484" y2="122" stroke="#e2e8f0" stroke-width="1.5"/>
            <text x="16" y="140" font-size="11.5" font-weight="700" fill="#2563eb">3) Right Cut Segment JC (x = 3.0 to 6.0 m)</text>
            <rect x="145" y="164" width="180" height="14" fill="#dbeafe" stroke="#1e293b" stroke-width="1.8"/>
            <line x1="145" y1="171" x2="105" y2="171" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s3-arrB)"/><text x="90" y="164" font-size="10.5" font-weight="700" fill="#2563eb">+N_J</text>
            <line x1="145" y1="164" x2="145" y2="132" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s3-arrB)"/><text x="150" y="144" font-size="10.5" font-weight="700" fill="#2563eb">+V_J</text>
            <path d="M 158 192 A 16 16 0 0 1 158 148" fill="none" stroke="#059669" stroke-width="2" marker-end="url(#m2020-s3-arrG)"/><text x="166" y="198" font-size="10.5" font-weight="700" fill="#059669">+M_J</text>
            <line x1="205" y1="178" x2="205" y2="205" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="210" y="202" font-size="10" font-weight="700" fill="#dc2626">2000 N (1 m)</text>
            <line x1="325" y1="171" x2="294" y2="171" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="332" y="168" font-size="10" font-weight="700" fill="#dc2626">3924 N</text>
            <line x1="325" y1="178" x2="325" y2="205" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s3-arrR)"/><text x="332" y="202" font-size="10" font-weight="700" fill="#dc2626">3924 N (3 m)</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 3: Disassembled FBDs of Beam ABC, Pulley C, and Cut Segment JC.",
            zh: "解答圖 3：水平樑 ABC、滑輪 C 及截面右段 JC 之拆解自由體圖。"
          },
          finalAnswer: {
            en: "(b) $F_{BD} = 22304.98\\text{ N}$ (C), $A_x = -11848.00\\text{ N}$ (left), $A_y = -9848.00\\text{ N}$ (down); (c) $N_J = -3924.00\\text{ N}$ (C), $V_J = +5924.00\\text{ N}$, $M_J = -13772.00\\text{ N}\\cdot\\text{m}$.",
            zh: "(b) $F_{BD} = 22304.98\\text{ N}$（壓力），$A_x = -11848.00\\text{ N}$（向左），$A_y = -9848.00\\text{ N}$（向下）；(c) $N_J = -3924.00\\text{ N}$（壓力），$V_J = +5924.00\\text{ N}$，$M_J = -13772.00\\text{ N}\\cdot\\text{m}$。"
          }
        }
      },

      // ------------------------------------------------------------------
      // Q4: Sloped-Terrain Projectile Kinematics (Assignment 7 Q1 Style)
      // ------------------------------------------------------------------
      {
        id: "m2020-pp-q4",
        number: 4,
        title: {
          en: "Projectile Kinematics on Downward Sloped Terrain",
          zh: "下傾斜坡地形之拋體運動學分析"
        },
        marks: 20,
        topic: {
          en: "2D Projectile & Kinematic Coordinates (Ch. 6)",
          zh: "二維拋體運動與軌跡坐標分析（第 6 章）"
        },
        type: "graph",
        stem: {
          en: "During an alpine search-and-rescue field trial, a supply canister is launched from point $A$ at initial speed $v_0 = 42.0\\text{ m/s}$ and elevation angle $\\theta_0 = 32^\\circ$ above the horizontal. The terrain slopes uniformly downward at $\\beta = 8^\\circ$ below the horizontal from $A$ toward landing point $B$ along the hillside. Neglect aerodynamic drag and treat the canister as a particle ($g = 9.81\\text{ m/s}^2$).",
          zh: "在一項高山搜救實地測試中，救援補給罐自發射點 $A$ 以初速率 $v_0 = 42.0\\text{ m/s}$、仰角 $\\theta_0 = 32^\\circ$（相對水平面向上）發射。前方山坡自 $A$ 起以傾角 $\\beta = 8^\\circ$（相對水平面向下）均勻傾斜延伸至落點 $B$。忽略空氣阻力，視補給罐為質點（$g = 9.81\\text{ m/s}^2$）。"
        },
        diagramSvg: `<svg viewBox="0 0 540 235" role="img" aria-label="Projectile launched at 42 m/s 32 degrees above horizontal landing down an 8 degree slope at distance d" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">
          <defs>
            <marker id="m2020-q4-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
            <marker id="m2020-q4-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
            <pattern id="m2020-q4-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" stroke-width="1.5"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="540" height="235" rx="8" fill="#ffffff"/>
          <!-- Slope terrain polygon from A(75,140) to B(450,192) [approx 8 deg] -->
          <polygon points="40,135 480,197 480,220 40,220" fill="url(#m2020-q4-hatch)"/>
          <line x1="40" y1="135" x2="480" y2="197" stroke="#1e293b" stroke-width="2.5"/>
          <!-- Horizontal reference at A(75,140) -->
          <line x1="75" y1="140" x2="465" y2="140" stroke="#64748b" stroke-dasharray="5 4" stroke-width="1.3"/>
          <!-- Slope angle 8 deg arc -->
          <path d="M 190 140 A 115 115 0 0 1 189 156" fill="none" stroke="#1e293b" stroke-width="1.4"/>
          <text x="197" y="154" font-size="11" font-weight="700" fill="#1e293b">8&#176;</text>
          <!-- Parabolic trajectory -->
          <path d="M 75 140 Q 250 10, 445 192" fill="none" stroke="#2563eb" stroke-width="2.4" stroke-dasharray="6 4"/>
          <!-- Launch vector v0 -->
          <line x1="75" y1="140" x2="142" y2="98" stroke="#2563eb" stroke-width="2.8" marker-end="url(#m2020-q4-arrB)"/>
          <path d="M 122 140 A 47 47 0 0 0 115 115" fill="none" stroke="#2563eb" stroke-width="1.5"/>
          <text x="128" y="128" font-size="11" font-weight="700" fill="#2563eb">32&#176;</text>
          <text x="115" y="88" font-size="11.5" font-weight="700" fill="#2563eb">v0 = 42.0 m/s</text>
          <!-- Points A and B -->
          <circle cx="75" cy="140" r="4.5" fill="#0f172a"/><text x="58" y="132" font-size="12" font-weight="700" fill="#0f172a">A</text>
          <circle cx="445" cy="192" r="4.5" fill="#dc2626"/><text x="454" y="190" font-size="12" font-weight="700" fill="#dc2626">B</text>
          <!-- Slant distance d label -->
          <text x="255" y="185" font-size="12" font-weight="700" fill="#0f172a">d = ?</text>
          <!-- g arrow -->
          <line x1="365" y1="45" x2="365" y2="85" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-q4-arrR)"/>
          <text x="373" y="68" font-size="11.5" font-weight="700" fill="#dc2626">g = 9.81 m/s&#178;</text>
        </svg>`,
        diagramCaption: {
          en: "Problem 4 Diagram: Canister launched at v₀ = 42.0 m/s (32° above horizontal) down an 8° hillside.",
          zh: "第 4 題附圖：以初速 v₀ = 42.0 m/s（仰角 32°）射向下傾 8° 斜坡之拋體運動示意圖。"
        },
        sketchPrompt: {
          en: "Sketch Pad (Mandatory Kinematic FBD & Trajectory — -5 marks if omitted): Sketch the x-y axes at A, particle FBD in flight (only W=mg downward), initial components (v0x, v0y), peak h_max, landing coordinates (d cos 8°, -d sin 8°), and impact vector v_B.",
          zh: "繪圖板（強制繪圖，缺圖扣 5 分）：請於 A 點設立 x-y 坐標軸，畫出飛行途中的質點 FBD（僅受向下重力 mg）、初速分量 (v0x, v0y)、最大高度 h_max、落點坐標 (d cos 8°, -d sin 8°) 及落地速度向量 v_B。"
        },
        parts: [
          {
            label: "(a)",
            text: {
              en: "Draw a complete, clearly labeled Free Body Diagram (in flight) and kinematic coordinate diagram establishing $(x, y)$ axes at $A$, initial velocity components $(v_{0x}, v_{0y})$, and landing coordinates $(x_B, y_B)$ in terms of slant distance $d$.",
              zh: "繪製飛行途中的完整質點自由體圖與運動坐標圖，於 $A$ 點建立 $(x, y)$ 軸，標示初速分量 $(v_{0x}, v_{0y})$ 及以斜坡距離 $d$ 表示的落點坐標 $(x_B, y_B)$。"
            },
            marks: 4
          },
          {
            label: "(b)",
            text: {
              en: "Determine the time of flight $t_{AB}$ until impact at $B$ and the slant distance $d$ along the $8^\\circ$ slope from $A$ to $B$ (to 2 decimal places).",
              zh: "計算補給罐自 $A$ 飛抵落點 $B$ 所需的飛行時間 $t_{AB}$，以及沿 $8^\\circ$ 斜坡量度的斜距 $d$（取兩位小數）。"
            },
            marks: 8
          },
          {
            label: "(c)",
            text: {
              en: "Calculate the maximum height $h_{\\max}$ reached above launch point $A$, and determine the magnitude and angle (below the horizontal) of the impact velocity $\\mathbf{v}_B$ just before landing at $B$ (to 2 decimal places).",
              zh: "求補給罐高出發射點 $A$ 的最大高度 $h_{\\max}$，並計算落點 $B$ 觸地瞬間速度向量 $\\mathbf{v}_B$ 的大小及低於水平線的夾角（取兩位小數）。"
            },
            marks: 8
          }
        ],
        solution: {
          steps: [
            {
              en: "**(a) Mandatory Kinematic Diagram & In-Flight FBD [+4 marks]:** Particle FBD in flight: only gravity $W = mg$ downward ($a_x = 0,\\; a_y = -g = -9.81\\text{ m/s}^2$) [+1.5]. Origin at $A(0,0)$: $v_{0x} = 42.0\\cos 32^\\circ = 35.6180\\text{ m/s}$, $v_{0y} = 42.0\\sin 32^\\circ = 22.2566\\text{ m/s}$ [+1.5]. Slope landing geometry: $x_B = d\\cos 8^\\circ$, $y_B = -d\\sin 8^\\circ$ [+1].",
              zh: "**(a) 強制運動坐標圖與飛行 FBD [+4 分]：**飛行質點 FBD：僅受向下重力 $W = mg$（$a_x = 0,\\; a_y = -9.81\\text{ m/s}^2$）[+1.5]。以 $A$ 為原點：$v_{0x} = 42.0\\cos 32^\\circ = 35.6180\\text{ m/s}$、$v_{0y} = 42.0\\sin 32^\\circ = 22.2566\\text{ m/s}$ [+1.5]。斜坡幾何：$x_B = d\\cos 8^\\circ$，$y_B = -d\\sin 8^\\circ$ [+1]。"
            },
            {
              en: "**(b) Time of Flight $t_{AB}$ & Slant Distance $d$ [+8 marks]:** Parametric equations at impact $B$: $x_B = v_{0x}t_{AB} = d\\cos 8^\\circ$ and $y_B = v_{0y}t_{AB} - \\frac{1}{2}g t_{AB}^2 = -d\\sin 8^\\circ$ [+2]. Eliminate $d$ by taking $y_B / x_B = -\\tan 8^\\circ$: $$v_{0y}t_{AB} - \\frac{1}{2}g t_{AB}^2 = -(v_{0x}t_{AB})\\tan 8^\\circ \\implies \\frac{1}{2}(9.81)t_{AB} = 22.2566 + 35.6180\\tan 8^\\circ$$ [+3] $$4.905\\,t_{AB} = 22.2566 + 5.0058 = 27.2624 \\implies t_{AB} = 5.5581\\text{ s} \\approx 5.56\\text{ s}$$ [+1.5]. Substitute back for slant distance $d$: $$d = \\frac{v_{0x}t_{AB}}{\\cos 8^\\circ} = \\frac{35.6180 \\times 5.5581}{0.990268} = 199.91\\text{ m}$$ [+1.5].",
              zh: "**(b) 飛行時間 $t_{AB}$ 與斜坡距離 $d$ [+8 分]：**寫出落點 $B$ 參數方程：$x_B = v_{0x}t_{AB} = d\\cos 8^\\circ$ 與 $y_B = v_{0y}t_{AB} - \\frac{1}{2}g t_{AB}^2 = -d\\sin 8^\\circ$ [+2]。消去 $d$（$y_B / x_B = -\\tan 8^\\circ$）：$$4.905\\,t_{AB} = 22.2566 + 35.6180\\tan 8^\\circ = 27.2624 \\implies t_{AB} = 5.5581\\text{ s} \\approx 5.56\\text{ s}$$ [+4.5]。代回求斜距：$d = \\frac{35.6180 \\times 5.5581}{\\cos 8^\\circ} = 199.91\\text{ m}$ [+1.5]。"
            },
            {
              en: "**(c) Maximum Height $h_{\\max}$ & Impact Velocity $\\mathbf{v}_B$ [+8 marks]:** At apex, $v_y = 0 \\implies v_{0y}^2 - 2g h_{\\max} = 0$: $$h_{\\max} = \\frac{22.2566^2}{2(9.81)} = 25.25\\text{ m}$$ [+2.5]. Velocity components at $t_{AB} = 5.5581\\text{ s}$: $v_{Bx} = v_{0x} = 35.62\\text{ m/s}$ [+1]; $v_{By} = v_{0y} - g t_{AB} = 22.2566 - 9.81(5.5581) = -32.2682\\text{ m/s}$ (downward) [+1.5]. Impact speed: $v_B = \\sqrt{35.6180^2 + (-32.2682)^2} = 48.06\\text{ m/s}$ [+1.5]. Direction below horizontal: $\\theta_B = \\tan^{-1}\\!\\left(\\frac{32.2682}{35.6180}\\right) = 42.18^\\circ$ below horizontal [+1.5].",
              zh: "**(c) 最大高度 $h_{\\max}$ 及落地速度 $\\mathbf{v}_B$ [+8 分]：**最高點 $v_y = 0$：$h_{\\max} = \\frac{22.2566^2}{2(9.81)} = 25.25\\text{ m}$ [+2.5]。落點時刻速度分量：$v_{Bx} = 35.62\\text{ m/s}$ [+1]，$v_{By} = 22.2566 - 9.81(5.5581) = -32.27\\text{ m/s}$（向下）[+1.5]。撞擊速率：$v_B = \\sqrt{35.6180^2 + (-32.2682)^2} = 48.06\\text{ m/s}$ [+1.5]。低於水平面夾角：$\\theta_B = \\tan^{-1}\\!\\left(\\frac{32.2682}{35.6180}\\right) = 42.18^\\circ$（斜向下）[+1.5]。"
            }
          ],
          diagramSvg: `<svg viewBox="0 0 500 215" role="img" aria-label="Solution trajectory diagram showing FBD, h_max = 25.25m, d = 199.91m, and impact velocity vB" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">
            <defs>
              <marker id="m2020-s4-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="m2020-s4-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
              <marker id="m2020-s4-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
            </defs>
            <rect x="0" y="0" width="500" height="215" rx="8" fill="#ffffff"/>
            <!-- Trajectory + slope -->
            <line x1="45" y1="130" x2="430" y2="184" stroke="#1e293b" stroke-width="2"/>
            <line x1="65" y1="133" x2="420" y2="133" stroke="#94a3b8" stroke-dasharray="4 3"/>
            <path d="M 65 133 Q 210 15, 375 176" fill="none" stroke="#2563eb" stroke-width="2.4"/>
            <!-- Apex h_max -->
            <line x1="215" y1="74" x2="215" y2="133" stroke="#059669" stroke-dasharray="4 3" stroke-width="1.6"/>
            <text x="165" y="64" font-size="11" font-weight="700" fill="#059669">h_max = 25.25 m</text>
            <!-- In-flight FBD inset -->
            <rect x="330" y="18" width="152" height="72" rx="6" fill="#f8fafc" stroke="#cbd5e1"/>
            <text x="340" y="34" font-size="10.5" font-weight="700" fill="#0f172a">In-Flight FBD</text>
            <circle cx="380" cy="54" r="5" fill="#2563eb"/>
            <line x1="380" y1="59" x2="380" y2="83" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s4-arrR)"/>
            <text x="392" y="75" font-size="10.5" font-weight="700" fill="#dc2626">W = mg (ay=-g)</text>
            <!-- Impact velocity at B -->
            <circle cx="375" cy="176" r="4" fill="#dc2626"/>
            <line x1="375" y1="176" x2="418" y2="212" stroke="#dc2626" stroke-width="2.4" marker-end="url(#m2020-s4-arrR)"/>
            <text x="415" y="198" font-size="10.5" font-weight="700" fill="#dc2626">vB = 48.06 m/s (42.18&#176;)</text>
            <text x="180" y="166" font-size="11" font-weight="700" fill="#0f172a">d = 199.91 m (t = 5.56 s)</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 4: Kinematic trajectory, in-flight particle FBD, apex height h_max = 25.25 m, and landing velocity v_B.",
            zh: "解答圖 4：拋體軌跡、質點飛行 FBD、最大高度 h_max = 25.25 m 及落點速度向量 v_B。"
          },
          finalAnswer: {
            en: "(b) $t_{AB} = 5.56\\text{ s}$, $d = 199.91\\text{ m}$; (c) $h_{\\max} = 25.25\\text{ m}$, $v_B = 48.06\\text{ m/s}$ at $42.18^\\circ$ below horizontal.",
            zh: "(b) $t_{AB} = 5.56\\text{ s}$，$d = 199.91\\text{ m}$；(c) $h_{\\max} = 25.25\\text{ m}$，$v_B = 48.06\\text{ m/s}$（低於水平線 $42.18^\\circ$）。"
          }
        }
      },

      // ------------------------------------------------------------------
      // Q5: Planar Rigid Body Kinetics — Rotating Drum + Sliding Crate on Incline (Ch. 5 & 7)
      // ------------------------------------------------------------------
      {
        id: "m2020-pp-q5",
        number: 5,
        title: {
          en: "Planar Rigid Body Kinetics: Hoisting Drum & Sliding Crate on Rough Incline",
          zh: "平面剛體動力學：捲揚圓筒與粗糙斜坡滑動貨箱系統"
        },
        marks: 20,
        topic: {
          en: "Kinetics (F = ma, M = Iα), Dry Friction & Work-Energy (Ch. 5 & 7)",
          zh: "剛體動力學方程（F = ma, M = Iα）、動摩擦及功能原理（第 5、7 章）"
        },
        type: "graph",
        stem: {
          en: "A crate of mass $m_c = 50.0\\text{ kg}$ rests initially from rest on a rough $20^\\circ$ incline where the coefficient of kinetic friction is $\\mu_k = 0.25$. A light inextensible cable runs parallel to the incline from the crate to a uniform solid cylindrical drum of mass $m_d = 30.0\\text{ kg}$ and radius $r = 0.25\\text{ m}$ ($I_G = \\frac{1}{2}m_d r^2$) mounted on frictionless bearings at $G$. A motor applies a constant counterclockwise torque $M_{\\text{ext}} = 120.0\\text{ N}\\cdot\\text{m}$ to the drum, pulling the crate up the incline.",
          zh: "一個質量 $m_c = 50.0\\text{ kg}$ 的貨箱最初靜止於傾角 $20^\\circ$ 的粗糙斜坡上，貨箱與斜坡之間的動摩擦係數為 $\\mu_k = 0.25$。一條輕質不可伸長的纜索平行於斜坡向上連接貨箱與固定軸心 $G$ 的均勻實心圓筒捲筒（質量 $m_d = 30.0\\text{ kg}$、半徑 $r = 0.25\\text{ m}$、轉動慣量 $I_G = \\frac{1}{2}m_d r^2$，軸承無摩擦）。馬達對捲筒施加恆定的逆時針力偶矩 $M_{\\text{ext}} = 120.0\\text{ N}\\cdot\\text{m}$，將貨箱沿斜坡向上拉動。"
        },
        diagramSvg: `<svg viewBox="0 0 540 245" role="img" aria-label="Rough 20 degree incline with 50kg crate pulled up by cable wrapped around 30kg drum under 120 N.m motor torque" style="width:100%;max-width:540px;height:auto;display:block;margin:0 auto;">
          <defs>
            <marker id="m2020-q5-arrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/></marker>
            <pattern id="m2020-q5-hatch" width="8" height="8" patternTransform="rotate(45 0 0)" patternUnits="userSpaceOnUse">
              <line x1="0" y1="0" x2="0" y2="8" stroke="#cbd5e1" stroke-width="1.5"/>
            </pattern>
          </defs>
          <rect x="0" y="0" width="540" height="245" rx="8" fill="#ffffff"/>
          <!-- Ramp triangle: (70,210) to (420,210) to (420,83) [approx 20 deg] -->
          <polygon points="70,210 420,210 420,83" fill="url(#m2020-q5-hatch)" stroke="#1e293b" stroke-width="2.2"/>
          <!-- Angle 20 deg -->
          <path d="M 140 210 A 70 70 0 0 0 135 186" fill="none" stroke="#1e293b" stroke-width="1.5"/>
          <text x="148" y="201" font-size="11.5" font-weight="700" fill="#1e293b">20&#176;</text>
          <!-- Drum at top (442, 68), tangent parallel to 20 deg slope -->
          <circle cx="445" cy="54" r="24" fill="#dbeafe" stroke="#0f172a" stroke-width="2.2"/>
          <circle cx="445" cy="54" r="3.5" fill="#0f172a"/>
          <text x="454" y="50" font-size="11" font-weight="700" fill="#0f172a">G</text>
          <!-- Torque M_ext CCW -->
          <path d="M 468 74 A 30 30 0 0 0 468 34" fill="none" stroke="#d97706" stroke-width="2.6" marker-end="url(#m2020-q5-arrO)"/>
          <text x="454" y="22" font-size="11" font-weight="700" fill="#d97706">M_ext = 120 N&#183;m</text>
          <text x="352" y="34" font-size="10.5" fill="#334155">md = 30 kg, r = 0.25 m</text>
          <!-- Crate rotated -20 deg centered around (205, 142) -->
          <g transform="translate(205,142) rotate(-20)">
            <rect x="-26" y="-19" width="52" height="38" rx="4" fill="#fef3c7" stroke="#0f172a" stroke-width="2"/>
            <text x="-18" y="4" font-size="11" font-weight="700" fill="#0f172a">50 kg</text>
          </g>
          <!-- Cable parallel to slope from crate top-right to drum upper-left tangent -->
          <line x1="226" y1="126" x2="436" y2="32" stroke="#b45309" stroke-width="2.2"/>
          <text x="242" y="198" font-size="11" font-weight="700" fill="#334155">&#956;k = 0.25</text>
          <text x="315" y="102" font-size="10.5" fill="#475569">Cable parallel to incline</text>
        </svg>`,
        diagramCaption: {
          en: "Problem 5 Diagram: 50.0 kg crate on a 20° rough incline pulled up by a 30.0 kg solid drum under constant torque M_ext = 120.0 N·m.",
          zh: "第 5 題附圖：於 20° 粗糙斜坡上的 50.0 kg 貨箱由 30.0 kg 實心圓筒捲揚機（外力偶 120.0 N·m）向上拉動。"
        },
        sketchPrompt: {
          en: "Sketch Pad (Mandatory FBD & KD — -5 marks if omitted): Draw separate FBD = KD diagrams for BOTH (1) the crate (W, N_c, f_k, T = m_c a) and (2) the cylindrical drum (G_x, G_y, W_d, T, M_ext = I_G alpha).",
          zh: "繪圖板（強制繪製 FBD ＝ KD，缺圖扣 5 分）：請分別畫出 (1) 貨箱與 (2) 捲筒的「自由體圖 ＝ 動能圖」配對圖，清楚標示重力、正向力、動摩擦力、張力 T、外力矩及慣性向量 m_c a、I_G α。"
        },
        parts: [
          {
            label: "(a)",
            text: {
              en: "Draw complete, clearly labeled Free Body Diagrams (FBD) and paired Kinetic Diagrams (KD) for both the sliding crate and the rotating drum.",
              zh: "分別繪製滑動貨箱與轉動捲筒完整且標示清楚的自由體圖（FBD）及對應動能圖（KD）。"
            },
            marks: 5
          },
          {
            label: "(b)",
            text: {
              en: "Using Newton's Second Law ($\\sum F = m a$ and $\\sum M_G = I_G\\alpha$) and kinematic coupling $a = r\\alpha$, calculate the crate's acceleration $a$ up the incline, the drum's angular acceleration $\\alpha$, and the cable tension $T$ (to 2 decimal places).",
              zh: "應用牛頓第二定律（$\\sum F = ma$、$\\sum M_G = I_G\\alpha$）與運動耦合條件 $a = r\\alpha$，計算貨箱沿斜坡向上的加速度 $a$、捲筒角加速度 $\\alpha$ 及纜索張力 $T$（取兩位小數）。"
            },
            marks: 9
          },
          {
            label: "(c)",
            text: {
              en: "Using the **Principle of Work and Energy** ($T_1 + U_{1\\to 2} = T_2$), determine the speed $v$ of the crate after it has moved $s = 3.00\\text{ m}$ up the incline from rest (to 2 decimal places).",
              zh: "應用**功能原理**（$T_1 + U_{1\\to 2} = T_2$），計算貨箱自靜止沿斜坡向上移動 $s = 3.00\\text{ m}$ 後的速率 $v$（取兩位小數）。"
            },
            marks: 6
          }
        ],
        solution: {
          steps: [
            {
              en: "**(a) Mandatory FBD = KD Diagrams [+5 marks]:** **Crate FBD = KD** [+2.5]: Tilted axes ($+x'$ up-slope, $+y'$ normal). Show $W_c = 50.0(9.81) = 490.50\\text{ N}$ vertically down, normal $N_c$ ($+y'$), kinetic friction $f_k = \\mu_k N_c$ down-slope ($-x'$), and cable tension $T$ up-slope ($+x'$); equals KD vector $m_c a$ up-slope. **Drum FBD = KD** [+2.5]: Fixed pin reactions $(G_x, G_y)$, drum weight $W_d$, cable tension $T$ tangent down-left at radius $r$, and CCW torque $M_{\\text{ext}} = 120.0\\text{ N}\\cdot\\text{m}$; equals KD rotational inertia $I_G\\alpha$ CCW ($a_G = 0$).",
              zh: "**(a) 強制性 FBD ＝ KD 配對圖 [+5 分]：****貨箱 FBD = KD** [+2.5]：沿斜坡設座標軸，FBD 標出重力 $W_c = 490.50\\text{ N}$、法向力 $N_c$、向下坡阻礙滑動的動摩擦力 $f_k = \\mu_k N_c$ 及向上坡拉力 $T$；右邊 KD 標出沿上坡的 $m_c a$。**捲筒 FBD = KD** [+2.5]：標出軸承反力 $(G_x, G_y)$、自重 $W_d$、相切拉離圓筒的張力 $T$ 及逆時針力偶矩 $M_{\\text{ext}}$；右邊 KD 標出逆時針的 $I_G\\alpha$。"
            },
            {
              en: "**(b) Equations of Motion ($a, \\alpha, T$) [+9 marks]:** Normal force & friction on crate ($\\sum F_{y'} = 0$): $N_c = 490.50\\cos 20^\\circ = 460.919\\text{ N} \\implies f_k = 0.25(460.919) = 115.230\\text{ N}$ [+2]. Crate motion ($\\sum F_{x'} = m_c a$): $T - 490.50\\sin 20^\\circ - 115.230 = 50.0\\,a \\implies T - 167.761 - 115.230 = 50.0\\,a \\implies T = 282.991 + 50.0\\,a$ [+2]. Drum rotational inertia & motion ($\\sum M_G = I_G\\alpha$, $+\\text{CCW}$): $I_G = \\frac{1}{2}(30.0)(0.25)^2 = 0.9375\\text{ kg}\\cdot\\text{m}^2$, and no-slip coupling gives $\\alpha = a/r = 4a$. Thus: $$120.0 - T(0.25) = 0.9375\\left(\\frac{a}{0.25}\\right) \\implies 480.0 - T = 15.0\\,a$$ [+2.5]. Add equations to eliminate $T$: $480.0 - 282.991 = (50.0 + 15.0)a \\implies 65.0\\,a = 197.009 \\implies a = 3.0309\\text{ m/s}^2 \\approx 3.03\\text{ m/s}^2$ [+1]. Angular acceleration & tension: $\\alpha = 3.0309 / 0.25 = 12.12\\text{ rad/s}^2$ (CCW); $T = 282.991 + 50.0(3.0309) = 434.54\\text{ N}$ [+1.5].",
              zh: "**(b) 聯立求解 $a, \\alpha, T$ [+9 分]：**法向反力與動摩擦：$N_c = 490.50\\cos 20^\\circ = 460.919\\text{ N}$，$f_k = 0.25 N_c = 115.230\\text{ N}$ [+2]。貨箱運動方程：$T - 490.50\\sin 20^\\circ - 115.230 = 50.0\\,a \\implies T = 282.991 + 50.0\\,a$ [+2]。捲筒轉動方程：$I_G = \\frac{1}{2}(30.0)(0.25)^2 = 0.9375\\text{ kg}\\cdot\\text{m}^2$，結合 $\\alpha = a/r$：$$120.0 - 0.25\\,T = 0.9375\\left(\\frac{a}{0.25}\\right) \\implies 480.0 - T = 15.0\\,a$$ [+2.5]。消去 $T$ 解得：$65.0\\,a = 197.009 \\implies a = 3.03\\text{ m/s}^2$（沿斜坡向上）[+1]；$\\alpha = 12.12\\text{ rad/s}^2$（逆時針）；$T = 434.54\\text{ N}$ [+1.5]。"
            },
            {
              en: "**(c) Speed After $s = 3.00\\text{ m}$ via Work-Energy [+6 marks]:** System initially at rest ($T_1 = 0$), drum rotates $\\Delta\\theta = \\frac{s}{r} = \\frac{3.00}{0.25} = 12.00\\text{ rad}$. Total work done on coupled system (internal cable tension $T$ does zero net work): $$U_{1\\to 2} = M_{\\text{ext}}\\Delta\\theta - (m_c g\\sin 20^\\circ)\\,s - f_k\\,s = 120.0(12.0) - (167.761 + 115.230)(3.00) = 1440.0 - 848.973 = 591.027\\text{ J}$$ [+3]. Final kinetic energy with $\\omega = v/r$: $$T_2 = \\frac{1}{2}m_c v^2 + \\frac{1}{2}I_G\\left(\\frac{v}{r}\\right)^2 = \\frac{1}{2}(50.0 + 15.0)v^2 = 32.5\\,v^2 = 591.027 \\implies v = \\sqrt{\\frac{591.027}{32.5}} = 4.26\\text{ m/s}$$ [+3]. (Check kinematics: $v = \\sqrt{2(3.0309)(3.00)} = 4.26\\text{ m/s}$. Exact!)",
              zh: "**(c) 應用功能原理求移動 $s = 3.00\\text{ m}$ 後的速率 [+6 分]：**初動能 $T_1 = 0$，捲筒轉角 $\\Delta\\theta = \\frac{s}{r} = 12.00\\text{ rad}$。系統內張力 $T$ 總功為零，外力總功為：$$U_{1\\to 2} = 120.0(12.0) - (490.50\\sin 20^\\circ + 115.230)(3.00) = 1440.0 - 848.973 = 591.027\\text{ J}$$ [+3]。末動能（代入 $\\omega = v/r$）：$$T_2 = \\frac{1}{2}(50.0)v^2 + \\frac{1}{2}(0.9375)\\left(\\frac{v}{0.25}\\right)^2 = 32.5\\,v^2 = 591.027 \\implies v = 4.26\\text{ m/s}$$ [+3]。（運動學驗算：$v = \\sqrt{2(3.0309)(3.00)} = 4.26\\text{ m/s}$，完全一致！）"
            }
          ],
          diagramSvg: `<svg viewBox="0 0 500 215" role="img" aria-label="Solution FBD equals KD for sliding crate and rotating hoisting drum" style="width:100%;max-width:500px;height:auto;display:block;margin:0 auto;">
            <defs>
              <marker id="m2020-s5-arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/></marker>
              <marker id="m2020-s5-arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/></marker>
              <marker id="m2020-s5-arrG" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#059669"/></marker>
              <marker id="m2020-s5-arrO" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/></marker>
            </defs>
            <rect x="0" y="0" width="500" height="215" rx="8" fill="#ffffff"/>
            <!-- Left: Crate FBD = KD -->
            <text x="16" y="20" font-size="11.5" font-weight="700" fill="#0f172a">1) Crate: FBD = KD</text>
            <g transform="translate(90,112) rotate(-20)">
              <rect x="-24" y="-17" width="48" height="34" fill="#fef3c7" stroke="#1e293b" stroke-width="1.8"/>
              <text x="-15" y="4" font-size="10.5" font-weight="700">mc</text>
              <line x1="24" y1="0" x2="64" y2="0" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2020-s5-arrR)"/>
              <text x="48" y="-7" font-size="10.5" font-weight="700" fill="#dc2626">T</text>
              <line x1="0" y1="45" x2="0" y2="20" stroke="#059669" stroke-width="2.2" marker-end="url(#m2020-s5-arrG)"/>
              <text x="6" y="42" font-size="10.5" font-weight="700" fill="#059669">Nc</text>
              <line x1="-10" y1="17" x2="-48" y2="17" stroke="#dc2626" stroke-width="2" marker-end="url(#m2020-s5-arrR)"/>
              <text x="-52" y="31" font-size="10" font-weight="700" fill="#dc2626">fk</text>
            </g>
            <line x1="90" y1="128" x2="90" y2="174" stroke="#2563eb" stroke-width="2.2" marker-end="url(#m2020-s5-arrB)"/>
            <text x="58" y="186" font-size="10.5" font-weight="700" fill="#2563eb">Wc=490.5N</text>
            <text x="158" y="116" font-size="16" font-weight="700" fill="#0f172a">=</text>
            <g transform="translate(212,112) rotate(-20)">
              <rect x="-20" y="-14" width="40" height="28" fill="#fffbeb" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.6"/>
              <line x1="20" y1="0" x2="55" y2="0" stroke="#d97706" stroke-width="2.4" marker-end="url(#m2020-s5-arrO)"/>
              <text x="26" y="-8" font-size="10.5" font-weight="700" fill="#d97706">mc&#183;a</text>
            </g>
            <!-- Right: Drum FBD = KD -->
            <line x1="274" y1="14" x2="274" y2="198" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="290" y="20" font-size="11.5" font-weight="700" fill="#0f172a">2) Drum: FBD = KD</text>
            <circle cx="342" cy="96" r="32" fill="#dbeafe" stroke="#1e293b" stroke-width="1.8"/>
            <line x1="322" y1="70" x2="292" y2="83" stroke="#dc2626" stroke-width="2.2" marker-end="url(#m2020-s5-arrR)"/>
            <text x="292" y="66" font-size="10.5" font-weight="700" fill="#dc2626">T</text>
            <path d="M 378 112 A 40 40 0 0 0 378 80" fill="none" stroke="#d97706" stroke-width="2.2" marker-end="url(#m2020-s5-arrO)"/>
            <text x="364" y="62" font-size="10" font-weight="700" fill="#d97706">M_ext</text>
            <line x1="342" y1="96" x2="342" y2="146" stroke="#2563eb" stroke-width="1.8" marker-end="url(#m2020-s5-arrB)"/>
            <text x="348" y="144" font-size="10" font-weight="700" fill="#2563eb">Wd, Gx, Gy</text>
            <text x="396" y="102" font-size="16" font-weight="700" fill="#0f172a">=</text>
            <circle cx="448" cy="96" r="28" fill="#fffbeb" stroke="#94a3b8" stroke-dasharray="4 3" stroke-width="1.6"/>
            <path d="M 466 112 A 24 24 0 0 0 466 80" fill="none" stroke="#d97706" stroke-width="2.4" marker-end="url(#m2020-s5-arrO)"/>
            <text x="434" y="62" font-size="10.5" font-weight="700" fill="#d97706">IG &#945;</text>
            <text x="290" y="192" font-size="10.5" fill="#1e293b">a = 3.03 m/s&#178; | &#945; = 12.12 rad/s&#178; | T = 434.54 N</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Figure 5: Paired Free Body Diagrams (FBD) and Kinetic Diagrams (KD) for both the sliding crate and rotating drum.",
            zh: "解答圖 5：滑動貨箱與轉動捲筒的「自由體圖 ＝ 動能圖」配對解答圖。"
          },
          finalAnswer: {
            en: "(b) $a = 3.03\\text{ m/s}^2$, $\\alpha = 12.12\\text{ rad/s}^2$ (CCW), $T = 434.54\\text{ N}$; (c) $v = 4.26\\text{ m/s}$.",
            zh: "(b) $a = 3.03\\text{ m/s}^2$，$\\alpha = 12.12\\text{ rad/s}^2$（逆時針），$T = 434.54\\text{ N}$；(c) $v = 4.26\\text{ m/s}$。"
          }
        }
      }
    ]
  }
};
