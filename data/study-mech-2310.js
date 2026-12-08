// ============================================================================
// MECH 2310 (L2) — Thermodynamics: Detailed Notes & Written Mock Paper
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["mech-2310"] = {
  detailedNotes: [
    {
      id: "m2310-note-1",
      title: "1. Pure Substances, Property Diagrams ($T\\text{–}v$, $P\\text{–}v$) & Steam Tables",
      subtitle: "Identifying Phase Regions, Quality x & Compressed Liquid Approximation",
      concepts: [
        "By the **State Postulate**, any two independent intensive properties fix the thermodynamic state of a pure substance. On a $T\\text{–}v$ diagram, the **vapor dome** separates three regions: **Compressed Liquid** (left of saturated liquid line $v_f$), **Saturated Liquid–Vapor Mixture** (under the dome, $T = T_{\\text{sat}}(P)$), and **Superheated Vapor** (right of saturated vapor line $v_g$).",
        "Inside the vapor dome, temperature and pressure are **NOT independent** ($T = T_{\\text{sat}}(P)$), so you need a second property like **quality** $x = m_g / m_{\\text{tot}}$ ($0 \\le x \\le 1$) to fix the state: $$y = y_f + x\\,y_{fg} \\qquad (y \\in \\{v, u, h, s\\}).$$",
        "Constant-pressure lines slope **upward to the right** on a $T\\text{–}v$ diagram (flat horizontally inside the dome); constant-temperature lines slope **downward to the right** on a $P\\text{–}v$ diagram (flat horizontally inside the dome)."
      ],
      diagramSvg: `<svg viewBox="0 0 540 190" width="540" height="190" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Axes -->
        <line x1="60" y1="160" x2="480" y2="160" stroke="currentColor" stroke-width="2"/>
        <line x1="60" y1="20" x2="60" y2="160" stroke="currentColor" stroke-width="2"/>
        <text x="472" y="176" fill="currentColor" font-size="12" font-weight="700">v (m³/kg)</text>
        <text x="26" y="30" fill="currentColor" font-size="12" font-weight="700">T (°C)</text>
        <!-- Vapor Dome -->
        <path d="M 110 156 Q 210 15 390 156" fill="rgba(220,38,38,0.10)" stroke="#dc2626" stroke-width="2.5"/>
        <circle cx="222" cy="48" r="4" fill="#dc2626"/>
        <text x="230" y="44" fill="#dc2626" font-size="11" font-weight="700">Critical Point (CP)</text>
        <!-- Constant P isobar -->
        <polyline points="85,148 148,100 315,100 435,34" fill="none" stroke="#2563eb" stroke-width="2.2"/>
        <text x="400" y="30" fill="#2563eb" font-size="11" font-weight="700">P = const</text>
        <circle cx="148" cy="100" r="3.5" fill="#2563eb"/><text x="134" y="92" fill="#2563eb" font-size="10" font-weight="700">v_f (x=0)</text>
        <circle cx="315" cy="100" r="3.5" fill="#2563eb"/><text x="318" y="96" fill="#2563eb" font-size="10" font-weight="700">v_g (x=1)</text>
        <!-- Region labels -->
        <text x="68" y="75" fill="currentColor" font-size="10" font-weight="600">Compressed</text>
        <text x="76" y="88" fill="currentColor" font-size="10" font-weight="600">Liquid</text>
        <text x="180" y="136" fill="currentColor" font-size="11" font-weight="700">Saturated Mixture (0 &lt; x &lt; 1)</text>
        <text x="372" y="120" fill="currentColor" font-size="10" font-weight="600">Superheated</text>
        <text x="382" y="133" fill="currentColor" font-size="10" font-weight="600">Vapor</text>
      </svg>`,
      diagramCaption: "Figure 3.1: T–v property diagram with the saturation vapor dome and a constant-pressure (isobaric) heating path.",
      methodSteps: [
        "Given $(P, T)$: look up $T_{\\text{sat}}$ at $P$ (Table A-5). If $T < T_{\\text{sat}} \\to$ Compressed Liquid; if $T > T_{\\text{sat}} \\to$ Superheated Vapor (Table A-6).",
        "Given $(P, v)$ or $(T, v)$: compare $v$ with $v_f$ and $v_g$. If $v_f \\le v \\le v_g$, compute $x = (v - v_f)/(v_g - v_f)$ and evaluate $u, h, s$ via $y = y_f + x y_{fg}$.",
        "If Compressed Liquid tables (Table A-7) don't cover your low pressure, approximate $v \\approx v_{f@T}$, $u \\approx u_{f@T}$, $s \\approx s_{f@T}$, and $h \\approx h_{f@T} + v_{f@T}(P - P_{\\text{sat}@T})$."
      ],
      workedExample: {
        problem: "A rigid $0.5\\text{ m}^3$ tank holds $2\\text{ kg}$ of water at $P = 200\\text{ kPa}$ ($T_{\\text{sat}} = 120.2^\\circ\\text{C}$, $v_f = 0.001061$, $v_g = 0.88578\\text{ m}^3/\\text{kg}$, $u_f = 504.5$, $u_{fg} = 2024.6\\text{ kJ/kg}$). Find the phase, quality $x$, and total internal energy $U$.",
        steps: [
          "Compute specific volume: $v = V/m = 0.5 / 2 = 0.250\\text{ m}^3/\\text{kg}$.",
          "Compare with $v_f$ and $v_g$: $0.001061 < 0.250 < 0.88578 \\implies$ **Saturated Liquid–Vapor Mixture** at $T = 120.2^\\circ\\text{C}$.",
          "Quality: $x = \\frac{0.250 - 0.001061}{0.88578 - 0.001061} = 0.2814$.",
          "Specific & total internal energy: $u = 504.5 + 0.2814(2024.6) = 1074.2\\text{ kJ/kg} \\implies U = mu = 2(1074.2) = 2148.4\\text{ kJ}$."
        ],
        answer: "Saturated mixture ($T = 120.2^\\circ\\text{C}$), $x = 0.281$, $U = 2148\\text{ kJ}$."
      },
      examTraps: [
        "NEVER use $PV = mRT$ for steam or R-134a unless the problem explicitly states to treat it as an ideal gas!",
        "In a **rigid tank**, $V = \\text{const}$ and $m = \\text{const} \\implies v_2 = v_1$ (vertical line on $T\\text{–}v$ and $P\\text{–}v$ diagrams!)."
      ]
    },
    {
      id: "m2310-note-2",
      title: "2. Closed-System Boundary Work & First Law ($Q - W = \\Delta U$)",
      subtitle: "Piston–Cylinder Devices, Stops, Springs & Polytropic Processes",
      concepts: [
        "For a fixed mass inside a piston–cylinder device, moving boundary work is the area under the $P\\text{–}V$ process path: $$W_b = \\int_{V_1}^{V_2} P\\,dV.$$ It is **positive** during expansion ($V_2 > V_1$) and **negative** during compression ($V_2 < V_1$).",
        "Special case — **Constant-pressure piston** (no stops, no spring, no electrical/shaft work): $W_b = P(V_2 - V_1)$, so the First Law $Q_{\\text{in}} = \\Delta U + P\\Delta V = \\Delta H = m(h_2 - h_1)$!",
        "For a **linear spring-loaded piston**, pressure varies linearly with volume from $(V_1, P_1)$ to $(V_2, P_2)$, so boundary work is simply the trapezoid area: $W_b = \\frac{P_1 + P_2}{2}(V_2 - V_1)$."
      ],
      diagramSvg: `<svg viewBox="0 0 540 175" width="540" height="175" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- P-v diagram with stops -->
        <line x1="65" y1="145" x2="275" y2="145" stroke="currentColor" stroke-width="2"/>
        <line x1="65" y1="20" x2="65" y2="145" stroke="currentColor" stroke-width="2"/>
        <text x="260" y="162" fill="currentColor" font-size="11" font-weight="700">V</text>
        <text x="44" y="28" fill="currentColor" font-size="11" font-weight="700">P</text>
        <!-- Shaded W_b -->
        <rect x="105" y="95" width="110" height="50" fill="rgba(37,99,235,0.18)"/>
        <polyline points="105,95 215,95 215,42" fill="none" stroke="#2563eb" stroke-width="2.5"/>
        <circle cx="105" cy="95" r="4" fill="#dc2626"/><text x="92" y="88" fill="#dc2626" font-size="11" font-weight="700">1</text>
        <circle cx="215" cy="95" r="4" fill="#dc2626"/><text x="223" y="98" fill="#dc2626" font-size="11" font-weight="700">2 (hits stops)</text>
        <circle cx="215" cy="42" r="4" fill="#dc2626"/><text x="223" y="45" fill="#dc2626" font-size="11" font-weight="700">3 (V = const)</text>
        <text x="122" y="125" fill="#2563eb" font-size="11" font-weight="700">W_b = P₁(V₂-V₁)</text>
        <!-- Right text guide -->
        <rect x="315" y="24" width="205" height="122" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="328" y="48" fill="currentColor" font-size="11" font-weight="700">Two-Stage Piston w/ Stops:</text>
        <text x="328" y="72" fill="currentColor" font-size="11">1→2: Free piston (P = const)</text>
        <text x="328" y="94" fill="currentColor" font-size="11">2→3: Hits stops (V = const, W=0)</text>
        <text x="328" y="122" fill="#dc2626" font-size="11" font-weight="700">Q_13 = m(u₃ - u₁) + W_b,12</text>
      </svg>`,
      diagramCaption: "Figure 3.2: P–V diagram of a piston–cylinder device hitting upper stops — boundary work occurs only during the constant-pressure segment 1→2.",
      methodSteps: [
        "Sketch the process on a $P\\text{–}V$ diagram first (especially for pistons with stops or springs!).",
        "Compute $W_b = \\int P\\,dV$ from the $P\\text{–}V$ area (watch units: $\\text{kPa} \\times \\text{m}^3 = \\text{kJ}$!).",
        "Apply $Q_{\\text{in}} - W_b - W_{\\text{other}} = m(u_2 - u_1)$ (remember electrical work entering a resistor inside the tank is $W_{e,\\text{in}} = +VI\\Delta t$, i.e., $W_{\\text{other}} = -VI\\Delta t$)."
      ],
      workedExample: {
        problem: "Air ($m = 1.5\\text{ kg}$, $c_v = 0.718\\text{ kJ/(kg}\\cdot\\text{K)}$, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$) is compressed polytropically ($PV^{1.3} = C$) from $100\\text{ kPa}, 300\\text{ K}$ to $500\\text{ kPa}$. Find $T_2$, $W_b$, and $Q_{\\text{in}}$.",
        steps: [
          "Polytropic ideal-gas temperature: $T_2 = T_1 (P_2/P_1)^{(n-1)/n} = 300(5)^{0.3/1.3} = 300(1.4496) = 434.9\\text{ K}$.",
          "Polytropic boundary work: $W_b = \\frac{mR(T_2 - T_1)}{1 - n} = \\frac{1.5(0.287)(434.9 - 300)}{1 - 1.3} = \\frac{58.07}{-0.3} = -193.6\\text{ kJ}$ (work done ON gas).",
          "Internal energy change: $\\Delta U = m c_v (T_2 - T_1) = 1.5(0.718)(134.9) = +145.3\\text{ kJ}$.",
          "First Law: $Q_{\\text{in}} = \\Delta U + W_b = 145.3 + (-193.6) = -48.3\\text{ kJ}$ ($48.3\\text{ kJ}$ of heat rejected)."
        ],
        answer: "$T_2 = 434.9\\text{ K}$, $W_b = -193.6\\text{ kJ}$, $Q_{\\text{out}} = 48.3\\text{ kJ}$."
      },
      examTraps: [
        "Never forget the sign of $W_b$: compression has $V_2 < V_1$, so $W_b < 0$!",
        "When a piston hits stops, do NOT use $Q = \\Delta H$ across the whole process—pressure changes after hitting the stops, so always use $Q = \\Delta U + W_b$!"
      ]
    },
    {
      id: "m2310-note-3",
      title: "3. Control Volumes (Steady-Flow Devices) & Second Law / Entropy",
      subtitle: "Turbines, Compressors, Nozzles, Heat Exchangers & $T\\text{–}s$ Diagrams",
      concepts: [
        "For steady-flow open systems, mass conservation gives $\\sum \\dot{m}_{\\text{in}} = \\sum \\dot{m}_{\\text{out}}$ and the **Steady-Flow Energy Equation (SFEE)** uses enthalpy $h = u + Pv$: $$\\dot{Q}_{\\text{in}} + \\sum \\dot{m}_{\\text{in}}\\left(h + \\frac{V^2}{2} + gz\\right)_{\\text{in}} = \\dot{W}_{\\text{out}} + \\sum \\dot{m}_{\\text{out}}\\left(h + \\frac{V^2}{2} + gz\\right)_{\\text{out}}.$$",
        "By the **Second Law & Entropy Balance**, real adiabatic turbines and compressors are irreversible ($s_{2a} > s_1$). On a $T\\text{–}s$ diagram, an ideal **isentropic** process ($1 \\to 2s$) is a vertical line, while the actual irreversible process ($1 \\to 2a$) curves to the **right** ($s_{2a} > s_1$).",
        "Isentropic efficiencies compare actual vs. isentropic enthalpy drops/rises: $$\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}} \\le 1, \\qquad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1} \\le 1.$$"
      ],
      diagramSvg: `<svg viewBox="0 0 540 185" width="540" height="185" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Left: Turbine T-s -->
        <line x1="45" y1="150" x2="235" y2="150" stroke="currentColor" stroke-width="1.8"/>
        <line x1="45" y1="22" x2="45" y2="150" stroke="currentColor" stroke-width="1.8"/>
        <text x="228" y="165" fill="currentColor" font-size="11" font-weight="700">s</text>
        <text x="30" y="30" fill="currentColor" font-size="11" font-weight="700">T</text>
        <path d="M 75 68 Q 140 52 215 34" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/>
        <path d="M 75 128 Q 140 112 215 92" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/>
        <text x="195" y="30" fill="currentColor" font-size="10">P₁</text>
        <text x="195" y="88" fill="currentColor" font-size="10">P₂</text>
        <line x1="125" y1="56" x2="125" y2="116" stroke="#0d9488" stroke-width="2.5"/>
        <line x1="125" y1="56" x2="162" y2="106" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <circle cx="125" cy="56" r="3.5" fill="currentColor"/><text x="112" y="50" fill="currentColor" font-size="11" font-weight="700">1</text>
        <circle cx="125" cy="116" r="3.5" fill="#0d9488"/><text x="108" y="132" fill="#0d9488" font-size="11" font-weight="700">2s</text>
        <circle cx="162" cy="106" r="3.5" fill="#dc2626"/><text x="167" y="114" fill="#dc2626" font-size="11" font-weight="700">2a</text>
        <text x="72" y="176" fill="currentColor" font-size="11" font-weight="700">Adiabatic Turbine (s_2a &gt; s_1)</text>
        <!-- Right: Compressor T-s -->
        <line x1="315" y1="150" x2="505" y2="150" stroke="currentColor" stroke-width="1.8"/>
        <line x1="315" y1="22" x2="315" y2="150" stroke="currentColor" stroke-width="1.8"/>
        <text x="498" y="165" fill="currentColor" font-size="11" font-weight="700">s</text>
        <text x="300" y="30" fill="currentColor" font-size="11" font-weight="700">T</text>
        <path d="M 345 68 Q 410 52 485 34" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/>
        <path d="M 345 128 Q 410 112 485 92" fill="none" stroke="currentColor" stroke-width="1.4" stroke-dasharray="4,3"/>
        <text x="465" y="30" fill="currentColor" font-size="10">P₂</text>
        <text x="465" y="88" fill="currentColor" font-size="10">P₁</text>
        <line x1="395" y1="116" x2="395" y2="56" stroke="#0d9488" stroke-width="2.5"/>
        <line x1="395" y1="116" x2="432" y2="46" stroke="#dc2626" stroke-width="2.5" stroke-dasharray="5,3"/>
        <circle cx="395" cy="116" r="3.5" fill="currentColor"/><text x="382" y="132" fill="currentColor" font-size="11" font-weight="700">1</text>
        <circle cx="395" cy="56" r="3.5" fill="#0d9488"/><text x="378" y="50" fill="#0d9488" font-size="11" font-weight="700">2s</text>
        <circle cx="432" cy="46" r="3.5" fill="#dc2626"/><text x="438" y="48" fill="#dc2626" font-size="11" font-weight="700">2a</text>
        <text x="332" y="176" fill="currentColor" font-size="11" font-weight="700">Adiabatic Compressor (s_2a &gt; s_1)</text>
      </svg>`,
      diagramCaption: "Figure 3.3: T–s diagrams for an adiabatic turbine (left) and compressor (right) — irreversibility always shifts state 2a to higher entropy.",
      methodSteps: [
        "Fix inlet state 1 ($h_1, s_1$) from tables or ideal gas relations.",
        "Find ideal exit state $2s$ using $s_{2s} = s_1$ and exit pressure $P_2$ (for ideal gases with constant $k$: $T_{2s} = T_1(P_2/P_1)^{(k-1)/k}$).",
        "Use $\\eta_T$ or $\\eta_C$ to solve for actual exit enthalpy $h_{2a}$ (or $T_{2a}$), then compute actual power $\\dot{W}_a = \\dot{m}|h_1 - h_{2a}|$ and entropy generation $\\dot{S}_{\\text{gen}} = \\dot{m}(s_{2a} - s_1)$."
      ],
      workedExample: {
        problem: "Air ($c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.4$) enters an adiabatic compressor at $100\\text{ kPa}, 300\\text{ K}$ with $\\dot{m} = 2\\text{ kg/s}$ and exits at $600\\text{ kPa}$. If $\\eta_C = 82\\%$, find $T_{2a}$ and the required compressor power $\\dot{W}_{\\text{in}}$.",
        steps: [
          "Isentropic exit temperature: $T_{2s} = T_1(P_2/P_1)^{(k-1)/k} = 300(6)^{0.4/1.4} = 300(1.6685) = 500.6\\text{ K}$.",
          "Use $\\eta_C = \\frac{T_{2s} - T_1}{T_{2a} - T_1}$: $0.82 = \\frac{500.6 - 300}{T_{2a} - 300} \\implies T_{2a} = 300 + \\frac{200.6}{0.82} = 544.6\\text{ K}$.",
          "Compressor power: $\\dot{W}_{\\text{in}} = \\dot{m}c_p(T_{2a} - T_1) = 2(1.005)(544.6 - 300) = 491.6\\text{ kW}$."
        ],
        answer: "$T_{2a} = 544.6\\text{ K}$, $\\dot{W}_{\\text{in}} = 491.6\\text{ kW}$."
      },
      examTraps: [
        "Never invert $\\eta_C$! A real compressor requires **MORE** work than an ideal one, so $T_{2a} > T_{2s}$ and $\\eta_C = w_s / w_a$.",
        "In nozzle/diffuser SFEE calculations, ALWAYS divide $V^2/2$ (in $\\text{m}^2/\\text{s}^2$) by **1000** before adding/subtracting $h$ (in $\\text{kJ/kg}$)!"
      ]
    }
  ],
  practicePaper: {
    title: "MECH 2310 — Final Exam Written Practice Paper",
    durationMinutes: 150,
    totalMarks: 100,
    instructions: "Answer ALL 5 written questions. No multiple-choice questions. Sketch all requested P–v and T–s diagrams clearly with saturation lines or isobars labeled. Use SI units throughout.",
    questions: [
      {
        id: "m2310-p-q1",
        number: 1,
        title: "Piston–Cylinder Device with Upper Stops (Steam)",
        marks: 20,
        topic: "Ch 3 & 4: Pure Substances & Closed Systems",
        type: "graph",
        stem: "A vertical piston–cylinder device initially contains $m = 2\\text{ kg}$ of saturated liquid–vapor water mixture at $P_1 = 200\\text{ kPa}$ with quality $x_1 = 0.25$. Heat is added slowly until the piston hits a set of upper stops where the cylinder volume is $V_2 = 1.0\\text{ m}^3$. Heating continues until the final pressure reaches $P_3 = 500\\text{ kPa}$. *(Given at $200\\text{ kPa}$: $v_f = 0.001061, v_g = 0.88578\\text{ m}^3/\\text{kg}, u_f = 504.5, u_{fg} = 2024.6\\text{ kJ/kg}$. At $500\\text{ kPa}, v_3 = 0.50\\text{ m}^3/\\text{kg}$: superheated steam with $T_3 = 278^\\circ\\text{C}, u_3 = 2770\\text{ kJ/kg}$.)*",
        parts: [
          { label: "(a)", marks: 5, text: "Calculate the initial volume $V_1$ and initial specific internal energy $u_1$." },
          { label: "(b)", marks: 5, text: "Sketch the entire process $1 \\to 2 \\to 3$ on a $P\\text{–}v$ diagram relative to the saturation vapor dome." },
          { label: "(c)", marks: 5, text: "Calculate the total boundary work $W_{b,13}$ done by the steam (in $\\text{kJ}$)." },
          { label: "(d)", marks: 5, text: "Calculate the total heat transfer $Q_{\\text{in},13}$ (in $\\text{kJ}$)." }
        ],
        solution: {
          steps: [
            "**(a) State 1:** $v_1 = 0.001061 + 0.25(0.88578 - 0.001061) = 0.2222\\text{ m}^3/\\text{kg} \\implies V_1 = m v_1 = 0.4445\\text{ m}^3$. $u_1 = 504.5 + 0.25(2024.6) = 1010.7\\text{ kJ/kg}$.",
            "**(b) $P\\text{–}v$ Diagram:** $1 \\to 2$ is a horizontal isobaric expansion at $200\\text{ kPa}$ from $v_1 = 0.2222$ to $v_2 = V_2/m = 0.50\\text{ m}^3/\\text{kg}$ (still under dome since $0.50 < v_g$). $2 \\to 3$ is a vertical isochoric line at $v = 0.50\\text{ m}^3/\\text{kg}$ rising to $500\\text{ kPa}$ in the superheated region.",
            "**(c) Boundary Work:** $W_{b,12} = P_1(V_2 - V_1) = 200(1.0 - 0.4445) = 111.1\\text{ kJ}$; $W_{b,23} = 0$ (constant volume). Total $W_{b,13} = 111.1\\text{ kJ}$.",
            "**(d) Heat Transfer:** $Q_{\\text{in},13} = m(u_3 - u_1) + W_{b,13} = 2(2770 - 1010.7) + 111.1 = 3518.6 + 111.1 = 3629.7\\text{ kJ}$."
          ],
          finalAnswer: "$V_1 = 0.444\\text{ m}^3$, $W_{b,13} = 111.1\\text{ kJ}$, $Q_{\\text{in},13} = 3630\\text{ kJ}$."
        }
      },
      {
        id: "m2310-p-q2",
        number: 2,
        title: "Steady-Flow Adiabatic Nozzle & Diffuser Analysis",
        marks: 20,
        topic: "Ch 5: Control Volumes",
        type: "written",
        stem: "Air ($R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$) enters a steady-flow adiabatic nozzle at $P_1 = 300\\text{ kPa}$, $T_1 = 200^\\circ\\text{C}$, and velocity $V_1 = 40\\text{ m/s}$ through an inlet area $A_1 = 0.08\\text{ m}^2$. It exits at $P_2 = 100\\text{ kPa}$ and $T_2 = 90^\\circ\\text{C}$.",
        parts: [
          { label: "(a)", marks: 6, text: "Determine the inlet specific volume $v_1$ and mass flow rate $\\dot{m}$ (in $\\text{kg/s}$)." },
          { label: "(b)", marks: 8, text: "Apply the Steady-Flow Energy Equation to calculate the exit velocity $V_2$ (in $\\text{m/s}$)." },
          { label: "(c)", marks: 6, text: "Calculate the exit cross-sectional area $A_2$ (in $\\text{m}^2$)." }
        ],
        solution: {
          steps: [
            "**(a) Mass flow:** $T_1 = 473.15\\text{ K}$, $T_2 = 363.15\\text{ K}$. $v_1 = \\frac{RT_1}{P_1} = \\frac{0.287(473.15)}{300} = 0.4526\\text{ m}^3/\\text{kg}$. $\\dot{m} = \\frac{A_1 V_1}{v_1} = \\frac{0.08(40)}{0.4526} = 7.07\\text{ kg/s}$.",
            "**(b) Exit velocity:** Adiabatic nozzle ($\\dot{Q} = 0, \\dot{W} = 0, \\Delta pe = 0$): $h_1 + \\frac{V_1^2}{2000} = h_2 + \\frac{V_2^2}{2000} \\implies \\frac{V_2^2 - 40^2}{2000} = c_p(T_1 - T_2) = 1.005(110) = 110.55\\text{ kJ/kg}$.",
            "Solve: $V_2^2 = 1600 + 221,100 = 222,700 \\implies V_2 = 471.9\\text{ m/s}$.",
            "**(c) Exit area:** $v_2 = \\frac{RT_2}{P_2} = \\frac{0.287(363.15)}{100} = 1.042\\text{ m}^3/\\text{kg}$. $A_2 = \\frac{\\dot{m} v_2}{V_2} = \\frac{7.07(1.042)}{471.9} = 0.0156\\text{ m}^2$."
          ],
          finalAnswer: "$\\dot{m} = 7.07\\text{ kg/s}$, $V_2 = 471.9\\text{ m/s}$, $A_2 = 0.0156\\text{ m}^2$."
        }
      },
      {
        id: "m2310-p-q3",
        number: 3,
        title: "Heat Exchanger Mixing Chamber & Entropy Generation",
        marks: 20,
        topic: "Ch 5 & 7: Control Volume & Entropy Balance",
        type: "written",
        stem: "In a steady-flow adiabatic mixing chamber at $P = 200\\text{ kPa}$, hot water at $T_1 = 80^\\circ\\text{C}$ ($h_1 = 335.0\\text{ kJ/kg}$, $s_1 = 1.075\\text{ kJ/(kg}\\cdot\\text{K)}$) enters at $\\dot{m}_1 = 2\\text{ kg/s}$ and mixes with cold water at $T_2 = 20^\\circ\\text{C}$ ($h_2 = 83.9\\text{ kJ/kg}$, $s_2 = 0.296\\text{ kJ/(kg}\\cdot\\text{K)}$) entering at $\\dot{m}_2 = 3\\text{ kg/s}$.",
        parts: [
          { label: "(a)", marks: 7, text: "Find the exit mass flow rate $\\dot{m}_3$ and exit specific enthalpy $h_3$." },
          { label: "(b)", marks: 6, text: "Estimate the exit temperature $T_3$ using $c_w = 4.18\\text{ kJ/(kg}\\cdot\\text{K)}$ and compute the exit entropy $s_3 \\approx s_2 + c_w\\ln(T_3/T_2)$." },
          { label: "(c)", marks: 7, text: "Calculate the rate of entropy generation $\\dot{S}_{\\text{gen}}$ (in $\\text{kW/K}$) and comment on whether the mixing process is reversible, irreversible, or impossible." }
        ],
        solution: {
          steps: [
            "**(a) Mass & Energy:** $\\dot{m}_3 = 2 + 3 = 5\\text{ kg/s}$. Adiabatic, $\\dot{W} = 0$: $\\dot{m}_1 h_1 + \\dot{m}_2 h_2 = \\dot{m}_3 h_3 \\implies h_3 = \\frac{2(335.0) + 3(83.9)}{5} = \\frac{921.7}{5} = 184.3\\text{ kJ/kg}$.",
            "**(b) Exit $T_3$ & $s_3$:** $T_3 = \\frac{2(80) + 3(20)}{5} = 44.0^\\circ\\text{C} = 317.15\\text{ K}$. $s_3 \\approx 0.296 + 4.18\\ln(317.15/293.15) = 0.296 + 0.329 = 0.625\\text{ kJ/(kg}\\cdot\\text{K)}$.",
            "**(c) Entropy Generation:** $\\dot{S}_{\\text{gen}} = \\dot{m}_3 s_3 - \\dot{m}_1 s_1 - \\dot{m}_2 s_2 = 5(0.625) - 2(1.075) - 3(0.296) = 3.125 - 2.150 - 0.888 = +0.087\\text{ kW/K}$.",
            "Since $\\dot{S}_{\\text{gen}} > 0$, mixing fluids at different temperatures is **irreversible** (and thermodynamically possible)."
          ],
          finalAnswer: "$\\dot{m}_3 = 5\\text{ kg/s}$, $h_3 = 184.3\\text{ kJ/kg}$, $T_3 = 44^\\circ\\text{C}$, $\\dot{S}_{\\text{gen}} = +0.087\\text{ kW/K}$ (Irreversible)."
        }
      },
      {
        id: "m2310-p-q4",
        number: 4,
        title: "Carnot Cycle & Coupled Heat Engine–Heat Pump System",
        marks: 20,
        topic: "Ch 6: Second Law of Thermodynamics",
        type: "graph",
        stem: "A reversible Carnot heat engine operates between a geothermal source at $T_H = 500\\text{ K}$ and the environment at $T_0 = 300\\text{ K}$, absorbing $\\dot{Q}_H = 1200\\text{ kW}$. All of its work output drives a Carnot heat pump that heats a building at $T_{\\text{room}} = 295\\text{ K}$ by extracting heat from cold outdoor air at $T_{\\text{out}} = 270\\text{ K}$.",
        parts: [
          { label: "(a)", marks: 5, text: "Sketch the Carnot heat engine cycle on a $T\\text{–}s$ diagram, clearly labeling all four reversible processes." },
          { label: "(b)", marks: 7, text: "Calculate the thermal efficiency $\\eta_{\\text{HE}}$ and net power output $\\dot{W}_{\\text{net}}$ of the Carnot engine." },
          { label: "(c)", marks: 8, text: "Calculate the $\\text{COP}_{\\text{HP}}$ of the Carnot heat pump and the total rate of heating $\\dot{Q}_{\\text{building}}$ delivered to the building." }
        ],
        solution: {
          steps: [
            "**(a) Carnot $T\\text{–}s$ Diagram:** A rectangle bounded by two horizontal isotherms ($T_H = 500\\text{ K}$ heat addition, $T_0 = 300\\text{ K}$ heat rejection) and two vertical isentropes (reversible adiabatic expansion and compression).",
            "**(b) Heat Engine:** $\\eta_{\\text{HE}} = 1 - \\frac{300}{500} = 0.40 = 40\\%$. Power output: $\\dot{W}_{\\text{net}} = \\eta_{\\text{HE}}\\dot{Q}_H = 0.40(1200) = 480\\text{ kW}$.",
            "**(c) Heat Pump:** $\\text{COP}_{\\text{HP}} = \\frac{T_{\\text{room}}}{T_{\\text{room}} - T_{\\text{out}}} = \\frac{295}{295 - 270} = \\frac{295}{25} = 11.8$.",
            "Heating delivered: $\\dot{Q}_{\\text{building}} = \\text{COP}_{\\text{HP}} \\cdot \\dot{W}_{\\text{net}} = 11.8 \\times 480 = 5664\\text{ kW}$."
          ],
          finalAnswer: "$\\eta_{\\text{HE}} = 40\\%$, $\\dot{W}_{\\text{net}} = 480\\text{ kW}$, $\\text{COP}_{\\text{HP}} = 11.8$, $\\dot{Q}_{\\text{building}} = 5664\\text{ kW}$."
        }
      },
      {
        id: "m2310-p-q5",
        number: 5,
        title: "Adiabatic Gas Turbine — Isentropic Efficiency & $T\\text{–}s$ Sketch",
        marks: 20,
        topic: "Ch 7: Entropy & Isentropic Efficiency",
        type: "graph",
        stem: "Hot air ($c_p = 1.005\\text{ kJ/(kg}\\cdot\\text{K)}$, $R = 0.287\\text{ kJ/(kg}\\cdot\\text{K)}$, $k = 1.4$) enters an adiabatic gas turbine at $P_1 = 800\\text{ kPa}$, $T_1 = 1100\\text{ K}$ with mass flow rate $\\dot{m} = 5\\text{ kg/s}$, and expands to $P_2 = 100\\text{ kPa}$. The turbine has an isentropic efficiency $\\eta_T = 85\\%$.",
        parts: [
          { label: "(a)", marks: 5, text: "Sketch both the ideal ($1 \\to 2s$) and actual ($1 \\to 2a$) expansion processes on a $T\\text{–}s$ diagram between the $P_1$ and $P_2$ isobars." },
          { label: "(b)", marks: 7, text: "Calculate the isentropic exit temperature $T_{2s}$, actual exit temperature $T_{2a}$, and actual turbine shaft power $\\dot{W}_a$ (in $\\text{kW}$)." },
          { label: "(c)", marks: 8, text: "Calculate the specific entropy generation $s_{\\text{gen}} = s_{2a} - s_1$ (in $\\text{kJ/(kg}\\cdot\\text{K)}$) and total rate of entropy generation $\\dot{S}_{\\text{gen}}$." }
        ],
        solution: {
          steps: [
            "**(b) Isentropic exit:** $T_{2s} = T_1 (P_2/P_1)^{(k-1)/k} = 1100 (100/800)^{0.4/1.4} = 1100 (0.125)^{0.2857} = 1100(0.5520) = 607.3\\text{ K}$.",
            "**Actual exit:** $\\eta_T = \\frac{T_1 - T_{2a}}{T_1 - T_{2s}} \\implies T_{2a} = 1100 - 0.85(1100 - 607.3) = 1100 - 418.8 = 681.2\\text{ K}$.",
            "**Power:** $\\dot{W}_a = \\dot{m}c_p(T_1 - T_{2a}) = 5(1.005)(1100 - 681.2) = 2104.5\\text{ kW}$.",
            "**(c) Entropy generation:** Since adiabatic, $s_{\\text{gen}} = s_{2a} - s_1 = c_p\\ln(T_{2a}/T_1) - R\\ln(P_2/P_1) = 1.005\\ln(681.2/1100) - 0.287\\ln(1/8) = -0.4816 + 0.5968 = +0.1152\\text{ kJ/(kg}\\cdot\\text{K)}$. Total: $\\dot{S}_{\\text{gen}} = 5(0.1152) = 0.576\\text{ kW/K}$."
          ],
          finalAnswer: "$T_{2s} = 607.3\\text{ K}$, $T_{2a} = 681.2\\text{ K}$, $\\dot{W}_a = 2105\\text{ kW}$, $\\dot{S}_{\\text{gen}} = 0.576\\text{ kW/K}$."
        }
      }
    ]
  }
};
