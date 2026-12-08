// ============================================================================
// ELEC 2420 (L1) — Basic Electronics: Detailed Notes & Final Mock Paper
// Grounded in Lectures 1–8, Tutorials 1–8, Booster & HKUST Final Exam
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["elec-2420"] = {
  detailedNotes: [
    // ------------------------------------------------------------------------
    // CHAPTER 1: Circuit Fundamentals (Lecture 1)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch1",
      title: {
        en: "Chapter 1: Circuit Fundamentals",
        zh: "第 1 章：電路基礎"
      },
      subtitle: {
        en: "Charge, Current, Voltage, Passive Sign Convention, Power & Sources",
        zh: "電荷、電流、電壓、被動符號規定、功率與電源模型"
      },
      concepts: [
        {
          en: "**Charge & Electric Current:** Charge $q(t)$ is measured in coulombs ($\\text{C}$), where one electron carries $e = -1.6 \\times 10^{-19}\\text{ C}$. Current is the rate of positive charge flow through a cross-section: $$i(t) = \\frac{dq(t)}{dt} \\;\\text{(A)}, \\qquad \\Delta Q = \\int_{t_1}^{t_2} i(t)\\,dt.$$ By convention, positive current $i$ flows opposite to electron motion. Hybrid capacity units such as $1\\text{ Ah} = 3600\\text{ C}$ represent total stored charge.",
          zh: "**電荷與電流：** 電荷 $q(t)$ 的單位為庫侖（$\\text{C}$），單個電子的電荷量為 $e = -1.6 \\times 10^{-19}\\text{ C}$。電流是正電荷通過截面的速率：$$i(t) = \\frac{dq(t)}{dt} \\;\\text{(A)}, \\qquad \\Delta Q = \\int_{t_1}^{t_2} i(t)\\,dt.$$ 依正負符號規定，正電流 $i$ 的方向與電子流動方向相反。電池常用混合單位 $1\\text{ Ah} = 3600\\text{ C}$ 表示總電荷容量。"
        },
        {
          en: "**Voltage (Potential Difference) & Ground Reference:** Voltage $V_{AB} = V_A - V_B$ is the work (energy) required per unit positive charge to move from $B$ to $A$: $$v = \\frac{dw}{dq} \\;\\text{(V = J/C)}.$$ Voltage is always relative between two nodes, so $V_{AB} = -V_{BA}$. Selecting one node as the **Ground (GND, $0\\text{ V}$)** reference lets us assign unique node voltages $V_A = V_{A,\\text{GND}}$ throughout the circuit.",
          zh: "**電壓（電位差）與接地參考：** 電壓 $V_{AB} = V_A - V_B$ 是將單位正電荷從 $B$ 點移至 $A$ 點所需的能量：$$v = \\frac{dw}{dq} \\;\\text{(V = J/C)}.$$ 電壓永遠是兩節點之間的相對量，因此 $V_{AB} = -V_{BA}$。在電路中選定一個**接地節點（GND，$0\\text{ V}$）**作為參考點後，其餘節點便有唯一電位 $V_A = V_{A,\\text{GND}}$。"
        },
        {
          en: "**Passive Sign Convention & Power Balance:** Define the reference current $i$ entering the **positive ($+$)** terminal of a two-terminal element and leaving the **negative ($-$)** terminal. Then instantaneous power is $p(t) = v(t)i(t)$ (in $\\text{W} = \\text{J/s}$). If $p > 0$, the element **absorbs/dissipates** power (passive behavior); if $p < 0$, the element **supplies/generates** power (active behavior). By conservation of energy, $\\sum p_{\\text{absorbed}} + \\sum p_{\\text{supplied}} = 0$ (i.e., $\\sum p_k = 0$).",
          zh: "**被動符號規定與功率平衡：** 若參考電流 $i$ 由雙端元件的**正（$+$）端流入**並從**負（$-$）端流出**，則瞬時功率為 $p(t) = v(t)i(t)$（單位 $\\text{W} = \\text{J/s}$）。當 $p > 0$ 時，元件**吸收／消耗**功率（被動元件特性）；當 $p < 0$ 時，元件**提供／輸出**功率（主動元件特性）。由能量守恆可得全電路 $\\sum p_k = 0$。"
        },
        {
          en: "**Lumped Circuit Elements, Resistivity & Sources:** Under the **lumped-element model** (circuit size $\\ll$ signal wavelength $\\lambda$), elements are idealized as 2-terminal blocks: resistors obey Ohm's law $v = iR$ with $R = \\rho L / A$ (or sheet resistance $R = R_s (L/W)$). An **ideal voltage source** fixes $v_s$ regardless of current (never short-circuit it or place unequal voltage sources in parallel); an **ideal current source** fixes $i_s$ regardless of voltage (never open-circuit it or place unequal current sources in series). **Dependent sources** ($\\mu v_x, g_m v_x, \\alpha i_x, r_m i_x$) model amplifiers and transistors.",
          zh: "**集總電路元件、電阻率與電源：** 在**集總電路模型**下（電路尺寸遠小於訊號波長 $\\lambda$），元件可理想化為雙端方塊：電阻滿足歐姆定律 $v = iR$，且 $R = \\rho L / A$（薄膜方塊電阻 $R = R_s (L/W)$）。**理想電壓源**維持固定電壓 $v_s$（切勿短路或將不同電壓源並聯）；**理想電流源**維持固定電流 $i_s$（切勿開路或將不同電流源串聯）。**受控電源**用於模擬放大器與電晶體行為。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 190" role="img" aria-label="Passive Sign Convention and Ideal vs Practical Sources" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
          <marker id="arr-e2420-ch1r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="190" fill="#ffffff"/>
        <!-- Left box: Absorbing element (PSC) -->
        <rect x="14" y="14" width="166" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="97" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Absorbing (p = +vi &gt; 0)</text>
        <line x1="97" y1="44" x2="97" y2="70" stroke="#0f172a" stroke-width="2"/>
        <line x1="83" y1="48" x2="83" y2="66" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-e2420-ch1)"/>
        <text x="64" y="61" fill="#2563eb" font-size="11" font-weight="700">i</text>
        <rect x="75" y="70" width="44" height="54" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="97" y="101" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Load</text>
        <text x="128" y="78" fill="#dc2626" font-size="13" font-weight="700">+</text>
        <text x="128" y="101" fill="#dc2626" font-size="11" font-weight="700">v</text>
        <text x="128" y="124" fill="#dc2626" font-size="14" font-weight="700">−</text>
        <line x1="97" y1="124" x2="97" y2="148" stroke="#0f172a" stroke-width="2"/>
        <text x="97" y="165" text-anchor="middle" fill="#0d9488" font-size="10" font-weight="700">i enters (+) terminal</text>

        <!-- Middle box: Active supplying -->
        <rect x="196" y="14" width="168" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="280" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Supplying (p = −vi &lt; 0)</text>
        <line x1="280" y1="44" x2="280" y2="68" stroke="#0f172a" stroke-width="2"/>
        <line x1="266" y1="68" x2="266" y2="48" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-e2420-ch1r)"/>
        <text x="244" y="61" fill="#dc2626" font-size="11" font-weight="700">i</text>
        <circle cx="280" cy="97" r="24" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="280" y="88" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">+</text>
        <text x="280" y="112" text-anchor="middle" fill="#0f172a" font-size="13" font-weight="700">−</text>
        <text x="312" y="101" fill="#0f172a" font-size="11" font-weight="700">V_s</text>
        <line x1="280" y1="121" x2="280" y2="148" stroke="#0f172a" stroke-width="2"/>
        <text x="280" y="165" text-anchor="middle" fill="#d97706" font-size="10" font-weight="700">i leaves (+) terminal</text>

        <!-- Right box: Dependent Source Types -->
        <rect x="380" y="14" width="166" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="463" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Dependent Sources</text>
        <!-- Diamond Voltage Source -->
        <polygon points="424,52 448,74 424,96 400,74" fill="#ede9fe" stroke="#7c3aed" stroke-width="2"/>
        <text x="424" y="68" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">+</text>
        <text x="424" y="88" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">−</text>
        <text x="456" y="71" fill="#0f172a" font-size="10" font-weight="700">VCVS: μv_x</text>
        <text x="456" y="85" fill="#0f172a" font-size="10" font-weight="700">CCVS: r_m i_x</text>
        <!-- Diamond Current Source -->
        <polygon points="424,110 448,132 424,154 400,132" fill="#ecfeff" stroke="#0d9488" stroke-width="2"/>
        <line x1="424" y1="145" x2="424" y2="122" stroke="#0d9488" stroke-width="2" marker-end="url(#arr-e2420-ch1)"/>
        <text x="456" y="129" fill="#0f172a" font-size="10" font-weight="700">VCCS: g_m v_x</text>
        <text x="456" y="143" fill="#0f172a" font-size="10" font-weight="700">CCCS: β i_x</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 1.1: Passive Sign Convention (left: current entering + absorbs power; center: current leaving + supplies power) and the four diamond-shaped dependent source types (right).",
        zh: "圖 1.1：被動符號規定（左：電流由正端流入為吸收功率；中：電流由正端流出為提供功率）及四種菱形受控電源（右）。"
      },
      methodSteps: [
        {
          en: "**Check polarity & arrow first:** For every branch, confirm whether the reference current enters the $+$ terminal (use $p = +vi$) or enters the $-$ terminal (use $p = -vi$).",
          zh: "**先確認極性與電流方向：** 檢查各支路電流是否由 $+$ 端流入（用 $p = +vi$），若由 $-$ 端流入則用 $p = -vi$。"
        },
        {
          en: "**Convert all hybrid units to SI:** Change $\\text{mA} \\to 10^{-3}\\text{ A}$, $\\text{k}\\Omega \\to 10^3\\,\\Omega$, $\\text{Ah} \\to 3600\\text{ C}$, and $\\text{kWh} \\to 3.6\\text{ MJ}$ before substituting.",
          zh: "**先換算為標準 SI 單位：** 代入公式前，先將 $\\text{mA}$、$\\text{k}\\Omega$、$\\text{Ah}$（$=3600\\text{ C}$）及 $\\text{kWh}$（$=3.6\\text{ MJ}$）換算為標準單位。"
        },
        {
          en: "**Compute charge or energy by integration/multiplication:** Use $q = It$ for steady DC, $q(t) = q(0) + \\int_0^t i(\\tau)\\,d\\tau$ for time-varying current, and $W = \\int p(t)\\,dt$ for energy.",
          zh: "**計算電荷與能量：** 直流用 $q = It$，時變電流用積分 $q(t) = q(0) + \\int_0^t i(\\tau)\\,d\\tau$，能量則對功率積分 $W = \\int p(t)\\,dt$。"
        },
        {
          en: "**Verify power conservation:** Sum the signed power of every element in the closed circuit and confirm $\\sum p = 0$ as an automatic arithmetic sanity check.",
          zh: "**檢查功率守恆：** 將電路中所有元件的帶符號功率相加，驗證 $\\sum p = 0$ 以避免計算或正負號錯誤。"
        }
      ],
      workedExample: {
        problem: {
          en: "In a simple DC circuit, a $12\\text{ V}$ battery supplies $I = 2.5\\text{ A}$ out of its positive terminal into a heater resistor $R$ for $40\\text{ minutes}$. (a) Find the power absorbed by the resistor and power of the battery under passive sign convention. (b) How many electrons leave the negative terminal of the battery during this time, and what is the energy delivered in $\\text{kJ}$ and $\\text{Wh}$?",
          zh: "在某直流電路中，一個 $12\\text{ V}$ 電池從正極輸出 $I = 2.5\\text{ A}$ 電流至加熱電阻 $R$，持續 $40\\text{ 分鐘}$。（a）求電阻吸收功率及電池在被動符號規定下的功率；（b）此段時間內共有多少電子離開電池負極？電池共提供多少 $\\text{kJ}$ 與 $\\text{Wh}$ 能量？"
        },
        steps: [
          {
            en: "**(a) Power calculation:** For the resistor, $I = +2.5\\text{ A}$ enters the $+$ terminal, so $P_R = +V I = 12 \\times 2.5 = +30\\text{ W}$ (absorbed). For the battery, $2.5\\text{ A}$ leaves the $+$ terminal (equivalent to $-2.5\\text{ A}$ entering $+$), so $P_{\\text{bat}} = 12 \\times (-2.5) = -30\\text{ W}$ (30 W supplied). Check: $P_R + P_{\\text{bat}} = 0$ ✓.",
            zh: "**（a）功率計算：** 電流 $I = +2.5\\text{ A}$ 流入電阻正端，故 $P_R = +12 \\times 2.5 = +30\\text{ W}$（吸收功率）。電池電流由正端流出（相當於 $-2.5\\text{ A}$ 流入正端），故 $P_{\\text{bat}} = 12 \\times (-2.5) = -30\\text{ W}$（提供 $30\\text{ W}$）。驗證：$P_R + P_{\\text{bat}} = 0$ ✓。"
          },
          {
            en: "**(b) Charge & electron count:** Duration $t = 40 \\times 60 = 2400\\text{ s}$. Total charge transferred: $\\Delta Q = I \\cdot t = 2.5 \\times 2400 = 6000\\text{ C}$. Number of electrons: $N = \\frac{\\Delta Q}{|e|} = \\frac{6000}{1.6 \\times 10^{-19}} = 3.75 \\times 10^{22}$ electrons.",
            zh: "**（b）總電荷與電子數：** 時間 $t = 40 \\times 60 = 2400\\text{ s}$，總電荷 $\\Delta Q = 2.5 \\times 2400 = 6000\\text{ C}$。電子數 $N = \\frac{6000}{1.6 \\times 10^{-19}} = 3.75 \\times 10^{22}$ 個。"
          },
          {
            en: "**Energy delivered:** $E = P t = 30\\text{ W} \\times 2400\\text{ s} = 72{,}000\\text{ J} = 72.0\\text{ kJ}$. In watt-hours: $E = 30\\text{ W} \\times \\frac{40}{60}\\text{ h} = 20.0\\text{ Wh}$.",
            zh: "**輸出能量：** $E = P t = 30\\text{ W} \\times 2400\\text{ s} = 72{,}000\\text{ J} = 72.0\\text{ kJ}$，換算為瓦時為 $E = 30\\text{ W} \\times \\frac{40}{60}\\text{ h} = 20.0\\text{ Wh}$。"
          }
        ],
        answer: {
          en: "(a) $P_R = +30\\text{ W}$ (absorbed), $P_{\\text{bat}} = -30\\text{ W}$ (supplied); (b) $3.75 \\times 10^{22}$ electrons, $E = 72.0\\text{ kJ} = 20.0\\text{ Wh}$.",
          zh: "（a）$P_R = +30\\text{ W}$（吸收），$P_{\\text{bat}} = -30\\text{ W}$（提供）；（b）$3.75 \\times 10^{22}$ 個電子，$E = 72.0\\text{ kJ} = 20.0\\text{ Wh}$。"
        }
      },
      examTraps: [
        {
          en: "**Sign error on $p = vi$:** Never state that a battery 'absorbs $+30\\text{ W}$' when current leaves its positive terminal—under passive sign convention, supplying power MUST carry a minus sign ($p < 0$) or explicitly say '30 W supplied'.",
          zh: "**功率正負號錯誤：** 當電流從電源正端流出時，在被動符號規定下功率必為負值（$p < 0$），切勿誤寫為吸收正功率。"
        },
        {
          en: "**Confusing $\\Delta Q$ with current direction:** Remember $i = dq/dt$ tracks positive charge flow; electrons move in the OPPOSITE direction to conventional current $i$.",
          zh: "**混淆電荷與電流方向：** 傳統電流 $i$ 代表正電荷流動方向，電子的實際移動方向與電流箭頭相反。"
        },
        {
          en: "**Area unit traps in $R = \\rho L / A$:** A cross-section of $1\\text{ mm}^2$ equals $10^{-6}\\text{ m}^2$ (NOT $10^{-3}\\text{ m}^2$), and $1\\,\\mu\\Omega\\cdot\\text{cm} = 10^{-8}\\,\\Omega\\cdot\\text{m}$.",
          zh: "**電阻率單位換算陷阱：** $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$（不是 $10^{-3}\\text{ m}^2$），且 $1\\,\\mu\\Omega\\cdot\\text{cm} = 10^{-8}\\,\\Omega\\cdot\\text{m}$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 2: Resistive Networks & DC Analysis (Lecture 2)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch2",
      title: {
        en: "Chapter 2: Resistive Networks & DC Analysis",
        zh: "第 2 章：電阻網路與直流分析"
      },
      subtitle: {
        en: "KCL/KVL, Dividers, Nodal & Mesh Analysis, Superposition, Thévenin & Max Power",
        zh: "KCL/KVL、分壓分流、節點與網目分析、疊加定理、戴維寧等效與最大功率轉移"
      },
      concepts: [
        {
          en: "**Kirchhoff's Laws & Dividers:** **KCL** (conservation of charge) states $\\sum i_{\\text{in}} = \\sum i_{\\text{out}}$ at any node; **KVL** (conservation of energy) states $\\sum v = 0$ around any closed loop. For two resistors in series ($R_{\\text{eq}} = R_1 + R_2$), the **Voltage Divider** gives $V_2 = V_s \\frac{R_2}{R_1+R_2}$ (valid ONLY when no load draws current from the tap!). For two resistors in parallel ($R_{\\text{eq}} = \\frac{R_1 R_2}{R_1+R_2}$), the **Current Divider** gives $I_1 = I_s \\frac{R_2}{R_1+R_2}$ (smaller resistor draws larger current).",
          zh: "**基爾霍夫定律與分壓／分流：** **KCL**（電荷守恆）指任一節點流入電流等於流出電流（$\\sum i_{\\text{in}} = \\sum i_{\\text{out}}$）；**KVL**（能量守恆）指任一封閉迴路電壓代數和為零（$\\sum v = 0$）。兩串聯電阻的**分壓公式**為 $V_2 = V_s \\frac{R_2}{R_1+R_2}$（僅在無負載電流分流時成立）；兩並聯電阻的**分流公式**為 $I_1 = I_s \\frac{R_2}{R_1+R_2}$（電阻愈小，分得電流愈大）。"
        },
        {
          en: "**Nodal & Mesh Analysis (Supernodes & Supermeshes):** In **Nodal Analysis**, choose a Ground ($0\\text{ V}$) node and write KCL at every non-reference node. If a voltage source sits between two non-reference nodes $V_a, V_b$, combine them into a **Supernode** (1 combined KCL equation + 1 constraint $V_a - V_b = V_s$). In **Mesh Analysis**, write KVL around each planar mesh; if two meshes share a current source, merge them into a **Supermesh** (1 outer KVL equation + 1 current constraint).",
          zh: "**節點分析與網目分析（超節點與超網目）：** **節點分析**先定接地為 $0\\text{ V}$，再對其餘節點列 KCL；若兩非參考節點間接有電壓源，則合併為**超節點**（一條合併 KCL 加上約束方程 $V_a - V_b = V_s$）。**網目分析**對各獨立網目列 KVL；若兩網目共用電流源，則合併為**超網目**（一條大迴路 KVL 加上電流約束）。"
        },
        {
          en: "**Superposition & Source Transformation:** By linearity, the response (voltage or current) in a circuit with multiple independent sources equals the algebraic sum of responses from each independent source acting alone (set other independent $V \\to$ short, $I \\to$ open; **keep all dependent sources active!**). **Source Transformation** converts $V_s$ in series with $R$ into $I_s = V_s/R$ in parallel with $R$ (valid only for variables external to the transformed block).",
          zh: "**疊加定理與電源轉換：** 依線性性質，多獨立電源電路中任一電氣量（電壓或電流）等於各獨立電源單獨作用時的代數和（將其餘獨立電壓源短路、獨立電流源開路，**受控電源必須保留！**）。**電源轉換**可將串聯 $(V_s, R)$ 互換為並聯 $(I_s = V_s/R, R)$，但僅適用於該區塊外部的電壓電流計算。"
        },
        {
          en: "**Thévenin / Norton Equivalents & Maximum Power Transfer:** Any linear one-port network reduces to $V_{\\text{th}} = V_{\\text{oc}}$ in series with $R_{\\text{th}}$ (or $I_N = I_{\\text{sc}} = V_{\\text{th}}/R_{\\text{th}}$ in parallel with $R_{\\text{th}}$). Without dependent sources, zero all independent sources and simplify resistors for $R_{\\text{th}}$; **with dependent sources**, apply a test source $V_{\\text{test}}$ (or $I_{\\text{test}}$) at the port and compute $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$ (or $R_{\\text{th}} = V_{\\text{oc}}/I_{\\text{sc}}$). A load $R_L$ receives maximum power when $R_L = R_{\\text{th}}$, giving $$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\quad (\\text{at } \\eta = 50\\% \\text{ efficiency}).$$",
          zh: "**戴維寧／諾頓等效與最大功率轉移：** 任何線性單埠網路皆可等效為開路電壓 $V_{\\text{th}} = V_{\\text{oc}}$ 串聯 $R_{\\text{th}}$（或短路電流 $I_N = I_{\\text{sc}}$ 並聯 $R_{\\text{th}}$）。無受控源時，關掉獨立源即可化簡求 $R_{\\text{th}}$；**含受控源時**，需在輸出埠外加測試電源求 $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$。當負載 $R_L = R_{\\text{th}}$ 時達到最大輸出功率：$$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} \\quad (\\text{此時效率 } \\eta = 50\\%)。$$"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 195" role="img" aria-label="Thevenin Equivalent, Dependent Source Test Method, and Maximum Power Curve" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="195" fill="#ffffff"/>
        <!-- Left: Thevenin Equivalent -->
        <rect x="14" y="14" width="256" height="166" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="142" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Thévenin Equivalent + Load R_L</text>
        <rect x="26" y="48" width="140" height="114" rx="6" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="5,3"/>
        <circle cx="58" cy="108" r="18" fill="#fef3c7" stroke="#d97706" stroke-width="2"/>
        <text x="58" y="102" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">+</text>
        <text x="58" y="119" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">−</text>
        <text x="58" y="142" text-anchor="middle" fill="#d97706" font-size="10.5" font-weight="700">V_th</text>
        <polyline points="58,90 58,64 88,64" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="88" y="55" width="46" height="18" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
        <text x="111" y="68" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">R_th</text>
        <line x1="134" y1="64" x2="225" y2="64" stroke="#0f172a" stroke-width="2"/>
        <circle cx="176" cy="64" r="3" fill="#0f172a"/>
        <text x="176" y="56" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">a</text>
        <line x1="58" y1="126" x2="58" y2="152" stroke="#0f172a" stroke-width="2"/>
        <line x1="58" y1="152" x2="225" y2="152" stroke="#0f172a" stroke-width="2"/>
        <circle cx="176" cy="152" r="3" fill="#0f172a"/>
        <text x="176" y="144" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">b</text>
        <!-- Load resistor -->
        <line x1="225" y1="64" x2="225" y2="85" stroke="#0f172a" stroke-width="2"/>
        <rect x="214" y="85" width="22" height="44" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="225" y="111" text-anchor="middle" fill="#2563eb" font-size="10.5" font-weight="700">R_L</text>
        <line x1="225" y1="129" x2="225" y2="152" stroke="#0f172a" stroke-width="2"/>
        <text x="249" y="111" fill="#0d9488" font-size="10" font-weight="700">R_L = R_th</text>

        <!-- Right: Max Power Curve -->
        <rect x="284" y="14" width="262" height="166" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="415" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Power Transferred P_L vs. R_L</text>
        <line x1="316" y1="152" x2="528" y2="152" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr-e2420-ch2)"/>
        <line x1="316" y1="152" x2="316" y2="48" stroke="#0f172a" stroke-width="1.8" marker-end="url(#arr-e2420-ch2)"/>
        <text x="518" y="167" fill="#0f172a" font-size="10.5" font-weight="700">R_L</text>
        <text x="294" y="56" fill="#0f172a" font-size="10.5" font-weight="700">P_L</text>
        <path d="M 316 152 Q 350 62 394 62 Q 445 62 518 124" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <line x1="394" y1="62" x2="394" y2="152" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="316" y1="62" x2="394" y2="62" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="394" cy="62" r="4" fill="#dc2626"/>
        <text x="394" y="167" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">R_th</text>
        <text x="404" y="58" fill="#dc2626" font-size="10" font-weight="700">P_max = V_th²/(4R_th)</text>
        <text x="412" y="140" fill="#0d9488" font-size="9.5" font-weight="700">η = 50% at R_L = R_th</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 2.1: Thévenin equivalent circuit driving load R_L (left) and load power P_L peaking at R_L = R_th with 50% efficiency (right).",
        zh: "圖 2.1：戴維寧等效電路驅動負載 R_L（左）及負載功率在 R_L = R_th 時達最大值的曲線（右，效率為 50%）。"
      },
      methodSteps: [
        {
          en: "**Pick reference & identify supernodes:** Assign the bottom rail (with most connections) as Ground ($0\\text{ V}$). Box any floating voltage source and its two adjacent nodes as a **Supernode**.",
          zh: "**選定接地並辨識超節點：** 將連接最多支路的節點設為 $0\\text{ V}$ 接地；若兩非參考節點間接有電壓源，將其框為**超節點**。"
        },
        {
          en: "**For Thévenin $V_{\\text{th}}$:** Disconnect the load $R_L$ completely and compute open-circuit voltage $V_{ab} = V_a - V_b$ by Nodal/Mesh analysis or Source Transformation.",
          zh: "**求戴維寧電壓 $V_{\\text{th}}$：** 移除負載 $R_L$，利用節點法、網目法或電源轉換計算開路電壓 $V_{ab} = V_a - V_b$。"
        },
        {
          en: "**For Thévenin resistance $R_{\\text{th}}$:** Deactivate independent sources ($V \\to$ short, $I \\to$ open). If NO dependent sources exist, combine $R$s; if a dependent source exists, apply $V_{\\text{test}} = 1\\text{ V}$ at terminals $a\\text{–}b$ and find $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$.",
          zh: "**求戴維寧電阻 $R_{\\text{th}}$：** 關掉所有獨立源（電壓源短路、電流源開路）。無受控源時直接串並聯化簡；若有受控源，則外加 $V_{\\text{test}} = 1\\text{ V}$ 求 $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$。"
        },
        {
          en: "**Max power check:** Set $R_L = R_{\\text{th}}$ and evaluate $P_{\\max} = V_{\\text{th}}^2 / (4R_{\\text{th}})$.",
          zh: "**最大功率計算：** 取 $R_L = R_{\\text{th}}$，代入 $P_{\\max} = V_{\\text{th}}^2 / (4R_{\\text{th}})$。"
        }
      ],
      workedExample: {
        problem: {
          en: "A network contains an independent $12\\text{ V}$ source in series with $R_1 = 4\\,\\Omega$ connected to node $a$. Between node $a$ and ground sits a $12\\,\\Omega$ resistor in parallel with a dependent current source $I_d = 0.25\\,V_a$ pointing downward to ground. Find the Thévenin equivalent $(V_{\\text{th}}, R_{\\text{th}})$ at node $a$–ground, and the maximum power deliverable to a load $R_L$.",
          zh: "某網路包含一個 $12\\text{ V}$ 獨立電壓源串聯 $R_1 = 4\\,\\Omega$ 接至節點 $a$。節點 $a$ 與接地之間並聯一個 $12\\,\\Omega$ 電阻及一個向下流向接地的受控電流源 $I_d = 0.25\\,V_a$。求節點 $a$ 對地的戴維寧等效電路 $(V_{\\text{th}}, R_{\\text{th}})$，以及負載 $R_L$ 可獲得的最大功率。"
        },
        steps: [
          {
            en: "**Step 1 — Open-circuit $V_{\\text{th}}$:** Write KCL at node $a$ (leaving $= 0$): $$\\frac{V_a - 12}{4} + \\frac{V_a}{12} + 0.25\\,V_a = 0.$$ Multiply by $12$: $3(V_a - 12) + V_a + 3V_a = 0 \\implies 7V_a = 36 \\implies V_{\\text{th}} = V_a = \\frac{36}{7} \\approx 5.143\\text{ V}$.",
            zh: "**步驟 1 — 求開路電壓 $V_{\\text{th}}$：** 對節點 $a$ 列 KCL（流出總和為零）：$$\\frac{V_a - 12}{4} + \\frac{V_a}{12} + 0.25\\,V_a = 0.$$ 兩邊同乘 $12$：$3(V_a - 12) + V_a + 3V_a = 0 \\implies 7V_a = 36 \\implies V_{\\text{th}} = \\frac{36}{7} \\approx 5.143\\text{ V}$。"
          },
          {
            en: "**Step 2 — $R_{\\text{th}}$ with dependent source:** Short the $12\\text{ V}$ independent source (keep $I_d = 0.25\\,V_a$ active!) and apply $V_{\\text{test}} = 1\\text{ V}$ at node $a$ ($V_a = 1\\text{ V}$). KCL for test current $I_{\\text{test}}$ entering $a$: $$I_{\\text{test}} = \\frac{1}{4} + \\frac{1}{12} + 0.25(1) = 0.25 + 0.0833 + 0.25 = \\frac{7}{12}\\text{ A}.$$ Thus $R_{\\text{th}} = \\frac{V_{\\text{test}}}{I_{\\text{test}}} = \\frac{12}{7} \\approx 1.714\\,\\Omega$.",
            zh: "**步驟 2 — 含受控源求 $R_{\\text{th}}$：** 將 $12\\text{ V}$ 獨立電源短路（保留 $I_d = 0.25\\,V_a$），在節點 $a$ 外加 $V_{\\text{test}} = 1\\text{ V}$（即 $V_a = 1\\text{ V}$），流入 $a$ 點的測試電流為：$$I_{\\text{test}} = \\frac{1}{4} + \\frac{1}{12} + 0.25(1) = \\frac{7}{12}\\text{ A}.$$ 故 $R_{\\text{th}} = \\frac{V_{\\text{test}}}{I_{\\text{test}}} = \\frac{12}{7} \\approx 1.714\\,\\Omega$。"
          },
          {
            en: "**Step 3 — Max Power:** Choose $R_L = R_{\\text{th}} = \\frac{12}{7}\\,\\Omega$. $$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{(36/7)^2}{4(12/7)} = \\frac{1296/49}{48/7} = \\frac{27}{7} \\approx 3.86\\text{ W}.$$",
            zh: "**步驟 3 — 最大功率：** 取 $R_L = R_{\\text{th}} = \\frac{12}{7}\\,\\Omega$，得 $$P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{(36/7)^2}{4(12/7)} = \\frac{27}{7} \\approx 3.86\\text{ W}。$$"
          }
        ],
        answer: {
          en: "$V_{\\text{th}} = 5.14\\text{ V}$, $R_{\\text{th}} = 1.71\\,\\Omega$, $P_{\\max} = 3.86\\text{ W}$ (at $R_L = 1.71\\,\\Omega$).",
          zh: "$V_{\\text{th}} = 5.14\\text{ V}$，$R_{\\text{th}} = 1.71\\,\\Omega$，$P_{\\max} = 3.86\\text{ W}$（當 $R_L = 1.71\\,\\Omega$）。"
        }
      },
      examTraps: [
        {
          en: "**Never use Superposition for Power:** Power ($P = I^2 R$ or $V^2/R$) is quadratic, not linear! Always sum voltages/currents first, then compute total power once.",
          zh: "**功率不可使用疊加定理：** 功率為電壓或電流的平方（非線性），必須先疊加總電壓或總電流後再計算功率。"
        },
        {
          en: "**Turning off dependent sources by mistake:** Only INDEPENDENT sources are zeroed when finding $R_{\\text{th}}$ or applying superposition; dependent sources MUST remain active!",
          zh: "**誤關受控電源：** 求 $R_{\\text{th}}$ 或使用疊加定理時，只能關閉獨立電源，受控電源必須全程保留。"
        },
        {
          en: "**Three parallel resistors formula error:** $R_1 \\parallel R_2 \\parallel R_3 \\neq \\frac{R_1 R_2 R_3}{R_1+R_2+R_3}$ (wrong units!). Always sum conductances: $\\frac{1}{R_{\\text{eq}}} = \\frac{1}{R_1} + \\frac{1}{R_2} + \\frac{1}{R_3}$.",
          zh: "**三並聯電阻誤用乘積除以總和：** $R_1 \\parallel R_2 \\parallel R_3 \\neq \\frac{R_1 R_2 R_3}{R_1+R_2+R_3}$（因次錯誤），請務必用電導相加 $\\frac{1}{R_{\\text{eq}}} = \\sum \\frac{1}{R_k}$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 3: AC Circuit Analysis (Lecture 3)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch3",
      title: {
        en: "Chapter 3: AC Circuit Analysis",
        zh: "第 3 章：交流電路分析"
      },
      subtitle: {
        en: "Sinusoids, RMS Values, Phasors, Complex Impedances & AC Power",
        zh: "正弦波、有效值（RMS）、相量、複數阻抗與交流功率"
      },
      concepts: [
        {
          en: "**Sinusoidal Waveforms, Frequency & Wavelength:** An AC signal $v(t) = V_p \\cos(\\omega t + \\phi)$ has amplitude (peak) $V_p$, period $T = 1/f$, angular frequency $\\omega = 2\\pi f\\text{ (rad/s)}$, and phase $\\phi$. For electromagnetic waves (e.g., radio/Wi-Fi), speed $c = 3 \\times 10^8\\text{ m/s}$ satisfies $\\lambda = c / f$. In Hong Kong mains ($220\\text{ V}_{\\text{rms}}, 50\\text{ Hz}$), the peak voltage is $V_p = 220\\sqrt{2} \\approx 311\\text{ V}$.",
          zh: "**正弦波形、頻率與波長：** 交流訊號 $v(t) = V_p \\cos(\\omega t + \\phi)$ 具有峰值振幅 $V_p$、週期 $T = 1/f$、角頻率 $\\omega = 2\\pi f\\text{ (rad/s)}$ 及相位 $\\phi$。電磁波傳播速度 $c = 3 \\times 10^8\\text{ m/s}$ 滿足 $\\lambda = c / f$。香港市電為 $220\\text{ V}_{\\text{rms}}, 50\\text{ Hz}$，其峰值電壓為 $V_p = 220\\sqrt{2} \\approx 311\\text{ V}$。"
        },
        {
          en: "**Root-Mean-Square (RMS) Value:** The RMS value is the equivalent DC voltage/current that delivers the same average power to a resistor $R$: $$V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T v^2(t)\\,dt}, \\qquad P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R} = I_{\\text{rms}}^2 R.$$ For **pure sinusoids only**, $V_{\\text{rms}} = \\frac{V_p}{\\sqrt{2}}$. For a symmetric $\\pm V_m$ square wave, $V_{\\text{rms}} = V_m$; for a unipolar $0\\text{ to }V_m$ 50%-duty square wave, $V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}}$.",
          zh: "**均方根（RMS／有效值）：** 有效值代表對電阻 $R$ 產生相同平均功率的等效直流值：$$V_{\\text{rms}} = \\sqrt{\\frac{1}{T}\\int_0^T v^2(t)\\,dt}, \\qquad P_{\\text{avg}} = \\frac{V_{\\text{rms}}^2}{R} = I_{\\text{rms}}^2 R.$$ **僅對正弦波**有 $V_{\\text{rms}} = \\frac{V_p}{\\sqrt{2}}$；若是對稱 $\\pm V_m$ 方波則 $V_{\\text{rms}} = V_m$，若是 $0\\text{ 至 }V_m$ 的 50% 佔空比方波則 $V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}}$。"
        },
        {
          en: "**Phasors & Complex Impedance:** Convert every cosine source $A\\cos(\\omega t + \\theta)$ into phasor $\\mathbf{A} = A\\angle\\theta = A(\\cos\\theta + j\\sin\\theta)$ (converting $\\sin\\alpha = \\cos(\\alpha - 90^\\circ)$ first!). In the phasor domain, derivatives $d/dt \\leftrightarrow j\\omega$, giving element impedances: $$Z_R = R, \\qquad Z_L = j\\omega L, \\qquad Z_C = \\frac{1}{j\\omega C} = \\frac{-j}{\\omega C}.$$ All DC laws (Ohm's, KCL, KVL, Nodal, Thévenin) hold verbatim using complex impedances $Z$.",
          zh: "**相量與複數阻抗：** 先將所有弦波統一化為餘弦形式 $A\\cos(\\omega t + \\theta)$（注意 $\\sin\\alpha = \\cos(\\alpha - 90^\\circ)$），再轉為相量 $\\mathbf{A} = A\\angle\\theta$。在相量域中微分 $d/dt \\leftrightarrow j\\omega$，故元件阻抗為：$$Z_R = R, \\qquad Z_L = j\\omega L, \\qquad Z_C = \\frac{1}{j\\omega C} = \\frac{-j}{\\omega C}.$$ 所有直流電路定理皆可直接沿用複數阻抗 $Z$ 計算。"
        },
        {
          en: "**AC Average Power & Power Factor:** For steady-state $\\mathbf{V} = V_m\\angle\\theta_v$ and $\\mathbf{I} = I_m\\angle\\theta_i$ across a load, average (real) power is $$P_{\\text{avg}} = \\frac{1}{2}V_m I_m\\cos(\\theta_v - \\theta_i) = V_{\\text{rms}} I_{\\text{rms}} \\cos\\theta,$$ where $\\text{PF} = \\cos(\\theta_v - \\theta_i)$. Inductive loads ($Z = R + jX_L$) have **lagging PF** (current lags voltage); capacitive loads ($Z = R - jX_C$) have **leading PF** (current leads voltage).",
          zh: "**交流平均功率與功率因數：** 設負載端電壓相量 $\\mathbf{V} = V_m\\angle\\theta_v$、電流相量 $\\mathbf{I} = I_m\\angle\\theta_i$，則平均（實）功率為 $$P_{\\text{avg}} = \\frac{1}{2}V_m I_m\\cos(\\theta_v - \\theta_i) = V_{\\text{rms}} I_{\\text{rms}} \\cos\\theta,$$ 其中功率因數 $\\text{PF} = \\cos(\\theta_v - \\theta_i)$。電感性負載為**滯後（lagging）**功因（電流滯後電壓），電容性負載為**超前（leading）**功因（電流領先電壓）。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 190" role="img" aria-label="Phasor Domain Impedances and Phase Lead/Lag Diagram" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
          <marker id="arr-e2420-ch3b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
          <marker id="arr-e2420-ch3r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="190" fill="#ffffff"/>
        <!-- Left: Complex Impedance Plane -->
        <rect x="14" y="14" width="256" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="142" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Impedance Plane (Z = R + jX)</text>
        <line x1="50" y1="108" x2="236" y2="108" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr-e2420-ch3)"/>
        <line x1="92" y1="162" x2="92" y2="48" stroke="#0f172a" stroke-width="1.6" marker-end="url(#arr-e2420-ch3)"/>
        <text x="240" y="112" fill="#0f172a" font-size="10.5" font-weight="700">Re (R)</text>
        <text x="98" y="54" fill="#0f172a" font-size="10.5" font-weight="700">+j (X_L)</text>
        <text x="98" y="168" fill="#0f172a" font-size="10.5" font-weight="700">−j (X_C)</text>
        <!-- Vector Z = R + j(wL - 1/wC) -->
        <line x1="92" y1="108" x2="188" y2="62" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-e2420-ch3b)"/>
        <line x1="188" y1="62" x2="188" y2="108" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
        <text x="148" y="76" fill="#2563eb" font-size="10.5" font-weight="700">|Z|∠θ</text>
        <text x="140" y="122" fill="#0f172a" font-size="10" font-weight="700">R</text>
        <text x="194" y="88" fill="#0d9488" font-size="10" font-weight="700">ωL</text>
        <line x1="92" y1="108" x2="176" y2="146" stroke="#dc2626" stroke-width="2" stroke-dasharray="5,3" marker-end="url(#arr-e2420-ch3r)"/>
        <text x="180" y="150" fill="#dc2626" font-size="9.5" font-weight="700">Capacitive (−j/ωC)</text>

        <!-- Right: Time-Domain vs RMS -->
        <rect x="284" y="14" width="262" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="415" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Sinusoid Peak vs. RMS (V_rms = V_p/√2)</text>
        <line x1="306" y1="112" x2="528" y2="112" stroke="#0f172a" stroke-width="1.5"/>
        <line x1="322" y1="164" x2="322" y2="48" stroke="#0f172a" stroke-width="1.5"/>
        <path d="M 322 112 C 344 52, 368 52, 390 112 C 412 172, 436 172, 458 112 C 480 52, 504 52, 524 112" fill="none" stroke="#2563eb" stroke-width="2.5"/>
        <line x1="322" y1="67" x2="524" y2="67" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="322" y1="80" x2="524" y2="80" stroke="#0d9488" stroke-width="2" stroke-dasharray="6,3"/>
        <text x="526" y="65" text-anchor="end" fill="#64748b" font-size="9.5" font-weight="700">V_p (Peak)</text>
        <text x="526" y="77" text-anchor="end" fill="#0d9488" font-size="9.5" font-weight="700">V_rms = 0.707 V_p</text>
        <text x="415" y="170" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Period T = 1/f, ω = 2πf</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 3.1: Complex impedance plane Z = R + jX (left) and sinusoidal peak V_p vs. RMS equivalent V_rms = V_p/√2 (right).",
        zh: "圖 3.1：複數阻抗平面 Z = R + jX（左）及正弦波峰值 V_p 與有效值 V_rms = V_p/√2（右）。"
      },
      methodSteps: [
        {
          en: "**Normalize every source to cosine:** Rewrite any $\\sin(\\omega t + \\alpha)$ as $\\cos(\\omega t + \\alpha - 90^\\circ)$ before extracting phasor $\\mathbf{V} = V_m\\angle\\theta$.",
          zh: "**統一轉換為餘弦函數：** 先利用 $\\sin(\\omega t + \\alpha) = \\cos(\\omega t + \\alpha - 90^\\circ)$ 將正弦轉換為餘弦，再寫出相量 $\\mathbf{V} = V_m\\angle\\theta$。"
        },
        {
          en: "**Compute element impedances at $\\omega$:** Calculate $Z_R = R$, $Z_L = j\\omega L$, and $Z_C = -j/(\\omega C)$ (watch units: $\\text{mH} = 10^{-3}\\text{ H}$, $\\mu\\text{F} = 10^{-6}\\text{ F}$!).",
          zh: "**在角頻率 $\\omega$ 下求各阻抗：** 分別求出 $Z_R = R$、$Z_L = j\\omega L$ 與 $Z_C = -j/(\\omega C)$（注意 $\\text{mH}$ 與 $\\mu\\text{F}$ 數量級）。"
        },
        {
          en: "**Solve phasor circuit:** Apply series/parallel combinations, dividers, or nodal analysis in complex numbers (use rectangular form for addition, polar form for multiplication/division).",
          zh: "**在相量域求解電路：** 使用複數加減（直角座標）與乘除（極座標）進行串並聯、分壓或節點分析。"
        },
        {
          en: "**Return to time domain & compute power:** Map $\\mathbf{I} = I_m\\angle\\phi \\to i(t) = I_m\\cos(\\omega t + \\phi)$, and check $P_{\\text{avg}} = \\frac{1}{2}V_m I_m\\cos(\\theta_v - \\theta_i) = \\frac{1}{2}I_m^2 R$.",
          zh: "**轉回時域並驗證功率：** 由 $\\mathbf{I} = I_m\\angle\\phi$ 寫出 $i(t) = I_m\\cos(\\omega t + \\phi)$，並以 $P_{\\text{avg}} = \\frac{1}{2}V_m I_m\\cos(\\theta_v - \\theta_i) = \\frac{1}{2}I_m^2 R$ 交叉驗證。"
        }
      ],
      workedExample: {
        problem: {
          en: "An AC source $v_s(t) = 25\\sin(2000t + 90^\\circ)\\text{ V}$ drives a series circuit of $R = 40\\,\\Omega$, $L = 35\\text{ mH}$, and $C = 12.5\\,\\mu\\text{F}$. Find the total impedance $Z_{\\text{tot}}$, the steady-state current $i(t)$, and the average power $P_{\\text{avg}}$ dissipated.",
          zh: "交流電源 $v_s(t) = 25\\sin(2000t + 90^\\circ)\\text{ V}$ 驅動一個由 $R = 40\\,\\Omega$、$L = 35\\text{ mH}$ 與 $C = 12.5\\,\\mu\\text{F}$ 組成的串聯電路。求總阻抗 $Z_{\\text{tot}}$、穩態電流 $i(t)$ 及消耗的平均功率 $P_{\\text{avg}}$。"
        },
        steps: [
          {
            en: "**Step 1 — Convert source to cosine phasor:** $\\sin(2000t + 90^\\circ) = \\cos(2000t)$, so $\\mathbf{V}_s = 25\\angle 0^\\circ\\text{ V}$ with $\\omega = 2000\\text{ rad/s}$.",
            zh: "**步驟 1 — 化為餘弦相量：** 因 $\\sin(2000t + 90^\\circ) = \\cos(2000t)$，故 $\\mathbf{V}_s = 25\\angle 0^\\circ\\text{ V}$，角頻率 $\\omega = 2000\\text{ rad/s}$。"
          },
          {
            en: "**Step 2 — Impedances:** $Z_R = 40\\,\\Omega$, $Z_L = j(2000)(0.035) = j70\\,\\Omega$, $Z_C = \\frac{-j}{2000 \\times 12.5\\times 10^{-6}} = \\frac{-j}{0.025} = -j40\\,\\Omega$. Total impedance: $$Z_{\\text{tot}} = 40 + j(70 - 40) = 40 + j30\\,\\Omega = 50\\angle 36.87^\\circ\\,\\Omega.$$",
            zh: "**步驟 2 — 計算阻抗：** $Z_R = 40\\,\\Omega$，$Z_L = j70\\,\\Omega$，$Z_C = \\frac{-j}{2000 \\times 12.5\\times 10^{-6}} = -j40\\,\\Omega$。總阻抗：$$Z_{\\text{tot}} = 40 + j(70 - 40) = 40 + j30\\,\\Omega = 50\\angle 36.87^\\circ\\,\\Omega。$$"
          },
          {
            en: "**Step 3 — Current & Power:** $\\mathbf{I} = \\frac{\\mathbf{V}_s}{Z_{\\text{tot}}} = \\frac{25\\angle 0^\\circ}{50\\angle 36.87^\\circ} = 0.50\\angle -36.87^\\circ\\text{ A}$, giving $i(t) = 0.50\\cos(2000t - 36.87^\\circ)\\text{ A}$. Average power: $P_{\\text{avg}} = \\frac{1}{2}I_m^2 R = \\frac{1}{2}(0.50)^2(40) = 5.00\\text{ W}$ (matching $\\frac{1}{2}(25)(0.50)\\cos 36.87^\\circ = 5.00\\text{ W}$).",
            zh: "**步驟 3 — 電流與功率：** $\\mathbf{I} = \\frac{25\\angle 0^\\circ}{50\\angle 36.87^\\circ} = 0.50\\angle -36.87^\\circ\\text{ A}$，故 $i(t) = 0.50\\cos(2000t - 36.87^\\circ)\\text{ A}$。平均功率 $P_{\\text{avg}} = \\frac{1}{2}(0.50)^2(40) = 5.00\\text{ W}$。"
          }
        ],
        answer: {
          en: "$Z_{\\text{tot}} = 40 + j30\\,\\Omega$ ($50\\angle 36.87^\\circ\\,\\Omega$); $i(t) = 0.50\\cos(2000t - 36.87^\\circ)\\text{ A}$; $P_{\\text{avg}} = 5.00\\text{ W}$ (0.80 lagging).",
          zh: "$Z_{\\text{tot}} = 40 + j30\\,\\Omega$（$50\\angle 36.87^\\circ\\,\\Omega$）；$i(t) = 0.50\\cos(2000t - 36.87^\\circ)\\text{ A}$；$P_{\\text{avg}} = 5.00\\text{ W}$（功率因數 0.80 滯後）。"
        }
      },
      examTraps: [
        {
          en: "**Forgetting the $\\frac{1}{2}$ factor with peak phasors:** $P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos\\theta = \\frac{1}{2} V_m I_m \\cos\\theta$. Never mix peak amplitudes into the RMS formula without dividing by $2$!",
          zh: "**忘記峰值功率的 $\\frac{1}{2}$ 係數：** 用峰值計算平均功率必須乘上 $\\frac{1}{2}$（$P_{\\text{avg}} = \\frac{1}{2} V_m I_m \\cos\\theta$），不可直接以 $V_m I_m$ 相乘。"
        },
        {
          en: "**Using $V_{\\text{rms}} = V_p/\\sqrt{2}$ for non-sinusoids:** That $\\sqrt{2}$ rule holds **only for pure sinusoids**! For square or triangular waves, integrate $v^2(t)$ over one period $T$.",
          zh: "**對非正弦波誤用 $V_p/\\sqrt{2}$：** 除以 $\\sqrt{2}$ 僅適用於純弦波；對任意方波或三角波必須回到均方根積分定義。"
        },
        {
          en: "**Sign of capacitive reactance:** $Z_C = \\frac{1}{j\\omega C} = -\\frac{j}{\\omega C}$ (negative imaginary!), NOT $+j\\omega C$ or $+j/(\\omega C)$.",
          zh: "**電容阻抗正負號錯誤：** $Z_C = \\frac{1}{j\\omega C} = -\\frac{j}{\\omega C}$ 為負虛部，切勿寫成正號。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 4: Operational Amplifiers (Lecture 4)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch4",
      title: {
        en: "Chapter 4: Operational Amplifiers (Op-Amps)",
        zh: "第 4 章：運算放大器（Op-Amp）"
      },
      subtitle: {
        en: "Ideal Op-Amp Golden Rules, Standard Topologies, Cascading & Saturation",
        zh: "理想運算放大器黃金法則、基本放大架構、級聯與飽和限制"
      },
      concepts: [
        {
          en: "**Ideal Op-Amp Model & Golden Rules:** A practical op-amp satisfies $v_o = A_v(v_+ - v_-)$ with $R_i \\to \\infty$, $R_o \\to 0$, and open-loop gain $A_v \\to \\infty$. Therefore: **(1) Zero input currents:** $i_+ = i_- = 0$ always holds. **(2) Virtual short:** whenever **negative feedback** connects $v_{\\text{out}}$ back to the inverting ($-$) terminal and output stays unsaturated, $v_- = v_+$ (if $v_+ = 0$, this is a **virtual ground**).",
          zh: "**理想運放模型與黃金法則：** 理想運放具有 $R_i \\to \\infty$、$R_o \\to 0$ 及開迴路增益 $A_v \\to \\infty$。因此成立兩大黃金法則：**（1）輸入電流為零：** $i_+ = i_- = 0$ 永遠成立；**（2）虛短路：** 只要存在**負回授**（輸出接回反相 $-$ 端）且未飽和，必有 $v_- = v_+$（若 $v_+=0$ 稱為**虛接地**）。"
        },
        {
          en: "**Core Op-Amp Topologies:** Applying KCL at the input nodes ($i_+ = i_- = 0$) yields the four canonical circuits: **(1) Inverting Amplifier:** $v_{\\text{out}} = -\\frac{R_f}{R_{\\text{in}}} v_{\\text{in}}$; **(2) Non-Inverting Amplifier:** $v_{\\text{out}} = \\left(1 + \\frac{R_f}{R_1}\\right) v_{\\text{in}}$; **(3) Voltage Follower (Buffer, $R_f=0, R_1=\\infty$):** $v_{\\text{out}} = v_{\\text{in}}$ (isolates stages); and **(4) Inverting Summer:** $v_{\\text{out}} = -R_f\\left(\\frac{v_1}{R_1} + \\frac{v_2}{R_2} + \\dots\\right)$.",
          zh: "**四大基本放大電路：** 由輸入端 KCL（$i_+ = i_- = 0$）可推導四種標準電路：**（1）反相放大器：** $v_{\\text{out}} = -\\frac{R_f}{R_{\\text{in}}} v_{\\text{in}}$；**（2）非反相放大器：** $v_{\\text{out}} = \\left(1 + \\frac{R_f}{R_1}\\right) v_{\\text{in}}$；**（3）電壓隨耦器（緩衝器，$R_f=0, R_1=\\infty$）：** $v_{\\text{out}} = v_{\\text{in}}$（隔離前後級負載效應）；**（4）反相加法器：** $v_{\\text{out}} = -R_f\\left(\\frac{v_1}{R_1} + \\frac{v_2}{R_2} + \\dots\\right)$。"
        },
        {
          en: "**Difference Amplifier & Cascaded Stages:** A balanced difference amplifier ($R_2/R_1 = R_4/R_3$) yields $v_{\\text{out}} = \\frac{R_2}{R_1}(v_2 - v_1)$. Because an ideal op-amp has **zero output impedance ($R_o = 0$)**, a second stage connected to the output of Stage 1 does **not** load Stage 1—you can compute $v_{o1}$ independently and feed it into Stage 2 ($A_{v,\\text{total}} = A_{v1} \\cdot A_{v2}$).",
          zh: "**差動放大器與多級級聯：** 當電阻比例平衡（$R_2/R_1 = R_4/R_3$）時，差動放大器輸出為 $v_{\\text{out}} = \\frac{R_2}{R_1}(v_2 - v_1)$。由於理想運放輸出阻抗 $R_o = 0$，後級接在前級輸出上**不會產生負載效應**，總增益可直接相乘：$A_{v,\\text{total}} = A_{v1} \\cdot A_{v2}$。"
        },
        {
          en: "**Saturation Rails & Open-Loop Comparators:** Supply rails ($+V_{CC}, -V_{EE}$) bound the output: $-V_{EE} \\le v_{\\text{out}} \\le +V_{CC}$. If the linear formula predicts $|v_{\\text{out}}| > V_{\\text{sat}}$, negative feedback breaks down, **$v_- \\neq v_+$**, and the output clamps at $\\pm V_{\\text{sat}}$. Without negative feedback (open-loop comparator, e.g., inside a 555 timer or flash ADC), $v_{\\text{out}} = +V_{CC}$ if $v_+ > v_-$ and $-V_{EE}$ (or $0\\text{ V}$) if $v_+ < v_-$.",
          zh: "**電源軌飽和與開迴路比較器：** 輸出電壓受供電電源軌限制：$-V_{EE} \\le v_{\\text{out}} \\le +V_{CC}$。若線性公式算出超過電源軌，負回授失效、**$v_- \\neq v_+$**，輸出鉗位於 $\\pm V_{\\text{sat}}$。若無負回授（開迴路比較器，如 555 計時器或快閃式 ADC 內部），當 $v_+ > v_-$ 輸出高電位，反之輸出低電位。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 190" role="img" aria-label="Inverting vs Non-Inverting Op-Amp Configurations and Saturation Transfer Curve" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="190" fill="#ffffff"/>
        <!-- Left: Non-inverting Op-Amp -->
        <rect x="14" y="14" width="270" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="149" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Non-Inverting Amp (v_out = (1 + R_f/R_1) v_in)</text>
        <polygon points="128,58 128,128 194,93" fill="#fef3c7" stroke="#d97706" stroke-width="2.2"/>
        <text x="137" y="82" fill="#0f172a" font-size="13" font-weight="700">+</text>
        <text x="137" y="114" fill="#0f172a" font-size="13" font-weight="700">−</text>
        <!-- + input -->
        <line x1="62" y1="77" x2="128" y2="77" stroke="#0f172a" stroke-width="2"/>
        <text x="26" y="81" fill="#2563eb" font-size="11" font-weight="700">v_in</text>
        <!-- - node & R1 to GND -->
        <line x1="100" y1="109" x2="128" y2="109" stroke="#0f172a" stroke-width="2"/>
        <circle cx="100" cy="109" r="3" fill="#dc2626"/>
        <text x="64" y="103" fill="#dc2626" font-size="9.5" font-weight="700">v_- = v_in</text>
        <line x1="100" y1="109" x2="100" y2="122" stroke="#0f172a" stroke-width="2"/>
        <rect x="90" y="122" width="20" height="32" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <text x="72" y="142" fill="#0f172a" font-size="10" font-weight="700">R_1</text>
        <line x1="100" y1="154" x2="100" y2="164" stroke="#0f172a" stroke-width="2"/>
        <line x1="90" y1="164" x2="110" y2="164" stroke="#0f172a" stroke-width="2"/>
        <line x1="94" y1="168" x2="106" y2="168" stroke="#0f172a" stroke-width="1.6"/>
        <!-- Feedback Rf -->
        <line x1="100" y1="109" x2="100" y2="148" stroke="none"/>
        <polyline points="100,109 100,48 140,48" fill="none" stroke="#0f172a" stroke-width="2"/>
        <rect x="140" y="40" width="44" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <text x="162" y="52" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">R_f</text>
        <polyline points="184,48 214,48 214,93" fill="none" stroke="#0f172a" stroke-width="2"/>
        <circle cx="214" cy="93" r="3" fill="#0f172a"/>
        <line x1="194" y1="93" x2="244" y2="93" stroke="#0f172a" stroke-width="2"/>
        <text x="248" y="97" fill="#2563eb" font-size="11" font-weight="700">v_out</text>

        <!-- Right: Transfer Curve with Saturation -->
        <rect x="298" y="14" width="248" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="422" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Transfer Curve &amp; Rail Clipping</text>
        <line x1="322" y1="110" x2="528" y2="110" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-e2420-ch4)"/>
        <line x1="422" y1="166" x2="422" y2="48" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-e2420-ch4)"/>
        <text x="518" y="124" fill="#0f172a" font-size="10" font-weight="700">v_in</text>
        <text x="428" y="54" fill="#0f172a" font-size="10" font-weight="700">v_out</text>
        <line x1="330" y1="68" x2="516" y2="68" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
        <line x1="330" y1="152" x2="516" y2="152" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="4,3"/>
        <text x="430" y="64" fill="#dc2626" font-size="9.5" font-weight="700">+V_CC (+V_sat)</text>
        <text x="334" y="148" fill="#dc2626" font-size="9.5" font-weight="700">−V_EE (−V_sat)</text>
        <polyline points="334,152 386,152 458,68 514,68" fill="none" stroke="#2563eb" stroke-width="2.6"/>
        <text x="478" y="96" fill="#0d9488" font-size="9.5" font-weight="700">Slope = A_v</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 4.1: Non-inverting op-amp with virtual short v_- = v_+ = v_in (left) and transfer curve clipped at ±V_sat (right).",
        zh: "圖 4.1：具虛短路 v_- = v_+ = v_in 的非反相放大器（左）與受電源軌限制的飽和轉移曲線（右）。"
      },
      methodSteps: [
        {
          en: "**Verify negative feedback:** Check that a resistor/wire connects $v_{\\text{out}}$ to the $-$ terminal. Only then may you assume $v_- = v_+$.",
          zh: "**確認負回授存在：** 檢查輸出端是否透過元件接回反相 $-$ 端，確認後方可套用 $v_- = v_+$。"
        },
        {
          en: "**Find $v_+$ first:** Because $i_+ = 0$, compute $v_+$ using simple voltage division or KCL at the non-inverting network, then set $v_- = v_+$.",
          zh: "**先求 $v_+$ 電位：** 因 $i_+ = 0$，利用分壓或 KCL 算出 $v_+$，再令 $v_- = v_+$。"
        },
        {
          en: "**Write KCL at the $-$ node (NEVER at $v_{\\text{out}}$):** Sum all currents leaving the $-$ terminal (setting $i_- = 0$) and solve for $v_{\\text{out}}$.",
          zh: "**對 $-$ 節點列 KCL（切勿對輸出端列 KCL）：** 利用 $i_- = 0$ 對反相輸入端列節點電流方程，直接解出 $v_{\\text{out}}$。"
        },
        {
          en: "**Check supply rail saturation:** Compare every stage's output (including intermediate stages in a cascade!) against $\\pm V_{\\text{sat}}$.",
          zh: "**檢查各級是否飽和：** 級聯電路中，每一級輸出（包含中間級！）皆須檢查是否超出 $\\pm V_{\\text{sat}}$ 電源軌。"
        }
      ],
      workedExample: {
        problem: {
          en: "An ideal op-amp difference-like circuit has $v_1 = 2.0\\text{ V}$ applied through $R_1 = 10\\text{ k}\\Omega$ to the $-$ terminal, with feedback $R_f = 30\\text{ k}\\Omega$ from $v_{\\text{out}}$ to $-$. Meanwhile, $v_2 = 3.0\\text{ V}$ drives a voltage divider with $R_a = 10\\text{ k}\\Omega$ from $v_2$ to $+$ and $R_b = 20\\text{ k}\\Omega$ from $+$ to ground. Supply rails are $\\pm 12\\text{ V}$. Find $v_{\\text{out}}$.",
          zh: "某理想運放電路中，$v_1 = 2.0\\text{ V}$ 經 $R_1 = 10\\text{ k}\\Omega$ 接至 $-$ 端，回授電阻 $R_f = 30\\text{ k}\\Omega$ 接於輸出與 $-$ 端之間；同時 $v_2 = 3.0\\text{ V}$ 經 $R_a = 10\\text{ k}\\Omega$ 接至 $+$ 端，而 $+$ 端另接 $R_b = 20\\text{ k}\\Omega$ 至接地。電源軌為 $\\pm 12\\text{ V}$，求輸出 $v_{\\text{out}}$。"
        },
        steps: [
          {
            en: "**Step 1 — Find $v_+$ and $v_-$:** With $i_+ = 0$, voltage division at $+$ gives $$v_+ = v_2 \\cdot \\frac{R_b}{R_a + R_b} = 3.0 \\times \\frac{20}{10 + 20} = 2.0\\text{ V}.$$ By negative feedback virtual short, $v_- = v_+ = 2.0\\text{ V}$.",
            zh: "**步驟 1 — 求 $v_+$ 與 $v_-$：** 因 $i_+ = 0$，由分壓得 $v_+ = 3.0 \\times \\frac{20}{10 + 20} = 2.0\\text{ V}$。由負回授虛短路得 $v_- = v_+ = 2.0\\text{ V}$。"
          },
          {
            en: "**Step 2 — KCL at the $-$ node:** $$\\frac{v_- - v_1}{10\\text{ k}\\Omega} + \\frac{v_- - v_{\\text{out}}}{30\\text{ k}\\Omega} = 0 \\implies \\frac{2.0 - 2.0}{10} + \\frac{2.0 - v_{\\text{out}}}{30} = 0 \\implies v_{\\text{out}} = 2.0\\text{ V}.$$ Here $v_- = v_1 = 2.0\\text{ V}$ gives zero current through $R_1$ and $R_f$. If $v_2$ is raised to $6.0\\text{ V}$ ($v_+ = v_- = 4.0\\text{ V}$), KCL yields $\\frac{4.0 - 2.0}{10} + \\frac{4.0 - v_{\\text{out}}}{30} = 0 \\implies v_{\\text{out}} = +10.0\\text{ V}$ (still within the $\\pm 12\\text{ V}$ linear range).",
            zh: "**步驟 2 — 對 $-$ 節點列 KCL：** $$\\frac{v_- - v_1}{10\\text{ k}\\Omega} + \\frac{v_- - v_{\\text{out}}}{30\\text{ k}\\Omega} = 0.$$ 當 $v_1 = 2.0\\text{ V}$、$v_- = 2.0\\text{ V}$ 時，流經 $R_1$ 與 $R_f$ 的電流為零，故 $v_{\\text{out}} = 2.0\\text{ V}$；若將 $v_2$ 提高至 $6.0\\text{ V}$（$v_+ = v_- = 4.0\\text{ V}$），則 $\\frac{4.0 - 2.0}{10} + \\frac{4.0 - v_{\\text{out}}}{30} = 0 \\implies v_{\\text{out}} = +10.0\\text{ V}$（仍位於 $\\pm 12\\text{ V}$ 線性區內）。"
          },
          {
            en: "**Step 3 — Rail Check:** $|v_{\\text{out}}| = 2.0\\text{ V} < 12\\text{ V}$ (linear region confirmed; if $v_2 = 9.0\\text{ V}$, $v_+ = 6.0\\text{ V} \\implies$ ideal $v_{\\text{out}} = 18\\text{ V} > 12\\text{ V}$, clamping to $+12\\text{ V}$).",
            zh: "**步驟 3 — 飽和檢驗：** $|2.0\\text{ V}| < 12\\text{ V}$，確認運作於線性區（若 $v_2 = 9.0\\text{ V}$，理論值 $18\\text{ V}$ 將飽和鉗位於 $+12\\text{ V}$）。"
          }
        ],
        answer: {
          en: "$v_{\\text{out}} = 2.0\\text{ V}$ (linear; for $v_2 = 6.0\\text{ V}$, $v_{\\text{out}} = 10.0\\text{ V}$).",
          zh: "$v_{\\text{out}} = 2.0\\text{ V}$（線性區；若 $v_2 = 6.0\\text{ V}$ 則 $v_{\\text{out}} = 10.0\\text{ V}$）。"
        }
      },
      examTraps: [
        {
          en: "**Writing KCL at the op-amp output node:** You do NOT know the internal output current $i_o$ coming out of the op-amp triangle—NEVER write KCL at $v_{\\text{out}}$!",
          zh: "**對運放輸出端列 KCL：** 運放輸出腳內部流出電流 $i_o$ 未知，絕對不可在輸出節點列 KCL 方程。"
        },
        {
          en: "**Assuming $v_- = v_+$ with positive feedback or open loop:** If feedback goes to $+$ (like a Schmitt trigger) or there is no feedback (comparator), $v_- \\neq v_+$ and the output hits $\\pm V_{\\text{sat}}$!",
          zh: "**正回授或開迴路時誤用虛短路：** 若回授接至 $+$ 端或為開迴路比較器，則 $v_- \\neq v_+$，輸出會直接飽和於 $\\pm V_{\\text{sat}}$。"
        },
        {
          en: "**Checking saturation only at the final stage:** In a 2-stage cascade, if Stage 1 saturates at $\\pm 12\\text{ V}$, Stage 2 amplifies $\\pm 12\\text{ V}$—not the unclipped Stage 1 calculation!",
          zh: "**級聯電路忘記檢查前級飽和：** 若第一級已先飽和在 $\\pm 12\\text{ V}$，第二級輸入的便是 $\\pm 12\\text{ V}$，不可用未限幅的理想值計算。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 5: Transient Analysis & 555 Timer (Lecture 5 + Lec 8 Timer)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch5",
      title: {
        en: "Chapter 5: First-Order RC/RL Transients & 555 Timer",
        zh: "第 5 章：一階 RC/RL 暫態分析與 555 計時器"
      },
      subtitle: {
        en: "Continuity Rules, Universal Step Formula, Multi-Switch & 555 Astable Mode",
        zh: "連續性條件、萬用暫態公式、多段切換與 555 無穩態振盪器"
      },
      concepts: [
        {
          en: "**Capacitor & Inductor Physics and Continuity:** Capacitors store electric field energy $E_C = \\frac{1}{2}Cv_C^2$ with $i_C(t) = C\\frac{dv_C}{dt}$; inductors store magnetic energy $E_L = \\frac{1}{2}Li_L^2$ with $v_L(t) = L\\frac{di_L}{dt}$. Because finite current cannot jump capacitor voltage in zero time (and finite voltage cannot jump inductor current in zero time): $$v_C(0^+) = v_C(0^-), \\qquad i_L(0^+) = i_L(0^-).$$ In **DC steady state**, a capacitor acts as an **open circuit** ($i_C = 0$) and an inductor acts as a **short circuit** ($v_L = 0$).",
          zh: "**電容／電感特性與連續性：** 電容滿足 $i_C(t) = C\\frac{dv_C}{dt}$、電感滿足 $v_L(t) = L\\frac{di_L}{dt}$。由於有限功率下狀態變數不能瞬跳，切換瞬間必滿足：$$v_C(0^+) = v_C(0^-), \\qquad i_L(0^+) = i_L(0^-).$$ 在**直流穩態**下，電容視為**開路**（$i_C=0$），電感視為**短路**（$v_L=0$）。"
        },
        {
          en: "**The Universal First-Order Transient Formula:** For any switching instant $t_0$ and post-switch interval $t \\ge t_0$: $$V_c(t) = V_c(t_0^+) + \\big[V_c(\\infty) - V_c(t_0^+)\\big]\\left(1 - e^{-(t - t_0)/\\tau}\\right) = V_c(\\infty) + \\big[V_c(t_0^+) - V_c(\\infty)\\big]e^{-(t - t_0)/\\tau}.$$ In words: **Present = Initial + (Final − Initial) × Complementary Exponential**. The time constant is $\\tau_{RC} = R_{\\text{th}} C$ or $\\tau_{RL} = L / R_{\\text{th}}$ using the **post-switch** Thévenin resistance seen by $C$ or $L$. By $t = t_0 + 5\\tau$, the transient reaches $>99.3\\%$ of its final value.",
          zh: "**萬用一階暫態響應公式：** 對任一切換時刻 $t_0$ 之後的區間（$t \\ge t_0$）：$$V_c(t) = V_c(t_0^+) + \\big[V_c(\\infty) - V_c(t_0^+)\\big]\\left(1 - e^{-(t - t_0)/\\tau}\\right).$$ 時間常數 $\\tau_{RC} = R_{\\text{th}} C$ 或 $\\tau_{RL} = L / R_{\\text{th}}$，其中 $R_{\\text{th}}$ 必須由**切換後**的電路求得。經過 $5\\tau$ 後，響應已達終值的 $99.3\\%$ 以上。"
        },
        {
          en: "**Capacitor Current $I_c(t)$ & Discontinuities:** While $v_C(t)$ is **always continuous** across switching instants, $i_C(t) = C\\frac{dv_C}{dt}$ **can jump instantaneously**! Using the universal form: $$i_C(t) = \\frac{V_c(\\infty) - V_c(t_0^+)}{R_{\\text{th}}} e^{-(t - t_0)/\\tau} \\quad (t > t_0).$$ Notice that $i_C(t_0^+)$ is simply the initial current driven by the voltage difference $V_{\\text{th}} - v_C(t_0^+)$ divided by $R_{\\text{th}}$.",
          zh: "**電容電流 $I_c(t)$ 與切換跳變：** 雖然電容電壓 $v_C(t)$ 在切換瞬間必連續，但電容電流 $i_C(t) = C\\frac{dv_C}{dt}$ **允許瞬時跳變**：$$i_C(t) = \\frac{V_c(\\infty) - V_c(t_0^+)}{R_{\\text{th}}} e^{-(t - t_0)/\\tau} \\quad (t > t_0).$$ 切換後瞬間電流 $i_C(t_0^+)$ 即由切換後等效電源與初值電壓之差除以 $R_{\\text{th}}$ 決定。"
        },
        {
          en: "**555 Timer Astable Oscillator (Exam Staple):** Inside a 555 timer, a $10\\text{ k}\\Omega\\text{–}10\\text{ k}\\Omega\\text{–}10\\text{ k}\\Omega$ divider sets comparator thresholds at $\\frac{1}{3}V_{cc}$ and $\\frac{2}{3}V_{cc}$ driving an SR latch and discharge switch **SW**. $C$ charges through $R_A + R_B$ for $t_1 = 0.693(R_A + R_B)C$ (output $Q=1$) and discharges through $R_B$ for $t_2 = 0.693 R_B C$ (output $Q=0$). Thus: $$f_s = \\frac{1}{T} = \\frac{1}{0.693\\,C(R_A + 2R_B)}, \\qquad D = \\frac{t_1}{T} = \\frac{R_A + R_B}{R_A + 2R_B} > 50\\%.$$",
          zh: "**555 計時器無穩態振盪（考試重點）：** 555 內部三個 $10\\text{ k}\\Omega$ 電阻分壓產生 $\\frac{1}{3}V_{cc}$ 與 $\\frac{2}{3}V_{cc}$ 門檻。電容經 $R_A + R_B$ 充電（輸出高電位 $t_1 = 0.693(R_A + R_B)C$），並經 $R_B$ 放電（輸出低電位 $t_2 = 0.693 R_B C$）。振盪頻率與佔空比為：$$f_s = \\frac{1}{T} = \\frac{1}{0.693\\,C(R_A + 2R_B)}, \\qquad D = \\frac{t_1}{T} = \\frac{R_A + R_B}{R_A + 2R_B} > 50\\%。$$"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 195" role="img" aria-label="Multi-Interval RC Switching Waveform and 555 Timer Astable Oscillations" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="195" fill="#ffffff"/>
        <!-- Left: Two-stage switching Vc(t) & Ic(t) -->
        <rect x="14" y="12" width="268" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="148" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Switching RC: V_c(t) Continuous, I_c(t) Jumps</text>
        <!-- Vc plot -->
        <line x1="42" y1="96" x2="266" y2="96" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr-e2420-ch5)"/>
        <line x1="42" y1="96" x2="42" y2="38" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr-e2420-ch5)"/>
        <text x="20" y="48" fill="#2563eb" font-size="10" font-weight="700">V_c</text>
        <line x1="142" y1="44" x2="142" y2="168" stroke="#64748b" stroke-width="1.2" stroke-dasharray="4,3"/>
        <text x="142" y="178" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">t_1 (Switch)</text>
        <path d="M 42 96 Q 74 52 142 48" fill="none" stroke="#2563eb" stroke-width="2.4"/>
        <path d="M 142 48 Q 176 88 258 95" fill="none" stroke="#2563eb" stroke-width="2.4"/>
        <!-- Ic plot -->
        <line x1="42" y1="138" x2="266" y2="138" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr-e2420-ch5)"/>
        <line x1="42" y1="168" x2="42" y2="106" stroke="#0f172a" stroke-width="1.3"/>
        <text x="20" y="118" fill="#0d9488" font-size="10" font-weight="700">I_c</text>
        <path d="M 42 110 Q 74 126 142 132" fill="none" stroke="#0d9488" stroke-width="2.2"/>
        <line x1="142" y1="132" x2="142" y2="164" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="2,2"/>
        <path d="M 142 164 Q 176 143 258 139" fill="none" stroke="#0d9488" stroke-width="2.2"/>
        <text x="148" y="164" fill="#dc2626" font-size="9" font-weight="700">Jump at t_1!</text>

        <!-- Right: 555 Timer Waveforms -->
        <rect x="296" y="12" width="250" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="421" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">555 Timer Astable Waveforms</text>
        <line x1="324" y1="108" x2="532" y2="108" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr-e2420-ch5)"/>
        <line x1="324" y1="108" x2="324" y2="40" stroke="#0f172a" stroke-width="1.3"/>
        <line x1="324" y1="56" x2="522" y2="56" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,3"/>
        <line x1="324" y1="86" x2="522" y2="86" stroke="#0d9488" stroke-width="1.1" stroke-dasharray="3,3"/>
        <text x="301" y="60" fill="#dc2626" font-size="9.5" font-weight="700">2/3V</text>
        <text x="301" y="90" fill="#0d9488" font-size="9.5" font-weight="700">1/3V</text>
        <path d="M 324 86 Q 354 64 384 56 Q 402 74 420 86 Q 450 64 480 56 Q 498 74 516 86" fill="none" stroke="#2563eb" stroke-width="2.3"/>
        <text x="404" y="48" fill="#2563eb" font-size="9.5" font-weight="700">t_1</text>
        <text x="498" y="48" fill="#64748b" font-size="9.5" font-weight="700">t_2</text>
        <!-- Output Q -->
        <line x1="324" y1="164" x2="532" y2="164" stroke="#0f172a" stroke-width="1.3" marker-end="url(#arr-e2420-ch5)"/>
        <text x="304" y="142" fill="#d97706" font-size="10.5" font-weight="700">Q</text>
        <polyline points="324,132 384,132 384,164 420,164 420,132 480,132 480,164 516,164" fill="none" stroke="#d97706" stroke-width="2.3"/>
        <text x="354" y="176" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">t_1 (Charge)</text>
        <text x="450" y="176" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">t_2 (Discharge)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 5.1: Multi-interval RC switching where V_c(t) stays continuous while I_c(t) jumps (left), and 555 timer astable V_c(t) & Q(t) waveforms (right).",
        zh: "圖 5.1：多段切換 RC 電路之連續電容電壓與跳變電容電流（左），以及 555 計時器無穩態輸出波形（右）。"
      },
      methodSteps: [
        {
          en: "**Split timeline at every switch event:** Analyze each interval $[t_k, t_{k+1})$ sequentially; the ending voltage $V_c(t_{k+1}^-)$ becomes the initial voltage $V_c(t_{k+1}^+)$ of the next interval.",
          zh: "**依切換時刻分段：** 依序分析每個區間 $[t_k, t_{k+1})$，前一段結束時的電容電壓 $V_c(t_{k+1}^-)$ 即為下一段的初始值 $V_c(t_{k+1}^+)$。"
        },
        {
          en: "**Find post-switch $V_c(\\infty)$ and $R_{\\text{th}}$:** Replace $C$ with an open circuit to find $V_c(\\infty)$; zero independent sources in the post-switch circuit to find $R_{\\text{th}}$ across $C$ (combine series/parallel capacitors into $C_{\\text{eq}}$ first if needed!).",
          zh: "**求切換後的 $V_c(\\infty)$ 與 $R_{\\text{th}}$：** 將電容視為開路求穩態值 $V_c(\\infty)$；關掉獨立源求電容兩端的 $R_{\\text{th}}$（若有多個電容，先化簡為 $C_{\\text{eq}}$）。"
        },
        {
          en: "**Evaluate both $V_c(t)$ and $I_c(t)$:** Always use the shifted time $(t - t_k)$ in $e^{-(t - t_k)/\\tau_k}$ for interval $k$ starting at $t_k$.",
          zh: "**代入平移時間 $(t - t_k)$：** 在第 $k$ 段區間內，指數項務必寫為 $e^{-(t - t_k)/\\tau_k}$。"
        },
        {
          en: "**555 Timer check:** Verify $D = \\frac{R_A + R_B}{R_A + 2R_B}$ is strictly $> 50\\%$ (impossible to get $D \\le 50\\%$ in standard astable configuration without a bypass diode).",
          zh: "**555 佔空比檢驗：** 標準無穩態接法中 $D = \\frac{R_A + R_B}{R_A + 2R_B}$ 必定嚴格大於 $50\\%$。"
        }
      ],
      workedExample: {
        problem: {
          en: "An initially uncharged capacitor $C = 4\\,\\mu\\text{F}$ is connected at $t = 0$ to a $10\\text{ V}$ source through $R_1 = 5\\text{ k}\\Omega$. At $t_1 = 20\\text{ ms}$, a switch disconnects the $10\\text{ V}$ source and connects the capacitor across $R_2 = 10\\text{ k}\\Omega$ to ground. Find $V_c(t)$ and $I_c(t)$ at $t = 40\\text{ ms}$.",
          zh: "一個初始未充電的電容 $C = 4\\,\\mu\\text{F}$ 於 $t = 0$ 經 $R_1 = 5\\text{ k}\\Omega$ 接至 $10\\text{ V}$ 電源；在 $t_1 = 20\\text{ ms}$ 時開關切斷電源並將電容改接至 $R_2 = 10\\text{ k}\\Omega$ 對地放電。求 $t = 40\\text{ ms}$ 時的 $V_c(t)$ 與 $I_c(t)$。"
        },
        steps: [
          {
            en: "**Interval 1 ($0 \\le t < 20\\text{ ms}$):** $V_c(0^+) = 0\\text{ V}$, $V_c(\\infty) = 10\\text{ V}$, $\\tau_1 = R_1 C = 5\\text{ k}\\Omega \\times 4\\,\\mu\\text{F} = 20\\text{ ms}$. At $t = 20\\text{ ms} = 1\\tau_1$: $$V_c(20\\text{ ms}) = 10(1 - e^{-1}) = 10(0.6321) = 6.321\\text{ V}.$$",
            zh: "**區間 1（$0 \\le t < 20\\text{ ms}$）：** $V_c(0^+) = 0\\text{ V}$，$V_c(\\infty) = 10\\text{ V}$，$\\tau_1 = 5\\text{ k}\\Omega \\times 4\\,\\mu\\text{F} = 20\\text{ ms}$。在 $t = 20\\text{ ms} = 1\\tau_1$ 時：$V_c(20\\text{ ms}) = 10(1 - e^{-1}) = 6.321\\text{ V}$。"
          },
          {
            en: "**Interval 2 ($t \\ge 20\\text{ ms}$):** By continuity, $V_c(20^+) = 6.321\\text{ V}$. Now $V_c(\\infty) = 0\\text{ V}$ and $\\tau_2 = R_2 C = 10\\text{ k}\\Omega \\times 4\\,\\mu\\text{F} = 40\\text{ ms}$. Thus for $t \\ge 20\\text{ ms}$: $$V_c(t) = 6.321\\,e^{-(t - 20\\text{ ms})/40\\text{ ms}}\\text{ V}.$$",
            zh: "**區間 2（$t \\ge 20\\text{ ms}$）：** 由連續性得 $V_c(20^+) = 6.321\\text{ V}$，終值 $V_c(\\infty) = 0\\text{ V}$，$\\tau_2 = 10\\text{ k}\\Omega \\times 4\\,\\mu\\text{F} = 40\\text{ ms}$。故 $V_c(t) = 6.321\\,e^{-(t - 20\\text{ ms})/40\\text{ ms}}\\text{ V}$。"
          },
          {
            en: "**Evaluate at $t = 40\\text{ ms}$:** Elapsed time $t - 20\\text{ ms} = 20\\text{ ms} = 0.5\\tau_2$. $$V_c(40\\text{ ms}) = 6.321\\,e^{-0.5} = 6.321(0.6065) = 3.83\\text{ V},$$ $$I_c(40\\text{ ms}) = C\\frac{dv_C}{dt} = \\frac{0 - V_c(40\\text{ ms})}{R_2} = -\\frac{3.834}{10\\text{ k}\\Omega} = -0.383\\text{ mA}.$$",
            zh: "**代入 $t = 40\\text{ ms}$：** 經過時間為 $20\\text{ ms} = 0.5\\tau_2$，得 $V_c(40\\text{ ms}) = 6.321\\,e^{-0.5} = 3.83\\text{ V}$，$I_c(40\\text{ ms}) = -\\frac{3.834}{10\\text{ k}\\Omega} = -0.383\\text{ mA}$。"
          }
        ],
        answer: {
          en: "$V_c(40\\text{ ms}) = 3.83\\text{ V}$, $I_c(40\\text{ ms}) = -0.383\\text{ mA}$.",
          zh: "電容電壓與電流：$V_c(40\\text{ ms}) = 3.83\\text{ V}$，$I_c(40\\text{ ms}) = -0.383\\text{ mA}$（放電階段）。"
        }
      },
      examTraps: [
        {
          en: "**Forgetting to shift $t$ in Interval 2:** Writing $e^{-t/\\tau_2}$ instead of $e^{-(t - t_1)/\\tau_2}$ is the #1 error in multi-switch transient problems!",
          zh: "**第二區間忘記減去切換時刻 $t_1$：** 必須寫成 $e^{-(t - t_1)/\\tau_2}$，不可直接寫 $e^{-t/\\tau_2}$。"
        },
        {
          en: "**Combining capacitors backwards:** Parallel capacitors ADD ($C_{\\text{eq}} = C_1 + C_2$), whereas series capacitors follow $\\frac{1}{C_{\\text{eq}}} = \\frac{1}{C_1} + \\frac{1}{C_2}$—opposite to resistors!",
          zh: "**電容串並聯公式記反：** 電容並聯相加（$C_1+C_2$）、串聯倒數相加（$\\frac{1}{C_1}+\\frac{1}{C_2}$），恰好與電阻相反。"
        },
        {
          en: "**Omitting the minus sign on discharging current:** With reference arrow into the $+$ terminal of $C$, discharging makes $dv_C/dt < 0$, so $I_c(t) < 0$!",
          zh: "**放電電流漏寫負號：** 電流參考方向流入電容正端時，放電階段 $dv_C/dt < 0$，故 $I_c(t)$ 必為負值。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 6: Number Systems & Binary Arithmetic (Lecture 6)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch6",
      title: {
        en: "Chapter 6: Number Systems & Binary Arithmetic",
        zh: "第 6 章：數字系統與二進位運算"
      },
      subtitle: {
        en: "Base-2/8/10/16 Conversions, 1's & 2's Complement, Overflow & ADC/DAC",
        zh: "二／八／十／十六進位轉換、1 補數與 2 補數、溢位判斷與 ADC/DAC"
      },
      concepts: [
        {
          en: "**Positional Base Conversions (Integer & Fractional):** Any base-$r$ number $(d_k\\dots d_0 . d_{-1}d_{-2})_r$ equals $\\sum d_i r^i$. To convert Decimal to Binary/Octal/Hex: divide the **integer part** repeatedly by $r$ (read remainders bottom-to-top, MSB $\\to$ LSB), and multiply the **fractional part** repeatedly by $r$ (read integer carries top-to-bottom). Directly convert between Binary and Octal by grouping **3 bits** ($8=2^3$), and between Binary and Hex by grouping **4 bits** ($16=2^4$, 0–9 and A–F).",
          zh: "**進位制轉換（整數與小數）：** 十進位轉 $r$ 進位時，**整數部分**連除以 $r$ 取餘數由下往上讀（MSB 至 LSB）；**小數部分**連乘以 $r$ 取整數進位由上往下讀。二進位與八進位直接以 **3 位一組**互換，與十六進位則以 **4 位一組**（0–9、A–F）直接互換。"
        },
        {
          en: "**1's & 2's Complement Signed Representation:** For an $n$-bit positive integer $A$ (MSB $= 0$): **1's complement** inverts every bit ($\\overline{A} = (2^n - 1) - A$, has both $+0$ and $-0$); **2's complement** adds $1$ to 1's complement ($2^n - A$). An $n$-bit 2's complement system has a unique zero ($000\\dots 0$) and covers the asymmetric range $$\\big[-2^{n-1}, \\; +2^{n-1} - 1\\big] \\quad (\\text{e.g., 8-bit: } -128 \\text{ to } +127).$$",
          zh: "**1 補數與 2 補數有號數表示：** 對 $n$ 位元正整數 $A$（MSB $= 0$），**1 補數**為逐位反相（存在 $+0$ 與 $-0$）；**2 補數**為反相後加 $1$（即 $2^n - A$）。$n$ 位元 2 補數只有單一零（$000\\dots 0$），可表示範圍為 $$\\big[-2^{n-1}, \\; +2^{n-1} - 1\\big] \\quad (\\text{例如 8 位元為 } -128 \\text{ 至 } +127)。$$"
        },
        {
          en: "**2's Complement Subtraction & Signed Overflow:** Subtraction $A - B$ is executed as $A + (\\text{2's comp of } B)$, discarding any carry-out past the $n$-th bit. **Signed Overflow** occurs if and only if adding two **same-sign** numbers produces a result of the **opposite sign** (equivalently, $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$). Adding a positive and a negative number can NEVER overflow!",
          zh: "**2 補數減法與溢位判斷：** 減法 $A - B$ 轉化為 $A + (-B)_{\\text{2's}}$，超出第 $n$ 位的進位直接捨棄。**有號數溢位（Overflow）**發生於「兩同號數相加卻得到異號結果」（等價於最高位進位 $C_{\\text{in}} \\neq C_{\\text{out}}$）。正數與負數相加絕不會溢位。"
        },
        {
          en: "**Flash ADC & Weighted-Resistor DAC:** An $n$-bit **Flash ADC** uses $2^n - 1$ comparators in parallel to quantize $V_{\\text{in}}$ in a single clock cycle (e.g., 2-bit needs 3 comparators). A **4-bit Weighted-Resistor DAC** uses an inverting op-amp summer with resistors $2R, 4R, 8R, 16R$ yielding $$V_o = \\left(\\frac{b_3}{2} + \\frac{b_2}{4} + \\frac{b_1}{8} + \\frac{b_0}{16}\\right) V_{\\text{ref}}.$$",
          zh: "**快閃式 ADC 與加權電阻 DAC：** $n$ 位元**快閃式 ADC** 需使用 $2^n - 1$ 個並聯比較器於單一週期完成轉換（2 位元需 3 個比較器）。**4 位元加權電阻 DAC** 以反相加法器搭配 $2R, 4R, 8R, 16R$ 電阻，輸出為 $$V_o = \\left(\\frac{b_3}{2} + \\frac{b_2}{4} + \\frac{b_1}{8} + \\frac{b_0}{16}\\right) V_{\\text{ref}}。$$"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 190" role="img" aria-label="Binary Octal Hex Grouping and 8-Bit 2s Complement Overflow Rule" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="190" fill="#ffffff"/>
        <!-- Left: Grouping from binary point -->
        <rect x="14" y="14" width="268" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="148" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Bit Grouping Around Binary Point</text>
        <text x="148" y="58" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">1011 1110 . 1010</text>
        <!-- Hex boxes -->
        <rect x="78" y="68" width="40" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="98" y="83" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">B</text>
        <rect x="122" y="68" width="40" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="142" y="83" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">E</text>
        <text x="171" y="83" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">.</text>
        <rect x="179" y="68" width="40" height="22" rx="4" fill="#eff6ff" stroke="#2563eb" stroke-width="1.5"/>
        <text x="199" y="83" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">A</text>
        <text x="148" y="106" text-anchor="middle" fill="#2563eb" font-size="10" font-weight="700">4-bit groups → (BE.A)₁₆</text>

        <!-- Octal pad note -->
        <text x="148" y="130" text-anchor="middle" fill="#0f172a" font-size="11" font-family="monospace" font-weight="700">010 111 110 . 101 000</text>
        <text x="148" y="150" text-anchor="middle" fill="#0d9488" font-size="10.5" font-weight="700">3-bit groups (pad 0s outward) → (276.50)₈</text>
        <text x="148" y="167" text-anchor="middle" fill="#64748b" font-size="9.5">Group outward from the "." point!</text>

        <!-- Right: 2s Complement Overflow -->
        <rect x="296" y="14" width="250" height="162" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="421" y="34" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">2's Complement Overflow Rule</text>
        <rect x="310" y="48" width="222" height="50" rx="6" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.3"/>
        <text x="421" y="66" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Negate A: Invert bits + 1</text>
        <text x="421" y="84" text-anchor="middle" fill="#0d9488" font-size="10" font-weight="700">Shortcut: copy from LSB up to first 1, flip left</text>
        <rect x="310" y="108" width="222" height="56" rx="6" fill="#fef2f2" stroke="#dc2626" stroke-width="1.3"/>
        <text x="421" y="126" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">Overflow iff Same Sign → Opposite Sign</text>
        <text x="421" y="142" text-anchor="middle" fill="#0f172a" font-size="10">(+) + (+) = (−)  OR  (−) + (−) = (+)</text>
        <text x="421" y="157" text-anchor="middle" fill="#64748b" font-size="9.5">Equivalently: C_in(MSB) ≠ C_out(MSB)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 6.1: Outward 4-bit/3-bit grouping around the radix point (left) and 2's complement negation & overflow detection rules (right).",
        zh: "圖 6.1：從小數點向兩側分組轉十六進位／八進位（左），以及 2 補數取負與溢位判斷準則（右）。"
      },
      methodSteps: [
        {
          en: "**Convert via Binary as a bridge:** For Octal $\\leftrightarrow$ Hex, always convert Octal $\\to$ Binary (3-bit groups) $\\to$ Hex (4-bit groups), padding zeros on the left of the integer and right of the fraction.",
          zh: "**以二進位作橋樑：** 八進位與十六進位互換時，先轉為二進位（3 位一組），再從小數點向兩側補零並以 4 位一組轉十六進位。"
        },
        {
          en: "**Fix bit-width $n$ before 2's complement:** Pad positive numbers with leading $0$s up to $n$ bits first, then invert all $n$ bits and add $1$.",
          zh: "**先對齊位元數 $n$ 再取補數：** 正數必須先在左側補滿 $0$ 至 $n$ 位元，再全部反相並加 $1$。"
        },
        {
          en: "**Check octal/hex carries carefully:** In base-8 addition/subtraction, borrow/carry is $8$; in base-16, borrow/carry is $16$ (never $10$!).",
          zh: "**注意八／十六進位借位基數：** 八進位進位／借位為 $8$，十六進位為 $16$，切勿習慣性用十進位的 $10$。"
        },
        {
          en: "**Verify overflow by range AND MSB:** Confirm both ways: (1) true decimal sum outside $[-2^{n-1}, 2^{n-1}-1]$, and (2) same-sign operands gave an opposite-sign MSB.",
          zh: "**雙重驗證溢位：** 同時檢查（1）十進位真實和是否超出 $[-2^{n-1}, 2^{n-1}-1]$，與（2）同號相加是否得出異號最高位。"
        }
      ],
      workedExample: {
        problem: {
          en: "(a) Subtract $(1\\text{B}42)_{16} - (8\\text{E}5)_{16}$. (b) Perform $(-54)_{10} - (+85)_{10}$ using 8-bit 2's complement arithmetic and determine whether signed overflow occurs.",
          zh: "（a）計算十六進位減法 $(1\\text{B}42)_{16} - (8\\text{E}5)_{16}$；（b）使用 8 位元 2 補數運算計算 $(-54)_{10} - (+85)_{10}$，並判斷是否發生有號數溢位。"
        },
        steps: [
          {
            en: "**(a) Hex subtraction (base-16 borrows):** Units column: $2 - 5$ borrows $16$ from $4 \\to 3$, giving $(16+2) - 5 = 13 = \\text{D}$; $16^1$ column: $3 - \\text{E}$ borrows $16$ from $\\text{B} \\to \\text{A}$, giving $(16+3) - 14 = 5$; $16^2$ column: $\\text{A} - 8 = 10 - 8 = 2$; $16^3$ column: $1 - 0 = 1$. Result: $(125\\text{D})_{16}$.",
            zh: "**（a）十六進位減法（借位為 16）：** 個位 $2 - 5$ 向十位借 $16$（$4 \\to 3$），得 $(16+2) - 5 = 13 = \\text{D}$；$16^1$ 位 $3 - \\text{E}$ 向高位借 $16$（$\\text{B} \\to \\text{A}$），得 $(16+3) - 14 = 5$；$16^2$ 位 $\\text{A} - 8 = 10 - 8 = 2$；最高位為 $1$。結果：$(125\\text{D})_{16}$。"
          },
          {
            en: "**(b) 8-bit 2's complement representation:** $+54 = 0011\\,0110_2 \\implies -54 = 1100\\,1010_2$. $+85 = 0101\\,0101_2 \\implies -85 = 1010\\,1011_2$.",
            zh: "**（b）8 位元 2 補數編碼：** $+54 = 0011\\,0110_2 \\implies -54 = 1100\\,1010_2$；$+85 = 0101\\,0101_2 \\implies -85 = 1010\\,1011_2$。"
          },
          {
            en: "**Add $(-54) + (-85)$:** $1100\\,1010 + 1010\\,1011 = (1)\\,0111\\,0101$. Carry-out is discarded, leaving $0111\\,0101_2$ ($+117$). Because adding two negative numbers ($\\text{MSB} = 1$) yielded a positive MSB ($0$)—and true sum $-139 < -128$—**signed overflow OCCURRED**!",
            zh: "**相加運算：** $1100\\,1010 + 1010\\,1011 = (1)\\,0111\\,0101$。捨棄進位後結果為 $0111\\,0101_2$（$+117$）。兩個負數相加卻得出正號結果（且 $-139 < -128$），故**發生有號數溢位**！"
          }
        ],
        answer: {
          en: "(a) $(125\\text{D})_{16}$; (b) $0111\\,0101_2$ with **signed overflow** (true sum $-139$ outside $[-128, +127]$).",
          zh: "（a）$(125\\text{D})_{16}$；（b）$0111\\,0101_2$，**發生有號數溢位**（真實和 $-139$ 超出 $[-128, +127]$）。"
        }
      },
      examTraps: [
        {
          en: "**Padding fraction bits on the wrong side:** $(0.101)_2$ in Hex is $0.1010_2 = (0.\\text{A})_{16}$, NOT $0.0101_2 = (0.5)_{16}$! Always pad zeros to the **right** of fractional bits.",
          zh: "**小數分組補零方向錯誤：** 小數部分必須向**右側**補零，$(0.101)_2 = (0.1010)_2 = (0.\\text{A})_{16}$，而非 $(0.5)_{16}$。"
        },
        {
          en: "**Confusing carry-out with overflow:** A carry-out $1$ in 2's complement (e.g., $(-3) + (+5) = +2$) is NORMAL and discarded—overflow depends on $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$, not carry-out alone!",
          zh: "**將進位（Carry-out）誤當成溢位（Overflow）：** 2 補數相加產生進位 $1$ 時常為正常結果（直接捨棄），溢位必須看正負號是否異常或 $C_{\\text{in}}(\\text{MSB}) \\neq C_{\\text{out}}(\\text{MSB})$。"
        },
        {
          en: "**Subtracting in base-8/16 using base-10 borrow:** Borrowing from the next column adds $8$ in octal and $16$ in hex, never $10$.",
          zh: "**借位時誤加 10：** 八進位借一當 $8$，十六進位借一當 $16$，千萬別當作 $10$。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 7: Boolean Algebra, K-Maps & Combinational Logic (Lecture 7)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch7",
      title: {
        en: "Chapter 7: Boolean Algebra, K-Maps & Combinational Logic",
        zh: "第 7 章：布林代數、卡諾圖與組合邏輯設計"
      },
      subtitle: {
        en: "Laws, De Morgan NAND/NOR Synthesis, Gray-Code K-Maps, Adders, 7-Seg & MUX",
        zh: "布林定律、笛摩根全 NAND 實作、卡諾圖化簡、加法器、七段顯示器與多工器"
      },
      concepts: [
        {
          en: "**Essential Boolean Laws & De Morgan's Theorem:** Beyond Commutative, Associative, and Distributive laws (note $A + BC = (A+B)(A+C)$!), memorize **Absorption** ($A + AB = A$, $A + \\overline{A}B = A + B$) and **De Morgan's Laws**: $$\\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}.$$ Both NAND and NOR are **universal gates**: tying inputs together forms a NOT gate, and bubble-pushing converts any two-level AND-OR (SOP) circuit directly into NAND-NAND.",
          zh: "**核心布林定律與笛摩根定理：** 除交換、結合與分配律（注意 $A + BC = (A+B)(A+C)$！）外，必背**吸收律**（$A + AB = A$、$A + \\overline{A}B = A + B$）與**笛摩根定理**：$$\\overline{A + B} = \\overline{A}\\cdot\\overline{B}, \\qquad \\overline{A \\cdot B} = \\overline{A} + \\overline{B}.$$ NAND 與 NOR 皆為**萬用閘**，利用推泡法可將兩級 AND-OR（SOP）直接轉為全 NAND 閘電路。"
        },
        {
          en: "**Gray-Code K-Maps & Don't Cares ($X$):** K-map axes MUST follow Gray code ($00, 01, 11, 10$) so adjacent cells (including top↔bottom, left↔right, and 4 corners!) differ by 1 bit. Form largest power-of-2 rectangles ($1, 2, 4, 8, 16$) covering every $1$ (diagonal groups are illegal). Include $X$ (don't care) cells ONLY when they enlarge a group of $1$s—never circle a group of $X$s alone.",
          zh: "**格雷碼卡諾圖與隨意項（Don't Care $X$）：** 座標軸必須依格雷碼 $00, 01, 11, 10$ 排列，使相鄰格（含上下邊界、左右邊界與四角）僅差 1 位元。只能圈選 $2^k$ 大小的矩形（禁圈對角線），可利用 $X$ 擴大圈選，但絕不可單獨圈 $X$。"
        },
        {
          en: "**Adders & Decoders / 7-Segment Drivers:** A **Half Adder** computes $S = A \\oplus B$ and $C_o = AB$. A **Full Adder** adds three bits $(A, B, C_i)$: $$S = A \\oplus B \\oplus C_i, \\qquad C_o = AB + AC_i + BC_i = AB + C_i(A \\oplus B).$$ A **7-Segment Display Driver** maps 4-bit hex input $h_3 h_2 h_1 h_0$ (0–9, A, b, c, d, E, F) to 7 segment outputs **a–g**, each minimized by its own 4-variable K-map.",
          zh: "**加法器、解碼器與七段顯示器驅動：** **半加器**為 $S = A \\oplus B$、$C_o = AB$；**全加器**處理三輸入 $(A, B, C_i)$：$$S = A \\oplus B \\oplus C_i, \\qquad C_o = AB + AC_i + BC_i = AB + C_i(A \\oplus B).$$ **七段顯示器**將 4 位元十六進位輸入映射至 **a–g** 七筆畫，每一筆畫皆可用四變數卡諾圖化簡。"
        },
        {
          en: "**Multiplexers (MUX) as Universal Logic Synthesizers:** A $2^n:1$ MUX selects one of $2^n$ data inputs $I_0\\dots I_{2^n-1}$ using $n$ select lines. An $n$-variable function $F$ can be realized by a smaller **$2^{n-1}:1$ MUX**: connect $n-1$ variables to select lines and express each data input $I_k$ in terms of the remaining variable $V$ as $0, 1, V,$ or $\\overline{V}$ (Shannon expansion). Larger functions can also cascade two $4:1$ MUXes into one $2:1$ MUX!",
          zh: "**多工器（MUX）通用邏輯合成：** $2^n:1$ 多工器依 $n$ 條選擇線輸出對應資料腳。任何 $n$ 變數邏輯函數皆可用一顆 **$2^{n-1}:1$ 多工器**實現：將 $n-1$ 個變數接至選擇線，並將各組的剩餘變數表現為 $0, 1, V$ 或 $\\overline{V}$；四變數函數亦可用兩顆 $4:1$ MUX 加一顆 $2:1$ MUX 級聯合成。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 195" role="img" aria-label="4-Variable K-Map Wrap-Around Grouping and 4-to-1 MUX Logic Synthesis" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="195" fill="#ffffff"/>
        <!-- Left: 4-var K-map with Gray Code & Don't Care -->
        <rect x="14" y="12" width="272" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="150" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">4-Var K-Map (Gray Code 00-01-11-10)</text>
        <text x="36" y="52" fill="#0f172a" font-size="10" font-weight="700">AB / CD</text>
        <text x="98" y="52" text-anchor="middle" fill="#0f172a" font-size="10" font-family="monospace">00</text>
        <text x="136" y="52" text-anchor="middle" fill="#0f172a" font-size="10" font-family="monospace">01</text>
        <text x="174" y="52" text-anchor="middle" fill="#0f172a" font-size="10" font-family="monospace">11</text>
        <text x="212" y="52" text-anchor="middle" fill="#0f172a" font-size="10" font-family="monospace">10</text>
        <text x="64" y="76" text-anchor="end" fill="#0f172a" font-size="10" font-family="monospace">00</text>
        <text x="64" y="102" text-anchor="end" fill="#0f172a" font-size="10" font-family="monospace">01</text>
        <text x="64" y="128" text-anchor="end" fill="#0f172a" font-size="10" font-family="monospace">11</text>
        <text x="64" y="154" text-anchor="end" fill="#0f172a" font-size="10" font-family="monospace">10</text>
        <rect x="79" y="58" width="152" height="104" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="117" y1="58" x2="117" y2="162" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="155" y1="58" x2="155" y2="162" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="193" y1="58" x2="193" y2="162" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="79" y1="84" x2="231" y2="84" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="79" y1="110" x2="231" y2="110" stroke="#cbd5e1" stroke-width="1"/>
        <line x1="79" y1="136" x2="231" y2="136" stroke="#cbd5e1" stroke-width="1"/>
        <!-- Groups: Quad in cols 01,11 rows 01,11 -> B*D ; Wrap top/bottom cols 00,10 -> B'*D' -->
        <rect x="121" y="88" width="68" height="44" rx="6" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="2"/>
        <text x="98" y="75" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">1</text>
        <text x="136" y="75" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="174" y="75" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="212" y="75" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">1</text>
        <text x="98" y="101" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="136" y="101" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="700">1</text>
        <text x="174" y="101" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="700">1</text>
        <text x="212" y="101" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="98" y="127" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="136" y="127" text-anchor="middle" fill="#2563eb" font-size="11.5" font-weight="700">1</text>
        <text x="174" y="127" text-anchor="middle" fill="#0d9488" font-size="11.5" font-weight="700">X</text>
        <text x="212" y="127" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="98" y="153" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">1</text>
        <text x="136" y="153" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="174" y="153" text-anchor="middle" fill="#64748b" font-size="11">0</text>
        <text x="212" y="153" text-anchor="middle" fill="#dc2626" font-size="11.5" font-weight="700">1</text>
        <text x="155" y="175" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">F = B·D (blue) + B'·D' (red corners)</text>

        <!-- Right: 4:1 MUX Synthesis -->
        <rect x="298" y="12" width="248" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="422" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">3-Var F(A,B,C) via 4:1 MUX</text>
        <rect x="382" y="48" width="76" height="92" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="420" y="90" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">4 : 1</text>
        <text x="420" y="106" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">MUX</text>
        <line x1="342" y1="62" x2="382" y2="62" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="342" y1="82" x2="382" y2="82" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="342" y1="102" x2="382" y2="102" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="342" y1="122" x2="382" y2="122" stroke="#0f172a" stroke-width="1.6"/>
        <text x="392" y="66" fill="#0f172a" font-size="9.5" font-weight="700">I₀</text>
        <text x="392" y="86" fill="#0f172a" font-size="9.5" font-weight="700">I₁</text>
        <text x="392" y="106" fill="#0f172a" font-size="9.5" font-weight="700">I₂</text>
        <text x="392" y="126" fill="#0f172a" font-size="9.5" font-weight="700">I₃</text>
        <text x="336" y="66" text-anchor="end" fill="#2563eb" font-size="10" font-weight="700">0</text>
        <text x="336" y="86" text-anchor="end" fill="#2563eb" font-size="10" font-weight="700">C</text>
        <text x="336" y="106" text-anchor="end" fill="#2563eb" font-size="10" font-weight="700">C'</text>
        <text x="336" y="126" text-anchor="end" fill="#2563eb" font-size="10" font-weight="700">1</text>
        <line x1="406" y1="140" x2="406" y2="162" stroke="#0f172a" stroke-width="1.6"/>
        <line x1="434" y1="140" x2="434" y2="162" stroke="#0f172a" stroke-width="1.6"/>
        <text x="406" y="174" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">S₁=A</text>
        <text x="434" y="174" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">S₀=B</text>
        <line x1="458" y1="94" x2="504" y2="94" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-e2420-ch7)"/>
        <text x="510" y="98" fill="#0d9488" font-size="11" font-weight="700">F</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 7.1: 4-variable K-map using Don't Care X to complete a 2×2 quad and 4-corner wrap-around (left), and 4:1 MUX realization of a 3-variable function (right).",
        zh: "圖 7.1：利用隨意項 X 擴大群組的四變數卡諾圖（左）及以 4:1 多工器實現三變數邏輯函數（右）。"
      },
      methodSteps: [
        {
          en: "**K-map setup:** Label rows and columns in strict Gray code $00, 01, 11, 10$; double-check the swap between columns $11$ and $10$ (minterm $m_3$ before $m_2$!).",
          zh: "**卡諾圖座標排列：** 行列皆須用格雷碼 $00, 01, 11, 10$，填入真值表時特別注意 $11$ 在 $10$ 之前（$m_3$ 在 $m_2$ 前）！"
        },
        {
          en: "**Essential Prime Implicants first:** Circle any $1$ that has only ONE possible maximal group first, then add minimal remaining groups until every $1$ is covered (ignore $X$s once all $1$s are covered).",
          zh: "**先找本質主蘊含項（EPI）：** 優先圈選「僅有一種最大圈法」的 $1$，再補齊其餘 $1$，全部 $1$ 覆蓋完即可停止，不必理會剩餘的 $X$。"
        },
        {
          en: "**Convert SOP to NAND-only:** Draw the two-level AND-OR circuit, insert bubble pairs on every AND output and OR input, and replace the bubble-OR with a NAND gate by De Morgan's Law.",
          zh: "**轉為全 NAND 閘電路：** 先畫出兩級 AND-OR 圖，在 AND 輸出與 OR 輸入端加雙反相泡，依笛摩根定理將負輸入 OR 閘換成 NAND 閘。"
        },
        {
          en: "**MUX synthesis:** Pair consecutive truth-table rows according to the select lines $(S_1, S_0)$ and read off $I_k \\in \\{0, 1, V, \\overline{V}\\}$ directly from the two rows.",
          zh: "**多工器合成法：** 依選擇線將真值表兩兩分組，直接對照剩餘變數寫出 $I_k \\in \\{0, 1, V, \\overline{V}\\}$。"
        }
      ],
      workedExample: {
        problem: {
          en: "Minimize $F(A,B,C,D) = \\sum m(0, 2, 4, 5, 8, 10, 13) + \\sum d(1, 7, 15)$ in minimal Sum-of-Products (SOP) form, and show how to realize $F$ using only 2-input and 3-input NAND gates (assuming complements are available or via 1-input NAND inverters).",
          zh: "化簡 $F(A,B,C,D) = \\sum m(0, 2, 4, 5, 8, 10, 13) + \\sum d(1, 7, 15)$ 為最簡積之和（SOP），並說明如何僅用 NAND 閘實現。"
        },
        steps: [
          {
            en: "**Step 1 — Fill K-map ($AB$ rows $\\backslash$ $CD$ cols, Gray-code order $00, 01, 11, 10$):** Row $00$: $1, X, 0, 1$ ($m_0, m_1, m_3, m_2$); Row $01$: $1, 1, X, 0$ ($m_4, m_5, m_7, m_6$); Row $11$: $0, 1, X, 0$ ($m_{12}, m_{13}, m_{15}, m_{14}$); Row $10$: $1, 0, 0, 1$ ($m_8, m_9, m_{11}, m_{10}$).",
            zh: "**步驟 1 — 填入卡諾圖（列 $AB$ $\\backslash$ 欄 $CD$，格雷碼順序 $00, 01, 11, 10$）：** $00$ 列：$1, X, 0, 1$；$01$ 列：$1, 1, X, 0$；$11$ 列：$0, 1, X, 0$；$10$ 列：$1, 0, 0, 1$。"
          },
          {
            en: "**Step 2 — Group maximal quads:** (1) Four corners ($m_0, m_2, m_8, m_{10}$) give $\\overline{B}\\,\\overline{D}$; (2) Center $2\\times 2$ quad ($m_5, m_7, m_{13}, m_{15}$, using $X$s at $7, 15$) gives $B\\,D$; (3) Remaining $1$ at $m_4$ ($0100$) joins $m_0, m_1(X), m_5$ to form a $2\\times 2$ quad giving $\\overline{A}\\,\\overline{C}$.",
            zh: "**步驟 2 — 圈選最大群組：**（1）四角環繞（$m_0, m_2, m_8, m_{10}$）得 $\\overline{B}\\,\\overline{D}$；（2）中間 $2\\times 2$ 群組（$m_5, m_7, m_{13}, m_{15}$，借用 $X$）得 $B\\,D$；（3）剩餘 $m_4$ 可與 $m_0, m_1(X), m_5$ 組成 $2\\times 2$ 群組得 $\\overline{A}\\,\\overline{C}$。"
          },
          {
            en: "**Step 3 — Minimal SOP & NAND realization:** $F = \\overline{B}\\,\\overline{D} + BD + \\overline{A}\\,\\overline{C}$. Feed $(\\overline{B},\\overline{D})$, $(B,D)$, and $(\\overline{A},\\overline{C})$ into three 2-input NAND gates, then feed their three outputs into a 3-input NAND gate: $$\\overline{\\overline{\\overline{B}\\overline{D}} \\cdot \\overline{BD} \\cdot \\overline{\\overline{A}\\overline{C}}} = \\overline{B}\\,\\overline{D} + BD + \\overline{A}\\,\\overline{C}.$$",
            zh: "**步驟 3 — 最簡 SOP 與全 NAND 實作：** $F = \\overline{B}\\,\\overline{D} + BD + \\overline{A}\\,\\overline{C}$。以三個 2 輸入 NAND 閘分別產生 $\\overline{\\overline{B}\\overline{D}}$、$\\overline{BD}$、$\\overline{\\overline{A}\\overline{C}}$，再接至一個 3 輸入 NAND 閘即得 $F$。"
          }
        ],
        answer: {
          en: "$F = \\overline{B}\\,\\overline{D} + B\\,D + \\overline{A}\\,\\overline{C}$ (implemented with three 2-input NAND gates driving one 3-input NAND gate).",
          zh: "$F = \\overline{B}\\,\\overline{D} + B\\,D + \\overline{A}\\,\\overline{C}$（由 3 個 2 輸入 NAND 閘接至 1 個 3 輸入 NAND 閘實現）。"
        }
      },
      examTraps: [
        {
          en: "**Reading binary order instead of Gray code on K-map:** Remember column 3 is $11$ ($m_3$) and column 4 is $10$ ($m_2$)! Swapping these ruins the entire minimization.",
          zh: "**卡諾圖忘記換排順序：** 第三格是 $11$、第四格才是 $10$，填入 $m_2, m_3$ 與 $m_6, m_7$ 等位置時切勿填反。"
        },
        {
          en: "**Forgetting edge & corner wrap-around:** Cells $(00,00)$ and $(10,00)$ are adjacent, and all four corners $(00,00), (00,10), (10,00), (10,10)$ form a valid quad!",
          zh: "**遺漏跨邊界與四角合併：** 卡諾圖上下、左右邊界相通，四個角落可合為一個 $2\\times 2$ 四格群組。"
        },
        {
          en: "**Making a redundant group just to cover $X$:** Don't cares $X$ never need to be covered—only use them to make a group containing at least one $1$ twice as large!",
          zh: "**為覆蓋 $X$ 而多圈群組：** $X$ 本身不必覆蓋，僅在能幫助既有 $1$ 群組翻倍時才納入。"
        }
      ]
    },

    // ------------------------------------------------------------------------
    // CHAPTER 8: Sequential Logic, Flip-Flops, Counters & Registers (Lecture 8)
    // ------------------------------------------------------------------------
    {
      id: "e2420-ch8",
      title: {
        en: "Chapter 8: Sequential Logic, Flip-Flops & Counters",
        zh: "第 8 章：循序邏輯、正反器與計數器"
      },
      subtitle: {
        en: "SR & D Latches, D/JK/T Flip-Flops, Timing Diagrams, Shift Registers & FSMs",
        zh: "SR／D 鎖存器、D／JK／T 正反器、時序波形圖、移位暫存器與計數器設計"
      },
      concepts: [
        {
          en: "**Latches vs. Edge-Triggered Flip-Flops:** Cross-coupled NOR gates form an active-high **SR Latch** ($Q^+ = S + \\overline{R}Q$, $SR=11$ forbidden; ideal for switch debouncing!). A gated **D Latch** ($Q^+ = D$ when $E=1$, Hold when $E=0$) is **level-sensitive** (transparent whenever $E=1$). By contrast, an **Edge-Triggered Flip-Flop** samples inputs ONLY at the rising (**>**) or falling (**>o**) clock edge, eliminating race-around glitches.",
          zh: "**鎖存器與邊緣觸發正反器：** 交叉耦合 NOR 閘構成 **SR 鎖存器**（$Q^+ = S + \\overline{R}Q$，禁用 $SR=11$，常用於開關彈跳消除）。致能 **D 鎖存器**在 $E=1$ 時為透明（**電位敏感**）。**邊緣觸發正反器**則僅在時脈上升沿（**>**）或下降沿（**>o**）瞬間取樣更新，抗干擾能力遠優於鎖存器。"
        },
        {
          en: "**Characteristic & Excitation Equations of D, JK, T Flip-Flops:** **D-FF:** $Q^+ = D$ (Excitation: $D = Q^+$); **T-FF:** $Q^+ = T \\oplus Q$ ($T=0$ Hold, $T=1$ Toggle; Excitation: $T = Q \\oplus Q^+$); **JK-FF:** $Q^+ = J\\overline{Q} + \\overline{K}Q$ ($00\\to$ Hold, $01\\to 0$, $10\\to 1$, $11\\to\\overline{Q}$ Toggle; Excitation $Q \\to Q^+$: $0\\to 0: (0,X)$, $0\\to 1: (1,X)$, $1\\to 0: (X,1)$, $1\\to 1: (X,0)$). Active-low $\\overline{\\text{CLR}}$ or $\\overline{\\text{PR}}$ overrides the clock immediately.",
          zh: "**D／JK／T 正反器特性方程與激勵表：** **D-FF：** $Q^+ = D$（激勵 $D = Q^+$）；**T-FF：** $Q^+ = T \\oplus Q$（$T=1$ 反轉；激勵 $T = Q \\oplus Q^+$）；**JK-FF：** $Q^+ = J\\overline{Q} + \\overline{K}Q$（$11$ 時反轉；激勵表 $0\\to 0: (0,X)$、$0\\to 1: (1,X)$、$1\\to 0: (X,1)$、$1\\to 1: (X,0)$）。低態有效之 $\\overline{\\text{CLR}}$ 與 $\\overline{\\text{PR}}$ 優先於時脈立即生效。"
        },
        {
          en: "**4-Bit Universal Shift Register (74194) & Frequency Division:** Pairing each D-FF with a $4:1$ MUX controlled by $(S_1, S_0)$ builds a 4-bit universal shift register ($00$: Hold $Q_i$, $01$: Shift Right $I_1$ from left neighbor / **RSI**, $10$: Shift Left $I_2$ from right neighbor / **LSI**, $11$: Parallel Load $A,B,C,D$). Connecting $\\overline{Q} \\to D$ on a D-FF (or $J=K=1$ on JK-FF) divides the clock frequency by $2$ ($f_{\\text{out}} = f_{\\text{clk}}/2$); $N$ stages divide by $2^N$.",
          zh: "**4 位元萬用移位暫存器與除頻器：** 每級 D 正反器前接一顆 $4:1$ 多工器即可實現保持（$00$）、右移（$01$）、左移（$10$）及平行載入（$11$）。將 D-FF 的 $\\overline{Q}$ 接回 $D$（或令 JK-FF 的 $J=K=1$）即構成除 2 計數器（$f_{\\text{out}} = f_{\\text{clk}}/2$），串接 $N$ 級可除 $2^N$。"
        },
        {
          en: "**Synchronous Counter & FSM Analysis/Design:** To **analyze** a synchronous circuit: write input equations ($D_i$ or $J_i, K_i$) in terms of present state $Q$, evaluate next state $Q^+$ at each active clock edge, and trace waveforms cycle-by-cycle. To **design** a counter/FSM: State Diagram $\\to$ State Table $\\to$ Excitation Table $\\to$ K-maps for FF inputs $\\to$ Check unused states are self-correcting (no lock-up!).",
          zh: "**同步計數器與有限狀態機（FSM）分析與設計：** **分析電路**時，先寫出各正反器輸入邏輯式，再逐一在有效時脈邊緣代入現態 $Q$ 求出次態 $Q^+$ 並繪製時序圖。**設計電路**流程為：狀態圖 $\\to$ 狀態轉移表 $\\to$ 激勵表 $\\to$ 卡諾圖化簡 $\\to$ 驗證未使用狀態能否自動回到主迴圈。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 560 195" role="img" aria-label="Negative-Edge Triggered D Flip-Flop Circuit and Synchronous Timing Waveform" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
        <defs>
          <marker id="arr-e2420-ch8" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <rect x="0" y="0" width="560" height="195" fill="#ffffff"/>
        <!-- Left: Negative-Edge D-FF symbol & Excitation summary -->
        <rect x="14" y="12" width="224" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="126" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Negative-Edge D-FF (Bubble on CK)</text>
        <rect x="78" y="44" width="84" height="84" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
        <line x1="48" y1="64" x2="78" y2="64" stroke="#0f172a" stroke-width="1.8"/>
        <text x="86" y="68" fill="#0f172a" font-size="11" font-weight="700">D</text>
        <line x1="48" y1="106" x2="70" y2="106" stroke="#0f172a" stroke-width="1.8"/>
        <circle cx="74" cy="106" r="4" fill="#ffffff" stroke="#dc2626" stroke-width="1.8"/>
        <polyline points="78,99 88,106 78,113" fill="none" stroke="#0f172a" stroke-width="1.6"/>
        <text x="92" y="110" fill="#0f172a" font-size="10.5" font-weight="700">CK</text>
        <line x1="162" y1="64" x2="196" y2="64" stroke="#0f172a" stroke-width="1.8"/>
        <text x="145" y="68" fill="#0f172a" font-size="11" font-weight="700">Q</text>
        <line x1="162" y1="106" x2="196" y2="106" stroke="#0f172a" stroke-width="1.8"/>
        <text x="143" y="110" fill="#0f172a" font-size="11" font-weight="700">Q'</text>
        <text x="36" y="68" fill="#2563eb" font-size="10.5" font-weight="700">D</text>
        <text x="34" y="110" fill="#dc2626" font-size="10.5" font-weight="700">CK</text>
        <text x="202" y="68" fill="#0d9488" font-size="10.5" font-weight="700">F</text>
        <text x="126" y="148" text-anchor="middle" fill="#dc2626" font-size="10" font-weight="700">Bubble = updates ONLY on ↓ edge</text>
        <text x="126" y="166" text-anchor="middle" fill="#0f172a" font-size="9.5">No bubble = updates on ↑ edge</text>

        <!-- Right: Aligned Timing Diagram -->
        <rect x="252" y="12" width="294" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
        <text x="399" y="30" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Aligned Timing Diagram (Negative-Edge D-FF)</text>
        <!-- Falling edge dashed lines -->
        <line x1="340" y1="42" x2="340" y2="168" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,3"/>
        <line x1="410" y1="42" x2="410" y2="168" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,3"/>
        <line x1="480" y1="42" x2="480" y2="168" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,3"/>
        <!-- CK -->
        <text x="266" y="64" fill="#0f172a" font-size="10.5" font-weight="700">CK</text>
        <polyline points="292,72 305,72 305,46 340,46 340,72 375,72 375,46 410,46 410,72 445,72 445,46 480,46 480,72 528,72" fill="none" stroke="#0f172a" stroke-width="2"/>
        <line x1="340" y1="51" x2="340" y2="66" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arr-e2420-ch8)"/>
        <line x1="410" y1="51" x2="410" y2="66" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arr-e2420-ch8)"/>
        <line x1="480" y1="51" x2="480" y2="66" stroke="#dc2626" stroke-width="1.5" marker-end="url(#arr-e2420-ch8)"/>
        <!-- D -->
        <text x="266" y="108" fill="#2563eb" font-size="10.5" font-weight="700">D</text>
        <polyline points="292,116 322,116 322,90 426,90 426,116 496,116 496,90 528,90" fill="none" stroke="#2563eb" stroke-width="2.1"/>
        <!-- Q (F) -->
        <text x="266" y="152" fill="#0d9488" font-size="10.5" font-weight="700">Q</text>
        <polyline points="292,160 340,160 340,134 480,134 480,160 528,160" fill="none" stroke="#0d9488" stroke-width="2.3"/>
        <text x="410" y="175" text-anchor="middle" fill="#dc2626" font-size="9.5" font-weight="700">Q latches D value ONLY at falling CK edges (↓)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 8.1: Negative-edge-triggered D flip-flop (bubble on CK) updating output Q exclusively on falling clock transitions.",
        zh: "圖 8.1：負緣觸發 D 型正反器（CK 帶反相泡），輸出 Q 僅於時脈下降沿依據當時的 D 值更新。"
      },
      methodSteps: [
        {
          en: "**Check clock edge polarity FIRST:** Look for a circle/bubble on the **CK** triangle—no bubble = positive-edge ($\\uparrow$), bubble = negative-edge ($\\downarrow$), no triangle = level-sensitive latch!",
          zh: "**先確認時脈觸發型態：** 無圓泡為正緣觸發（$\\uparrow$），有圓泡為負緣觸發（$\\downarrow$），無三角形則為電位致能鎖存器（$E$）。"
        },
        {
          en: "**Evaluate combinational inputs before the edge:** For timing waveforms, draw the intermediate gate signal $D(t)$ first across the full axis, then sample $D$ just before each active edge.",
          zh: "**先畫組合邏輯輸出 $D(t)$：** 畫時序圖時，先依 $A, B, C$ 全程畫出 $D(t)$，再僅於每個有效時脈邊緣讀取 $D$ 來更新 $Q$。"
        },
        {
          en: "**Hold $Q$ flat between edges:** Unless an asynchronous $\\overline{\\text{CLR}}$ or $\\overline{\\text{PR}}$ pulses low, flip-flop output $Q$ NEVER changes between active clock edges.",
          zh: "**邊緣之間保持不變：** 除非觸發非同步 $\\overline{\\text{CLR}}$ 或 $\\overline{\\text{PR}}$，否則正反器輸出在兩個有效邊緣之間必為水平直線。"
        },
        {
          en: "**Use excitation tables for counter synthesis:** Tabulate $Q_1 Q_0 \\to Q_1^+ Q_0^+$, fill $J,K$ or $D$ columns, minimize via K-maps, and check any unused state.",
          zh: "**依激勵表設計計數器：** 列出 $Q_1 Q_0 \\to Q_1^+ Q_0^+$ 與各正反器輸入，以卡諾圖化簡後檢查未使用狀態。"
        }
      ],
      workedExample: {
        problem: {
          en: "A 2-bit synchronous counter uses two rising-edge JK flip-flops ($Q_1$ MSB, $Q_0$ LSB) with $J_0 = 1$, $K_0 = Q_1$, $J_1 = Q_0$, and $K_1 = 1$. Starting from $(Q_1 Q_0) = 00$, determine the state sequence over 4 clock cycles.",
          zh: "某 2 位元同步計數器使用兩顆正緣觸發 JK 正反器（$Q_1$ 為高位、$Q_0$ 為低位），連接為 $J_0 = 1$、$K_0 = Q_1$、$J_1 = Q_0$、$K_1 = 1$。從初始狀態 $(Q_1 Q_0) = 00$ 出發，求連續 4 個時脈週期的狀態序列。"
        },
        steps: [
          {
            en: "**Start at $Q_1 Q_0 = 00$:** $J_0 = 1, K_0 = 0$ (Set $\\to 1$); $J_1 = 0, K_1 = 1$ (Reset $\\to 0$). After Edge 1: $(Q_1 Q_0) = 01$.",
            zh: "**初始 $Q_1 Q_0 = 00$：** $J_0=1, K_0=0$（置 1）；$J_1=0, K_1=1$（清 0）。第 1 緣後為 $01$。"
          },
          {
            en: "**From $Q_1 Q_0 = 01$:** $J_0 = 1, K_0 = 0$ (Hold/Set $\\to 1$); $J_1 = 1, K_1 = 1$ (Toggle $\\to 1$). After Edge 2: $(Q_1 Q_0) = 11$.",
            zh: "**現態 $Q_1 Q_0 = 01$：** $J_0=1, K_0=0$（置 1）；$J_1=1, K_1=1$（反轉為 1）。第 2 緣後為 $11$。"
          },
          {
            en: "**From $Q_1 Q_0 = 11$:** $J_0 = 1, K_0 = 1$ (Toggle $\\to 0$); $J_1 = 1, K_1 = 1$ (Toggle $\\to 0$). After Edge 3: $(Q_1 Q_0) = 00$. After Edge 4: returns to $01$ (Mod-3 cycle $00 \\to 01 \\to 11 \\to 00$). Note that if unused state $10$ occurs, $J_0=1, K_0=1$ (Toggle $Q_0 \\to 1$) and $J_1=0, K_1=1$ (Reset $Q_1 \\to 0$), giving $10 \\to 01$ (self-correcting).",
            zh: "**現態 $Q_1 Q_0 = 11$：** $J_0=1, K_0=1$（反轉為 0）；$J_1=1, K_1=1$（反轉為 0）。第 3 緣後回到 $00$，第 4 緣後為 $01$（模 3 計數循環 $00 \\to 01 \\to 11 \\to 00$）。若誤入未使用狀態 $10$，次態為 $01$，具自我修正能力。"
          }
        ],
        answer: {
          en: "State sequence: $00 \\to 01 \\to 11 \\to 00 \\to 01$ (a self-correcting Mod-3 counter).",
          zh: "狀態序列：$00 \\to 01 \\to 11 \\to 00 \\to 01$（具自我修正能力之模 3 計數器）。"
        }
      },
      examTraps: [
        {
          en: "**Missing the clock inverter bubble (**>o**):** Treating a negative-edge-triggered flip-flop as positive-edge-triggered shifts every output transition by half a clock period!",
          zh: "**忽略時脈接腳上的反相圓泡（**>o**）：** 將負緣觸發誤當作正緣觸發，會導致整個輸出波形錯位半個週期。"
        },
        {
          en: "**Treating a gated D latch like an edge-triggered D-FF:** When $E = 1$, a gated D latch follows EVERY change in $D$ immediately (transparent), whereas a D-FF samples $D$ only at the clock edge.",
          zh: "**混淆 D 鎖存器與 D 正反器：** 當致能 $E=1$ 時，D 鎖存器會即時跟隨 $D$ 變化（透明特性），而非僅在邊緣取樣。"
        },
        {
          en: "**Mixing up $J$ and $K$ excitation entries:** For transition $0 \\to 1$, JK excitation is $(1, X)$; for $1 \\to 0$, it is $(X, 1)$—don't reverse $J$ and $K$!",
          zh: "**背反 JK 激勵表：** $0 \\to 1$ 對應 $(J,K)=(1,X)$，$1 \\to 0$ 對應 $(X,1)$，切勿寫反。"
        }
      ]
    }
  ],

  // ==========================================================================
  // PRACTICE PAPER — Aligned with HKUST ELEC 2420 Final Examination
  // 180 minutes (3 hours) · 70 Marks (7 problems × 10 marks) · ZERO MCQs
  // ==========================================================================
  practicePaper: {
    title: "ELEC 2420 — Final Examination Mock Practice Paper",
    durationMinutes: 180,
    totalMarks: 70,
    instructions:
      "Closed BOOK/NOTES examination (3 hours, 70 marks total across 7 problems × 10 marks each). Calculator allowed. Zero multiple-choice questions. Show all calculations, truth tables, K-maps, circuit wiring, and waveform sketches clearly to claim full marks. If stuck on one part, assume a reasonable value and continue subsequent parts.",
    usefulInfo: [
      "**SI Prefixes:** $10^9 \\leftrightarrow \\text{G}$, $10^6 \\leftrightarrow \\text{M}$, $10^3 \\leftrightarrow \\text{k}$, $10^{-3} \\leftrightarrow \\text{m}$, $10^{-6} \\leftrightarrow \\mu$, $10^{-9} \\leftrightarrow \\text{n}$",
      "**Capacitor Current & Universal RC Response:** $I_c(t) = C\\frac{dv_c(t)}{dt}$ and $V_c(t) = V_c(0) + \\big[V_c(\\infty) - V_c(0)\\big]\\big(1 - e^{-t/\\tau}\\big)$ (Present = Initial + (Final − Initial) × Complementary Exponential)",
      "**555 Timer Astable Mode:** $f_s = \\frac{1}{T} = \\frac{1}{0.693 \\times C(R_A + 2R_B)}$ and Duty Ratio $D = \\frac{t_1}{T} = \\frac{R_A + R_B}{R_A + 2R_B}$",
      "**Boolean Algebra Laws:** Commutative ($A+B=B+A$, $A\\cdot B=B\\cdot A$), Associative ($A+(B+C)=(A+B)+C$, $A\\cdot(B\\cdot C)=(A\\cdot B)\\cdot C$), Distributive ($A\\cdot(B+C)=A\\cdot B+A\\cdot C$, $A+(B\\cdot C)=(A+B)\\cdot(A+C)$), Common Rules ($\\overline{\\overline{A}}=A$, $A\\cdot 0=0$, $A\\cdot 1=A$, $A+0=A$, $A+1=1$, $A+\\overline{A}=1$), and De Morgan's Theorems ($\\overline{A+B}=\\overline{A}\\cdot\\overline{B}$, $\\overline{A\\cdot B}=\\overline{A}+\\overline{B}$)"
    ],
    usefulInfoHtml: `
      <div style="display:grid;gap:12px;">
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:var(--surface);">
          <strong>1. SI Prefixes &amp; Constants:</strong>
          <table class="vars-table" style="margin-top:6px;">
            <thead>
              <tr><th>Multiplier</th><th>10<sup>9</sup></th><th>10<sup>6</sup></th><th>10<sup>3</sup></th><th>10<sup>−3</sup></th><th>10<sup>−6</sup></th><th>10<sup>−9</sup></th></tr>
            </thead>
            <tbody>
              <tr><td><strong>Prefix</strong></td><td>G (giga)</td><td>M (mega)</td><td>k (kilo)</td><td>m (milli)</td><td>&mu; (micro)</td><td>n (nano)</td></tr>
            </tbody>
          </table>
        </div>
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:var(--surface);">
          <strong>2. RC Transients &amp; 555 Timer Astable Formulas:</strong>
          <ul style="margin:6px 0 0 18px;padding:0;line-height:1.7;">
            <li>I<sub>c</sub>(t) = C &middot; dV<sub>c</sub>(t)/dt &nbsp;|&nbsp; V<sub>c</sub>(t) = V<sub>c</sub>(0) + [V<sub>c</sub>(&infin;) &minus; V<sub>c</sub>(0)](1 &minus; e<sup>&minus;t/&tau;</sup>), &nbsp;&tau; = R<sub>th</sub>C</li>
            <li>555 Timer frequency: f<sub>s</sub> = 1/T = 1 / [0.693 &times; C(R<sub>A</sub> + 2R<sub>B</sub>)]</li>
            <li>555 Timer duty ratio: D = t<sub>1</sub>/T = (R<sub>A</sub> + R<sub>B</sub>) / (R<sub>A</sub> + 2R<sub>B</sub>)</li>
          </ul>
        </div>
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:var(--surface);">
          <strong>3. Hexadecimal 0&ndash;F Table:</strong>
          <table class="vars-table" style="margin-top:6px;font-family:monospace;text-align:center;">
            <tbody>
              <tr><th>Hex</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>A</td><td>B</td><td>C</td><td>D</td><td>E</td><td>F</td></tr>
              <tr><th>Dec</th><td>0</td><td>1</td><td>2</td><td>3</td><td>4</td><td>5</td><td>6</td><td>7</td><td>8</td><td>9</td><td>10</td><td>11</td><td>12</td><td>13</td><td>14</td><td>15</td></tr>
              <tr><th>Bin</th><td>0000</td><td>0001</td><td>0010</td><td>0011</td><td>0100</td><td>0101</td><td>0110</td><td>0111</td><td>1000</td><td>1001</td><td>1010</td><td>1011</td><td>1100</td><td>1101</td><td>1110</td><td>1111</td></tr>
            </tbody>
          </table>
        </div>
        <div style="padding:10px 12px;border:1px solid var(--border);border-radius:8px;background:var(--surface);">
          <strong>4. Boolean Algebra Laws &amp; Common Rules:</strong>
          <table class="vars-table" style="margin-top:6px;">
            <thead>
              <tr><th>Commutative Laws</th><th>Associative Laws</th><th>Distributive Laws</th><th>Common Rules</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>A + B = B + A<br>A &middot; B = B &middot; A</td>
                <td>A + (B + C) = (A + B) + C<br>A &middot; (B &middot; C) = (A &middot; B) &middot; C</td>
                <td>A &middot; (B + C) = A&middot;B + A&middot;C<br>A + (B &middot; C) = (A + B)&middot;(A + C)</td>
                <td>A&#773;&#773; = A &nbsp;|&nbsp; A&middot;0 = 0 &nbsp;|&nbsp; A&middot;1 = A<br>A + 0 = A &nbsp;|&nbsp; A + 1 = 1 &nbsp;|&nbsp; A + A&#773; = 1</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    questions: [
      // ----------------------------------------------------------------------
      // Q1 (10 Marks, type: "graph") — RC Transient Switching + Waveform Sketch
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q1",
        number: 1,
        title: "Transient Analysis — Switching RC Circuit & Waveforms",
        marks: 10,
        topic: "Ch 5: Transient Analysis",
        type: "graph",
        stem: "Fig. P-1.1 shows a switching circuit that is initially relaxed ($V_c(t) = 0\\text{ V}$ for $t < 0\\text{ ms}$), with $V_{\\text{in}} = 12\\text{ V}$, $R_1 = 1.5\\text{ k}\\Omega$, $R_2 = 3\\text{ k}\\Omega$, $R_3 = 6\\text{ k}\\Omega$, $R_4 = 500\\,\\Omega$, and $C = 10\\,\\mu\\text{F}$. At $t_0 = 0\\text{ ms}$, switch $S$ moves to position $A$. At $t_1 = 20\\text{ ms}$, switch $S$ moves from $A$ to $B$.",
        diagramSvg: `<svg viewBox="0 0 560 225" role="img" aria-label="Fig P-1.1 Switching RC Circuit and Fig P-1.2 Capacitor Network" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
          <defs>
            <marker id="arr-e2420-q1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <rect x="0" y="0" width="560" height="225" fill="#ffffff"/>
          <!-- Fig P-1.1 Left -->
          <rect x="10" y="10" width="322" height="205" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="171" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Fig. P-1.1: Switching RC Circuit</text>
          <!-- Vin source -->
          <circle cx="48" cy="116" r="17" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <text x="48" y="111" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">+</text>
          <text x="48" y="126" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">−</text>
          <text x="20" y="120" fill="#0f172a" font-size="10" font-weight="700">12V</text>
          <polyline points="48,99 48,54 78,54" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- R1 -->
          <rect x="78" y="46" width="44" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <text x="100" y="39" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">R₁=1.5kΩ</text>
          <line x1="122" y1="54" x2="148" y2="54" stroke="#0f172a" stroke-width="1.8"/>
          <circle cx="151" cy="54" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <text x="151" y="44" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">A</text>
          <!-- B contact & parallel R2 || R3 -->
          <circle cx="155" cy="96" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <text x="142" y="99" fill="#dc2626" font-size="10.5" font-weight="700">B</text>
          <line x1="155" y1="100" x2="155" y2="122" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="130" y1="122" x2="180" y2="122" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="130" y1="122" x2="130" y2="136" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="121" y="136" width="18" height="32" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="117" y="156" text-anchor="end" fill="#0f172a" font-size="9" font-weight="700">R₂=3kΩ</text>
          <line x1="130" y1="168" x2="130" y2="184" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="180" y1="122" x2="180" y2="136" stroke="#0f172a" stroke-width="1.8"/>
          <rect x="171" y="136" width="18" height="32" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="193" y="156" fill="#0f172a" font-size="9" font-weight="700">R₃=6kΩ</text>
          <line x1="180" y1="168" x2="180" y2="184" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="130" y1="184" x2="180" y2="184" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Switch pole S to C -->
          <circle cx="194" cy="54" r="3.5" fill="#ffffff" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="191" y1="54" x2="154" y2="54" stroke="#2563eb" stroke-width="2.2"/>
          <text x="194" y="72" text-anchor="middle" fill="#2563eb" font-size="10" font-weight="700">S</text>
          <line x1="198" y1="54" x2="262" y2="54" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="212" y1="45" x2="238" y2="45" stroke="#2563eb" stroke-width="1.8" marker-end="url(#arr-e2420-q1)"/>
          <text x="225" y="39" text-anchor="middle" fill="#2563eb" font-size="9.5" font-weight="700">I_c(t)</text>
          <!-- Capacitor C -->
          <line x1="262" y1="54" x2="262" y2="82" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="246" y1="82" x2="278" y2="82" stroke="#0f172a" stroke-width="2.4"/>
          <line x1="246" y1="92" x2="278" y2="92" stroke="#0f172a" stroke-width="2.4"/>
          <text x="284" y="84" fill="#0f172a" font-size="9.5" font-weight="700">C = 10 µF</text>
          <text x="284" y="98" fill="#2563eb" font-size="9.5" font-weight="700">+ V_c(t) −</text>
          <line x1="262" y1="92" x2="262" y2="128" stroke="#0f172a" stroke-width="1.8"/>
          <!-- R4 -->
          <rect x="252" y="128" width="20" height="36" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <text x="277" y="150" fill="#0f172a" font-size="9.5" font-weight="700">R₄=500Ω</text>
          <!-- Bottom ground rail -->
          <polyline points="48,133 48,194 262,194 262,164" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="155" y1="184" x2="155" y2="194" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="38" y1="202" x2="58" y2="202" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="48" y1="194" x2="48" y2="202" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="42" y1="206" x2="54" y2="206" stroke="#0f172a" stroke-width="1.5"/>

          <!-- Fig P-1.2 Right -->
          <rect x="342" y="10" width="208" height="205" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="446" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Fig. P-1.2: Part (1d)</text>
          <circle cx="372" cy="122" r="15" fill="#fef3c7" stroke="#0f172a" stroke-width="1.8"/>
          <text x="372" y="118" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">+</text>
          <text x="372" y="131" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">−</text>
          <text x="351" y="126" fill="#0f172a" font-size="9.5" font-weight="700">6V</text>
          <polyline points="372,107 372,62 390,62" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Switch S open->close -->
          <circle cx="390" cy="62" r="2.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="392" y1="60" x2="412" y2="48" stroke="#2563eb" stroke-width="2"/>
          <circle cx="416" cy="62" r="2.8" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
          <text x="403" y="45" text-anchor="middle" fill="#2563eb" font-size="9.5" font-weight="700">S (t=0)</text>
          <!-- R = 12k -->
          <rect x="424" y="54" width="38" height="16" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="443" y="47" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">R=12kΩ</text>
          <line x1="416" y1="62" x2="424" y2="62" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="462" y1="62" x2="520" y2="62" stroke="#0f172a" stroke-width="1.8"/>
          <!-- C1 and C2 series -->
          <line x1="478" y1="62" x2="478" y2="90" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="466" y1="90" x2="490" y2="90" stroke="#0f172a" stroke-width="2"/>
          <line x1="466" y1="98" x2="490" y2="98" stroke="#0f172a" stroke-width="2"/>
          <text x="462" y="96" text-anchor="end" fill="#0f172a" font-size="9" font-weight="700">C₁=6µF</text>
          <line x1="478" y1="98" x2="478" y2="140" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="466" y1="140" x2="490" y2="140" stroke="#0f172a" stroke-width="2"/>
          <line x1="466" y1="148" x2="490" y2="148" stroke="#0f172a" stroke-width="2"/>
          <text x="462" y="146" text-anchor="end" fill="#0f172a" font-size="9" font-weight="700">C₂=12µF</text>
          <line x1="478" y1="148" x2="478" y2="186" stroke="#0f172a" stroke-width="1.6"/>
          <!-- C3 parallel -->
          <line x1="520" y1="62" x2="520" y2="115" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="508" y1="115" x2="532" y2="115" stroke="#0f172a" stroke-width="2"/>
          <line x1="508" y1="123" x2="532" y2="123" stroke="#0f172a" stroke-width="2"/>
          <text x="520" y="140" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">C₃=6µF</text>
          <line x1="520" y1="123" x2="520" y2="186" stroke="#0f172a" stroke-width="1.6"/>
          <polyline points="372,137 372,186 520,186" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="364" y1="194" x2="380" y2="194" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="372" y1="186" x2="372" y2="194" stroke="#0f172a" stroke-width="1.8"/>
        </svg>`,
        diagramCaption: {
          en: "Fig. P-1.1: Switching RC circuit for (1a)–(1c); Fig. P-1.2: Capacitor network for (1d).",
          zh: "圖 P-1.1：（1a）–（1c）切換式 RC 電路；圖 P-1.2：（1d）多電容網路。"
        },
        sketchPrompt: "Sketch V_c(t) (in V) and I_c(t) (in mA) from t = 0 to t = 100 ms, marking transitions at 20 ms and 70 ms and key values at 0, 20, 45, 70, and 90 ms.",
        parts: [
          { label: "(1a)", marks: 2, text: "Find $V_c(t)$ and $I_c(t)$ at $t = 45\\text{ ms}$." },
          { label: "(1b)", marks: 2, text: "At $t = 70\\text{ ms}$, switch $S$ is switched back to position $A$. Find $V_c(t)$ and $I_c(t)$ at $t = 90\\text{ ms}$." },
          { label: "(1c)", marks: 4, text: "Sketch $V_c(t)$ and $I_c(t)$ from $t = 0$ to $t = 100\\text{ ms}$, clearly labeling continuity, jumps, and key numerical values." },
          { label: "(1d)", marks: 2, text: "Refer to **Fig. P-1.2** ($R = 12\\text{ k}\\Omega$, $C_1 = 6\\,\\mu\\text{F}$, $C_2 = 12\\,\\mu\\text{F}$, $C_3 = 6\\,\\mu\\text{F}$) and find the time constant $\\tau$ of the circuit when the switch $S$ closes at $t = 0\\text{ ms}$." }
        ],
        solution: {
          steps: [
            "**(1a) Interval 1 ($0 \\le t < 20\\text{ ms}$, $S$ at $A$):** $R_{\\text{ch}} = R_1 + R_4 = 1.5\\text{ k}\\Omega + 0.5\\text{ k}\\Omega = 2.0\\text{ k}\\Omega \\implies \\tau_1 = R_{\\text{ch}} C = (2.0\\times 10^3)(10\\times 10^{-6}) = 20\\text{ ms}$ **[+0.5]**. With $V_c(0) = 0\\text{ V}$ and $V_c(\\infty) = 12\\text{ V}$: $V_c(20^-\\text{ ms}) = 12(1 - e^{-20/20}) = 12(1 - e^{-1}) = 7.585\\text{ V}$ **[+0.5]**.",
            "**(1a) Interval 2 ($20 \\le t < 70\\text{ ms}$, $S$ at $B$):** Equivalent discharge resistance is $R_{\\text{dis}} = (R_2 \\parallel R_3) + R_4 = \\frac{3 \\times 6}{3 + 6} + 0.5 = 2.0 + 0.5 = 2.5\\text{ k}\\Omega \\implies \\tau_2 = (2.5\\times 10^3)(10\\times 10^{-6}) = 25\\text{ ms}$ **[+0.5]**. With $V_c(20^+) = 7.585\\text{ V}$ and $V_c(\\infty) = 0\\text{ V}$, at $t = 45\\text{ ms}$ ($\\Delta t = 25\\text{ ms} = 1\\tau_2$): $V_c(45\\text{ ms}) = 7.585 e^{-1} = 2.79\\text{ V}$, and $I_c(45\\text{ ms}) = \\frac{0 - 2.790}{2.5\\text{ k}\\Omega} = -1.12\\text{ mA}$ **[+0.5]**.",
            "**(1b) Switch back to $A$ at $t = 70\\text{ ms}$:** First find $V_c(70^-\\text{ ms}) = 7.585 e^{-(70-20)/25} = 7.585 e^{-2} = 1.027\\text{ V} = V_c(70^+\\text{ ms})$ **[+0.5]**. For $t \\ge 70\\text{ ms}$, $\\tau_3 = \\tau_1 = 20\\text{ ms}$ and $V_c(\\infty) = 12\\text{ V}$ **[+0.5]**. At $t = 90\\text{ ms}$ ($\\Delta t = 20\\text{ ms} = 1\\tau_3$): $V_c(90\\text{ ms}) = 12 + (1.027 - 12)e^{-1} = 7.96\\text{ V}$ **[+0.5]**, and $I_c(90\\text{ ms}) = \\frac{12 - 7.963}{2.0\\text{ k}\\Omega} = +2.02\\text{ mA}$ **[+0.5]**.",
            "**(1c) Waveform Sketch Points:** $V_c(t)$ is continuous: $0 \\to 7.59\\text{ V}$ ($20\\text{ ms}$) $\\to 2.79\\text{ V}$ ($45\\text{ ms}$) $\\to 1.03\\text{ V}$ ($70\\text{ ms}$) $\\to 7.96\\text{ V}$ ($90\\text{ ms}$) $\\to 9.55\\text{ V}$ ($100\\text{ ms}$) **[+2]**. $I_c(t)$ jumps at switching edges: $+6.00\\text{ mA} \\to +2.21\\text{ mA}$ ($20^-$); jumps to $-3.03\\text{ mA} \\to -0.41\\text{ mA}$ ($70^-$); jumps to $+5.49\\text{ mA} \\to +1.22\\text{ mA}$ ($100\\text{ ms}$) **[+2]**.",
            "**(1d) Time Constant of Fig. P-1.2:** Series branch $C_{12} = \\frac{C_1 C_2}{C_1 + C_2} = \\frac{6 \\times 12}{6 + 12} = 4\\,\\mu\\text{F}$ **[+1]**. Parallel with $C_3$: $C_{\\text{eq}} = 4 + 6 = 10\\,\\mu\\text{F}$, so $\\tau = R C_{\\text{eq}} = (12\\times 10^3)(10\\times 10^{-6}) = 120\\text{ ms} = 0.12\\text{ s}$ **[+1]**."
          ],
          diagramSvg: `<svg viewBox="0 0 560 225" role="img" aria-label="Solution waveforms for Vc(t) and Ic(t) from 0 to 100 ms" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
            <defs>
              <marker id="arr-e2420-q1s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="560" height="225" fill="#ffffff"/>
            <text x="280" y="18" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Solution Waveforms: V_c(t) and I_c(t) (0 to 100 ms)</text>
            <!-- Vertical time markers: x=60 (0ms), x=148 (20ms), x=258 (45ms), x=368 (70ms), x=456 (90ms), x=500 (100ms) -> 4.4 px/ms -->
            <line x1="148" y1="28" x2="148" y2="205" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="258" y1="28" x2="258" y2="205" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
            <line x1="368" y1="28" x2="368" y2="205" stroke="#94a3b8" stroke-width="1" stroke-dasharray="4,3"/>
            <line x1="456" y1="28" x2="456" y2="205" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>
            <line x1="500" y1="28" x2="500" y2="205" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,3"/>

            <!-- Top Plot: Vc(t) 0..12V mapped y=104 (0V) to y=32 (12V) => 6 px/V -->
            <line x1="60" y1="104" x2="525" y2="104" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-e2420-q1s)"/>
            <line x1="60" y1="104" x2="60" y2="26" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-e2420-q1s)"/>
            <text x="16" y="38" fill="#2563eb" font-size="10.5" font-weight="700">V_c(V)</text>
            <line x1="60" y1="32" x2="510" y2="32" stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3"/>
            <text x="54" y="36" text-anchor="end" fill="#dc2626" font-size="9" font-weight="700">12V</text>
            <path d="M 60 104 Q 96 68 148 58.5 Q 204 82 258 87.3 Q 312 94 368 97.8 Q 408 66 456 56.2 Q 478 49 500 46.7" fill="none" stroke="#2563eb" stroke-width="2.4"/>
            <circle cx="148" cy="58.5" r="3" fill="#2563eb"/>
            <text x="148" y="51" text-anchor="middle" fill="#2563eb" font-size="8.5" font-weight="700">7.59V</text>
            <circle cx="258" cy="87.3" r="3" fill="#2563eb"/>
            <text x="258" y="80" text-anchor="middle" fill="#2563eb" font-size="8.5" font-weight="700">2.79V</text>
            <circle cx="368" cy="97.8" r="3" fill="#2563eb"/>
            <text x="364" y="91" text-anchor="end" fill="#2563eb" font-size="8.5" font-weight="700">1.03V</text>
            <circle cx="456" cy="56.2" r="3" fill="#2563eb"/>
            <text x="452" y="49" text-anchor="end" fill="#2563eb" font-size="8.5" font-weight="700">7.96V</text>
            <circle cx="500" cy="46.7" r="3" fill="#2563eb"/>
            <text x="504" y="47" fill="#2563eb" font-size="8.5" font-weight="700">9.55V</text>

            <!-- Bottom Plot: Ic(t) 0mA at y=166, scale 5.5 px/mA (+6mA=133, -3.03mA=182.7) -->
            <line x1="60" y1="166" x2="525" y2="166" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-e2420-q1s)"/>
            <line x1="60" y1="202" x2="60" y2="122" stroke="#0f172a" stroke-width="1.5" marker-end="url(#arr-e2420-q1s)"/>
            <text x="14" y="132" fill="#0d9488" font-size="10.5" font-weight="700">I_c(mA)</text>
            <path d="M 60 133 Q 100 148 148 153.8" fill="none" stroke="#0d9488" stroke-width="2.2"/>
            <line x1="148" y1="153.8" x2="148" y2="182.7" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="2,2"/>
            <path d="M 148 182.7 Q 204 174 258 172.1 Q 312 169 368 168.3" fill="none" stroke="#0d9488" stroke-width="2.2"/>
            <line x1="368" y1="168.3" x2="368" y2="135.8" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="2,2"/>
            <path d="M 368 135.8 Q 412 150 456 154.9 Q 478 157.5 500 159.2" fill="none" stroke="#0d9488" stroke-width="2.2"/>
            <text x="64" y="131" fill="#0d9488" font-size="8.5" font-weight="700">+6.00</text>
            <text x="144" y="149" text-anchor="end" fill="#0d9488" font-size="8.5" font-weight="700">+2.21</text>
            <text x="152" y="193" fill="#dc2626" font-size="8.5" font-weight="700">−3.03</text>
            <text x="364" y="179" text-anchor="end" fill="#0d9488" font-size="8.5" font-weight="700">−0.41</text>
            <text x="372" y="133" fill="#dc2626" font-size="8.5" font-weight="700">+5.49</text>
            <text x="456" y="149" text-anchor="middle" fill="#0d9488" font-size="8.5" font-weight="700">+2.02</text>

            <!-- Time Axis labels -->
            <text x="60" y="216" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">0</text>
            <text x="148" y="216" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">20ms</text>
            <text x="258" y="216" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">45ms</text>
            <text x="368" y="216" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">70ms</text>
            <text x="456" y="216" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">90ms</text>
            <text x="500" y="216" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">100ms</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Fig. P-1: Continuous V_c(t) and discontinuous I_c(t) across 0–100 ms.",
            zh: "解答圖 P-1：0 至 100 ms 內連續的 V_c(t) 與具跳變的 I_c(t) 波形。"
          },
          finalAnswer: "(1a) $V_c(45\\text{ ms}) = 2.79\\text{ V}$, $I_c(45\\text{ ms}) = -1.12\\text{ mA}$; (1b) $V_c(90\\text{ ms}) = 7.96\\text{ V}$, $I_c(90\\text{ ms}) = +2.02\\text{ mA}$; (1d) $\\tau = 120\\text{ ms}$."
        }
      },

      // ----------------------------------------------------------------------
      // Q2 (10 Marks, type: "written") — Binary, Octal, Hexadecimal
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q2",
        number: 2,
        title: "Number Systems — Binary, Octal, Hexadecimal & 2's Complement",
        marks: 10,
        topic: "Ch 6: Number Systems & Binary Arithmetic",
        type: "written",
        stem: "Perform the following base-2, base-8, base-16, and 2's complement computations clearly showing all intermediate steps (subscripts denote the base).",
        parts: [
          { label: "(2a)", marks: 2, text: "$A_2$ is the binary difference $0110\\,1011_2 - 0010\\,1101_2$. Find $A_2$." },
          { label: "(2b)", marks: 2, text: "Find the 8-bit 2's complement of (i) $B_1 = 0101\\,1100_2$ and (ii) $B_2 = 0011\\,0101_2$. Then compute $(-58)_{10} + (-75)_{10}$ in 8-bit 2's complement and state whether signed overflow occurs." },
          { label: "(2c)", marks: 2, text: "Perform octal addition and find $C_8 = 365_8 + 547_8$." },
          { label: "(2d)", marks: 2, text: "Express the binary number $(1101\\,1010\\,0111.1011)_2$ in both **hexadecimal** and **octal** (show bit grouping steps)." },
          { label: "(2e)", marks: 2, text: "Subtract the two hexadecimal numbers: $(2\\text{B}6\\text{E}5)_{16} - (\\text{D}9\\text{F}2)_{16}$." }
        ],
        solution: {
          steps: [
            "**(2a) Binary subtraction:** Borrow across bit columns: $0110\\,1011 - 0010\\,1101 = 0011\\,1110_2$ **[+1.5]** (Check: $107 - 45 = 62_{10} = 0011\\,1110_2$ **[+0.5]**).",
            "**(2b) 2's complement & overflow:** (i) $\\overline{0101\\,1100} + 1 = 1010\\,0011 + 1 = 1010\\,0100_2$ **[+0.5]**; (ii) $\\overline{0011\\,0101} + 1 = 1100\\,1010 + 1 = 1100\\,1011_2$ **[+0.5]**. For $(-58) + (-75)$: $-58 = 1100\\,0110_2$, $-75 = 1011\\,0101_2$. Sum $= (1)\\,0111\\,1011_2$ **[+0.5]**. Two negative numbers produced a positive MSB ($0$), so **signed overflow OCCURRED** ($-133 < -128$) **[+0.5]**.",
            "**(2c) Octal addition:** Units: $5 + 7 = 12_{10} = 14_8$ (write $4$, carry $1$). Eights: $6 + 4 + 1 = 11_{10} = 13_8$ (write $3$, carry $1$). Sixty-fours: $3 + 5 + 1 = 9_{10} = 11_8$. Result: $C_8 = 1134_8$ **[+2]**.",
            "**(2d) Hex & Octal conversion:** Hex (4-bit groups): $(1101)(1010)(0111).(1011)_2 = (\\text{DA7.B})_{16}$ **[+1]**. Octal (3-bit groups, pad zeros outward): $(110)(110)(100)(111).(101)(100)_2 = (6647.54)_8$ **[+1]**.",
            "**(2e) Hex subtraction (borrow = 16):** Col 0: $5 - 2 = 3$; Col 1: $\\text{E} - \\text{F}$ (borrow $16$ from $6 \\to 5$) gives $(16 + 14) - 15 = 15 = \\text{F}$; Col 2: $5 - 9$ (borrow $16$ from $\\text{B} \\to \\text{A}$) gives $(16 + 5) - 9 = 12 = \\text{C}$; Col 3: $\\text{A} - \\text{D}$ (borrow $16$ from $2 \\to 1$) gives $(16 + 10) - 13 = 13 = \\text{D}$; Col 4: $1 - 0 = 1$. Result: $(1\\text{DCF}3)_{16}$ **[+2]**."
          ],
          finalAnswer: "(2a) $0011\\,1110_2$; (2b) $1010\\,0100_2$, $1100\\,1011_2$, sum $0111\\,1011_2$ (overflow); (2c) $1134_8$; (2d) $(\\text{DA7.B})_{16}$ & $(6647.54)_8$; (2e) $(1\\text{DCF}3)_{16}$."
        }
      },

      // ----------------------------------------------------------------------
      // Q3 (10 Marks, type: "written") — Boolean Algebra, K-map & De Morgan NAND
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q3",
        number: 3,
        title: "Boolean Algebra, 4-Variable K-Map & NAND Realization",
        marks: 10,
        topic: "Ch 7: Boolean Algebra & K-Maps",
        type: "written",
        stem: "Answer the following Boolean algebra, Karnaugh map, and De Morgan logic gate implementation questions. Show all intermediate algebraic laws and K-map groupings.",
        diagramSvg: `<svg viewBox="0 0 320 185" role="img" aria-label="Fig P-3 4-variable K-map for F(A,B,C,D)" style="width:100%;height:auto;max-width:340px;background:#ffffff;border-radius:8px;">
          <rect x="0" y="0" width="320" height="185" fill="#ffffff"/>
          <text x="160" y="20" text-anchor="middle" fill="#0f172a" font-size="11.5" font-weight="700">Fig. P-3: K-Map for F(A, B, C, D)</text>
          <text x="64" y="48" fill="#0f172a" font-size="10.5" font-weight="700">CD / AB</text>
          <line x1="60" y1="32" x2="106" y2="54" stroke="#0f172a" stroke-width="1"/>
          <text x="128" y="48" text-anchor="middle" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">00</text>
          <text x="172" y="48" text-anchor="middle" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">01</text>
          <text x="216" y="48" text-anchor="middle" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">11</text>
          <text x="260" y="48" text-anchor="middle" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">10</text>
          <text x="96" y="74" text-anchor="end" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">00</text>
          <text x="96" y="102" text-anchor="end" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">01</text>
          <text x="96" y="130" text-anchor="end" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">11</text>
          <text x="96" y="158" text-anchor="end" fill="#0f172a" font-size="10.5" font-family="monospace" font-weight="700">10</text>
          <rect x="106" y="54" width="176" height="112" fill="#f8fafc" stroke="#0f172a" stroke-width="1.8"/>
          <line x1="150" y1="54" x2="150" y2="166" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="194" y1="54" x2="194" y2="166" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="238" y1="54" x2="238" y2="166" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="106" y1="82" x2="282" y2="82" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="106" y1="110" x2="282" y2="110" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="106" y1="138" x2="282" y2="138" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
          <!-- Row 00: 1, X, 0, 0 -->
          <text x="128" y="74" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <text x="172" y="74" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">X</text>
          <text x="216" y="74" text-anchor="middle" fill="#64748b" font-size="12">0</text>
          <text x="260" y="74" text-anchor="middle" fill="#64748b" font-size="12">0</text>
          <!-- Row 01: 0, 1, 1, X -->
          <text x="128" y="102" text-anchor="middle" fill="#64748b" font-size="12">0</text>
          <text x="172" y="102" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <text x="216" y="102" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <text x="260" y="102" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">X</text>
          <!-- Row 11: 0, X, 1, 1 -->
          <text x="128" y="130" text-anchor="middle" fill="#64748b" font-size="12">0</text>
          <text x="172" y="130" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">X</text>
          <text x="216" y="130" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <text x="260" y="130" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <!-- Row 10: 1, 1, 0, 0 -->
          <text x="128" y="158" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <text x="172" y="158" text-anchor="middle" fill="#0f172a" font-size="12" font-weight="700">1</text>
          <text x="216" y="158" text-anchor="middle" fill="#64748b" font-size="12">0</text>
          <text x="260" y="158" text-anchor="middle" fill="#64748b" font-size="12">0</text>
        </svg>`,
        diagramCaption: {
          en: "Fig. P-3: 4-variable Karnaugh map with don't-care entries X.",
          zh: "圖 P-3：含隨意項 X 之四變數卡諾圖。"
        },
        parts: [
          { label: "(3a)", marks: 3, text: "Simplify algebraically: $F = \\overline{A}\\,\\overline{B} + \\overline{A + \\overline{B}C} + A B \\overline{C}(A + B)$." },
          { label: "(3b)", marks: 2, text: "Prove using Boolean Algebra Laws: $(A + \\overline{B})(A + BC) = A$." },
          { label: "(3c)", marks: 3, text: "Simplify the expression for function $F(A,B,C,D)$ from the K-map in **Fig. P-3**." },
          { label: "(3d)", marks: 2, text: "Using a truth table, prove that De Morgan's statement $\\overline{X \\cdot Y \\cdot Z} = \\overline{X} + \\overline{Y} + \\overline{Z}$ is valid, and implement $\\overline{X} + \\overline{Y} + \\overline{Z}$ using **only 2-input NAND gates**." }
        ],
        solution: {
          steps: [
            "**(3a) Algebraic Simplification:** (1) Apply De Morgan to the middle term: $\\overline{A + \\overline{B}C} = \\overline{A}\\cdot\\overline{\\overline{B}C} = \\overline{A}(B + \\overline{C}) = \\overline{A}B + \\overline{A}\\overline{C}$ **[+1]**; (2) Expand the third term: $AB\\overline{C}(A+B) = AAB\\overline{C} + ABB\\overline{C} = AB\\overline{C} + AB\\overline{C} = AB\\overline{C}$ **[+0.5]**; (3) Combine: $F = \\overline{A}(\\overline{B}+B) + \\overline{A}\\overline{C} + AB\\overline{C} = \\overline{A}(1 + \\overline{C}) + AB\\overline{C} = \\overline{A} + AB\\overline{C} = \\overline{A} + B\\overline{C}$ **[+1.5]**.",
            "**(3b) Boolean Proof:** $(A + \\overline{B})(A + BC) = A\\cdot A + ABC + A\\overline{B} + \\overline{B}BC = A + ABC + A\\overline{B} + 0$ (Complement Law $B\\overline{B}=0$) **[+1]**. Factor $A$: $A(1 + BC + \\overline{B}) = A \\cdot 1 = A$ (OR Null/Identity Laws) **[+1]**.",
            "**(3c) K-Map Groups (Fig. P-3):** **Quad 1** (top-bottom wrap on cols $00, 01$): cells $(00,00)=1, (00,01)=X, (10,00)=1, (10,01)=1 \\implies \\overline{A}\\,\\overline{D}$ **[+1]**; **Quad 2** (cols $11, 10$, rows $01, 11$): cells $(01,11)=1, (01,10)=X, (11,11)=1, (11,10)=1 \\implies A\\,D$ **[+1]**; **Quad 3** (cols $01, 11$, rows $01, 11$): covers remaining $1$ at $(01,01)$ using $X$ at $(11,01) \\implies B\\,D$ **[+1]**. Result: $F = \\overline{A}\\,\\overline{D} + A\\,D + B\\,D$.",
            "**(3d) De Morgan Truth Table & 2-input NAND realization:** All 8 rows of $(X,Y,Z)$ verify $\\overline{X\\cdot Y\\cdot Z} = \\overline{X} + \\overline{Y} + \\overline{Z}$ (equals $1$ for all rows except $111$, which is $0$) **[+1]**. Using only 2-input NAND gates: Gate 1 computes $U = \\overline{X\\cdot Y}$; Gate 2 (tied inputs) inverts $U$ to $X\\cdot Y$; Gate 3 computes $\\overline{(X\\cdot Y)\\cdot Z} = \\overline{X\\cdot Y\\cdot Z}$ **[+1]**."
          ],
          diagramSvg: `<svg viewBox="0 0 540 190" role="img" aria-label="Solution K-Map groupings and 2-input NAND realization" style="width:100%;height:auto;max-width:540px;background:#ffffff;border-radius:8px;">
            <rect x="0" y="0" width="540" height="190" fill="#ffffff"/>
            <!-- Left: Grouped K-map -->
            <rect x="12" y="10" width="268" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="146" y="28" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Sol (3c): F = A'D' + AD + BD</text>
            <text x="72" y="48" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">CD / AB</text>
            <text x="98" y="48" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="monospace">00</text>
            <text x="136" y="48" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="monospace">01</text>
            <text x="174" y="48" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="monospace">11</text>
            <text x="212" y="48" text-anchor="middle" fill="#0f172a" font-size="9.5" font-family="monospace">10</text>
            <text x="72" y="72" text-anchor="end" fill="#0f172a" font-size="9.5" font-family="monospace">00</text>
            <text x="72" y="98" text-anchor="end" fill="#0f172a" font-size="9.5" font-family="monospace">01</text>
            <text x="72" y="124" text-anchor="end" fill="#0f172a" font-size="9.5" font-family="monospace">11</text>
            <text x="72" y="150" text-anchor="end" fill="#0f172a" font-size="9.5" font-family="monospace">10</text>
            <rect x="79" y="54" width="152" height="104" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
            <!-- Quad 1 wrap top/bottom cols 00,01 (A'D') -->
            <rect x="83" y="56" width="68" height="22" rx="5" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.8"/>
            <rect x="83" y="134" width="68" height="22" rx="5" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.8"/>
            <!-- Quad 2 cols 11,10 rows 01,11 (AD) -->
            <rect x="159" y="82" width="68" height="48" rx="6" fill="rgba(220,38,38,0.15)" stroke="#dc2626" stroke-width="1.8"/>
            <!-- Quad 3 cols 01,11 rows 01,11 (BD) -->
            <rect x="120" y="85" width="70" height="42" rx="6" fill="rgba(13,148,136,0.15)" stroke="#0d9488" stroke-width="1.8" stroke-dasharray="4,2"/>
            <!-- Entries -->
            <text x="98" y="72" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="136" y="72" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">X</text>
            <text x="174" y="72" text-anchor="middle" fill="#64748b" font-size="11">0</text>
            <text x="212" y="72" text-anchor="middle" fill="#64748b" font-size="11">0</text>
            <text x="98" y="98" text-anchor="middle" fill="#64748b" font-size="11">0</text>
            <text x="136" y="98" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="174" y="98" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="212" y="98" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">X</text>
            <text x="98" y="124" text-anchor="middle" fill="#64748b" font-size="11">0</text>
            <text x="136" y="124" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">X</text>
            <text x="174" y="124" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="212" y="124" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="98" y="150" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="136" y="150" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">1</text>
            <text x="174" y="150" text-anchor="middle" fill="#64748b" font-size="11">0</text>
            <text x="212" y="150" text-anchor="middle" fill="#64748b" font-size="11">0</text>
            <text x="146" y="172" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Blue: A'D' | Red: AD | Teal: BD</text>

            <!-- Right: 2-input NAND-only for (XYZ)' -->
            <rect x="292" y="10" width="236" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
            <text x="410" y="28" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Sol (3d): 2-Input NAND-Only (X·Y·Z)'</text>
            <line x1="308" y1="62" x2="336" y2="62" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="308" y1="82" x2="336" y2="82" stroke="#0f172a" stroke-width="1.6"/>
            <text x="302" y="66" fill="#0f172a" font-size="10" font-weight="700">X</text>
            <text x="302" y="86" fill="#0f172a" font-size="10" font-weight="700">Y</text>
            <!-- NAND 1 -->
            <path d="M 336 55 L 354 55 A 17 17 0 0 1 354 89 L 336 89 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
            <circle cx="375" cy="72" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
            <line x1="379" y1="72" x2="394" y2="72" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="394" y1="62" x2="394" y2="82" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="394" y1="62" x2="408" y2="62" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="394" y1="82" x2="408" y2="82" stroke="#0f172a" stroke-width="1.6"/>
            <!-- NAND 2 (Inverter) -->
            <path d="M 408 55 L 426 55 A 17 17 0 0 1 426 89 L 408 89 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
            <circle cx="447" cy="72" r="3.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.8"/>
            <polyline points="451,72 460,72 460,96 468,96" fill="none" stroke="#0f172a" stroke-width="1.6"/>
            <!-- Z input -->
            <line x1="308" y1="116" x2="468" y2="116" stroke="#0f172a" stroke-width="1.6"/>
            <text x="302" y="120" fill="#0f172a" font-size="10" font-weight="700">Z</text>
            <!-- NAND 3 -->
            <path d="M 468 89 L 486 89 A 17 17 0 0 1 486 123 L 468 123 Z" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.8"/>
            <circle cx="507" cy="106" r="3.5" fill="#ffffff" stroke="#0d9488" stroke-width="1.8"/>
            <line x1="511" y1="106" x2="522" y2="106" stroke="#0f172a" stroke-width="1.6"/>
            <text x="410" y="152" text-anchor="middle" fill="#0d9488" font-size="9.5" font-weight="700">Out = ((X·Y)' )' · Z)' = (X·Y·Z)' = X'+Y'+Z'</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Fig. P-3: K-map prime implicant groups (left) and 2-input NAND realization (right).",
            zh: "解答圖 P-3：卡諾圖主蘊含項分組（左）與全 2 輸入 NAND 實作電路（右）。"
          },
          finalAnswer: "(3a) $F = \\overline{A} + B\\overline{C}$; (3b) Proven $= A$; (3c) $F = \\overline{A}\\,\\overline{D} + AD + BD$; (3d) Proven via 8-row truth table & realized with three 2-input NAND gates."
        }
      },

      // ----------------------------------------------------------------------
      // Q4 (10 Marks, type: "written") — 7-Segment Display & MUX Synthesis
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q4",
        number: 4,
        title: "Combinational Logic — Hex 7-Segment Display & MUX Synthesis",
        marks: 10,
        topic: "Ch 7: Combinational Logic & MUX",
        type: "written",
        stem: "Consider a seven-segment display driver for hexadecimal digits (0, 1, 2, 3, 4, 5, 6, 7, 8, 9, A, b, c, d, E, F) represented by 4-bit input $h_3 h_2 h_1 h_0$, with active-high segment outputs $a, b, c, d, e, f, g$ as shown in **Fig. P-4**.",
        diagramSvg: `<svg viewBox="0 0 560 190" role="img" aria-label="Fig P-4 Hexadecimal 7-Segment Display and MUX blocks" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
          <rect x="0" y="0" width="560" height="190" fill="#ffffff"/>
          <!-- Left: 7-seg diagram -->
          <rect x="12" y="10" width="144" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="84" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">7-Segment Layout</text>
          <!-- Segments -->
          <polygon points="62,46 106,46 100,54 68,54" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
          <text x="84" y="42" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">a</text>
          <polygon points="108,48 114,54 114,96 108,100 102,94 102,56" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
          <text x="124" y="78" fill="#2563eb" font-size="11" font-weight="700">b</text>
          <polygon points="108,104 114,108 114,150 108,156 102,148 102,110" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
          <text x="124" y="132" fill="#2563eb" font-size="11" font-weight="700">c</text>
          <polygon points="62,158 106,158 100,150 68,150" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
          <text x="84" y="172" text-anchor="middle" fill="#2563eb" font-size="11" font-weight="700">d</text>
          <polygon points="60,104 66,110 66,148 60,156 54,150 54,108" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
          <text x="44" y="132" text-anchor="end" fill="#2563eb" font-size="11" font-weight="700">e</text>
          <polygon points="60,48 66,56 66,94 60,100 54,96 54,54" fill="#cbd5e1" stroke="#0f172a" stroke-width="1.2"/>
          <text x="44" y="78" text-anchor="end" fill="#2563eb" font-size="11" font-weight="700">f</text>
          <polygon points="64,102 70,96 98,96 104,102 98,108 70,108" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <text x="84" y="106" text-anchor="middle" fill="#d97706" font-size="11" font-weight="700">g</text>

          <!-- Middle: Hex Glyph Reference -->
          <rect x="168" y="10" width="188" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="262" y="28" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Hex Glyphs (0–F)</text>
          <text x="262" y="56" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">0:abcdef  1:bc    2:abdeg</text>
          <text x="262" y="76" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">3:abcdg   4:bcfg  5:acdfg</text>
          <text x="262" y="96" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">6:acdefg  7:abc   8:abcdefg</text>
          <text x="262" y="116" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">9:abcdfg  A:abcefg b:cdefg</text>
          <text x="262" y="136" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">c:deg     d:bcdeg E:adefg</text>
          <text x="262" y="156" text-anchor="middle" fill="#0f172a" font-size="12" font-family="monospace" font-weight="700">F:aefg</text>
          <text x="262" y="172" text-anchor="middle" fill="#64748b" font-size="9">Active-high (1 = ON, 0 = OFF)</text>

          <!-- Right: MUX Template for (4d) -->
          <rect x="368" y="10" width="182" height="170" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="459" y="28" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Fig. P-4.2: MUX Blocks (4d)</text>
          <rect x="386" y="40" width="52" height="58" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="412" y="66" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">4:1</text>
          <text x="412" y="79" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">MUX</text>
          <text x="400" y="94" fill="#dc2626" font-size="8.5" font-weight="700">S₁ S₀</text>
          <rect x="386" y="112" width="52" height="58" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="412" y="138" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">4:1</text>
          <text x="412" y="151" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">MUX</text>
          <text x="400" y="166" fill="#dc2626" font-size="8.5" font-weight="700">S₁ S₀</text>
          <rect x="478" y="76" width="50" height="58" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.6"/>
          <text x="503" y="101" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">2:1</text>
          <text x="503" y="114" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">MUX</text>
          <text x="503" y="129" text-anchor="middle" fill="#dc2626" font-size="8.5" font-weight="700">S₀</text>
          <line x1="528" y1="105" x2="544" y2="105" stroke="#0f172a" stroke-width="1.6"/>
          <text x="540" y="98" text-anchor="end" fill="#0d9488" font-size="9.5" font-weight="700">g</text>
        </svg>`,
        diagramCaption: {
          en: "Fig. P-4: Hexadecimal 7-segment display definitions (0–9, A, b, c, d, E, F) and MUX template for (4d).",
          zh: "圖 P-4：十六進位七段顯示器筆畫定義及（4d）多工器合成方塊。"
        },
        parts: [
          { label: "(4a)", marks: 3, text: "Tabulate the complete 16-row truth table ($h_3 h_2 h_1 h_0 = 0000$ to $1111$) for all seven strokes $a, b, c, d, e, f, g$." },
          { label: "(4b)", marks: 2, text: "Using a 4-variable K-map ($h_3 h_2 \\backslash h_1 h_0$), find the minimized SOP expression for stroke $e$." },
          { label: "(4c)", marks: 2, text: "Using a 4-variable K-map ($h_3 h_2 \\backslash h_1 h_0$), find the minimized SOP expression for stroke $g$." },
          { label: "(4d)", marks: 3, text: "Realize stroke $g$ using **two 4:1 MUXes and one 2:1 MUX** as shown in Fig. P-4.2 (explicitly specify all select lines and data inputs $I_k$)." }
        ],
        solution: {
          steps: [
            "**(4a) 16-Row Truth Table ($h_3 h_2 h_1 h_0 \\to a\\,b\\,c\\,d\\,e\\,f\\,g$):** **0** ($0000$): $1111110$; **1** ($0001$): $0110000$; **2** ($0010$): $1101101$; **3** ($0011$): $1111001$; **4** ($0100$): $0110011$; **5** ($0101$): $1011011$; **6** ($0110$): $1011111$; **7** ($0111$): $1110000$; **8** ($1000$): $1111111$; **9** ($1001$): $1111011$; **A** ($1010$): $1110111$; **b** ($1011$): $0011111$; **c** ($1100$): $0001101$; **d** ($1101$): $0111101$; **E** ($1110$): $1001111$; **F** ($1111$): $1000111$ **[+3]**.",
            "**(4b) K-Map for stroke $e$:** $1$s at minterms $m(0, 2, 6, 8, 10, 11, 12, 13, 14, 15)$ **[+0.5]**. Four clean quads cover all $1$s: row $11$ ($h_3 h_2$), cols $11,10$ of rows $11,10$ ($h_3 h_1$), col $10$ ($h_1 \\overline{h_0}$), and 4 corners ($\\overline{h_2}\\,\\overline{h_0}$). Minimal SOP: $e = h_3 h_2 + h_3 h_1 + h_1\\overline{h_0} + \\overline{h_2}\\,\\overline{h_0}$ **[+1.5]**.",
            "**(4c) K-Map for stroke $g$:** $0$s occur ONLY at $0, 1, 7$ ($m_0, m_1, m_7$); all other 13 minterms are $1$ **[+0.5]**. Group bottom two rows $11,10$ ($h_3$), quad $(01,00),(01,01),(11,00),(11,01)$ ($h_2\\overline{h_1}$), quad $(00,11),(00,10),(10,11),(10,10)$ ($\\overline{h_2}h_1$), and quad $(01,10),(11,10),(10,10),(00,10)$ ($h_1\\overline{h_0}$). Minimal SOP: $g = h_3 + h_2\\overline{h_1} + \\overline{h_2}h_1 + h_1\\overline{h_0}$ **[+1.5]**.",
            "**(4d) MUX Realization of $g$:** Connect $(h_2, h_1)$ to $(S_1, S_0)$ of BOTH 4:1 MUXes and $h_3$ to $S_0$ of the 2:1 MUX **[+1]**. Top 4:1 MUX ($h_3 = 0$): $I_0(00) = 0$ (for $0,1$), $I_1(01) = 1$ (for $2,3$), $I_2(10) = 1$ (for $4,5$), $I_3(11) = \\overline{h_0}$ (since $6$ is $1$ and $7$ is $0$) **[+1]**. Bottom 4:1 MUX ($h_3 = 1$, digits 8–F): $I_0 = I_1 = I_2 = I_3 = 1$. 2:1 MUX combines Top ($I_0$) and Bottom ($I_1$) controlled by $S_0 = h_3$ to output $g$ **[+1]**."
          ],
          finalAnswer: "(4b) $e = h_3 h_2 + h_3 h_1 + h_1\\overline{h_0} + \\overline{h_2}\\,\\overline{h_0}$; (4c) $g = h_3 + h_2\\overline{h_1} + \\overline{h_2}h_1 + h_1\\overline{h_0}$; (4d) Top 4:1 MUX $(0, 1, 1, \\overline{h_0})$, Bottom 4:1 MUX $(1, 1, 1, 1)$ with $S_1 S_0 = h_2 h_1$, feeding 2:1 MUX with $S_0 = h_3$."
        }
      },

      // ----------------------------------------------------------------------
      // Q5 (10 Marks, type: "written") — Adder, 4-bit Shift Register & Logic
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q5",
        number: 5,
        title: "MSI Logic — Full Adder, 4-Bit Shift Register & Traffic Light Control",
        marks: 10,
        topic: "Ch 7 & 8: Adders, Registers & Combinational Systems",
        type: "written",
        stem: "This problem examines core MSI building blocks: a 1-bit Full Adder, a 4-bit universal shift register (**Fig. P-5.1**), and a pedestrian traffic-light decoder (**Fig. P-5.2**).",
        diagramSvg: `<svg viewBox="0 0 560 210" role="img" aria-label="Fig P-5.1 4-bit Universal Shift Register and Fig P-5.2 Traffic Light Timing" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
          <rect x="0" y="0" width="560" height="210" fill="#ffffff"/>
          <!-- Left: 4-bit Shift Register skeleton -->
          <rect x="10" y="10" width="322" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="171" y="27" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Fig. P-5.1: 4-Bit Shift Register (S₁S₀: 00 Hold, 01 R, 10 L, 11 Load)</text>
          <!-- 4 MUXes & DFFs -->
          <g font-size="8.5" font-weight="700" fill="#0f172a">
            <!-- Stage A -->
            <rect x="30" y="48" width="52" height="36" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
            <text x="56" y="64" text-anchor="middle">MUX A</text>
            <text x="56" y="76" text-anchor="middle" fill="#2563eb">I₀ I₁ I₂ I₃</text>
            <line x1="56" y1="84" x2="56" y2="108" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="34" y="108" width="44" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <text x="56" y="124" text-anchor="middle">D</text>
            <text x="56" y="144" text-anchor="middle">Q_A</text>
            <line x1="56" y1="152" x2="56" y2="178" stroke="#0f172a" stroke-width="1.5"/>
            <text x="56" y="190" text-anchor="middle">Q_A</text>

            <!-- Stage B -->
            <rect x="102" y="48" width="52" height="36" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
            <text x="128" y="64" text-anchor="middle">MUX B</text>
            <text x="128" y="76" text-anchor="middle" fill="#2563eb">I₀ I₁ I₂ I₃</text>
            <line x1="128" y1="84" x2="128" y2="108" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="106" y="108" width="44" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <text x="128" y="124" text-anchor="middle">D</text>
            <text x="128" y="144" text-anchor="middle">Q_B</text>
            <line x1="128" y1="152" x2="128" y2="178" stroke="#0f172a" stroke-width="1.5"/>
            <text x="128" y="190" text-anchor="middle">Q_B</text>

            <!-- Stage C -->
            <rect x="174" y="48" width="52" height="36" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
            <text x="200" y="64" text-anchor="middle">MUX C</text>
            <text x="200" y="76" text-anchor="middle" fill="#2563eb">I₀ I₁ I₂ I₃</text>
            <line x1="200" y1="84" x2="200" y2="108" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="178" y="108" width="44" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <text x="200" y="124" text-anchor="middle">D</text>
            <text x="200" y="144" text-anchor="middle">Q_C</text>
            <line x1="200" y1="152" x2="200" y2="178" stroke="#0f172a" stroke-width="1.5"/>
            <text x="200" y="190" text-anchor="middle">Q_C</text>

            <!-- Stage D -->
            <rect x="246" y="48" width="52" height="36" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
            <text x="272" y="64" text-anchor="middle">MUX D</text>
            <text x="272" y="76" text-anchor="middle" fill="#2563eb">I₀ I₁ I₂ I₃</text>
            <line x1="272" y1="84" x2="272" y2="108" stroke="#0f172a" stroke-width="1.5"/>
            <rect x="250" y="108" width="44" height="44" fill="#ffffff" stroke="#0f172a" stroke-width="1.6"/>
            <text x="272" y="124" text-anchor="middle">D</text>
            <text x="272" y="144" text-anchor="middle">Q_D</text>
            <line x1="272" y1="152" x2="272" y2="178" stroke="#0f172a" stroke-width="1.5"/>
            <text x="272" y="190" text-anchor="middle">Q_D</text>
          </g>
          <text x="171" y="41" text-anchor="middle" fill="#64748b" font-size="8.5">Data inputs: A, B, C, D | Shift inputs: RSI (right), LSI (left)</text>

          <!-- Right: Fig P-5.2 Traffic Light Time Plot (0..120s, 1.5px/s from x=364 to 544) -->
          <rect x="342" y="10" width="208" height="190" rx="8" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="446" y="27" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Fig. P-5.2: Control Plot (5e)</text>
          <!-- Grid every 10s (15px): 0=364, 30=409, 50=439, 80=484, 110=529, 120=544 -->
          <line x1="364" y1="44" x2="364" y2="162" stroke="#0f172a" stroke-width="1.3"/>
          <line x1="409" y1="44" x2="409" y2="162" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="439" y1="44" x2="439" y2="162" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="484" y1="44" x2="484" y2="162" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="529" y1="44" x2="529" y2="162" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
          <line x1="544" y1="44" x2="544" y2="162" stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2"/>
          <!-- S1: 0 at 0..50, 1 at 50..110, 0 at 110..120 -->
          <text x="358" y="76" text-anchor="end" fill="#dc2626" font-size="9.5" font-weight="700">S₁</text>
          <line x1="364" y1="90" x2="546" y2="90" stroke="#94a3b8" stroke-width="1"/>
          <polyline points="364,90 439,90 439,58 529,58 529,90 544,90" fill="none" stroke="#dc2626" stroke-width="2.2"/>
          <!-- S0: 0 at 0..30, 1 at 30..50, 0 at 50..80, 1 at 80..110, 0 at 110..120 -->
          <text x="358" y="136" text-anchor="end" fill="#0d9488" font-size="9.5" font-weight="700">S₀</text>
          <line x1="364" y1="150" x2="546" y2="150" stroke="#94a3b8" stroke-width="1"/>
          <polyline points="364,150 409,150 409,118 439,118 439,150 484,150 484,118 529,118 529,150 544,150" fill="none" stroke="#0d9488" stroke-width="2.2"/>
          <!-- Time labels -->
          <text x="364" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">0</text>
          <text x="409" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">30</text>
          <text x="439" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">50</text>
          <text x="484" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">80</text>
          <text x="529" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">110</text>
          <text x="545" y="176" text-anchor="middle" fill="#0f172a" font-size="8.5" font-weight="700">120</text>
          <text x="454" y="191" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">Time (sec)</text>
        </svg>`,
        diagramCaption: {
          en: "Fig. P-5.1: 4-bit universal shift register block (5c); Fig. P-5.2: Control timing plot for pedestrian light (5e).",
          zh: "圖 P-5.1：4 位元萬用移位暫存器架構（5c）；圖 P-5.2：行人交通燈控制時序圖（5e）。"
        },
        parts: [
          { label: "(5a)", marks: 3, text: "Derive the simplified Boolean expressions for Sum ($S$) and Carry-Out ($C_o$) of a 1-bit Full Adder with inputs $A, B, C_i$ (show your truth table and simplification steps)." },
          { label: "(5b)", marks: 2, text: "Draw/specify the logic gate circuit diagram for the Full Adder." },
          { label: "(5c)", marks: 2, text: "In **Fig. P-5.1**, specify the connections to all 16 MUX inputs ($I_0, I_1, I_2, I_3$ for stages A, B, C, D) to realize $S_1 S_0 = 00$ (Hold), $01$ (Shift Right, from $\\text{RSI}$ toward $Q_D$), $10$ (Shift Left, from $\\text{LSI}$ toward $Q_A$), and $11$ (Parallel Load $A, B, C, D$)." },
          { label: "(5d)", marks: 2, text: "A pedestrian traffic light uses control bits $(S_1, S_0)$: $00$ = Walk (Green ON); $01$ = Time left (Green ON + Timer ON); $10$ = Prepare to Stop (Flashing Green ON + Timer ON); $11$ = Stop Wait (Red ON only). Write the simplified Boolean equations for $\\text{Green\\_ON}$, $\\text{Flashing\\_Green}$, $\\text{Timer\\_ON}$, and $\\text{Red\\_ON}$." },
          { label: "(5e)", marks: 1, text: "From the time plot in **Fig. P-5.2** ($0\\text{ to }120\\text{ s}$), compute the total duration in seconds for each of the four states $00$, $01$, $10$, and $11$." }
        ],
        solution: {
          steps: [
            "**(5a) Full Adder Derivation:** From the 8-row truth table, $S = 1$ at odd-parity rows $(001, 010, 100, 111) \\implies S = A \\oplus B \\oplus C_i$ **[+1.5]**. $C_o = 1$ at minterms $m(3, 5, 6, 7)$: K-map pairs $(3,7)$, $(5,7)$, $(6,7)$ give $C_o = AB + AC_i + BC_i = AB + C_i(A \\oplus B)$ **[+1.5]**.",
            "**(5b) Full Adder Circuit:** Two 2-input XOR gates compute $(A \\oplus B)$ then $S = (A \\oplus B) \\oplus C_i$; two 2-input AND gates compute $AB$ and $C_i(A \\oplus B)$, summed by an OR gate to give $C_o$ (shown in Solution Fig. P-5) **[+2]**.",
            "**(5c) Shift Register MUX Connections ($I_0, I_1, I_2, I_3$):** **Stage A:** $I_0 = Q_A, I_1 = \\text{RSI}, I_2 = Q_B, I_3 = A$; **Stage B:** $I_0 = Q_B, I_1 = Q_A, I_2 = Q_C, I_3 = B$; **Stage C:** $I_0 = Q_C, I_1 = Q_B, I_2 = Q_D, I_3 = C$; **Stage D:** $I_0 = Q_D, I_1 = Q_C, I_2 = \\text{LSI}, I_3 = D$ **[+2]**.",
            "**(5d) Pedestrian Traffic Light Logic:** $\\text{Green\\_ON} = \\overline{S_1}\\,\\overline{S_0} + \\overline{S_1}S_0 = \\overline{S_1}$ **[+0.5]**; $\\text{Flashing\\_Green} = S_1 \\overline{S_0}$ **[+0.5]**; $\\text{Timer\\_ON} = \\overline{S_1}S_0 + S_1\\overline{S_0} = S_1 \\oplus S_0$ **[+0.5]**; $\\text{Red\\_ON} = S_1 S_0$ **[+0.5]**.",
            "**(5e) State Durations from Fig. P-5.2:** $00$ (Walk): $[0,30] \\cup [110,120] = 30 + 10 = 40\\text{ s}$; $01$ (Time left): $[30,50] = 20\\text{ s}$; $10$ (Prepare to Stop): $[50,80] = 30\\text{ s}$; $11$ (Stop Wait): $[80,110] = 30\\text{ s}$ (Total $= 120\\text{ s}$) **[+1]**."
          ],
          diagramSvg: `<svg viewBox="0 0 480 155" role="img" aria-label="Full Adder Logic Circuit Diagram" style="width:100%;height:auto;max-width:480px;background:#ffffff;border-radius:8px;">
            <rect x="0" y="0" width="480" height="155" fill="#ffffff"/>
            <text x="240" y="18" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Solution Fig. P-5 (5b): Full Adder Gate Schematic</text>
            <text x="34" y="46" fill="#0f172a" font-size="10.5" font-weight="700">A</text>
            <text x="34" y="72" fill="#0f172a" font-size="10.5" font-weight="700">B</text>
            <text x="34" y="114" fill="#0f172a" font-size="10.5" font-weight="700">C_i</text>
            <!-- Wires -->
            <line x1="50" y1="42" x2="128" y2="42" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="50" y1="68" x2="128" y2="68" stroke="#0f172a" stroke-width="1.6"/>
            <line x1="50" y1="110" x2="225" y2="110" stroke="#0f172a" stroke-width="1.6"/>
            <!-- XOR 1 -->
            <path d="M 122 34 Q 130 55 122 76" fill="none" stroke="#2563eb" stroke-width="1.8"/>
            <path d="M 128 34 Q 136 55 128 76 L 152 76 Q 172 55 152 34 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
            <!-- Tap A, B to AND 2 -->
            <circle cx="88" cy="42" r="2.5" fill="#0f172a"/>
            <circle cx="74" cy="68" r="2.5" fill="#0f172a"/>
            <polyline points="88,42 88,122 252,122" fill="none" stroke="#0f172a" stroke-width="1.4"/>
            <polyline points="74,68 74,136 252,136" fill="none" stroke="#0f172a" stroke-width="1.4"/>
            <!-- A xor B output -->
            <line x1="164" y1="55" x2="232" y2="55" stroke="#0f172a" stroke-width="1.6"/>
            <circle cx="195" cy="55" r="2.5" fill="#0f172a"/>
            <polyline points="195,55 195,92 252,92" fill="none" stroke="#0f172a" stroke-width="1.4"/>
            <circle cx="212" cy="110" r="2.5" fill="#0f172a"/>
            <polyline points="212,110 212,68 232,68" fill="none" stroke="#0f172a" stroke-width="1.4"/>
            <!-- XOR 2 -->
            <path d="M 226 45 Q 234 62 226 79" fill="none" stroke="#2563eb" stroke-width="1.8"/>
            <path d="M 232 45 Q 240 62 232 79 L 256 79 Q 276 62 256 45 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
            <line x1="268" y1="62" x2="390" y2="62" stroke="#0f172a" stroke-width="1.8"/>
            <text x="398" y="66" fill="#2563eb" font-size="11" font-weight="700">S = A⊕B⊕C_i</text>
            <!-- AND 1 & AND 2 -->
            <path d="M 252 86 L 270 86 A 14 14 0 0 1 270 114 L 252 114 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
            <path d="M 252 117 L 270 117 A 14 14 0 0 1 270 145 L 252 145 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.6"/>
            <!-- OR gate -->
            <line x1="284" y1="100" x2="318" y2="100" stroke="#0f172a" stroke-width="1.5"/>
            <line x1="284" y1="131" x2="318" y2="131" stroke="#0f172a" stroke-width="1.5"/>
            <path d="M 314 93 Q 324 115 314 137 L 338 137 Q 358 115 338 93 Z" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.8"/>
            <line x1="350" y1="115" x2="390" y2="115" stroke="#0f172a" stroke-width="1.8"/>
            <text x="398" y="119" fill="#0d9488" font-size="11" font-weight="700">C_o</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Fig. P-5 (5b): 1-bit Full Adder schematic using two XOR, two AND, and one OR gate.",
            zh: "解答圖 P-5（5b）：全加器邏輯閘電路圖。"
          },
          finalAnswer: "(5a) $S = A\\oplus B\\oplus C_i$, $C_o = AB + C_i(A\\oplus B)$; (5c) $I_0\\dots I_3$ wired per Hold/Shift-R/Shift-L/Load; (5d) $\\text{Green}=\\overline{S_1}$, $\\text{Flash}=S_1\\overline{S_0}$, $\\text{Timer}=S_1\\oplus S_0$, $\\text{Red}=S_1 S_0$; (5e) $00$: 40 s, $01$: 20 s, $10$: 30 s, $11$: 30 s."
        }
      },

      // ----------------------------------------------------------------------
      // Q6 (10 Marks, type: "graph") — Latches, JK Counter & Timing Waveform
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q6",
        number: 6,
        title: "Sequential Logic — Latches, JK Counter & Timing Diagram",
        marks: 10,
        topic: "Ch 8: Sequential Logic",
        type: "graph",
        stem: "Analyze the latch, synchronous JK flip-flop counter, and D flip-flop timing circuits shown in **Fig. P-6.1**, **Fig. P-6.2**, and **Fig. P-6.3/P-6.4**.",
        diagramSvg: `<svg viewBox="0 0 560 280" role="img" aria-label="Fig P-6.1 D Latch, Fig P-6.2 JK Counter, Fig P-6.3 D-FF and Fig P-6.4 Timing Waveforms" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
          <rect x="0" y="0" width="560" height="280" fill="#ffffff"/>
          <!-- Top-Left: Fig P-6.1 Gated D Latch -->
          <rect x="10" y="8" width="174" height="114" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="97" y="23" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Fig. P-6.1: NAND D-Latch</text>
          <text x="20" y="45" fill="#0f172a" font-size="9" font-weight="700">D</text>
          <text x="20" y="86" fill="#0f172a" font-size="9" font-weight="700">E</text>
          <line x1="30" y1="42" x2="62" y2="42" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="30" y1="83" x2="62" y2="83" stroke="#0f172a" stroke-width="1.4"/>
          <polyline points="42,42 42,96 48,96" fill="none" stroke="#0f172a" stroke-width="1.4"/>
          <polygon points="48,89 48,103 60,96" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <circle cx="62" cy="96" r="2.2" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <line x1="54" y1="83" x2="54" y2="54" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="54" y1="54" x2="62" y2="54" stroke="#0f172a" stroke-width="1.4"/>
          <!-- Top NANDs -->
          <path d="M 62 36 L 75 36 A 10 10 0 0 1 75 58 L 62 58 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
          <circle cx="87" cy="47" r="2.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
          <path d="M 64 78 L 77 78 A 10 10 0 0 1 77 100 L 64 100 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
          <circle cx="89" cy="89" r="2.5" fill="#ffffff" stroke="#2563eb" stroke-width="1.4"/>
          <!-- Cross-coupled NANDs -->
          <line x1="90" y1="47" x2="112" y2="47" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="92" y1="89" x2="112" y2="89" stroke="#0f172a" stroke-width="1.4"/>
          <path d="M 112 36 L 126 36 A 11 11 0 0 1 126 60 L 112 60 Z" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.4"/>
          <circle cx="139" cy="48" r="2.5" fill="#ffffff" stroke="#0d9488" stroke-width="1.4"/>
          <path d="M 112 76 L 126 76 A 11 11 0 0 1 126 100 L 112 100 Z" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.4"/>
          <circle cx="139" cy="88" r="2.5" fill="#ffffff" stroke="#0d9488" stroke-width="1.4"/>
          <polyline points="142,48 150,48 150,65 104,76 112,76" fill="none" stroke="#0f172a" stroke-width="1.2"/>
          <polyline points="142,88 150,88 150,70 104,58 112,58" fill="none" stroke="#0f172a" stroke-width="1.2"/>
          <line x1="150" y1="48" x2="164" y2="48" stroke="#0f172a" stroke-width="1.4"/>
          <line x1="150" y1="88" x2="164" y2="88" stroke="#0f172a" stroke-width="1.4"/>
          <text x="167" y="52" fill="#0f172a" font-size="9.5" font-weight="700">Q</text>
          <text x="167" y="92" fill="#0f172a" font-size="9.5" font-weight="700">Q'</text>

          <!-- Top-Middle: Fig P-6.2 2-bit JK Counter -->
          <rect x="192" y="8" width="184" height="114" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="284" y="23" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Fig. P-6.2: JK Counter (Falling-Edge)</text>
          <!-- FF0 -->
          <rect x="220" y="42" width="44" height="58" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="242" y="38" text-anchor="middle" fill="#2563eb" font-size="8.5" font-weight="700">FF0</text>
          <text x="224" y="54" fill="#0f172a" font-size="8.5" font-weight="700">J₀</text>
          <text x="224" y="72" fill="#dc2626" font-size="8.5" font-weight="700">o&gt;</text>
          <text x="224" y="92" fill="#0f172a" font-size="8.5" font-weight="700">K₀</text>
          <text x="253" y="54" fill="#0f172a" font-size="8.5" font-weight="700">Q₀</text>
          <text x="252" y="92" fill="#0f172a" font-size="8.5" font-weight="700">Q₀'</text>
          <!-- FF1 -->
          <rect x="304" y="42" width="44" height="58" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="326" y="38" text-anchor="middle" fill="#2563eb" font-size="8.5" font-weight="700">FF1</text>
          <text x="308" y="54" fill="#0f172a" font-size="8.5" font-weight="700">J₁</text>
          <text x="308" y="72" fill="#dc2626" font-size="8.5" font-weight="700">o&gt;</text>
          <text x="308" y="92" fill="#0f172a" font-size="8.5" font-weight="700">K₁</text>
          <text x="337" y="54" fill="#0f172a" font-size="8.5" font-weight="700">Q₁</text>
          <text x="336" y="92" fill="#0f172a" font-size="8.5" font-weight="700">Q₁'</text>
          <!-- Connections -->
          <line x1="264" y1="50" x2="304" y2="50" stroke="#0f172a" stroke-width="1.4"/>
          <text x="284" y="47" text-anchor="middle" fill="#0d9488" font-size="8.5" font-weight="700">Q₀→J₁</text>
          <line x1="348" y1="88" x2="364" y2="88" stroke="#0f172a" stroke-width="1.4"/>
          <polyline points="364,88 364,29 206,29 206,50 220,50" fill="none" stroke="#2563eb" stroke-width="1.3"/>
          <text x="202" y="88" fill="#0f172a" font-size="8.5" font-weight="700">1→K₀</text>
          <text x="284" y="92" fill="#0f172a" font-size="8.5" font-weight="700">1→K₁</text>
          <text x="200" y="71" fill="#dc2626" font-size="8.5" font-weight="700">CK</text>
          <line x1="204" y1="68" x2="220" y2="68" stroke="#dc2626" stroke-width="1.3"/>
          <polyline points="212,68 212,107 294,107 294,68 304,68" fill="none" stroke="#dc2626" stroke-width="1.3"/>
          <text x="348" y="54" fill="#0d9488" font-size="8.5" font-weight="700">Q₁</text>
          <text x="284" y="117" text-anchor="middle" fill="#64748b" font-size="8">Active-low Clear sets Q₀=Q₁=0</text>

          <!-- Top-Right: Fig P-6.3 D-FF circuit -->
          <rect x="384" y="8" width="166" height="114" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="467" y="23" text-anchor="middle" fill="#0f172a" font-size="9.5" font-weight="700">Fig. P-6.3: D-FF Logic (6c)</text>
          <text x="392" y="45" fill="#0f172a" font-size="9" font-weight="700">A</text>
          <text x="392" y="61" fill="#0f172a" font-size="9" font-weight="700">B</text>
          <text x="392" y="88" fill="#0f172a" font-size="9" font-weight="700">C</text>
          <line x1="402" y1="42" x2="416" y2="42" stroke="#0f172a" stroke-width="1.3"/>
          <line x1="402" y1="58" x2="416" y2="58" stroke="#0f172a" stroke-width="1.3"/>
          <path d="M 412 36 Q 418 50 412 64" fill="none" stroke="#2563eb" stroke-width="1.4"/>
          <path d="M 416 36 Q 422 50 416 64 L 432 64 Q 444 50 432 36 Z" fill="#eff6ff" stroke="#2563eb" stroke-width="1.4"/>
          <line x1="402" y1="85" x2="414" y2="85" stroke="#0f172a" stroke-width="1.3"/>
          <polygon points="414,78 414,92 426,85" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <circle cx="428" cy="85" r="2.2" fill="#ffffff" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="438,50 448,50 448,60 456,60" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="431,85 448,85 448,74 456,74" fill="none" stroke="#0f172a" stroke-width="1.3"/>
          <path d="M 456 54 L 468 54 A 13 13 0 0 1 468 80 L 456 80 Z" fill="#fef3c7" stroke="#d97706" stroke-width="1.4"/>
          <line x1="481" y1="67" x2="494" y2="67" stroke="#0f172a" stroke-width="1.4"/>
          <rect x="494" y="54" width="38" height="48" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="500" y="70" fill="#0f172a" font-size="8.5" font-weight="700">D</text>
          <text x="522" y="70" fill="#0f172a" font-size="8.5" font-weight="700">Q</text>
          <text x="502" y="92" fill="#0f172a" font-size="8" font-weight="700">CK</text>
          <circle cx="491" cy="89" r="3" fill="#ffffff" stroke="#dc2626" stroke-width="1.5"/>
          <line x1="472" y1="89" x2="488" y2="89" stroke="#dc2626" stroke-width="1.4"/>
          <text x="458" y="93" fill="#dc2626" font-size="8.5" font-weight="700">CK</text>
          <line x1="532" y1="67" x2="544" y2="67" stroke="#0f172a" stroke-width="1.4"/>
          <text x="541" y="61" fill="#0d9488" font-size="9.5" font-weight="700">F</text>
          <text x="467" y="114" text-anchor="middle" fill="#64748b" font-size="8">D = (A ⊕ B) · C', initial F = 0</text>

          <!-- Bottom: Fig P-6.4 Timing Diagram Grid (8 cycles: x=60 to 540, 60px/cycle; Ck high at k*60+12 to k*60+42) -->
          <rect x="10" y="130" width="540" height="142" rx="7" fill="#f8fafc" stroke="#cbd5e1" stroke-width="1.2"/>
          <text x="280" y="145" text-anchor="middle" fill="#0f172a" font-size="10" font-weight="700">Fig. P-6.4: Timing Diagram for Part (6c.ii) — Sketch D and F</text>
          <!-- Vertical grid lines at falling edges (x = 102, 162, 222, 282, 342, 402, 462, 522) -->
          <g stroke="#cbd5e1" stroke-width="1" stroke-dasharray="3,2">
            <line x1="102" y1="150" x2="102" y2="264"/>
            <line x1="162" y1="150" x2="162" y2="264"/>
            <line x1="222" y1="150" x2="222" y2="264"/>
            <line x1="282" y1="150" x2="282" y2="264"/>
            <line x1="342" y1="150" x2="342" y2="264"/>
            <line x1="402" y1="150" x2="402" y2="264"/>
            <line x1="462" y1="150" x2="462" y2="264"/>
            <line x1="522" y1="150" x2="522" y2="264"/>
          </g>
          <!-- Labels -->
          <text x="44" y="167" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">Ck</text>
          <text x="44" y="191" text-anchor="end" fill="#d97706" font-size="9.5" font-weight="700">A</text>
          <text x="44" y="213" text-anchor="end" fill="#dc2626" font-size="9.5" font-weight="700">B</text>
          <text x="44" y="235" text-anchor="end" fill="#2563eb" font-size="9.5" font-weight="700">C</text>
          <text x="44" y="256" text-anchor="end" fill="#0d9488" font-size="9.5" font-weight="700">D, F</text>
          <!-- Ck waveform (high [12..42] inside each 60px cycle from x=60) -->
          <polyline points="60,170 72,170 72,154 102,154 102,170 132,170 132,154 162,154 162,170 192,170 192,154 222,154 222,170 252,170 252,154 282,154 282,170 312,170 312,154 342,154 342,170 372,170 372,154 402,154 402,170 432,170 432,154 462,154 462,170 492,170 492,154 522,154 522,170 540,170" fill="none" stroke="#0f172a" stroke-width="1.6"/>
          <!-- A: 0 [60..120], 1 [120..300], 0 [300..480], 1 [480..540] -->
          <polyline points="60,194 120,194 120,178 300,178 300,194 480,194 480,178 540,178" fill="none" stroke="#d97706" stroke-width="1.6"/>
          <!-- B: 0 [60..180], 1 [180..240], 0 [240..300], 1 [300..540] -->
          <polyline points="60,216 180,216 180,200 240,200 240,216 300,216 300,200 540,200" fill="none" stroke="#dc2626" stroke-width="1.6"/>
          <!-- C: 0 [60..240], 1 [240..300], 0 [300..360], 1 [360..420], 0 [420..540] -->
          <polyline points="60,238 240,238 240,222 300,222 300,238 360,238 360,222 420,222 420,238 540,238" fill="none" stroke="#2563eb" stroke-width="1.6"/>
          <!-- Blank trace guide for D, F -->
          <line x1="60" y1="260" x2="540" y2="260" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2,2"/>
          <text x="300" y="254" text-anchor="middle" fill="#64748b" font-size="8.5">(Sketch D(t) and F(t) across cycles 1–8 in your sketch pad)</text>
        </svg>`,
        diagramCaption: {
          en: "Fig. P-6.1: NAND D-Latch; Fig. P-6.2: Falling-edge JK counter; Fig. P-6.3 & P-6.4: D-FF circuit & timing waveforms.",
          zh: "圖 P-6.1：NAND 型 D 鎖存器；圖 P-6.2：負緣觸發 JK 計數器；圖 P-6.3 與 P-6.4：D 正反器電路與時序圖。"
        },
        sketchPrompt: "Sketch the aligned waveforms for D(t) and output F(t) across all 8 clock cycles in Fig. P-6.4 (assume F starts at 0).",
        parts: [
          { label: "(6a)", marks: 2, text: "For the NAND-based D latch in **Fig. P-6.1**, construct the state table $(E, D \\to Q_{n+1})$ for $(E=0, D=X)$, $(E=1, D=0)$, and $(E=1, D=1)$, and label each row as **Set**, **Reset**, or **Hold**." },
          { label: "(6b)", marks: 4, text: "Determine the functional behavior of the falling-edge JK counter in **Fig. P-6.2** ($J_0 = \\overline{Q_1}, K_0 = 1$, $J_1 = Q_0, K_1 = 1$, starting after Clear at $Q_1 Q_0 = 00$). Complete the state table for Clear and Cycles 1, 2, and 3." },
          { label: "(6c)", marks: 4, text: "For the D flip-flop circuit in **Fig. P-6.3** ($D = (A \\oplus B)\\overline{C}$, initial $F = 0$): **(i)** [1 mark] Is it positive-edge or negative-edge triggered? **(ii)** [3 marks] Sketch the timing waveforms for $D(t)$ and $F(t)$ across the 8 clock cycles in **Fig. P-6.4**." }
        ],
        solution: {
          steps: [
            "**(6a) D-Latch State Table:** For $E = 0, D = X$: both gating NAND outputs are $1$, so cross-coupled NANDs hold: $Q_{n+1} = Q_n$ (**Hold**) **[+0.5]**; For $E = 1, D = 0$: $S=0, R=1$ (active-low $\\overline{S}=1, \\overline{R}=0$ into cross-coupled NANDs), giving $Q_{n+1} = 0$ (**Reset**) **[+0.75]**; For $E = 1, D = 1$: $S=1, R=0$ (active-low $\\overline{S}=0, \\overline{R}=1$), giving $Q_{n+1} = 1$ (**Set**) **[+0.75]**.",
            "**(6b) JK Counter Table ($Q_1 Q_0$):** **Clear:** $Q_0=0, Q_1=0 \\implies J_0 = \\overline{Q_1} = 1, K_0=1; J_1 = Q_0 = 0, K_1=1$ **[+1]**; **Cycle 1 ($\\downarrow$):** FF0 toggles ($0\\to 1$), FF1 resets ($0\\to 0$) $\\implies Q_1 Q_0 = 01$ ($J_0=1, K_0=1; J_1=1, K_1=1$) **[+1]**; **Cycle 2 ($\\downarrow$):** FF0 toggles ($1\\to 0$), FF1 toggles ($0\\to 1$) $\\implies Q_1 Q_0 = 10$ ($J_0=0, K_0=1; J_1=0, K_1=1$) **[+1]**; **Cycle 3 ($\\downarrow$):** FF0 resets ($0\\to 0$), FF1 resets ($1\\to 0$) $\\implies Q_1 Q_0 = 00$. Thus it is a **Mod-3 synchronous counter** ($00 \\to 01 \\to 10 \\to 00$) **[+1]**.",
            "**(6c.i) Edge Type:** Because there is an inversion bubble on the clock input (**o>**), it is a **negative-edge-triggered (falling-edge)** D flip-flop **[+1]**.",
            "**(6c.ii) Timing Waveforms $D(t)$ and $F(t)$:** Compute $D = (A \\oplus B)\\overline{C}$ in each cycle $k=0\\dots 7$: **Cycle 0** ($0,0,0$): $D=0 \\implies$ Edge 1 ($\\downarrow$): $F \\leftarrow 0$; **Cycle 1** ($1,0,0$): $D=1 \\implies$ Edge 2 ($\\downarrow$): $F \\leftarrow 1$; **Cycle 2** ($1,1,0$): $D=0 \\implies$ Edge 3 ($\\downarrow$): $F \\leftarrow 0$; **Cycle 3** ($1,0,1$): $D=0 \\implies$ Edge 4 ($\\downarrow$): $F \\leftarrow 0$; **Cycle 4** ($0,1,0$): $D=1 \\implies$ Edge 5 ($\\downarrow$): $F \\leftarrow 1$; **Cycle 5** ($0,1,1$): $D=0 \\implies$ Edge 6 ($\\downarrow$): $F \\leftarrow 0$; **Cycle 6** ($0,1,0$): $D=1 \\implies$ Edge 7 ($\\downarrow$): $F \\leftarrow 1$; **Cycle 7** ($1,1,0$): $D=0 \\implies$ Edge 8 ($\\downarrow$): $F \\leftarrow 0$ **[+3]**."
          ],
          diagramSvg: `<svg viewBox="0 0 560 150" role="img" aria-label="Solution Timing Diagram for D and F across 8 clock cycles" style="width:100%;height:auto;max-width:560px;background:#ffffff;border-radius:8px;">
            <rect x="0" y="0" width="560" height="150" fill="#ffffff"/>
            <text x="280" y="18" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">Solution Fig. P-6 (6c.ii): Aligned Ck, D(t), and F(t) Waveforms</text>
            <!-- Falling edge markers at 102, 162, 222, 282, 342, 402, 462, 522 -->
            <g stroke="#dc2626" stroke-width="1" stroke-dasharray="3,3">
              <line x1="102" y1="26" x2="102" y2="138"/>
              <line x1="162" y1="26" x2="162" y2="138"/>
              <line x1="222" y1="26" x2="222" y2="138"/>
              <line x1="282" y1="26" x2="282" y2="138"/>
              <line x1="342" y1="26" x2="342" y2="138"/>
              <line x1="402" y1="26" x2="402" y2="138"/>
              <line x1="462" y1="26" x2="462" y2="138"/>
              <line x1="522" y1="26" x2="522" y2="138"/>
            </g>
            <text x="46" y="45" text-anchor="end" fill="#0f172a" font-size="10" font-weight="700">Ck</text>
            <polyline points="60,50 72,50 72,32 102,32 102,50 132,50 132,32 162,32 162,50 192,50 192,32 222,32 222,50 252,50 252,32 282,32 282,50 312,50 312,32 342,32 342,50 372,50 372,32 402,32 402,50 432,50 432,32 462,32 462,50 492,50 492,32 522,32 522,50 540,50" fill="none" stroke="#0f172a" stroke-width="1.6"/>
            <!-- D: 0[60..120], 1[120..180], 0[180..300], 1[300..360], 0[360..420], 1[420..480], 0[480..540] -->
            <text x="46" y="83" text-anchor="end" fill="#2563eb" font-size="10" font-weight="700">D(t)</text>
            <polyline points="60,88 120,88 120,66 180,66 180,88 300,88 300,66 360,66 360,88 420,88 420,66 480,66 480,88 540,88" fill="none" stroke="#2563eb" stroke-width="2.1"/>
            <!-- F: updates on falling edges: 0 until 162, 1[162..222], 0[222..342], 1[342..402], 0[402..462], 1[462..522], 0[522..540] -->
            <text x="46" y="121" text-anchor="end" fill="#0d9488" font-size="10" font-weight="700">F(t)</text>
            <polyline points="60,126 162,126 162,104 222,104 222,126 342,126 342,104 402,104 402,126 462,126 462,104 522,104 522,126 540,126" fill="none" stroke="#0d9488" stroke-width="2.3"/>
            <text x="300" y="143" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">F updates strictly on falling edges (red dashed lines)</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Fig. P-6 (6c.ii): D(t) and F(t) aligned to the 8 falling clock edges.",
            zh: "解答圖 P-6（6c.ii）：對齊 8 個負緣時脈的 D(t) 與 F(t) 波形。"
          },
          finalAnswer: "(6a) $E=0 \\to Q_n$ (Hold); $E=1, D=0 \\to 0$ (Reset); $E=1, D=1 \\to 1$ (Set); (6b) Mod-3 counter $00 \\to 01 \\to 10 \\to 00$; (6c.i) Negative-edge triggered; (6c.ii) $F$ pulses high in $x \\in [162, 222]$, $[342, 402]$, and $[462, 522]$ (cycles 2, 5, and 7)."
        }
      },

      // ----------------------------------------------------------------------
      // Q7 (10 Marks, type: "graph") — 555 Timer Astable & RB Design (D = 60%)
      // ----------------------------------------------------------------------
      {
        id: "e2420-p-q7",
        number: 7,
        title: "Timers and Counters — 555-Timer Astable Design & Waveforms",
        marks: 10,
        topic: "Ch 5 & 8: 555 Timer & Waveforms",
        type: "graph",
        stem: "**Fig. P-7.1** shows the internal and external circuit diagram of a 555-timer configured in astable oscillation mode, with external components $R_A = 2.0\\text{ k}\\Omega$, $R_B = 1.5\\text{ k}\\Omega$, and $C = 10\\,\\mu\\text{F}$.",
        diagramSvg: `<svg viewBox="0 0 540 205" role="img" aria-label="Fig P-7.1 555 Timer Astable Circuit Diagram" style="width:100%;height:auto;max-width:540px;background:#ffffff;border-radius:8px;">
          <rect x="0" y="0" width="540" height="205" fill="#ffffff"/>
          <text x="270" y="18" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Fig. P-7.1: 555-Timer Astable Circuit (R_A = 2 kΩ, R_B = 1.5 kΩ, C = 10 µF)</text>
          <!-- Vcc top rail -->
          <line x1="90" y1="34" x2="250" y2="34" stroke="#0f172a" stroke-width="1.8"/>
          <text x="170" y="29" text-anchor="middle" fill="#dc2626" font-size="10.5" font-weight="700">V_cc</text>
          <!-- External RA, RB, C -->
          <line x1="110" y1="34" x2="110" y2="48" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="100" y="48" width="20" height="30" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="95" y="67" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">R_A = 2 kΩ</text>
          <line x1="110" y1="78" x2="110" y2="96" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="100" y="96" width="20" height="30" fill="#ffffff" stroke="#0f172a" stroke-width="1.5"/>
          <text x="95" y="115" text-anchor="end" fill="#0f172a" font-size="9.5" font-weight="700">R_B = 1.5 kΩ</text>
          <line x1="110" y1="126" x2="110" y2="146" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="96" y1="146" x2="124" y2="146" stroke="#0f172a" stroke-width="2.2"/>
          <line x1="96" y1="154" x2="124" y2="154" stroke="#0f172a" stroke-width="2.2"/>
          <text x="128" y="154" fill="#2563eb" font-size="9.5" font-weight="700">C = 10 µF</text>
          <text x="95" y="142" text-anchor="end" fill="#2563eb" font-size="9.5" font-weight="700">V_c(t)</text>
          <line x1="110" y1="154" x2="110" y2="180" stroke="#0f172a" stroke-width="1.6"/>
          <!-- Discharge switch SW -->
          <polyline points="110,87 60,87 60,126" fill="none" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="60" y1="126" x2="50" y2="148" stroke="#dc2626" stroke-width="1.8"/>
          <text x="44" y="140" text-anchor="end" fill="#dc2626" font-size="9.5" font-weight="700">SW</text>
          <polyline points="60,150 60,180 250,180" fill="none" stroke="#0f172a" stroke-width="1.8"/>
          <!-- Internal 10k-10k-10k divider -->
          <line x1="205" y1="34" x2="205" y2="44" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="197" y="44" width="16" height="26" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
          <text x="217" y="61" fill="#0f172a" font-size="8.5" font-weight="700">10kΩ</text>
          <line x1="205" y1="70" x2="205" y2="92" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="197" y="92" width="16" height="26" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
          <text x="217" y="109" fill="#0f172a" font-size="8.5" font-weight="700">10kΩ</text>
          <line x1="205" y1="118" x2="205" y2="140" stroke="#0f172a" stroke-width="1.6"/>
          <rect x="197" y="140" width="16" height="26" fill="#f8fafc" stroke="#0f172a" stroke-width="1.4"/>
          <text x="217" y="157" fill="#0f172a" font-size="8.5" font-weight="700">10kΩ</text>
          <line x1="205" y1="166" x2="205" y2="180" stroke="#0f172a" stroke-width="1.6"/>
          <text x="216" y="83" fill="#dc2626" font-size="9" font-weight="700">⅔ V_cc</text>
          <text x="216" y="131" fill="#0d9488" font-size="9" font-weight="700">⅓ V_cc</text>
          <!-- CMP1 & CMP2 -->
          <polygon points="286,58 286,92 320,75" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="292" y="70" fill="#0f172a" font-size="9" font-weight="700">+</text>
          <text x="292" y="86" fill="#0f172a" font-size="9" font-weight="700">−</text>
          <text x="303" y="54" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">CMP1</text>
          <polygon points="286,116 286,150 320,133" fill="#eff6ff" stroke="#2563eb" stroke-width="1.6"/>
          <text x="292" y="128" fill="#0f172a" font-size="9" font-weight="700">+</text>
          <text x="292" y="144" fill="#0f172a" font-size="9" font-weight="700">−</text>
          <text x="303" y="162" text-anchor="middle" fill="#2563eb" font-size="9" font-weight="700">CMP2</text>
          <!-- Inputs to CMP1/2 -->
          <line x1="205" y1="84" x2="286" y2="84" stroke="#0f172a" stroke-width="1.3"/>
          <line x1="205" y1="125" x2="286" y2="125" stroke="#0f172a" stroke-width="1.3"/>
          <polyline points="110,136 268,136 268,66 286,66" fill="none" stroke="#2563eb" stroke-width="1.3"/>
          <line x1="268" y1="136" x2="268" y2="141" stroke="#2563eb" stroke-width="1.3"/>
          <line x1="268" y1="141" x2="286" y2="141" stroke="#2563eb" stroke-width="1.3"/>
          <!-- SR Latch block -->
          <line x1="320" y1="75" x2="364" y2="75" stroke="#0f172a" stroke-width="1.5"/>
          <line x1="320" y1="133" x2="364" y2="133" stroke="#0f172a" stroke-width="1.5"/>
          <text x="354" y="70" fill="#0f172a" font-size="9.5" font-weight="700">R</text>
          <text x="354" y="128" fill="#0f172a" font-size="9.5" font-weight="700">S</text>
          <rect x="364" y="60" width="84" height="88" rx="6" fill="#ecfdf5" stroke="#0d9488" stroke-width="1.8"/>
          <text x="406" y="108" text-anchor="middle" fill="#0f172a" font-size="10.5" font-weight="700">SR Latch</text>
          <line x1="448" y1="80" x2="494" y2="80" stroke="#0f172a" stroke-width="1.6"/>
          <line x1="448" y1="128" x2="494" y2="128" stroke="#0f172a" stroke-width="1.6"/>
          <text x="498" y="84" fill="#0d9488" font-size="11" font-weight="700">Q (Out)</text>
          <text x="498" y="132" fill="#dc2626" font-size="11" font-weight="700">Q'</text>
          <polyline points="470,128 470,192 48,192 48,144" fill="none" stroke="#dc2626" stroke-width="1.3" stroke-dasharray="4,2"/>
        </svg>`,
        diagramCaption: {
          en: "Fig. P-7.1: 555-timer astable circuit with R_A = 2.0 kΩ, R_B = 1.5 kΩ, and C = 10 µF.",
          zh: "圖 P-7.1：555 計時器無穩態振盪電路（R_A = 2.0 kΩ、R_B = 1.5 kΩ、C = 10 µF）。"
        },
        sketchPrompt: "For part (7c), sketch V_c(t) (between 1/3 V_cc and 2/3 V_cc) and output Q(t) over two complete cycles (2T'), labeling t'_1, t'_2, and T'.",
        parts: [
          { label: "(7a)", marks: 4, text: "Find the switching frequency $f_s$ and oscillation period $T$ of the 555-timer circuit in **Fig. P-7.1**." },
          { label: "(7b)", marks: 3, text: "Calculate the charging interval $t_1$, discharging interval $t_2$, and duty ratio $D$ (in $\\%$) of the circuit in **Fig. P-7.1**." },
          { label: "(7c)", marks: 3, text: "Keeping $R_A = 2.0\\text{ k}\\Omega$ and $C = 10\\,\\mu\\text{F}$ fixed, find the new value of $R_B$ required to achieve a duty ratio of $D = 60\\%$, compute the resulting new frequency $f_s'$, and sketch the steady-state waveforms of $V_c(t)$ and $Q(t)$ over two periods." }
        ],
        solution: {
          steps: [
            "**(7a) Frequency & Period:** Using $f_s = \\frac{1}{T} = \\frac{1}{0.693 \\times C(R_A + 2R_B)}$ **[+1]**: $R_A + 2R_B = 2000 + 2(1500) = 5000\\,\\Omega = 5.0\\text{ k}\\Omega$ **[+1]**; $T = 0.693 \\times (10 \\times 10^{-6}) \\times 5000 = 0.03465\\text{ s} = 34.65\\text{ ms}$ **[+1]**; $f_s = \\frac{1}{0.03465} = 28.86\\text{ Hz}$ **[+1]**.",
            "**(7b) Charging/Discharging Times & Duty Ratio:** $t_1 = 0.693(R_A + R_B)C = 0.693(3500)(10\\times 10^{-6}) = 24.26\\text{ ms}$ **[+1]**; $t_2 = 0.693 R_B C = 0.693(1500)(10\\times 10^{-6}) = 10.40\\text{ ms}$ **[+1]**; $D = \\frac{R_A + R_B}{R_A + 2R_B} = \\frac{2000 + 1500}{5000} = 0.70 = 70\\%$ **[+1]**.",
            "**(7c) Design $R_B$ for $D = 60\\%$ & Sketch:** Set $\\frac{R_A + R_B}{R_A + 2R_B} = 0.60 \\implies R_A + R_B = 0.60 R_A + 1.20 R_B \\implies 0.40 R_A = 0.20 R_B \\implies R_B = 2 R_A = 4.0\\text{ k}\\Omega$ **[+1.5]**. New period $T' = 0.693(10\\times 10^{-6})(2000 + 8000) = 69.30\\text{ ms}$ ($t_1' = 41.58\\text{ ms}, t_2' = 27.72\\text{ ms}$), giving $f_s' = 14.43\\text{ Hz}$ **[+0.5]**. Sketch shows $V_c(t)$ oscillating exponentially between $\\frac{1}{3}V_{cc}$ and $\\frac{2}{3}V_{cc}$ aligned with $Q(t)$ high during $t_1'$ and low during $t_2'$ **[+1]**."
          ],
          diagramSvg: `<svg viewBox="0 0 540 190" role="img" aria-label="Solution 555 Timer Vc(t) and Q(t) Waveforms for D = 60%" style="width:100%;height:auto;max-width:540px;background:#ffffff;border-radius:8px;">
            <defs>
              <marker id="arr-e2420-q7s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
              </marker>
            </defs>
            <rect x="0" y="0" width="540" height="190" fill="#ffffff"/>
            <text x="270" y="18" text-anchor="middle" fill="#0f172a" font-size="11" font-weight="700">Solution Fig. P-7 (7c): 555 Waveforms at D = 60% (T' = 69.3 ms, f_s' = 14.43 Hz)</text>
            <!-- Top: Vc(t), 1 cycle = 200px (t1'=120px, t2'=80px) from x=70 -->
            <line x1="70" y1="106" x2="510" y2="106" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr-e2420-q7s)"/>
            <line x1="70" y1="106" x2="70" y2="28" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr-e2420-q7s)"/>
            <line x1="70" y1="42" x2="495" y2="42" stroke="#dc2626" stroke-width="1.1" stroke-dasharray="3,3"/>
            <line x1="70" y1="80" x2="495" y2="80" stroke="#0d9488" stroke-width="1.1" stroke-dasharray="3,3"/>
            <text x="64" y="46" text-anchor="end" fill="#dc2626" font-size="9.5" font-weight="700">⅔ V_cc</text>
            <text x="64" y="84" text-anchor="end" fill="#0d9488" font-size="9.5" font-weight="700">⅓ V_cc</text>
            <text x="28" y="64" fill="#2563eb" font-size="10" font-weight="700">V_c(t)</text>
            <!-- Waveforms: t1' = 120px (70->190, 270->390), t2' = 80px (190->270, 390->470) -->
            <path d="M 70 80 Q 124 52 190 42 Q 224 64 270 80 Q 324 52 390 42 Q 424 64 470 80" fill="none" stroke="#2563eb" stroke-width="2.4"/>
            <line x1="190" y1="42" x2="190" y2="170" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
            <line x1="270" y1="80" x2="270" y2="170" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
            <line x1="390" y1="42" x2="390" y2="170" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>
            <line x1="470" y1="80" x2="470" y2="170" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,2"/>

            <!-- Bottom: Q(t) -->
            <line x1="70" y1="166" x2="510" y2="166" stroke="#0f172a" stroke-width="1.4" marker-end="url(#arr-e2420-q7s)"/>
            <line x1="70" y1="166" x2="70" y2="118" stroke="#0f172a" stroke-width="1.4"/>
            <text x="58" y="144" text-anchor="end" fill="#d97706" font-size="10.5" font-weight="700">Q(t)</text>
            <polyline points="70,130 190,130 190,166 270,166 270,130 390,130 390,166 470,166" fill="none" stroke="#d97706" stroke-width="2.4"/>
            <text x="130" y="180" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">t₁' = 41.58 ms (60%)</text>
            <text x="230" y="180" text-anchor="middle" fill="#0f172a" font-size="9" font-weight="700">t₂' = 27.72 ms</text>
            <text x="270" y="118" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">T' = 69.30 ms</text>
            <text x="470" y="118" text-anchor="middle" fill="#dc2626" font-size="9" font-weight="700">2T' = 138.6 ms</text>
          </svg>`,
          diagramCaption: {
            en: "Solution Fig. P-7 (7c): 555-timer waveforms at D = 60% with R_B = 4.0 kΩ.",
            zh: "解答圖 P-7（7c）：當 R_B = 4.0 kΩ、佔空比 D = 60% 時之 555 輸出波形。"
          },
          finalAnswer: "(7a) $T = 34.65\\text{ ms}$, $f_s = 28.86\\text{ Hz}$; (7b) $t_1 = 24.26\\text{ ms}$, $t_2 = 10.40\\text{ ms}$, $D = 70\\%$; (7c) $R_B = 4.0\\text{ k}\\Omega$, $f_s' = 14.43\\text{ Hz}$ ($T' = 69.30\\text{ ms}$)."
        }
      }
    ]
  }
};
