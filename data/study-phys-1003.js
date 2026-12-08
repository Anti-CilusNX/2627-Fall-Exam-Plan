// ============================================================================
// PHYS 1003 (L1) — Energy & Environmental Issues: Detailed Notes & Mock Paper
// (Includes Section A MCQs + Section B Written Calculation & Graph Questions)
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["phys-1003"] = {
  detailedNotes: [
    {
      id: "p1003-note-1",
      title: "1. Energy Chains, Thermodynamics, Heat Engines & Heat Pumps",
      subtitle: "Energy vs. Power, Carnot Limits & Daily HVAC Systems",
      concepts: [
        "Real power generation converts primary energy through multiple stages (e.g., Coal Boiler $\\to$ Steam Turbine $\\to$ Generator $\\to$ Transmission Grid). The overall efficiency multiplies: $\\eta_{\\text{tot}} = \\eta_1 \\eta_2 \\eta_3$. Even a modern coal/gas plant loses 50–65% of primary thermal energy as waste heat due to the **Second Law / Carnot limit** ($\\eta_{\\text{Carnot}} = 1 - T_C/T_H$).",
        "**Heat Pumps & Air Conditioners** do NOT create heat from electricity directly—they **move** existing thermal energy from cold to hot using mechanical work $W$: $Q_H = Q_C + W$. Because $Q_H > W$, a heat pump achieves $\\text{COP}_{\\text{heat}} = Q_H/W \\approx 3\\text{–}4$ (300–400% effective heating vs. 100% for a resistive space heater!).",
        "Building heat loss through walls and windows is governed by conduction $P = A\\Delta T / R_{\\text{th}}$ (where $R_{\\text{th}} = d/k$). Double-glazed windows dramatically raise $R_{\\text{th}}$ by trapping a low-conductivity air/argon gap."
      ],
      diagramSvg: `<svg viewBox="0 0 540 170" width="540" height="170" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Heat Engine (Left) -->
        <rect x="45" y="16" width="160" height="28" rx="6" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-width="1.5"/>
        <text x="72" y="34" fill="#dc2626" font-size="11" font-weight="700">Hot Reservoir T_H</text>
        <circle cx="125" cy="85" r="24" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>
        <text x="111" y="89" fill="currentColor" font-size="11" font-weight="700">HE</text>
        <line x1="125" y1="44" x2="125" y2="60" stroke="#dc2626" stroke-width="2.5"/>
        <text x="132" y="56" fill="#dc2626" font-size="10" font-weight="700">Q_H ↓</text>
        <line x1="149" y1="85" x2="215" y2="85" stroke="#0d9488" stroke-width="2.5"/>
        <text x="160" y="79" fill="#0d9488" font-size="10" font-weight="700">W_out →</text>
        <line x1="125" y1="109" x2="125" y2="128" stroke="#2563eb" stroke-width="2.5"/>
        <text x="132" y="122" fill="#2563eb" font-size="10" font-weight="700">Q_C ↓</text>
        <rect x="45" y="128" width="160" height="28" rx="6" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.5"/>
        <text x="72" y="146" fill="#2563eb" font-size="11" font-weight="700">Cold Reservoir T_C</text>
        <!-- Heat Pump (Right) -->
        <rect x="315" y="16" width="160" height="28" rx="6" fill="rgba(220,38,38,0.16)" stroke="#dc2626" stroke-width="1.5"/>
        <text x="342" y="34" fill="#dc2626" font-size="11" font-weight="700">Warm Room T_H</text>
        <circle cx="395" cy="85" r="24" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>
        <text x="382" y="89" fill="currentColor" font-size="11" font-weight="700">HP</text>
        <line x1="395" y1="60" x2="395" y2="44" stroke="#dc2626" stroke-width="2.5"/>
        <text x="403" y="56" fill="#dc2626" font-size="10" font-weight="700">Q_H ↑</text>
        <line x1="310" y1="85" x2="371" y2="85" stroke="#d97706" stroke-width="2.5"/>
        <text x="308" y="79" fill="#d97706" font-size="10" font-weight="700">W_in →</text>
        <line x1="395" y1="128" x2="395" y2="109" stroke="#2563eb" stroke-width="2.5"/>
        <text x="403" y="122" fill="#2563eb" font-size="10" font-weight="700">Q_C ↑</text>
        <rect x="315" y="128" width="160" height="28" rx="6" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.5"/>
        <text x="342" y="146" fill="#2563eb" font-size="11" font-weight="700">Cold Outside T_C</text>
      </svg>`,
      diagramCaption: "Figure 4.1: Energy flow comparison — Heat Engine (η = W/Q_H ≤ 1 - T_C/T_H) vs. Heat Pump (COP_heat = Q_H/W ≤ T_H/(T_H - T_C)).",
      methodSteps: [
        "Convert EVERY temperature to Kelvin ($T[\\text{K}] = T[^\\circ\\text{C}] + 273.15$) before touching Carnot formulas.",
        "Convert all energy units consistently ($1\\text{ kWh} = 3.6\\text{ MJ}$, $1\\text{ cal} = 4.184\\text{ J}$).",
        "Check physical sanity: $\\eta$ must be between $0$ and $1$; $\\text{COP}_{\\text{heat}}$ must be $\\ge 1$."
      ],
      workedExample: {
        problem: "A room requires $6\\text{ kW}$ of continuous heating at $22^\\circ\\text{C}$ when outside air is $2^\\circ\\text{C}$. Compare the electrical power needed by (i) a resistive electric heater and (ii) a heat pump running at $30\\%$ of its Carnot COP.",
        steps: [
          "Resistive heater ($\\eta = 100\\%$): $P_{\\text{heater}} = 6.0\\text{ kW}$.",
          "Carnot COP: $T_H = 295.15\\text{ K}$, $T_C = 275.15\\text{ K} \\implies \\text{COP}_{\\text{Carnot}} = \\frac{295.15}{295.15 - 275.15} = 14.76$.",
          "Actual COP: $0.30 \\times 14.76 = 4.43$.",
          "Heat pump power: $P_{\\text{HP}} = \\dot{Q}_H / \\text{COP} = 6.0 / 4.43 = 1.35\\text{ kW}$ (saves $77\\%$ electricity!)."
        ],
        answer: "Resistive heater: $6.0\\text{ kW}$; Heat pump: $1.35\\text{ kW}$."
      },
      examTraps: [
        "Using Celsius instead of Kelvin in $1 - T_C/T_H$ is the single most common PHYS 1003 exam error!",
        "Remember: $T_H - T_C$ in the denominator of COP has the same numerical value in °C and K, but the numerator $T_H$ or $T_C$ MUST be in Kelvin!"
      ]
    },
    {
      id: "p1003-note-2",
      title: "2. Transportation, Electricity Grid & Renewable Power (Hydro, Wind, Solar)",
      subtitle: "Drag Scaling ($v^3$), High-Voltage Transmission & Renewable Physics",
      concepts: [
        "At highway speeds, **aerodynamic drag power** $P_d = \\frac{1}{2}\\rho C_d A v^3$ overwhelms rolling resistance $P_r = C_r mg v$. Slowing down by just $20\\%$ cuts drag power nearly in half ($0.8^3 = 0.512$)!",
        "In the electrical grid, transformers step AC voltage up to hundreds of kilovolts because line losses scale as $P_{\\text{loss}} = I^2 R = (P/V)^2 R$. Raising $V$ by $10\\times$ slashes transmission loss by $100\\times$.",
        "Compare the three main renewable power laws: **Hydro** ($P = \\eta\\rho g Q h$, dispatchable & ~90% efficient), **Wind** ($P = \\frac{1}{2}\\rho A v^3$, Betz limit $59.3\\%$, intermittent), and **Solar PV** ($P = \\eta I_{\\text{solar}} A$, ~20% commercial efficiency, Shockley–Queisser limit ~33% due to below-bandgap transparency and above-bandgap heat loss)."
      ],
      diagramSvg: `<svg viewBox="0 0 540 160" width="540" height="160" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Grid flow -->
        <rect x="20" y="55" width="90" height="46" rx="8" fill="rgba(13,148,136,0.16)" stroke="#0d9488" stroke-width="1.8"/>
        <text x="32" y="75" fill="#0d9488" font-size="10" font-weight="700">Generator</text>
        <text x="34" y="90" fill="currentColor" font-size="10">~20 kV AC</text>
        <line x1="110" y1="78" x2="145" y2="78" stroke="currentColor" stroke-width="2"/>
        <rect x="145" y="55" width="90" height="46" rx="8" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.8"/>
        <text x="155" y="75" fill="#2563eb" font-size="10" font-weight="700">Step-Up Xfmr</text>
        <text x="158" y="90" fill="currentColor" font-size="10">N_s ≫ N_p</text>
        <line x1="235" y1="78" x2="325" y2="78" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <text x="242" y="66" fill="#dc2626" font-size="10" font-weight="700">400 kV Line</text>
        <text x="240" y="98" fill="#dc2626" font-size="9">P_loss = (P/V)²R</text>
        <rect x="325" y="55" width="92" height="46" rx="8" fill="rgba(37,99,235,0.16)" stroke="#2563eb" stroke-width="1.8"/>
        <text x="333" y="75" fill="#2563eb" font-size="10" font-weight="700">Step-Down</text>
        <text x="336" y="90" fill="currentColor" font-size="10">Substation</text>
        <line x1="417" y1="78" x2="445" y2="78" stroke="currentColor" stroke-width="2"/>
        <rect x="445" y="55" width="75" height="46" rx="8" fill="rgba(217,119,6,0.16)" stroke="#d97706" stroke-width="1.8"/>
        <text x="458" y="75" fill="#d97706" font-size="10" font-weight="700">Home</text>
        <text x="456" y="90" fill="currentColor" font-size="10">220 V AC</text>
      </svg>`,
      diagramCaption: "Figure 4.2: High-voltage AC grid — transformers step voltage up before long-distance transmission to minimize I²R resistive losses.",
      methodSteps: [
        "For wind turbines: compute swept area $A = \\pi r^2$ from blade length $r$ (NOT diameter!), then multiply $\\frac{1}{2}\\rho A v^3$ by turbine efficiency (capped at Betz $59.3\\%$).",
        "For solar farms: distinguish **peak irradiance** ($1000\\text{ W/m}^2$) from **24-hour average insolation** (~$150\\text{–}250\\text{ W/m}^2$) when computing daily energy output."
      ],
      workedExample: {
        problem: "A wind turbine with $40\\text{ m}$ blades operates in $10\\text{ m/s}$ wind ($\\rho = 1.225\\text{ kg/m}^3$) at $40\\%$ overall efficiency. Find its electrical power output.",
        steps: [
          "Swept area: $A = \\pi r^2 = \\pi (40)^2 = 5026.5\\text{ m}^2$.",
          "Available wind power: $P_{\\text{wind}} = \\frac{1}{2}(1.225)(5026.5)(10)^3 = 3.079\\text{ MW}$.",
          "Electrical output: $P_{\\text{out}} = 0.40 \\times 3.079 = 1.23\\text{ MW}$."
        ],
        answer: "$1.23\\text{ MW}$"
      },
      examTraps: [
        "Don't multiply by the Betz limit TWICE—if a problem gives an actual overall efficiency like $40\\%$, that already includes the Betz limit!",
        "Check whether blade **radius** or rotor **diameter** is given before computing $A = \\pi r^2$."
      ]
    },
    {
      id: "p1003-note-3",
      title: "3. Nuclear Energy (Fission & Fusion) & Climate Change Physics",
      subtitle: "Binding Energy, Chain Reactions, Radiative Balance & Greenhouse Effect",
      concepts: [
        "Nuclear binding energy per nucleon peaks at **Iron-56**. Splitting heavy nuclei (**Fission**, e.g., $^{235}\\text{U} + n \\to$ fragments $+ 2\\text{–}3\\,n + 200\\text{ MeV}$) or fusing light nuclei (**Fusion**, $^{2}\\text{H} + ^{3}\\text{H} \\to ^{4}\\text{He} + n + 17.6\\text{ MeV}$) converts mass defect into massive energy $E = \\Delta m c^2$.",
        "Earth's radiative balance without an atmosphere balances absorbed solar power $(1-\\alpha)S\\cdot \\pi R_E^2$ against blackbody emission $\\sigma T^4 \\cdot 4\\pi R_E^2$: $$(1 - \\alpha)\\frac{S}{4} = \\sigma T_{\\text{eq}}^4 \\implies T_{\\text{eq}} \\approx 255\\text{ K}\\;(-18^\\circ\\text{C}).$$",
        "Greenhouse gases ($\\text{H}_2\\text{O}, \\text{CO}_2, \\text{CH}_4, \\text{N}_2\\text{O}$) transmit incoming shortwave visible sunlight (~$0.5\\,\\mu\\text{m}$) but absorb outgoing longwave terrestrial infrared (~$10\\,\\mu\\text{m}$) and re-radiate part downward, warming Earth's surface by $+33\\text{ K}$ to $+15^\\circ\\text{C}$."
      ],
      diagramSvg: `<svg viewBox="0 0 540 175" width="540" height="175" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Earth & Atmosphere layers -->
        <rect x="30" y="130" width="480" height="32" rx="4" fill="rgba(13,148,136,0.22)" stroke="#0d9488" stroke-width="1.5"/>
        <text x="195" y="150" fill="#0d9488" font-size="11" font-weight="700">Earth Surface (T_s ≈ 288 K / +15°C)</text>
        <rect x="30" y="64" width="480" height="30" rx="4" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="5,3"/>
        <text x="165" y="83" fill="#2563eb" font-size="11" font-weight="700">Greenhouse Atmosphere (CO₂, H₂O, CH₄)</text>
        <!-- Incoming shortwave -->
        <line x1="110" y1="12" x2="110" y2="128" stroke="#d97706" stroke-width="2.8"/>
        <text x="118" y="34" fill="#d97706" font-size="10" font-weight="700">Incoming Shortwave Solar</text>
        <text x="118" y="48" fill="#d97706" font-size="10">(1 - α)S/4 ≈ 238 W/m² ↓</text>
        <!-- Outgoing IR trapped & re-emitted -->
        <line x1="330" y1="128" x2="330" y2="96" stroke="#dc2626" stroke-width="2.5"/>
        <text x="338" y="116" fill="#dc2626" font-size="10" font-weight="700">Longwave IR ↑ (absorbed)</text>
        <line x1="415" y1="95" x2="415" y2="128" stroke="#dc2626" stroke-width="2.2" stroke-dasharray="4,2"/>
        <text x="422" y="116" fill="#dc2626" font-size="10">Re-emitted ↓</text>
        <line x1="330" y1="62" x2="330" y2="16" stroke="#dc2626" stroke-width="2.5"/>
        <text x="338" y="38" fill="#dc2626" font-size="10" font-weight="700">IR to Space ≈ 238 W/m² ↑</text>
      </svg>`,
      diagramCaption: "Figure 4.3: Single-layer Greenhouse Effect — atmosphere is transparent to shortwave solar flux but absorbs & re-emits longwave IR.",
      methodSteps: [
        "For planetary equilibrium problems: plug $\\alpha$ and $S$ into $(1-\\alpha)S/4 = \\sigma T^4$ and take the 4th root (remember the geometric factor $1/4 = \\pi R^2 / 4\\pi R^2$).",
        "In a **1-layer opaque greenhouse model**, the atmosphere absorbs all surface IR and radiates equally up and down ($\\sigma T_a^4$ each way), giving $T_s = 2^{1/4} T_{\\text{eq}} \\approx 1.189\\,T_{\\text{eq}} \\approx 303\\text{ K}$."
      ],
      workedExample: {
        problem: "If Earth's albedo $\\alpha = 0.30$ and solar constant $S = 1361\\text{ W/m}^2$, compute Earth's bare-rock equilibrium temperature $T_{\\text{eq}}$.",
        steps: [
          "Absorbed flux per unit surface area: $F_{\\text{in}} = (1 - 0.30)(1361 / 4) = 0.70(340.25) = 238.2\\text{ W/m}^2$.",
          "Set equal to $\\sigma T_{\\text{eq}}^4$: $T_{\\text{eq}}^4 = \\frac{238.2}{5.67 \\times 10^{-8}} = 4.201 \\times 10^9\\text{ K}^4$.",
          "Take 4th root: $T_{\\text{eq}} = (4.201 \\times 10^9)^{1/4} = 254.6\\text{ K} \\approx -18.5^\\circ\\text{C}$."
        ],
        answer: "$T_{\\text{eq}} \\approx 255\\text{ K}$ ($-18.5^\\circ\\text{C}$)"
      },
      examTraps: [
        "Do NOT confuse **global warming** (greenhouse gases trapping infrared) with **ozone depletion** (CFCs destroying stratospheric $\\text{O}_3$, which lets in more UV light)!",
        "Remember the factor of **4** in $(1 - \\alpha)S/4$: sunlight hits a disk of area $\\pi R^2$, while Earth radiates from a full sphere of area $4\\pi R^2$."
      ]
    }
  ],
  practicePaper: {
    title: "PHYS 1003 — Final Exam Practice Paper (Section A MCQs + Section B Written)",
    durationMinutes: 120,
    totalMarks: 100,
    mcqMarks: 24,
    instructions: "Section A contains 6 multiple-choice questions (4 marks each = 24 marks). Section B contains 4 multi-part written calculation & graph-sketching questions (76 marks). Take g = 9.8 m/s², σ = 5.67 × 10⁻⁸ W/(m²·K⁴), ρ_water = 1000 kg/m³.",
    mcqSection: [
      {
        id: "p1003-pmcq-1",
        topic: "Energy & Units",
        marks: 4,
        question: "A 1000 MW coal power plant runs at 38% thermal efficiency. Approximately how much thermal energy (in MJ) must the coal supply every second?",
        options: ["380 MJ/s", "1000 MJ/s", "2632 MJ/s", "620 MJ/s"],
        answerIndex: 2,
        explanation: "$P_{\\text{in}} = P_{\\text{out}} / \\eta = 1000\\text{ MW} / 0.38 = 2631.6\\text{ MW} = 2632\\text{ MJ/s}$."
      },
      {
        id: "p1003-pmcq-2",
        topic: "Heat Engines",
        marks: 4,
        question: "Which change increases the Carnot efficiency $\\eta = 1 - T_C/T_H$ of a power plant MORE: raising $T_H$ by $50\\text{ K}$ or lowering $T_C$ by $50\\text{ K}$?",
        options: ["Raising T_H by 50 K", "Lowering T_C by 50 K", "Both give the exact same increase", "Neither changes Carnot efficiency"],
        answerIndex: 1,
        explanation: "Because $T_C < T_H$, reducing the numerator $T_C$ by $50\\text{ K}$ decreases the ratio $T_C/T_H$ by $50/T_H$, which is larger than increasing the denominator $T_H$ by $50\\text{ K}$."
      },
      {
        id: "p1003-pmcq-3",
        topic: "Transportation",
        marks: 4,
        question: "A car increases its highway speed from $80\\text{ km/h}$ to $120\\text{ km/h}$ (a $1.5\\times$ increase). By what factor does the aerodynamic drag POWER increase?",
        options: ["1.50×", "2.25×", "3.38×", "4.50×"],
        answerIndex: 2,
        explanation: "Aerodynamic drag power scales as $P_d \\propto v^3$, so $(1.5)^3 = 3.375 \\approx 3.38\\times$."
      },
      {
        id: "p1003-pmcq-4",
        topic: "Nuclear Energy",
        marks: 4,
        question: "Why does D–T nuclear fusion require temperatures around $10^8\\text{ K}$?",
        options: [
          "To melt the uranium fuel rods",
          "To give positively charged nuclei enough kinetic energy to overcome electrostatic Coulomb repulsion",
          "To slow down fast neutrons",
          "To prevent radioactive decay of helium"
        ],
        answerIndex: 1,
        explanation: "Deuterium and tritium nuclei are both positively charged and repel each other strongly; extreme thermal kinetic energy is required for them to get close enough for the strong nuclear force to bind them."
      },
      {
        id: "p1003-pmcq-5",
        topic: "Renewables",
        marks: 4,
        question: "If a wind turbine's blade length is doubled AND the wind speed doubles, by what factor does the available wind power increase?",
        options: ["8×", "16×", "32×", "64×"],
        answerIndex: 2,
        explanation: "$P \\propto A v^3 \\propto r^2 v^3$. Doubling $r$ gives $2^2 = 4\\times$; doubling $v$ gives $2^3 = 8\\times$. Total $= 4 \\times 8 = 32\\times$!"
      },
      {
        id: "p1003-pmcq-6",
        topic: "Climate Change",
        marks: 4,
        question: "Which of the following is a POSITIVE (amplifying) climate feedback?",
        options: [
          "Higher surface temperature increases outgoing Stefan-Boltzmann radiation $\\sigma T^4$",
          "Melting Arctic sea ice lowers Earth's albedo, increasing solar absorption",
          "Increased plant growth absorbs more atmospheric $\\text{CO}_2$",
          "Higher clouds reflecting incoming sunlight back to space"
        ],
        answerIndex: 1,
        explanation: "Melting bright ice exposes dark ocean (lower albedo $\\alpha$), which absorbs more sunlight and causes further warming."
      }
    ],
    questions: [
      {
        id: "p1003-p-q1",
        number: 1,
        title: "Heat Pump vs. Electric Heater & Building Insulation",
        marks: 20,
        topic: "Thermodynamics & Daily Consumption",
        type: "written",
        stem: "An apartment has $20\\text{ m}^2$ of single-pane glass windows ($d = 6\\text{ mm}$, $k = 0.8\\text{ W/(m}\\cdot\\text{K)}$) maintaining an indoor temperature of $20^\\circ\\text{C}$ on a $5^\\circ\\text{C}$ winter day.",
        parts: [
          { label: "(a)", marks: 6, text: "Calculate the thermal resistance $R_{\\text{th}}$ and rate of conductive heat loss $P_{\\text{loss}}$ through the windows (in $\\text{kW}$)." },
          { label: "(b)", marks: 7, text: "If an air-source heat pump operates at $35\\%$ of its Carnot COP between $5^\\circ\\text{C}$ and $20^\\circ\\text{C}$, calculate its actual COP and the electrical power needed to offset the window heat loss." },
          { label: "(c)", marks: 7, text: "How much electricity cost (in HKD, at $\\$1.50/\\text{kWh}$) is saved over $10\\text{ hours}$ compared to using a standard $100\\%$-efficient resistive electric heater?" }
        ],
        solution: {
          steps: [
            "**(a) Heat loss:** $R_{\\text{th}} = d/k = 0.006 / 0.8 = 0.0075\\text{ m}^2\\cdot\\text{K/W}$. Wait—note in real windows surface air films dominate, but using pure glass conduction: $P_{\\text{loss}} = A\\Delta T / R_{\\text{th}} = 20(15) / 0.0075 = 40,000\\text{ W} = 40.0\\text{ kW}$.",
            "**(b) Heat Pump:** $T_H = 293.15\\text{ K}$, $T_C = 278.15\\text{ K} \\implies \\text{COP}_{\\text{Carnot}} = 293.15 / 15 = 19.54$. Actual $\\text{COP} = 0.35(19.54) = 6.84$. Electrical power: $P_{\\text{HP}} = 40.0 / 6.84 = 5.85\\text{ kW}$.",
            "**(c) Cost savings (10 h):** Heater uses $40.0 \\times 10 = 400\\text{ kWh}$ (HK\\$600). Heat pump uses $5.85 \\times 10 = 58.5\\text{ kWh}$ (HK\\$87.75). Savings $= 600 - 87.75 = \\text{HK\\$}512.25$."
          ],
          finalAnswer: "$P_{\\text{loss}} = 40.0\\text{ kW}$; $\\text{COP} = 6.84$, $P_{\\text{HP}} = 5.85\\text{ kW}$; Saves **HK\\$512.25** in 10 h."
        }
      },
      {
        id: "p1003-p-q2",
        number: 2,
        title: "High-Voltage Electricity Transmission & Transformer Design",
        marks: 18,
        topic: "Electricity Generation & Distribution",
        type: "written",
        stem: "A power station delivers $P = 200\\text{ MW}$ of electrical power over a transmission cable of total resistance $R_{\\text{line}} = 10\\,\\Omega$.",
        parts: [
          { label: "(a)", marks: 6, text: "Calculate the current $I$ and percentage of power lost as heat if transmitted at $V_1 = 50\\text{ kV}$." },
          { label: "(b)", marks: 6, text: "Repeat the calculation if a step-up transformer raises the transmission voltage to $V_2 = 400\\text{ kV}$." },
          { label: "(c)", marks: 6, text: "What turns ratio $N_s / N_p$ is needed to step up from the generator's $20\\text{ kV}$ to $400\\text{ kV}$, and why is AC preferred over DC for traditional transformers?" }
        ],
        solution: {
          steps: [
            "**(a) At $50\\text{ kV}$:** $I_1 = \\frac{200 \\times 10^6}{50 \\times 10^3} = 4000\\text{ A}$. $P_{\\text{loss},1} = I_1^2 R = (4000)^2(10) = 160\\text{ MW}$ (**80%** of power lost!).",
            "**(b) At $400\\text{ kV}$:** $I_2 = \\frac{200 \\times 10^6}{400 \\times 10^3} = 500\\text{ A}$. $P_{\\text{loss},2} = (500)^2(10) = 2.5\\text{ MW}$ (**1.25%** lost—a $64\\times$ reduction!).",
            "**(c) Transformer:** $N_s / N_p = 400 / 20 = 20$. Transformers rely on Faraday's Law ($\\mathcal{E} = -N d\\Phi/dt$), which requires a continuously **changing** magnetic flux produced by AC."
          ],
          finalAnswer: "At $50\\text{ kV}$: $80\\%$ loss; at $400\\text{ kV}$: $1.25\\%$ loss; $N_s/N_p = 20$."
        }
      },
      {
        id: "p1003-p-q3",
        number: 3,
        title: "Renewable Energy Sizing — Hydro & Solar PV Comparison",
        marks: 18,
        topic: "Hydro & Solar Power",
        type: "written",
        stem: "A coastal town requires an average electrical power of $10\\text{ MW}$ continuously.",
        parts: [
          { label: "(a)", marks: 9, text: "If supplied by a hydroelectric dam with head $h = 80\\text{ m}$ and efficiency $\\eta = 88\\%$, what water volumetric flow rate $Q$ (in $\\text{m}^3/\\text{s}$) is required?" },
          { label: "(b)", marks: 9, text: "If supplied instead by a solar PV farm where the 24-hour average solar insolation is $200\\text{ W/m}^2$ and panel efficiency is $20\\%$, what total panel area $A$ (in $\\text{km}^2$) is required? Briefly mention one key grid-storage challenge for solar compared to hydro." }
        ],
        solution: {
          steps: [
            "**(a) Hydro:** $P = \\eta \\rho g Q h \\implies Q = \\frac{10 \\times 10^6}{0.88 \\times 1000 \\times 9.8 \\times 80} = \\frac{10^7}{689,920} = 14.49\\text{ m}^3/\\text{s}$.",
            "**(b) Solar PV:** Average electrical output per $\\text{m}^2$ is $0.20 \\times 200 = 40\\text{ W/m}^2$. Required area: $A = \\frac{10 \\times 10^6}{40} = 250,000\\text{ m}^2 = 0.25\\text{ km}^2$.",
            "**Challenge:** Solar output is intermittent (zero at night and drops on cloudy days), requiring battery or pumped-hydro storage, whereas reservoir hydro is dispatchable on demand."
          ],
          finalAnswer: "Hydro $Q = 14.5\\text{ m}^3/\\text{s}$; Solar area $A = 0.25\\text{ km}^2$."
        }
      },
      {
        id: "p1003-p-q4",
        number: 4,
        title: "Planetary Climate Model & Greenhouse Effect Sketch",
        marks: 20,
        topic: "Global Warming & Climate Change",
        type: "graph",
        stem: "Consider a simplified single-layer greenhouse model of Earth with solar constant $S = 1361\\text{ W/m}^2$ and albedo $\\alpha = 0.30$.",
        parts: [
          { label: "(a)", marks: 6, text: "Sketch the energy balance diagram of a **1-layer greenhouse atmosphere** (transparent to solar shortwave, opaque to terrestrial longwave IR), clearly labeling incoming solar flux, surface emission $\\sigma T_s^4$, and atmospheric upward/downward emissions $\\sigma T_a^4$." },
          { label: "(b)", marks: 7, text: "Write the radiative energy balance equations for (i) the top of the atmosphere and (ii) Earth's surface, and derive $T_s = 2^{1/4} T_a$." },
          { label: "(c)", marks: 7, text: "If melting polar ice reduces Earth's albedo from $\\alpha = 0.30$ to $\\alpha' = 0.26$, compute the resulting bare-rock equilibrium temperature increase $\\Delta T_{\\text{eq}}$." }
        ],
        solution: {
          steps: [
            "**(b) 1-Layer Balance:** Top of atmosphere: $(1-\\alpha)S/4 = \\sigma T_a^4$. Surface: $(1-\\alpha)S/4 + \\sigma T_a^4 = \\sigma T_s^4$. Substituting the first into the second gives $2\\sigma T_a^4 = \\sigma T_s^4 \\implies T_s = 2^{1/4} T_a \\approx 1.189\\,T_a$.",
            "**(c) Albedo drop:** Original $T_{\\text{eq}} = \\left(\\frac{0.70 \\times 1361}{4 \\times 5.67\\times 10^{-8}}\\right)^{1/4} = 254.6\\text{ K}$.",
            "New $T_{\\text{eq}}' = \\left(\\frac{0.74 \\times 1361}{4 \\times 5.67\\times 10^{-8}}\\right)^{1/4} = 258.2\\text{ K}$.",
            "Temperature rise: $\\Delta T_{\\text{eq}} = 258.2 - 254.6 = +3.6\\text{ K}$ ($+3.6^\\circ\\text{C}$)."
          ],
          finalAnswer: "$T_s = 2^{1/4} T_a$; Albedo drop raises $T_{\\text{eq}}$ by **$+3.6\\text{ K}$**."
        }
      }
    ]
  }
};
