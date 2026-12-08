// ============================================================================
// MECH 2310 (L2) — Thermodynamics: Detailed Notes (7 Chapters, EN + ZH) &
// Homework-Aligned Written Mock Paper (150 min, 100 marks, 0 MCQs)
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["mech-2310"] = {
  detailedNotes: [
    // ========================================================================
    // CHAPTER 1
    // ========================================================================
    {
      id: "m2310-ch1",
      title: {
        en: "Chapter 1: Basic Concepts, Systems, Pressure, Manometry & SI Units",
        zh: "第 1 章：基本概念、熱力學系統、壓力測量與國際單位制（SI）"
      },
      subtitle: {
        en: "Open vs. Closed Systems · State Postulate · Gauge/Absolute Pressure · U-Tube & Piston Manometry",
        zh: "開放與封閉系統 · 狀態假設 · 表壓與絕對壓力 · U 型管與活塞壓力計（對齊 HW1）"
      },
      concepts: [
        {
          en: "**System Classification & Boundaries**: A **Closed System (Control Mass)** has a fixed mass $m$—only energy ($Q, W$) can cross its boundary (e.g., sealed piston–cylinder). An **Open System (Control Volume)** allows both mass and energy to cross a real or imaginary control surface (e.g., turbine, nozzle, valve). An **Isolated System** permits neither mass nor energy transfer.",
          zh: "**系統分類與邊界**：**封閉系統（控制質量）**具有固定質量 $m$，只有能量（熱量 $Q$、功 $W$）能穿過邊界（如密封活塞氣缸）。**開放系統（控制體積）**允許質量與能量同時穿過控制面（如渦輪機、噴嘴、閥門）。**孤立系統**則完全不與外界交換質量與能量。"
        },
        {
          en: "**Intensive vs. Extensive Properties & State Postulate**: **Intensive properties** ($T, P, \\rho, v, u, h, s$) are independent of system mass, whereas **extensive properties** ($m, V, U, H, S$) scale proportionally with mass (dividing by $m$ gives specific intensive properties, e.g., $v = V/m$). By the **State Postulate**, the thermodynamic state of a simple compressible system is completely fixed by **two independent, intensive properties**.",
          zh: "**強度性質與廣度性質及狀態假設**：**強度性質**（$T, P, \\rho, v, u, h, s$）與系統質量無關；**廣度性質**（$m, V, U, H, S$）則與質量成正比（除以質量 $m$ 即得比性質，如 $v = V/m$）。根據**狀態假設**，簡單可壓縮系統的平衡狀態可由**兩個獨立的強度性質**完全確定。"
        },
        {
          en: "**Absolute, Gauge & Vacuum Pressure**: Thermodynamic equations of state (such as $Pv = RT$ and steam tables) ALWAYS require **absolute pressure** $P_{\\text{abs}}$. Pressure gauges measure relative to local atmospheric pressure $P_{\\text{atm}}$: $$P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}, \\qquad P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}}.$$",
          zh: "**絕對壓力、表壓與真空度**：熱力學狀態方程式（如 $Pv = RT$ 及水蒸汽表）一律必須使用**絕對壓力** $P_{\\text{abs}}$。壓力表量測相對於當地大氣壓 $P_{\\text{atm}}$ 的差值：$$P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}}, \\qquad P_{\\text{abs}} = P_{\\text{atm}} - P_{\\text{vac}}.$$"
        },
        {
          en: "**Hydrostatics, Manometers & Piston Equilibrium**: In a stationary fluid of density $\\rho$, pressure increases linearly with depth $h$: $\\Delta P = \\rho g h$ (in Pa when $\\rho$ is in $\\text{kg/m}^3$, $g$ in $\\text{m/s}^2$, $h$ in $\\text{m}$). For a frictionless vertical piston of mass $m_p$ and cross-sectional area $A$, vertical force equilibrium gives: $$P_{\\text{gas}} = P_{\\text{atm}} + \\frac{m_p g}{A}.$$ Watch SI unit conversions carefully: $1\\text{ bar} = 100\\text{ kPa}$, $1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$, $1\\text{ atm} = 101.325\\text{ kPa}$, and $1\\text{ psi} \\approx 6.89476\\text{ kPa}$.",
          zh: "**流體靜力學、U 型管與活塞力平衡**：靜止流體中，壓力隨深度 $h$ 線性增加：$\\Delta P = \\rho g h$（當 $\\rho$ 為 $\\text{kg/m}^3$、$g$ 為 $\\text{m/s}^2$、$h$ 為 $\\text{m}$ 時單位為 $\\text{Pa}$）。對於質量 $m_p$、截面積 $A$ 的無摩擦垂直活塞，鉛直力平衡給出：$$P_{\\text{gas}} = P_{\\text{atm}} + \\frac{m_p g}{A}.$$ 務必熟記國際單位換算：$1\\text{ bar} = 100\\text{ kPa}$、$1\\text{ kPa}\\cdot\\text{m}^3 = 1\\text{ kJ}$、$1\\text{ atm} = 101.325\\text{ kPa}$、$1\\text{ psi} \\approx 6.89476\\text{ kPa}$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 220" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Piston-cylinder force balance and multi-fluid U-tube manometer schematic">
        <defs>
          <marker id="arr-m2310-ch1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
          <marker id="arr-m2310-ch1-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <!-- Left: Piston-Cylinder FBD -->
        <text x="135" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">1. Piston Force Balance (活塞力平衡)</text>
        <path d="M 65 40 L 65 188 L 205 188 L 205 40" fill="none" stroke="#334155" stroke-width="3"/>
        <rect x="67" y="106" width="136" height="80" fill="#fee2e2" opacity="0.7"/>
        <rect x="67" y="88" width="136" height="18" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
        <text x="135" y="101" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Piston (m_p, A)</text>
        <text x="135" y="152" text-anchor="middle" font-size="12" font-weight="700" fill="#b91c1c">Gas: P_abs</text>
        <!-- Force arrows on piston -->
        <line x1="100" y1="52" x2="100" y2="84" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-m2310-ch1-b)"/>
        <text x="96" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">P_atm·A</text>
        <line x1="168" y1="52" x2="168" y2="84" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-m2310-ch1-b)"/>
        <text x="172" y="47" text-anchor="middle" font-size="10" font-weight="700" fill="#2563eb">W = m_p·g</text>
        <line x1="135" y1="134" x2="135" y2="109" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-ch1)"/>
        <text x="135" y="206" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">P_gas = P_atm + m_p·g / A</text>

        <!-- Divider -->
        <line x1="275" y1="20" x2="275" y2="205" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>

        <!-- Right: Multi-fluid U-tube Manometer -->
        <text x="440" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">2. U-Tube Manometer (U型管壓力計)</text>
        <!-- Tank -->
        <rect x="300" y="62" width="66" height="58" rx="6" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
        <text x="333" y="95" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">P_A</text>
        <!-- Tube path filled with fluids -->
        <path d="M 366 90 L 400 90 L 400 165 A 45 35 0 0 0 490 165 L 490 42" fill="none" stroke="#334155" stroke-width="14" stroke-linecap="butt"/>
        <!-- Fluid 1 (water from tank to left level y=155) -->
        <path d="M 366 90 L 400 90 L 400 155" fill="none" stroke="#60a5fa" stroke-width="10"/>
        <!-- Mercury in bottom U (y=155 left to y=125 right) -->
        <path d="M 400 155 L 400 165 A 45 35 0 0 0 490 165 L 490 125" fill="none" stroke="#64748b" stroke-width="10"/>
        <!-- Oil on top right (y=125 to y=65) -->
        <path d="M 490 125 L 490 65" fill="none" stroke="#f59e0b" stroke-width="10"/>
        <!-- Datum line -->
        <line x1="382" y1="155" x2="510" y2="155" stroke="#dc2626" stroke-width="1.4" stroke-dasharray="4,3"/>
        <text x="515" y="158" font-size="9.5" font-weight="700" fill="#dc2626">Datum (等壓面)</text>
        <!-- Height labels -->
        <text x="383" y="128" text-anchor="end" font-size="10" font-weight="700" fill="#1d4ed8">h₁ (ρ₁)</text>
        <text x="512" y="142" font-size="10" font-weight="700" fill="#475569">h₂ (Hg)</text>
        <text x="512" y="96" font-size="10" font-weight="700" fill="#b45309">h₃ (Oil)</text>
        <text x="490" y="34" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">P_atm</text>
        <text x="440" y="212" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">P_A + ρ₁gh₁ − ρ_Hg·gh₂ − ρ_oil·gh₃ = P_atm</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 1.1: Left — Free-body diagram of a vertical piston–cylinder device. Right — Multi-fluid U-tube manometer solved by marching along a continuous fluid column from A to the open atmosphere.",
        zh: "圖 1.1：左圖為垂直活塞氣缸的自由體圖力平衡；右圖為多流體 U 型管壓力計，沿連續流體從 A 點逐步加減靜壓至大氣開口端。"
      },
      methodSteps: [
        {
          en: "**Identify the System & Boundary**: State whether the control region is closed (fixed mass) or open (control volume), and draw a Free Body Diagram (FBD) for any piston, valve, or petcock.",
          zh: "**確認系統與邊界**：先判斷為封閉系統或開放系統，並對任何活塞、閥蓋或安全閥繪製完整自由體圖（FBD）。"
        },
        {
          en: "**Convert All Inputs to Consistent SI Units**: Convert $\\text{cm}, \\text{mm} \\to \\text{m}$, $\\text{mm}^2 \\to \\text{m}^2$ ($\\times 10^{-6}$), $\\text{bar} \\to \\text{kPa}$ ($\\times 100$), and $T(^\\circ\\text{C}) \\to T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$.",
          zh: "**統一轉換為標準 SI 單位**：將 $\\text{cm}, \\text{mm}$ 轉為 $\\text{m}$、$\\text{mm}^2$ 乘以 $10^{-6}$ 轉為 $\\text{m}^2$、$\\text{bar}$ 乘以 $100$ 轉為 $\\text{kPa}$，溫度一律加 $273.15$ 轉為 $\\text{K}$。"
        },
        {
          en: "**Apply the Manometer Marching Rule**: Start at point 1 ($P_1$). Add $+\\rho g h$ when moving **downward** and subtract $-\\rho g h$ when moving **upward** across each fluid layer until reaching point 2 ($P_2$).",
          zh: "**套用 U 型管壓力計逐步計算法**：從起點壓力 $P_1$ 出發，穿過每層流體時**向下加** $+\\rho g h$、**向上減** $-\\rho g h$，直至終點 $P_2$。"
        },
        {
          en: "**Distinguish Gauge vs. Absolute Pressure**: Divide $\\text{Pa}$ by $1000$ to report $\\text{kPa}$, and check whether the question asks for gauge pressure ($P_{\\text{abs}} - P_{\\text{atm}}$) or absolute pressure ($P_{\\text{abs}}$).",
          zh: "**區分表壓與絕對壓力**：將 $\\text{Pa}$ 除以 $1000$ 化為 $\\text{kPa}$，並核對題目要求的是表壓（$P_{\\text{abs}} - P_{\\text{atm}}$）還是絕對壓力（$P_{\\text{abs}}$）。"
        }
      ],
      workedExample: {
        problem: {
          en: "A vertical piston–cylinder device contains a gas with a frictionless piston of mass $m_p = 60\\text{ kg}$ and cross-sectional area $A = 0.04\\text{ m}^2$. Local atmospheric pressure is $P_{\\text{atm}} = 0.97\\text{ bar}$ and $g = 9.81\\text{ m/s}^2$. (a) Find the absolute pressure inside the cylinder in $\\text{kPa}$. (b) What column height of mercury ($\\rho_{\\text{Hg}} = 13{,}600\\text{ kg/m}^3$) corresponds to this gauge pressure?",
          zh: "一垂直活塞氣缸裝置內含氣體，無摩擦活塞質量 $m_p = 60\\text{ kg}$、截面積 $A = 0.04\\text{ m}^2$。當地大氣壓為 $P_{\\text{atm}} = 0.97\\text{ bar}$，重力加速度 $g = 9.81\\text{ m/s}^2$。(a) 求氣缸內氣體的絕對壓力（以 $\\text{kPa}$ 計）；(b) 此表壓相當於多少毫米水銀柱（$\\rho_{\\text{Hg}} = 13{,}600\\text{ kg/m}^3$）？"
        },
        steps: [
          {
            en: "Convert atmospheric pressure to $\\text{kPa}$: $P_{\\text{atm}} = 0.97\\text{ bar} \\times 100\\text{ kPa/bar} = 97.00\\text{ kPa}$.",
            zh: "將大氣壓力換算為 $\\text{kPa}$：$P_{\\text{atm}} = 0.97\\text{ bar} \\times 100\\text{ kPa/bar} = 97.00\\text{ kPa}$。"
          },
          {
            en: "Apply vertical force balance on the piston: $P_{\\text{gas}} A = P_{\\text{atm}} A + m_p g \\implies P_{\\text{gauge}} = \\frac{m_p g}{A} = \\frac{60 \\times 9.81}{0.04} = 14{,}715\\text{ Pa} = 14.715\\text{ kPa}$.",
            zh: "對活塞列鉛直力平衡：$P_{\\text{gas}} A = P_{\\text{atm}} A + m_p g \\implies P_{\\text{gauge}} = \\frac{m_p g}{A} = \\frac{60 \\times 9.81}{0.04} = 14{,}715\\text{ Pa} = 14.715\\text{ kPa}$。"
          },
          {
            en: "Compute absolute pressure: $P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}} = 97.00 + 14.715 = 111.72\\text{ kPa}$.",
            zh: "計算絕對壓力：$P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gauge}} = 97.00 + 14.715 = 111.72\\text{ kPa}$。"
          },
          {
            en: "Convert gauge pressure to $\\text{mmHg}$: $h_{\\text{Hg}} = \\frac{P_{\\text{gauge}}}{\\rho_{\\text{Hg}} g} = \\frac{14{,}715}{13{,}600 \\times 9.81} = 0.11029\\text{ m} = 110.3\\text{ mmHg}$.",
            zh: "將表壓換算為水銀柱高度：$h_{\\text{Hg}} = \\frac{P_{\\text{gauge}}}{\\rho_{\\text{Hg}} g} = \\frac{14{,}715}{13{,}600 \\times 9.81} = 0.11029\\text{ m} = 110.3\\text{ mmHg}$。"
          }
        ],
        answer: {
          en: "$P_{\\text{abs}} = 111.72\\text{ kPa}$, $h_{\\text{Hg}} = 110.3\\text{ mmHg}$.",
          zh: "絕對壓力 $P_{\\text{abs}} = 111.72\\text{ kPa}$，水銀柱高度 $h_{\\text{Hg}} = 110.3\\text{ mmHg}$。"
        }
      },
      examTraps: [
        {
          en: "**Area unit conversion trap**: For a circular opening or piston (e.g., $A = 4\\text{ mm}^2$ or $d = 14\\text{ cm}$), forgetting that $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$ (not $10^{-3}$) or using diameter instead of radius in $\\pi d^2/4$ causes a $4\\times$ or $1000\\times$ error!",
          zh: "**面積單位陷阱**：計算圓孔或活塞面積時（如 $A = 4\\text{ mm}^2$ 或 $d = 14\\text{ cm}$），務必記住 $1\\text{ mm}^2 = 10^{-6}\\text{ m}^2$（不是 $10^{-3}$），且圓面積是 $\\pi d^2 / 4$ 而非 $\\pi d^2$！"
        },
        {
          en: "**Gas heating in an unconstrained piston–cylinder**: If heat is added slowly to a free vertical piston (with no stops or springs), its volume doubles while **pressure stays constant** ($P = P_{\\text{atm}} + m_p g/A$), because neither $m_p$ nor $A$ changed!",
          zh: "**無檔塊氣缸加熱誤區**：若對無檔塊且無彈簧的自由垂直活塞緩慢加熱使體積加倍，只要 $m_p$ 與 $A$ 不變，缸內**壓力維持恆定**（$P = P_{\\text{atm}} + m_p g/A$）！"
        },
        {
          en: "**Mixing $\\text{Pa}$ and $\\text{kPa}$ in hydrostatics**: $\\rho g h$ gives **Pascals ($\\text{Pa}$)**, whereas $P_{\\text{atm}}$ is almost always given in **$\\text{kPa}$** or **$\\text{bar}$**. Always divide $\\rho g h$ by $1000$ before adding to $\\text{kPa}$!",
          zh: "**混淆 $\\text{Pa}$ 與 $\\text{kPa}$**：$\\rho g h$ 算出的單位是 **$\\text{Pa}$**，而 $P_{\\text{atm}}$ 通常是 **$\\text{kPa}$** 或 **$\\text{bar}$**。相加前務必將 $\\rho g h$ 除以 $1000$ 轉成 $\\text{kPa}$！"
        }
      ]
    },

    // ========================================================================
    // CHAPTER 2
    // ========================================================================
    {
      id: "m2310-ch2",
      title: {
        en: "Chapter 2: Forms of Energy, Energy Transfer & First Law Overview",
        zh: "第 2 章：能量形式、能量傳遞與熱力學第一定律總覽"
      },
      subtitle: {
        en: "Internal, Kinetic & Potential Energy · Heat vs. Work · Shaft/Electrical Work · Component Efficiencies",
        zh: "內能、動能與位能 · 熱與功的差異 · 軸功與電功 · 機械／馬達／泵浦效率（對齊 HW2）"
      },
      concepts: [
        {
          en: "**Macroscopic vs. Microscopic Energy**: Total energy of a system is $E = U + KE + PE$, where $U$ is microscopic **internal energy** (molecular motion/bonds), $KE = \\frac{1}{2}mV^2$ is macroscopic kinetic energy, and $PE = mgz$ is gravitational potential energy. For flowing streams, mechanical energy per unit mass is $e_{\\text{mech}} = \\frac{P}{\\rho} + \\frac{V^2}{2} + gz$.",
          zh: "**宏觀能與微觀能**：系統總能量為 $E = U + KE + PE$，其中 $U$ 為微觀**內能**（分子動能與鍵能），$KE = \\frac{1}{2}mV^2$ 為宏觀動能，$PE = mgz$ 為重力位能。流動流體的單位質量機械能為 $e_{\\text{mech}} = \\frac{P}{\\rho} + \\frac{V^2}{2} + gz$。"
        },
        {
          en: "**Heat ($Q$) and Work ($W$) as Path Functions**: Neither $Q$ nor $W$ is a thermodynamic property—they exist ONLY as energy crossing a boundary during a process (so $\\Delta Q$ is meaningless; write $Q_{12}$ or $\\int_1^2 \\delta Q$). **Heat** is driven solely by a temperature difference ($\\Delta T$); any other boundary energy transfer (electrical, shaft, spring, boundary expansion) is **work**.",
          zh: "**熱量（$Q$）與功（$W$）為路徑函數**：$Q$ 與 $W$ 皆非熱力學性質，僅在過程進行時跨越系統邊界存在（不可寫成 $\\Delta Q$，應寫作 $Q_{12}$ 或 $\\int_1^2 \\delta Q$）。**熱傳**只由溫差 $\\Delta T$ 驅動；其餘所有跨邊界能量傳遞（電功、軸功、彈簧功、邊界功）皆歸類為**功**。"
        },
        {
          en: "**Mechanical, Shaft & Electrical Work Rates**: Power is the time rate of work ($\\dot{W}$ in $\\text{W}$ or $\\text{kW}$, with $1\\text{ hp} = 745.7\\text{ W}$). Key forms include **electrical power** $\\dot{W}_e = V I$ (or $I^2 R$), **rotating shaft power** $\\dot{W}_{\\text{sh}} = 2\\pi \\dot{n} \\tau$ ($\\dot{n}$ in rev/s, $\\tau$ torque in $\\text{N}\\cdot\\text{m}$), and **gravitational hoisting/elevator power** $\\dot{W}_g = (m_{\\text{net}} g + F_{\\text{fric}})V$.",
          zh: "**機械功、軸功與電功率**：功率為做功速率（$\\dot{W}$，單位 $\\text{W}$ 或 $\\text{kW}$，$1\\text{ hp} = 745.7\\text{ W}$）。常見形式包括**電功率** $\\dot{W}_e = V I$（或 $I^2 R$）、**轉軸功率** $\\dot{W}_{\\text{sh}} = 2\\pi \\dot{n} \\tau$（$\\dot{n}$ 為每秒轉數，$\\tau$ 為扭矩 $\\text{N}\\cdot\\text{m}$）與**升降機／重力克服摩擦力功率** $\\dot{W}_g = (m_{\\text{net}} g + F_{\\text{fric}})V$。"
        },
        {
          en: "**General Energy Balance & Conversion Efficiency**: Conservation of energy states $E_{\\text{in}} - E_{\\text{out}} = \\Delta E_{\\text{system}}$ (or in rate form $\\dot{E}_{\\text{in}} - \\dot{E}_{\\text{out}} = dE_{\\text{system}}/dt$). For energy-conversion devices, efficiency is always $\\eta = \\frac{\\text{Desired Output}}{\\text{Required Input}} \\le 1$. Overall efficiency of chained components is the **product** of individual efficiencies: $\\eta_{\\text{overall}} = \\eta_{\\text{motor}} \\cdot \\eta_{\\text{pump/gear}}$.",
          zh: "**一般能量守恆與轉換效率**：能量守恆定律為 $E_{\\text{in}} - E_{\\text{out}} = \\Delta E_{\\text{system}}$（速率形式 $\\dot{E}_{\\text{in}} - \\dot{E}_{\\text{out}} = dE_{\\text{system}}/dt$）。能量轉換效率永遠定義為 $\\eta = \\frac{\\text{期望輸出}}{\\text{所需輸入}} \\le 1$；串聯多級設備的總效率等於各級效率之**乘積**：$\\eta_{\\text{overall}} = \\eta_{\\text{motor}} \\cdot \\eta_{\\text{pump/gear}}$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 185" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Energy conversion chain from electrical motor to pump and fluid mechanical energy">
        <defs>
          <marker id="arr-m2310-ch2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
          <marker id="arr-m2310-ch2-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <text x="300" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Motor–Pump Energy Chain &amp; Losses (馬達與泵浦能量轉換鏈)</text>
        <!-- Elec input arrow -->
        <line x1="25" y1="88" x2="98" y2="88" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-m2310-ch2)"/>
        <text x="60" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#1d4ed8">Ẇ_elec</text>
        <text x="60" y="106" text-anchor="middle" font-size="9.5" fill="#475569">(Input)</text>
        <!-- Motor Box -->
        <rect x="104" y="54" width="118" height="68" rx="8" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
        <text x="163" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#1e3a8a">Motor (馬達)</text>
        <text x="163" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#1d4ed8">η_motor = Ẇ_sh / Ẇ_elec</text>
        <!-- Motor waste heat -->
        <line x1="163" y1="122" x2="163" y2="162" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-m2310-ch2-r)"/>
        <text x="163" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Q̇_loss,m = (1−η_m)Ẇ_elec</text>
        <!-- Shaft link -->
        <line x1="222" y1="88" x2="292" y2="88" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-m2310-ch2)"/>
        <text x="257" y="75" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Ẇ_shaft</text>
        <!-- Pump Box -->
        <rect x="298" y="54" width="128" height="68" rx="8" fill="#f0fdf4" stroke="#16a34a" stroke-width="2"/>
        <text x="362" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="#14532d">Pump / Turbine</text>
        <text x="362" y="100" text-anchor="middle" font-size="11" font-weight="600" fill="#15803d">η_p = ΔĖ_mech / Ẇ_sh</text>
        <!-- Pump waste heat -->
        <line x1="362" y1="122" x2="362" y2="162" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-m2310-ch2-r)"/>
        <text x="362" y="176" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Q̇_loss,p (摩擦熱損)</text>
        <!-- Fluid output -->
        <line x1="426" y1="88" x2="500" y2="88" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-m2310-ch2)"/>
        <text x="545" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">ΔĖ_mech,fluid</text>
        <text x="545" y="96" text-anchor="middle" font-size="10" fill="#334155">= ṁ(ΔP/ρ + ΔV²/2 + gΔz)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 2.1: Energy flow and efficiency definitions across a motor-driven pump. All electrical power that does not become useful fluid mechanical energy ends up as heat in the room/fluid.",
        zh: "圖 2.1：馬達驅動泵浦的能量傳遞鏈與效率定義。未轉化為流體機械能的電功最終全數轉化為熱損進入環境或流體。"
      },
      methodSteps: [
        {
          en: "**Draw the Energy Conversion Chain**: Separate electrical input ($\\dot{W}_e$), shaft power ($\\dot{W}_{\\text{sh}}$), and fluid mechanical power ($\\Delta \\dot{E}_{\\text{mech}}$), noting which rating is input vs. shaft output.",
          zh: "**繪製能量轉換鏈**：明確區分電功率輸入（$\\dot{W}_e$）、軸功率（$\\dot{W}_{\\text{sh}}$）及流體機械能變化（$\\Delta \\dot{E}_{\\text{mech}}$），分辨設備銘牌標示的是輸入還是軸輸出。"
        },
        {
          en: "**Apply Efficiency in the Correct Direction**: For a **pump/motor** (consumes work), $\\dot{W}_{\\text{useful}} = \\eta \\dot{W}_{\\text{in}}$. For a **turbine/generator** (produces work), $\\dot{W}_{\\text{actual}} = \\eta \\Delta \\dot{E}_{\\text{mech}}$.",
          zh: "**正確方向套用效率**：對**耗功機械（泵浦／馬達）**，$\\dot{W}_{\\text{useful}} = \\eta \\dot{W}_{\\text{in}}$；對**產功機械（渦輪機／發電機）**，$\\dot{W}_{\\text{actual}} = \\eta \\Delta \\dot{E}_{\\text{mech}}$。"
        },
        {
          en: "**Watch Unit Factor $1000$ in Mechanical Energy**: $\\Delta P/\\rho$ (with $\\text{kPa}$ and $\\text{kg/m}^3$) already gives $\\text{kJ/kg}$, whereas $V^2/2$ and $g z$ give $\\text{J/kg}$ and MUST be divided by $1000$ to yield $\\text{kJ/kg}$!",
          zh: "**注意機械能的 $1000$ 倍單位因子**：$\\Delta P/\\rho$（$\\text{kPa}$ 與 $\\text{kg/m}^3$）直接得 $\\text{kJ/kg}$，但 $V^2/2$ 與 $g z$ 為 $\\text{J/kg}$，務必除以 $1000$ 才可相加！"
        },
        {
          en: "**Account for Room Heat Gain (First Law on Room)**: A motor inside an air-conditioned room (like a treadmill or fan) transfers **100% of its electrical power draw** ($\\dot{W}_{\\text{elec}} = \\dot{W}_{\\text{shaft}} / \\eta_{\\text{motor}}$) as heat to the room once steady motion is reached!",
          zh: "**室內熱負荷計算**：位於空調室內的馬達（如跑步機、風扇），在穩定運轉時其**全部消耗電功率**（$\\dot{W}_{\\text{elec}} = \\dot{W}_{\\text{shaft}} / \\eta_{\\text{motor}}$）最終都會轉化為室內熱負荷！"
        }
      ],
      workedExample: {
        problem: {
          en: "An electric motor draws $12.0\\text{ kW}$ of electrical power at a motor efficiency of $\\eta_{\\text{motor}} = 85\\%$ to drive a water pump ($\\eta_{\\text{pump}} = 78\\%$). Water ($\\rho = 1000\\text{ kg/m}^3$) is pumped up by $\\Delta z = 30.0\\text{ m}$ at negligible pressure and kinetic energy changes ($g = 9.81\\text{ m/s}^2$). Find (a) the shaft power delivered to the pump, (b) the useful mechanical power imparted to the water, and (c) the water mass flow rate $\\dot{m}$.",
          zh: "一電動馬達消耗 $12.0\\text{ kW}$ 電功率，馬達效率 $\\eta_{\\text{motor}} = 85\\%$，用以驅動效率為 $\\eta_{\\text{pump}} = 78\\%$ 的水泵。水（$\\rho = 1000\\text{ kg/m}^3$）被抬升 $\\Delta z = 30.0\\text{ m}$，進出口壓差與動能變化可忽略（$g = 9.81\\text{ m/s}^2$）。求 (a) 傳遞給水泵的軸功率；(b) 給予水流的有用機械功率；(c) 水的質量流率 $\\dot{m}$。"
        },
        steps: [
          {
            en: "Shaft power delivered by the motor to the pump: $\\dot{W}_{\\text{shaft}} = \\eta_{\\text{motor}} \\dot{W}_{\\text{elec}} = 0.85 \\times 12.0 = 10.20\\text{ kW}$.",
            zh: "馬達輸出至泵浦的軸功率：$\\dot{W}_{\\text{shaft}} = \\eta_{\\text{motor}} \\dot{W}_{\\text{elec}} = 0.85 \\times 12.0 = 10.20\\text{ kW}$。"
          },
          {
            en: "Mechanical power imparted to the water: $\\dot{W}_{\\text{fluid}} = \\eta_{\\text{pump}} \\dot{W}_{\\text{shaft}} = 0.78 \\times 10.20 = 7.956\\text{ kW}$ (overall efficiency $\\eta_{\\text{overall}} = 0.85 \\times 0.78 = 66.3\\%$).",
            zh: "水泵傳給水流的機械功率：$\\dot{W}_{\\text{fluid}} = \\eta_{\\text{pump}} \\dot{W}_{\\text{shaft}} = 0.78 \\times 10.20 = 7.956\\text{ kW}$（總效率 $\\eta_{\\text{overall}} = 0.85 \\times 0.78 = 66.3\\%$）。"
          },
          {
            en: "Relate fluid power to elevation gain ($1\\text{ kW} = 1000\\text{ J/s}$): $\\dot{W}_{\\text{fluid}} = \\dot{m} g \\Delta z / 1000$.",
            zh: "將流體功率與位能增加連結（$1\\text{ kW} = 1000\\text{ J/s}$）：$\\dot{W}_{\\text{fluid}} = \\dot{m} g \\Delta z / 1000$。"
          },
          {
            en: "Solve for mass flow rate: $\\dot{m} = \\frac{7.956 \\times 1000}{9.81 \\times 30.0} = \\frac{7956}{294.3} = 27.03\\text{ kg/s}$.",
            zh: "解得質量流率：$\\dot{m} = \\frac{7.956 \\times 1000}{9.81 \\times 30.0} = \\frac{7956}{294.3} = 27.03\\text{ kg/s}$。"
          }
        ],
        answer: {
          en: "$\\dot{W}_{\\text{shaft}} = 10.20\\text{ kW}$, $\\dot{W}_{\\text{fluid}} = 7.96\\text{ kW}$, $\\dot{m} = 27.03\\text{ kg/s}$.",
          zh: "軸功率 $\\dot{W}_{\\text{shaft}} = 10.20\\text{ kW}$，流體機械功率 $\\dot{W}_{\\text{fluid}} = 7.96\\text{ kW}$，質量流率 $\\dot{m} = 27.03\\text{ kg/s}$。"
        }
      },
      examTraps: [
        {
          en: "**Rated shaft power vs. electrical power drawn**: A \"$2.5\\text{-hp}$ motor rated by its shaft output\" operating at load factor $0.7$ delivers $0.7 \\times 2.5\\text{ hp}$ at the shaft—you MUST divide by $\\eta_{\\text{motor}}$ to find the electrical power drawn from the wall!",
          zh: "**額定軸輸出與耗電功率混淆**：標示「軸輸出額定 $2.5\\text{ hp}$」且負載係數 $0.7$ 的馬達，其軸輸出為 $0.7 \\times 2.5\\text{ hp}$；求耗電功率時必須再**除以**馬達效率 $\\eta_{\\text{motor}}$！"
        },
        {
          en: "**Counterweight sign in elevator problems**: When an elevator cabin of mass $m_{\\text{cab}}$ rises at constant speed $V$ with counterweight $m_{\\text{cw}}$, the net mass lifted is $(m_{\\text{cab}} - m_{\\text{cw}})$. If an empty cabin descends ($m_{\\text{cab}} < m_{\\text{cw}}$), the motor must lift the heavier counterweight!",
          zh: "**電梯配重正負號錯誤**：滿載電梯上升時淨抬升質量為 $(m_{\\text{cab}} - m_{\\text{cw}})$；若空廂下降且 $m_{\\text{cab}} < m_{\\text{cw}}$，馬達反而須做功抬起較重的配重塊！"
        },
        {
          en: "**Forgetting $1\\text{ kWh} = 3600\\text{ kJ}$**: Mixing $\\text{kJ/h}$ with $\\text{kW}$ ($\\text{kJ/s}$) without dividing by $3600$ is one of the most common HW2 arithmetic errors.",
          zh: "**忘記 $1\\text{ kWh} = 3600\\text{ kJ}$**：將 $\\text{kJ/h}$ 與 $\\text{kW}$（$\\text{kJ/s}$）混算時忘記除以 $3600$ 是 HW2 最常見的計算失誤。"
        }
      ]
    },

    // ========================================================================
    // CHAPTER 3
    // ========================================================================
    {
      id: "m2310-ch3",
      title: {
        en: "Chapter 3: Properties of Pure Substances, T–v / P–v Diagrams & Ideal Gas Law",
        zh: "第 3 章：純物質性質、T–v / P–v 相圖與理想氣體定律"
      },
      subtitle: {
        en: "Phase Regions & Quality x · Steam & R-134a Table Lookups · Linear Interpolation · Compressibility Factor Z",
        zh: "相區判別與乾度 x · 水蒸汽與冷媒 R-134a 查表 · 線性內插 · 壓縮因子 Z（對齊 HW3）"
      },
      concepts: [
        {
          en: "**Three Phase Regions on $T\\text{–}v$ and $P\\text{–}v$ Diagrams**: The **vapor dome** is formed by the saturated liquid curve ($x=0$, $v_f$) on the left and saturated vapor curve ($x=1$, $v_g$) on the right, meeting at the **Critical Point (CP)**. Left of $v_f$ is **Compressed Liquid** ($T < T_{\\text{sat}}(P)$ or $P > P_{\\text{sat}}(T)$); under the dome is **Saturated Liquid–Vapor Mixture**; right of $v_g$ is **Superheated Vapor** ($T > T_{\\text{sat}}(P)$ or $P < P_{\\text{sat}}(T)$).",
          zh: "**$T\\text{–}v$ 與 $P\\text{–}v$ 圖上的三個相區**：**飽和穹頂（Vapor Dome）**左側為飽和液體線（$x=0, v_f$），右側為飽和氣體線（$x=1, v_g$），頂端會合於**臨界點（CP）**。$v_f$ 左側為**壓縮液體**（$T < T_{\\text{sat}}(P)$）；穹頂內部為**飽和液汽混合物**；$v_g$ 右側為**過熱蒸汽**（$T > T_{\\text{sat}}(P)$）。"
        },
        {
          en: "**Saturated Mixture Quality $x$**: Inside the vapor dome, $T$ and $P$ are **dependent** ($T = T_{\\text{sat}}(P)$). **Quality** $x = m_{\\text{vapor}}/m_{\\text{total}}$ ($0 \\le x \\le 1$) is required to fix the state and interpolate any specific property $y \\in \\{v, u, h, s\\}$: $$x = \\frac{v - v_f}{v_g - v_f}, \\qquad y = y_f + x\\,y_{fg} \\quad (y_{fg} = y_g - y_f).$$",
          zh: "**飽和混合物乾度 $x$**：在飽和穹頂內，$T$ 與 $P$ **相依**（$T = T_{\\text{sat}}(P)$），必須利用**乾度** $x = m_{\\text{vapor}}/m_{\\text{total}}$（$0 \\le x \\le 1$）來確定狀態並計算比性質 $y \\in \\{v, u, h, s\\}$：$$x = \\frac{v - v_f}{v_g - v_f}, \\qquad y = y_f + x\\,y_{fg} \\quad (y_{fg} = y_g - y_f).$$"
        },
        {
          en: "**Compressed Liquid Approximation**: Because liquids are nearly incompressible, when compressed-liquid tables (Table A-7) do not list your pressure ($P < 5\\text{ MPa}$), approximate $v, u, s$ as saturated liquid at the **given temperature $T$** (not $P$!), and adjust enthalpy only if $P$ is large: $$v \\approx v_{f@T}, \\quad u \\approx u_{f@T}, \\quad s \\approx s_{f@T}, \\quad h \\approx h_{f@T} + v_{f@T}(P - P_{\\text{sat}@T}).$$",
          zh: "**壓縮液體近似法**：液體幾乎不可壓縮，當壓縮水表（Table A-7）未列出較低壓力（$P < 5\\text{ MPa}$）時，可直接以**給定溫度 $T$**（切勿用壓力 $P$！）下的飽和液體性質近似：$v \\approx v_{f@T},\\; u \\approx u_{f@T},\\; s \\approx s_{f@T},\\; h \\approx h_{f@T} + v_{f@T}(P - P_{\\text{sat}@T})$。"
        },
        {
          en: "**Ideal Gas Equation & Compressibility Factor $Z$**: Gases far from saturation (low $P_R = P/P_{\\text{cr}}$ or high $T_R = T/T_{\\text{cr}}$) obey $Pv = RT$ (or $PV = mRT$), where $R = R_u / M$ ($R_u = 8.31447\\text{ kJ/(kmol}\\cdot\\text{K)}$) and $T$ MUST be in **Kelvin**. Deviation from ideal behavior is measured by the **compressibility factor** $Z = \\frac{Pv}{RT}$ ($Z = 1$ for an ideal gas).",
          zh: "**理想氣體狀態方程式與壓縮因子 $Z$**：遠離飽和區的氣體（低對比壓力 $P_R = P/P_{\\text{cr}}$ 或高對比溫度 $T_R = T/T_{\\text{cr}}$）滿足 $Pv = RT$（或 $PV = mRT$），其中 $R = R_u / M$，且溫度 $T$ 一律須用**克耳文（$\\text{K}$）**。氣體偏離理想行為的程度以**壓縮因子** $Z = \\frac{Pv}{RT}$ 表示（理想氣體 $Z = 1$）。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 220" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="T-v and P-v property diagrams showing vapor dome, isobars, and isotherms">
        <defs>
          <marker id="arr-m2310-ch3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <!-- Left: T-v diagram -->
        <text x="150" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">T–v Diagram (Isobars P = const)</text>
        <line x1="45" y1="185" x2="275" y2="185" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-m2310-ch3)"/>
        <line x1="45" y1="185" x2="45" y2="28" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-m2310-ch3)"/>
        <text x="272" y="202" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">v (m³/kg)</text>
        <text x="28" y="34" font-size="11" font-weight="700" fill="#0f172a">T</text>
        <!-- Dome -->
        <path d="M 75 180 Q 138 30 238 180" fill="#fee2e2" fill-opacity="0.45" stroke="#dc2626" stroke-width="2.4"/>
        <circle cx="147" cy="67" r="3.5" fill="#dc2626"/>
        <text x="152" y="57" font-size="10" font-weight="700" fill="#dc2626">CP</text>
        <!-- Isobar P=const -->
        <polyline points="62,162 103,115 198,115 258,48" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="234" y="44" font-size="10" font-weight="700" fill="#2563eb">P = const</text>
        <circle cx="103" cy="115" r="3.5" fill="#2563eb"/>
        <circle cx="198" cy="115" r="3.5" fill="#2563eb"/>
        <text x="90" y="109" text-anchor="end" font-size="9.5" font-weight="700" fill="#2563eb">v_f</text>
        <text x="203" y="109" font-size="9.5" font-weight="700" fill="#2563eb">v_g</text>
        <text x="64" y="92" font-size="9" font-weight="600" fill="#334155">Comp.</text>
        <text x="64" y="103" font-size="9" font-weight="600" fill="#334155">Liq.</text>
        <text x="150" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">Sat. Mix (0&lt;x&lt;1)</text>
        <text x="242" y="138" text-anchor="middle" font-size="9" font-weight="600" fill="#334155">Superheated</text>

        <!-- Right: P-v diagram -->
        <text x="445" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">P–v Diagram (Isotherms T = const)</text>
        <line x1="340" y1="185" x2="570" y2="185" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-m2310-ch3)"/>
        <line x1="340" y1="185" x2="340" y2="28" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-m2310-ch3)"/>
        <text x="567" y="202" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">v (m³/kg)</text>
        <text x="323" y="34" font-size="11" font-weight="700" fill="#0f172a">P</text>
        <!-- Dome -->
        <path d="M 370 180 Q 433 30 533 180" fill="#fee2e2" fill-opacity="0.45" stroke="#dc2626" stroke-width="2.4"/>
        <circle cx="442" cy="67" r="3.5" fill="#dc2626"/>
        <text x="448" y="57" font-size="10" font-weight="700" fill="#dc2626">CP</text>
        <!-- Isotherm T=const slopes downward -->
        <polyline points="365,45 397,115 493,115 555,152" fill="none" stroke="#0d9488" stroke-width="2.2"/>
        <text x="530" y="138" font-size="10" font-weight="700" fill="#0d9488">T = const</text>
        <circle cx="397" cy="115" r="3.5" fill="#0d9488"/>
        <circle cx="493" cy="115" r="3.5" fill="#0d9488"/>
        <text x="445" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#991b1b">P = P_sat(T)</text>
        <text x="445" y="212" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Isobars slope UP on T–v; Isotherms slope DOWN on P–v</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 3.1: Comparison of T–v (isobars slope upward to the right) and P–v (isotherms slope downward to the right) diagrams relative to the saturated liquid and saturated vapor lines.",
        zh: "圖 3.1：$T\\text{–}v$ 圖（等壓線向右上傾斜）與 $P\\text{–}v$ 圖（等溫線向右下傾斜）相對於飽和液體線與飽和氣體線的對照。"
      },
      methodSteps: [
        {
          en: "**Case 1 — Given $(P, T)$**: Look up $T_{\\text{sat}}$ at $P$ (Table A-5 / A-12). If $T < T_{\\text{sat}}$, state is Compressed Liquid (use Table A-4 at $T$); if $T > T_{\\text{sat}}$, state is Superheated Vapor (Table A-6 / A-13).",
          zh: "**情況 1 — 已知 $(P, T)$**：由飽和壓力表查出 $T_{\\text{sat}}(P)$。若 $T < T_{\\text{sat}}$ 為壓縮液體（改以 $T$ 查飽和溫度表近似）；若 $T > T_{\\text{sat}}$ 為過熱蒸汽（查過熱表）。"
        },
        {
          en: "**Case 2 — Given $(P, v)$ or $(T, v)$**: Compare $v$ against $v_f$ and $v_g$: $v < v_f \\to$ Compressed Liquid; $v_f \\le v \\le v_g \\to$ Saturated Mixture (find $x = (v-v_f)/(v_g-v_f)$); $v > v_g \\to$ Superheated Vapor.",
          zh: "**情況 2 — 已知 $(P, v)$ 或 $(T, v)$**：比較 $v$ 與 $v_f, v_g$：$v < v_f$ 為壓縮液體；$v_f \\le v \\le v_g$ 為飽和混合物（求 $x = (v-v_f)/(v_g-v_f)$）；$v > v_g$ 為過熱蒸汽。"
        },
        {
          en: "**Linear Interpolation**: If your property value lies between two table rows $(x_1, y_1)$ and $(x_2, y_2)$, compute $y = y_1 + \\frac{x - x_1}{x_2 - x_1}(y_2 - y_1)$.",
          zh: "**線性內插法**：若已知性質落在兩列數據 $(x_1, y_1)$ 與 $(x_2, y_2)$ 之間，利用 $y = y_1 + \\frac{x - x_1}{x_2 - x_1}(y_2 - y_1)$ 求解。"
        },
        {
          en: "**Rigid-Tank Heating Rule ($v = V/m = \\text{const}$)**: When heating a saturated mixture in a rigid tank, if $v < v_{\\text{cr}}$ ($0.003106\\text{ m}^3/\\text{kg}$ for water), it crosses $v_f$ into **liquid**; if $v > v_{\\text{cr}}$, it crosses $v_g$ into **vapor**!",
          zh: "**定容加熱判相規則（$v = V/m = \\text{const}$）**：對剛性槽內飽和混合水緩慢加熱時，若 $v < v_{\\text{cr}}$（水為 $0.003106\\text{ m}^3/\\text{kg}$），將越過飽和液線變為**純液相**；若 $v > v_{\\text{cr}}$，則越過飽和汽線變為**純氣相**！"
        }
      ],
      workedExample: {
        problem: {
          en: "A rigid $0.50\\text{ m}^3$ tank holds $m = 2.0\\text{ kg}$ of water at $P = 200\\text{ kPa}$ ($T_{\\text{sat}} = 120.21^\\circ\\text{C}$, $v_f = 0.001061$, $v_g = 0.88578\\text{ m}^3/\\text{kg}$, $u_f = 504.50$, $u_{fg} = 2024.6\\text{ kJ/kg}$). Find the phase, temperature, quality $x$, and total internal energy $U$.",
          zh: "一體積為 $0.50\\text{ m}^3$ 的剛性槽內裝有 $m = 2.0\\text{ kg}$、壓力 $P = 200\\text{ kPa}$ 的水（$T_{\\text{sat}} = 120.21^\\circ\\text{C}$，$v_f = 0.001061$，$v_g = 0.88578\\text{ m}^3/\\text{kg}$，$u_f = 504.50$，$u_{fg} = 2024.6\\text{ kJ/kg}$）。求其相態、溫度、乾度 $x$ 與總內能 $U$。"
        },
        steps: [
          {
            en: "Compute specific volume: $v = \\frac{V}{m} = \\frac{0.50}{2.0} = 0.2500\\text{ m}^3/\\text{kg}$.",
            zh: "計算比容：$v = \\frac{V}{m} = \\frac{0.50}{2.0} = 0.2500\\text{ m}^3/\\text{kg}$。"
          },
          {
            en: "Compare with saturation bounds at $200\\text{ kPa}$: $v_f = 0.001061 < 0.2500 < 0.88578 = v_g \\implies$ **Saturated Liquid–Vapor Mixture** at $T = T_{\\text{sat}} = 120.21^\\circ\\text{C}$.",
            zh: "與 $200\\text{ kPa}$ 下的飽和界限比較：$v_f = 0.001061 < 0.2500 < 0.88578 = v_g \\implies$ 為**飽和液汽混合物**，溫度 $T = T_{\\text{sat}} = 120.21^\\circ\\text{C}$。"
          },
          {
            en: "Calculate quality: $x = \\frac{v - v_f}{v_g - v_f} = \\frac{0.2500 - 0.001061}{0.88578 - 0.001061} = \\frac{0.248939}{0.884719} = 0.2814$.",
            zh: "計算乾度：$x = \\frac{v - v_f}{v_g - v_f} = \\frac{0.2500 - 0.001061}{0.88578 - 0.001061} = \\frac{0.248939}{0.884719} = 0.2814$。"
          },
          {
            en: "Calculate specific and total internal energy: $u = u_f + x u_{fg} = 504.50 + 0.2814(2024.6) = 1074.17\\text{ kJ/kg} \\implies U = mu = 2.0(1074.17) = 2148.3\\text{ kJ}$.",
            zh: "計算比內能與總內能：$u = u_f + x u_{fg} = 504.50 + 0.2814(2024.6) = 1074.17\\text{ kJ/kg} \\implies U = mu = 2.0(1074.17) = 2148.3\\text{ kJ}$。"
          }
        ],
        answer: {
          en: "Saturated mixture at $T = 120.21^\\circ\\text{C}$, $x = 0.2814$, $U = 2148.3\\text{ kJ}$.",
          zh: "飽和混合物，$T = 120.21^\\circ\\text{C}$，$x = 0.2814$，$U = 2148.3\\text{ kJ}$。"
        }
      },
      examTraps: [
        {
          en: "**NEVER apply $Pv = RT$ to steam or R-134a** unless the problem explicitly states to treat it as an ideal gas! Saturated/superheated vapors near the dome deviate wildly from ideal gas behavior.",
          zh: "**切勿對水蒸汽或冷媒 R-134a 使用理想氣體定律 $Pv = RT$**（除非題目明確指定可視為理想氣體）！靠近穹頂的蒸汽應一律查表。"
        },
        {
          en: "**Using $^\\circ\\text{C}$ instead of $\\text{K}$ in $P_1 V_1 / (m_1 T_1) = P_2 V_2 / (m_2 T_2)$**: Always convert Celsius to Kelvin before using ratios in the ideal gas law (e.g., if half the gas leaks out of a rigid tank, $\\frac{P_1}{m_1 T_1} = \\frac{P_2}{m_2 T_2}$).",
          zh: "**在理想氣體比例式中使用攝氏溫度**：計算 $\\frac{P_1}{m_1 T_1} = \\frac{P_2}{m_2 T_2}$ 前必須將溫度轉為克耳文（$\\text{K}$），否則比值完全錯誤！"
        },
        {
          en: "**Forgetting to label saturation lines & process arrows on $T\\text{–}v$ / $P\\text{–}v$ sketches**: Homework 3 deducts marks if states are not clearly positioned relative to the saturated-liquid and saturated-vapor lines or lack directional arrows.",
          zh: "**$T\\text{–}v$ / $P\\text{–}v$ 草圖漏畫飽和線或箭頭**：務必畫出完整的飽和穹頂、標註初態／中態／終態的 $T, P, v$ 數值，並加上過程方向箭頭。"
        }
      ]
    },

    // ========================================================================
    // CHAPTER 4
    // ========================================================================
    {
      id: "m2310-ch4",
      title: {
        en: "Chapter 4: Energy Analysis of Closed Systems (Boundary Work & First Law)",
        zh: "第 4 章：封閉系統能量分析（邊界功與熱力學第一定律）"
      },
      subtitle: {
        en: "Moving Boundary Work ∫P dV · Piston w/ Stops & Springs · Polytropic Processes · Specific Heats c_v, c_p",
        zh: "移動邊界功 ∫P dV · 含檔塊與彈簧活塞 · 多變過程 · 比熱 c_v 與 c_p（對齊 HW4）"
      },
      concepts: [
        {
          en: "**Moving Boundary Work ($W_b = \\int_1^2 P\\,dV$)**: In a quasi-equilibrium piston–cylinder process, $W_b$ equals the **area under the $P\\text{–}V$ curve**. Expansion ($V_2 > V_1$) yields $W_b > 0$ (work done BY gas); compression ($V_2 < V_1$) yields $W_b < 0$ (work done ON gas). Key closed-form cases: **Isobaric** $W_b = P(V_2 - V_1)$; **Isochoric** $W_b = 0$; **Isothermal ideal gas** $W_b = P_1 V_1 \\ln(V_2/V_1) = mRT \\ln(P_1/P_2)$; **Polytropic** ($PV^n = C, n \\ne 1$) $W_b = \\frac{P_2 V_2 - P_1 V_1}{1 - n}$.",
          zh: "**移動邊界功（$W_b = \\int_1^2 P\\,dV$）**：在準平衡活塞氣缸過程中，$W_b$ 等於 **$P\\text{–}V$ 圖曲線下的面積**。膨脹時 $W_b > 0$（對外做功）；壓縮時 $W_b < 0$（外界對系統做功）。常見公式：**等壓** $W_b = P(V_2 - V_1)$；**等容** $W_b = 0$；**理想氣體等溫** $W_b = mRT\\ln(V_2/V_1)$；**多變過程**（$PV^n=C, n\\ne 1$）$W_b = \\frac{P_2V_2 - P_1V_1}{1-n}$。"
        },
        {
          en: "**Closed-System First Law & Constant-Pressure Shortcut**: For a stationary closed system ($\\Delta KE = \\Delta PE = 0$): $$Q_{\\text{net,in}} - W_{\\text{net,out}} = \\Delta U = m(u_2 - u_1), \\qquad W_{\\text{net,out}} = W_b + W_{\\text{other}}.$$ Note carefully: shaft (paddle-wheel) work $W_{\\text{sh,in}}$ and electrical resistor work $W_{e,\\text{in}} = VI\\Delta t$ **enter** the system, so they appear on the $+\\text{in}$ side: $Q_{\\text{in}} + W_{e,\\text{in}} + W_{\\text{sh,in}} - W_b = \\Delta U$. When $P = \\text{const}$ AND $W_{\\text{other}} = 0$, $Q_{\\text{in}} = \\Delta U + P\\Delta V = \\Delta H = m(h_2 - h_1)$!",
          zh: "**封閉系統第一定律與等壓簡化**：靜止封閉系統（$\\Delta KE = \\Delta PE = 0$）之能量平衡為 $Q_{\\text{net,in}} - W_{\\text{net,out}} = \\Delta U = m(u_2 - u_1)$。攪拌器軸功 $W_{\\text{sh,in}}$ 與電熱絲電功 $W_{e,\\text{in}} = VI\\Delta t$ 屬於**輸入功**，寫為 $Q_{\\text{in}} + W_{e,\\text{in}} + W_{\\text{sh,in}} - W_b = \\Delta U$。僅當全程 $P=\\text{const}$ 且無其他功時，才有 $Q_{\\text{in}} = \\Delta U + P\\Delta V = \\Delta H = m(h_2 - h_1)$！"
        },
        {
          en: "**Piston–Cylinder with Stops or Linear Springs**: When a piston hits stops at $V_{\\text{stops}}$, the process splits into two legs: (1) free motion at constant pressure ($W_b = P_1(V_{\\text{stops}} - V_1)$) and (2) rigid constant-volume heating/cooling against the stops ($W_b = 0$). For a linear spring, $P$ varies linearly with $V$, so $W_b = \\frac{P_1 + P_2}{2}(V_2 - V_1)$.",
          zh: "**含檔塊或線性彈簧的活塞氣缸**：當活塞撞擊檔塊或離開檔塊時，過程分為兩段：(1) 自由等壓移動段（$W_b = P_1(V_{\\text{stops}}-V_1)$）；(2) 貼靠檔塊後的定容段（$W_b = 0$）。若為線性彈簧，壓力隨體積線性變化，故邊界功為梯形面積：$W_b = \\frac{P_1+P_2}{2}(V_2-V_1)$。"
        },
        {
          en: "**Ideal Gases vs. Incompressible Solids/Liquids**: For ideal gases, $u(T)$ and $h(T)$ depend **ONLY on temperature**: $\\Delta u = c_{v,\\text{avg}}\\Delta T$, $\\Delta h = c_{p,\\text{avg}}\\Delta T$, with $c_p - c_v = R$ and $k = c_p / c_v$. For incompressible solids and liquids ($v \\approx \\text{const}$, $c_p \\approx c_v = c$), $\\Delta u = c\\Delta T$ and $\\Delta h = c\\Delta T + v\\Delta P$.",
          zh: "**理想氣體與不可壓縮固／液體的比熱關係**：理想氣體的 $u$ 與 $h$ **僅取決於溫度**：$\\Delta u = c_v\\Delta T$、$\\Delta h = c_p\\Delta T$，且 $c_p - c_v = R$、$k = c_p/c_v$。不可壓縮固體與液體（$v \\approx \\text{const}, c_p \\approx c_v = c$）則為 $\\Delta u = c\\Delta T$ 與 $\\Delta h = c\\Delta T + v\\Delta P$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 205" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="P-V diagram and physical piston-cylinder device with stops and paddle/resistor work">
        <defs>
          <marker id="arr-m2310-ch4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <!-- Left: Physical piston with stops, We, Wsh -->
        <text x="125" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Closed System w/ Stops &amp; Work</text>
        <path d="M 55 38 L 55 178 L 195 178 L 195 38" fill="none" stroke="#334155" stroke-width="3"/>
        <rect x="57" y="88" width="136" height="88" fill="#fef3c7" opacity="0.7"/>
        <!-- Stops -->
        <rect x="57" y="74" width="16" height="6" fill="#0f172a"/>
        <rect x="177" y="74" width="16" height="6" fill="#0f172a"/>
        <text x="173" y="69" text-anchor="end" font-size="9.5" font-weight="700" fill="#0f172a">Stops (檔塊)</text>
        <!-- Piston -->
        <rect x="57" y="96" width="136" height="14" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
        <!-- Resistor & Paddle -->
        <polyline points="55,142 75,142 81,134 89,150 97,134 105,150 111,142 55,142" fill="none" stroke="#dc2626" stroke-width="1.8"/>
        <text x="35" y="146" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">W_e,in</text>
        <line x1="168" y1="145" x2="218" y2="145" stroke="#2563eb" stroke-width="2"/>
        <ellipse cx="164" cy="145" rx="4" ry="12" fill="none" stroke="#2563eb" stroke-width="1.8"/>
        <text x="224" y="149" font-size="10" font-weight="700" fill="#2563eb">W_sh,in</text>
        <text x="125" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Q_in + W_e,in + W_sh,in − W_b = ΔU</text>

        <!-- Right: P-V diagram -->
        <text x="435" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">P–V Diagram (Boundary Work Area)</text>
        <line x1="330" y1="168" x2="565" y2="168" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-m2310-ch4)"/>
        <line x1="330" y1="168" x2="330" y2="30" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-m2310-ch4)"/>
        <text x="562" y="185" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">V (m³)</text>
        <text x="312" y="36" font-size="11" font-weight="700" fill="#0f172a">P</text>
        <!-- Shaded work under 1->2 -->
        <rect x="370" y="106" width="115" height="62" fill="#bfdbfe" opacity="0.7"/>
        <polyline points="370,106 485,106" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-m2310-ch4)"/>
        <polyline points="485,106 485,48" fill="none" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-m2310-ch4)"/>
        <circle cx="370" cy="106" r="4" fill="#0f172a"/><text x="362" y="99" font-size="11" font-weight="700" fill="#0f172a">1</text>
        <circle cx="485" cy="106" r="4" fill="#2563eb"/><text x="494" y="110" font-size="10.5" font-weight="700" fill="#2563eb">2 (hits stops)</text>
        <circle cx="485" cy="48" r="4" fill="#dc2626"/><text x="494" y="52" font-size="10.5" font-weight="700" fill="#dc2626">3 (W_b,23 = 0)</text>
        <text x="427" y="142" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">W_b,12 = P₁(V₂−V₁)</text>
        <text x="445" y="198" text-anchor="middle" font-size="9.5" font-weight="600" fill="#475569">Note: Q_in ≠ ΔH across 1→3 because P changes in 2→3!</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 4.1: Left — Closed system receiving electrical and shaft work. Right — Two-stage piston–cylinder expansion hitting upper stops: boundary work occurs only along 1→2.",
        zh: "圖 4.1：左圖為含電熱絲與攪拌軸功輸入的封閉系統；右圖為兩段式活塞撞擊檔塊膨脹的 $P\\text{–}V$ 圖，邊界功僅發生於等壓段 $1\\to 2$。"
      },
      methodSteps: [
        {
          en: "**Define the Boundary & Check Moving/Fixed Parts**: Identify whether the piston rests on stops initially, hits stops mid-process, or compresses a linear spring.",
          zh: "**界定邊界與檔塊條件**：檢查活塞是否從頭到尾自由移動、中途撞上（或離開）檔塊，或壓縮線性彈簧。"
        },
        {
          en: "**Determine States & Volumes ($V_1, V_2, \\dots$)**: For cooling in a piston–cylinder with lower stops (e.g., $V_{\\text{stops}} = 0.40 V_1$), first check whether $v_{\\text{final}}$ at $P_1$ would fall below $v_{\\text{stops}}$—if yes, the piston rests on the stops!",
          zh: "**判別各狀態與體積**：例如冷卻附有下檔塊的氣缸（如 $V_{\\text{stops}} = 0.40 V_1$），先比較到達終態時在等壓下是否已低於 $V_{\\text{stops}}$，藉以判斷活塞是否停在檔塊上。"
        },
        {
          en: "**Compute Boundary Work $W_b$**: Integrate $\\int P\\,dV$ across each segment separately (watch signs: expansion $> 0$, compression $< 0$; $\\text{kPa} \\times \\text{m}^3 = \\text{kJ}$).",
          zh: "**分段計算邊界功 $W_b$**：分別積分各段 $\\int P\\,dV$（注意正負號：膨脹為正、壓縮為負；$\\text{kPa}\\cdot\\text{m}^3 = \\text{kJ}$）。"
        },
        {
          en: "**Apply Closed-System First Law**: Use $Q_{\\text{in}} - W_{\\text{out}} = m(u_{\\text{final}} - u_{\\text{initial}})$ (or $\\Delta H$ ONLY if the entire process is $P = \\text{const}$ with zero shaft/electrical work).",
          zh: "**套用封閉系統第一定律**：列 $Q_{\\text{in}} - W_{\\text{out}} = m(u_{\\text{final}} - u_{\\text{initial}})$（僅當全程等壓且無軸功／電功時才可直接用 $\\Delta H$）。"
        }
      ],
      workedExample: {
        problem: {
          en: "Air ($m = 1.5\\text{ kg}$, $c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$) is compressed polytropically ($PV^{1.3} = C$) in a piston–cylinder device from $P_1 = 100\\text{ kPa}, T_1 = 300\\text{ K}$ to $P_2 = 500\\text{ kPa}$. Determine (a) the final temperature $T_2$, (b) the boundary work $W_b$, and (c) the heat transfer $Q_{\\text{in}}$ (in $\\text{kJ}$).",
          zh: "質量 $m = 1.5\\text{ kg}$ 的空氣（$c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$，$R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$）在活塞氣缸中由初態 $P_1 = 100\\text{ kPa}, T_1 = 300\\text{ K}$ 經多變壓縮過程（$PV^{1.3} = C$）至 $P_2 = 500\\text{ kPa}$。求 (a) 終溫 $T_2$；(b) 邊界功 $W_b$；(c) 熱傳量 $Q_{\\text{in}}$（以 $\\text{kJ}$ 計）。"
        },
        steps: [
          {
            en: "Polytropic ideal-gas temperature relation: $T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{(n-1)/n} = 300 \\times (5)^{0.3/1.3} = 300 \\times 1.44978 = 434.93\\text{ K}$.",
            zh: "利用理想氣體多變過程溫度關係：$T_2 = T_1 \\left(\\frac{P_2}{P_1}\\right)^{(n-1)/n} = 300 \\times (5)^{0.3/1.3} = 300 \\times 1.44978 = 434.93\\text{ K}$。"
          },
          {
            en: "Polytropic boundary work ($n = 1.3$): $W_b = \\frac{P_2 V_2 - P_1 V_1}{1 - n} = \\frac{mR(T_2 - T_1)}{1 - n} = \\frac{1.5(0.287)(434.93 - 300)}{1 - 1.3} = \\frac{58.087}{-0.3} = -193.62\\text{ kJ}$ (negative because compressed).",
            zh: "計算多變邊界功（$n = 1.3$）：$W_b = \\frac{mR(T_2 - T_1)}{1 - n} = \\frac{1.5(0.287)(434.93 - 300)}{1 - 1.3} = \\frac{58.087}{-0.3} = -193.62\\text{ kJ}$（壓縮過程為負值）。"
          },
          {
            en: "Internal energy change of ideal gas: $\\Delta U = m c_v (T_2 - T_1) = 1.5(0.718)(434.93 - 300) = +145.32\\text{ kJ}$.",
            zh: "理想氣體內能變化：$\\Delta U = m c_v (T_2 - T_1) = 1.5(0.718)(434.93 - 300) = +145.32\\text{ kJ}$。"
          },
          {
            en: "First Law ($Q_{\\text{in}} - W_b = \\Delta U$): $Q_{\\text{in}} = 145.32 + (-193.62) = -48.30\\text{ kJ}$ ($48.30\\text{ kJ}$ of heat is rejected).",
            zh: "代入第一定律（$Q_{\\text{in}} - W_b = \\Delta U$）：$Q_{\\text{in}} = 145.32 + (-193.62) = -48.30\\text{ kJ}$（即向外界放熱 $48.30\\text{ kJ}$）。"
          }
        ],
        answer: {
          en: "$T_2 = 434.93\\text{ K}$, $W_b = -193.62\\text{ kJ}$, $Q_{\\text{out}} = 48.30\\text{ kJ}$.",
          zh: "終溫 $T_2 = 434.93\\text{ K}$，邊界功 $W_b = -193.62\\text{ kJ}$，放熱量 $Q_{\\text{out}} = 48.30\\text{ kJ}$。"
        }
      },
      examTraps: [
        {
          en: "**Sign reversal on electrical/paddle work**: In $Q_{\\text{in}} - W_{\\text{out}} = \\Delta U$, $W_{\\text{sh,in}}$ and $W_{e,\\text{in}}$ are **work IN**, so $W_{\\text{out}} = W_b - W_{\\text{sh,in}} - W_{e,\\text{in}}$. Thus for an insulated tank ($Q=0$) at constant pressure, $W_{e,\\text{in}} + W_{\\text{sh,in}} = \\Delta H$!",
          zh: "**電功／攪拌功正負號顛倒**：在絕熱（$Q=0$）等壓氣缸中，電功 $W_{e,\\text{in}}$ 與軸功 $W_{\\text{sh,in}}$ 是**輸入系統**的能量，因此 $W_{e,\\text{in}} + W_{\\text{sh,in}} = \\Delta U + W_b = \\Delta H$！"
        },
        {
          en: "**Using $Q = \\Delta H$ across stops**: Once a piston hits stops, pressure changes ($P_3 \\ne P_2$), so $Q_{13} \\ne \\Delta H_{13}$! Always compute $Q_{13} = \\Delta U_{13} + W_{b,12}$.",
          zh: "**跨過檔塊誤用 $Q = \\Delta H$**：活塞一旦碰到檔塊，後續過程壓力改變（$P_3 \\ne P_2$），全程不可用 $Q_{13} = \\Delta H_{13}$，必須分開計算 $Q_{13} = \\Delta U_{13} + W_{b,12}$。"
        },
        {
          en: "**Confusing $\\Delta U = m c_v \\Delta T$ with $\\Delta H = m c_p \\Delta T$**: Closed systems without flow use internal energy $u$ ($c_v$ for ideal gases); flowing open systems use enthalpy $h$ ($c_p$ for ideal gases).",
          zh: "**混淆 $c_v$ 與 $c_p$**：封閉系統能量儲存項為內能 $U$（理想氣體用 $c_v$）；僅在等壓加熱（含 $P\\Delta V$ 功）或穩流開放系統中才出現焓 $H$（理想氣體用 $c_p$）。"
        }
      ]
    },

    // ========================================================================
    // CHAPTER 5
    // ========================================================================
    {
      id: "m2310-ch5",
      title: {
        en: "Chapter 5: Mass & Energy Analysis of Control Volumes (Steady & Unsteady Flow)",
        zh: "第 5 章：控制體積之質量與能量分析（穩流與非穩流）"
      },
      subtitle: {
        en: "Conservation of Mass · Enthalpy h = u + Pv · Steady-Flow Devices (SFEE) · Tank Charging/Discharging",
        zh: "質量守恆 · 焓 h = u + Pv · 穩流元件（SFEE）· 剛性槽充氣與排氣（對齊 HW5）"
      },
      concepts: [
        {
          en: "**Conservation of Mass**: Mass flow rate crossing area $A$ at average normal velocity $V$ is $\\dot{m} = \\rho A V = \\frac{A V}{v}$. In steady flow ($dm_{\\text{CV}}/dt = 0$), total mass entering equals total mass leaving: $\\sum \\dot{m}_{\\text{in}} = \\sum \\dot{m}_{\\text{out}}$.",
          zh: "**質量守恆定律**：流體以平均法向速度 $V$ 流過截面積 $A$ 的質量流率為 $\\dot{m} = \\rho A V = \\frac{A V}{v}$。在穩流（Steady-Flow）條件下（$dm_{\\text{CV}}/dt = 0$），總流入流率等於總流出流率：$\\sum \\dot{m}_{\\text{in}} = \\sum \\dot{m}_{\\text{out}}$。"
        },
        {
          en: "**Flow Work $Pv$ & Enthalpy $h = u + Pv$**: Pushing fluid across a control surface requires **flow work** $w_{\\text{flow}} = Pv$. Combining internal energy $u$ and flow work $Pv$ gives **enthalpy** $h = u + Pv$, so each flowing stream carries total specific energy $\\theta = h + \\frac{V^2}{2} + gz$.",
          zh: "**流動功 $Pv$ 與焓 $h = u + Pv$**：推動流體進出控制面需要克服壓力做**流動功** $Pv$。將內能 $u$ 與流動功合併即定義為**焓** $h = u + Pv$，因此每股流體攜帶的比總能為 $\\theta = h + \\frac{V^2}{2} + gz$。"
        },
        {
          en: "**Steady-Flow Energy Equation (SFEE) & Engineering Devices**: At steady state ($dE_{\\text{CV}}/dt = 0$): $$\\dot{Q}_{\\text{in}} + \\sum \\dot{m}_{\\text{in}}\\left(h + \\frac{V^2}{2000} + \\frac{gz}{1000}\\right)_{\\text{in}} = \\dot{W}_{\\text{out}} + \\sum \\dot{m}_{\\text{out}}\\left(h + \\frac{V^2}{2000} + \\frac{gz}{1000}\\right)_{\\text{out}}$$ (in $\\text{kW}$ when $h$ is $\\text{kJ/kg}$, $V$ is $\\text{m/s}$). Key reductions: **Nozzle/Diffuser** ($\\dot{Q}\\approx 0, \\dot{W}=0 \\implies h_1 + V_1^2/2000 = h_2 + V_2^2/2000$); **Turbine/Compressor** ($\\dot{Q}\\approx 0, \\Delta ke \\approx 0 \\implies \\dot{W} = \\dot{m}|h_1 - h_2|$); **Throttling Valve** ($h_2 = h_1$); **Heat Exchanger/Mixing Chamber** ($\\dot{W}=0, \\sum \\dot{m}_i h_i = \\sum \\dot{m}_e h_e + \\dot{Q}_{\\text{loss}}$).",
          zh: "**穩流能量方程式（SFEE）與常見元件**：在穩態下，$\\dot{Q}_{\\text{in}} + \\sum \\dot{m}_{\\text{in}}(h + V^2/2000 + gz/1000)_{\\text{in}} = \\dot{W}_{\\text{out}} + \\sum \\dot{m}_{\\text{out}}(h + V^2/2000 + gz/1000)_{\\text{out}}$（單位 $\\text{kW}$）。常見簡化：**噴嘴／擴壓器**（$\\dot{Q}\\approx 0, \\dot{W}=0$）；**渦輪機／壓縮機**（$\\dot{Q}\\approx 0, \\Delta ke \\approx 0$）；**節流閥**（$h_2 = h_1$）；**熱交換器／混合室**（$\\dot{W}=0$）。"
        },
        {
          en: "**Unsteady-Flow (Uniform-Flow) Tank Charging & Discharging**: When mass inside a control volume changes ($m_1 \\to m_2$), integrate over the time interval: $$m_{\\text{in}} - m_{\\text{out}} = m_2 - m_1, \\qquad Q_{\\text{in}} - W_{\\text{out}} + \\sum m_{\\text{in}} h_{\\text{in}} - \\sum m_{\\text{out}} h_{\\text{out}} = m_2 u_2 - m_1 u_1.$$ Notice that **flowing streams** carry enthalpy ($h_{\\text{in}}, h_{\\text{out}}$), while **stored tank mass** holds internal energy ($u_1, u_2$)!",
          zh: "**非穩流（均勻流）儲槽充氣與排氣**：當控制體積內部質量改變（$m_1 \\to m_2$）時，質量與能量守恆積分為：$m_{\\text{in}} - m_{\\text{out}} = m_2 - m_1$，$Q_{\\text{in}} - W_{\\text{out}} + \\sum m_{\\text{in}} h_{\\text{in}} - \\sum m_{\\text{out}} h_{\\text{out}} = m_2 u_2 - m_1 u_1$。請特別注意：**進出管線流體帶焓 $h$，槽內儲存質量帶內能 $u$**！"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 205" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Control volume schematics for coupled turbine-compressor and unsteady tank charging">
        <defs>
          <marker id="arr-m2310-ch5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
          <marker id="arr-m2310-ch5-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <!-- Left: Coupled Compressor - Turbine -->
        <text x="155" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Steady-Flow Coupled Devices (穩流串聯)</text>
        <!-- Compressor trapezoid -->
        <polygon points="35,55 110,72 110,128 35,145" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
        <text x="72" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Comp.</text>
        <line x1="52" y1="168" x2="52" y2="144" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-m2310-ch5)"/>
        <text x="52" y="182" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Air In</text>
        <line x1="95" y1="68" x2="95" y2="38" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-m2310-ch5)"/>
        <text x="95" y="32" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Air Out</text>
        <!-- Shaft -->
        <rect x="110" y="96" width="60" height="8" fill="#64748b"/>
        <!-- Turbine trapezoid -->
        <polygon points="170,72 245,55 245,145 170,128" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
        <text x="208" y="103" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Turbine</text>
        <line x1="185" y1="36" x2="185" y2="66" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-m2310-ch5-r)"/>
        <text x="185" y="30" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Steam In</text>
        <line x1="228" y1="142" x2="228" y2="170" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-m2310-ch5-r)"/>
        <text x="228" y="183" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Steam Out</text>
        <!-- Generator shaft -->
        <line x1="245" y1="100" x2="275" y2="100" stroke="#0f172a" stroke-width="3" marker-end="url(#arr-m2310-ch5)"/>
        <text x="278" y="92" font-size="9.5" font-weight="700" fill="#0f172a">Ẇ_gen</text>
        <text x="150" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">Ẇ_gen = Ẇ_T − Ẇ_C</text>

        <line x1="322" y1="18" x2="322" y2="198" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>

        <!-- Right: Unsteady Tank Charging -->
        <text x="462" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Unsteady Tank Charging (非穩流充氣)</text>
        <!-- Supply line -->
        <rect x="360" y="34" width="205" height="22" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
        <text x="462" y="49" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Supply: P_i, T_i (h_i = c_p T_i)</text>
        <!-- Valve + pipe -->
        <line x1="462" y1="56" x2="462" y2="96" stroke="#334155" stroke-width="3" marker-end="url(#arr-m2310-ch5)"/>
        <polygon points="452,70 472,70 462,78" fill="#0f172a"/>
        <polygon points="452,86 472,86 462,78" fill="#0f172a"/>
        <text x="478" y="81" font-size="9.5" font-weight="700" fill="#0f172a">m_i</text>
        <!-- Rigid tank -->
        <rect x="385" y="100" width="154" height="76" rx="4" fill="#f1f5f9" stroke="#0f172a" stroke-width="2.2" stroke-dasharray="5,3"/>
        <text x="462" y="128" text-anchor="middle" font-size="10.5" font-weight="700" fill="#0f172a">Tank V = const</text>
        <text x="462" y="147" text-anchor="middle" font-size="10" fill="#334155">(m₁, u₁) → (m₂, u₂)</text>
        <!-- Heat out -->
        <line x1="539" y1="138" x2="578" y2="138" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-ch5-r)"/>
        <text x="562" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#dc2626">Q_out</text>
        <text x="462" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">m_i h_i − Q_out = m₂ u₂ − m₁ u₁</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 5.1: Left — Steady-flow coupled air compressor and steam turbine. Right — Unsteady charging of a rigid tank where supply enthalpy h_i enters and stored energy changes from m₁u₁ to m₂u₂.",
        zh: "圖 5.1：左圖為穩流串聯之空氣壓縮機與蒸汽渦輪機；右圖為剛性槽非穩流充氣，管線流入帶焓 $h_i$，而槽內能量由 $m_1 u_1$ 變為 $m_2 u_2$。"
      },
      methodSteps: [
        {
          en: "**Choose the Control Volume (CV)**: Draw a dashed boundary enclosing either a single device (nozzle, turbine, heat exchanger) or an entire coupled assembly.",
          zh: "**選取控制體積（CV）**：以虛線框出單一元件（噴嘴、渦輪機、熱交換器）或整個串聯系統。"
        },
        {
          en: "**Check Mass Balance First**: Compute $\\dot{m} = \\frac{AV}{v}$ using $v = RT/P$ (for ideal gases) or steam/refrigerant tables, and verify $\\sum \\dot{m}_{\\text{in}} = \\sum \\dot{m}_{\\text{out}}$ (or $m_{\\text{in}} = m_2 - m_1$ for tank charging).",
          zh: "**優先列質量守恆**：利用 $\\dot{m} = \\frac{AV}{v}$（理想氣體 $v = RT/P$，水／冷媒查表）求各股流率並核對質量平衡。"
        },
        {
          en: "**Eliminate Zero Terms in SFEE**: Check keywords—*adiabatic* ($\\dot{Q}=0$), *rigid/no shaft* ($\\dot{W}=0$), *negligible velocities* ($\\Delta ke = 0$), *horizontal* ($\\Delta pe = 0$). In nozzles, keep $V^2/2000$!",
          zh: "**消去 SFEE 中的零項**：根據關鍵字消項——絕熱（$\\dot{Q}=0$）、無軸／無邊界移動（$\\dot{W}=0$）、流速可忽略（$\\Delta ke=0$）。唯有噴嘴／擴壓器必須保留 $V^2/2000$！"
        },
        {
          en: "**For Heat Exchangers, Apply Energy Balance Across Both Fluids**: Heat lost by the hot stream (minus any $\\dot{Q}_{\\text{loss}}$ to surroundings) equals heat gained by the cold stream.",
          zh: "**熱交換器雙側能量平衡**：熱流體釋放的熱量（扣除散失至環境的 $\\dot{Q}_{\\text{loss}}$）等於冷流體吸收的熱量。"
        }
      ],
      workedExample: {
        problem: {
          en: "A rigid $2.0\\text{ m}^3$ tank initially contains air ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_p = 1.005$, $c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$) at $P_1 = 100\\text{ kPa}$ and $T_1 = 22^\\circ\\text{C}$. It is connected via a valve to a supply line carrying air at $P_i = 600\\text{ kPa}$ and $T_i = 22^\\circ\\text{C}$. The valve is opened until the tank reaches $P_2 = 600\\text{ kPa}$, at which point the final air temperature in the tank is $T_2 = 77^\\circ\\text{C}$. Find (a) the mass of air that entered $m_i$ and (b) the heat transfer $Q$ (specify direction).",
          zh: "一體積為 $2.0\\text{ m}^3$ 的剛性槽初始裝有 $P_1 = 100\\text{ kPa}$、$T_1 = 22^\\circ\\text{C}$ 的空氣（$R=0.287,\\; c_p=1.005,\\; c_v=0.718\\text{ kJ/(kg}\\cdot\\text{K)}$）。經閥門接至 $P_i = 600\\text{ kPa}$、$T_i = 22^\\circ\\text{C}$ 的高壓供氣管線。打開閥門充氣至槽內壓力達 $600\\text{ kPa}$ 後關閉，測得最終槽內溫度為 $T_2 = 77^\\circ\\text{C}$。求 (a) 進入儲槽的空氣質量 $m_i$；(b) 熱傳量 $Q$ 及其方向。"
        },
        steps: [
          {
            en: "Convert temperatures to Kelvin: $T_1 = T_i = 22 + 273.15 = 295.15\\text{ K}$; $T_2 = 77 + 273.15 = 350.15\\text{ K}$.",
            zh: "將溫度換算為克耳文：$T_1 = T_i = 22 + 273.15 = 295.15\\text{ K}$；$T_2 = 77 + 273.15 = 350.15\\text{ K}$。"
          },
          {
            en: "Initial and final masses via Ideal Gas Law: $m_1 = \\frac{P_1 V}{RT_1} = \\frac{100(2.0)}{0.287(295.15)} = 2.361\\text{ kg}$; $m_2 = \\frac{P_2 V}{RT_2} = \\frac{600(2.0)}{0.287(350.15)} = 11.941\\text{ kg}$.",
            zh: "利用理想氣體定律求初態與終態質量：$m_1 = \\frac{100(2.0)}{0.287(295.15)} = 2.361\\text{ kg}$；$m_2 = \\frac{600(2.0)}{0.287(350.15)} = 11.941\\text{ kg}$。"
          },
          {
            en: "Mass entered: $m_i = m_2 - m_1 = 11.941 - 2.361 = 9.580\\text{ kg}$.",
            zh: "流入質量：$m_i = m_2 - m_1 = 11.941 - 2.361 = 9.580\\text{ kg}$。"
          },
          {
            en: "Unsteady energy balance ($W=0, m_e=0$, using $h_i = c_p T_i$ and $u = c_v T$): $Q_{\\text{in}} = m_2 u_2 - m_1 u_1 - m_i h_i = [11.941(0.718)(350.15) - 2.361(0.718)(295.15)] - 9.580(1.005)(295.15) = (3002.1 - 500.3) - 2841.7 = -339.9\\text{ kJ}$ (i.e., $339.9\\text{ kJ}$ of heat lost from the tank).",
            zh: "非穩流能量平衡（$W=0, m_e=0$，代入 $h_i = c_p T_i$ 與 $u = c_v T$）：$Q_{\\text{in}} = [11.941(0.718)(350.15) - 2.361(0.718)(295.15)] - 9.580(1.005)(295.15) = 2501.8 - 2841.7 = -339.9\\text{ kJ}$（即儲槽向外界散熱 $339.9\\text{ kJ}$）。"
          }
        ],
        answer: {
          en: "$m_i = 9.58\\text{ kg}$, $Q_{\\text{out}} = 339.9\\text{ kJ}$.",
          zh: "流入質量 $m_i = 9.58\\text{ kg}$，散熱量 $Q_{\\text{out}} = 339.9\\text{ kJ}$。"
        }
      },
      examTraps: [
        {
          en: "**Forgetting $\\div 1000$ on $V^2/2$ in nozzles**: $V_2^2/2$ is in $\\text{J/kg}$ ($\\text{m}^2/\\text{s}^2$), whereas $h$ and $c_p T$ are in $\\text{kJ/kg}$! Always write $\\frac{V_2^2 - V_1^2}{2000} = h_1 - h_2$.",
          zh: "**噴嘴公式忘記將 $V^2/2$ 除以 $1000$**：$V^2/2$ 單位為 $\\text{J/kg}$，而焓 $h$ 為 $\\text{kJ/kg}$。務必寫成 $\\frac{V_2^2 - V_1^2}{2000} = h_1 - h_2$！"
        },
        {
          en: "**Using $u_i$ instead of $h_i$ for unsteady tank charging**: The air entering from the supply pipe brings BOTH its internal energy and the flow work pushing it in ($h_i = u_i + Pv = c_p T_i$), whereas the air inside the tank stores $u = c_v T$! That is why an insulated tank heats up significantly when charged!",
          zh: "**儲槽充氣誤用內能 $u_i$ 取代焓 $h_i$**：管線流入氣體包含流動功，故須用 $h_i = c_p T_i$；槽內儲存氣體才用 $u = c_v T$。絕熱充氣時槽溫大幅上升正是因為 $c_p > c_v$！"
        },
        {
          en: "**Flow-rate unit mismatch**: Mixing $\\text{kg/min}$ (e.g., exhaust gases at $32\\text{ kg/min}$) with $\\text{kW}$ ($\\text{kJ/s}$) without dividing by $60$!",
          zh: "**流率單位混用**：題目給定 $\\text{kg/min}$ 或 $\\text{L/min}$ 時，計算 $\\text{kW}$（$\\text{kJ/s}$）前必須先除以 $60$ 化為每秒流量！"
        }
      ]
    },

    // ========================================================================
    // CHAPTER 6
    // ========================================================================
    {
      id: "m2310-ch6",
      title: {
        en: "Chapter 6: Second Law of Thermodynamics, Heat Engines, Refrigerators & Carnot Cycles",
        zh: "第 6 章：熱力學第二定律、熱機、冷凍機／熱泵與卡諾循環"
      },
      subtitle: {
        en: "Kelvin–Planck & Clausius Statements · Thermal Efficiency & COP · Carnot Limits (Kelvin Mandatory!)",
        zh: "凱耳文–普朗克與克勞修斯敘述 · 熱效率與性能係數 COP · 卡諾極限（溫度必用 K / R）（對齊 HW6）"
      },
      concepts: [
        {
          en: "**Kelvin–Planck & Clausius Statements**: Processes occur in a preferred direction. **Kelvin–Planck**: It is impossible for any cyclic device to receive heat from a single thermal reservoir and produce a net amount of work ($\\eta_{\\text{th}} < 100\\%$). **Clausius**: It is impossible to construct a cyclic device that transfers heat from a low-temperature body to a high-temperature body with zero work input.",
          zh: "**凱耳文–普朗克與克勞修斯敘述**：自然過程具有方向性。**凱耳文–普朗克敘述**：任何循環裝置不可能只從單一熱庫吸熱並將其完全轉化為淨功（$\\eta_{\\text{th}} < 100\\%$）。**克勞修斯敘述**：不可能在不輸入功的情況下，使熱量自發地由低溫物體傳向高溫物體。"
        },
        {
          en: "**Heat Engines, Refrigerators & Heat Pumps**: By the First Law on any cycle, $Q_H = Q_L + W_{\\text{net}}$. Efficiency metrics are always $(\\text{desired output})/(\\text{required input})$: $$\\eta_{\\text{th}} = \\frac{W_{\\text{net,out}}}{Q_H} = 1 - \\frac{Q_L}{Q_H}, \\qquad \\text{COP}_R = \\frac{Q_L}{W_{\\text{net,in}}} = \\frac{1}{Q_H/Q_L - 1}, \\qquad \\text{COP}_{\\text{HP}} = \\frac{Q_H}{W_{\\text{net,in}}} = \\text{COP}_R + 1.$$",
          zh: "**熱機、冷凍機與熱泵性能指標**：任何循環皆滿足第一定律 $Q_H = Q_L + W_{\\text{net}}$。熱機熱效率 $\\eta_{\\text{th}} = \\frac{W_{\\text{net,out}}}{Q_H} = 1 - \\frac{Q_L}{Q_H}$；冷凍機性能係數 $\\text{COP}_R = \\frac{Q_L}{W_{\\text{net,in}}}$；熱泵性能係數 $\\text{COP}_{\\text{HP}} = \\frac{Q_H}{W_{\\text{net,in}}} = \\text{COP}_R + 1$。"
        },
        {
          en: "**Carnot Cycle & Reversible Performance Limits**: A Carnot cycle consists of 4 reversible processes: isothermal heat addition ($T_H$), isentropic expansion, isothermal heat rejection ($T_L$), and isentropic compression. For any reversible cycle between fixed reservoirs $T_H$ and $T_L$ (in **Kelvin or Rankine**!), $Q_H/Q_L = T_H/T_L$, giving absolute theoretical upper bounds: $$\\eta_{\\text{th,rev}} = 1 - \\frac{T_L}{T_H}, \\qquad \\text{COP}_{R,\\text{rev}} = \\frac{T_L}{T_H - T_L}, \\qquad \\text{COP}_{\\text{HP,rev}} = \\frac{T_H}{T_H - T_L}.$$",
          zh: "**卡諾循環與可逆極限**：卡諾循環包含四個可逆過程：等溫吸熱（$T_H$）、等熵膨脹、等溫排熱（$T_L$）、等熵壓縮。在絕對溫標（**$\\text{K}$ 或 $\\text{R}$**）下，可逆循環滿足 $Q_H/Q_L = T_H/T_L$，由此給出所有實際熱機與冷凍機不可超越的理論上限：$\\eta_{\\text{th,rev}} = 1 - \\frac{T_L}{T_H}$，$\\text{COP}_{R,\\text{rev}} = \\frac{T_L}{T_H - T_L}$，$\\text{COP}_{\\text{HP,rev}} = \\frac{T_H}{T_H - T_L}$。"
        },
        {
          en: "**Irreversibilities & Feasibility Test**: Comparing an actual cycle against the Carnot bound determines feasibility: $\\eta < \\eta_{\\text{rev}}$ (or $\\text{COP} < \\text{COP}_{\\text{rev}}$) is **irreversible (possible)**; equality is **reversible (ideal limit)**; exceeding the Carnot limit is **impossible** (violates the Second Law). Real systems lose performance due to finite $\\Delta T$ heat transfer across coils, friction, unrestrained expansion, and throttling.",
          zh: "**不可逆性與可行性判別**：將實際循環性能與同溫限之卡諾極限比較：小於極限為**不可逆（實際可行）**；等於極限為**可逆（理想極限）**；大於極限則**違反第二定律（不可能存在）**。真實系統無法達到卡諾極限的主因包括換熱器有限溫差 $\\Delta T$、流體摩擦、無拘束膨脹及節流損失。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 205" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Heat engine and refrigerator/heat pump schematic between T_H and T_L reservoirs">
        <defs>
          <marker id="arr-m2310-ch6" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
          <marker id="arr-m2310-ch6-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
          </marker>
        </defs>
        <!-- Left: Heat Engine -->
        <text x="145" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Heat Engine (熱機)</text>
        <rect x="65" y="26" width="160" height="28" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="145" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Source T_H (K)</text>
        <line x1="145" y1="54" x2="145" y2="79" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-m2310-ch6)"/>
        <text x="155" y="71" font-size="10.5" font-weight="700" fill="#dc2626">Q_H</text>
        <circle cx="145" cy="105" r="24" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <text x="145" y="109" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">HE</text>
        <line x1="169" y1="105" x2="225" y2="105" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr-m2310-ch6-b)"/>
        <text x="230" y="109" font-size="10.5" font-weight="700" fill="#1d4ed8">W_net,out</text>
        <line x1="145" y1="129" x2="145" y2="154" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr-m2310-ch6-b)"/>
        <text x="155" y="146" font-size="10.5" font-weight="700" fill="#2563eb">Q_L</text>
        <rect x="65" y="158" width="160" height="28" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
        <text x="145" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Sink T_L (K)</text>
        <text x="145" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">η_max = 1 − T_L / T_H</text>

        <line x1="302" y1="16" x2="302" y2="200" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>

        <!-- Right: Refrigerator / Heat Pump -->
        <text x="455" y="16" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Refrigerator / Heat Pump (冷凍機／熱泵)</text>
        <rect x="375" y="26" width="160" height="28" rx="5" fill="#fee2e2" stroke="#dc2626" stroke-width="1.8"/>
        <text x="455" y="44" text-anchor="middle" font-size="11" font-weight="700" fill="#991b1b">Warm Space T_H (K)</text>
        <line x1="455" y1="81" x2="455" y2="56" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-m2310-ch6)"/>
        <text x="465" y="71" font-size="10.5" font-weight="700" fill="#dc2626">Q_H (HP target)</text>
        <circle cx="455" cy="105" r="24" fill="#f8fafc" stroke="#0f172a" stroke-width="2.2"/>
        <text x="455" y="109" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">R / HP</text>
        <line x1="540" y1="105" x2="482" y2="105" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr-m2310-ch6-b)"/>
        <text x="546" y="109" font-size="10.5" font-weight="700" fill="#1d4ed8">W_in</text>
        <line x1="455" y1="157" x2="455" y2="132" stroke="#2563eb" stroke-width="2.4" marker-end="url(#arr-m2310-ch6-b)"/>
        <text x="465" y="147" font-size="10.5" font-weight="700" fill="#2563eb">Q_L (R target)</text>
        <rect x="375" y="158" width="160" height="28" rx="5" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
        <text x="455" y="176" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Cold Space T_L (K)</text>
        <text x="455" y="200" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">COP_HP = COP_R + 1 = Q_H / W_in</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 6.1: Energy-flow schematics for a Heat Engine (left) and a Refrigerator / Heat Pump (right) operating between reservoirs at T_H and T_L.",
        zh: "圖 6.1：運作於高溫熱庫 $T_H$ 與低溫熱庫 $T_L$ 之間的熱機（左）與冷凍機／熱泵（右）能量流向示意圖。"
      },
      methodSteps: [
        {
          en: "**Identify the Device & Desired Output**: For a Heat Engine, desired is $W_{\\text{net}}$. For a Refrigerator, desired is $Q_L$ (cooling). For a Heat Pump, desired is $Q_H$ (heating).",
          zh: "**確認裝置與期望輸出**：熱機目標為淨功 $W_{\\text{net}}$；冷凍機目標為自低溫吸熱 $Q_L$；熱泵目標為向高溫供熱 $Q_H$。"
        },
        {
          en: "**Convert ALL Reservoir Temperatures to Absolute Scale**: Always add $+273.15$ ($^\\circ\\text{C} \\to \\text{K}$) or $+459.67$ ($^\\circ\\text{F} \\to \\text{R}$) before writing any Carnot formula!",
          zh: "**所有熱庫溫度轉為絕對溫標**：套用任何卡諾公式前，必須先將 $^\\circ\\text{C}$ 加 $273.15$ 化為 $\\text{K}$（或 $^\\circ\\text{F}$ 加 $459.67$ 化為 $\\text{R}$）。"
        },
        {
          en: "**Combine First Law & Definition**: Use $Q_H = Q_L + W_{\\text{net}}$ alongside $\\eta_{\\text{th}}$ or $\\text{COP}$ to solve unknowns, and check whether the question specifies actual or Carnot (reversible) performance.",
          zh: "**聯立第一定律與性能定義**：結合 $Q_H = Q_L + W_{\\text{net}}$ 與 $\\eta_{\\text{th}}$ 或 $\\text{COP}$ 求解，並看清題目給的是實際值還是卡諾可逆極限。"
        },
        {
          en: "**Runtime & Cost Calculations**: Divide total daily thermal load ($Q_{\\text{day}}$ in $\\text{kJ}$) by the device's heat transfer rate in $\\text{kJ/h}$ ($= 3600 \\times \\text{kW}$) to get runtime hours, then multiply $\\dot{W}_{\\text{in}}(\\text{kW}) \\times \\text{hours} \\times \\text{price/kWh}$.",
          zh: "**運轉時數與電費計算**：將每日熱負荷（$\\text{kJ}$）除以設備每小時換熱量（$\\text{kW} \\times 3600$）得每日運轉時數，再乘以耗電功率（$\\text{kW}$）與電價即得電費。"
        }
      ],
      workedExample: {
        problem: {
          en: "A Carnot heat pump maintains a house at $25^\\circ\\text{C}$ in winter while outdoor air averages $2^\\circ\\text{C}$. The house loses heat at $55{,}000\\text{ kJ/h}$, and the heat pump draws $4.80\\text{ kW}$ while running. Determine (a) the $\\text{COP}_{\\text{HP}}$, (b) how many hours per day the heat pump runs, and (c) the daily heating cost at \\$0.11/kWh compared to electric resistance heating.",
          zh: "一卡諾熱泵在冬季將室內維持於 $25^\\circ\\text{C}$，室外平均氣溫為 $2^\\circ\\text{C}$。房屋散熱速率為 $55{,}000\\text{ kJ/h}$，熱泵運轉時耗電 $4.80\\text{ kW}$。求 (a) 熱泵性能係數 $\\text{COP}_{\\text{HP}}$；(b) 每日運轉時數；(c) 以每度電 \\$0.11/kWh 計之每日電費，並與電阻式電暖器比較。"
        },
        steps: [
          {
            en: "Convert temperatures to Kelvin and compute Carnot $\\text{COP}_{\\text{HP}}$: $T_H = 298.15\\text{ K}$, $T_L = 275.15\\text{ K}$. $\\text{COP}_{\\text{HP}} = \\frac{T_H}{T_H - T_L} = \\frac{298.15}{298.15 - 275.15} = \\frac{298.15}{23.0} = 12.963$.",
            zh: "將溫度化為 $\\text{K}$ 並求卡諾 $\\text{COP}_{\\text{HP}}$：$T_H = 298.15\\text{ K},\\; T_L = 275.15\\text{ K}$。$\\text{COP}_{\\text{HP}} = \\frac{298.15}{298.15 - 275.15} = 12.963$。"
          },
          {
            en: "Heating rate while running: $\\dot{Q}_{\\text{HP}} = \\text{COP}_{\\text{HP}} \\cdot \\dot{W}_{\\text{in}} = 12.963 \\times 4.80 = 62.223\\text{ kW} = 62.223 \\times 3600 = 224{,}001\\text{ kJ/h}$.",
            zh: "熱泵運轉時之供熱速率：$\\dot{Q}_{\\text{HP}} = 12.963 \\times 4.80 = 62.223\\text{ kW} = 224{,}001\\text{ kJ/h}$。"
          },
          {
            en: "Total 24-hour house heat loss: $Q_{\\text{day}} = 55{,}000 \\times 24 = 1{,}320{,}000\\text{ kJ}$. Runtime: $t = \\frac{1{,}320{,}000}{224{,}001} = 5.893\\text{ h}$.",
            zh: "房屋單日總熱損失：$Q_{\\text{day}} = 55{,}000 \\times 24 = 1{,}320{,}000\\text{ kJ}$。每日運轉時間：$t = \\frac{1{,}320{,}000}{224{,}001} = 5.893\\text{ h}$。"
          },
          {
            en: "Heat pump electricity cost: $W_{\\text{HP}} = 4.80\\text{ kW} \\times 5.893\\text{ h} = 28.29\\text{ kWh} \\implies \\text{Cost} = 28.29 \\times 0.11 =$ \\$3.11. Electric resistance ($\\text{COP}=1$): $W_{\\text{res}} = \\frac{1{,}320{,}000}{3600} = 366.67\\text{ kWh} \\implies \\text{Cost} = 366.67 \\times 0.11 =$ \\$40.33.",
            zh: "熱泵電費：$W_{\\text{HP}} = 4.80 \\times 5.893 = 28.29\\text{ kWh} \\implies 28.29 \\times 0.11 =$ \\$3.11。電阻加熱（$\\text{COP}=1$）：$W_{\\text{res}} = \\frac{1{,}320{,}000}{3600} = 366.67\\text{ kWh} \\implies$ \\$40.33。"
          }
        ],
        answer: {
          en: "$\\text{COP}_{\\text{HP}} = 12.96$, runtime $= 5.89\\text{ h/day}$, HP cost $=$ \\$3.11/day (vs. \\$40.33/day resistance).",
          zh: "$\\text{COP}_{\\text{HP}} = 12.96$，每日運轉 $5.89\\text{ h}$，熱泵電費 \\$3.11/日（電阻加熱為 \\$40.33/日）。"
        }
      },
      examTraps: [
        {
          en: "**Using $^\\circ\\text{C}$ in $\\eta_{\\text{Carnot}} = 1 - T_L/T_H$**: Plugging $35^\\circ\\text{C}$ and $80^\\circ\\text{C}$ directly into $1 - 35/80 = 56.3\\%$ is completely wrong! In Kelvin, $1 - 308.15/353.15 = 12.74\%$!",
          zh: "**在卡諾公式中直接代入 $^\\circ\\text{C}$**：若將 $35^\\circ\\text{C}$ 與 $80^\\circ\\text{C}$ 直接代入 $1 - 35/80 = 56.3\\%$ 會完全錯誤！正確克耳文計算應為 $1 - 308.15/353.15 = 12.74\\%$！"
        },
        {
          en: "**Swapping $\\text{COP}_R$ and $\\text{COP}_{\\text{HP}}$**: Always check whether the cooled space ($Q_L$) or heated space ($Q_H$) is the desired effect. Note that $\\text{COP}_{\\text{HP}} = \\text{COP}_R + 1 > 1$ always!",
          zh: "**混淆 $\\text{COP}_R$ 與 $\\text{COP}_{\\text{HP}}$**：製冷看 $Q_L$、供暖看 $Q_H$；同一部機器的供暖性能係數永遠滿足 $\\text{COP}_{\\text{HP}} = \\text{COP}_R + 1 > 1$。"
        },
        {
          en: "**Solar pond / geothermal temperature realism**: Using the lake/pond water temperatures ($T_H, T_L$) directly gives the absolute Carnot ceiling, which is unrealistic in practice because the working fluid must be cooler than $T_H$ and warmer than $T_L$ to drive heat transfer!",
          zh: "**熱庫與工作流體溫差現實性**：直接以太陽能池或湖泊水溫代入卡諾極限所得僅為理論上限；實際發電廠的鍋爐與冷凝器皆需有限溫差以進行熱傳，實際效率遠低於此值。"
        }
      ]
    },

    // ========================================================================
    // CHAPTER 7
    // ========================================================================
    {
      id: "m2310-ch7",
      title: {
        en: "Chapter 7: Entropy, T–s Diagrams, Isentropic Efficiency & Entropy Generation",
        zh: "第 7 章：熵、T–s 圖、等熵效率與熵產生"
      },
      subtitle: {
        en: "Clausius Inequality · T ds Relations · Ideal-Gas Isentropic Laws · Turbine/Compressor/Nozzle η · S_gen ≥ 0",
        zh: "克勞修斯不等式 · T ds 關係式 · 理想氣體等熵公式 · 等熵效率與熵平衡 S_gen ≥ 0（對齊 HW7）"
      },
      concepts: [
        {
          en: "**Clausius Inequality & Definition of Entropy**: For any cycle, $\\oint \\frac{\\delta Q}{T} \\le 0$. Equality holds for internally reversible cycles, defining the property **entropy**: $dS = \\left(\\frac{\\delta Q}{T}\\right)_{\\text{int rev}}$ ($\\text{kJ/K}$). On a $T\\text{–}s$ diagram, the area under an internally reversible path equals heat transfer: $q_{\\text{int rev}} = \\int_1^2 T\\,ds$.",
          zh: "**克勞修斯不等式與熵的定義**：任何循環皆滿足 $\\oint \\frac{\\delta Q}{T} \\le 0$，可逆循環取等號，據此定義熱力學性質**熵**：$dS = \\left(\\frac{\\delta Q}{T}\\right)_{\\text{int rev}}$（$\\text{kJ/K}$）。在 $T\\text{–}s$ 圖上，可逆過程曲線下面積即代表比熱傳量：$q_{\\text{int rev}} = \\int_1^2 T\\,ds$。"
        },
        {
          en: "**Gibbs $T\\,ds$ Relations & Ideal-Gas / Incompressible $\\Delta s$**: From $T\\,ds = du + P\\,dv = dh - v\\,dP$: for an **ideal gas with constant specific heats**, $$\\Delta s = c_v\\ln\\frac{T_2}{T_1} + R\\ln\\frac{v_2}{v_1} = c_p\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}.$$ For **incompressible liquids/solids** ($dv=0$): $\\Delta s = c\\ln\\frac{T_2}{T_1}$ (and during phase change at constant $T$, $\\Delta s = \\frac{h_{if}}{T_{\\text{melt}}}$ or $s_{fg} = \\frac{h_{fg}}{T_{\\text{sat}}}$).",
          zh: "**吉布斯 $T\\,ds$ 關係式與熵變計算**：由 $T\\,ds = du + P\\,dv = dh - v\\,dP$ 可導出**定比熱理想氣體**熵變：$\\Delta s = c_v\\ln\\frac{T_2}{T_1} + R\\ln\\frac{v_2}{v_1} = c_p\\ln\\frac{T_2}{T_1} - R\\ln\\frac{P_2}{P_1}$。對**不可壓縮固／液體**：$\\Delta s = c\\ln\\frac{T_2}{T_1}$；等溫相變過程則為 $\\Delta s = \\frac{h_{if}}{T_{\\text{melt}}}$。"
        },
        {
          en: "**Isentropic Processes ($\\Delta s = 0$) & Isentropic Efficiencies**: An adiabatic AND internally reversible process is **isentropic** ($s_2 = s_1$). For an ideal gas with constant $k = c_p/c_v$: $$\\frac{T_2}{T_1} = \\left(\\frac{v_1}{v_2}\\right)^{k-1} = \\left(\\frac{P_2}{P_1}\\right)^{(k-1)/k}, \\qquad \\frac{P_2}{P_1} = \\left(\\frac{v_1}{v_2}\\right)^k.$$ Actual adiabatic devices suffer irreversibilities ($s_{2a} > s_1$): $$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}, \\qquad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}, \\qquad \\eta_N = \\frac{V_{2a}^2}{V_{2s}^2} = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}.$$",
          zh: "**等熵過程（$\\Delta s = 0$）與等熵效率**：同時滿足絕熱與內可逆的過程即為**等熵過程**（$s_2 = s_1$）。定比熱理想氣體之等熵關係為：$\\frac{T_2}{T_1} = (\\frac{v_1}{v_2})^{k-1} = (\\frac{P_2}{P_1})^{(k-1)/k}$。實際絕熱元件因不可逆性導致出口熵增加（$s_{2a} > s_1$）：渦輪機 $\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}$、壓縮機 $\\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}$、噴嘴 $\\eta_N = \\frac{V_{2a}^2}{V_{2s}^2}$。"
        },
        {
          en: "**Entropy Balance & Increase of Entropy Principle**: Unlike energy, entropy is **NOT conserved**—it is always generated by irreversibilities: $$S_{\\text{gen}} = \\Delta S_{\\text{sys}} - \\sum \\frac{Q_k}{T_k} \\ge 0 \\quad (\\text{Closed}), \\qquad \\dot{S}_{\\text{gen}} = \\sum \\dot{m}_e s_e - \\sum \\dot{m}_i s_i - \\sum \\frac{\\dot{Q}_k}{T_k} \\ge 0 \\quad (\\text{Steady CV}).$$ Here $Q_k > 0$ is heat **entering** the system at boundary temperature $T_k$ (in Kelvin!). Remember: $S_{\\text{gen}} > 0$ (irreversible), $S_{\\text{gen}} = 0$ (reversible), $S_{\\text{gen}} < 0$ (impossible).",
          zh: "**熵平衡與熵增原理**：與能量不同，熵**不守恆**，不可逆性必產生正的熵產生 $S_{\\text{gen}}$：封閉系統 $S_{\\text{gen}} = \\Delta S_{\\text{sys}} - \\sum \\frac{Q_k}{T_k} \\ge 0$；穩流控制體積 $\\dot{S}_{\\text{gen}} = \\sum \\dot{m}_e s_e - \\sum \\dot{m}_i s_i - \\sum \\frac{\\dot{Q}_k}{T_k} \\ge 0$。其中 $Q_k > 0$ 為於邊界溫度 $T_k$（單位 $\\text{K}$）進入系統的熱量。$S_{\\text{gen}} > 0$ 代表不可逆過程，$S_{\\text{gen}} = 0$ 代表可逆，小於 $0$ 則不可能。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 600 205" width="100%" style="max-width:600px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="T-s diagrams for actual versus isentropic adiabatic turbine and compressor">
        <defs>
          <marker id="arr-m2310-ch7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
          </marker>
          <marker id="arr-m2310-ch7-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
          </marker>
        </defs>
        <!-- Left: Turbine T-s -->
        <text x="148" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Adiabatic Turbine (絕熱渦輪機)</text>
        <line x1="45" y1="168" x2="255" y2="168" stroke="#0f172a" stroke-width="2"/>
        <line x1="45" y1="168" x2="45" y2="30" stroke="#0f172a" stroke-width="2"/>
        <text x="250" y="184" font-size="11" font-weight="700" fill="#0f172a">s</text>
        <text x="28" y="36" font-size="11" font-weight="700" fill="#0f172a">T</text>
        <!-- Isobars -->
        <path d="M 75 78 Q 145 58 225 36" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
        <path d="M 75 142 Q 145 122 225 98" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="229" y="39" font-size="10" font-weight="700" fill="#475569">P₁ (high)</text>
        <text x="229" y="102" font-size="10" font-weight="700" fill="#475569">P₂ (low)</text>
        <!-- Isentropic & Actual -->
        <line x1="130" y1="62" x2="130" y2="122" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arr-m2310-ch7)"/>
        <line x1="130" y1="62" x2="178" y2="112" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3" marker-end="url(#arr-m2310-ch7-r)"/>
        <circle cx="130" cy="62" r="3.5" fill="#0f172a"/><text x="116" y="56" font-size="11" font-weight="700" fill="#0f172a">1</text>
        <circle cx="130" cy="126" r="3.5" fill="#0d9488"/><text x="115" y="146" font-size="11" font-weight="700" fill="#0d9488">2s</text>
        <circle cx="178" cy="113" r="3.5" fill="#dc2626"/><text x="184" y="124" font-size="11" font-weight="700" fill="#dc2626">2a</text>
        <text x="148" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">T_2a &gt; T_2s , s_2a &gt; s₁ (w_a &lt; w_s)</text>

        <line x1="300" y1="18" x2="300" y2="198" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>

        <!-- Right: Compressor T-s -->
        <text x="452" y="18" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Adiabatic Compressor (絕熱壓縮機)</text>
        <line x1="345" y1="168" x2="555" y2="168" stroke="#0f172a" stroke-width="2"/>
        <line x1="345" y1="168" x2="345" y2="30" stroke="#0f172a" stroke-width="2"/>
        <text x="550" y="184" font-size="11" font-weight="700" fill="#0f172a">s</text>
        <text x="328" y="36" font-size="11" font-weight="700" fill="#0f172a">T</text>
        <path d="M 375 78 Q 445 58 525 36" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
        <path d="M 375 142 Q 445 122 525 98" fill="none" stroke="#64748b" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="529" y="39" font-size="10" font-weight="700" fill="#475569">P₂ (high)</text>
        <text x="529" y="102" font-size="10" font-weight="700" fill="#475569">P₁ (low)</text>
        <!-- Isentropic & Actual -->
        <line x1="430" y1="126" x2="430" y2="66" stroke="#0d9488" stroke-width="2.5" marker-end="url(#arr-m2310-ch7)"/>
        <line x1="430" y1="126" x2="478" y2="52" stroke="#dc2626" stroke-width="2.4" stroke-dasharray="5,3" marker-end="url(#arr-m2310-ch7-r)"/>
        <circle cx="430" cy="126" r="3.5" fill="#0f172a"/><text x="416" y="144" font-size="11" font-weight="700" fill="#0f172a">1</text>
        <circle cx="430" cy="62" r="3.5" fill="#0d9488"/><text x="415" y="54" font-size="11" font-weight="700" fill="#0d9488">2s</text>
        <circle cx="478" cy="49" r="3.5" fill="#dc2626"/><text x="485" y="54" font-size="11" font-weight="700" fill="#dc2626">2a</text>
        <text x="452" y="198" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">T_2a &gt; T_2s , s_2a &gt; s₁ (w_a &gt; w_s)</text>
      </svg>`,
      diagramCaption: {
        en: "Figure 7.1: T–s diagrams for an adiabatic turbine (left) and compressor (right). Because adiabatic irreversibility always increases entropy (s_2a > s₁), the actual exit state ALWAYS lies to the right of the vertical isentropic line.",
        zh: "圖 7.1：絕熱渦輪機（左）與壓縮機（右）之 $T\\text{–}s$ 圖。由於絕熱不可逆過程必然導致熵增（$s_{2a} > s_1$），實際出口狀態恆位於等熵垂直線的右側。"
      },
      methodSteps: [
        {
          en: "**Fix Inlet State 1**: Obtain $(h_1, s_1)$ from steam/refrigerant tables, or use $T_1, P_1$ for ideal gases.",
          zh: "**確定入口狀態 1**：由水蒸汽／冷媒表查出 $(h_1, s_1)$，或記錄理想氣體之 $(T_1, P_1)$。"
        },
        {
          en: "**Solve Ideal Isentropic State $2s$**: Set $s_{2s} = s_1$ at $P_2$. For pure substances, check if $s_1 < s_g(P_2)$ (if so, $x_{2s} = (s_1 - s_f)/s_{fg}$). For ideal gases with constant $k$, compute $T_{2s} = T_1(P_2/P_1)^{(k-1)/k}$.",
          zh: "**求解理想等熵狀態 $2s$**：令 $s_{2s} = s_1$ 並搭配 $P_2$。純物質先檢查 $s_1$ 與 $s_g(P_2)$ 以確定是否落在濕區；理想氣體則用 $T_{2s} = T_1(P_2/P_1)^{(k-1)/k}$。"
        },
        {
          en: "**Apply $\\eta_T$ or $\\eta_C$ to Find Actual Exit State $2a$**: Compute $h_{2a}$ (or $T_{2a}$), then evaluate actual shaft power $\\dot{W}_a = \\dot{m}|h_1 - h_{2a}|$.",
          zh: "**利用 $\\eta_T$ 或 $\\eta_C$ 求實際出口 $2a$**：算出實際出口焓 $h_{2a}$（或 $T_{2a}$），再求實際軸功率 $\\dot{W}_a = \\dot{m}|h_1 - h_{2a}|$。"
        },
        {
          en: "**Compute Total Entropy Generation $S_{\\text{gen}}$**: Include BOTH the system $\\Delta S_{\\text{sys}}$ AND any heat-reservoir/surroundings term $-Q_{\\text{in}}/T_{\\text{boundary}}$ (in Kelvin!). For adiabatic devices, $\\dot{S}_{\\text{gen}} = \\dot{m}(s_{2a} - s_1)$ directly.",
          zh: "**計算總熵產生 $S_{\\text{gen}}$**：非絕熱過程須同時計入系統熵變 $\\Delta S_{\\text{sys}}$ 與熱庫邊界傳熱項 $-Q_{\\text{in}}/T_{\\text{boundary}}$（溫度須用 $\\text{K}$）；絕熱穩流元件則直接為 $\\dot{S}_{\\text{gen}} = \\dot{m}(s_{2a} - s_1)$。"
        }
      ],
      workedExample: {
        problem: {
          en: "Air ($c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.4$) enters an adiabatic compressor at $P_1 = 100\\text{ kPa}, T_1 = 300\\text{ K}$ with $\\dot{m} = 2.0\\text{ kg/s}$ and is compressed to $P_2 = 600\\text{ kPa}$. If the isentropic efficiency is $\\eta_C = 82\\%$, find (a) $T_{2s}$ and $T_{2a}$, (b) the actual compressor power $\\dot{W}_{\\text{in}}$, and (c) the rate of entropy generation $\\dot{S}_{\\text{gen}}$ (in $\\text{kW/K}$).",
          zh: "空氣（$c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$，$R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$，$k = 1.4$）以流率 $\\dot{m} = 2.0\\text{ kg/s}$、$P_1 = 100\\text{ kPa}$、$T_1 = 300\\text{ K}$ 進入一絕熱壓縮機，並被壓縮至 $P_2 = 600\\text{ kPa}$。若等熵效率 $\\eta_C = 82\\%$，求 (a) 理想出口溫 $T_{2s}$ 與實際出口溫 $T_{2a}$；(b) 實際消耗功率 $\\dot{W}_{\\text{in}}$；(c) 熵產生速率 $\\dot{S}_{\\text{gen}}$（$\\text{kW/K}$）。"
        },
        steps: [
          {
            en: "Isentropic exit temperature: $T_{2s} = T_1\\left(\\frac{P_2}{P_1}\\right)^{(k-1)/k} = 300(6)^{0.4/1.4} = 300(1.6685) = 500.55\\text{ K}$.",
            zh: "計算等熵出口溫度：$T_{2s} = T_1\\left(\\frac{P_2}{P_1}\\right)^{(k-1)/k} = 300(6)^{0.4/1.4} = 300(1.6685) = 500.55\\text{ K}$。"
          },
          {
            en: "Actual exit temperature from $\\eta_C = \\frac{T_{2s} - T_1}{T_{2a} - T_1}$: $0.82 = \\frac{500.55 - 300}{T_{2a} - 300} \\implies T_{2a} = 300 + \\frac{200.55}{0.82} = 544.58\\text{ K}$.",
            zh: "由 $\\eta_C = \\frac{T_{2s} - T_1}{T_{2a} - T_1}$ 求實際出口溫度：$0.82 = \\frac{500.55 - 300}{T_{2a} - 300} \\implies T_{2a} = 300 + \\frac{200.55}{0.82} = 544.58\\text{ K}$。"
          },
          {
            en: "Compressor power input: $\\dot{W}_{\\text{in}} = \\dot{m} c_p (T_{2a} - T_1) = 2.0(1.005)(544.58 - 300) = 491.60\\text{ kW}$.",
            zh: "計算壓縮機輸入功率：$\\dot{W}_{\\text{in}} = \\dot{m} c_p (T_{2a} - T_1) = 2.0(1.005)(544.58 - 300) = 491.60\\text{ kW}$。"
          },
          {
            en: "Entropy generation rate (adiabatic CV): $\\dot{S}_{\\text{gen}} = \\dot{m}\\left[c_p\\ln\\frac{T_{2a}}{T_1} - R\\ln\\frac{P_2}{P_1}\\right] = 2.0\\left[1.005\\ln\\left(\\frac{544.58}{300}\\right) - 0.287\\ln(6)\\right] = 2.0(0.5992 - 0.5142) = +0.170\\text{ kW/K}$.",
            zh: "計算熵產生速率（絕熱控制體積）：$\\dot{S}_{\\text{gen}} = \\dot{m}\\left[c_p\\ln\\frac{T_{2a}}{T_1} - R\\ln\\frac{P_2}{P_1}\\right] = 2.0(0.5992 - 0.5142) = +0.170\\text{ kW/K}$。"
          }
        ],
        answer: {
          en: "$T_{2s} = 500.55\\text{ K}$, $T_{2a} = 544.58\\text{ K}$, $\\dot{W}_{\\text{in}} = 491.6\\text{ kW}$, $\\dot{S}_{\\text{gen}} = +0.170\\text{ kW/K}$.",
          zh: "等熵出口溫 $T_{2s} = 500.55\\text{ K}$，實際出口溫 $T_{2a} = 544.58\\text{ K}$，輸入功率 $\\dot{W}_{\\text{in}} = 491.6\\text{ kW}$，熵產生速率 $\\dot{S}_{\\text{gen}} = +0.170\\text{ kW/K}$。"
        }
      },
      examTraps: [
        {
          en: "**Inverting $\\eta_C$**: A real adiabatic compressor ALWAYS consumes MORE work than an isentropic one ($T_{2a} > T_{2s}$), so $\\eta_C = \\frac{w_s}{w_a} \\le 1$. Conversely, a real turbine produces LESS work, so $\\eta_T = \\frac{w_a}{w_s} \\le 1$.",
          zh: "**將壓縮機等熵效率 $\\eta_C$ 寫反**：實際壓縮機永遠比理想情況**更耗功**（$T_{2a} > T_{2s}$），因此 $\\eta_C = \\frac{w_s}{w_a} \\le 1$；渦輪機則產功較少，故 $\\eta_T = \\frac{w_a}{w_s} \\le 1$。"
        },
        {
          en: "**Assuming $\\Delta S_{\\text{sys}} = 0$ for an irreversible adiabatic process, or thinking $\\Delta S_{\\text{sys}} < 0$ is impossible**: An adiabatic irreversible process has $\\Delta S_{\\text{sys}} = S_{\\text{gen}} > 0$. A system's entropy CAN decrease ($\\Delta S_{\\text{sys}} < 0$) when heat is removed ($Q_{\\text{out}} > 0$), provided $\\Delta S_{\\text{surr}}$ increases by a larger amount so $S_{\\text{gen}} \\ge 0$.",
          zh: "**誤以為絕熱即等熵，或系統熵不能減少**：絕熱不可逆過程的系統熵必增加（$\\Delta S_{\\text{sys}} = S_{\\text{gen}} > 0$）；唯有散熱（$Q_{\\text{out}} > 0$）時系統熵才可能減少，只要環境熵增更大使得總熵產生 $S_{\\text{gen}} \\ge 0$ 即可。"
        },
        {
          en: "**Mixing solid/liquid ice melting units**: In mixing problems (like ice at $-18^\\circ\\text{C}$ melting into water at $100^\\circ\\text{C}$), remember to split ice entropy change into three steps: solid ice heating ($c_{\\text{ice}}\\ln\\frac{273.15}{255.15}$), isothermal melting ($h_{if}/273.15$), and liquid water heating ($c_w\\ln\\frac{373.15}{273.15}$).",
          zh: "**忽略冰塊融化的三段熵變**：將冰塊投入熱水混合時，冰的熵變必須拆成三段：冰升溫至 $0^\\circ\\text{C}$、在 $273.15\\text{ K}$ 等溫融化（$h_{if}/273.15$）、融化後液態水升溫至終溫！"
        }
      ]
    }
  ],

  // ==========================================================================
  // PRACTICE PAPER (150 min, 100 marks, ZERO MCQs, aligned with HW 1–7)
  // ==========================================================================
  practicePaper: {
    title: "MECH 2310 (L2) Thermodynamics — Mock Final Examination",
    durationMinutes: 150,
    totalMarks: 100,
    instructions: "Answer ALL 5 written questions (Total: 100 marks, Time: 150 minutes). No multiple-choice questions. Show all governing equations, unit conversions, and intermediate steps clearly. Use the constants and excerpted Steam / R-134a property tables in the **Useful Information** panel below. Sketch all requested $T\\text{–}v$, $P\\text{–}v$, and $T\\text{–}s$ diagrams clearly relative to saturation lines or isobars with labeled states and direction arrows.",
    usefulInfo: [
      "**Physical Constants & Gas Properties (SI)**: $g = 9.81\\text{ m/s}^2$, $\\rho_{\\text{water}} = 1000\\text{ kg/m}^3$, $\\rho_{\\text{Hg}} = 13{,}600\\text{ kg/m}^3$, $c_{\\text{water}} = 4.18\\text{ kJ/(kg}\\cdot\\text{K)}$, $1\\text{ hp} = 745.7\\text{ W}$, $1\\text{ bar} = 100\\text{ kPa}$, $1\\text{ kWh} = 3600\\text{ kJ}$, $T(\\text{K}) = T(^\\circ\\text{C}) + 273.15$.",
      "**Air (Ideal Gas at $300\\text{ K}$, Table A-2)**: $R_{\\text{air}} = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = c_p / c_v = 1.400$."
    ],
    usefulInfoHtml: `
      <div style="font-size:0.84rem;line-height:1.45;">
        <p style="margin:0 0 8px;"><strong>Excerpted Property Tables (SI Units — Cengel &amp; Boles Tables A-4, A-5, A-6, A-12, A-13)</strong></p>
        <div style="overflow-x:auto;margin-bottom:10px;">
          <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
            <thead>
              <tr style="background:rgba(148,163,184,0.16);text-align:left;">
                <th colspan="8" style="padding:5px 6px;border:1px solid var(--border);">Table A-4: Saturated Water — Temperature Table</th>
              </tr>
              <tr style="background:rgba(148,163,184,0.08);">
                <th style="padding:4px 6px;border:1px solid var(--border);">T (&deg;C)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">P<sub>sat</sub> (kPa)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">v<sub>f</sub> (m<sup>3</sup>/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">v<sub>g</sub> (m<sup>3</sup>/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">u<sub>f</sub> (kJ/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">u<sub>fg</sub> (kJ/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>f</sub> (kJ/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">s<sub>f</sub> (kJ/kg&middot;K)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">20</td><td style="padding:4px 6px;border:1px solid var(--border);">2.3392</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001002</td><td style="padding:4px 6px;border:1px solid var(--border);">57.762</td><td style="padding:4px 6px;border:1px solid var(--border);">83.913</td><td style="padding:4px 6px;border:1px solid var(--border);">2318.4</td><td style="padding:4px 6px;border:1px solid var(--border);">83.915</td><td style="padding:4px 6px;border:1px solid var(--border);">0.2965</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">40</td><td style="padding:4px 6px;border:1px solid var(--border);">7.3851</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001008</td><td style="padding:4px 6px;border:1px solid var(--border);">19.515</td><td style="padding:4px 6px;border:1px solid var(--border);">167.53</td><td style="padding:4px 6px;border:1px solid var(--border);">2261.9</td><td style="padding:4px 6px;border:1px solid var(--border);">167.53</td><td style="padding:4px 6px;border:1px solid var(--border);">0.5724</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">80</td><td style="padding:4px 6px;border:1px solid var(--border);">47.416</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001029</td><td style="padding:4px 6px;border:1px solid var(--border);">3.4053</td><td style="padding:4px 6px;border:1px solid var(--border);">334.97</td><td style="padding:4px 6px;border:1px solid var(--border);">2146.6</td><td style="padding:4px 6px;border:1px solid var(--border);">335.02</td><td style="padding:4px 6px;border:1px solid var(--border);">1.0756</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">100</td><td style="padding:4px 6px;border:1px solid var(--border);">101.42</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001043</td><td style="padding:4px 6px;border:1px solid var(--border);">1.6720</td><td style="padding:4px 6px;border:1px solid var(--border);">419.06</td><td style="padding:4px 6px;border:1px solid var(--border);">2087.0</td><td style="padding:4px 6px;border:1px solid var(--border);">419.17</td><td style="padding:4px 6px;border:1px solid var(--border);">1.3072</td></tr>
            </tbody>
          </table>
        </div>

        <div style="overflow-x:auto;margin-bottom:10px;">
          <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
            <thead>
              <tr style="background:rgba(148,163,184,0.16);text-align:left;">
                <th colspan="10" style="padding:5px 6px;border:1px solid var(--border);">Table A-5: Saturated Water — Pressure Table</th>
              </tr>
              <tr style="background:rgba(148,163,184,0.08);">
                <th style="padding:4px 6px;border:1px solid var(--border);">P (kPa)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">T<sub>sat</sub> (&deg;C)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">v<sub>f</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">v<sub>g</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">u<sub>f</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">u<sub>fg</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>f</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>fg</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>g</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">s<sub>g</sub></th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">10</td><td style="padding:4px 6px;border:1px solid var(--border);">45.81</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001010</td><td style="padding:4px 6px;border:1px solid var(--border);">14.670</td><td style="padding:4px 6px;border:1px solid var(--border);">191.79</td><td style="padding:4px 6px;border:1px solid var(--border);">2245.4</td><td style="padding:4px 6px;border:1px solid var(--border);">191.81</td><td style="padding:4px 6px;border:1px solid var(--border);">2392.1</td><td style="padding:4px 6px;border:1px solid var(--border);">2583.9</td><td style="padding:4px 6px;border:1px solid var(--border);">8.1488</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">100</td><td style="padding:4px 6px;border:1px solid var(--border);">99.61</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001043</td><td style="padding:4px 6px;border:1px solid var(--border);">1.6941</td><td style="padding:4px 6px;border:1px solid var(--border);">417.40</td><td style="padding:4px 6px;border:1px solid var(--border);">2088.2</td><td style="padding:4px 6px;border:1px solid var(--border);">417.51</td><td style="padding:4px 6px;border:1px solid var(--border);">2257.5</td><td style="padding:4px 6px;border:1px solid var(--border);">2675.0</td><td style="padding:4px 6px;border:1px solid var(--border);">7.3589</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">200</td><td style="padding:4px 6px;border:1px solid var(--border);">120.21</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001061</td><td style="padding:4px 6px;border:1px solid var(--border);">0.88578</td><td style="padding:4px 6px;border:1px solid var(--border);">504.50</td><td style="padding:4px 6px;border:1px solid var(--border);">2024.6</td><td style="padding:4px 6px;border:1px solid var(--border);">504.71</td><td style="padding:4px 6px;border:1px solid var(--border);">2201.6</td><td style="padding:4px 6px;border:1px solid var(--border);">2706.3</td><td style="padding:4px 6px;border:1px solid var(--border);">7.1270</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">500</td><td style="padding:4px 6px;border:1px solid var(--border);">151.83</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001093</td><td style="padding:4px 6px;border:1px solid var(--border);">0.37483</td><td style="padding:4px 6px;border:1px solid var(--border);">639.54</td><td style="padding:4px 6px;border:1px solid var(--border);">1921.2</td><td style="padding:4px 6px;border:1px solid var(--border);">640.09</td><td style="padding:4px 6px;border:1px solid var(--border);">2108.0</td><td style="padding:4px 6px;border:1px solid var(--border);">2748.1</td><td style="padding:4px 6px;border:1px solid var(--border);">6.8207</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">1000</td><td style="padding:4px 6px;border:1px solid var(--border);">179.88</td><td style="padding:4px 6px;border:1px solid var(--border);">0.001127</td><td style="padding:4px 6px;border:1px solid var(--border);">0.19436</td><td style="padding:4px 6px;border:1px solid var(--border);">761.39</td><td style="padding:4px 6px;border:1px solid var(--border);">1821.4</td><td style="padding:4px 6px;border:1px solid var(--border);">762.51</td><td style="padding:4px 6px;border:1px solid var(--border);">2014.6</td><td style="padding:4px 6px;border:1px solid var(--border);">2777.1</td><td style="padding:4px 6px;border:1px solid var(--border);">6.5850</td></tr>
            </tbody>
          </table>
        </div>

        <div style="overflow-x:auto;margin-bottom:10px;">
          <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
            <thead>
              <tr style="background:rgba(148,163,184,0.16);text-align:left;">
                <th colspan="6" style="padding:5px 6px;border:1px solid var(--border);">Table A-6: Superheated Water (Selected Pressures)</th>
              </tr>
              <tr style="background:rgba(148,163,184,0.08);">
                <th style="padding:4px 6px;border:1px solid var(--border);">Pressure</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">T (&deg;C)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">v (m<sup>3</sup>/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">u (kJ/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h (kJ/kg)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">s (kJ/kg&middot;K)</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">P = 0.50 MPa (500 kPa)</td><td style="padding:4px 6px;border:1px solid var(--border);">200</td><td style="padding:4px 6px;border:1px solid var(--border);">0.42503</td><td style="padding:4px 6px;border:1px solid var(--border);">2643.3</td><td style="padding:4px 6px;border:1px solid var(--border);">2855.8</td><td style="padding:4px 6px;border:1px solid var(--border);">7.0610</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">P = 0.50 MPa (500 kPa)</td><td style="padding:4px 6px;border:1px solid var(--border);">250</td><td style="padding:4px 6px;border:1px solid var(--border);">0.47443</td><td style="padding:4px 6px;border:1px solid var(--border);">2723.8</td><td style="padding:4px 6px;border:1px solid var(--border);">2961.0</td><td style="padding:4px 6px;border:1px solid var(--border);">7.2725</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">P = 0.50 MPa (500 kPa)</td><td style="padding:4px 6px;border:1px solid var(--border);">300</td><td style="padding:4px 6px;border:1px solid var(--border);">0.52261</td><td style="padding:4px 6px;border:1px solid var(--border);">2803.3</td><td style="padding:4px 6px;border:1px solid var(--border);">3064.6</td><td style="padding:4px 6px;border:1px solid var(--border);">7.4614</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">P = 10.0 MPa (T<sub>sat</sub> = 311.00&deg;C)</td><td style="padding:4px 6px;border:1px solid var(--border);">400</td><td style="padding:4px 6px;border:1px solid var(--border);">0.026436</td><td style="padding:4px 6px;border:1px solid var(--border);">2833.1</td><td style="padding:4px 6px;border:1px solid var(--border);">3097.5</td><td style="padding:4px 6px;border:1px solid var(--border);">6.2141</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">P = 10.0 MPa</td><td style="padding:4px 6px;border:1px solid var(--border);">500</td><td style="padding:4px 6px;border:1px solid var(--border);">0.032811</td><td style="padding:4px 6px;border:1px solid var(--border);">3047.0</td><td style="padding:4px 6px;border:1px solid var(--border);">3375.1</td><td style="padding:4px 6px;border:1px solid var(--border);">6.5995</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">P = 10.0 MPa</td><td style="padding:4px 6px;border:1px solid var(--border);">600</td><td style="padding:4px 6px;border:1px solid var(--border);">0.038378</td><td style="padding:4px 6px;border:1px solid var(--border);">3242.0</td><td style="padding:4px 6px;border:1px solid var(--border);">3625.8</td><td style="padding:4px 6px;border:1px solid var(--border);">6.9045</td></tr>
            </tbody>
          </table>
        </div>

        <div style="overflow-x:auto;">
          <table style="width:100%;border-collapse:collapse;font-size:0.8rem;">
            <thead>
              <tr style="background:rgba(148,163,184,0.16);text-align:left;">
                <th colspan="8" style="padding:5px 6px;border:1px solid var(--border);">Tables A-12 &amp; A-13: Saturated &amp; Superheated Refrigerant-134a</th>
              </tr>
              <tr style="background:rgba(148,163,184,0.08);">
                <th style="padding:4px 6px;border:1px solid var(--border);">Table / State</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">P (kPa)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">T (&deg;C)</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">v or v<sub>f</sub> / v<sub>g</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>f</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>fg</sub></th>
                <th style="padding:4px 6px;border:1px solid var(--border);">h<sub>g</sub> or h</th>
                <th style="padding:4px 6px;border:1px solid var(--border);">s<sub>g</sub> or s</th>
              </tr>
            </thead>
            <tbody>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">A-12 Sat.</td><td style="padding:4px 6px;border:1px solid var(--border);">100</td><td style="padding:4px 6px;border:1px solid var(--border);">&minus;26.37</td><td style="padding:4px 6px;border:1px solid var(--border);">0.0007258 / 0.19255</td><td style="padding:4px 6px;border:1px solid var(--border);">17.27</td><td style="padding:4px 6px;border:1px solid var(--border);">217.19</td><td style="padding:4px 6px;border:1px solid var(--border);">234.46</td><td style="padding:4px 6px;border:1px solid var(--border);">0.95191</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">A-12 Sat.</td><td style="padding:4px 6px;border:1px solid var(--border);">140</td><td style="padding:4px 6px;border:1px solid var(--border);">&minus;18.77</td><td style="padding:4px 6px;border:1px solid var(--border);">0.0007381 / 0.14020</td><td style="padding:4px 6px;border:1px solid var(--border);">27.06</td><td style="padding:4px 6px;border:1px solid var(--border);">212.13</td><td style="padding:4px 6px;border:1px solid var(--border);">239.19</td><td style="padding:4px 6px;border:1px solid var(--border);">0.94467</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">A-12 Sat.</td><td style="padding:4px 6px;border:1px solid var(--border);">200</td><td style="padding:4px 6px;border:1px solid var(--border);">&minus;10.09</td><td style="padding:4px 6px;border:1px solid var(--border);">0.0007532 / 0.099951</td><td style="padding:4px 6px;border:1px solid var(--border);">38.41</td><td style="padding:4px 6px;border:1px solid var(--border);">206.09</td><td style="padding:4px 6px;border:1px solid var(--border);">244.50</td><td style="padding:4px 6px;border:1px solid var(--border);">0.93788</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">A-13 Sup.</td><td style="padding:4px 6px;border:1px solid var(--border);">140</td><td style="padding:4px 6px;border:1px solid var(--border);">&minus;10.0</td><td style="padding:4px 6px;border:1px solid var(--border);">0.14605</td><td style="padding:4px 6px;border:1px solid var(--border);">&mdash;</td><td style="padding:4px 6px;border:1px solid var(--border);">&mdash;</td><td style="padding:4px 6px;border:1px solid var(--border);">246.37</td><td style="padding:4px 6px;border:1px solid var(--border);">0.9724</td></tr>
              <tr><td style="padding:4px 6px;border:1px solid var(--border);">A-13 Sup.</td><td style="padding:4px 6px;border:1px solid var(--border);">140</td><td style="padding:4px 6px;border:1px solid var(--border);">0.0</td><td style="padding:4px 6px;border:1px solid var(--border);">0.15263</td><td style="padding:4px 6px;border:1px solid var(--border);">&mdash;</td><td style="padding:4px 6px;border:1px solid var(--border);">&mdash;</td><td style="padding:4px 6px;border:1px solid var(--border);">254.61</td><td style="padding:4px 6px;border:1px solid var(--border);">1.0032</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    `,
    deductionRules: [
      {
        en: "**Governing Equations & Working**: Show all governing equations, algebraic substitutions, and explicit unit conversions (e.g., $\\text{Pa} \\to \\text{kPa}$, $^\\circ\\text{C} \\to \\text{K}$, $\\text{J/kg} \\to \\text{kJ/kg}$); unsupported numerical answers receive zero working marks.",
        zh: "**必須寫出控制方程式與推導過程**：須清楚列出控制方程式、數值代入與單位換算（如 $\\text{Pa}\\to\\text{kPa}$、$^\\circ\\text{C}\\to\\text{K}$），僅寫答案不給過程分。"
      },
      {
        en: "**SI Units & Absolute Temperature**: Report final answers with proper SI units ($\\text{kPa}$, $\\text{kJ}$, $\\text{kW}$, $\\text{K}$, $\\text{kJ/K}$). Always convert Celsius to **Kelvin** in Ideal Gas, Carnot, and Entropy relations.",
        zh: "**標準 SI 單位與絕對溫度**：所有最終答案須附正確 SI 單位；理想氣體、卡諾極限與熵計算一律必須將攝氏轉為**克耳文（$\\text{K}$）**。"
      },
      {
        en: "**Property Diagram Sketching (Q2 & Q5)**: Sketch $T\\text{–}v$ / $P\\text{–}v$ diagrams clearly relative to saturation lines (vapor dome) and $T\\text{–}s$ diagrams relative to isobars, with all numbered states, values, and directional process arrows.",
        zh: "**相圖繪製規範（Q2 與 Q5）**：繪製 $T\\text{–}v$ / $P\\text{–}v$ 圖時必須畫出飽和穹頂線並標明狀態點與過程方向箭頭；繪製 $T\\text{–}s$ 圖時須畫出等壓線與實際／等熵路徑。"
      }
    ],
    questions: [
      // ======================================================================
      // Q1 (15 marks) — HW1 & HW2
      // ======================================================================
      {
        id: "m2310-p-q1",
        number: 1,
        title: "Multi-Fluid U-Tube Manometer & Motor–Pump Energy Efficiency",
        marks: 15,
        topic: "Ch 1 & 2: Hydrostatics, Pressure & Energy Conversion Efficiency",
        type: "written",
        stem: "A pressurized water tank is fitted with a multi-fluid open U-tube manometer containing water ($\\rho_w = 1000\\text{ kg/m}^3$), mercury ($\\rho_{\\text{Hg}} = 13{,}600\\text{ kg/m}^3$), and light oil ($\\rho_{\\text{oil}} = 800\\text{ kg/m}^3$), as shown in Figure Q1. From the outlet tap at point $A$, water extends $h_1 = 0.30\\text{ m}$ downward to the water–mercury interface, the mercury column rises $h_2 = 0.25\\text{ m}$ in the right arm to the mercury–oil interface, and an oil column of height $h_3 = 0.50\\text{ m}$ sits above the mercury, open to local atmospheric pressure $P_{\\text{atm}} = 100.0\\text{ kPa}$.\n\nSeparately, an electric motor ($\\eta_{\\text{motor}} = 86\\%$) drives a centrifugal pump ($\\eta_{\\text{pump}} = 75\\%$) that draws water from the tank and delivers $\\dot{m} = 18.0\\text{ kg/s}$ to an elevated reservoir $\\Delta z = 28.0\\text{ m}$ higher (neglect pipe friction and velocity changes; take $g = 9.81\\text{ m/s}^2$, $1\\text{ hp} = 745.7\\text{ W}$).",
        diagramSvg: `<svg viewBox="0 0 560 190" width="100%" style="max-width:560px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Figure Q1 multi-fluid U-tube manometer connected to tank and pump schematic">
          <defs>
            <marker id="arr-m2310-q1p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
          </defs>
          <!-- Tank & Manometer -->
          <rect x="24" y="42" width="70" height="62" rx="6" fill="#dbeafe" stroke="#1e40af" stroke-width="2"/>
          <text x="59" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="#1e3a8a">Water Tank</text>
          <circle cx="94" cy="73" r="3.5" fill="#dc2626"/>
          <text x="84" y="88" font-size="10.5" font-weight="700" fill="#dc2626">A</text>
          <!-- U-tube -->
          <path d="M 94 73 L 136 73 L 136 146 A 44 30 0 0 0 224 146 L 224 30" fill="none" stroke="#334155" stroke-width="13" stroke-linecap="butt"/>
          <path d="M 94 73 L 136 73 L 136 140" fill="none" stroke="#60a5fa" stroke-width="9"/>
          <path d="M 136 140 L 136 146 A 44 30 0 0 0 224 146 L 224 108" fill="none" stroke="#64748b" stroke-width="9"/>
          <path d="M 224 108 L 224 50" fill="none" stroke="#f59e0b" stroke-width="9"/>
          <line x1="120" y1="140" x2="245" y2="140" stroke="#dc2626" stroke-width="1.2" stroke-dasharray="3,3"/>
          <text x="125" y="114" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">h₁=0.30 m</text>
          <text x="236" y="128" font-size="9.5" font-weight="700" fill="#475569">h₂=0.25 m (Hg)</text>
          <text x="236" y="82" font-size="9.5" font-weight="700" fill="#b45309">h₃=0.50 m (Oil)</text>
          <text x="224" y="22" text-anchor="middle" font-size="10" font-weight="700" fill="#0f172a">P_atm = 100.0 kPa</text>

          <!-- Pump-Motor system on right -->
          <rect x="335" y="122" width="52" height="36" rx="5" fill="#eff6ff" stroke="#2563eb" stroke-width="1.8"/>
          <text x="361" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Motor</text>
          <text x="361" y="151" text-anchor="middle" font-size="9" fill="#1d4ed8">η_m=86%</text>
          <line x1="387" y1="140" x2="413" y2="140" stroke="#334155" stroke-width="3"/>
          <circle cx="432" cy="140" r="19" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="432" y="138" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Pump</text>
          <text x="432" y="150" text-anchor="middle" font-size="8.5" fill="#15803d">η_p=75%</text>
          <polyline points="432,121 432,48 485,48" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-m2310-q1p)"/>
          <rect x="490" y="30" width="56" height="38" rx="4" fill="#dbeafe" stroke="#1e40af" stroke-width="1.8"/>
          <text x="518" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1e3a8a">Δz=28 m</text>
          <text x="462" y="90" font-size="9.5" font-weight="700" fill="#1d4ed8">ṁ = 18 kg/s</text>
        </svg>`,
        diagramCaption: "Figure Q1: Multi-fluid U-tube manometer at tank outlet A (left) and motor–pump elevation system (right).",
        parts: [
          { label: "(a)", marks: 5, text: "Starting from the hydrostatic pressure relation, determine the gauge pressure and absolute pressure of the water at point $A$ (in $\\text{kPa}$)." },
          { label: "(b)", marks: 5, text: "Calculate the mechanical shaft power required by the pump (in $\\text{kW}$) and the electrical power drawn by the motor (in $\\text{kW}$ and $\\text{hp}$)." },
          { label: "(c)", marks: 5, text: "Determine the total rate of waste heat rejected by the motor–pump unit to the surrounding air (in $\\text{kW}$)." }
        ],
        solution: {
          steps: [
            "**(a) Manometer Balance [+5 marks]:** Marching along the continuous fluid from point $A$ to the open atmosphere: $$P_A + \\rho_w g h_1 - \\rho_{\\text{Hg}} g h_2 - \\rho_{\\text{oil}} g h_3 = P_{\\text{atm}}.$$ [+2]",
            "Gauge pressure: $P_{A,\\text{gauge}} = P_A - P_{\\text{atm}} = g(\\rho_{\\text{Hg}} h_2 + \\rho_{\\text{oil}} h_3 - \\rho_w h_1) = 9.81\\,[13{,}600(0.25) + 800(0.50) - 1000(0.30)] = 9.81(3400 + 400 - 300) = 34{,}335\\text{ Pa} = 34.34\\text{ kPa}$. [+2]",
            "Absolute pressure: $P_{A,\\text{abs}} = 100.0 + 34.34 = 134.34\\text{ kPa}$. [+1]",
            "**(b) Pump & Motor Power [+5 marks]:** Useful mechanical power imparted to water: $\\dot{W}_{\\text{fluid}} = \\dot{m} g \\Delta z = 18.0(9.81)(28.0) = 4944.24\\text{ W} = 4.944\\text{ kW}$. [+2]",
            "Pump shaft power: $\\dot{W}_{\\text{shaft}} = \\frac{\\dot{W}_{\\text{fluid}}}{\\eta_{\\text{pump}}} = \\frac{4.9442}{0.75} = 6.592\\text{ kW}$. [+1.5]",
            "Motor electrical input: $\\dot{W}_{\\text{elec}} = \\frac{\\dot{W}_{\\text{shaft}}}{\\eta_{\\text{motor}}} = \\frac{6.5923}{0.86} = 7.665\\text{ kW} = \\frac{7665.5}{745.7} = 10.28\\text{ hp}$. [+1.5]",
            "**(c) Waste Heat Rate [+5 marks]:** By steady energy conservation on the motor–pump assembly, all input electrical power not converted into useful potential energy of water is dissipated as heat: $\\dot{Q}_{\\text{waste}} = \\dot{W}_{\\text{elec}} - \\dot{W}_{\\text{fluid}} = 7.6655 - 4.9442 = 2.721\\text{ kW}$ (motor loss $1.073\\text{ kW}$ + pump friction loss $1.648\\text{ kW}$). [+5]"
          ],
          finalAnswer: "(a) $P_{A,\\text{gauge}} = 34.34\\text{ kPa}$, $P_{A,\\text{abs}} = 134.34\\text{ kPa}$; (b) $\\dot{W}_{\\text{shaft}} = 6.59\\text{ kW}$, $\\dot{W}_{\\text{elec}} = 7.67\\text{ kW}$ ($10.28\\text{ hp}$); (c) $\\dot{Q}_{\\text{waste}} = 2.72\\text{ kW}$."
        }
      },

      // ======================================================================
      // Q2 (20 marks) — HW3 & HW4 (Graph / T-v Sketch)
      // ======================================================================
      {
        id: "m2310-p-q2",
        number: 2,
        title: "Steam in a Piston–Cylinder Device with Upper Stops & $T\\text{–}v$ Sketch",
        marks: 20,
        topic: "Ch 3 & 4: Pure Substances, Phase-Change Diagrams & Closed-System First Law",
        type: "graph",
        stem: "A vertical piston–cylinder device fitted with upper stops initially contains $m = 2.0\\text{ kg}$ of water at $P_1 = 200\\text{ kPa}$ and $T_1 = 40^\\circ\\text{C}$ (State 1), as shown in Figure Q2. Heat is transferred slowly to the water. The piston moves freely upward at constant pressure until it reaches the upper stops where the total cylinder volume is $V_2 = 1.00\\text{ m}^3$ (State 2). Heating continues at constant volume until the pressure inside the cylinder reaches $P_3 = 500\\text{ kPa}$ (State 3). Use the excerpted Steam Tables in **Useful Information**.",
        diagramSvg: `<svg viewBox="0 0 420 185" width="100%" style="max-width:420px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Figure Q2 piston-cylinder device with upper stops containing water">
          <defs>
            <marker id="arr-m2310-q2p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <path d="M 110 24 L 110 165 L 250 165 L 250 24" fill="none" stroke="#334155" stroke-width="3.2"/>
          <!-- Stops at V2 = 1.00 m3 -->
          <rect x="112" y="54" width="18" height="7" fill="#0f172a"/>
          <rect x="230" y="54" width="18" height="7" fill="#0f172a"/>
          <text x="260" y="61" font-size="10.5" font-weight="700" fill="#0f172a">Stops (V₂ = 1.00 m³)</text>
          <!-- Water/piston at state 1 -->
          <rect x="112" y="138" width="136" height="25" fill="#93c5fd" opacity="0.8"/>
          <rect x="112" y="122" width="136" height="16" fill="#94a3b8" stroke="#334155" stroke-width="1.5"/>
          <text x="180" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">H₂O: 2.0 kg, 200 kPa, 40°C</text>
          <!-- Heat in arrow -->
          <line x1="180" y1="182" x2="180" y2="168" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-m2310-q2p)"/>
          <text x="192" y="179" font-size="10.5" font-weight="700" fill="#dc2626">Q_in</text>
        </svg>`,
        diagramCaption: "Figure Q2: Piston–cylinder device with upper stops at V₂ = 1.00 m³.",
        sketchPrompt: "Sketch the process 1 → 2 → 3 on a T–v diagram relative to the saturated-liquid and saturated-vapor lines. Clearly draw the 200 kPa and 500 kPa isobars, label States 1, 2, 3 with their (T, P, v) values, and include process direction arrows.",
        parts: [
          { label: "(a)", marks: 5, text: "Identify the phase of water at States 1 and 2, and determine the initial volume $V_1$ (in $\\text{m}^3$), intermediate temperature $T_2$ (in $^\\circ\\text{C}$), and quality $x_2$ (if saturated)." },
          { label: "(b)", marks: 5, text: "Using Table A-6 in **Useful Information**, determine the final temperature $T_3$ (in $^\\circ\\text{C}$) and final specific internal energy $u_3$ (in $\\text{kJ/kg}$) at State 3 by linear interpolation." },
          { label: "(c)", marks: 5, text: "Sketch the entire process $1 \\to 2 \\to 3$ on a $T\\text{–}v$ diagram relative to the saturated-liquid and saturated-vapor lines, showing process arrows, the $200\\text{ kPa}$ and $500\\text{ kPa}$ isobars, and labeled $T, P, v$ values at States 1, 2, and 3." },
          { label: "(d)", marks: 5, text: "Calculate the total boundary work $W_{b,13}$ (in $\\text{kJ}$) and total heat transfer $Q_{\\text{in},13}$ (in $\\text{kJ}$) for the overall process." }
        ],
        solution: {
          steps: [
            "**(a) States 1 & 2 [+5 marks]:** At $P_1 = 200\\text{ kPa}$, $T_{\\text{sat}} = 120.21^\\circ\\text{C}$. Since $T_1 = 40^\\circ\\text{C} < 120.21^\\circ\\text{C}$, State 1 is **Compressed Liquid**. From Table A-4 at $40^\\circ\\text{C}$: $v_1 \\approx v_f = 0.001008\\text{ m}^3/\\text{kg}$, $u_1 \\approx u_f = 167.53\\text{ kJ/kg}$, so $V_1 = 2.0(0.001008) = 0.002016\\text{ m}^3$. [+2]",
            "At State 2 ($P_2 = 200\\text{ kPa}$), $v_2 = V_2/m = 1.00/2.0 = 0.5000\\text{ m}^3/\\text{kg}$. From Table A-5 at $200\\text{ kPa}$: $v_f = 0.001061 < 0.5000 < 0.88578 = v_g \\implies$ **Saturated Mixture** at $T_2 = 120.21^\\circ\\text{C}$ with quality $x_2 = \\frac{0.5000 - 0.001061}{0.88578 - 0.001061} = 0.5640$. [+3]",
            "**(b) State 3 Linear Interpolation [+5 marks]:** Piston rests on stops, so $v_3 = v_2 = 0.5000\\text{ m}^3/\\text{kg}$ at $P_3 = 500\\text{ kPa}$ ($0.50\\text{ MPa}$). Since $v_3 = 0.5000 > v_{g@500\\text{ kPa}} = 0.37483\\text{ m}^3/\\text{kg}$, State 3 is **Superheated Vapor**. [+1]",
            "From Table A-6 at $0.50\\text{ MPa}$, $v_3 = 0.5000$ lies between $250^\\circ\\text{C}$ ($v=0.47443, u=2723.8$) and $300^\\circ\\text{C}$ ($v=0.52261, u=2803.3$). Interpolation fraction: $f = \\frac{0.5000 - 0.47443}{0.52261 - 0.47443} = 0.53072$. [+2]",
            "$T_3 = 250 + 0.53072(300 - 250) = 276.54^\\circ\\text{C}$; $u_3 = 2723.8 + 0.53072(2803.3 - 2723.8) = 2766.0\\text{ kJ/kg}$. [+2]",
            "**(c) $T\\text{–}v$ Diagram [+5 marks]:** Plot vapor dome; place State 1 in compressed liquid ($40^\\circ\\text{C}, 0.001008$) on $200\\text{ kPa}$ isobar, move vertically along $200\\text{ kPa}$ isobar into dome to State 2 ($120.21^\\circ\\text{C}, 0.5000$), then vertically upward at $v = 0.5000\\text{ m}^3/\\text{kg}$ to State 3 ($276.54^\\circ\\text{C}$) on $500\\text{ kPa}$ isobar. [+5 — deduct 1–2 marks if dome, isobars, or arrows are missing]",
            "**(d) Boundary Work & Heat Transfer [+5 marks]:** $W_{b,12} = P_1(V_2 - V_1) = 200(1.00 - 0.002016) = 199.60\\text{ kJ}$; $W_{b,23} = 0$ (constant volume on stops), so $W_{b,13} = 199.60\\text{ kJ}$. [+2.5]",
            "Closed-system First Law: $Q_{\\text{in},13} = m(u_3 - u_1) + W_{b,13} = 2.0(2766.0 - 167.53) + 199.60 = 5196.9 + 199.60 = 5396.5\\text{ kJ}$. [+2.5]"
          ],
          diagramSvg: `<svg viewBox="0 0 460 220" width="100%" style="max-width:460px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Solution Q2 T-v diagram showing states 1, 2, 3 relative to saturation dome">
            <defs>
              <marker id="arr-m2310-q2s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
              </marker>
            </defs>
            <line x1="65" y1="185" x2="415" y2="185" stroke="#0f172a" stroke-width="2"/>
            <line x1="65" y1="185" x2="65" y2="20" stroke="#0f172a" stroke-width="2"/>
            <text x="410" y="203" text-anchor="end" font-size="11" font-weight="700" fill="#0f172a">v (m³/kg)</text>
            <text x="44" y="28" font-size="11" font-weight="700" fill="#0f172a">T (°C)</text>
            <!-- Vapor Dome -->
            <path d="M 105 180 Q 195 22 365 180" fill="#fee2e2" fill-opacity="0.4" stroke="#dc2626" stroke-width="2.2"/>
            <text x="200" y="34" font-size="10" font-weight="700" fill="#dc2626">CP</text>
            <!-- 500 kPa isobar -->
            <polyline points="82,126 144,98 258,98 378,34" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <text x="382" y="37" font-size="9.5" font-weight="700" fill="#475569">500 kPa (151.83°C)</text>
            <!-- 200 kPa isobar -->
            <polyline points="82,162 126,128 292,128 395,72" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <text x="392" y="70" font-size="9.5" font-weight="700" fill="#475569">200 kPa</text>
            <!-- Process 1 -> 2 -> 3 -->
            <polyline points="92,155 126,128 228,128" fill="none" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-m2310-q2s)"/>
            <line x1="228" y1="128" x2="228" y2="59" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-m2310-q2s)"/>
            <!-- State dots & labels -->
            <circle cx="92" cy="155" r="4" fill="#0f172a"/>
            <text x="86" y="172" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">1 (40°C)</text>
            <circle cx="228" cy="128" r="4" fill="#2563eb"/>
            <text x="234" y="142" font-size="9.5" font-weight="700" fill="#1d4ed8">2 (120.21°C, x=0.564)</text>
            <circle cx="228" cy="56" r="4" fill="#dc2626"/>
            <text x="234" y="54" font-size="9.5" font-weight="700" fill="#dc2626">3 (276.54°C, 500 kPa)</text>
            <!-- v = 0.5000 tick -->
            <line x1="228" y1="128" x2="228" y2="185" stroke="#94a3b8" stroke-width="1" stroke-dasharray="3,3"/>
            <text x="228" y="200" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">v = 0.5000</text>
          </svg>`,
          diagramCaption: "Solution Q2: T–v diagram showing compressed liquid State 1 moving along the 200 kPa isobar to saturated mixture State 2, then rising vertically at v = 0.5000 m³/kg to superheated State 3 on the 500 kPa isobar.",
          finalAnswer: "(a) $V_1 = 0.002016\\text{ m}^3$, $T_2 = 120.21^\\circ\\text{C}$, $x_2 = 0.564$; (b) $T_3 = 276.54^\\circ\\text{C}$, $u_3 = 2766.0\\text{ kJ/kg}$; (d) $W_{b,13} = 199.60\\text{ kJ}$, $Q_{\\text{in},13} = 5396.5\\text{ kJ}$."
        }
      },

      // ======================================================================
      // Q3 (20 marks) — HW5
      // ======================================================================
      {
        id: "m2310-p-q3",
        number: 3,
        title: "Coupled Steady-Flow Steam Turbine, Air Compressor & Condenser",
        marks: 20,
        topic: "Ch 5: Conservation of Mass & Steady-Flow Control Volumes (SFEE)",
        type: "written",
        stem: "An adiabatic steam turbine is directly coupled to an adiabatic air compressor and an electric generator (assume $100\\%$ mechanical shaft efficiency and negligible changes in kinetic and potential energy across the turbine and compressor energy balances), as shown in Figure Q3. Steam enters the turbine at $P_1 = 10.0\\text{ MPa}$ and $T_1 = 500^\\circ\\text{C}$ with a mass flow rate $\\dot{m}_s = 20.0\\text{ kg/s}$ and exits at $P_2 = 10\\text{ kPa}$ with a quality $x_2 = 0.90$.\n\nAir ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$) enters the compressor at $P_3 = 100\\text{ kPa}$ and $T_3 = 300\\text{ K}$ through an inlet duct of cross-sectional area $A_3 = 0.090\\text{ m}^2$ at velocity $V_3 = 80.0\\text{ m/s}$, and exits at $P_4 = 800\\text{ kPa}$ and $T_4 = 580\\text{ K}$. Downstream of the turbine, the $10\\text{ kPa}$ steam enters a steady-flow condenser and exits as saturated liquid at $10\\text{ kPa}$ by rejecting heat to river water ($c_w = 4.18\\text{ kJ/(kg}\\cdot\\text{K)}$) whose temperature rises by $\\Delta T_w = 12.0^\\circ\\text{C}$.",
        diagramSvg: `<svg viewBox="0 0 560 185" width="100%" style="max-width:560px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Figure Q3 coupled air compressor, steam turbine, generator, and condenser">
          <defs>
            <marker id="arr-m2310-q3p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
            <marker id="arr-m2310-q3p-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <!-- Air Compressor -->
          <polygon points="48,50 130,66 130,118 48,134" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="89" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#14532d">Compressor</text>
          <line x1="68" y1="162" x2="68" y2="132" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2310-q3p)"/>
          <text x="68" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Air: 100 kPa, 300 K</text>
          <line x1="112" y1="62" x2="112" y2="28" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2310-q3p)"/>
          <text x="112" y="20" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">Air: 800 kPa, 580 K</text>
          <!-- Shaft -->
          <rect x="130" y="88" width="70" height="8" fill="#64748b"/>
          <!-- Steam Turbine -->
          <polygon points="200,66 282,50 282,134 200,118" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
          <text x="241" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#7c2d12">Turbine</text>
          <line x1="218" y1="26" x2="218" y2="60" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-q3p-r)"/>
          <text x="218" y="18" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">Steam: 10 MPa, 500°C</text>
          <!-- Generator -->
          <rect x="282" y="88" width="44" height="8" fill="#64748b"/>
          <circle cx="348" cy="92" r="22" fill="#f1f5f9" stroke="#0f172a" stroke-width="2"/>
          <text x="348" y="96" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Gen</text>
          <text x="348" y="128" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Ẇ_gen</text>
          <!-- Condenser -->
          <line x1="264" y1="130" x2="264" y2="152" stroke="#dc2626" stroke-width="2.2"/>
          <line x1="264" y1="152" x2="395" y2="152" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-q3p-r)"/>
          <text x="330" y="145" text-anchor="middle" font-size="9" font-weight="700" fill="#dc2626">10 kPa, x₂=0.90</text>
          <rect x="400" y="130" width="110" height="44" rx="6" fill="#eff6ff" stroke="#2563eb" stroke-width="2"/>
          <text x="455" y="156" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Condenser</text>
          <line x1="510" y1="152" x2="546" y2="152" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-m2310-q3p)"/>
          <text x="530" y="143" text-anchor="middle" font-size="8.5" font-weight="700" fill="#1d4ed8">Sat. Liq.</text>
          <line x1="455" y1="100" x2="455" y2="128" stroke="#0d9488" stroke-width="2" marker-end="url(#arr-m2310-q3p)"/>
          <text x="455" y="92" text-anchor="middle" font-size="9" font-weight="700" fill="#0d9488">River Water (ΔT=12°C)</text>
        </svg>`,
        diagramCaption: "Figure Q3: Coupled adiabatic air compressor, steam turbine, generator, and exhaust condenser.",
        parts: [
          { label: "(a)", marks: 7, text: "Using the Steam Tables in **Useful Information**, find the turbine inlet and exit enthalpies $h_1$ and $h_2$ (in $\\text{kJ/kg}$), and calculate the shaft power produced by the turbine $\\dot{W}_T$ (in $\\text{kW}$)." },
          { label: "(b)", marks: 7, text: "Determine the air mass flow rate $\\dot{m}_a$ (in $\\text{kg/s}$), the power consumed by the compressor $\\dot{W}_C$ (in $\\text{kW}$), and the net electrical power delivered to the generator $\\dot{W}_{\\text{gen}}$ (in $\\text{kW}$)." },
          { label: "(c)", marks: 6, text: "Calculate the rate of heat rejected in the condenser $\\dot{Q}_{\\text{out}}$ (in $\\text{kW}$) and the required mass flow rate of river cooling water $\\dot{m}_w$ (in $\\text{kg/s}$)." }
        ],
        solution: {
          steps: [
            "**(a) Steam Turbine [+7 marks]:** From Table A-6 at $P_1 = 10.0\\text{ MPa}, T_1 = 500^\\circ\\text{C}$: $h_1 = 3375.1\\text{ kJ/kg}$. [+2]",
            "From Table A-5 at $P_2 = 10\\text{ kPa}$: $h_f = 191.81\\text{ kJ/kg}$, $h_{fg} = 2392.1\\text{ kJ/kg}$. With $x_2 = 0.90$: $h_2 = 191.81 + 0.90(2392.1) = 2344.70\\text{ kJ/kg}$. [+3]",
            "SFEE on adiabatic turbine: $\\dot{W}_T = \\dot{m}_s(h_1 - h_2) = 20.0(3375.1 - 2344.70) = 20{,}608.0\\text{ kW}$. [+2]",
            "**(b) Air Compressor & Generator [+7 marks]:** Inlet specific volume of air: $v_3 = \\frac{RT_3}{P_3} = \\frac{0.287(300)}{100} = 0.8610\\text{ m}^3/\\text{kg}$. Mass flow rate: $\\dot{m}_a = \\frac{A_3 V_3}{v_3} = \\frac{0.090(80.0)}{0.8610} = 8.362\\text{ kg/s}$. [+3]",
            "Compressor power input: $\\dot{W}_C = \\dot{m}_a c_p (T_4 - T_3) = 8.3624(1.005)(580 - 300) = 2353.2\\text{ kW}$. [+2]",
            "Net generator power: $\\dot{W}_{\\text{gen}} = \\dot{W}_T - \\dot{W}_C = 20{,}608.0 - 2353.2 = 18{,}254.8\\text{ kW}$ ($18.25\\text{ MW}$). [+2]",
            "**(c) Condenser & Cooling Water [+6 marks]:** Steam leaves condenser as saturated liquid at $10\\text{ kPa}$ ($h_{\\text{cond,out}} = h_f = 191.81\\text{ kJ/kg}$). Heat rejection rate: $\\dot{Q}_{\\text{out}} = \\dot{m}_s(h_2 - h_f) = 20.0(2344.70 - 191.81) = 43{,}057.8\\text{ kW}$. [+3]",
            "Energy balance on condenser ($\\dot{Q}_{\\text{out}} = \\dot{m}_w c_w \\Delta T_w$): $\\dot{m}_w = \\frac{43{,}057.8}{4.18 \\times 12.0} = 858.4\\text{ kg/s}$. [+3]"
          ],
          finalAnswer: "(a) $h_1 = 3375.1\\text{ kJ/kg}$, $h_2 = 2344.7\\text{ kJ/kg}$, $\\dot{W}_T = 20{,}608\\text{ kW}$; (b) $\\dot{m}_a = 8.36\\text{ kg/s}$, $\\dot{W}_C = 2353\\text{ kW}$, $\\dot{W}_{\\text{gen}} = 18{,}255\\text{ kW}$; (c) $\\dot{Q}_{\\text{out}} = 43{,}058\\text{ kW}$, $\\dot{m}_w = 858.4\\text{ kg/s}$."
        }
      },

      // ======================================================================
      // Q4 (20 marks) — HW6
      // ======================================================================
      {
        id: "m2310-p-q4",
        number: 4,
        title: "Second Law — R-134a Refrigerator Performance, Operating Cost & Carnot Limit",
        marks: 20,
        topic: "Ch 6: Second Law of Thermodynamics, Refrigerators & Carnot Bounds",
        type: "written",
        stem: "A commercial refrigeration unit using Refrigerant-134a maintains a cold storage room at $T_L = -15^\\circ\\text{C}$ while rejecting heat to ambient air at $T_H = 30^\\circ\\text{C}$, as shown in Figure Q4. Refrigerant-134a enters the evaporator at $P_1 = 140\\text{ kPa}$ with a vapor quality $x_1 = 0.25$ and leaves the evaporator at $P_2 = 140\\text{ kPa}$ and $T_2 = -10.0^\\circ\\text{C}$. The refrigerator operates with an actual coefficient of performance $\\text{COP}_R = 2.40$, and its compressor draws $\\dot{W}_{\\text{in}} = 1.50\\text{ kW}$ of electrical power. Use the R-134a tables in **Useful Information**.",
        diagramSvg: `<svg viewBox="0 0 460 190" width="100%" style="max-width:460px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Figure Q4 R-134a refrigeration cycle schematic">
          <defs>
            <marker id="arr-m2310-q4p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
            <marker id="arr-m2310-q4p-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <!-- Warm Ambient -->
          <rect x="130" y="12" width="190" height="26" rx="4" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
          <text x="225" y="29" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Ambient Air T_H = 30°C</text>
          <line x1="225" y1="62" x2="225" y2="40" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-q4p-r)"/>
          <text x="242" y="54" font-size="10" font-weight="700" fill="#dc2626">Q̇_H</text>
          <!-- Condenser -->
          <rect x="170" y="62" width="110" height="24" rx="4" fill="#ffedd5" stroke="#c2410c" stroke-width="1.8"/>
          <text x="225" y="78" text-anchor="middle" font-size="10" font-weight="700" fill="#7c2d12">Condenser</text>
          <!-- Loop lines -->
          <polyline points="170,74 96,74 96,126 170,126" fill="none" stroke="#2563eb" stroke-width="2" marker-end="url(#arr-m2310-q4p)"/>
          <polyline points="280,126 346,126 346,74 282,74" fill="none" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-m2310-q4p-r)"/>
          <!-- Expansion Valve -->
          <polygon points="86,92 106,92 96,101" fill="#0f172a"/>
          <polygon points="86,110 106,110 96,101" fill="#0f172a"/>
          <text x="48" y="105" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">Exp. Valve</text>
          <!-- Compressor -->
          <circle cx="346" cy="100" r="16" fill="#dcfce7" stroke="#15803d" stroke-width="1.8"/>
          <text x="346" y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="#14532d">Comp</text>
          <line x1="418" y1="100" x2="365" y2="100" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2310-q4p)"/>
          <text x="415" y="92" text-anchor="end" font-size="9.5" font-weight="700" fill="#1d4ed8">Ẇ_in=1.5 kW</text>
          <!-- Evaporator -->
          <rect x="170" y="114" width="110" height="24" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.8"/>
          <text x="225" y="130" text-anchor="middle" font-size="10" font-weight="700" fill="#1e3a8a">Evaporator</text>
          <text x="122" y="142" font-size="9" font-weight="700" fill="#1d4ed8">1: 140 kPa, x=0.25</text>
          <text x="330" y="142" font-size="9" font-weight="700" fill="#dc2626">2: 140 kPa, −10°C</text>
          <!-- Cold Space -->
          <line x1="225" y1="160" x2="225" y2="140" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2310-q4p)"/>
          <text x="242" y="155" font-size="10" font-weight="700" fill="#1d4ed8">Q̇_L</text>
          <rect x="130" y="160" width="190" height="26" rx="4" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
          <text x="225" y="177" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e3a8a">Cold Room T_L = −15°C</text>
        </svg>`,
        diagramCaption: "Figure Q4: R-134a vapor-compression refrigeration system operating between −15°C and 30°C.",
        parts: [
          { label: "(a)", marks: 6, text: "Using the R-134a tables in **Useful Information**, determine the evaporator inlet and exit enthalpies $h_1$ and $h_2$ (in $\\text{kJ/kg}$), the cooling capacity $\\dot{Q}_L$ (in $\\text{kW}$), and the refrigerant mass flow rate $\\dot{m}$ (in $\\text{kg/s}$)." },
          { label: "(b)", marks: 7, text: "Calculate the rate of heat rejected to the ambient air $\\dot{Q}_H$ (in $\\text{kW}$) and the daily electricity cost if the unit operates $16.0\\text{ h/day}$ at an electricity tariff of \\$0.12/kWh." },
          { label: "(c)", marks: 7, text: "Calculate the maximum possible (Carnot) coefficient of performance $\\text{COP}_{R,\\max}$ between $-15^\\circ\\text{C}$ and $30^\\circ\\text{C}$, verify whether the actual $\\text{COP}_R = 2.40$ is thermodynamically possible, and explain two physical reasons why real refrigerators cannot reach $\\text{COP}_{R,\\max}$." }
        ],
        solution: {
          steps: [
            "**(a) R-134a Enthalpies, Cooling Load & Mass Flow [+6 marks]:** At $P_1 = 140\\text{ kPa}, x_1 = 0.25$ (Table A-12): $h_1 = h_f + x_1 h_{fg} = 27.06 + 0.25(212.13) = 80.09\\text{ kJ/kg}$. [+2]",
            "At $P_2 = 140\\text{ kPa}, T_2 = -10.0^\\circ\\text{C}$ ($> T_{\\text{sat}} = -18.77^\\circ\\text{C}$, superheated vapor, Table A-13): $h_2 = 246.37\\text{ kJ/kg}$. [+1.5]",
            "Cooling capacity: $\\dot{Q}_L = \\text{COP}_R \\cdot \\dot{W}_{\\text{in}} = 2.40 \\times 1.50 = 3.60\\text{ kW}$. [+1]",
            "Evaporator energy balance ($\\dot{Q}_L = \\dot{m}(h_2 - h_1)$): $\\dot{m} = \\frac{3.60}{246.37 - 80.09} = \\frac{3.60}{166.28} = 0.02165\\text{ kg/s}$. [+1.5]",
            "**(b) Heat Rejection & Operating Cost [+7 marks]:** First Law on cycle: $\\dot{Q}_H = \\dot{Q}_L + \\dot{W}_{\\text{in}} = 3.60 + 1.50 = 5.10\\text{ kW}$. [+3]",
            "Daily electrical energy: $E_{\\text{day}} = \\dot{W}_{\\text{in}} \\times t = 1.50\\text{ kW} \\times 16.0\\text{ h} = 24.0\\text{ kWh/day}$. [+2]",
            "Daily electricity cost: $\\text{Cost} = 24.0\\text{ kWh} \\times$ \\$0.12/kWh $=$ \\$2.88/day. [+2]",
            "**(c) Carnot Limit & Second Law Assessment [+7 marks]:** Convert reservoir temperatures to Kelvin: $T_L = -15 + 273.15 = 258.15\\text{ K}$, $T_H = 30 + 273.15 = 303.15\\text{ K}$. [+2]",
            "$\\text{COP}_{R,\\max} = \\frac{T_L}{T_H - T_L} = \\frac{258.15}{303.15 - 258.15} = \\frac{258.15}{45.0} = 5.74$. [+2]",
            "Since $\\text{COP}_R = 2.40 < \\text{COP}_{R,\\max} = 5.74$, the refrigerator is **thermodynamically possible (irreversible)**. [+1]",
            "Physical reasons for $\\text{COP}_R < \\text{COP}_{R,\\max}$: (1) finite temperature differences ($\\Delta T$) are needed across the evaporator and condenser coils to drive heat transfer; (2) irreversible throttling across the expansion valve, mechanical/fluid friction, and non-isentropic compression generate entropy. [+2]"
          ],
          finalAnswer: "(a) $h_1 = 80.09\\text{ kJ/kg}$, $h_2 = 246.37\\text{ kJ/kg}$, $\\dot{Q}_L = 3.60\\text{ kW}$, $\\dot{m} = 0.0217\\text{ kg/s}$; (b) $\\dot{Q}_H = 5.10\\text{ kW}$, cost $=$ \\$2.88/day; (c) $\\text{COP}_{R,\\max} = 5.74 > 2.40$ (possible, irreversible)."
        }
      },

      // ======================================================================
      // Q5 (25 marks) — HW7 (Graph / T-s Sketch + Isentropic Eff + S_gen)
      // ======================================================================
      {
        id: "m2310-p-q5",
        number: 5,
        title: "Turbocharger Turbine–Compressor — Isentropic Efficiency, $T\\text{–}s$ Sketch & Entropy Generation",
        marks: 25,
        topic: "Ch 7: Entropy, T–s Diagrams, Isentropic Efficiency & Entropy Balance",
        type: "graph",
        stem: "In the automotive turbocharger shown in Figure Q5, hot exhaust gases (modeled as air with constant specific heats $c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.400$) enter the adiabatic turbine at $P_1 = 150\\text{ kPa}$ and $T_1 = 450^\\circ\\text{C}$ with mass flow rate $\\dot{m}_t = 0.025\\text{ kg/s}$, and exit at $P_2 = 105\\text{ kPa}$ and $T_{2a} = 395^\\circ\\text{C}$.\n\nThe turbine drives the adiabatic air compressor through a shaft with mechanical transmission efficiency $\\eta_{\\text{mech}} = 95\\%$ ($5\\%$ of the turbine shaft power is lost in transmission). Fresh air enters the compressor at $P_3 = 95\\text{ kPa}$ and $T_3 = 70^\\circ\\text{C}$ with mass flow rate $\\dot{m}_c = 0.020\\text{ kg/s}$, and is compressed to $P_4 = 160\\text{ kPa}$.",
        diagramSvg: `<svg viewBox="0 0 500 185" width="100%" style="max-width:500px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Figure Q5 turbocharger turbine driving air compressor">
          <defs>
            <marker id="arr-m2310-q5p" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
            </marker>
            <marker id="arr-m2310-q5p-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
            </marker>
          </defs>
          <!-- Turbine -->
          <polygon points="85,68 185,50 185,134 85,116" fill="#ffedd5" stroke="#c2410c" stroke-width="2"/>
          <text x="135" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#7c2d12">Turbine</text>
          <line x1="110" y1="24" x2="110" y2="60" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-q5p-r)"/>
          <text x="110" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">1: 450°C, 150 kPa (0.025 kg/s)</text>
          <line x1="162" y1="126" x2="162" y2="160" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-m2310-q5p-r)"/>
          <text x="162" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#dc2626">2a: 395°C, 105 kPa</text>
          <!-- Shaft -->
          <rect x="185" y="88" width="130" height="8" fill="#64748b"/>
          <text x="250" y="80" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">η_mech = 95%</text>
          <!-- Compressor -->
          <polygon points="315,50 415,68 415,116 315,134" fill="#dcfce7" stroke="#15803d" stroke-width="2"/>
          <text x="365" y="96" text-anchor="middle" font-size="11.5" font-weight="700" fill="#14532d">Compressor</text>
          <line x1="392" y1="160" x2="392" y2="124" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2310-q5p)"/>
          <text x="392" y="176" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">3: 70°C, 95 kPa (0.020 kg/s)</text>
          <line x1="340" y1="54" x2="340" y2="24" stroke="#2563eb" stroke-width="2.2" marker-end="url(#arr-m2310-q5p)"/>
          <text x="340" y="16" text-anchor="middle" font-size="9.5" font-weight="700" fill="#1d4ed8">4a: 160 kPa</text>
        </svg>`,
        diagramCaption: "Figure Q5: Automotive turbocharger with coupled adiabatic exhaust turbine and air compressor.",
        sketchPrompt: "Sketch BOTH the turbine expansion (1 → 2s ideal isentropic and 1 → 2a actual) AND the compressor compression (3 → 4s ideal isentropic and 3 → 4a actual) on labeled T–s diagrams showing constant-pressure isobars and arrows.",
        parts: [
          { label: "(a)", marks: 6, text: "Sketch both the turbine expansion ($1 \\to 2s$ and $1 \\to 2a$) and the compressor compression ($3 \\to 4s$ and $3 \\to 4a$) on labeled $T\\text{–}s$ diagrams showing the constant-pressure isobars, state labels, and process arrows." },
          { label: "(b)", marks: 7, text: "Determine the actual turbine shaft power $\\dot{W}_t$ (in $\\text{kW}$), the power delivered to the compressor $\\dot{W}_c$ (in $\\text{kW}$), and the actual air temperature at the compressor outlet $T_{4a}$ (in $\\text{K}$ and $^\\circ\\text{C}$)." },
          { label: "(c)", marks: 6, text: "Determine the isentropic efficiency of the turbine $\\eta_T$ and the isentropic efficiency of the compressor $\\eta_C$ (in $\\%$)." },
          { label: "(d)", marks: 6, text: "Calculate the rate of entropy generation inside the adiabatic turbine $\\dot{S}_{\\text{gen,turb}}$ and inside the adiabatic compressor $\\dot{S}_{\\text{gen,comp}}$ (in $\\text{W/K}$), and verify consistency with the Second Law." }
        ],
        solution: {
          steps: [
            "**(a) $T\\text{–}s$ Diagrams [+6 marks]:** Draw two $T\\text{–}s$ plots (or clearly separated isobar sets): Turbine ($1 \\to 2s$ vertical drop from $P_1=150\\text{ kPa}$ to $P_2=105\\text{ kPa}$, and $1 \\to 2a$ sloping down-right with $s_{2a} > s_1, T_{2a} > T_{2s}$); Compressor ($3 \\to 4s$ vertical rise from $P_3=95\\text{ kPa}$ to $P_4=160\\text{ kPa}$, and $3 \\to 4a$ sloping up-right with $s_{4a} > s_3, T_{4a} > T_{4s}$). [+6]",
            "**(b) Power & Compressor Outlet Temperature [+7 marks]:** $T_1 = 450 + 273.15 = 723.15\\text{ K}$, $T_{2a} = 395 + 273.15 = 668.15\\text{ K}$, $T_3 = 70 + 273.15 = 343.15\\text{ K}$. [+1]",
            "Turbine power: $\\dot{W}_t = \\dot{m}_t c_p (T_1 - T_{2a}) = 0.025(1.005)(723.15 - 668.15) = 1.3819\\text{ kW}$. [+2]",
            "Compressor power: $\\dot{W}_c = \\eta_{\\text{mech}} \\dot{W}_t = 0.95(1.3819) = 1.3128\\text{ kW}$. [+2]",
            "Compressor exit temperature: $T_{4a} = T_3 + \\frac{\\dot{W}_c}{\\dot{m}_c c_p} = 343.15 + \\frac{1.3128}{0.020(1.005)} = 343.15 + 65.31 = 408.46\\text{ K} = 135.31^\\circ\\text{C}$. [+2]",
            "**(c) Isentropic Efficiencies [+6 marks]:** Isentropic turbine exit: $T_{2s} = T_1(P_2/P_1)^{(k-1)/k} = 723.15(105/150)^{0.4/1.4} = 723.15(0.90311) = 653.09\\text{ K}$. Turbine efficiency: $\\eta_T = \\frac{T_1 - T_{2a}}{T_1 - T_{2s}} = \\frac{723.15 - 668.15}{723.15 - 653.09} = \\frac{55.00}{70.06} = 78.50\\%$. [+3]",
            "Isentropic compressor exit: $T_{4s} = T_3(P_4/P_3)^{(k-1)/k} = 343.15(160/95)^{0.4/1.4} = 343.15(1.16061) = 398.26\\text{ K}$. Compressor efficiency: $\\eta_C = \\frac{T_{4s} - T_3}{T_{4a} - T_3} = \\frac{398.26 - 343.15}{408.46 - 343.15} = \\frac{55.11}{65.31} = 84.38\\%$. [+3]",
            "**(d) Entropy Generation Rates [+6 marks]:** Both devices are adiabatic ($\\dot{Q} = 0$), so $\\dot{S}_{\\text{gen}} = \\dot{m}\\left[c_p\\ln\\frac{T_{\\text{out}}}{T_{\\text{in}}} - R\\ln\\frac{P_{\\text{out}}}{P_{\\text{in}}}\\right]$.",
            "Turbine: $\\dot{S}_{\\text{gen,turb}} = 0.025\\left[1.005\\ln\\left(\\frac{668.15}{723.15}\\right) - 0.287\\ln\\left(\\frac{105}{150}\\right)\\right] = 0.025(-0.07950 + 0.10237) = +0.000572\\text{ kW/K} = +0.572\\text{ W/K}$. [+2.5]",
            "Compressor: $\\dot{S}_{\\text{gen,comp}} = 0.020\\left[1.005\\ln\\left(\\frac{408.46}{343.15}\\right) - 0.287\\ln\\left(\\frac{160}{95}\\right)\\right] = 0.020(0.17510 - 0.14961) = +0.000510\\text{ kW/K} = +0.510\\text{ W/K}$. [+2.5]",
            "Both $\\dot{S}_{\\text{gen}} > 0$, confirming irreversible, thermodynamically possible processes in accordance with the Increase of Entropy Principle. [+1]"
          ],
          diagramSvg: `<svg viewBox="0 0 540 200" width="100%" style="max-width:540px;height:auto;display:block;margin:0 auto;color:#0f172a" role="img" aria-label="Solution Q5 T-s diagrams for turbocharger turbine and compressor">
            <defs>
              <marker id="arr-m2310-q5s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488"/>
              </marker>
              <marker id="arr-m2310-q5s-r" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
              </marker>
            </defs>
            <!-- Left: Turbine -->
            <text x="135" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Turbine T–s (η_T = 78.5%)</text>
            <line x1="42" y1="168" x2="240" y2="168" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="42" y1="168" x2="42" y2="28" stroke="#0f172a" stroke-width="1.8"/>
            <text x="235" y="182" font-size="10.5" font-weight="700" fill="#0f172a">s</text>
            <text x="26" y="34" font-size="10.5" font-weight="700" fill="#0f172a">T</text>
            <path d="M 65 74 Q 130 56 205 38" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <path d="M 65 138 Q 130 120 205 100" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <text x="208" y="42" font-size="9" font-weight="700" fill="#475569">150 kPa</text>
            <text x="208" y="104" font-size="9" font-weight="700" fill="#475569">105 kPa</text>
            <line x1="115" y1="60" x2="115" y2="122" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arr-m2310-q5s)"/>
            <line x1="115" y1="60" x2="162" y2="110" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#arr-m2310-q5s-r)"/>
            <circle cx="115" cy="60" r="3.5" fill="#0f172a"/><text x="103" y="54" font-size="9.5" font-weight="700" fill="#0f172a">1 (723.15 K)</text>
            <circle cx="115" cy="125" r="3.5" fill="#0d9488"/><text x="102" y="148" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0d9488">2s (653.09 K)</text>
            <circle cx="162" cy="112" r="3.5" fill="#dc2626"/><text x="168" y="128" font-size="9.5" font-weight="700" fill="#dc2626">2a (668.15 K)</text>

            <line x1="270" y1="16" x2="270" y2="188" stroke="#cbd5e1" stroke-width="1.4" stroke-dasharray="4,4"/>

            <!-- Right: Compressor -->
            <text x="405" y="16" text-anchor="middle" font-size="11.5" font-weight="700" fill="#0f172a">Compressor T–s (η_C = 84.4%)</text>
            <line x1="308" y1="168" x2="506" y2="168" stroke="#0f172a" stroke-width="1.8"/>
            <line x1="308" y1="168" x2="308" y2="28" stroke="#0f172a" stroke-width="1.8"/>
            <text x="500" y="182" font-size="10.5" font-weight="700" fill="#0f172a">s</text>
            <text x="292" y="34" font-size="10.5" font-weight="700" fill="#0f172a">T</text>
            <path d="M 332 74 Q 397 56 472 38" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <path d="M 332 138 Q 397 120 472 100" fill="none" stroke="#64748b" stroke-width="1.4" stroke-dasharray="4,3"/>
            <text x="475" y="42" font-size="9" font-weight="700" fill="#475569">160 kPa</text>
            <text x="475" y="104" font-size="9" font-weight="700" fill="#475569">95 kPa</text>
            <line x1="382" y1="125" x2="382" y2="63" stroke="#0d9488" stroke-width="2.4" marker-end="url(#arr-m2310-q5s)"/>
            <line x1="382" y1="125" x2="430" y2="49" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="5,3" marker-end="url(#arr-m2310-q5s-r)"/>
            <circle cx="382" cy="125" r="3.5" fill="#0f172a"/><text x="382" y="146" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0f172a">3 (343.15 K)</text>
            <circle cx="382" cy="60" r="3.5" fill="#0d9488"/><text x="368" y="52" text-anchor="middle" font-size="9.5" font-weight="700" fill="#0d9488">4s (398.26 K)</text>
            <circle cx="430" cy="48" r="3.5" fill="#dc2626"/><text x="435" y="64" font-size="9.5" font-weight="700" fill="#dc2626">4a (408.46 K)</text>
          </svg>`,
          diagramCaption: "Solution Q5: T–s diagrams of the adiabatic turbine (left) and adiabatic compressor (right), showing ideal vertical isentropic lines (green) and irreversible right-shifted actual paths (red).",
          finalAnswer: "(b) $\\dot{W}_t = 1.382\\text{ kW}$, $\\dot{W}_c = 1.313\\text{ kW}$, $T_{4a} = 408.46\\text{ K}$ ($135.31^\\circ\\text{C}$); (c) $\\eta_T = 78.50\\%$, $\\eta_C = 84.38\\%$; (d) $\\dot{S}_{\\text{gen,turb}} = +0.572\\text{ W/K}$, $\\dot{S}_{\\text{gen,comp}} = +0.510\\text{ W/K}$ (both $> 0$, irreversible)."
        }
      }
    ]
  }
};
