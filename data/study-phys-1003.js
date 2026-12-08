window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["phys-1003"] = {
  detailedNotes: [
    {
      id: "p1003-ch1",
      title: {
        en: "Chapter 1: Energy Fundamentals, Units, Scales & Fossil Fuels (L01–L02)",
        zh: "第一章：能量基礎、單位尺度與化石燃料 (L01–L02)"
      },
      subtitle: {
        en: "Power vs. energy, conversion hierarchies, combustion stoichiometry, carbon intensity, and Hubbert depletion curves",
        zh: "功率與能量的區別、單位換算層級、燃燒化學計量、碳強度與哈伯特資源耗竭曲線"
      },
      concepts: [
        {
          en: "**Energy vs. Power & Unit Hierarchy:** Energy ($E$) is the capacity to do work ($\\text{J} = \\text{N}\\cdot\\text{m}$), whereas power ($P = dE/dt$) is the rate of energy transfer ($1\\text{ W} = 1\\text{ J/s}$), so $E = P\\cdot t$. Course benchmark conversions: $1\\text{ kWh} = 3.6\\times 10^6\\text{ J} = 3.6\\text{ MJ}$; $1\\text{ toe (tonne of oil equivalent)} = 42\\times 10^9\\text{ J} = 42\\text{ GJ}$; $1\\text{ bbl} = 42\\text{ US gal} = 159\\text{ L}$ ($\\approx 1700\\text{ kWh}_\\text{th}$ or $\\sim 680\\text{ kWh}_\\text{e}$ at $40\\%$ efficiency); $1\\text{ BTU} = 1055\\text{ J}$; $1\\text{ Cal (kcal)} = 4190\\text{ J}$; $1\\text{ hp} = 746\\text{ W}$.",
          zh: "**能量與功率及單位換算層級：** 能量（$E$）為作功的能力（$1\\text{ J} = 1\\text{ N}\\cdot\\text{m}$），而功率（$P = dE/dt$）為能量轉換的速率（$1\\text{ W} = 1\\text{ J/s}$），故 $E = P\\cdot t$。本課程核心換算基準：$1\\text{ kWh} = 3.6\\times 10^6\\text{ J} = 3.6\\text{ MJ}$；$1\\text{ toe（噸油當量）} = 42\\times 10^9\\text{ J} = 42\\text{ GJ}$；$1\\text{ bbl（桶原油）} = 42\\text{ 美制加侖} = 159\\text{ L}$（約含 $1700\\text{ kWh}$ 熱能，按 $40\\%$ 發電效率約產出 $680\\text{ kWh}$ 電能）；$1\\text{ BTU} = 1055\\text{ J}$；$1\\text{ Cal（大卡）} = 4190\\text{ J}$；$1\\text{ hp（馬力）} = 746\\text{ W}$。"
        },
        {
          en: "**Mechanical Energy Conservation & Conversion Losses:** Kinetic energy $K = \\tfrac{1}{2}mv^2$ and gravitational potential energy $U_g = mgh$ obey $\\Delta K + \\Delta U_g = -W_\\text{diss}$ when friction or air resistance is present. In energy chains, overall system efficiency is the product of sequential stage efficiencies: $\\eta_\\text{total} = \\eta_1\\eta_2\\cdots\\eta_n$, meaning thermal power plants ($\\eta\\approx 35\\%\\text{--}55\\%$) discard roughly half to two-thirds of fuel heat as low-grade waste heat.",
          zh: "**力學能守恆與轉換損耗：** 動能 $K = \\tfrac{1}{2}mv^2$ 與重力位能 $U_g = mgh$ 在存在摩擦或空氣阻力時滿足 $\\Delta K + \\Delta U_g = -W_\\text{diss}$。在多級能量轉換鏈中，系統總效率等於各級效率的乘積 $\\eta_\\text{total} = \\eta_1\\eta_2\\cdots\\eta_n$；因此火力發電廠（$\\eta\\approx 35\\%\\text{--}55\\%$）會將約一半至三分之二的燃料熱能以低品位廢熱排走。"
        },
        {
          en: "**Fossil Fuel Stoichiometry & Carbon Intensity:** Fossil fuels (coal, crude oil, natural gas) store solar energy chemically over geological timescales. Comparing complete combustion: coal ($\\text{C} + \\text{O}_2 \\to \\text{CO}_2$) emits $\\sim 90\\text{--}95\\text{ g CO}_2/\\text{MJ}_\\text{th}$, oil $\\sim 73\\text{ g CO}_2/\\text{MJ}_\\text{th}$, and natural gas ($\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$) only $\\sim 56\\text{ g CO}_2/\\text{MJ}_\\text{th}$ because hydrogen oxidation ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$) releases energy without forming $\\text{CO}_2$.",
          zh: "**化石燃料化學計量與碳強度：** 煤、石油與天然氣是地質時期儲存的古太陽能化學能。完全燃燒時，煤炭（$\\text{C} + \\text{O}_2 \\to \\text{CO}_2$）每兆焦熱能排放約 $90\\text{--}95\\text{ g CO}_2/\\text{MJ}_\\text{th}$，石油約 $73\\text{ g CO}_2/\\text{MJ}_\\text{th}$，而天然氣（$\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$）僅約 $56\\text{ g CO}_2/\\text{MJ}_\\text{th}$，原因是氫元素氧化生成水（$\\text{H}_2\\text{O}$）能釋放大量熱量而不產生二氧化碳。"
        },
        {
          en: "**Reserves-to-Production ($R/P$) Ratio & Exponential Growth:** Static lifetime $T_\\text{static} = R/P$ assumes constant consumption. Under steady percentage growth $r$ per year, consumption doubles every $t_d \\approx \\frac{\\ln 2}{r} \\approx \\frac{70}{r\\%}\\text{ years}$, and cumulative extraction reaches proved reserves $R$ much faster: $T_\\text{exp} = \\frac{1}{r}\\ln\\!\\left(1 + \\frac{rR}{P_0}\\right)$. Hubbert's model predicts bell-shaped extraction peaking near $50\\%$ total resource depletion.",
          zh: "**儲採比（$R/P$）與指數增長耗竭：** 靜態儲採比 $T_\\text{static} = R/P$ 假設消耗速率不變。若年均消費增長率為 $r$，需求約每 $t_d \\approx \\frac{\\ln 2}{r} \\approx \\frac{70}{r\\%}$ 年翻倍，累積耗盡的時間大幅縮短為 $T_\\text{exp} = \\frac{1}{r}\\ln\\!\\left(1 + \\frac{rR}{P_0}\\right)$。哈伯特曲線（Hubbert curve）指出不可再生資源開採量呈鐘形分佈，通常在累計開採約 $50\\%$ 時到達產量峰值。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 230" width="640" height="230" role="img" aria-label="Energy conversion chain and carbon intensity comparison" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1e293b"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="230" rx="10" fill="#f8fafc"/>
  <text x="20" y="26" font-size="13" font-weight="700" fill="#0f172a">Primary Energy Scale &amp; Power Plant Conversion Chain</text>
  <rect x="20" y="45" width="145" height="64" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="92" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#92400e">Fuel Input Q_in</text>
  <text x="92" y="87" text-anchor="middle" font-size="11" fill="#78350f">1 toe = 42 GJ</text>
  <text x="92" y="102" text-anchor="middle" font-size="10.5" fill="#78350f">1 bbl = 159 L (~6.1 GJ)</text>
  <line x1="165" y1="77" x2="215" y2="77" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-p1003-ch1)"/>
  <rect x="220" y="45" width="165" height="64" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="302" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">Thermal Conversion</text>
  <text x="302" y="87" text-anchor="middle" font-size="11" fill="#0369a1">Efficiency eta = E_e / Q_in</text>
  <text x="302" y="102" text-anchor="middle" font-size="10.5" fill="#0369a1">Coal ~38% | CCGT ~55%</text>
  <line x1="385" y1="77" x2="435" y2="77" stroke="#1e293b" stroke-width="2" marker-end="url(#arr-p1003-ch1)"/>
  <rect x="440" y="45" width="180" height="64" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="530" y="69" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Electricity E_e = P*t</text>
  <text x="530" y="87" text-anchor="middle" font-size="11" fill="#15803d">1 kWh = 3.6 MJ</text>
  <text x="530" y="102" text-anchor="middle" font-size="10.5" fill="#15803d">1 MWh = 3.6 GJ</text>
  <line x1="302" y1="109" x2="302" y2="144" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-p1003-ch1)"/>
  <rect x="200" y="148" width="205" height="64" rx="8" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="302" y="170" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Waste Heat Q_out = (1-eta) Q_in</text>
  <text x="302" y="187" text-anchor="middle" font-size="10.5" fill="#7f1d1d">CO2/MJ_th: Coal ~92g &gt; Oil ~73g &gt; Gas ~56g</text>
  <text x="302" y="203" text-anchor="middle" font-size="10.5" fill="#7f1d1d">Doubling time t_d ~ 70 / r(%)</text>
</svg>`,
      diagramCaption: {
        en: "Figure 1.1: Benchmark primary-to-electrical energy conversion chain, waste heat rejection, and relative carbon intensity of coal, oil, and natural gas.",
        zh: "圖 1.1：一次能源轉電能之基準換算鏈、廢熱排放與煤、油、天然氣相對碳強度比較。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Separate Power ($P$) from Energy ($E$):** Convert every power rating ($\\text{kW}, \\text{MW}, \\text{hp}$) into Watts ($1\\text{ hp} = 746\\text{ W}$) and time into seconds or hours so $E = P\\cdot t$ has consistent units.",
          zh: "**步驟一 — 區分功率（$P$）與能量（$E$）：** 將所有功率單位（$\\text{kW}, \\text{MW}, \\text{hp}$）換算為瓦特（$1\\text{ hp} = 746\\text{ W}$），時間換算為秒或小時，確保 $E = P\\cdot t$ 單位一致。"
        },
        {
          en: "**Step 2 — Convert Across Energy Scales:** Anchor all large-scale fuel problems to Joules via $1\\text{ kWh} = 3.6\\text{ MJ}$, $1\\text{ toe} = 42\\text{ GJ}$, and $1\\text{ BTU} = 1055\\text{ J}$.",
          zh: "**步驟二 — 執行能量單位換算：** 透過 $1\\text{ kWh} = 3.6\\text{ MJ}$、$1\\text{ toe} = 42\\text{ GJ}$ 與 $1\\text{ BTU} = 1055\\text{ J}$ 將各類燃料能量統一至焦耳。"
        },
        {
          en: "**Step 3 — Distinguish Thermal Input vs. Electrical Output:** Always divide useful electrical energy by thermal efficiency ($Q_\\text{in} = E_\\text{e}/\\eta$) before computing fuel mass or $\\text{CO}_2$ emissions.",
          zh: "**步驟三 — 區分熱輸入與電輸出：** 計算燃料質量或 $\\text{CO}_2$ 排放前，必須先將電能除以熱效率求得一次燃料熱輸入（$Q_\\text{in} = E_\\text{e}/\\eta$）。"
        },
        {
          en: "**Step 4 — Stoichiometric Mass Scaling:** Use molar mass ratios (e.g., $\\frac{44}{12} = 3.67\\text{ kg CO}_2/\\text{kg C}$ for pure carbon, or $\\frac{44}{16} = 2.75\\text{ kg CO}_2/\\text{kg CH}_4$) to convert fuel mass directly into $\\text{CO}_2$ tonnage.",
          zh: "**步驟四 — 化學計量質量換算：** 利用莫耳質量比（純碳 $\\frac{44}{12} = 3.67\\text{ kg CO}_2/\\text{kg C}$；甲烷 $\\frac{44}{16} = 2.75\\text{ kg CO}_2/\\text{kg CH}_4$）由燃料質量直算碳排放。"
        }
      ],
      workedExample: {
        problem: {
          en: "A natural-gas combined-cycle (CCGT) power plant delivers $P_\\text{e} = 500\\text{ MW}$ of electricity continuously for $24\\text{ h}$ at thermal efficiency $\\eta = 55\\%$. Natural gas has specific energy $48\\text{ MJ/kg}$ and emits $2.75\\text{ kg CO}_2$ per $\\text{kg}$ of fuel burned. Calculate: (a) daily electrical output in $\\text{kWh}$ and $\\text{TJ}$; (b) daily thermal energy input in $\\text{TJ}$ and $\\text{toe}$; (c) mass of fuel burned and $\\text{CO}_2$ emitted (in tonnes).",
          zh: "一座天然氣複循環（CCGT）發電廠以熱效率 $\\eta = 55\\%$ 連續 $24\\text{ 小時}$ 輸出 $P_\\text{e} = 500\\text{ MW}$ 電功率。已知天然氣比能為 $48\\text{ MJ/kg}$，每燃燒 $1\\text{ kg}$ 天然氣排放 $2.75\\text{ kg CO}_2$。求：(a) 每日發電量（以 $\\text{kWh}$ 與 $\\text{TJ}$ 表示）；(b) 每日燃料熱輸入（以 $\\text{TJ}$ 與 $\\text{toe}$ 表示）；(c) 消耗天然氣質量及 $\\text{CO}_2$ 排放量（公噸）。"
        },
        steps: [
          {
            en: "(a) Daily electricity: $E_\\text{e} = 500\\times 10^3\\text{ kW} \\times 24\\text{ h} = 1.20\\times 10^7\\text{ kWh}$. Converting to Joules: $E_\\text{e} = 1.20\\times 10^7 \\times 3.6\\times 10^6\\text{ J} = 4.32\\times 10^{13}\\text{ J} = 43.2\\text{ TJ}$.",
            zh: "(a) 每日發電量：$E_\\text{e} = 500\\times 10^3\\text{ kW} \\times 24\\text{ h} = 1.20\\times 10^7\\text{ kWh}$。換算為焦耳：$E_\\text{e} = 1.20\\times 10^7 \\times 3.6\\times 10^6\\text{ J} = 4.32\\times 10^{13}\\text{ J} = 43.2\\text{ TJ}$。"
          },
          {
            en: "(b) Thermal energy input: $Q_\\text{in} = \\frac{E_\\text{e}}{\\eta} = \\frac{43.2\\text{ TJ}}{0.55} = 78.55\\text{ TJ}$. Since $1\\text{ toe} = 42\\text{ GJ} = 0.042\\text{ TJ}$, $Q_\\text{in} = \\frac{78.545}{0.042} = 1870\\text{ toe}$.",
            zh: "(b) 每日燃料熱輸入：$Q_\\text{in} = \\frac{E_\\text{e}}{\\eta} = \\frac{43.2\\text{ TJ}}{0.55} = 78.55\\text{ TJ}$。因 $1\\text{ toe} = 42\\text{ GJ} = 0.042\\text{ TJ}$，故 $Q_\\text{in} = \\frac{78.545}{0.042} = 1870\\text{ toe}$。"
          },
          {
            en: "(c) Fuel mass: $m_\\text{fuel} = \\frac{78.545\\times 10^6\\text{ MJ}}{48\\text{ MJ/kg}} = 1.636\\times 10^6\\text{ kg} = 1636.4\\text{ tonnes}$. Carbon dioxide emitted: $m_{\\text{CO}_2} = 1636.4\\text{ tonnes} \\times 2.75 = 4500\\text{ tonnes}$.",
            zh: "(c) 天然氣消耗質量：$m_\\text{fuel} = \\frac{78.545\\times 10^6\\text{ MJ}}{48\\text{ MJ/kg}} = 1.636\\times 10^6\\text{ kg} = 1636.4\\text{ 公噸}$。二氧化碳排放量：$m_{\\text{CO}_2} = 1636.4 \\times 2.75 = 4500\\text{ 公噸}$。"
          }
        ],
        answer: {
          en: "(a) $1.20\\times 10^7\\text{ kWh}$ ($43.2\\text{ TJ}$); (b) $78.55\\text{ TJ}$ ($1870\\text{ toe}$); (c) $1636\\text{ tonnes}$ gas and $4500\\text{ tonnes CO}_2$.",
          zh: "(a) $1.20\\times 10^7\\text{ kWh}$（$43.2\\text{ TJ}$）；(b) $78.55\\text{ TJ}$（$1870\\text{ toe}$）；(c) 天然氣 $1636\\text{ 公噸}$、$\\text{CO}_2$ 排放 $4500\\text{ 公噸}$。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Confusing $\\text{kW}$ with $\\text{kWh}$:** $\\text{kW}$ measures instantaneous power (rate), while $\\text{kWh}$ measures accumulated energy ($3.6\\text{ MJ}$). Saying a plant generates '$500\\text{ MW}$ per hour' is physically incorrect.",
          zh: "**陷阱一 — 混淆 $\\text{kW}$ 與 $\\text{kWh}$：** $\\text{kW}$ 是瞬時功率（能量流動速率），而 $\\text{kWh}$ 是累積能量（$3.6\\text{ MJ}$），切勿說電廠「每小時發電 $500\\text{ MW}$」。"
        },
        {
          en: "**Trap 2 — Computing Fuel Mass from $E_\\text{e}$ Instead of $Q_\\text{in}$:** Dividing electrical output directly by specific energy forgets thermal losses ($\\eta < 1$) and underestimates fuel consumption and $\\text{CO}_2$ by nearly a factor of $2\\text{--}3$.",
          zh: "**陷阱二 — 直接用電輸出 $E_\\text{e}$ 除燃料熱值：** 忘記除以熱效率 $\\eta$ 會忽略廢熱損耗，導致燃料用量與碳排低估約 $2\\text{--}3$ 倍。"
        },
        {
          en: "**Trap 3 — Barrel Thermal vs. Electrical Confusion:** $1\\text{ bbl}$ crude oil contains $\\sim 1700\\text{ kWh}$ of chemical heat ($\\sim 6.1\\text{ GJ}$), not $1700\\text{ kWh}$ of electricity; at $\\sim 40\\%$ efficiency it yields $\\sim 680\\text{ kWh}_\\text{e}$.",
          zh: "**陷阱三 — 混淆一桶原油的熱能與電能當量：** $1\\text{ bbl}$ 原油蘊含約 $1700\\text{ kWh}$ 的化學熱能（$\\sim 6.1\\text{ GJ}$），經約 $40\\%$ 發電效率轉換後僅約產出 $680\\text{ kWh}$ 電能。"
        }
      ]
    },
    {
      id: "p1003-ch2",
      title: {
        en: "Chapter 2: Heat, Internal Energy & Laws of Thermodynamics (L03–L06)",
        zh: "第二章：熱量、內能與熱力學定律 (L03–L06)"
      },
      subtitle: {
        en: "Sensible/latent heat, heat transfer modes, ideal gas equipartition, First Law sign conventions, and thermodynamic processes",
        zh: "顯熱與潛熱、熱傳遞三模式、理想氣體能量均分、熱力學第一定律符號約定與四大熱力過程"
      },
      concepts: [
        {
          en: "**Temperature, Sensible/Latent Heat & Heat Transfer:** Absolute temperature $T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$. Sensible heating requires $Q = mc\\Delta T$ while phase change at constant temperature requires $Q = mL$. Heat flows spontaneously from hot to cold via conduction ($P = kA\\Delta T/d$), convection ($P \\propto hA\\Delta T$), and thermal radiation ($P = \\epsilon\\sigma A T^4$, with $\\sigma = 5.67\\times 10^{-8}\\text{ W/m}^2\\text{K}^4$).",
          zh: "**溫度、顯熱、潛熱與熱傳遞：** 絕對溫度 $T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$。升溫顯熱為 $Q = mc\\Delta T$，等溫相變潛熱為 $Q = mL$。熱量經三種方式由高溫傳向低溫：熱傳導（$P = kA\\Delta T/d$）、熱對流及熱輻射（$P = \\epsilon\\sigma A T^4$，其中 $\\sigma = 5.67\\times 10^{-8}\\text{ W/m}^2\\text{K}^4$）。"
        },
        {
          en: "**Ideal Gas Law & Equipartition of Internal Energy:** Ideal gases obey $PV = nRT$ ($R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$). By equipartition, $f$ active quadratic degrees of freedom give internal energy $U = \\tfrac{f}{2}nRT = \\tfrac{f}{2}PV$, molar heat capacities $C_V = \\tfrac{f}{2}R$ and $C_P = C_V + R$, and adiabatic index $\\gamma = C_P/C_V$. Monatomic gas: $f=3$ ($C_V = \\tfrac{3}{2}R, \\gamma = \\tfrac{5}{3}$); diatomic gas near $300\\text{ K}$: $f=5$ ($C_V = \\tfrac{5}{2}R, \\gamma = \\tfrac{7}{5}$).",
          zh: "**理想氣體方程式與內能均分定理：** 理想氣體滿足 $PV = nRT$（$R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$）。依能量均分定理，具 $f$ 個活躍自由度的氣體內能為 $U = \\tfrac{f}{2}nRT = \\tfrac{f}{2}PV$，莫耳熱容為 $C_V = \\tfrac{f}{2}R$ 與 $C_P = C_V + R$，絕熱指數 $\\gamma = C_P/C_V$。單原子氣體 $f=3$（$C_V = \\tfrac{3}{2}R, \\gamma = \\tfrac{5}{3}$）；常溫雙原子氣體 $f=5$（$C_V = \\tfrac{5}{2}R, \\gamma = \\tfrac{7}{5}$）。"
        },
        {
          en: "**First Law Sign Convention Reconciliation:** Energy conservation requires $\\Delta U = Q - W_\\text{by}$ when $W_\\text{by} = \\int P\\,dV$ denotes work done **by** the gas (positive during expansion, used in engineering & quick drills). Note that the lecture sheet thermal_processes.pdf defines $W_\\text{on} = -\\int P\\,dV$ (work done **on** the gas), writing $\\Delta U = Q + W_\\text{on}$. Both yield identical physical numbers ($W_\\text{on} = -W_\\text{by}$).",
          zh: "**熱力學第一定律兩種符號約定對照：** 若 $W_\\text{by} = \\int P\\,dV$ 定義為氣體「對外作功」（膨脹為正），則 $\\Delta U = Q - W_\\text{by}$；而課程講義 thermal_processes.pdf 將 $W_\\text{on} = -\\int P\\,dV$ 定義為外界「對氣體作功」（壓縮為正），寫成 $\\Delta U = Q + W_\\text{on}$。兩者數值相反（$W_\\text{on} = -W_\\text{by}$），但熱力學物理結果完全一致。"
        },
        {
          en: "**Four Standard Ideal-Gas Processes:** (1) **Isochoric** ($\\Delta V=0$): $W_\\text{by}=0$, $Q=\\Delta U=nC_V\\Delta T$. (2) **Isobaric** ($\\Delta P=0$): $W_\\text{by}=P\\Delta V$, $Q=nC_P\\Delta T=\\Delta U+P\\Delta V$. (3) **Isothermal** ($\\Delta T=0$): $\\Delta U=0$, $Q=W_\\text{by}=nRT\\ln(V_f/V_i)$. (4) **Adiabatic** ($Q=0$): $PV^\\gamma=\\text{const}$, $TV^{\\gamma-1}=\\text{const}$, and $\\Delta U = -W_\\text{by} = nC_V\\Delta T$.",
          zh: "**四大標準理想氣體過程：** (1) 等容過程（$\\Delta V=0$）：$W_\\text{by}=0$，$Q=\\Delta U=nC_V\\Delta T$；(2) 等壓過程（$\\Delta P=0$）：$W_\\text{by}=P\\Delta V$，$Q=nC_P\\Delta T$；(3) 等溫過程（$\\Delta T=0$）：$\\Delta U=0$，$Q=W_\\text{by}=nRT\\ln(V_f/V_i)$；(4) 絕熱過程（$Q=0$）：$PV^\\gamma=\\text{常數}$、$TV^{\\gamma-1}=\\text{常數}$，$W_\\text{by}=-\\Delta U=-nC_V\\Delta T$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 245" width="640" height="245" role="img" aria-label="Four standard thermodynamic processes on a P-V diagram" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
    <marker id="arr-p1003-ch2b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="245" rx="10" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13" font-weight="700" fill="#0f172a">Four Ideal-Gas Processes Starting from (V0, P0) on P-V Diagram</text>
  <line x1="65" y1="210" x2="325" y2="210" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-ch2)"/>
  <line x1="65" y1="210" x2="65" y2="42" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-ch2)"/>
  <text x="330" y="214" font-size="12" font-weight="700" fill="#0f172a">V</text>
  <text x="58" y="38" font-size="12" font-weight="700" fill="#0f172a">P</text>
  <circle cx="115" cy="95" r="4.5" fill="#0f172a"/>
  <text x="80" y="90" font-size="11" font-weight="700" fill="#0f172a">(V0, P0)</text>
  <line x1="115" y1="95" x2="115" y2="178" stroke="#7c3aed" stroke-width="2.5" marker-end="url(#arr-p1003-ch2)"/>
  <text x="122" y="176" font-size="10.5" font-weight="700" fill="#7c3aed">Isochoric (W=0)</text>
  <line x1="115" y1="95" x2="290" y2="95" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-p1003-ch2)"/>
  <text x="195" y="86" font-size="10.5" font-weight="700" fill="#dc2626">Isobaric (W_by = P dV)</text>
  <path d="M 115 95 Q 190 132 290 148" fill="none" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-p1003-ch2b)"/>
  <text x="205" y="130" font-size="10.5" font-weight="700" fill="#2563eb">Isothermal (PV=const)</text>
  <path d="M 115 95 Q 175 155 268 188" fill="none" stroke="#0d9488" stroke-width="2.5" stroke-dasharray="5,3" marker-end="url(#arr-p1003-ch2)"/>
  <text x="180" y="199" font-size="10.5" font-weight="700" fill="#0d9488">Adiabatic (PV^gamma=const)</text>
  <rect x="355" y="48" width="265" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="370" y="70" font-size="12" font-weight="700" fill="#0f172a">First Law Summary Table</text>
  <text x="370" y="92" font-size="11" fill="#334155">dU = Q - W_by   (W_by = +int P dV)</text>
  <text x="370" y="112" font-size="11" fill="#334155">dU = Q + W_on   (W_on = -int P dV)</text>
  <line x1="370" y1="123" x2="605" y2="123" stroke="#e2e8f0" stroke-width="1"/>
  <text x="370" y="142" font-size="10.5" fill="#dc2626">Isobaric: dU = (f/2)PdV, Q = (f/2+1)PdV</text>
  <text x="370" y="160" font-size="10.5" fill="#7c3aed">Isochoric: W = 0, Q = dU = n C_V dT</text>
  <text x="370" y="178" font-size="10.5" fill="#2563eb">Isothermal: dU = 0, Q = W_by</text>
  <text x="370" y="196" font-size="10.5" fill="#0d9488">Adiabatic: Q = 0, W_by = -dU</text>
</svg>`,
      diagramCaption: {
        en: "Figure 2.1: Comparison of isochoric, isobaric, isothermal ($PV=\\text{const}$), and steeper adiabatic ($PV^\\gamma=\\text{const}$) curves alongside both First Law sign conventions.",
        zh: "圖 2.1：等容、等壓、等溫（$PV=\\text{常數}$）與較陡峭之絕熱曲線（$PV^\\gamma=\\text{常數}$）在 $P$-$V$ 圖上的比較及第一定律雙符號對照。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Convert State Variables to SI & Kelvin:** Always use $P$ in Pascals ($1\\text{ atm} = 1.013\\times 10^5\\text{ Pa}$), $V$ in $\\text{m}^3$, and $T$ in Kelvin ($\\text{K} = ^\\circ\\text{C} + 273.15$).",
          zh: "**步驟一 — 狀態量統一為 SI 與開爾文：** 壓強必須用帕斯卡（$\\text{Pa}$），體積用 $\\text{m}^3$，溫度必須轉成絕對溫度 $\\text{K}$（$^\\circ\\text{C} + 273.15$）。"
        },
        {
          en: "**Step 2 — Identify Atomicity ($f$) & Process Type:** Read carefully whether the gas is monatomic ($C_V = \\tfrac{3}{2}R, \\gamma = \\tfrac{5}{3}$) or diatomic ($C_V = \\tfrac{5}{2}R, \\gamma = \\tfrac{7}{5}$), and determine which variable ($P, V, T,$ or $Q$) stays fixed/zero.",
          zh: "**步驟二 — 確認氣體原子數與過程類型：** 看清氣體為單原子（$C_V = \\tfrac{3}{2}R$）或雙原子（$C_V = \\tfrac{5}{2}R$），並辨別等壓、等容、等溫或絕熱條件。"
        },
        {
          en: "**Step 3 — Compute $\\Delta U$ via State Change Only:** Because $U$ is a state function, $\\Delta U = nC_V(T_f - T_i) = \\tfrac{f}{2}(P_f V_f - P_i V_i)$ always holds for ANY ideal-gas process, even when $P$ and $V$ both change.",
          zh: "**步驟三 — 僅憑初末態計算 $\\Delta U$：** 內能 $U$ 為狀態函數，對任何理想氣體過程皆滿足 $\\Delta U = nC_V\\Delta T = \\tfrac{f}{2}(P_f V_f - P_i V_i)$。"
        },
        {
          en: "**Step 4 — Find Work & Heat via Area + First Law:** Compute $W_\\text{by}$ as the signed area under the $P$-$V$ curve (positive for expansion, negative for compression), then solve $Q = \\Delta U + W_\\text{by}$.",
          zh: "**步驟四 — 由曲線下面積與第一定律求功與熱：** $W_\\text{by}$ 等於 $P$-$V$ 曲線下面積（膨脹為正、壓縮為負），再代回 $Q = \\Delta U + W_\\text{by}$ 求解吸放熱。"
        }
      ],
      workedExample: {
        problem: {
          en: "Two moles ($n = 2.0\\text{ mol}$) of a monatomic ideal gas ($C_V = \\tfrac{3}{2}R$, $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$) expand isobarically at $P = 1.50\\times 10^5\\text{ Pa}$ from $V_1 = 0.020\\text{ m}^3$ to $V_2 = 0.050\\text{ m}^3$. Find: (a) initial and final temperatures $T_1, T_2$; (b) work done by the gas $W_\\text{by}$ (and $W_\\text{on}$); (c) change in internal energy $\\Delta U$ and heat added $Q$.",
          zh: "將 $n = 2.0\\text{ mol}$ 單原子理想氣體（$C_V = \\tfrac{3}{2}R$，$R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$）在定壓 $P = 1.50\\times 10^5\\text{ Pa}$ 下由 $V_1 = 0.020\\text{ m}^3$ 等壓膨脹至 $V_2 = 0.050\\text{ m}^3$。求：(a) 初末溫度 $T_1, T_2$；(b) 氣體對外作功 $W_\\text{by}$（及外界對氣體作功 $W_\\text{on}$）；(c) 內能變化 $\\Delta U$ 與系統吸熱量 $Q$。"
        },
        steps: [
          {
            en: "(a) Ideal gas law: $T_1 = \\frac{P V_1}{nR} = \\frac{1.50\\times 10^5 \\times 0.020}{2.0\\times 8.314} = \\frac{3000}{16.628} = 180.4\\text{ K}$. Since $P$ is constant, $T_2 = T_1\\frac{V_2}{V_1} = 180.42 \\times \\frac{0.050}{0.020} = 451.1\\text{ K}$.",
            zh: "(a) 由理想氣體方程式：$T_1 = \\frac{P V_1}{nR} = \\frac{1.50\\times 10^5 \\times 0.020}{2.0\\times 8.314} = 180.4\\text{ K}$。因壓力不變，$T_2 = T_1\\frac{V_2}{V_1} = 180.42 \\times 2.5 = 451.1\\text{ K}$。"
          },
          {
            en: "(b) Isobaric work by gas: $W_\\text{by} = P(V_2 - V_1) = 1.50\\times 10^5\\times(0.050 - 0.020) = +4500\\text{ J} = +4.50\\text{ kJ}$ (hence $W_\\text{on} = -4.50\\text{ kJ}$).",
            zh: "(b) 等壓膨脹對外作功：$W_\\text{by} = P(V_2 - V_1) = 1.50\\times 10^5\\times 0.030 = +4500\\text{ J} = +4.50\\text{ kJ}$（若採 $W_\\text{on}$ 符號約定則為 $-4.50\\text{ kJ}$）。"
          },
          {
            en: "(c) Internal energy change: $\\Delta U = \\tfrac{3}{2}nR\\Delta T = \\tfrac{3}{2}P\\Delta V = 1.5\\times 4500 = +6750\\text{ J} = +6.75\\text{ kJ}$. By the First Law, $Q = \\Delta U + W_\\text{by} = 6750 + 4500 = +11{,}250\\text{ J} = +11.25\\text{ kJ}$ (equivalently $nC_P\\Delta T = \\tfrac{5}{2}P\\Delta V$).",
            zh: "(c) 內能變化：$\\Delta U = \\tfrac{3}{2}nR\\Delta T = \\tfrac{3}{2}P\\Delta V = 1.5\\times 4500 = +6750\\text{ J} = +6.75\\text{ kJ}$。由第一定律得 $Q = \\Delta U + W_\\text{by} = 6750 + 4500 = +11{,}250\\text{ J} = +11.25\\text{ kJ}$（亦可直接用 $nC_P\\Delta T = \\tfrac{5}{2}P\\Delta V$ 驗算）。"
          }
        ],
        answer: {
          en: "(a) $T_1 = 180.4\\text{ K}$, $T_2 = 451.1\\text{ K}$; (b) $W_\\text{by} = +4.50\\text{ kJ}$ ($W_\\text{on} = -4.50\\text{ kJ}$); (c) $\\Delta U = +6.75\\text{ kJ}$, $Q = +11.25\\text{ kJ}$.",
          zh: "(a) 初末溫度 $T_1 = 180.4\\text{ K}, T_2 = 451.1\\text{ K}$；(b) 氣體對外作功 $W_\\text{by} = +4.50\\text{ kJ}$（外界對氣體作功 $W_\\text{on} = -4.50\\text{ kJ}$）；(c) 內能變化 $\\Delta U = +6.75\\text{ kJ}$、吸熱量 $Q = +11.25\\text{ kJ}$。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Mixing $W_\\text{by}$ and $W_\\text{on}$ Signs:** Using $\\Delta U = Q + W$ with positive expansion work double-counts work with the wrong sign. Always write explicitly whether $W$ is work done **by** the gas or **on** the gas.",
          zh: "**陷阱一 — 混用「對外作功」與「外界作功」正負號：** 若把膨脹正功直接代入 $\\Delta U = Q + W$ 會導致符號錯誤，解題時務必先寫明 $W$ 的定義。"
        },
        {
          en: "**Trap 2 — Using $C_V$ for Isobaric Heat:** During constant-pressure heating, part of $Q$ goes into expansion work ($P\\Delta V$), so $Q = nC_P\\Delta T$, NOT $nC_V\\Delta T$.",
          zh: "**陷阱二 — 等壓加熱誤用 $C_V$：** 等壓吸熱時有部分熱量用來膨脹對外作功，故吸熱總量為 $Q = nC_P\\Delta T$，而非 $nC_V\\Delta T$。"
        },
        {
          en: "**Trap 3 — Adiabatic Exponent $\\gamma$ Error:** Do not substitute $\\gamma = 1.40$ for a monatomic gas ($\\gamma = 5/3 \\approx 1.67$), or apply $P_1V_1 = P_2V_2$ to an adiabatic process.",
          zh: "**陷阱三 — 絕熱指數 $\\gamma$ 與等溫公式誤用：** 單原子氣體 $\\gamma = 5/3 \\approx 1.67$（非雙原子 $1.4$），且絕熱過程遵守 $PV^\\gamma = \\text{常數}$ 而非 $PV = \\text{常數}$。"
        }
      ]
    },
    {
      id: "p1003-ch3",
      title: {
        en: "Chapter 3: Heat Engines, Heat Pumps & Air Conditioners (L07–L08)",
        zh: "第三章：熱機、熱泵與空調製冷循環 (L07–L08)"
      },
      subtitle: {
        en: "Second Law of Thermodynamics, entropy, Carnot engine efficiency, COP for refrigerators vs. heat pumps, and real-cycle fractions",
        zh: "熱力學第二定律、熵增原理、卡諾熱機效率極限、冷氣與熱泵性能係數（COP）及實際循環折算"
      },
      concepts: [
        {
          en: "**Second Law & Entropy ($S$):** Reversible heat transfer changes entropy by $dS = dQ_\\text{rev}/T$. For any isolated system, $\\Delta S_\\text{universe} \\ge 0$ (Clausius: heat cannot flow spontaneously from cold to hot without external work; Kelvin-Planck: no cyclic engine can convert heat $100\\%$ into work without rejecting waste heat $Q_C > 0$).",
          zh: "**熱力學第二定律與熵（$S$）：** 可逆傳熱的熵變為 $dS = dQ_\\text{rev}/T$，孤立系統總熵永不減少（$\\Delta S_\\text{universe} \\ge 0$）。克勞修斯表述指出熱量無法在無外界作功下自發從低溫流向高溫；開爾文表述指出循環熱機不可能將熱量 $100\\%$ 轉化為功而不排廢熱（$Q_C > 0$）。"
        },
        {
          en: "**Heat Engine Thermal Efficiency & Carnot Limit:** A cyclic heat engine absorbs $Q_H$ at $T_H$, delivers net work $W = Q_H - Q_C$, and rejects $Q_C$ at $T_C$. Actual efficiency is $\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H}$, bounded above by the reversible Carnot limit $\\eta_\\text{Carnot} = 1 - \\frac{T_C}{T_H}$ (temperatures strictly in Kelvin).",
          zh: "**熱機熱效率與卡諾極限：** 循環熱機從高溫熱源 $T_H$ 吸熱 $Q_H$、對外作功 $W = Q_H - Q_C$ 並向低溫熱源 $T_C$ 排熱 $Q_C$。其實際效率 $\\eta = \\frac{W}{Q_H} = 1 - \\frac{Q_C}{Q_H}$ 永遠受限於可逆卡諾上限 $\\eta_\\text{Carnot} = 1 - \\frac{T_C}{T_H}$（$T_C, T_H$ 必須為開爾文 $\\text{K}$）。"
        },
        {
          en: "**Refrigerators & Air Conditioners ($\\text{COP}_R$):** Reversing the cycle uses electrical/mechanical work $W$ to pump heat $Q_C$ out of the cold space and reject $Q_H = Q_C + W$ outdoors. Cooling performance is $\\text{COP}_R = \\frac{Q_C}{W} = \\frac{Q_C}{Q_H - Q_C}$, with Carnot ceiling $\\text{COP}_{R,\\max} = \\frac{T_C}{T_H - T_C}$. In HVAC specs, Energy Efficiency Ratio $\\text{EER}$ uses $\\text{BTU/h}$ per Watt ($1\\text{ W} = 3.412\\text{ BTU/h} \\implies \\text{EER} = 3.412\\,\\text{COP}_R$).",
          zh: "**冰箱與冷氣機性能係數（$\\text{COP}_R$）：** 反向循環輸入功 $W$ 將低溫室內的熱量 $Q_C$ 抽出，並向室外排出 $Q_H = Q_C + W$。製冷係數 $\\text{COP}_R = \\frac{Q_C}{W}$，其卡諾理論上限為 $\\text{COP}_{R,\\max} = \\frac{T_C}{T_H - T_C}$。工程空調指標 $\\text{EER} = \\text{BTU/h} \\div \\text{W} = 3.412\\,\\text{COP}_R$。"
        },
        {
          en: "**Heat Pumps ($\\text{COP}_{HP}$) vs. Resistance Heaters:** A heat pump delivers useful heat $Q_H = Q_C + W$ indoors, so $\\text{COP}_{HP} = \\frac{Q_H}{W} = \\text{COP}_R + 1$, with Carnot maximum $\\text{COP}_{HP,\\max} = \\frac{T_H}{T_H - T_C}$. Because $Q_H > W$, a heat pump typically delivers $3\\text{--}5\\text{ kWh}$ of heat per $1\\text{ kWh}$ of electricity, far outperforming an electric resistive heater ($\\text{COP} = 1$).",
          zh: "**熱泵性能係數（$\\text{COP}_{HP}$）與電阻加熱比較：** 熱泵將總熱量 $Q_H = Q_C + W$ 送入室內，故 $\\text{COP}_{HP} = \\frac{Q_H}{W} = \\text{COP}_R + 1$，卡諾上限為 $\\text{COP}_{HP,\\max} = \\frac{T_H}{T_H - T_C}$。因每消耗 $1\\text{ kWh}$ 電能可搬運出 $3\\text{--}5\\text{ kWh}$ 總熱量，熱泵遠勝效率上限僅為 $1$ 的直接電熱絲暖氣。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 235" width="640" height="235" role="img" aria-label="Energy flow comparison between a Heat Engine and a Heat Pump or Refrigerator" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch3-h" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
    <marker id="arr-p1003-ch3-c" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#2563eb"/>
    </marker>
    <marker id="arr-p1003-ch3-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="235" rx="10" fill="#f8fafc"/>
  <text x="155" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Heat Engine (eta = W / Q_H)</text>
  <rect x="80" y="34" width="150" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="155" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Hot Reservoir T_H</text>
  <line x1="155" y1="66" x2="155" y2="95" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-p1003-ch3-h)"/>
  <text x="166" y="85" font-size="11" font-weight="700" fill="#dc2626">Q_H</text>
  <circle cx="155" cy="122" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <text x="155" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Engine</text>
  <line x1="179" y1="122" x2="258" y2="122" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arr-p1003-ch3-w)"/>
  <text x="220" y="114" font-size="11" font-weight="700" fill="#0f172a">W = Q_H - Q_C</text>
  <line x1="155" y1="146" x2="155" y2="178" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-p1003-ch3-c)"/>
  <text x="166" y="166" font-size="11" font-weight="700" fill="#2563eb">Q_C</text>
  <rect x="80" y="182" width="150" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="155" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Cold Sink T_C</text>
  <line x1="322" y1="18" x2="322" y2="220" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
  <text x="480" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Heat Pump / AC (COP_HP = COP_R + 1)</text>
  <rect x="405" y="34" width="150" height="32" rx="6" fill="#fee2e2" stroke="#dc2626" stroke-width="1.6"/>
  <text x="480" y="54" text-anchor="middle" font-size="11.5" font-weight="700" fill="#991b1b">Warm Space T_H</text>
  <line x1="480" y1="98" x2="480" y2="69" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-p1003-ch3-h)"/>
  <text x="490" y="88" font-size="11" font-weight="700" fill="#dc2626">Q_H = Q_C + W</text>
  <circle cx="480" cy="122" r="24" fill="#ffffff" stroke="#0f172a" stroke-width="2"/>
  <text x="480" y="126" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">HP / AC</text>
  <line x1="375" y1="122" x2="453" y2="122" stroke="#0f172a" stroke-width="2.5" marker-end="url(#arr-p1003-ch3-w)"/>
  <text x="390" y="114" font-size="11" font-weight="700" fill="#0f172a">W_in</text>
  <line x1="480" y1="182" x2="480" y2="149" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arr-p1003-ch3-c)"/>
  <text x="490" y="170" font-size="11" font-weight="700" fill="#2563eb">Q_C</text>
  <rect x="405" y="182" width="150" height="32" rx="6" fill="#dbeafe" stroke="#2563eb" stroke-width="1.6"/>
  <text x="480" y="202" text-anchor="middle" font-size="11.5" font-weight="700" fill="#1e40af">Cold Space T_C</text>
</svg>`,
      diagramCaption: {
        en: "Figure 3.1: Left: Heat engine converting thermal input $Q_H$ into work $W$ plus rejected heat $Q_C$. Right: Reversed Carnot device (AC/heat pump) consuming work $W_\\text{in}$ to lift $Q_C$ to $T_H$.",
        zh: "圖 3.1：左為熱機將吸熱 $Q_H$ 轉為功 $W$ 與排熱 $Q_C$；右為逆向熱泵/冷氣機輸入電功 $W_\\text{in}$ 將低溫熱量 $Q_C$ 泵至高溫端 $T_H$。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Convert Temperatures to Kelvin Immediately:** Before touching any Carnot formula, add $273.15$ to both $T_C$ and $T_H$ (note that $\\Delta T = T_H - T_C$ is identical in $\\text{K}$ and $^\\circ\\text{C}$, but the numerator MUST be Kelvin!).",
          zh: "**步驟一 — 立刻將溫度轉為開爾文（K）：** 使用卡諾公式前先為 $T_C$ 與 $T_H$ 加上 $273.15$（溫差 $\\Delta T$ 數值雖同，但分子必須使用絕對溫度 $\\text{K}$）。"
        },
        {
          en: "**Step 2 — Match Device Goal to Coefficient Definition:** Engine goal is $W$ from $Q_H$ ($\\eta = W/Q_H$); AC/fridge goal is cooling $Q_C$ ($\\text{COP}_R = Q_C/W$); Heat pump goal is heating $Q_H$ ($\\text{COP}_{HP} = Q_H/W$).",
          zh: "**步驟二 — 依設備目的選對定義：** 熱機目標為作功（$\\eta = W/Q_H$）；冷氣/冰箱目標為抽冷（$\\text{COP}_R = Q_C/W$）；熱泵目標為供暖（$\\text{COP}_{HP} = Q_H/W$）。"
        },
        {
          en: "**Step 3 — Apply Real-Cycle Fraction to the Carnot Limit:** If a device achieves a fraction $f$ of its Carnot maximum, compute $\\text{COP}_\\text{actual} = f \\cdot \\text{COP}_\\text{Carnot}$ (or $\\eta_\\text{actual} = f\\cdot\\eta_\\text{Carnot}$), then solve for power $W$ using rate equations.",
          zh: "**步驟三 — 以卡諾極限乘上實際達成比例：** 若題目給定實際裝置僅達卡諾極限之比例 $f$，先求 $\\text{COP}_\\text{actual} = f \\cdot \\text{COP}_\\text{Carnot}$，再依能量守恆求功率 $W$。"
        },
        {
          en: "**Step 4 — Verify Energy Balance $Q_H = Q_C + W$:** Always check that heat rejected/delivered at the hot side equals cold-side heat plus work input (for both engines and heat pumps).",
          zh: "**步驟四 — 檢查能量守恆 $Q_H = Q_C + W$：** 確認高溫側熱流永遠等於低溫側熱流與功之和。"
        }
      ],
      workedExample: {
        problem: {
          en: "A commercial building requires $\\dot{Q}_H = 40.0\\text{ kW}$ of heating when indoor temperature is $22.0^\\circ\\text{C}$ ($295.15\\text{ K}$) and outdoor air is $2.0^\\circ\\text{C}$ ($275.15\\text{ K}$). A real heat pump operates at $45\\%$ of its Carnot $\\text{COP}_{HP}$. Calculate: (a) Carnot $\\text{COP}_{HP,\\max}$; (b) actual $\\text{COP}_{HP}$ and required electrical power $\\dot{W}_\\text{in}$; (c) heat extracted from outdoor air $\\dot{Q}_C$ and the $10\\text{-hour}$ electricity cost at HK\\$1.30/kWh compared to a resistive electric heater.",
          zh: "一棟商廈在室內 $22.0^\\circ\\text{C}$（$295.15\\text{ K}$）、室外 $2.0^\\circ\\text{C}$（$275.15\\text{ K}$）時需要 $\\dot{Q}_H = 40.0\\text{ kW}$ 供暖。若熱泵實際效率為卡諾極限之 $45\\%$，求：(a) 卡諾制熱係數 $\\text{COP}_{HP,\\max}$；(b) 實際 $\\text{COP}_{HP}$ 與所需電功率 $\\dot{W}_\\text{in}$；(c) 每秒從室外抽取的熱量 $\\dot{Q}_C$，以及按 HK\\$1.30/kWh 運行 $10\\text{ 小時}$ 之電費（對比電阻暖氣）。"
        },
        steps: [
          {
            en: "(a) Carnot heat-pump COP: $\\text{COP}_{HP,\\max} = \\frac{T_H}{T_H - T_C} = \\frac{295.15}{295.15 - 275.15} = \\frac{295.15}{20.0} = 14.76$.",
            zh: "(a) 卡諾制熱性能係數：$\\text{COP}_{HP,\\max} = \\frac{T_H}{T_H - T_C} = \\frac{295.15}{20.0} = 14.76$。"
          },
          {
            en: "(b) Actual COP: $\\text{COP}_{HP} = 0.45 \\times 14.7575 = 6.64$. Required electrical input: $\\dot{W}_\\text{in} = \\frac{\\dot{Q}_H}{\\text{COP}_{HP}} = \\frac{40.0\\text{ kW}}{6.641} = 6.02\\text{ kW}$.",
            zh: "(b) 實際係數：$\\text{COP}_{HP} = 0.45 \\times 14.7575 = 6.64$。所需電功率：$\\dot{W}_\\text{in} = \\frac{\\dot{Q}_H}{\\text{COP}_{HP}} = \\frac{40.0}{6.641} = 6.02\\text{ kW}$。"
          },
          {
            en: "(c) Outdoor heat absorbed: $\\dot{Q}_C = \\dot{Q}_H - \\dot{W}_\\text{in} = 40.0 - 6.02 = 33.98\\text{ kW}$. Over $10\\text{ h}$, electricity used is $6.023\\text{ kW}\\times 10\\text{ h} = 60.23\\text{ kWh}$, costing $60.23 \\times 1.30 =$ HK\\$78.30 (whereas a resistive heater uses $400\\text{ kWh}$ costing HK\\$520.00).",
            zh: "(c) 從室外抽取熱功率：$\\dot{Q}_C = 40.0 - 6.02 = 33.98\\text{ kW}$。運行 $10\\text{ 小時}$ 耗電 $60.23\\text{ kWh}$，電費 HK\\$78.30（若改用電阻暖氣需耗電 $400\\text{ kWh}$，電費高達 HK\\$520.00）。"
          }
        ],
        answer: {
          en: "(a) $14.76$; (b) $\\text{COP}_{HP} = 6.64$, $\\dot{W}_\\text{in} = 6.02\\text{ kW}$; (c) $\\dot{Q}_C = 33.98\\text{ kW}$; cost HK\\$78.30 vs. HK\\$520.00.",
          zh: "(a) $14.76$；(b) 實際 $\\text{COP}_{HP} = 6.64$，$\\dot{W}_\\text{in} = 6.02\\text{ kW}$；(c) $\\dot{Q}_C = 33.98\\text{ kW}$，電費 HK\\$78.30（電阻暖氣為 HK\\$520.00）。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Leaving $T_H$ or $T_C$ in Celsius:** Computing $1 - 2/22$ or $22/20$ gives completely wrong efficiencies and COPs; always convert to Kelvin first.",
          zh: "**陷阱一 — 未將攝氏轉為開爾文：** 直接代入攝氏溫度 $22/(22-2)$ 會嚴重錯誤，分子必須轉換為 $\\text{K}$。"
        },
        {
          en: "**Trap 2 — Swapping $\\text{COP}_R$ and $\\text{COP}_{HP}$:** Remember $\\text{COP}_{HP} = \\text{COP}_R + 1$ because the heat pump warms the room with BOTH the extracted cold heat $Q_C$ AND the compressor work $W$.",
          zh: "**陷阱二 — 混淆冷氣 $\\text{COP}_R$ 與熱泵 $\\text{COP}_{HP}$：** 室內得熱同時包含室外抽入的 $Q_C$ 與壓縮機電功 $W$，故恆有 $\\text{COP}_{HP} = \\text{COP}_R + 1$。"
        },
        {
          en: "**Trap 3 — Confusing $\\text{COP}$ with Efficiency ($\\le 1$):** $\\text{COP}$ is a heat-moving leverage ratio and is commonly $3\\text{--}15$, NOT bounded by $100\\%$; only thermal-to-work efficiency $\\eta$ is bounded by $1$.",
          zh: "**陷阱三 — 誤以為 $\\text{COP}$ 不能大於 $1$：** 熱泵與冷氣機是「搬運」熱量而非把功變熱，故 $\\text{COP} > 1$（常見 $3\\text{--}15$）完全符合能量守恆。"
        }
      ]
    },
    {
      id: "p1003-ch4",
      title: {
        en: "Chapter 4: Physics of Transportation (L09–L10)",
        zh: "第四章：交通運輸物理與能效分析 (L09–L10)"
      },
      subtitle: {
        en: "Rolling resistance, quadratic aerodynamic drag, cubic power scaling, regenerative braking, batteries/fuel cells, and modal intensity",
        zh: "滾動阻力、二次方氣動阻力、三次方功率標度、再生煞車、電池與燃料電池及各類交通工具能耗強度"
      },
      concepts: [
        {
          en: "**Four Tractive Forces on a Vehicle:** Overcoming motion requires tractive force $F_\\text{total} = F_\\text{roll} + F_\\text{drag} + F_\\text{grade} + ma$, where rolling resistance $F_\\text{roll} = C_{rr}mg\\cos\\theta \\approx C_{rr}mg$ ($C_{rr} \\approx 0.008\\text{--}0.015$ for car tires, $\\sim 0.002$ for steel rail), aerodynamic drag $F_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^2$, and hill-climbing force $F_\\text{grade} = mg\\sin\\theta$.",
          zh: "**車輛行駛四大阻力：** 總驅動力需克服 $F_\\text{total} = F_\\text{roll} + F_\\text{drag} + F_\\text{grade} + ma$，分別為滾動阻力 $F_\\text{roll} \\approx C_{rr}mg$（汽車輪胎 $C_{rr} \\approx 0.008\\text{--}0.015$，鋼軌鐵路僅 $\\sim 0.002$）、氣動阻力 $F_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^2$ 與爬坡重力分量 $F_\\text{grade} = mg\\sin\\theta$。"
        },
        {
          en: "**Cubic Speed Scaling & Energy per Kilometre:** Mechanical wheel power is $P_\\text{wheel} = F_\\text{total}v$, so aerodynamic power scales as $P_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^3 \\propto v^3$. Energy consumed per unit distance is simply the total resisting force divided by drivetrain efficiency: $E/d = F_\\text{total}/\\eta_\\text{drive}$ (plus $P_\\text{aux}/(\\eta_\\text{drive}v)$ for auxiliary loads like A/C).",
          zh: "**車速三次方功率律與每公里能耗：** 車輪機械功率為 $P_\\text{wheel} = F_\\text{total}v$，故克服風阻所需功率 $P_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^3 \\propto v^3$。單位距離能耗為 $E/d = F_\\text{total}/\\eta_\\text{drive}$（計入冷氣等固定附屬負載 $P_\\text{aux}$ 時則加上 $P_\\text{aux}/(\\eta_\\text{drive}v)$，從而出現最佳經濟巡航速度）。"
        },
        {
          en: "**Drivetrain Efficiency, Regen Braking & Energy Storage:** Internal combustion engines (ICE) achieve $\\sim 20\\%\\text{--}35\\%$ tank-to-wheel efficiency, whereas electric motors reach $\\sim 85\\%\\text{--}90\\%$ and recover kinetic energy $\\Delta K = \\tfrac{1}{2}m(v_i^2 - v_f^2)$ via regenerative braking ($\\eta_\\text{regen} \\approx 60\\%\\text{--}75\\%$). Liquid gasoline ($\\sim 44\\text{ MJ/kg}$) stores $\\sim 50\\times$ more energy per kg than Li-ion batteries ($\\sim 0.9\\text{ MJ/kg} \\approx 250\\text{ Wh/kg}$); hydrogen fuel cells ($2\\text{H}_2 + \\text{O}_2 \\to 2\\text{H}_2\\text{O}$) achieve $\\sim 50\\%\\text{--}60\\%$ electrical efficiency via proton ($\\text{H}^+$) exchange membranes.",
          zh: "**傳動效率、動能回收與儲能密度：** 傳統燃油引擎油箱到車輪效率約 $20\\%\\text{--}35\\%$，電動馬達則高達 $85\\%\\text{--}90\\%$ 且可透過再生煞車回收動能（$E_\\text{rec} = \\eta_\\text{regen}\\tfrac{1}{2}m(v_i^2-v_f^2)$）。汽油比能（$\\sim 44\\text{ MJ/kg}$）約為鋰電池（$\\sim 0.9\\text{ MJ/kg}$）的 $50$ 倍；氫燃料電池（質子 $\\text{H}^+$ 穿過薄膜與氧反應生成水）效率約 $50\\%\\text{--}60\\%$。"
        },
        {
          en: "**Modal Energy Intensity ($\\text{MJ/passenger-km}$):** Dividing vehicle energy per $\\text{km}$ by passenger load determines sustainability: single-occupant petrol cars use $\\sim 2.0\\text{--}3.0\\text{ MJ/pkm}$, commercial jets $\\sim 1.5\\text{--}2.5\\text{ MJ/pkm}$, while well-loaded electric trains and buses drop to $\\sim 0.2\\text{--}0.5\\text{ MJ/pkm}$.",
          zh: "**不同交通工具之每人公里能耗（$\\text{MJ/pkm}$）：** 單位距離能耗除以載客人數即為客運能耗強度：單人駕駛汽油車約 $2.0\\text{--}3.0\\text{ MJ/pkm}$，民航客機約 $1.5\\text{--}2.5\\text{ MJ/pkm}$，而高載客率電氣化鐵路與巴士僅約 $0.2\\text{--}0.5\\text{ MJ/pkm}$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 225" width="640" height="225" role="img" aria-label="Forces acting on a moving vehicle and power versus speed scaling" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch4-f" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#16a34a"/>
    </marker>
    <marker id="arr-p1003-ch4-b" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="225" rx="10" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13" font-weight="700" fill="#0f172a">Vehicle Free-Body Forces &amp; P_drag ~ v^3 Scaling</text>
  <line x1="25" y1="168" x2="340" y2="168" stroke="#64748b" stroke-width="2.5"/>
  <path d="M 95 148 L 115 112 L 220 110 L 260 132 L 265 148 Z" fill="#dbeafe" stroke="#1d4ed8" stroke-width="2"/>
  <circle cx="132" cy="152" r="14" fill="#334155"/>
  <circle cx="232" cy="152" r="14" fill="#334155"/>
  <line x1="265" y1="138" x2="330" y2="138" stroke="#16a34a" stroke-width="3" marker-end="url(#arr-p1003-ch4-f)"/>
  <text x="275" y="128" font-size="11" font-weight="700" fill="#16a34a">F_drive (v)</text>
  <line x1="100" y1="126" x2="34" y2="126" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-p1003-ch4-b)"/>
  <text x="26" y="114" font-size="10.5" font-weight="700" fill="#dc2626">F_drag = 0.5 rho C_d A v^2</text>
  <line x1="120" y1="162" x2="45" y2="162" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-p1003-ch4-b)"/>
  <text x="26" y="188" font-size="10.5" font-weight="700" fill="#dc2626">F_roll = C_rr m g</text>
  <rect x="365" y="42" width="255" height="162" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="380" y="64" font-size="12" font-weight="700" fill="#0f172a">Power vs. Speed Scaling</text>
  <line x1="395" y1="180" x2="595" y2="180" stroke="#0f172a" stroke-width="1.5"/>
  <line x1="395" y1="180" x2="395" y2="78" stroke="#0f172a" stroke-width="1.5"/>
  <path d="M 395 178 L 585 150" fill="none" stroke="#d97706" stroke-width="2"/>
  <text x="495" y="146" font-size="10" font-weight="700" fill="#d97706">P_roll ~ v</text>
  <path d="M 395 178 Q 505 174 580 86" fill="none" stroke="#dc2626" stroke-width="2.5"/>
  <text x="462" y="102" font-size="10.5" font-weight="700" fill="#dc2626">P_drag ~ v^3</text>
  <text x="580" y="196" font-size="10.5" font-weight="700" fill="#0f172a">v</text>
  <text x="378" y="88" font-size="10.5" font-weight="700" fill="#0f172a">P</text>
</svg>`,
      diagramCaption: {
        en: "Figure 4.1: Vehicle forces during steady level cruising and comparison of linear rolling-resistance power ($\\propto v$) against cubic aerodynamic drag power ($\\propto v^3$).",
        zh: "圖 4.1：車輛等速巡航受力圖，以及滾動阻力功率（$\\propto v$）與氣動阻力功率（$\\propto v^3$）隨車速增長的對比。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Convert Speed to $\\text{m/s}$:** Always divide $\\text{km/h}$ by $3.6$ ($v(\\text{m/s}) = v(\\text{km/h})/3.6$) before inserting into $F_\\text{drag}$ or $P = Fv$.",
          zh: "**步驟一 — 車速先換算為 $\\text{m/s}$：** 代入阻力或功率公式前，務必將 $\\text{km/h}$ 除以 $3.6$ 轉為 $\\text{m/s}$。"
        },
        {
          en: "**Step 2 — Sum All Active Forces Separately:** Calculate $F_\\text{roll} = C_{rr}mg$, $F_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^2$, and $F_\\text{grade} = mg\\sin\\theta$ individually; note that an $x\\%$ road grade means $\\sin\\theta \\approx \\tan\\theta = x/100$.",
          zh: "**步驟二 — 分別計算各項阻力並相加：** 依序求出 $F_\\text{roll}$、$F_\\text{drag}$ 與爬坡力 $F_\\text{grade} = mg\\sin\\theta$（$x\\%$ 坡度意指 $\\sin\\theta \\approx x/100$）。"
        },
        {
          en: "**Step 3 — Distinguish Wheel Power vs. Battery/Fuel Power:** Multiply $F_\\text{total}\\cdot v$ to get mechanical wheel power $P_\\text{wheel}$, then divide by drivetrain efficiency ($P_\\text{input} = P_\\text{wheel}/\\eta_\\text{drive}$).",
          zh: "**步驟三 — 區分輪上功率與電池/油箱輸入功率：** $P_\\text{wheel} = F_\\text{total}\\cdot v$ 為車輪機械功率，再除以傳動效率（$\\eta_\\text{drive}$）得電池或燃料輸入功率。"
        },
        {
          en: "**Step 4 — Energy per Distance Check:** Verify $\\text{kWh/100 km}$ directly via $E_{100\\text{km}} = \\frac{P_\\text{input}(\\text{kW}) \\times 100\\text{ km}}{v(\\text{km/h})} = \\frac{F_\\text{total}\\times 10^5\\text{ m}}{\\eta_\\text{drive}\\times 3.6\\times 10^6}$.",
          zh: "**步驟四 — 百公里耗電雙重驗算：** 可同時利用 $P_\\text{input}\\times t$ 與 $F_\\text{total}\\times 100\\text{ km}/\\eta_\\text{drive}$ 核對 $\\text{kWh/100 km}$。"
        }
      ],
      workedExample: {
        problem: {
          en: "A $1600\\text{ kg}$ electric SUV cruises steadily on a level highway at $v = 108\\text{ km/h}$ ($30.0\\text{ m/s}$), with $C_{rr} = 0.012$, $C_d = 0.28$, frontal area $A = 2.50\\text{ m}^2$, air density $\\rho = 1.20\\text{ kg/m}^3$, $g = 9.81\\text{ m/s}^2$, and drivetrain efficiency $\\eta_\\text{drive} = 88\\%$. Find: (a) $F_\\text{roll}$ and $F_\\text{drag}$; (b) mechanical wheel power $P_\\text{wheel}$ and battery power $P_\\text{batt}$; (c) energy consumption in $\\text{kWh per 100 km}$.",
          zh: "一輛質量 $1600\\text{ kg}$ 的電動休旅車在平坦高速公路以 $v = 108\\text{ km/h}$（$30.0\\text{ m/s}$）等速巡航。已知 $C_{rr} = 0.012$、$C_d = 0.28$、迎風面積 $A = 2.50\\text{ m}^2$、空氣密度 $\\rho = 1.20\\text{ kg/m}^3$、$g = 9.81\\text{ m/s}^2$、電驅動總效率 $\\eta_\\text{drive} = 88\\%$。求：(a) 滾動阻力 $F_\\text{roll}$ 與空氣阻力 $F_\\text{drag}$；(b) 車輪功率 $P_\\text{wheel}$ 與電池輸出功率 $P_\\text{batt}$；(c) 每百公里耗電量（$\\text{kWh/100 km}$）。"
        },
        steps: [
          {
            en: "(a) Rolling resistance: $F_\\text{roll} = 0.012 \\times 1600 \\times 9.81 = 188.35\\text{ N}$. Aerodynamic drag: $F_\\text{drag} = \\tfrac{1}{2}(1.20)(0.28)(2.50)(30.0)^2 = 0.42 \\times 900 = 378.0\\text{ N}$.",
            zh: "(a) 滾動阻力：$F_\\text{roll} = 0.012 \\times 1600 \\times 9.81 = 188.35\\text{ N}$。空氣阻力：$F_\\text{drag} = 0.5\\times 1.20\\times 0.28\\times 2.50\\times 30.0^2 = 378.0\\text{ N}$。"
          },
          {
            en: "(b) Total force: $F_\\text{total} = 188.35 + 378.0 = 566.35\\text{ N}$. Wheel power: $P_\\text{wheel} = 566.35 \\times 30.0 = 16{,}991\\text{ W} = 16.99\\text{ kW}$. Battery power: $P_\\text{batt} = \\frac{16.991}{0.88} = 19.31\\text{ kW}$.",
            zh: "(b) 總阻力：$F_\\text{total} = 188.35 + 378.0 = 566.35\\text{ N}$。車輪功率：$P_\\text{wheel} = 566.35\\times 30.0 = 16.99\\text{ kW}$。電池輸出功率：$P_\\text{batt} = \\frac{16.991}{0.88} = 19.31\\text{ kW}$。"
          },
          {
            en: "(c) Driving $100\\text{ km}$ at $108\\text{ km/h}$ takes $t = \\frac{100}{108} = 0.9259\\text{ h}$. Energy consumed: $E = 19.307\\text{ kW} \\times 0.9259\\text{ h} = 17.88\\text{ kWh/100 km}$.",
            zh: "(c) 以 $108\\text{ km/h}$ 行駛 $100\\text{ km}$ 需時 $t = \\frac{100}{108} = 0.9259\\text{ h}$，故百公里耗電為 $19.307\\text{ kW} \\times 0.9259\\text{ h} = 17.88\\text{ kWh/100 km}$。"
          }
        ],
        answer: {
          en: "(a) $F_\\text{roll} = 188.4\\text{ N}$, $F_\\text{drag} = 378.0\\text{ N}$; (b) $P_\\text{wheel} = 16.99\\text{ kW}$, $P_\\text{batt} = 19.31\\text{ kW}$; (c) $17.88\\text{ kWh/100 km}$.",
          zh: "(a) 滾動阻力 $F_\\text{roll} = 188.4\\text{ N}$、空氣阻力 $F_\\text{drag} = 378.0\\text{ N}$；(b) 車輪功率 $P_\\text{wheel} = 16.99\\text{ kW}$、電池功率 $P_\\text{batt} = 19.31\\text{ kW}$；(c) 百公里耗電量 $17.88\\text{ kWh/100 km}$。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Plugging $\\text{km/h}$ Directly into $\\tfrac{1}{2}\\rho C_d A v^2$:** Forgetting to divide $v$ by $3.6$ inflates aerodynamic drag by $3.6^2 = 12.96\\times$ and power by $3.6^3 = 46.7\\times$!",
          zh: "**陷阱一 — 直接把 $\\text{km/h}$ 代入氣動阻力公式：** 未除以 $3.6$ 轉成 $\\text{m/s}$ 會讓阻力放大 $13$ 倍、功率放大近 $47$ 倍。"
        },
        {
          en: "**Trap 2 — Assuming TOTAL Power Scales as $v^3$:** Only aerodynamic drag power scales as $v^3$; rolling power scales linearly as $v$, so at low city speeds rolling and braking losses dominate.",
          zh: "**陷阱二 — 誤以為總功率全部按 $v^3$ 變化：** 僅氣動阻力功率正比於 $v^3$，滾動阻力功率僅正比於 $v$，低速市區行駛時兩者比例不同。"
        },
        {
          en: "**Trap 3 — Forgetting Drivetrain Efficiency in Energy Cost:** Wheel energy $F_\\text{total}\\cdot d$ must still be divided by $\\eta_\\text{drive}$ ($\\sim 0.85$ EV, $\\sim 0.25$ ICE) to obtain battery or fuel energy.",
          zh: "**陷阱三 — 忘記除以傳動效率 $\\eta_\\text{drive}$：** 克服阻力所需機械功必須再除以傳動系統效率，才是真正消耗的電能或燃油能。"
        }
      ]
    },
    {
      id: "p1003-ch5",
      title: {
        en: "Chapter 5: Electricity Physics, Generation & Grid Distribution (L11–L12)",
        zh: "第五章：電力物理、發電原理與電網輸配 (L11–L12)"
      },
      subtitle: {
        en: "Ohm's Law, RMS AC vs. DC, electromagnetic induction, ideal transformers, $I^2R$ line-loss scaling, load factor, and grid storage",
        zh: "歐姆定律、交流有效值、電磁感應、理想變壓器、$I^2R$ 輸電損耗標度、電網負載因數與儲能技術"
      },
      concepts: [
        {
          en: "**Circuit Power & AC RMS Quantities:** Resistive circuits obey $V = IR$ and dissipate Joule power $P = VI = I^2R = V^2/R$. Household AC supplies sinusoidal voltage $V(t) = V_0\\sin(\\omega t)$ with root-mean-square magnitude $V_\\text{rms} = V_0/\\sqrt{2}$ (e.g., Hong Kong $220\\text{ V}_\\text{rms}$ has peak $V_0 \\approx 311\\text{ V}$) so average resistive power is $P_\\text{avg} = V_\\text{rms}I_\\text{rms}$ (times power factor $\\cos\\phi$ for reactive loads).",
          zh: "**電路功率與交流有效值（RMS）：** 純電阻電路滿足 $V = IR$ 與焦耳熱功率 $P = VI = I^2R = V^2/R$。正弦交流電的有效值為 $V_\\text{rms} = V_0/\\sqrt{2}$（例如香港市電 $220\\text{ V}_\\text{rms}$ 峰值約 $311\\text{ V}$），實功功率為 $P_\\text{avg} = V_\\text{rms}I_\\text{rms}\\cos\\phi$。"
        },
        {
          en: "**Faraday Induction & Ideal Transformers:** Rotating steam/hydro/wind turbines generate electricity via Faraday's Law $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$. Because AC continuously varies magnetic flux, an ideal transformer steps voltages cleanly according to turns ratio: $\\frac{V_2}{V_1} = \\frac{N_2}{N_1} = \\frac{I_1}{I_2}$ (conserving power $V_1I_1 = V_2I_2$).",
          zh: "**法拉第電磁感應與理想變壓器：** 發電機依賴法拉第定律 $\\mathcal{E} = -N\\frac{d\\Phi_B}{dt}$ 將旋轉機械能轉為交流電。正因交流電磁通持續變化，理想變壓器得以按線圈匝數比升降壓：$\\frac{V_2}{V_1} = \\frac{N_2}{N_1} = \\frac{I_1}{I_2}$（輸入功率等於輸出功率 $V_1I_1 = V_2I_2$）。"
        },
        {
          en: "**High-Voltage Transmission & $1/V^2$ Line Loss:** Delivering fixed power $P = V I$ through a transmission cable of resistance $R_\\text{line}$ requires current $I = P/V$. The resistive heating loss in the cable is therefore $P_\\text{loss} = I^2 R_\\text{line} = \\frac{P^2 R_\\text{line}}{V^2} \\propto \\frac{1}{V^2}$ (provided $V$ is the grid line voltage, NOT $\\Delta V_\\text{drop}$!). Raising transmission voltage by a factor $k$ slashes line losses by $k^2$.",
          zh: "**高壓輸電與 $1/V^2$ 線損定律：** 經總電阻為 $R_\\text{line}$ 的輸電線輸送固定功率 $P = VI$ 時，電流為 $I = P/V$，故線損功率為 $P_\\text{loss} = I^2 R_\\text{line} = \\frac{P^2 R_\\text{line}}{V^2} \\propto \\frac{1}{V^2}$。將輸電電壓提升 $k$ 倍，電流降為 $1/k$，輸電熱損耗隨即暴跌為原本的 $1/k^2$。"
        },
        {
          en: "**Grid Demand Matching, Load Factor & Storage:** Grids must balance supply and demand instantaneously. Load factor $\\text{LF} = \\frac{P_\\text{avg}}{P_\\text{peak}} = \\frac{E_\\text{total}}{P_\\text{peak}\\cdot t}$ measures utilization efficiency. Baseload plants (nuclear, coal/CCGT) run continuously, peaking plants (open-cycle gas turbines) cover brief spikes, and pumped hydro ($\\sim 75\\%$ round-trip) or batteries smooth variability.",
          zh: "**電網調度、負載因數與儲能緩衝：** 電網發電與用電必須瞬時平衡。負載因數 $\\text{LF} = \\frac{P_\\text{avg}}{P_\\text{peak}} = \\frac{E_\\text{total}}{P_\\text{peak}\\cdot t}$ 衡量設備利用率。基載電廠（核電、複循環燃氣）長時間穩定運行，尖載機組應付短時高峰，抽水蓄能（往復效率 $\\sim 75\\%$）與電池則負責削峰填谷。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 210" width="640" height="210" role="img" aria-label="High-voltage AC transmission system using step-up and step-down transformers" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch5" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="210" rx="10" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13" font-weight="700" fill="#0f172a">High-Voltage Grid Transmission: Raising V by k cuts P_loss by k^2</text>
  <rect x="20" y="60" width="110" height="70" rx="8" fill="#fef3c7" stroke="#d97706" stroke-width="1.8"/>
  <text x="75" y="88" text-anchor="middle" font-size="11.5" font-weight="700" fill="#92400e">Power Plant</text>
  <text x="75" y="106" text-anchor="middle" font-size="10.5" fill="#78350f">P = 200 MW</text>
  <text x="75" y="120" text-anchor="middle" font-size="10.5" fill="#78350f">V_gen ~ 20 kV</text>
  <line x1="130" y1="95" x2="165" y2="95" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-ch5)"/>
  <rect x="170" y="52" width="90" height="86" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="215" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Step-Up</text>
  <text x="215" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Transformer</text>
  <text x="215" y="114" text-anchor="middle" font-size="10.5" fill="#0369a1">N2 &gt; N1</text>
  <text x="215" y="129" text-anchor="middle" font-size="10.5" fill="#0369a1">V -&gt; 400 kV</text>
  <line x1="260" y1="80" x2="405" y2="80" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arr-p1003-ch5)"/>
  <line x1="260" y1="110" x2="405" y2="110" stroke="#dc2626" stroke-width="2.5"/>
  <text x="332" y="66" text-anchor="middle" font-size="11" font-weight="700" fill="#dc2626">Line R_line, I = P/V</text>
  <text x="332" y="135" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">P_loss = I^2 R = P^2 R / V^2</text>
  <rect x="410" y="52" width="90" height="86" rx="8" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="455" y="78" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Step-Down</text>
  <text x="455" y="94" text-anchor="middle" font-size="11" font-weight="700" fill="#075985">Substation</text>
  <text x="455" y="114" text-anchor="middle" font-size="10.5" fill="#0369a1">N2 &lt; N1</text>
  <text x="455" y="129" text-anchor="middle" font-size="10.5" fill="#0369a1">220 V_rms</text>
  <line x1="500" y1="95" x2="532" y2="95" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-ch5)"/>
  <rect x="536" y="60" width="86" height="70" rx="8" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="579" y="89" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">City Load</text>
  <text x="579" y="108" text-anchor="middle" font-size="10.5" fill="#15803d">P_city = P - P_loss</text>
  <text x="320" y="185" text-anchor="middle" font-size="11.5" font-weight="600" fill="#334155">Caution: Never plug line voltage V directly into V^2 / R_line — use I = P / V first!</text>
</svg>`,
      diagramCaption: {
        en: "Figure 5.1: AC grid architecture using step-up transformers to minimize $I^2 R_\\text{line}$ transmission losses before stepping down to consumer voltage ($220\\text{ V}_\\text{rms}$).",
        zh: "圖 5.1：交流電網透過升壓變壓器降低電流以大幅削減 $I^2R_\\text{line}$ 輸電損耗，再於用戶端降壓至 $220\\text{ V}_\\text{rms}$。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Solve Line Current First ($I = P/V$):** Never skip computing the transmission current $I$ from delivered/sent power $P$ and transmission voltage $V$.",
          zh: "**步驟一 — 先求輸電線電流（$I = P/V$）：** 務必先由輸送功率 $P$ 與輸電電壓 $V$ 求出電流 $I$，切勿直接代電壓平方。"
        },
        {
          en: "**Step 2 — Compute Line Loss Using $I^2 R_\\text{line}$:** Once $I$ is known, calculate power loss $P_\\text{loss} = I^2 R_\\text{line}$ and voltage drop $\\Delta V = I R_\\text{line}$.",
          zh: "**步驟二 — 以 $I^2 R_\\text{line}$ 算線損：** 求得 $I$ 後計算熱損耗 $P_\\text{loss} = I^2 R_\\text{line}$ 與沿線壓降 $\\Delta V = I R_\\text{line}$。"
        },
        {
          en: "**Step 3 — Check Fractional Loss & Efficiency:** Express percentage power lost as $(P_\\text{loss}/P)\\times 100\\%$ and delivered power as $P_\\text{delivered} = P - P_\\text{loss}$.",
          zh: "**步驟三 — 檢驗損耗百分比與送達功率：** 損耗率為 $(P_\\text{loss}/P)\\times 100\\%$，實際送達用戶端的功率為 $P - P_\\text{loss}$。"
        },
        {
          en: "**Step 4 — Check Transformer Turns & Load Factor:** For transformers use $V_2/V_1 = N_2/N_1 = I_1/I_2$; for grid utilization compute $\\text{LF} = \\frac{E_\\text{period}}{P_\\text{peak}\\cdot t_\\text{period}}$.",
          zh: "**步驟四 — 計算匝數比與負載因數：** 變壓器遵循 $V_2/V_1 = N_2/N_1 = I_1/I_2$；電網負載因數為 $\\text{LF} = \\frac{E_\\text{period}}{P_\\text{peak}\\cdot t_\\text{period}}$。"
        }
      ],
      workedExample: {
        problem: {
          en: "A power station transmits $P = 200\\text{ MW}$ to a city over a cable of total resistance $R_\\text{line} = 4.0\\ \\Omega$ (assume unity power factor). Calculate the line current, resistive power loss, and percentage of power lost when transmitted at: (a) $V_1 = 50\\text{ kV}$; (b) $V_2 = 400\\text{ kV}$ via a step-up transformer.",
          zh: "一座電廠經總電阻 $R_\\text{line} = 4.0\\ \\Omega$ 的輸電線向城市輸送 $P = 200\\text{ MW}$ 功率（假設功率因數為 $1$）。分別計算以下兩種輸電電壓下的線路電流、熱損耗功率及損耗百分比：(a) $V_1 = 50\\text{ kV}$；(b) 經變壓器升壓至 $V_2 = 400\\text{ kV}$。"
        },
        steps: [
          {
            en: "(a) Line current at $V_1 = 50\\text{ kV}$: $I_1 = \\frac{P}{V_1} = \\frac{200\\times 10^6\\text{ W}}{50\\times 10^3\\text{ V}} = 4000\\text{ A}$, giving resistive line loss $P_{\\text{loss},1} = I_1^2 R_\\text{line} = (4000)^2 \\times 4.0 = 6.40\\times 10^7\\text{ W} = 64.0\\text{ MW}$.",
            zh: "(a) 在 $V_1 = 50\\text{ kV}$ 下的線路電流為 $I_1 = \\frac{P}{V_1} = \\frac{200\\times 10^6}{50\\times 10^3} = 4000\\text{ A}$，故輸電線電阻熱損耗功率為 $P_{\\text{loss},1} = I_1^2 R_\\text{line} = (4000)^2 \\times 4.0 = 64.0\\text{ MW}$。"
          },
          {
            en: "(a) Percentage of transmitted power lost at $50\\text{ kV}$: $\\frac{P_{\\text{loss},1}}{P}\\times 100\\% = \\frac{64.0\\text{ MW}}{200\\text{ MW}}\\times 100\\% = 32.0\\%$ (leaving only $136.0\\text{ MW}$ delivered to the city).",
            zh: "(a) 在 $50\\text{ kV}$ 下輸電損耗佔比為 $\\frac{64.0\\text{ MW}}{200\\text{ MW}}\\times 100\\% = 32.0\\%$，實際送達城市的功率僅剩 $136.0\\text{ MW}$。"
          },
          {
            en: "(b) After stepping up $8\\times$ to $V_2 = 400\\text{ kV}$: $I_2 = \\frac{P}{V_2} = \\frac{200\\times 10^6\\text{ W}}{400\\times 10^3\\text{ V}} = 500\\text{ A}$, reducing resistive line loss to $P_{\\text{loss},2} = I_2^2 R_\\text{line} = (500)^2 \\times 4.0 = 1.00\\times 10^6\\text{ W} = 1.00\\text{ MW}$.",
            zh: "(b) 經升壓變壓器升壓 $8$ 倍至 $V_2 = 400\\text{ kV}$ 後，線路電流降至 $I_2 = \\frac{200\\times 10^6}{400\\times 10^3} = 500\\text{ A}$，線損功率大幅降至 $P_{\\text{loss},2} = (500)^2 \\times 4.0 = 1.00\\text{ MW}$。"
          },
          {
            en: "(b) Percentage lost at $400\\text{ kV}$: $\\frac{1.00\\text{ MW}}{200\\text{ MW}}\\times 100\\% = 0.50\\%$, confirming the $1/V^2$ scaling law since $P_{\\text{loss},1}/P_{\\text{loss},2} = (V_2/V_1)^2 = 8^2 = 64\\times$ reduction.",
            zh: "(b) 在 $400\\text{ kV}$ 下輸電損耗率僅為 $\\frac{1.00}{200}\\times 100\\% = 0.50\\%$；損耗比 $64.0 / 1.00 = 8^2 = 64$ 倍，完全驗證 $P_\\text{loss} \\propto 1/V^2$ 定律。"
          }
        ],
        answer: {
          en: "(a) $I_1 = 4000\\text{ A}$, $P_{\\text{loss},1} = 64.0\\text{ MW}$ ($32.0\\%$); (b) $I_2 = 500\\text{ A}$, $P_{\\text{loss},2} = 1.00\\text{ MW}$ ($0.50\\%$).",
          zh: "(a) 線路電流 $I_1 = 4000\\text{ A}$、線損功率 $P_{\\text{loss},1} = 64.0\\text{ MW}$（損耗率 $32.0\\%$）；(b) 線路電流 $I_2 = 500\\text{ A}$、線損功率 $P_{\\text{loss},2} = 1.00\\text{ MW}$（損耗率 $0.50\\%$）。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Using $V^2/R_\\text{line}$ for Transmission Line Loss:** $V$ is the grid potential relative to neutral/ground, NOT the voltage drop $\\Delta V = I R_\\text{line}$ across the wire! Using $V^2/R$ gives the absurd prediction that higher voltage increases line loss.",
          zh: "**陷阱一 — 誤將線壓代為 $V^2/R_\\text{line}$：** $V$ 是對地輸電電壓而非導線兩端壓降 $\\Delta V = I R_\\text{line}$；若直接代 $V^2/R$ 會得出「高壓損耗更大」的荒謬結論。"
        },
        {
          en: "**Trap 2 — Transformers on Steady DC:** Transformers require time-varying magnetic flux ($d\\Phi_B/dt \\neq 0$), so they do NOT work with steady DC—historically why AC won the War of the Currents.",
          zh: "**陷阱二 — 誤以為直流電可直接用變壓器升降壓：** 變壓器依賴交變磁通，恆定直流電無法感應出次級電壓。"
        },
        {
          en: "**Trap 3 — Confusing Peak vs. RMS AC Voltage:** Appliance power ratings ($P = V_\\text{rms}^2/R$) already use RMS voltage ($220\\text{ V}$); do not divide $220\\text{ V}$ by $\\sqrt{2}$ again unless given peak amplitude $V_0$.",
          zh: "**陷阱三 — 混淆交流峰值與有效值：** 市電標稱 $220\\text{ V}$ 已是有效值 $V_\\text{rms}$，僅當題目明示「峰值 $V_0$」時才需除以 $\\sqrt{2}$。"
        }
      ]
    },
    {
      id: "p1003-ch6",
      title: {
        en: "Chapter 6: Renewable Energy — Hydro, Wind & Solar (L13–L15)",
        zh: "第六章：可再生能源 — 水力、風能與太陽能 (L13–L15)"
      },
      subtitle: {
        en: "Hydroelectric potential head, Betz wind limit, solar constant & Shockley-Queisser PV efficiency, and capacity factor planning",
        zh: "水力發電位能與流量、風機貝茲極限、太陽常數與光伏肖克利—奎伊瑟極限、以及容量因數計算"
      },
      concepts: [
        {
          en: "**Hydroelectric & Pumped-Storage Power:** Raising or dropping water of density $\\rho = 1000\\text{ kg/m}^3$ at volume flow rate $Q\\ (\\text{m}^3/\\text{s})$ across effective vertical head $H$ delivers electrical power $P = \\eta\\rho g Q H$. Tidal barrages operate on similar gravitational head principles dictated deterministically by lunar/solar orbital cycles.",
          zh: "**水力與抽水蓄能功率：** 密度 $\\rho = 1000\\text{ kg/m}^3$、體積流量 $Q\\ (\\text{m}^3/\\text{s})$ 的水流經有效落差 $H$ 時，發電功率為 $P = \\eta\\rho g Q H$。潮汐電站利用相同位能公式，且受月球軌道支配而具備高度可預測性。"
        },
        {
          en: "**Wind Turbine Physics & Betz Limit:** Air passing through rotor swept area $A = \\pi r^2$ at wind speed $v$ carries kinetic power $P_\\text{wind} = \\tfrac{1}{2}\\rho A v^3$. Extracting $100\\%$ would halt the airflow behind the blades; momentum conservation limits maximum extractable fraction (Betz limit) to $C_{p,\\max} = \\frac{16}{27} \\approx 59.3\\%$, with real turbines achieving $C_p \\approx 0.40\\text{--}0.48$.",
          zh: "**風力發電與貝茲極限（Betz Limit）：** 掃掠面積 $A = \\pi r^2$ 的氣流總動能功率為 $P_\\text{wind} = \\tfrac{1}{2}\\rho A v^3$。若擷取 $100\\%$ 能量會使空氣在葉輪後靜止而無法流通，動量守恆決定最大理論風能利用係數為 $C_{p,\\max} = \\frac{16}{27} \\approx 59.3\\%$（實務機組約 $0.40\\text{--}0.48$）。"
        },
        {
          en: "**Solar Irradiance, PV Bandgap & Shockley-Queisser Limit:** Outside Earth's atmosphere, solar irradiance is $S_0 \\approx 1361\\text{ W/m}^2$ (peak sea-level midday $\\sim 1000\\text{ W/m}^2$). In a semiconductor solar cell with bandgap $E_g$ ($\\sim 1.1\\text{ eV}$ for silicon), photons with $h\\nu < E_g$ pass unabsorbed while excess $h\\nu - E_g$ becomes heat, capping single-junction silicon PV efficiency at the Shockley-Queisser limit of $\\sim 33\\%$ (commercial panels $\\sim 18\\%\\text{--}23\\%$).",
          zh: "**太陽輻照度、能隙與肖克利—奎伊瑟極限：** 大氣層頂太陽常數 $S_0 \\approx 1361\\text{ W/m}^2$（地面正午峰值約 $1000\\text{ W/m}^2$）。半導體光伏電池（矽能隙 $E_g \\approx 1.1\\text{ eV}$）無法吸收低於能隙的光子，且高於能隙的多餘能量會轉為廢熱，導致單結太陽能電池效率理論上限約 $33\\%$（商用組件約 $18\\%\\text{--}23\\%$）。"
        },
        {
          en: "**Capacity Factor ($\\text{CF}$) & Annual Energy Yield:** Intermittent renewables rarely run continuously at nameplate capacity $P_\\text{rated}$. Annual electricity production over $8760\\text{ h/yr}$ is $E_\\text{yr} = P_\\text{rated}\\times \\text{CF}\\times 8760\\text{ h}$, where typical $\\text{CF}$ is $0.12\\text{--}0.25$ for solar PV, $0.25\\text{--}0.50$ for wind, and $\\sim 0.85\\text{--}0.92$ for nuclear.",
          zh: "**容量因數（$\\text{CF}$）與年發電量：** 間歇性可再生能源很少滿載運行，年發電量計算為 $E_\\text{yr} = P_\\text{rated}\\times \\text{CF}\\times 8760\\text{ h}$。典型容量因數：太陽能光伏約 $0.12\\text{--}0.25$、風電約 $0.25\\text{--}0.50$、核電約 $0.85\\text{--}0.92$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 220" width="640" height="220" role="img" aria-label="Wind turbine swept-area power extraction and PV bandgap losses" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch6-w" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0284c7"/>
    </marker>
    <marker id="arr-p1003-ch6-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="220" rx="10" fill="#f8fafc"/>
  <text x="160" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Wind Power: P = C_p * (0.5 rho pi r^2 v^3)</text>
  <line x1="25" y1="75" x2="105" y2="75" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-p1003-ch6-w)"/>
  <line x1="25" y1="108" x2="105" y2="108" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-p1003-ch6-w)"/>
  <line x1="25" y1="141" x2="105" y2="141" stroke="#0284c7" stroke-width="2.2" marker-end="url(#arr-p1003-ch6-w)"/>
  <text x="58" y="62" text-anchor="middle" font-size="11" font-weight="700" fill="#0369a1">Wind v</text>
  <ellipse cx="145" cy="108" rx="18" ry="52" fill="#e0f2fe" stroke="#0284c7" stroke-width="2" stroke-dasharray="4,3"/>
  <line x1="145" y1="56" x2="145" y2="160" stroke="#0f172a" stroke-width="3"/>
  <line x1="145" y1="108" x2="145" y2="195" stroke="#475569" stroke-width="5"/>
  <line x1="175" y1="108" x2="250" y2="108" stroke="#0284c7" stroke-width="1.8" stroke-dasharray="3,2" marker-end="url(#arr-p1003-ch6-w)"/>
  <text x="225" y="95" font-size="10.5" font-weight="700" fill="#0369a1">Slower wake</text>
  <text x="160" y="210" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Betz Limit: C_p,max = 16/27 = 59.3%</text>
  <line x1="315" y1="16" x2="315" y2="208" stroke="#cbd5e1" stroke-width="1.5" stroke-dasharray="4,4"/>
  <text x="478" y="24" text-anchor="middle" font-size="13" font-weight="700" fill="#0f172a">Solar PV Bandgap (Shockley-Queisser ~33%)</text>
  <rect x="360" y="60" width="235" height="24" fill="#dbeafe" stroke="#2563eb" stroke-width="1.5"/>
  <text x="478" y="76" text-anchor="middle" font-size="10.5" font-weight="700" fill="#1e40af">Conduction Band (E_g ~ 1.1 eV)</text>
  <rect x="360" y="138" width="235" height="24" fill="#fee2e2" stroke="#dc2626" stroke-width="1.5"/>
  <text x="478" y="154" text-anchor="middle" font-size="10.5" font-weight="700" fill="#991b1b">Valence Band</text>
  <line x1="395" y1="138" x2="395" y2="90" stroke="#d97706" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arr-p1003-ch6-s)"/>
  <text x="395" y="178" text-anchor="middle" font-size="9.5" fill="#92400e">hv &lt; E_g: escapes</text>
  <line x1="478" y1="138" x2="478" y2="86" stroke="#16a34a" stroke-width="2.5" marker-end="url(#arr-p1003-ch6-s)"/>
  <text x="478" y="178" text-anchor="middle" font-size="9.5" fill="#166534">hv ~ E_g: max useful</text>
  <line x1="560" y1="138" x2="560" y2="44" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-p1003-ch6-s)"/>
  <text x="560" y="178" text-anchor="middle" font-size="9.5" fill="#991b1b">hv &gt; E_g: heat loss</text>
  <text x="478" y="208" text-anchor="middle" font-size="11" font-weight="700" fill="#0f172a">Hydro: P = eta rho g Q H</text>
</svg>`,
      diagramCaption: {
        en: "Figure 6.1: Left: Wind kinetic extraction over rotor area $\\pi r^2$ capped by Betz's $59.3\\%$. Right: PV photon transmission ($h\\nu < E_g$) and thermalization ($h\\nu > E_g$) creating the $\\sim 33\\%$ Shockley-Queisser limit.",
        zh: "圖 6.1：左為風機掃掠面積 $\\pi r^2$ 之動能擷取與 $59.3\\%$ 貝茲極限；右為太陽能電池能隙導致的低能穿透與高能熱化損耗（肖克利—奎伊瑟極限約 $33\\%$）。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Match Each Renewable Resource Formula:** Hydro uses $P = \\eta\\rho g Q H$; Wind uses $P = C_p\\tfrac{1}{2}\\rho (\\pi r^2) v^3$; Solar PV uses $P = \\eta_\\text{PV} A I_\\text{inc}$ (taking care with $\\cos\\theta$ tilt or daily insolation $\\text{kWh/m}^2$).",
          zh: "**步驟一 — 對應能源公式：** 水力 $P = \\eta\\rho g Q H$；風力 $P = C_p\\tfrac{1}{2}\\rho (\\pi r^2) v^3$；太陽能 $P = \\eta_\\text{PV} A I_\\text{inc}$。"
        },
        {
          en: "**Step 2 — Use Radius (Not Diameter) in $A = \\pi r^2$:** When turbine rotor diameter $D$ is given, halve it ($r = D/2$) before squaring.",
          zh: "**步驟二 — 葉輪面積用半徑 $r = D/2$：** 題目給出直徑 $D$ 時務必先除以 $2$ 再代入 $A = \\pi r^2$。"
        },
        {
          en: "**Step 3 — Separate Instantaneous Power from Capacity-Factor Yield:** Instantaneous wind power at speed $v$ uses $\\frac{1}{2}\\rho A v^3 C_p$, whereas annual energy production uses rated capacity times capacity factor: $E_\\text{yr} = N\\cdot P_\\text{rated}\\cdot \\text{CF}\\cdot 8760\\text{ h}$.",
          zh: "**步驟三 — 區分瞬時風速功率與年發電量：** 瞬時輸出視風速 $v^3$ 而定，而全年總發電量通常直接以額定容量乘容量因數與 $8760\\text{ 小時}$ 計算。"
        },
        {
          en: "**Step 4 — Check Physical Limits:** No single-turbine $C_p$ can exceed $59.3\\%$, no single-junction solar cell exceeds $\\sim 33\\%$, and pumped-storage round-trip output cannot exceed $E_\\text{pump}$.",
          zh: "**步驟四 — 檢查理論極限：** 風機 $C_p \\le 59.3\\%$、單結光伏 $\\eta \\le 33\\%$、抽水蓄能往復輸出必小於抽水耗電。"
        }
      ],
      workedExample: {
        problem: {
          en: "An offshore wind farm consists of $20$ turbines, each with blade radius $r = 60\\text{ m}$ operating in air density $\\rho = 1.225\\text{ kg/m}^3$ at steady wind speed $v = 11.0\\text{ m/s}$ and overall power coefficient $C_p = 0.42$. Each turbine is rated at $P_\\text{rated} = 6.0\\text{ MW}$ with an annual capacity factor $\\text{CF} = 0.45$. Calculate: (a) swept area $A$ and raw wind power passing through one rotor; (b) electrical power output of one turbine and the entire farm at $11.0\\text{ m/s}$; (c) total annual energy output in $\\text{GWh}$.",
          zh: "一座離岸風場共有 $20$ 台風力發電機，每台葉片半徑 $r = 60\\text{ m}$、額定功率 $P_\\text{rated} = 6.0\\text{ MW}$、年容量因數 $\\text{CF} = 0.45$。在空氣密度 $\\rho = 1.225\\text{ kg/m}^3$、穩定風速 $v = 11.0\\text{ m/s}$ 且總功率係數 $C_p = 0.42$ 時，求：(a) 單台掃掠面積 $A$ 與通過葉輪的原始風能功率；(b) 此風速下單台與全場的發電功率；(c) 全場年發電量（$\\text{GWh}$）。"
        },
        steps: [
          {
            en: "(a) Swept area: $A = \\pi r^2 = \\pi (60)^2 = 11{,}310\\text{ m}^2$. Raw wind power: $P_\\text{wind} = \\tfrac{1}{2}(1.225)(11{,}309.7)(11.0)^3 = 0.6125 \\times 11{,}309.7 \\times 1331 = 9.220\\times 10^6\\text{ W} = 9.22\\text{ MW}$.",
            zh: "(a) 掃掠面積：$A = \\pi (60)^2 = 11{,}310\\text{ m}^2$。原始風功率：$P_\\text{wind} = 0.5\\times 1.225\\times 11{,}309.7\\times 11.0^3 = 9.22\\text{ MW}$。"
          },
          {
            en: "(b) Single-turbine electrical power: $P_{\\text{e},1} = C_p P_\\text{wind} = 0.42\\times 9.220 = 3.87\\text{ MW}$. Farm total: $P_\\text{farm} = 20\\times 3.872 = 77.45\\text{ MW}$.",
            zh: "(b) 單台電功率輸出：$P_{\\text{e},1} = 0.42\\times 9.220 = 3.87\\text{ MW}$；全場總功率 $P_\\text{farm} = 20\\times 3.872 = 77.45\\text{ MW}$。"
          },
          {
            en: "(c) Farm rated capacity: $P_\\text{farm,rated} = 20\\times 6.0\\text{ MW} = 120\\text{ MW}$. Annual yield: $E_\\text{yr} = 120\\text{ MW}\\times 0.45\\times 8760\\text{ h} = 473{,}040\\text{ MWh} = 473.0\\text{ GWh}$.",
            zh: "(c) 全場額定總容量 $120\\text{ MW}$，年發電量 $E_\\text{yr} = 120\\times 0.45\\times 8760 = 473{,}040\\text{ MWh} = 473.0\\text{ GWh}$。"
          }
        ],
        answer: {
          en: "(a) $A = 1.131\\times 10^4\\text{ m}^2$, $P_\\text{wind} = 9.22\\text{ MW}$; (b) $3.87\\text{ MW}$ per turbine, $77.45\\text{ MW}$ total; (c) $473.0\\text{ GWh/yr}$.",
          zh: "(a) $A = 1.131\\times 10^4\\text{ m}^2, P_\\text{wind} = 9.22\\text{ MW}$；(b) 單台 $3.87\\text{ MW}$、全場 $77.45\\text{ MW}$；(c) $473.0\\text{ GWh/yr}$。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Forgetting the Betz Limit Only Applies to Extractable Power:** Total wind kinetic power crossing the disc is $\\tfrac{1}{2}\\rho A v^3$; multiplying by $16/27$ gives the theoretical ceiling, NOT multiplying $C_p$ by $16/27$ again if $C_p$ already represents overall efficiency!",
          zh: "**陷阱一 — 重複乘以貝茲係數：** 若題目已給出風機實際功率係數 $C_p = 0.42$，直接乘以 $\\tfrac{1}{2}\\rho A v^3$ 即可，不可再多乘一次 $59.3\\%$。"
        },
        {
          en: "**Trap 2 — Confusing Capacity Factor with Efficiency:** Capacity factor compares actual annual energy to maximum rated energy ($P_\\text{rated}\\times 8760\\text{ h}$), NOT electrical output to sunlight/wind input.",
          zh: "**陷阱二 — 混淆容量因數與轉換效率：** 容量因數（$\\text{CF}$）反映日照或風況的時間利用率，與發電機本身的物理轉換效率（$\\eta$ 或 $C_p$）不同。"
        },
        {
          en: "**Trap 3 — Using Diameter Instead of Radius in $A = \\pi r^2$:** Using $D$ instead of $D/2$ inflates calculated wind power by $4\\times$.",
          zh: "**陷阱三 — 把直徑當半徑代入面積公式：** 誤用 $D$ 會使計算面積與功率暴增 $4$ 倍。"
        }
      ]
    },
    {
      id: "p1003-ch7",
      title: {
        en: "Chapter 7: Nuclear Energy — Fission & Fusion (L16–L17)",
        zh: "第七章：核能物理 — 核裂變與核聚變 (L16–L17)"
      },
      subtitle: {
        en: "Mass-energy equivalence ($E=mc^2$), binding energy per nucleon, radioactive decay & doses, fission reactors, and D-T fusion",
        zh: "質能等價（$E=mc^2$）、單核子結合能曲線、放射性衰變與輻射劑量、裂變反應堆及氘氚聚變"
      },
      concepts: [
        {
          en: "**Mass Defect & Binding Energy Curve:** Nuclear mass is slightly lighter than its constituent free nucleons by $\\Delta m$, releasing binding energy $E_B = \\Delta m c^2$ ($1\\text{ u} \\approx 931.5\\text{ MeV}/c^2$, $1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$). Because binding energy per nucleon ($B/A$) peaks near $^{56}\\text{Fe}$ ($\\sim 8.8\\text{ MeV}$), both splitting heavy nuclei (fission) and merging light nuclei (fusion) move products upward onto tighter binding, releasing millions of times more energy per $\\text{kg}$ than chemical combustion.",
          zh: "**質量虧損與結合能曲線：** 原子核總質量小於自由核子質量總和，差額 $\\Delta m$ 對應結合能 $E_B = \\Delta m c^2$（$1\\text{ u} \\approx 931.5\\text{ MeV}/c^2$）。因單核子平均結合能在 $^{56}\\text{Fe}$ 附近達到峰值（$\\sim 8.8\\text{ MeV}$），無論是重核裂變或輕核聚變都能朝高結合能方向移動並釋放比化學燃燒高數百萬倍的能量。"
        },
        {
          en: "**Radioactive Decay Law & Radiation Dose:** Unstable nuclei decay exponentially: $N(t) = N_0 e^{-\\lambda t} = N_0(\\tfrac{1}{2})^{t/t_{1/2}}$, where $t_{1/2} = \\frac{\\ln 2}{\\lambda}$ and activity is $A = \\lambda N$ ($\\text{Bq} = \\text{decays/s}$, so $\\ln N$ vs. $t$ is linear with slope $-\\lambda$). Absorbed dose is measured in Gray ($1\\text{ Gy} = 1\\text{ J/kg}$), while biological effective dose uses Sievert ($\\text{Sv} = \\text{Gy}\\times Q_\\text{rad}$, with $Q_\\text{rad}=1$ for $\\gamma/\\beta$ and $\\sim 20$ for $\\alpha$).",
          zh: "**放射性衰變定律與輻射劑量：** 不穩定核素遵守指數衰變 $N(t) = N_0 e^{-\\lambda t} = N_0(\\tfrac{1}{2})^{t/t_{1/2}}$，其中 $t_{1/2} = \\frac{\\ln 2}{\\lambda}$，活度 $A = \\lambda N$（$\\text{Bq}$），故 $\\ln N$ 對 $t$ 作圖為斜率 $-\\lambda$ 的直線。物理吸收劑量單位為戈瑞（$1\\text{ Gy} = 1\\text{ J/kg}$），生物有效劑量為希沃特（$\\text{Sv} = \\text{Gy}\\times Q_\\text{rad}$，$\\alpha$ 粒子權重約 $20$）。"
        },
        {
          en: "**Fission Reactor Architecture & Fast Breeders:** Thermal reactors (e.g., PWR) split fissile $^{235}\\text{U}$ ($\\sim 200\\text{ MeV}$ + $\\sim 2.5$ fast neutrons per fission). A **moderator** (light/heavy water or graphite) slows fast neutrons to thermal energies to sustain chain reactions; **control rods** (boron/cadmium) absorb excess neutrons; **coolant** extracts thermal power ($P_\\text{th} = P_\\text{e}/\\eta$). Fast-breeder reactors omit the moderator so fast neutrons convert abundant fertile $^{238}\\text{U}$ into fissile $^{239}\\text{Pu}$.",
          zh: "**核裂變反應堆結構與快中子增殖堆：** 壓水式熱中子堆（PWR）使 $^{235}\\text{U}$ 發生裂變（每次約釋放 $200\\text{ MeV}$ 與 $\\sim 2.5$ 個快中子）。**減速劑**（水或石墨）將快中子慢化為熱中子以提高裂變截面；**控制棒**（硼或鎘）吸收多餘中子以維持臨界（$k=1$）；**冷卻劑**帶走熱量。快中子增殖堆則不設減速劑，利用快中子將非裂變 $^{238}\\text{U}$ 轉化為可裂變的 $^{239}\\text{Pu}$。"
        },
        {
          en: "**Nuclear Fusion (D-T Reaction) & Lawson Criterion:** Fusing deuterium ($^2\\text{H}$) and tritium ($^3\\text{H}$) yields $^4\\text{He} + n + 17.6\\text{ MeV}$ ($3.5\\text{ MeV}$ to $^4\\text{He}$ and $14.1\\text{ MeV}$ to the neutron by momentum conservation). Temperatures $> 10^8\\text{ K}$ are required to overcome electrostatic Coulomb repulsion, sustained via magnetic (tokamak) or inertial confinement meeting the Lawson triple product $n T \\tau_E$.",
          zh: "**核聚變（D-T 反應）與勞森準則：** 氘與氚聚變反應 $^2\\text{H} + ^3\\text{H} \\to {}^4\\text{He} + n + 17.6\\text{ MeV}$（依動量守恆，$^4\\text{He}$ 帶走 $3.5\\text{ MeV}$、中子帶走 $14.1\\text{ MeV}$）。必須加熱至超過 $10^8\\text{ K}$ 以克服庫侖靜電斥力，並以磁約束（托卡馬克）或慣性約束滿足勞森三重積 $n T \\tau_E$。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 220" width="640" height="220" role="img" aria-label="Nuclear binding energy per nucleon curve showing fission and fusion pathways" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch7" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="220" rx="10" fill="#f8fafc"/>
  <text x="20" y="25" font-size="13" font-weight="700" fill="#0f172a">Binding Energy per Nucleon (B/A) vs. Mass Number A</text>
  <line x1="60" y1="185" x2="365" y2="185" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-ch7)"/>
  <line x1="60" y1="185" x2="60" y2="40" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-ch7)"/>
  <text x="372" y="189" font-size="11.5" font-weight="700" fill="#0f172a">A</text>
  <text x="22" y="54" font-size="11" font-weight="700" fill="#0f172a">MeV</text>
  <path d="M 68 170 Q 82 72 135 66 Q 210 64 345 86" fill="none" stroke="#2563eb" stroke-width="3"/>
  <circle cx="135" cy="66" r="4.5" fill="#dc2626"/>
  <text x="135" y="54" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Fe-56 Peak (~8.8 MeV)</text>
  <path d="M 74 155 L 112 80" fill="none" stroke="#16a34a" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arr-p1003-ch7)"/>
  <text x="115" y="135" font-size="10.5" font-weight="700" fill="#16a34a">Fusion</text>
  <path d="M 338 86 L 230 68" fill="none" stroke="#d97706" stroke-width="2" stroke-dasharray="3,2" marker-end="url(#arr-p1003-ch7)"/>
  <text x="275" y="106" font-size="10.5" font-weight="700" fill="#d97706">Fission (U-235)</text>
  <rect x="395" y="45" width="225" height="146" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="410" y="68" font-size="12" font-weight="700" fill="#0f172a">PWR Reactor Essentials</text>
  <text x="410" y="90" font-size="10.5" fill="#334155">1. Moderator: slows neutrons</text>
  <text x="410" y="108" font-size="10.5" fill="#334155">2. Control rods: absorb neutrons</text>
  <text x="410" y="126" font-size="10.5" fill="#334155">3. U-235 fission: ~200 MeV/event</text>
  <text x="410" y="144" font-size="10.5" fill="#334155">4. D-T fusion: 17.6 MeV/event</text>
  <text x="410" y="162" font-size="10.5" fill="#334155">5. N(t) = N0 (1/2)^(t / t_1/2)</text>
  <text x="410" y="180" font-size="10.5" fill="#0f172a">P_th = P_e / eta  (~33-35%)</text>
</svg>`,
      diagramCaption: {
        en: "Figure 7.1: Binding energy per nucleon curve peaking at $^{56}\\text{Fe}$: both fusion of light nuclei and fission of heavy nuclei move products toward greater stability and release energy.",
        zh: "圖 7.1：單核子結合能於 $^{56}\\text{Fe}$ 達峰值，輕核聚變與重核裂變皆使產物移向更緊密結合態而釋出巨大能量。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Convert Reactor Electrical Power to Thermal Power:** Always divide $P_\\text{e}$ by plant efficiency ($P_\\text{th} = P_\\text{e}/\\eta$, typically $\\sim 33\\%\\text{--}35\\%$) before calculating fission rate.",
          zh: "**步驟一 — 先由電功率換算熱功率：** 計算裂變次數前，必須將電功率除以發電熱效率（$P_\\text{th} = P_\\text{e}/\\eta$）。"
        },
        {
          en: "**Step 2 — Convert $\\text{MeV}$ per Reaction to Joules:** Multiply $\\text{MeV}$ by $1.602\\times 10^{-13}\\text{ J/MeV}$ (so $200\\text{ MeV} = 3.204\\times 10^{-11}\\text{ J}$).",
          zh: "**步驟二 — 將 $\\text{MeV}$ 換算為焦耳：** $1\\text{ MeV} = 1.602\\times 10^{-13}\\text{ J}$（$200\\text{ MeV} = 3.204\\times 10^{-11}\\text{ J}$）。"
        },
        {
          en: "**Step 3 — Scale from Nuclei Count to Mass via $N_A$:** Find $N_\\text{fissions} = E_\\text{th}/E_\\text{fission}$, divide by $N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$ for moles, and multiply by molar mass ($235\\text{ g/mol}$).",
          zh: "**步驟三 — 由核反應數經 $N_A$ 換算燃料質量：** 求出反應總次數後除以 $N_A$ 得莫耳數，再乘莫耳質量（如 $235\\text{ g/mol}$）。"
        },
        {
          en: "**Step 4 — Solve Half-Life Problems with Logarithms:** Use $\\lambda = \\frac{\\ln 2}{t_{1/2}}$ and $t = t_{1/2}\\frac{\\ln(N_0/N)}{\\ln 2}$ for exact decay times.",
          zh: "**步驟四 — 以對數解半衰期問題：** 衰變常數 $\\lambda = \\frac{\\ln 2}{t_{1/2}}$，時間為 $t = t_{1/2}\\frac{\\ln(N_0/N)}{\\ln 2}$。"
        }
      ],
      workedExample: {
        problem: {
          en: "A pressurized-water nuclear reactor generates $P_\\text{e} = 1050\\text{ MW}$ of electricity at thermal efficiency $\\eta = 35.0\\%$. Each $^{235}\\text{U}$ fission releases $200\\text{ MeV}$ ($1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$). Using $N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$ and $M(^{235}\\text{U}) = 235\\text{ g/mol}$, find: (a) thermal power $P_\\text{th}$; (b) fission rate $\\dot{N}$ (fissions/s); (c) mass of $^{235}\\text{U}$ fissioned per day ($86{,}400\\text{ s}$).",
          zh: "一座壓水式核電站以熱效率 $\\eta = 35.0\\%$ 輸出 $P_\\text{e} = 1050\\text{ MW}$ 電功率。每次 $^{235}\\text{U}$ 裂變釋放 $200\\text{ MeV}$（$1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$），且 $N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$、$M(^{235}\\text{U}) = 235\\text{ g/mol}$。求：(a) 反應堆熱功率 $P_\\text{th}$；(b) 每秒核裂變次數 $\\dot{N}$；(c) 每日（$86{,}400\\text{ s}$）消耗的 $^{235}\\text{U}$ 質量。"
        },
        steps: [
          {
            en: "(a) Thermal power: $P_\\text{th} = \\frac{P_\\text{e}}{\\eta} = \\frac{1050\\text{ MW}}{0.350} = 3000\\text{ MW} = 3.00\\times 10^9\\text{ J/s}$.",
            zh: "(a) 反應堆熱功率：$P_\\text{th} = \\frac{1050\\text{ MW}}{0.350} = 3000\\text{ MW} = 3.00\\times 10^9\\text{ J/s}$。"
          },
          {
            en: "(b) Energy per fission: $E_f = 200\\times 10^6\\text{ eV} \\times 1.602\\times 10^{-19}\\text{ J/eV} = 3.204\\times 10^{-11}\\text{ J}$. Fission rate: $\\dot{N} = \\frac{3.00\\times 10^9}{3.204\\times 10^{-11}} = 9.363\\times 10^{19}\\text{ fissions/s}$.",
            zh: "(b) 單次裂變能：$E_f = 200\\times 10^6 \\times 1.602\\times 10^{-19} = 3.204\\times 10^{-11}\\text{ J}$。每秒裂變率：$\\dot{N} = \\frac{3.00\\times 10^9}{3.204\\times 10^{-11}} = 9.363\\times 10^{19}\\text{ 次/s}$。"
          },
          {
            en: "(c) Nuclei fissioned in $1\\text{ day}$: $N_\\text{day} = 9.363\\times 10^{19} \\times 86{,}400 = 8.090\\times 10^{24}$. Moles: $n = \\frac{8.090\\times 10^{24}}{6.022\\times 10^{23}} = 13.434\\text{ mol}$. Mass consumed: $m = 13.434\\times 235\\text{ g} = 3157\\text{ g} \\approx 3.16\\text{ kg/day}$.",
            zh: "(c) 一日裂變核數：$N_\\text{day} = 9.363\\times 10^{19} \\times 86{,}400 = 8.090\\times 10^{24}$。莫耳數：$13.434\\text{ mol}$。每日耗損 $^{235}\\text{U}$ 質量：$13.434 \\times 235\\text{ g} = 3157\\text{ g} \\approx 3.16\\text{ kg/day}$。"
          }
        ],
        answer: {
          en: "(a) $3000\\text{ MW}$; (b) $9.36\\times 10^{19}\\text{ s}^{-1}$; (c) $3.16\\text{ kg/day}$.",
          zh: "(a) $3000\\text{ MW}$；(b) $9.36\\times 10^{19}\\text{ 次/s}$；(c) $3.16\\text{ kg/day}$。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Mixing Up Moderator and Control Rods:** A moderator **slows** fast neutrons down to thermal speeds (sustaining fission), whereas control rods **absorb** neutrons to throttle or shut down the reactor.",
          zh: "**陷阱一 — 混淆減速劑與控制棒功能：** 減速劑是用來「慢化」中子以維持連鎖反應，而控制棒是用來「吸收」中子以降低反應率或停機。"
        },
        {
          en: "**Trap 2 — Using $P_\\text{e}$ Instead of $P_\\text{th}$ for Fuel Burnup:** Reactor fuel consumption is driven by total thermal fission power ($\\sim 3\\times$ larger than electrical output).",
          zh: "**陷阱二 — 忘記除以核電廠熱效率（$\\sim 34\\%$）：** 核燃料消耗對應反應堆熱功率 $P_\\text{th}$，而非電網輸出電功率 $P_\\text{e}$。"
        },
        {
          en: "**Trap 3 — Confusing $\\text{Gy}$ and $\\text{Sv}$:** Absorbed energy per $\\text{kg}$ is Gray ($\\text{Gy}$), while biological risk is Sievert ($\\text{Sv}$); $1\\text{ Gy}$ of $\\alpha$ radiation equals $\\sim 20\\text{ Sv}$.",
          zh: "**陷阱三 — 混淆輻射劑量單位 $\\text{Gy}$ 與 $\\text{Sv}$：** 物理吸收能量是戈瑞（$\\text{Gy}$），乘以輻射生物權重因數後才是希沃特（$\\text{Sv}$）。"
        }
      ]
    },
    {
      id: "p1003-ch8",
      title: {
        en: "Chapter 8: Daily Energy Use, Air Pollution & Global Climate Change (L18–L22)",
        zh: "第八章：日常能源、空氣污染與全球氣候變化 (L18–L22)"
      },
      subtitle: {
        en: "Lighting physics, building degree-days & embodied energy, smog/acid rain, greenhouse radiative balance, carbon cycle & GWP",
        zh: "照明物理與發光效能、建築度日與隱含能量、光化學煙霧與酸雨、溫室輻射平衡模型、碳循環與全球暖化潛勢"
      },
      concepts: [
        {
          en: "**Daily Energy, Lighting & Building Heating:** In Hong Kong homes, air conditioning ($29\\%$), cooking ($26\\%$), and hot water ($21\\%$) dominate consumption. Blackbody incandescent lamps ($\\sim 3.5\\%$ efficient, $8\\text{--}14\\text{ lm/W}$) lose most power to IR heat, whereas excitation white LEDs (blue LED + yellow phosphor, $\\sim 138\\text{ lm/W}$) slash lighting demand. Building heat loss scales as $P = (\\sum AU + \\tfrac{1}{3}NV)\\Delta T$, integrated over heating degree-days $TD = \\sum\\Delta T_n$; lifecycle RPUD analysis reveals embodied (Raw + Production) energy dominates low-power electronics ($\\sim 75\\%$ for smartphones) vs. cars ($\\sim 17\\%$).",
          zh: "**日常能源、照明物理與建築熱損：** 香港住宅耗電以冷氣（$29\\%$）、煮食（$26\\%$）與熱水（$21\\%$）為主。白熾燈靠黑體輻射發光（效能僅 $8\\text{--}14\\text{ lm/W}$），激發態白光 LED（藍光晶片加黃色螢光粉，$\\sim 138\\text{ lm/W}$）可大幅節能。建築熱傳失率為 $P = (\\sum AU + \\tfrac{1}{3}NV)\\Delta T$，可配合作業度日 $TD$ 計量；RPUD 生命週期顯示手機約 $75\\%$ 能量耗於製造階段（隱含能量），汽車則以使用階段為主。"
        },
        {
          en: "**Air Pollution, Smog & Thermal Inversion:** Primary pollutants ($\\text{SO}_2, \\text{NO}_x, \\text{CO}, \\text{PM}$) emit directly from combustion, while secondary ground-level ozone ($\\text{O}_3$) forms photochemically from $\\text{NO}_x + \\text{VOCs} + \\text{sunlight}$ (note: stratospheric $\\text{O}_3$ shields UV, whereas tropospheric $\\text{O}_3$ harms lungs!). Acid rain ($\\text{pH} \\approx 4.2$ vs. clean rain $5.6$) stems from $\\text{SO}_2$ and $\\text{NO}_2$. Fine $\\text{PM}_{2.5}$ penetrates deep alveoli, and winter temperature inversions (warm air aloft capping cooler surface air) trap smog at street level.",
          zh: "**空氣污染、光化學煙霧與逆溫層：** 一次污染物（$\\text{SO}_2, \\text{NO}_x, \\text{PM}$）直接排出；對流層臭氧（$\\text{O}_3$）屬二次污染物，由 $\\text{NO}_x + \\text{VOCs}$ 經陽光反應生成（平流層臭氧可阻擋紫外線，對流層臭氧則危害呼吸）。酸雨（$\\text{pH}\\approx 4.2$）主要源於 $\\text{SO}_2$ 與 $\\text{NO}_2$。微細懸浮粒子 $\\text{PM}_{2.5}$ 可直達肺泡，冬季逆溫層（上暖下冷）則抑制對流而鎖住街區煙霧。"
        },
        {
          en: "**Planetary Radiative Equilibrium & One-Layer Greenhouse Model:** Absorbed solar flux averaged over Earth's sphere is $F_\\text{in} = \\frac{1-\\alpha}{4}S_0$ ($\\approx 238\\text{ W/m}^2$ for $\\alpha=0.30, S_0=1361\\text{ W/m}^2$), yielding bare-rock temperature $T_E = (F_\\text{in}/\\sigma)^{1/4} \\approx 255\\text{ K}$ ($-18^\\circ\\text{C}$). Adding an atmospheric layer transparent to sunlight with IR emissivity/absorptivity $\\epsilon_a$ gives $T_a^4 = \\tfrac{1}{2}T_s^4$ and surface temperature $T_s = \\left(\\frac{1}{1 - \\epsilon_a/2}\\right)^{1/4} T_E$. Positive feedbacks (ice-albedo melting, water vapor) amplify initial warming.",
          zh: "**行星輻射平衡與單層大氣溫室模型：** 全球平均吸收太陽通量為 $F_\\text{in} = \\frac{1-\\alpha}{4}S_0 \\approx 238\\text{ W/m}^2$，無大氣裸岩溫度 $T_E = (F_\\text{in}/\\sigma)^{1/4} \\approx 255\\text{ K}$（$-18^\\circ\\text{C}$）。若加入對短波透明、對長波紅外線發射率為 $\\epsilon_a$ 的大氣層，大氣層平衡得 $T_a^4 = \\tfrac{1}{2}T_s^4$，層頂平衡得地表溫度 $T_s = \\left(\\frac{1}{1 - \\epsilon_a/2}\\right)^{1/4} T_E$。冰雪反照率與水氣正反饋會進一步放大升溫。"
        },
        {
          en: "**Carbon Cycle, Keeling Curve, GWP & Climate Policy:** Atmospheric $\\text{CO}_2$ rose from $315\\text{ ppmv}$ (1958) to $\\sim 423\\text{ ppmv}$ (2025) with seasonal biospheric oscillation. Major carbon reservoirs: ocean ($\\sim 40{,}000\\text{ Gt}$), soils ($\\sim 3000\\text{ Gt}$), atmosphere ($\\sim 600\\text{--}880\\text{ Gt}$), vegetation ($\\sim 700\\text{ Gt}$). Dissolving $\\text{CO}_2$ forms carbonic acid, causing ocean acidification. 100-yr Global Warming Potentials: $\\text{CO}_2=1, \\text{CH}_4=25, \\text{N}_2\\text{O}=300$. Natural Milankovitch cycles ($100\\text{ kyr}$ eccentricity, tilt, precession) operate far slower than anthropogenic warming addressed by the Paris Agreement ($<2^\\circ\\text{C}$ / $1.5^\\circ\\text{C}$) and Cap-and-Trade.",
          zh: "**碳循環、基林曲線、GWP 與氣候政策：** 大氣 $\\text{CO}_2$ 濃度由 1958 年 $315\\text{ ppmv}$ 升至 2025 年約 $423\\text{ ppmv}$；溶解於海水會形成碳酸導致海洋酸化。百年尺度全球暖化潛勢：$\\text{CO}_2=1, \\text{CH}_4=25, \\text{N}_2\\text{O}=300$。自然米蘭科維奇週期（偏心率約十萬年、傾角、進動）變化極緩慢，遠不及《巴黎協定》（控溫 $2^\\circ\\text{C} / 1.5^\\circ\\text{C}$）與碳交易制度（Cap-and-Trade）所應對的人為暖化。"
        }
      ],
      diagramSvg: `<svg viewBox="0 0 640 235" width="640" height="235" role="img" aria-label="One-layer greenhouse atmosphere radiative energy balance" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-ch8-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-p1003-ch8-ir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="640" height="235" rx="10" fill="#f8fafc"/>
  <text x="20" y="24" font-size="13" font-weight="700" fill="#0f172a">One-Layer Greenhouse Atmosphere Model (Emissivity epsilon_a)</text>
  <rect x="30" y="80" width="370" height="44" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="215" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">Atmosphere Layer (T_a, emissivity epsilon_a)</text>
  <rect x="30" y="182" width="370" height="34" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="215" y="203" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Planetary Surface (T_s)</text>
  <line x1="90" y1="36" x2="90" y2="178" stroke="#d97706" stroke-width="2.6" marker-end="url(#arr-p1003-ch8-s)"/>
  <text x="98" y="56" font-size="10.5" font-weight="700" fill="#b45309">Solar F_in = (1-alpha)S0 / 4</text>
  <line x1="215" y1="180" x2="215" y2="128" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-p1003-ch8-ir)"/>
  <text x="220" y="156" font-size="10.5" font-weight="700" fill="#dc2626">sigma T_s^4</text>
  <line x1="295" y1="126" x2="295" y2="178" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-p1003-ch8-ir)"/>
  <text x="302" y="156" font-size="10.5" font-weight="700" fill="#dc2626">eps_a sigma T_a^4</text>
  <line x1="215" y1="78" x2="215" y2="38" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arr-p1003-ch8-ir)"/>
  <text x="222" y="54" font-size="10" font-weight="700" fill="#991b1b">(1-eps_a)sigma T_s^4</text>
  <line x1="335" y1="78" x2="335" y2="38" stroke="#dc2626" stroke-width="2" marker-end="url(#arr-p1003-ch8-ir)"/>
  <text x="342" y="68" font-size="10" font-weight="700" fill="#dc2626">+ eps_a sigma T_a^4</text>
  <rect x="420" y="45" width="205" height="170" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="433" y="68" font-size="11.5" font-weight="700" fill="#0f172a">Equilibrium Equations</text>
  <text x="433" y="92" font-size="10.5" fill="#334155">Atm: eps_a s T_s^4 = 2 eps_a s T_a^4</text>
  <text x="433" y="110" font-size="10.5" font-weight="700" fill="#0284c7">=&gt; T_a^4 = 0.5 T_s^4</text>
  <text x="433" y="136" font-size="10.5" fill="#334155">TOA: (1 - eps_a/2) s T_s^4 = F_in</text>
  <text x="433" y="156" font-size="10.5" font-weight="700" fill="#dc2626">=&gt; T_s = T_E / (1 - eps_a/2)^(1/4)</text>
  <line x1="433" y1="170" x2="610" y2="170" stroke="#e2e8f0" stroke-width="1"/>
  <text x="433" y="190" font-size="10.5" fill="#0f172a">If eps_a = 1: T_s = 2^(1/4) T_E</text>
  <text x="433" y="206" font-size="10.5" fill="#0f172a">Earth eps_a ~ 0.78 =&gt; 288 K</text>
</svg>`,
      diagramCaption: {
        en: "Figure 8.1: One-layer greenhouse radiative balance: incoming solar flux passes straight through to warm the surface, while the atmosphere absorbs fraction $\\epsilon_a$ of surface IR and radiates equally upward and downward.",
        zh: "圖 8.1：單層溫室大氣輻射平衡模型：短波太陽輻射直達地表，大氣層吸收地表長波紅外輻射之 $\\epsilon_a$ 比例，並同時向上下兩側各輻射 $\\epsilon_a\\sigma T_a^4$。"
      },
      methodSteps: [
        {
          en: "**Step 1 — Compute Absorbed Solar Flux $F_\\text{in}$:** Divide $(1-\\alpha)S_0$ by $4$ because a sphere has surface area $4\\pi R^2$ versus cross-sectional shadow $\\pi R^2$.",
          zh: "**步驟一 — 計算全球平均吸收太陽通量 $F_\\text{in}$：** 球體表面積 $4\\pi R^2$ 為迎光截面積 $\\pi R^2$ 之 $4$ 倍，故 $F_\\text{in} = \\frac{1-\\alpha}{4}S_0$。"
        },
        {
          en: "**Step 2 — Find Bare-Rock $T_E$ via Fourth Root:** Equate $\\sigma T_E^4 = F_\\text{in}$ to obtain $T_E = (F_\\text{in}/\\sigma)^{1/4}$ in Kelvin.",
          zh: "**步驟二 — 四次方根求無大氣有效溫度 $T_E$：** 令 $\\sigma T_E^4 = F_\\text{in}$，開四次方根得 $T_E$（單位 $\\text{K}$）。"
        },
        {
          en: "**Step 3 — Balance Both Atmosphere and TOA Fluxes:** Set atmospheric absorption equal to two-sided emission ($T_a^4 = \\tfrac{1}{2}T_s^4$), then substitute into TOA balance $(1-\\epsilon_a/2)\\sigma T_s^4 = F_\\text{in}$.",
          zh: "**步驟三 — 聯立大氣層與大氣頂層能量平衡：** 由大氣層吸收等於雙向輻射得 $T_a^4 = \\tfrac{1}{2}T_s^4$，代回層頂平衡 $(1-\\epsilon_a/2)\\sigma T_s^4 = F_\\text{in}$ 解 $T_s$。"
        },
        {
          en: "**Step 4 — Building & GWP Checks:** For buildings, convert $\\text{W/K}\\times \\text{K}\\cdot\\text{days}\\times 24\\text{ h/day}$ to $\\text{Wh}$; for emissions, multiply each gas mass by its 100-yr GWP ($1, 25, 300$).",
          zh: "**步驟四 — 建築與碳排檢核：** 建築熱耗為 $(AU+\\tfrac{1}{3}NV)\\times TD \\times 24\\text{ h}$；多溫室氣體合計當量時分別乘以各自 GWP（$1, 25, 300$）。"
        }
      ],
      workedExample: {
        problem: {
          en: "Model Earth with top-of-atmosphere solar irradiance $S_0 = 1360\\text{ W/m}^2$ and albedo $\\alpha = 0.30$, covered by a single-layer atmosphere transparent to sunlight with IR emissivity/absorptivity $\\epsilon_a = 0.78$ ($\\sigma = 5.67\\times 10^{-8}\\text{ W/m}^2\\text{K}^4$). Calculate: (a) global mean absorbed solar flux $F_\\text{in}$; (b) bare-rock effective temperature $T_E$; (c) equilibrium atmospheric temperature $T_a$ and surface temperature $T_s$ in $\\text{K}$ and $^\\circ\\text{C}$.",
          zh: "以單層大氣模型模擬地球：大氣頂太陽常數 $S_0 = 1360\\text{ W/m}^2$、行星反照率 $\\alpha = 0.30$、大氣對短波透明而對長波紅外線吸收/發射率為 $\\epsilon_a = 0.78$（$\\sigma = 5.67\\times 10^{-8}\\text{ W/m}^2\\text{K}^4$）。求：(a) 全球平均吸收太陽通量 $F_\\text{in}$；(b) 無大氣裸岩溫度 $T_E$；(c) 平衡大氣溫度 $T_a$ 與地表溫度 $T_s$（以 $\\text{K}$ 與 $^\\circ\\text{C}$ 表示）。"
        },
        steps: [
          {
            en: "(a) Absorbed solar flux: $F_\\text{in} = \\frac{1 - \\alpha}{4}S_0 = \\frac{1 - 0.30}{4}\\times 1360 = 238.0\\text{ W/m}^2$.",
            zh: "(a) 平均吸收太陽通量：$F_\\text{in} = \\frac{1 - 0.30}{4}\\times 1360 = 238.0\\text{ W/m}^2$。"
          },
          {
            en: "(b) Bare-rock radiating temperature: $T_E = \\left(\\frac{238.0}{5.67\\times 10^{-8}}\\right)^{1/4} = (4.1975\\times 10^9)^{1/4} = 254.5\\text{ K}$ ($-18.6^\\circ\\text{C}$).",
            zh: "(b) 無大氣等效溫度：$T_E = \\left(\\frac{238.0}{5.67\\times 10^{-8}}\\right)^{1/4} = 254.5\\text{ K}$（$-18.6^\\circ\\text{C}$）。"
          },
          {
            en: "(c) From atmospheric balance $\\epsilon_a\\sigma T_s^4 = 2\\epsilon_a\\sigma T_a^4 \\implies T_a = T_s / 2^{1/4}$. From TOA balance $(1 - \\tfrac{\\epsilon_a}{2})\\sigma T_s^4 = F_\\text{in} = \\sigma T_E^4$: with $1 - \\frac{0.78}{2} = 0.61$, we obtain $T_s = \\frac{254.54}{(0.61)^{1/4}} = \\frac{254.54}{0.88376} = 288.0\\text{ K}$ ($+14.9^\\circ\\text{C}$), and $T_a = \\frac{288.0}{1.1892} = 242.2\\text{ K}$ ($-31.0^\\circ\\text{C}$).",
            zh: "(c) 由大氣層能量平衡得 $T_a = T_s / 2^{1/4}$；代回大氣頂層平衡 $(1 - \\tfrac{0.78}{2})\\sigma T_s^4 = 0.61\\sigma T_s^4 = \\sigma T_E^4$，解得地表溫度 $T_s = \\frac{254.54}{(0.61)^{1/4}} = 288.0\\text{ K}$（$+14.9^\\circ\\text{C}$），大氣溫度 $T_a = \\frac{288.0}{2^{1/4}} = 242.2\\text{ K}$（$-31.0^\\circ\\text{C}$）。"
          }
        ],
        answer: {
          en: "(a) $238.0\\text{ W/m}^2$; (b) $254.5\\text{ K}$ ($-18.6^\\circ\\text{C}$); (c) $T_s = 288.0\\text{ K}$ ($+14.9^\\circ\\text{C}$), $T_a = 242.2\\text{ K}$ ($-31.0^\\circ\\text{C}$).",
          zh: "(a) 吸收太陽通量 $238.0\\text{ W/m}^2$；(b) 裸岩等效溫度 $254.5\\text{ K}$（$-18.6^\\circ\\text{C}$）；(c) 地表溫度 $T_s = 288.0\\text{ K}$（$+14.9^\\circ\\text{C}$），大氣溫度 $T_a = 242.2\\text{ K}$（$-31.0^\\circ\\text{C}$）。"
        }
      },
      examTraps: [
        {
          en: "**Trap 1 — Forgetting the Factor of $1/4$ in Solar Flux:** Using $(1-\\alpha)S_0$ instead of $\\frac{1-\\alpha}{4}S_0$ treats Earth as a flat disc rather than a rotating sphere, yielding $T_E \\approx 360\\text{ K}$!",
          zh: "**陷阱一 — 太陽輻射計算漏除 $4$：** 地球接受面積為 $\\pi R^2$ 而輻射面積為 $4\\pi R^2$，漏除 $4$ 會算出沸騰般的錯誤地表溫度。"
        },
        {
          en: "**Trap 2 — Confusing Ozone Depletion with Global Warming:** Stratospheric ozone hole allows excess UV radiation (solved by Montreal Protocol phasing out CFCs), whereas greenhouse warming traps outgoing IR via $\\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}, \\text{H}_2\\text{O}$.",
          zh: "**陷阱二 — 把臭氧層破洞當成全球暖化主因：** 臭氧層消耗（CFC 引起）主要增加紫外線穿透；全球暖化則是溫室氣體吸收長波紅外線所致。"
        },
        {
          en: "**Trap 3 — Forgetting $\\times 24\\text{ h/day}$ in Degree-Day Heating Energy:** Heating loss coefficient $(\\sum AU + \\tfrac{1}{3}NV)$ has units $\\text{W/K}$, so multiplying by $\\text{K}\\cdot\\text{days}$ requires $\\times 24\\text{ h/day}$ to get Watt-hours.",
          zh: "**陷阱三 — 建築度日能耗漏乘 $24\\text{ 小時}$：** 熱損係數單位為 $\\text{W/K}$，乘上「度日（$\\text{K}\\cdot\\text{day}$）」後務必再乘 $24\\text{ h/day}$ 才是 $\\text{Wh}$。"
        }
      ]
    }
  ],
  practicePaper: {
    title: "PHYS 1003 Final Examination — Full Practice Paper (120 Marks)",
    durationMinutes: 100,
    totalMarks: 120,
    instructions:
      "Closed book. Non-programmable scientific calculators are allowed. Time structure: Section A (50 minutes, 35 MCQs × 2 marks = 70 marks), followed by a 10-minute intermission, then Section B (50 minutes, 4 structured multi-part problems = 50 marks). Total exam marks: 120. No negative marking in Section A: if your answer is wrong, you will not get any mark, but no marks will be deducted.",
    usefulInfo: [
      "$g = 9.81\\text{ m/s}^2$",
      "$R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$",
      "$\\sigma = 5.67 \\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$",
      "$c = 3.00 \\times 10^8\\text{ m/s}$",
      "$1\\text{ kWh} = 3.6 \\times 10^6\\text{ J} = 3.6\\text{ MJ}$",
      "$1\\text{ toe} = 4.2 \\times 10^{10}\\text{ J} = 42\\text{ GJ}$",
      "$1\\text{ BTU} = 1055\\text{ J}$, $1\\text{ hp} = 746\\text{ W}$",
      "$1\\text{ eV} = 1.602 \\times 10^{-19}\\text{ J}$, $1\\text{ u} = 931.5\\text{ MeV}/c^2$",
      "$N_A = 6.022 \\times 10^{23}\\text{ mol}^{-1}$",
      "$T(\\text{K}) = t(^\\circ\\text{C}) + 273.15$"
    ],
    mcqMarks: 70,
    mcqSection: {
      title: "Section A: Multiple-Choice Questions (50 minutes | 35 × 2 = 70 marks)",
      instructions: "Choose the single best option (A–E) for each question. There is NO penalty for guessing.",
      marksPerQuestion: 2,
      questions: [
        {
          id: "p1003-mcq-01",
          number: 1,
          topic: "L01 Energy Units & Conversion",
          stem: "A factory consumes $2.5\\text{ toe}$ (tonnes of oil equivalent) of primary energy ($1\\text{ toe} = 42\\text{ GJ}$). How much energy is this in $\\text{kWh}$?",
          options: [
            "$1.05 \\times 10^4\\text{ kWh}$",
            "$2.10 \\times 10^4\\text{ kWh}$",
            "$2.92 \\times 10^4\\text{ kWh}$",
            "$3.78 \\times 10^4\\text{ kWh}$",
            "$1.05 \\times 10^5\\text{ kWh}$"
          ],
          correctIndex: 2,
          explanation: "$E = 2.5 \\times 42\\times 10^9\\text{ J} = 1.05\\times 10^{11}\\text{ J}$. Dividing by $1\\text{ kWh} = 3.6\\times 10^6\\text{ J}$ gives $E = 1.05\\times 10^{11} / (3.6\\times 10^6) = 2.917\\times 10^4\\text{ kWh}$."
        },
        {
          id: "p1003-mcq-02",
          number: 2,
          topic: "L01 Exponential Growth & Doubling Time",
          stem: "If a developing region's electricity consumption grows steadily at $3.5\\%$ per year, approximately how many years will it take for demand to double?",
          options: [
            "$14\\text{ years}$",
            "$20\\text{ years}$",
            "$28\\text{ years}$",
            "$35\\text{ years}$",
            "$70\\text{ years}$"
          ],
          correctIndex: 1,
          explanation: "Using the Rule of $70$: doubling time $t_d \\approx \\frac{\\ln 2}{r} \\approx \\frac{70}{3.5} = 20\\text{ years}$ (exact: $\\ln 2 / \\ln(1.035) = 20.15\\text{ yr}$)."
        },
        {
          id: "p1003-mcq-03",
          number: 3,
          topic: "L02 Fossil Fuel Stoichiometry",
          stem: "Per gigajoule of thermal energy released ($\\text{g CO}_2/\\text{MJ}_\\text{th}$), why does natural gas ($\\text{CH}_4$) emit significantly less $\\text{CO}_2$ than coal or crude oil?",
          options: [
            "Natural gas burns at a lower flame temperature that decomposes $\\text{CO}_2$ into $\\text{O}_2$.",
            "Natural gas contains nitrogen impurities that absorb carbon atoms during combustion.",
            "Coal combustion requires twice as much oxygen per mole of carbon as methane.",
            "Methane has a high hydrogen-to-carbon ratio, so hydrogen oxidation releases energy as $\\text{H}_2\\text{O}$ without forming $\\text{CO}_2$.",
            "Natural gas is captured from biogenic photosynthesis within the last century."
          ],
          correctIndex: 3,
          explanation: "In $\\text{CH}_4 + 2\\text{O}_2 \\to \\text{CO}_2 + 2\\text{H}_2\\text{O}$, oxidizing four H atoms to $\\text{H}_2\\text{O}$ supplies a large share of the heat without carbon emissions ($\\sim 56\\text{ g CO}_2/\\text{MJ}$ vs. $\\sim 92\\text{ g CO}_2/\\text{MJ}$ for coal)."
        },
        {
          id: "p1003-mcq-04",
          number: 4,
          topic: "L02 Horsepower & Efficiency",
          stem: "A $120\\text{ hp}$ diesel generator ($1\\text{ hp} = 746\\text{ W}$) delivers full mechanical shaft power for $5.0\\text{ h}$ at an engine efficiency of $30\\%$. How much chemical fuel energy (in $\\text{MJ}$) is consumed?",
          options: [
            "$5371\\text{ MJ}$",
            "$1611\\text{ MJ}$",
            "$3223\\text{ MJ}$",
            "$4476\\text{ MJ}$",
            "$8952\\text{ MJ}$"
          ],
          correctIndex: 0,
          explanation: "$P_\\text{mech} = 120 \\times 746 = 89{,}520\\text{ W}$. Over $5\\text{ h} = 18{,}000\\text{ s}$, $E_\\text{mech} = 89{,}520\\times 18{,}000 = 1.6114\\times 10^9\\text{ J} = 1611.4\\text{ MJ}$. Fuel energy $E_\\text{fuel} = 1611.4 / 0.30 = 5371\\text{ MJ}$."
        },
        {
          id: "p1003-mcq-05",
          number: 5,
          topic: "L03 Sensible & Latent Heat",
          stem: "How much heat is required to warm $2.0\\text{ kg}$ of ice from $-10^\\circ\\text{C}$ to liquid water at $+20^\\circ\\text{C}$? ($c_\\text{ice} = 2100\\text{ J/(kg}\\cdot\\text{K)}$, $L_f = 3.34\\times 10^5\\text{ J/kg}$, $c_w = 4186\\text{ J/(kg}\\cdot\\text{K)}$)",
          options: [
            "$209.4\\text{ kJ}$",
            "$438.7\\text{ kJ}$",
            "$668.0\\text{ kJ}$",
            "$793.4\\text{ kJ}$",
            "$877.4\\text{ kJ}$"
          ],
          correctIndex: 4,
          explanation: "$Q = m(c_\\text{ice}\\Delta T_1 + L_f + c_w\\Delta T_2) = 2.0(2100\\times 10 + 334{,}000 + 4186\\times 20) = 2.0(21{,}000 + 334{,}000 + 83{,}720) = 877{,}440\\text{ J} = 877.4\\text{ kJ}$."
        },
        {
          id: "p1003-mcq-06",
          number: 6,
          topic: "L04 Thermal Conduction & U-Value",
          stem: "A $12\\text{ m}^2$ double-glazed office window has overall heat transfer coefficient $U = 1.8\\text{ W/(m}^2\\cdot\\text{K)}$ separating a $24^\\circ\\text{C}$ interior from $4^\\circ\\text{C}$ outdoor air. What is the steady-state conductive heat loss rate?",
          options: [
            "$216\\text{ W}$",
            "$432\\text{ W}$",
            "$518\\text{ W}$",
            "$648\\text{ W}$",
            "$864\\text{ W}$"
          ],
          correctIndex: 1,
          explanation: "$P = A\\cdot U\\cdot\\Delta T = 12\\times 1.8\\times (24 - 4) = 21.6\\times 20 = 432\\text{ W}$."
        },
        {
          id: "p1003-mcq-07",
          number: 7,
          topic: "L05 First Law & Isothermal Process",
          stem: "During a reversible isothermal expansion of an ideal gas at $300\\text{ K}$, the gas absorbs $1200\\text{ J}$ of heat from its surroundings. Which statement correctly gives $\\Delta U$ and the work done **by** the gas ($W_\\text{by}$)?",
          options: [
            "$\\Delta U = +1200\\text{ J}$, $W_\\text{by} = 0\\text{ J}$",
            "$\\Delta U = +600\\text{ J}$, $W_\\text{by} = +600\\text{ J}$",
            "$\\Delta U = 0\\text{ J}$, $W_\\text{by} = +1200\\text{ J}$",
            "$\\Delta U = 0\\text{ J}$, $W_\\text{by} = -1200\\text{ J}$",
            "$\\Delta U = -1200\\text{ J}$, $W_\\text{by} = +2400\\text{ J}$"
          ],
          correctIndex: 2,
          explanation: "For an ideal gas, internal energy depends solely on temperature, so $\\Delta T = 0 \\implies \\Delta U = 0$. By the First Law ($\\Delta U = Q - W_\\text{by}$), $W_\\text{by} = Q = +1200\\text{ J}$."
        },
        {
          id: "p1003-mcq-08",
          number: 8,
          topic: "L06 Isochoric Heating",
          stem: "One mole ($n = 1.00\\text{ mol}$) of a monatomic ideal gas ($C_V = \\tfrac{3}{2}R$) is heated at constant volume from $300\\text{ K}$ to $500\\text{ K}$. How much heat is absorbed by the gas?",
          options: [
            "$2494\\text{ J}$",
            "$1663\\text{ J}$",
            "$3326\\text{ J}$",
            "$4157\\text{ J}$",
            "$4988\\text{ J}$"
          ],
          correctIndex: 0,
          explanation: "At constant volume, $W = 0$, so $Q = \\Delta U = n C_V \\Delta T = 1.00 \\times 1.5 \\times 8.314 \\times (500 - 300) = 2494.2\\text{ J}$."
        },
        {
          id: "p1003-mcq-09",
          number: 9,
          topic: "L07 Entropy & Irreversibility",
          stem: "If $600\\text{ J}$ of heat flows spontaneously by conduction from a hot copper block at $600\\text{ K}$ to a cold block at $300\\text{ K}$, what is the net entropy change $\\Delta S_\\text{net}$ of the two-block system?",
          options: [
            "$-1.0\\text{ J/K}$",
            "$0\\text{ J/K}$",
            "$+0.5\\text{ J/K}$",
            "$+1.0\\text{ J/K}$",
            "$+3.0\\text{ J/K}$"
          ],
          correctIndex: 3,
          explanation: "$\\Delta S_\\text{net} = -\\frac{Q}{T_H} + \\frac{Q}{T_C} = -\\frac{600}{600} + \\frac{600}{300} = -1.0 + 2.0 = +1.0\\text{ J/K} > 0$."
        },
        {
          id: "p1003-mcq-10",
          number: 10,
          topic: "L07 Heat Engine Output & Efficiency",
          stem: "A cyclic heat engine absorbs $800\\text{ J}$ from a hot reservoir and rejects $520\\text{ J}$ to a cold sink during every cycle. If it runs at $10\\text{ cycles/s}$, what are its mechanical power output and thermal efficiency?",
          options: [
            "$280\\text{ W}$ and $35\\%$",
            "$2800\\text{ W}$ and $28\\%$",
            "$2800\\text{ W}$ and $35\\%$",
            "$5200\\text{ W}$ and $65\\%$",
            "$8000\\text{ W}$ and $54\\%$"
          ],
          correctIndex: 2,
          explanation: "Work per cycle $W = Q_H - Q_C = 800 - 520 = 280\\text{ J}$. At $10\\text{ Hz}$, $P = 280\\times 10 = 2800\\text{ W}$, and $\\eta = 280/800 = 0.35 = 35\\%$."
        },
        {
          id: "p1003-mcq-11",
          number: 11,
          topic: "L08 Refrigerator Energy Balance",
          stem: "A commercial refrigerator with $\\text{COP}_R = 3.5$ extracts $700\\text{ J}$ of heat each second from its cold compartment. How much heat is rejected into the room each second?",
          options: [
            "$200\\text{ J/s}$",
            "$500\\text{ J/s}$",
            "$700\\text{ J/s}$",
            "$840\\text{ J/s}$",
            "$900\\text{ J/s}$"
          ],
          correctIndex: 4,
          explanation: "Input compressor power $\\dot{W} = \\dot{Q}_C / \\text{COP}_R = 700 / 3.5 = 200\\text{ J/s}$. Heat rejected $\\dot{Q}_H = \\dot{Q}_C + \\dot{W} = 700 + 200 = 900\\text{ J/s}$."
        },
        {
          id: "p1003-mcq-12",
          number: 12,
          topic: "L08 Heat Pump Advantage",
          stem: "A heat pump maintains an indoor room at $27^\\circ\\text{C}$ ($300\\text{ K}$) when outdoor air is $-3^\\circ\\text{C}$ ($270\\text{ K}$), operating at $40\\%$ of its Carnot $\\text{COP}_{HP}$. Compared with a $100\\%$-efficient electric resistance heater delivering the same indoor heat, what percentage of electricity does the heat pump save?",
          options: [
            "$40\\%$",
            "$75\\%$",
            "$60\\%$",
            "$80\\%$",
            "$90\\%$"
          ],
          correctIndex: 1,
          explanation: "$\\text{COP}_{HP,\\max} = \\frac{300}{300 - 270} = 10$. Actual $\\text{COP}_{HP} = 0.40\\times 10 = 4.0$, so it uses $1/4 = 25\\%$ as much electricity, saving $75\\%$."
        },
        {
          id: "p1003-mcq-13",
          number: 13,
          topic: "L09 Aerodynamic Drag Reduction",
          stem: "A racing cyclist crouches to cut frontal area $A$ by $20\\%$ and installs an aerodynamic helmet that reduces drag coefficient $C_d$ by $10\\%$, while maintaining the same speed $v$. By what percentage does aerodynamic drag power drop?",
          options: [
            "$18\\%$",
            "$22\\%$",
            "$28\\%$",
            "$30\\%$",
            "$32\\%$"
          ],
          correctIndex: 2,
          explanation: "Since $P_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^3$, the new ratio is $0.90 \\times 0.80 = 0.72$, corresponding to a $28\\%$ reduction."
        },
        {
          id: "p1003-mcq-14",
          number: 14,
          topic: "L09 Grade Climbing Power",
          stem: "A $1200\\text{ kg}$ car climbs a steady $5.0\\%$ upward slope ($\\sin\\theta = 0.050$) at constant speed $20.0\\text{ m/s}$ while facing combined rolling and air resistance of $400\\text{ N}$. What mechanical power is required at the wheels?",
          options: [
            "$8.00\\text{ kW}$",
            "$11.8\\text{ kW}$",
            "$15.8\\text{ kW}$",
            "$19.8\\text{ kW}$",
            "$23.5\\text{ kW}$"
          ],
          correctIndex: 3,
          explanation: "$F_\\text{grade} = mg\\sin\\theta = 1200\\times 9.81\\times 0.050 = 588.6\\text{ N}$. Total force $F = 588.6 + 400 = 988.6\\text{ N}$, so $P = Fv = 988.6\\times 20.0 = 19{,}772\\text{ W} \\approx 19.8\\text{ kW}$."
        },
        {
          id: "p1003-mcq-15",
          number: 15,
          topic: "L10 Regenerative Braking",
          stem: "A $1500\\text{ kg}$ electric vehicle slows from $25.0\\text{ m/s}$ to a complete stop, recovering $65\\%$ of its kinetic energy into the battery. How much energy (in $\\text{Wh}$) is stored?",
          options: [
            "$84.6\\text{ Wh}$",
            "$130.2\\text{ Wh}$",
            "$169.3\\text{ Wh}$",
            "$304.7\\text{ Wh}$",
            "$468.8\\text{ Wh}$"
          ],
          correctIndex: 0,
          explanation: "$K = \\tfrac{1}{2}(1500)(25.0)^2 = 468{,}750\\text{ J}$. Recovered energy $= 0.65\\times 468{,}750 = 304{,}687.5\\text{ J}$. Dividing by $3600\\text{ J/Wh}$ gives $84.64\\text{ Wh}$."
        },
        {
          id: "p1003-mcq-16",
          number: 16,
          topic: "L10 Hydrogen Fuel Cell",
          stem: "Inside a hydrogen proton-exchange membrane (PEM) fuel cell, which charge carrier migrates across the polymer electrolyte membrane from anode to cathode, and what is the direct exhaust product?",
          options: [
            "Electrons ($e^-$); carbon dioxide ($\\text{CO}_2$)",
            "Hydrogen ions / protons ($\\text{H}^+$); liquid water ($\\text{H}_2\\text{O}$)",
            "Oxygen anions ($\\text{O}^{2-}$); hydrogen peroxide ($\\text{H}_2\\text{O}_2$)",
            "Lithium ions ($\\text{Li}^+$); nitrogen oxides ($\\text{NO}_x$)",
            "Hydroxide ions ($\\text{OH}^-$); methane ($\\text{CH}_4$)"
          ],
          correctIndex: 1,
          explanation: "At the anode $\\text{H}_2 \\to 2\\text{H}^+ + 2e^-$; protons cross the PEM internally while electrons power the external circuit, recombining with $\\text{O}_2$ at the cathode to exhaust pure $\\text{H}_2\\text{O}$."
        },
        {
          id: "p1003-mcq-17",
          number: 17,
          topic: "L11 Ideal Transformer & AC Load",
          stem: "An ideal step-down transformer converts $11\\text{ kV}_\\text{rms}$ to $220\\text{ V}_\\text{rms}$ to feed a $44\\text{ kW}$ purely resistive building load. What are the turns ratio ($N_1:N_2$) and primary current $I_1$?",
          options: [
            "$50:1$ and $200\\text{ A}$",
            "$20:1$ and $4.0\\text{ A}$",
            "$100:1$ and $2.0\\text{ A}$",
            "$50:1$ and $2.0\\text{ A}$",
            "$50:1$ and $4.0\\text{ A}$"
          ],
          correctIndex: 4,
          explanation: "$N_1/N_2 = V_1/V_2 = 11{,}000/220 = 50:1$. By power conservation $V_1 I_1 = P$, so $I_1 = 44{,}000 / 11{,}000 = 4.0\\text{ A}$."
        },
        {
          id: "p1003-mcq-18",
          number: 18,
          topic: "L11 Grid Load Factor",
          stem: "A town records a peak demand of $80\\text{ MW}$ and consumes $4.2048 \\times 10^8\\text{ kWh}$ of electricity over a $365\\text{-day}$ year ($8760\\text{ h}$). What is the grid's annual load factor?",
          options: [
            "$48\\%$",
            "$52\\%$",
            "$60\\%$",
            "$68\\%$",
            "$75\\%$"
          ],
          correctIndex: 2,
          explanation: "$P_\\text{avg} = \\frac{4.2048\\times 10^5\\text{ MWh}}{8760\\text{ h}} = 48.0\\text{ MW}$. Load factor $\\text{LF} = \\frac{P_\\text{avg}}{P_\\text{peak}} = \\frac{48.0}{80.0} = 0.60 = 60\\%$."
        },
        {
          id: "p1003-mcq-19",
          number: 19,
          topic: "L12 Generation Fuel Mix & CO2",
          stem: "An electric utility generates $60\\%$ of its electricity from natural gas ($400\\text{ g CO}_2/\\text{kWh}$), $25\\%$ from nuclear ($0\\text{ g CO}_2/\\text{kWh}$ operational), and $15\\%$ from coal ($900\\text{ g CO}_2/\\text{kWh}$). What is its weighted grid emission intensity?",
          options: [
            "$325\\text{ g CO}_2/\\text{kWh}$",
            "$375\\text{ g CO}_2/\\text{kWh}$",
            "$433\\text{ g CO}_2/\\text{kWh}$",
            "$495\\text{ g CO}_2/\\text{kWh}$",
            "$650\\text{ g CO}_2/\\text{kWh}$"
          ],
          correctIndex: 1,
          explanation: "Weighted emission $= 0.60(400) + 0.25(0) + 0.15(900) = 240 + 0 + 135 = 375\\text{ g CO}_2/\\text{kWh}$."
        },
        {
          id: "p1003-mcq-20",
          number: 20,
          topic: "L12 Pumped-Storage Hydro",
          stem: "A pumped-hydro storage station with effective head $H = 200\\text{ m}$ discharges $3.6 \\times 10^5\\text{ m}^3$ of water through turbines of efficiency $85\\%$. How much electricity (in $\\text{MWh}$) is generated?",
          options: [
            "$98.1\\text{ MWh}$",
            "$138.9\\text{ MWh}$",
            "$150.0\\text{ MWh}$",
            "$166.8\\text{ MWh}$",
            "$196.2\\text{ MWh}$"
          ],
          correctIndex: 3,
          explanation: "$E_\\text{e} = \\eta \\rho V g H = 0.85 \\times 1000 \\times 3.6\\times 10^5 \\times 9.81 \\times 200 = 6.0037\\times 10^{11}\\text{ J}$. Dividing by $3.6\\times 10^9\\text{ J/MWh}$ yields $166.8\\text{ MWh}$."
        },
        {
          id: "p1003-mcq-21",
          number: 21,
          topic: "L13 Wind Turbine Scaling",
          stem: "Turbine B has identical efficiency $C_p$ to Turbine A, but its rotor blades are $1.5\\times$ longer and it operates in wind $1.2\\times$ faster. What is the power ratio $P_B / P_A$?",
          options: [
            "$1.80$",
            "$2.70$",
            "$3.89$",
            "$4.32$",
            "$5.06$"
          ],
          correctIndex: 2,
          explanation: "Since $P \\propto r^2 v^3$, $P_B / P_A = (1.5)^2 \\times (1.2)^3 = 2.25 \\times 1.728 = 3.888 \\approx 3.89$."
        },
        {
          id: "p1003-mcq-22",
          number: 22,
          topic: "L14 Solar PV Sizing",
          stem: "A rooftop solar PV array with $20\\%$ conversion efficiency receives an annual average solar insolation of $4.5\\text{ kWh/(m}^2\\cdot\\text{day)}$. What panel area is required to produce $9855\\text{ kWh}$ in a $365\\text{-day}$ year?",
          options: [
            "$30.0\\text{ m}^2$",
            "$20.0\\text{ m}^2$",
            "$45.0\\text{ m}^2$",
            "$60.0\\text{ m}^2$",
            "$150\\text{ m}^2$"
          ],
          correctIndex: 0,
          explanation: "Annual insolation $= 4.5 \\times 365 = 1642.5\\text{ kWh/m}^2$. Annual electricity per $\\text{m}^2 = 0.20 \\times 1642.5 = 328.5\\text{ kWh/m}^2$. Required area $= 9855 / 328.5 = 30.0\\text{ m}^2$."
        },
        {
          id: "p1003-mcq-23",
          number: 23,
          topic: "L15 Tidal & Geothermal Renewables",
          stem: "Why can grid operators forecast tidal power generation accurately years in advance, unlike wind or solar PV?",
          options: [
            "Ocean water has higher heat capacity than air, keeping turbine temperatures constant.",
            "Tidal currents reverse direction every hour, cancelling seasonal variation.",
            "Deep geothermal vents stabilize coastal sea levels throughout the year.",
            "Tidal turbines exceed the Betz limit because water is incompressible.",
            "Tides are driven deterministically by well-known lunar and solar gravitational orbits rather than chaotic weather."
          ],
          correctIndex: 4,
          explanation: "Astronomical tides are governed deterministically by Moon–Earth–Sun orbital mechanics, making tidal heights and currents predictable decades ahead."
        },
        {
          id: "p1003-mcq-24",
          number: 24,
          topic: "L16 Mass Defect & E = mc^2",
          stem: "A nuclear reaction converts a mass defect of $\\Delta m = 0.020\\text{ u}$ per event into energy ($1\\text{ u} = 931.5\\text{ MeV}/c^2$). Approximately how much energy is released per mole of reactions?",
          options: [
            "$18.6\\text{ MJ/mol}$",
            "$1.80\\text{ TJ/mol}$",
            "$18.6\\text{ GJ/mol}$",
            "$8.99\\text{ TJ/mol}$",
            "$1.80\\text{ PJ/mol}$"
          ],
          correctIndex: 1,
          explanation: "$E_\\text{event} = 0.020\\times 931.5 = 18.63\\text{ MeV} = 2.985\\times 10^{-12}\\text{ J}$. Per mole: $2.985\\times 10^{-12} \\times 6.022\\times 10^{23} = 1.797\\times 10^{12}\\text{ J/mol} \\approx 1.80\\text{ TJ/mol}$."
        },
        {
          id: "p1003-mcq-25",
          number: 25,
          topic: "L16 Radioactive Decay & Half-Life",
          stem: "A medical isotope ($^{99\\text{m}}\\text{Tc}$) has half-life $t_{1/2} = 6.0\\text{ h}$. What percentage of the initial nuclei remains after $24\\text{ h}$, and what is its decay constant $\\lambda$?",
          options: [
            "$12.5\\%$ and $0.1155\\text{ h}^{-1}$",
            "$6.25\\%$ and $0.1667\\text{ h}^{-1}$",
            "$3.13\\%$ and $0.1155\\text{ h}^{-1}$",
            "$6.25\\%$ and $0.1155\\text{ h}^{-1}$",
            "$25.0\\%$ and $0.2310\\text{ h}^{-1}$"
          ],
          correctIndex: 3,
          explanation: "After $24/6 = 4$ half-lives, $(1/2)^4 = 1/16 = 6.25\\%$ remains. Decay constant $\\lambda = \\ln 2 / 6.0 = 0.6931 / 6.0 = 0.1155\\text{ h}^{-1}$."
        },
        {
          id: "p1003-mcq-26",
          number: 26,
          topic: "L17 Fast-Breeder Reactors",
          stem: "What distinguishes a fast-breeder nuclear reactor from a conventional pressurized-water reactor (PWR)?",
          options: [
            "It uses heavy water ($\\text{D}_2\\text{O}$) to slow neutrons below thermal energy.",
            "It fuses deuterium and tritium inside a magnetic tokamak chamber.",
            "It omits a neutron moderator so fast neutrons convert fertile $^{238}\\text{U}$ into fissile $^{239}\\text{Pu}$, breeding more fuel than consumed.",
            "It burns natural coal alongside uranium pellets to raise steam superheat.",
            "It prevents all radioactive fission products from forming."
          ],
          correctIndex: 2,
          explanation: "Without a moderator, un-thermalized fast neutrons drive capture in abundant $^{238}\\text{U}$ to breed fissile $^{239}\\text{Pu}$, dramatically extending uranium utilization."
        },
        {
          id: "p1003-mcq-27",
          number: 27,
          topic: "L17 D-T Nuclear Fusion",
          stem: "In the fusion reaction $\\text{D} + \\text{T} \\to {}^4\\text{He} + n + 17.6\\text{ MeV}$, why are temperatures above $10^8\\text{ K}$ required, and how is the $17.6\\text{ MeV}$ shared between the products?",
          options: [
            "High thermal energy overcomes Coulomb repulsion; the neutron carries $14.1\\text{ MeV}$ ($4/5$) and $^4\\text{He}$ carries $3.5\\text{ MeV}$ ($1/5$).",
            "High temperature slows down neutrons; $^4\\text{He}$ carries $14.1\\text{ MeV}$ and the neutron carries $3.5\\text{ MeV}$.",
            "High temperature ionizes the tokamak wall; both products split energy equally at $8.8\\text{ MeV}$ each.",
            "High temperature creates a fission chain reaction; all $17.6\\text{ MeV}$ escapes as gamma rays.",
            "High temperature lowers the strong nuclear force; $^4\\text{He}$ carries all $17.6\\text{ MeV}$."
          ],
          correctIndex: 0,
          explanation: "Protons repel electrostatically via the Coulomb barrier until nuclei get within $\\sim 10^{-15}\\text{ m}$. By momentum conservation ($m_\\alpha \\approx 4 m_n$), kinetic energy splits inversely with mass: $4/5 \\times 17.6 = 14.1\\text{ MeV}$ to $n$ and $3.5\\text{ MeV}$ to $^4\\text{He}$."
        },
        {
          id: "p1003-mcq-28",
          number: 28,
          topic: "L18 Lighting Physics & Cost",
          stem: "Replacing a $12\\text{ lm/W}$ incandescent bulb with a $120\\text{ lm/W}$ phosphor-converted white LED that delivers the same $1200\\text{ lumens}$ for $2000\\text{ hours}$ at HK\\$1.20/kWh saves how much in electricity cost?",
          options: [
            "HK\\$24.00",
            "HK\\$108.00",
            "HK\\$180.00",
            "HK\\$240.00",
            "HK\\$216.00"
          ],
          correctIndex: 4,
          explanation: "Incandescent power $= 1200/12 = 100\\text{ W}$; LED power $= 1200/120 = 10\\text{ W}$. Power saved $= 90\\text{ W} = 0.090\\text{ kW}$. Energy saved $= 0.090\\times 2000 = 180\\text{ kWh}$, saving $180\\times 1.20 =$ HK\\$216.00."
        },
        {
          id: "p1003-mcq-29",
          number: 29,
          topic: "L19 Building Heat Loss & Degree-Days",
          stem: "An apartment has fabric conductance $\\sum AU = 120\\text{ W/K}$ and ventilation rate $N = 0.50\\text{ h}^{-1}$ across interior volume $V = 180\\text{ m}^3$ (ventilation coefficient $\\tfrac{1}{3}NV = 30\\text{ W/K}$). Over a winter with $TD = 400\\text{ K}\\cdot\\text{days}$, what is the total heating energy required?",
          options: [
            "$1152\\text{ kWh}$",
            "$1440\\text{ kWh}$",
            "$1200\\text{ kWh}$",
            "$2880\\text{ kWh}$",
            "$60.0\\text{ kWh}$"
          ],
          correctIndex: 1,
          explanation: "Total loss rate per Kelvin $= 120 + 30 = 150\\text{ W/K}$. Seasonal energy $= 150\\text{ W/K}\\times 400\\text{ K}\\cdot\\text{day}\\times 24\\text{ h/day} = 1{,}440{,}000\\text{ Wh} = 1440\\text{ kWh}$."
        },
        {
          id: "p1003-mcq-30",
          number: 30,
          topic: "L19 Embodied Energy (RPUD)",
          stem: "In RPUD lifecycle energy analysis, why does embodied energy (Raw + Production) account for $\\sim 75\\%$ of a smartphone's lifetime energy ($\\sim 2.5\\times 10^8\\text{ J}$) versus only $\\sim 17\\%$ for a petrol car?",
          options: [
            "Smartphones are incinerated after disposal, releasing negative embodied energy.",
            "Petrol cars use only recycled steel with zero production energy.",
            "High-purity microchip fabrication is energy-intensive while smartphone Use-phase charging consumes tiny power, whereas cars burn vast fuel during Use.",
            "Battery charging electricity is excluded from RPUD Use-phase calculations.",
            "Smartphones have a longer operational lifespan than automobiles."
          ],
          correctIndex: 2,
          explanation: "Semiconductor wafer fabrication demands substantial manufacturing energy while daily phone charging uses only a few $\\text{kWh/year}$; conversely, cars consume huge amounts of fuel over $150{,}000+\\text{ km}$ of Use."
        },
        {
          id: "p1003-mcq-31",
          number: 31,
          topic: "L21 Air Pollutants & Acid Rain",
          stem: "Which option correctly identifies (i) a **secondary** photochemical pollutant formed in sunlight from $\\text{NO}_x$ and $\\text{VOCs}$, and (ii) the two main primary gases responsible for lowering rain $\\text{pH}$ from $\\sim 5.6$ to $\\sim 4.2$?",
          options: [
            "(i) Carbon monoxide ($\\text{CO}$); (ii) $\\text{CH}_4$ and $\\text{O}_3$",
            "(i) Sulfur dioxide ($\\text{SO}_2$); (ii) $\\text{CO}_2$ and $\\text{CO}$",
            "(i) Lead particulates; (ii) $\\text{CFCs}$ and $\\text{N}_2\\text{O}$",
            "(i) Ground-level ozone ($\\text{O}_3$); (ii) $\\text{SO}_2$ and $\\text{NO}_2$",
            "(i) Nitrogen gas ($\\text{N}_2$); (ii) $\\text{H}_2\\text{S}$ and $\\text{NH}_3$"
          ],
          correctIndex: 3,
          explanation: "Tropospheric ozone ($\\text{O}_3$) is not emitted directly from tailpipes; it forms photochemically from $\\text{NO}_x + \\text{VOCs} + h\\nu$. Acid rain arises when $\\text{SO}_2$ and $\\text{NO}_2$ oxidize into $\\text{H}_2\\text{SO}_4$ and $\\text{HNO}_3$."
        },
        {
          id: "p1003-mcq-32",
          number: 32,
          topic: "L21 Temperature Inversion",
          stem: "During a winter temperature inversion over Hong Kong or a valley city, why do ground-level $\\text{PM}_{2.5}$ concentrations rise sharply?",
          options: [
            "A warm air layer aloft caps cooler surface air, suppressing vertical buoyancy and trapping emissions near the ground.",
            "Cold air at high altitude sinks rapidly and accelerates chemical formation of $\\text{PM}_{2.5}$.",
            "Higher humidity increases solar intensity, doubling vehicle tailpipe exhaust.",
            "Earth's rotation reverses local sea breezes toward the city center.",
            "Lower surface pressure expands pollutants into the stratosphere."
          ],
          correctIndex: 0,
          explanation: "Normally temperature decreases with altitude so warm exhaust rises. Under an inversion ($dT/dz > 0$), rising cooler polluted air becomes denser than the warm lid above and sinks back, trapping smog."
        },
        {
          id: "p1003-mcq-33",
          number: 33,
          topic: "L22 Albedo & Equilibrium Temperature",
          stem: "If an airless planet's surface albedo doubles from $\\alpha = 0.20$ to $\\alpha = 0.60$ (triple reflectivity) at fixed solar irradiance $S_0$, by what factor does its bare-rock Kelvin temperature $T_E$ change?",
          options: [
            "$0.500$",
            "$0.841$",
            "$0.707$",
            "$0.894$",
            "$1.189$"
          ],
          correctIndex: 1,
          explanation: "$T_E \\propto (1-\\alpha)^{1/4}$, so $T_2/T_1 = \\left(\\frac{1-0.60}{1-0.20}\\right)^{1/4} = (0.50)^{1/4} = 0.8409 \\approx 0.841$."
        },
        {
          id: "p1003-mcq-34",
          number: 34,
          topic: "L22 Global Warming Potential (GWP)",
          stem: "Using 100-year GWP values ($\\text{CO}_2 = 1$, $\\text{CH}_4 = 25$, $\\text{N}_2\\text{O} = 300$), a farm emits $4.0\\text{ tonnes}$ of $\\text{CH}_4$ and $0.50\\text{ tonnes}$ of $\\text{N}_2\\text{O}$. What is its total emission in tonnes of $\\text{CO}_2$-equivalent ($\\text{t CO}_2\\text{e}$)?",
          options: [
            "$4.5\\text{ t CO}_2\\text{e}$",
            "$100\\text{ t CO}_2\\text{e}$",
            "$150\\text{ t CO}_2\\text{e}$",
            "$200\\text{ t CO}_2\\text{e}$",
            "$250\\text{ t CO}_2\\text{e}$"
          ],
          correctIndex: 4,
          explanation: "$\\text{CO}_2\\text{e} = (4.0 \\times 25) + (0.50 \\times 300) = 100 + 150 = 250\\text{ tonnes CO}_2\\text{e}$."
        },
        {
          id: "p1003-mcq-35",
          number: 35,
          topic: "L22 Ocean Acidification & Milankovitch",
          stem: "How does rising atmospheric $\\text{CO}_2$ alter surface ocean chemistry, and which astronomical Milankovitch cycle matches the $\\sim 100{,}000\\text{-year}$ glacial-interglacial rhythm?",
          options: [
            "Ocean pH increases via carbonate precipitation; axial precession ($\\sim 23\\text{ kyr}$).",
            "Ocean pH decreases via sulfuric acid; axial tilt / obliquity ($\\sim 41\\text{ kyr}$).",
            "Ocean pH decreases as dissolved $\\text{CO}_2$ forms carbonic acid ($\\text{H}_2\\text{CO}_3$); orbital eccentricity ($\\sim 100\\text{ kyr}$).",
            "Ocean pH stays constant due to salt buffering; lunar nodal cycle ($18.6\\text{ yr}$).",
            "Ocean salinity doubles; solar sunspot cycle ($11\\text{ yr}$)."
          ],
          correctIndex: 2,
          explanation: "Dissolved $\\text{CO}_2 + \\text{H}_2\\text{O} \\rightleftharpoons \\text{H}_2\\text{CO}_3 \\rightleftharpoons \\text{H}^+ + \\text{HCO}_3^-$ raises $[\\text{H}^+]$ (lowering pH). Late-Quaternary ice ages pace primarily with the $\\sim 100{,}000\\text{-year}$ orbital eccentricity cycle."
        }
      ]
    },
    questions: [
      {
        id: "p1003-q1",
        number: 1,
        title: "Thermodynamics: Four-Process Ideal-Gas Heat Engine & P-V Cycle",
        marks: 18,
        topic: "L05–L08 First & Second Laws, P-V Diagram, Carnot Efficiency",
        type: "graph",
        stem: "An experimental heat engine uses $n = 2.00\\text{ mol}$ of an ideal **monatomic** gas ($C_V = \\tfrac{3}{2}R$, $C_P = \\tfrac{5}{2}R$, $R = 8.314\\text{ J/(mol}\\cdot\\text{K)}$) operating in a closed clockwise rectangular cycle $A \\to B \\to C \\to D \\to A$ between two pressures $P_H = 4.00\\times 10^5\\text{ Pa}$, $P_L = 1.50\\times 10^5\\text{ Pa}$ and two volumes $V_1 = 0.020\\text{ m}^3$, $V_2 = 0.050\\text{ m}^3$: (1) $A \\to B$: Isobaric expansion at $P_H$ from $V_1$ to $V_2$; (2) $B \\to C$: Isochoric cooling at $V_2$ from $P_H$ to $P_L$; (3) $C \\to D$: Isobaric compression at $P_L$ from $V_2$ to $V_1$; (4) $D \\to A$: Isochoric heating at $V_1$ from $P_L$ to $P_H$.",
        diagramSvg: `<svg viewBox="0 0 540 240" width="540" height="240" role="img" aria-label="P-V coordinate grid for sketching the A-B-C-D-A thermal cycle" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-q1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#0f172a"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="540" height="240" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="75" y1="200" x2="485" y2="200" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-q1)"/>
  <line x1="75" y1="200" x2="75" y2="24" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-q1)"/>
  <text x="495" y="204" font-size="12" font-weight="700" fill="#0f172a">V (m^3)</text>
  <text x="20" y="30" font-size="12" font-weight="700" fill="#0f172a">P (10^5 Pa)</text>
  <line x1="75" y1="55" x2="460" y2="55" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="75" y1="148" x2="460" y2="148" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="175" y1="35" x2="175" y2="200" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4,4"/>
  <line x1="395" y1="35" x2="395" y2="200" stroke="#e2e8f0" stroke-width="1" stroke-dasharray="4,4"/>
  <text x="64" y="59" text-anchor="end" font-size="11" fill="#334155">4.00</text>
  <text x="64" y="152" text-anchor="end" font-size="11" fill="#334155">1.50</text>
  <text x="175" y="218" text-anchor="middle" font-size="11" fill="#334155">0.020</text>
  <text x="395" y="218" text-anchor="middle" font-size="11" fill="#334155">0.050</text>
  <circle cx="175" cy="55" r="3.5" fill="#94a3b8"/>
  <circle cx="395" cy="55" r="3.5" fill="#94a3b8"/>
  <circle cx="395" cy="148" r="3.5" fill="#94a3b8"/>
  <circle cx="175" cy="148" r="3.5" fill="#94a3b8"/>
  <text x="285" y="106" text-anchor="middle" font-size="11.5" font-style="italic" fill="#64748b">Sketch cycle A -&gt; B -&gt; C -&gt; D -&gt; A with direction arrows</text>
</svg>`,
        diagramCaption: {
          en: "Coordinate grid for Question 1(a). Plot states $A, B, C, D$ and indicate cycle direction and net work area.",
          zh: "題 1(a) 座標格網：請標出狀態 $A, B, C, D$、循環箭頭方向與淨功面積。"
        },
        sketchPrompt: "Sketch the complete P-V cycle A→B→C→D→A with arrows showing expansion/compression directions and shade the enclosed area representing W_net.",
        parts: [
          {
            label: "(a)",
            text: "Sketch the complete cycle $A \\to B \\to C \\to D \\to A$ on a $P$-$V$ diagram with labeled vertices, pressures, volumes, and cycle arrows, and calculate the four absolute temperatures $T_A, T_B, T_C, T_D$ in Kelvin.",
            marks: 4
          },
          {
            label: "(b)",
            text: "Calculate the work done **by** the gas ($W_\\text{by}$) along each of the four segments ($A\\to B, B\\to C, C\\to D, D\\to A$) and find the net work output $W_\\text{net}$ per cycle (verifying it against the enclosed geometric area).",
            marks: 4
          },
          {
            label: "(c)",
            text: "Calculate $\\Delta U$ and heat $Q$ for each of the four processes, clearly identifying total heat absorbed $Q_\\text{in}$ and total heat rejected $Q_\\text{out}$ per cycle.",
            marks: 5
          },
          {
            label: "(d)",
            text: "Determine (i) the actual thermal efficiency $\\eta$ of this cycle, (ii) the Carnot efficiency $\\eta_\\text{Carnot}$ between the cycle's lowest and highest temperatures ($T_{\\min}$ and $T_{\\max}$), and (iii) the mechanical power output if the engine runs at $20\\text{ cycles/s}$.",
            marks: 5
          }
        ],
        solution: {
          diagramSvg: `<svg viewBox="0 0 540 245" width="540" height="245" role="img" aria-label="Completed P-V cycle A-B-C-D-A showing clockwise net work" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-q1sol" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="540" height="245" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <line x1="75" y1="205" x2="485" y2="205" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-q1sol)"/>
  <line x1="75" y1="205" x2="75" y2="24" stroke="#0f172a" stroke-width="2" marker-end="url(#arr-p1003-q1sol)"/>
  <text x="492" y="209" font-size="12" font-weight="700" fill="#0f172a">V (m^3)</text>
  <text x="16" y="28" font-size="12" font-weight="700" fill="#0f172a">P (10^5 Pa)</text>
  <rect x="175" y="55" width="220" height="93" fill="#dbeafe" opacity="0.55"/>
  <line x1="175" y1="55" x2="390" y2="55" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr-p1003-q1sol)"/>
  <line x1="395" y1="55" x2="395" y2="143" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-p1003-q1sol)"/>
  <line x1="395" y1="148" x2="180" y2="148" stroke="#2563eb" stroke-width="2.6" marker-end="url(#arr-p1003-q1sol)"/>
  <line x1="175" y1="148" x2="175" y2="60" stroke="#dc2626" stroke-width="2.6" marker-end="url(#arr-p1003-q1sol)"/>
  <circle cx="175" cy="55" r="4.5" fill="#0f172a"/>
  <circle cx="395" cy="55" r="4.5" fill="#0f172a"/>
  <circle cx="395" cy="148" r="4.5" fill="#0f172a"/>
  <circle cx="175" cy="148" r="4.5" fill="#0f172a"/>
  <text x="150" y="45" font-size="11" font-weight="700" fill="#0f172a">A (481 K)</text>
  <text x="405" y="48" font-size="11" font-weight="700" fill="#0f172a">B (1203 K, T_max)</text>
  <text x="405" y="160" font-size="11" font-weight="700" fill="#0f172a">C (451 K)</text>
  <text x="108" y="162" font-size="11" font-weight="700" fill="#0f172a">D (180 K, T_min)</text>
  <text x="285" y="106" text-anchor="middle" font-size="12" font-weight="700" fill="#1e40af">W_net = +7.50 kJ</text>
  <text x="285" y="44" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Q_AB = +30.0 kJ</text>
  <text x="115" y="105" text-anchor="middle" font-size="10.5" font-weight="700" fill="#dc2626">Q_DA = +7.50 kJ</text>
  <text x="64" y="59" text-anchor="end" font-size="11" fill="#334155">4.00</text>
  <text x="64" y="152" text-anchor="end" font-size="11" fill="#334155">1.50</text>
  <text x="175" y="222" text-anchor="middle" font-size="11" fill="#334155">0.020</text>
  <text x="395" y="222" text-anchor="middle" font-size="11" fill="#334155">0.050</text>
</svg>`,
          diagramCaption: {
            en: "Solution Figure 1: Completed clockwise cycle $A \\to B \\to C \\to D \\to A$ showing heat absorption segments (red), cooling segments (blue), and enclosed net work $W_\\text{net} = +7.50\\text{ kJ}$.",
            zh: "解答圖 1：完整順時針循環 $A \\to B \\to C \\to D \\to A$（紅線為吸熱段、藍線為放熱段），矩形面積即為淨功 $W_\\text{net} = +7.50\\text{ kJ}$。"
          },
          steps: [
            "**(a) Diagram & State Temperatures [4 marks]:** Plot clockwise rectangle $(V_1,P_H) \\to (V_2,P_H) \\to (V_2,P_L) \\to (V_1,P_L) \\to (V_1,P_H)$ with arrows [+1]. Using $nR = 2.00\\times 8.314 = 16.628\\text{ J/K}$ and $T = PV/(nR)$: $T_A = \\frac{4.00\\times 10^5\\times 0.020}{16.628} = 481.1\\text{ K}$ [+0.5]; $T_B = \\frac{4.00\\times 10^5\\times 0.050}{16.628} = 1202.8\\text{ K}$ [+1]; $T_C = \\frac{1.50\\times 10^5\\times 0.050}{16.628} = 451.0\\text{ K}$ [+0.5]; $T_D = \\frac{1.50\\times 10^5\\times 0.020}{16.628} = 180.4\\text{ K}$ [+1].",
            "**(b) Work per Segment & Net Work [4 marks]:** $W_{AB} = P_H(V_2 - V_1) = 4.00\\times 10^5(0.030) = +12.00\\text{ kJ}$ [+1]; $W_{BC} = 0$ and $W_{DA} = 0$ (isochoric) [+1]; $W_{CD} = P_L(V_1 - V_2) = 1.50\\times 10^5(-0.030) = -4.50\\text{ kJ}$ [+1]. Net work $W_\\text{net} = 12.00 - 4.50 = +7.50\\text{ kJ}$, matching rectangle area $(4.00-1.50)\\times 10^5\\times 0.030 = +7.50\\text{ kJ}$ [+1].",
            "**(c) Internal Energy & Heat Flow [5 marks] — $A\\to B$ & $B\\to C$:** For a monatomic gas, $\\Delta U = \\tfrac{3}{2}\\Delta(PV)$ and $Q = \\Delta U + W_\\text{by}$. For $A\\to B$: $\\Delta U_{AB} = \\tfrac{3}{2}(12.00\\text{ kJ}) = +18.00\\text{ kJ}$, $Q_{AB} = 18.00 + 12.00 = +30.00\\text{ kJ}$ (absorbed) [+1.5]. For $B\\to C$: $\\Delta U_{BC} = \\tfrac{3}{2}(1.50-4.00)\\times 10^5(0.050) = -18.75\\text{ kJ}$, $Q_{BC} = -18.75\\text{ kJ}$ (rejected) [+1].",
            "**(c) Internal Energy & Heat Flow — $C\\to D$, $D\\to A$ & Totals:** For $C\\to D$: $\\Delta U_{CD} = \\tfrac{3}{2}(-4.50\\text{ kJ}) = -6.75\\text{ kJ}$, $Q_{CD} = -6.75 - 4.50 = -11.25\\text{ kJ}$ (rejected) [+1]. For $D\\to A$: $\\Delta U_{DA} = \\tfrac{3}{2}(4.00-1.50)\\times 10^5(0.020) = +7.50\\text{ kJ}$, $Q_{DA} = +7.50\\text{ kJ}$ (absorbed) [+0.5]. Total heat absorbed $Q_\\text{in} = Q_{AB} + Q_{DA} = 30.00 + 7.50 = 37.50\\text{ kJ}$; total rejected $Q_\\text{out} = 18.75 + 11.25 = 30.00\\text{ kJ}$ (check: $Q_\\text{in} - Q_\\text{out} = 7.50\\text{ kJ} = W_\\text{net}$, $\\Delta U_\\text{cycle} = 0$) [+1].",
            "**(d) Efficiency, Carnot Limit & Power [5 marks]:** (i) Actual thermal efficiency $\\eta = \\frac{W_\\text{net}}{Q_\\text{in}} = \\frac{7.50\\text{ kJ}}{37.50\\text{ kJ}} = 0.200 = 20.0\\%$ [+2]. (ii) Between $T_{\\min} = T_D = 180.42\\text{ K}$ and $T_{\\max} = T_B = 1202.79\\text{ K}$, $\\eta_\\text{Carnot} = 1 - \\frac{T_D}{T_B} = 1 - \\frac{180.42}{1202.79} = 1 - 0.150 = 0.850 = 85.0\\%$ [+2]. (iii) At $f = 20\\text{ cycles/s}$, mechanical power $P_\\text{mech} = f\\cdot W_\\text{net} = 20\\times 7.50\\text{ kJ/s} = 150\\text{ kW}$ [+1]."
          ],
          finalAnswer: "(a) $T_A=481\\text{ K}, T_B=1203\\text{ K}, T_C=451\\text{ K}, T_D=180\\text{ K}$; (b) $W_{AB}=+12.0\\text{ kJ}, W_{CD}=-4.50\\text{ kJ}, W_\\text{net}=+7.50\\text{ kJ}$; (c) $Q_\\text{in}=37.50\\text{ kJ}, Q_\\text{out}=30.00\\text{ kJ}$; (d) $\\eta=20.0\\%, \\eta_\\text{Carnot}=85.0\\%, P_\\text{mech}=150\\text{ kW}$."
        }
      },
      {
        id: "p1003-q2",
        number: 2,
        title: "Transportation Energy, Aerodynamics & EV vs. Diesel Comparison",
        marks: 10,
        topic: "L09–L10 Tractive Forces, Cubic Power Law & Drivetrain Economics",
        type: "written",
        stem: "A commercial delivery van of total mass $m = 2400\\text{ kg}$ has rolling resistance coefficient $C_{rr} = 0.014$, aerodynamic drag coefficient $C_d = 0.34$, and frontal area $A = 3.20\\text{ m}^2$. Take air density $\\rho = 1.20\\text{ kg/m}^3$ and $g = 9.81\\text{ m/s}^2$.",
        parts: [
          {
            label: "(a)",
            text: "On a flat highway at steady speed $v = 90.0\\text{ km/h}$ ($25.0\\text{ m/s}$), calculate the rolling resistance force $F_\\text{roll}$, the aerodynamic drag force $F_\\text{drag}$, and the total mechanical power $P_\\text{wheel}$ required at the wheels.",
            marks: 3
          },
          {
            label: "(b)",
            text: "Find the speed $v_\\text{eq}$ (in $\\text{m/s}$ and $\\text{km/h}$) at which aerodynamic drag equals rolling resistance, and calculate the new wheel power $P'_\\text{wheel}$ if the driver speeds up from $90.0\\text{ km/h}$ to $117.0\\text{ km/h}$ ($32.5\\text{ m/s}$).",
            marks: 3
          },
          {
            label: "(c)",
            text: "Compare driving $180\\text{ km}$ on a level highway at $90.0\\text{ km/h}$ ($t = 2.00\\text{ h}$) using (i) an electric powertrain ($\\eta_\\text{EV} = 85\\%$, electricity tariff HK\\$1.40/kWh, grid emission factor $0.45\\text{ kg CO}_2/\\text{kWh}$) versus (ii) a diesel engine ($\\eta_\\text{diesel} = 32\\%$, diesel energy density $36.0\\text{ MJ/L}$, fuel price HK\\$22.00/L, emission factor $2.68\\text{ kg CO}_2/\\text{L}$). Calculate the energy cost and $\\text{CO}_2$ emitted for both options.",
            marks: 4
          }
        ],
        solution: {
          steps: [
            "**(a) Forces & Wheel Power at $90.0\\text{ km/h}$ ($25.0\\text{ m/s}$) [3 marks]:** $F_\\text{roll} = C_{rr}mg = 0.014\\times 2400\\times 9.81 = 329.6\\text{ N}$ [+1]; $F_\\text{drag} = \\tfrac{1}{2}\\rho C_d A v^2 = 0.5\\times 1.20\\times 0.34\\times 3.20\\times (25.0)^2 = 0.6528\\times 625 = 408.0\\text{ N}$ [+1]; $P_\\text{wheel} = (F_\\text{roll} + F_\\text{drag})v = (329.62 + 408.00)\\times 25.0 = 737.62\\times 25.0 = 18.44\\text{ kW}$ [+1].",
            "**(b) Crossover Speed & Higher Cruising Speed [3 marks]:** Equating $F_\\text{drag} = F_\\text{roll}$: $0.6528\\,v_\\text{eq}^2 = 329.62 \\implies v_\\text{eq} = \\sqrt{504.93} = 22.47\\text{ m/s} = 80.9\\text{ km/h}$ [+1.5]. At $v' = 32.5\\text{ m/s}$ ($1.30\\times$ faster): $F'_\\text{drag} = 0.6528\\times (32.5)^2 = 689.5\\text{ N}$; total force $F' = 329.62 + 689.52 = 1019.1\\text{ N}$, giving $P'_\\text{wheel} = 1019.14\\times 32.5 = 33.12\\text{ kW}$ (an $80\\%$ jump in power for a $30\\%$ speed increase!) [+1.5].",
            "**(c) $180\\text{-km}$ Trip — EV Option [2.5 marks]:** Mechanical energy needed at the wheels over $2.00\\text{ h}$: $E_\\text{wheel} = 18.440\\text{ kW}\\times 2.00\\text{ h} = 36.88\\text{ kWh}$ ($= 132.77\\text{ MJ}$) [+1]. **EV:** Battery/grid energy $E_\\text{EV} = \\frac{36.881}{0.85} = 43.39\\text{ kWh}$ [+0.5]; electricity cost $= 43.39\\times 1.40 =$ HK\\$60.75; $\\text{CO}_2$ emitted $= 43.39\\times 0.45 = 19.53\\text{ kg}$ [+1].",
            "**(c) $180\\text{-km}$ Trip — Diesel Option [1.5 marks]:** **Diesel:** Fuel heat $E_\\text{diesel} = \\frac{132.77\\text{ MJ}}{0.32} = 414.9\\text{ MJ}$, requiring $\\frac{414.91}{36.0} = 11.53\\text{ L}$ of diesel [+0.5]; fuel cost $= 11.525\\times 22.00 =$ HK\\$253.55; $\\text{CO}_2$ emitted $= 11.525\\times 2.68 = 30.89\\text{ kg}$ [+1]."
          ],
          finalAnswer: "(a) $F_\\text{roll}=329.6\\text{ N}, F_\\text{drag}=408.0\\text{ N}, P_\\text{wheel}=18.44\\text{ kW}$; (b) $v_\\text{eq}=22.47\\text{ m/s}$ ($80.9\\text{ km/h}$), $P'_\\text{wheel}=33.12\\text{ kW}$; (c) EV: HK\\$60.75 & $19.5\\text{ kg CO}_2$ vs. Diesel: HK\\$253.55 & $30.9\\text{ kg CO}_2$."
        }
      },
      {
        id: "p1003-q3",
        number: 3,
        title: "Offshore Wind Farm vs. Nuclear Fission Reactor Planning",
        marks: 14,
        topic: "L13, L16–L17 Wind Power, Nuclear Burnup & Radioactive Waste Decay",
        type: "written",
        stem: "A coastal grid plans to replace an aging fossil-fuel plant that supplies $E_\\text{target} = 4.20\\times 10^9\\text{ kWh}$ of electricity every year ($8760\\text{ h}$) using either an offshore wind farm or a pressurized-water nuclear fission reactor.",
        parts: [
          {
            label: "(a)",
            text: "For the offshore wind option, each turbine has rotor diameter $D = 140\\text{ m}$ ($r = 70\\text{ m}$), rated electrical power $P_\\text{rated} = 8.0\\text{ MW}$, and an annual capacity factor $\\text{CF} = 0.42$. (i) How many turbines $N$ (round up to a whole number) are needed to supply $4.20\\times 10^9\\text{ kWh/yr}$? (ii) Taking $\\rho = 1.225\\text{ kg/m}^3$ and overall power coefficient $C_p = 0.44$, at what steady wind speed $v$ does one turbine reach its rated $8.0\\text{ MW}$ output?",
            marks: 4
          },
          {
            label: "(b)",
            text: "For the nuclear option, a reactor generates the same $4.20\\times 10^9\\text{ kWh/yr}$ at thermal efficiency $\\eta = 34.0\\%$. Given each $^{235}\\text{U}$ fission releases $200\\text{ MeV}$ ($1\\text{ eV} = 1.602\\times 10^{-19}\\text{ J}$), $N_A = 6.022\\times 10^{23}\\text{ mol}^{-1}$, and molar mass $M(^{235}\\text{U}) = 235\\text{ g/mol}$: (i) find the annual thermal energy required $Q_\\text{th}$ in Joules; (ii) calculate the mass of $^{235}\\text{U}$ fissioned per year (in $\\text{kg}$); (iii) compare this with the mass of coal (specific energy $28\\text{ MJ/kg}$) needed for the same $Q_\\text{th}$.",
            marks: 6
          },
          {
            label: "(c)",
            text: "Spent nuclear fuel contains $^{137}\\text{Cs}$ with half-life $t_{1/2} = 30.1\\text{ years}$. Find its decay constant $\\lambda$ (in $\\text{yr}^{-1}$), and calculate how many years are required for $^{137}\\text{Cs}$ radioactivity to decay to $0.10\\%$ ($10^{-3}$) of its initial level.",
            marks: 4
          }
        ],
        solution: {
          steps: [
            "**(a) Offshore Wind Farm Sizing & Rated Wind Speed [4 marks]:** (i) Annual output per turbine: $E_1 = 8.0\\text{ MW}\\times 0.42\\times 8760\\text{ h} = 29{,}433.6\\text{ MWh} = 2.943\\times 10^7\\text{ kWh}$ [+1]; required turbines: $N = \\frac{4.20\\times 10^9}{2.9434\\times 10^7} = 142.69 \\implies 143\\text{ turbines}$ [+1]. (ii) Rotor swept area $A = \\pi (70)^2 = 15{,}393.8\\text{ m}^2$; setting $P_\\text{rated} = C_p\\tfrac{1}{2}\\rho A v^3$: $8.0\\times 10^6 = 0.44\\times 0.5\\times 1.225\\times 15{,}393.8\\,v^3 = 4148.6\\,v^3$ [+1] $\\implies v^3 = 1928.35 \\implies v = 12.45\\text{ m/s}$ [+1].",
            "**(b) Nuclear Fuel Burnup vs. Coal Mass [6 marks] — Thermal Energy & Fission Count:** (i) Annual electricity $E_\\text{e} = 4.20\\times 10^9\\times 3.6\\times 10^6 = 1.512\\times 10^{16}\\text{ J}$ [+1]; thermal heat required $Q_\\text{th} = \\frac{1.512\\times 10^{16}}{0.340} = 4.447\\times 10^{16}\\text{ J}$ [+1]. (ii) Energy per fission $E_f = 200\\times 10^6\\times 1.602\\times 10^{-19} = 3.204\\times 10^{-11}\\text{ J}$ [+1]; total fissions $N_f = \\frac{4.4471\\times 10^{16}}{3.204\\times 10^{-11}} = 1.388\\times 10^{27}$ nuclei [+1].",
            "**(b) Nuclear Mass vs. Equivalent Coal Mass:** Mass of $^{235}\\text{U} = \\frac{1.388\\times 10^{27}}{6.022\\times 10^{23}}\\times 0.235\\text{ kg/mol} = 2304.8\\times 0.235 = 541.6\\text{ kg}$ [+1]. (iii) Equivalent coal mass $= \\frac{4.4471\\times 10^{16}\\text{ J}}{2.8\\times 10^7\\text{ J/kg}} = 1.588\\times 10^9\\text{ kg} = 1.59\\times 10^6\\text{ tonnes}$ ($\\sim 2.9\\times 10^6$ times heavier than $^{235}\\text{U}$!) [+1].",
            "**(c) $^{137}\\text{Cs}$ Waste Decay Time [4 marks]:** Decay constant $\\lambda = \\frac{\\ln 2}{t_{1/2}} = \\frac{0.69315}{30.1} = 0.02303\\text{ yr}^{-1}$ [+1.5]. Setting $A(t)/A_0 = (1/2)^{t/30.1} = 10^{-3}$ [+1] gives $\\frac{t}{30.1} = \\frac{\\ln(1000)}{\\ln 2} = 9.9658 \\implies t = 30.1\\times 9.9658 = 300\\text{ years}$ [+1.5]."
          ],
          finalAnswer: "(a) $N = 143$ turbines, $v = 12.45\\text{ m/s}$; (b) $Q_\\text{th} = 4.45\\times 10^{16}\\text{ J}$, $542\\text{ kg}$ of $^{235}\\text{U}$ vs. $1.59\\times 10^6\\text{ tonnes}$ coal; (c) $\\lambda = 0.0230\\text{ yr}^{-1}$, $t = 300\\text{ years}$."
        }
      },
      {
        id: "p1003-q4",
        number: 4,
        title: "One-Layer Greenhouse Atmosphere Energy Balance & Warming Sensitivity",
        marks: 8,
        topic: "L22 Planetary Radiative Equilibrium & Greenhouse Effect",
        type: "graph",
        stem: "Consider a planet receiving top-of-atmosphere solar irradiance $S_0 = 1400\\text{ W/m}^2$ with planetary albedo $\\alpha = 0.28$. Its atmosphere can be modeled as a single uniform layer that is completely transparent to incoming shortwave solar radiation, absorbs fraction $\\epsilon_a = 0.80$ of outgoing surface infrared radiation, and emits thermal infrared radiation upward and downward with emissivity $\\epsilon_a = 0.80$ at atmospheric temperature $T_a$. (Use $\\sigma = 5.67\\times 10^{-8}\\text{ W/(m}^2\\cdot\\text{K}^4)$.)",
        diagramSvg: `<svg viewBox="0 0 540 210" width="540" height="210" role="img" aria-label="Incomplete one-layer planetary radiative balance diagram to label" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-q4-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-p1003-q4-ir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#94a3b8"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="540" height="210" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="270" y="22" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">Top of Atmosphere (TOA)</text>
  <rect x="45" y="72" width="450" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.6"/>
  <text x="270" y="96" text-anchor="middle" font-size="12" font-weight="700" fill="#075985">Atmosphere Layer (T_a, emissivity epsilon_a)</text>
  <rect x="45" y="162" width="450" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.6"/>
  <text x="270" y="182" text-anchor="middle" font-size="12" font-weight="700" fill="#166534">Planetary Surface (T_s)</text>
  <line x1="110" y1="32" x2="110" y2="158" stroke="#d97706" stroke-width="2.5" marker-end="url(#arr-p1003-q4-s)"/>
  <text x="120" y="54" font-size="11" font-weight="700" fill="#b45309">Solar F_in = ?</text>
  <line x1="270" y1="160" x2="270" y2="116" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-p1003-q4-ir)"/>
  <line x1="360" y1="114" x2="360" y2="158" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-p1003-q4-ir)"/>
  <line x1="270" y1="70" x2="270" y2="34" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-p1003-q4-ir)"/>
  <line x1="395" y1="70" x2="395" y2="34" stroke="#94a3b8" stroke-width="2" stroke-dasharray="4,3" marker-end="url(#arr-p1003-q4-ir)"/>
  <text x="340" y="142" font-size="11" font-style="italic" fill="#64748b">Label all IR fluxes</text>
</svg>`,
        diagramCaption: {
          en: "Energy-balance template for Question 4(a). Label every shortwave and longwave flux arrow in terms of $\\epsilon_a, \\sigma, T_s, T_a$.",
          zh: "題 4(a) 能量平衡圖模板：請以 $\\epsilon_a, \\sigma, T_s, T_a$ 標示所有短波太陽與長波紅外輻射箭頭。"
        },
        sketchPrompt: "Draw and label the complete radiative energy-balance diagram showing incoming solar flux, surface emission, transmitted IR, atmospheric absorption, and upward/downward atmospheric emission.",
        parts: [
          {
            label: "(a)",
            text: "Complete and label the one-layer radiative energy-balance diagram showing all incoming solar fluxes and all upward and downward infrared fluxes at the surface, within the atmosphere, and at the top of the atmosphere (in terms of $\\epsilon_a, \\sigma, T_s, T_a$).",
            marks: 2
          },
          {
            label: "(b)",
            text: "Calculate the globally averaged absorbed solar flux $F_\\text{in}$ and the bare-rock equilibrium temperature $T_E$ (without an atmosphere).",
            marks: 2
          },
          {
            label: "(c)",
            text: "Write the radiative equilibrium equations for the atmospheric layer and at the top of the atmosphere, and solve for the surface temperature $T_s$ and atmospheric temperature $T_a$ (in $\\text{K}$ and $^\\circ\\text{C}$). Then find the warming $\\Delta T_s$ if greenhouse gases raise $\\epsilon_a$ from $0.80$ to $0.84$.",
            marks: 4
          }
        ],
        solution: {
          diagramSvg: `<svg viewBox="0 0 540 215" width="540" height="215" role="img" aria-label="Completed one-layer radiative energy balance diagram with exact flux expressions" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <marker id="arr-p1003-q4sol-s" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#d97706"/>
    </marker>
    <marker id="arr-p1003-q4sol-ir" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626"/>
    </marker>
  </defs>
  <rect x="0" y="0" width="540" height="215" rx="8" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>
  <text x="270" y="20" text-anchor="middle" font-size="12" font-weight="700" fill="#0f172a">TOA Balance: F_in = (1 - eps_a) sigma T_s^4 + eps_a sigma T_a^4</text>
  <rect x="35" y="75" width="470" height="40" rx="6" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.8"/>
  <text x="270" y="99" text-anchor="middle" font-size="11.5" font-weight="700" fill="#075985">Atmosphere (T_a = 246.7 K): absorbs eps_a sigma T_s^4, emits 2 eps_a sigma T_a^4</text>
  <rect x="35" y="168" width="470" height="32" rx="6" fill="#dcfce7" stroke="#16a34a" stroke-width="1.8"/>
  <text x="270" y="188" text-anchor="middle" font-size="11.5" font-weight="700" fill="#166534">Surface (T_s = 293.4 K): receives F_in + eps_a sigma T_a^4, emits sigma T_s^4</text>
  <line x1="90" y1="30" x2="90" y2="164" stroke="#d97706" stroke-width="2.5" marker-end="url(#arr-p1003-q4sol-s)"/>
  <text x="98" y="52" font-size="10.5" font-weight="700" fill="#b45309">F_in = 252 W/m^2</text>
  <line x1="245" y1="166" x2="245" y2="119" stroke="#dc2626" stroke-width="2.4" marker-end="url(#arr-p1003-q4sol-ir)"/>
  <text x="252" y="146" font-size="10.5" font-weight="700" fill="#dc2626">sigma T_s^4</text>
  <line x1="365" y1="117" x2="365" y2="164" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-p1003-q4sol-ir)"/>
  <text x="372" y="146" font-size="10.5" font-weight="700" fill="#dc2626">eps_a sigma T_a^4</text>
  <line x1="245" y1="73" x2="245" y2="32" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,2" marker-end="url(#arr-p1003-q4sol-ir)"/>
  <text x="251" y="54" font-size="10" font-weight="700" fill="#991b1b">(1-eps_a)sigma T_s^4</text>
  <line x1="390" y1="73" x2="390" y2="32" stroke="#dc2626" stroke-width="2.2" marker-end="url(#arr-p1003-q4sol-ir)"/>
  <text x="398" y="54" font-size="10.5" font-weight="700" fill="#dc2626">eps_a sigma T_a^4</text>
</svg>`,
          diagramCaption: {
            en: "Solution Figure 4: Complete radiative energy-balance diagram with incoming $F_\\text{in} = 252\\text{ W/m}^2$ and all upward/downward IR terms.",
            zh: "解答圖 4：完整單層溫室輻射平衡圖，標明入射太陽能 $F_\\text{in} = 252\\text{ W/m}^2$ 與上下長波輻射分量。"
          },
          steps: [
            "**(a) Labeled Energy-Balance Diagram [2 marks]:** Solar $F_\\text{in} = \\frac{1-\\alpha}{4}S_0$ passes unattenuated to the surface [+0.5]; surface emits $\\sigma T_s^4$ upward, of which $(1-\\epsilon_a)\\sigma T_s^4$ escapes directly to space and $\\epsilon_a\\sigma T_s^4$ is absorbed by the atmosphere [+0.5]; atmosphere emits $\\epsilon_a\\sigma T_a^4$ both upward to space and downward to the surface [+1].",
            "**(b) Absorbed Solar Flux & Bare-Rock $T_E$ [2 marks]:** $F_\\text{in} = \\frac{1 - 0.28}{4}\\times 1400 = 0.18\\times 1400 = 252.0\\text{ W/m}^2$ [+1]. Setting $\\sigma T_E^4 = F_\\text{in}$: $T_E = \\left(\\frac{252.0}{5.67\\times 10^{-8}}\\right)^{1/4} = (4.4444\\times 10^9)^{1/4} = 258.2\\text{ K}$ ($-15.0^\\circ\\text{C}$) [+1].",
            "**(c) Equilibrium Equations & Temperatures ($T_s, T_a$) [3 marks]:** Atmospheric layer balance gives $\\epsilon_a\\sigma T_s^4 = 2\\epsilon_a\\sigma T_a^4 \\implies T_a^4 = \\tfrac{1}{2}T_s^4$ [+1]. Top-of-atmosphere balance gives $(1-\\epsilon_a)\\sigma T_s^4 + \\epsilon_a\\sigma T_a^4 = F_\\text{in} \\implies (1 - \\tfrac{\\epsilon_a}{2})\\sigma T_s^4 = \\sigma T_E^4$ [+1]. For $\\epsilon_a = 0.80$: $T_s = \\frac{258.20}{(1 - 0.40)^{1/4}} = \\frac{258.20}{(0.60)^{1/4}} = 293.4\\text{ K}$ ($+20.2^\\circ\\text{C}$) and $T_a = \\frac{293.37}{2^{1/4}} = 246.7\\text{ K}$ ($-26.5^\\circ\\text{C}$) [+1].",
            "**(c) Warming Sensitivity ($\\epsilon_a = 0.80 \\to 0.84$) [1 mark]:** Increasing $\\epsilon_a$ to $0.84$ gives $T'_s = \\frac{258.20}{(1 - 0.42)^{1/4}} = \\frac{258.20}{(0.58)^{1/4}} = 295.9\\text{ K}$ ($+22.7^\\circ\\text{C}$), so surface warming is $\\Delta T_s = +2.50\\text{ K}$ ($+2.50^\\circ\\text{C}$) [+1]."
          ],
          finalAnswer: "(b) $F_\\text{in}=252.0\\text{ W/m}^2$, $T_E=258.2\\text{ K}$; (c) $T_s=293.4\\text{ K}$ ($+20.2^\\circ\\text{C}$), $T_a=246.7\\text{ K}$ ($-26.5^\\circ\\text{C}$); raising $\\epsilon_a$ to $0.84$ gives $T'_s=295.9\\text{ K}$ ($\\Delta T_s = +2.50\\text{ K}$)."
        }
      }
    ]
  }
};
