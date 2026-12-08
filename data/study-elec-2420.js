// ============================================================================
// ELEC 2420 (L1) — Basic Electronics: Detailed Notes & Written Mock Paper
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["elec-2420"] = {
  detailedNotes: [
    {
      id: "e2420-note-1",
      title: "1. DC Circuit Analysis, Thévenin Equivalent & Op-Amp Circuits",
      subtitle: "Nodal Analysis, Dependent-Source R_th & Ideal Op-Amp Golden Rules",
      concepts: [
        "**Nodal Analysis** systematically solves any DC/AC circuit: pick a Ground ($0\\text{ V}$) node, label every non-reference node voltage $V_1, V_2, \\dots$, and apply KCL ($\\sum I_{\\text{out}} = 0$). Whenever a voltage source sits between two non-reference nodes, wrap them in a **Supernode** (write 1 combined KCL equation + 1 constraint equation $V_a - V_b = V_s$).",
        "To find a **Thévenin Equivalent** $(V_{\\text{th}}, R_{\\text{th}})$: (1) remove load $R_L$ and find open-circuit voltage $V_{\\text{th}} = V_{ab}$; (2) if there are NO dependent sources, turn off independent sources ($V \\to$ short, $I \\to$ open) and combine resistors to get $R_{\\text{th}}$. If a **dependent source** is present, turn off independent sources, apply a $1\\text{ V}$ test voltage (or $1\\text{ A}$ test current), and compute $R_{\\text{th}} = V_{\\text{test}}/I_{\\text{test}}$.",
        "For **Ideal Op-Amps** with negative feedback (output connected back to the inverting `−` input): $$i_+ = i_- = 0, \\qquad v_+ = v_- \\;\\text{(virtual short)}.$$ Write KCL at the `−` and `+` input nodes—NEVER at the output node!"
      ],
      diagramSvg: `<svg viewBox="0 0 540 175" width="540" height="175" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Inverting Op-Amp schematic -->
        <polygon points="230,55 230,135 315,95" fill="rgba(217,119,6,0.14)" stroke="#d97706" stroke-width="2.5"/>
        <text x="240" y="84" fill="currentColor" font-size="14" font-weight="700">−</text>
        <text x="240" y="118" fill="currentColor" font-size="14" font-weight="700">+</text>
        <!-- Non-inverting to GND -->
        <line x1="230" y1="112" x2="195" y2="112" stroke="currentColor" stroke-width="2"/>
        <line x1="195" y1="112" x2="195" y2="142" stroke="currentColor" stroke-width="2"/>
        <line x1="183" y1="142" x2="207" y2="142" stroke="currentColor" stroke-width="2"/>
        <line x1="188" y1="148" x2="202" y2="148" stroke="currentColor" stroke-width="2"/>
        <text x="155" y="132" fill="#0d9488" font-size="10" font-weight="700">v_+ = 0</text>
        <!-- Input resistor R_in -->
        <line x1="65" y1="78" x2="115" y2="78" stroke="currentColor" stroke-width="2"/>
        <rect x="115" y="69" width="52" height="18" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>
        <text x="128" y="82" fill="currentColor" font-size="10" font-weight="700">R_in</text>
        <line x1="167" y1="78" x2="230" y2="78" stroke="currentColor" stroke-width="2"/>
        <text x="38" y="82" fill="#2563eb" font-size="11" font-weight="700">v_in</text>
        <!-- Virtual ground dot -->
        <circle cx="195" cy="78" r="3.5" fill="#dc2626"/>
        <text x="172" y="64" fill="#dc2626" font-size="10" font-weight="700">v_- = 0 (i_-=0)</text>
        <!-- Feedback loop R_f -->
        <line x1="195" y1="78" x2="195" y2="28" stroke="currentColor" stroke-width="2"/>
        <line x1="195" y1="28" x2="245" y2="28" stroke="currentColor" stroke-width="2"/>
        <rect x="245" y="19" width="52" height="18" fill="var(--surface)" stroke="currentColor" stroke-width="2"/>
        <text x="262" y="32" fill="currentColor" font-size="10" font-weight="700">R_f</text>
        <line x1="297" y1="28" x2="345" y2="28" stroke="currentColor" stroke-width="2"/>
        <line x1="345" y1="28" x2="345" y2="95" stroke="currentColor" stroke-width="2"/>
        <!-- Output -->
        <line x1="315" y1="95" x2="390" y2="95" stroke="currentColor" stroke-width="2"/>
        <text x="396" y="99" fill="#2563eb" font-size="11" font-weight="700">v_out = -(R_f/R_in)v_in</text>
      </svg>`,
      diagramCaption: "Figure 5.1: Ideal Inverting Op-Amp — negative feedback enforces v_- = v_+ = 0 V (virtual ground) and i_- = 0.",
      methodSteps: [
        "Verify negative feedback exists (path from $v_{\\text{out}}$ to inverting `−` terminal).",
        "Find $v_+$ using KCL / voltage division (since $i_+ = 0$), then set $v_- = v_+$.",
        "Write KCL at the `−` node (using $i_- = 0$) to solve for $v_{\\text{out}}$.",
        "ALWAYS check saturation: if $|v_{\\text{out}}| > V_{\\text{sat}}$, clamp output to $\\pm V_{\\text{sat}}$!"
      ],
      workedExample: {
        problem: "An inverting summing amplifier has $R_f = 20\\text{ k}\\Omega$, $R_1 = 5\\text{ k}\\Omega$ ($v_1 = 1.5\\text{ V}$), $R_2 = 10\\text{ k}\\Omega$ ($v_2 = -2.0\\text{ V}$), and rails $\\pm 12\\text{ V}$. Find $v_{\\text{out}}$.",
        steps: [
          "Since $v_+ = 0$, virtual ground gives $v_- = 0\\text{ V}$.",
          "KCL at `−` node: $\\frac{v_1 - 0}{R_1} + \\frac{v_2 - 0}{R_2} + \\frac{v_{\\text{out}} - 0}{R_f} = 0$.",
          "Solve: $v_{\\text{out}} = -20\\left(\\frac{1.5}{5} + \\frac{-2.0}{10}\\right) = -20(0.3 - 0.2) = -2.0\\text{ V}$ (within $\\pm 12\\text{ V}$)."
        ],
        answer: "$v_{\\text{out}} = -2.0\\text{ V}$"
      },
      examTraps: [
        "Never apply **Superposition** directly to calculate **Power** ($P = I^2 R$ is nonlinear!): sum the voltages or currents first, then compute $P$ at the end.",
        "When cascading two op-amp stages, because an ideal op-amp has zero output impedance, Stage 2 does NOT load Stage 1—simply multiply their gains!"
      ]
    },
    {
      id: "e2420-note-2",
      title: "2. First-Order RC / RL Transients & AC Phasor Analysis",
      subtitle: "The Universal 3-Step Transient Formula & Complex Impedances",
      concepts: [
        "Every first-order RC or RL switching problem obeys the **universal transient formula** for $t \\ge 0$: $$x(t) = x(\\infty) + \\big[x(0^+) - x(\\infty)\\big]e^{-t/\\tau}, \\qquad \\tau_{RC} = R_{\\text{th}} C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}.$$",
        "Physical continuity rules across a switch at $t = 0$: **capacitor voltage cannot jump** ($v_C(0^+) = v_C(0^-)$) and **inductor current cannot jump** ($i_L(0^+) = i_L(0^-)$). In DC steady state ($t = 0^-$ or $t \\to \\infty$), capacitors are **open circuits** and inductors are **short circuits**.",
        "In **AC steady-state**, convert sources to phasors ($A\\cos(\\omega t + \\phi) \\leftrightarrow A\\angle\\phi$) and replace elements by impedances $Z_R = R$, $Z_L = j\\omega L$, $Z_C = 1/(j\\omega C) = -j/(\\omega C)$."
      ],
      diagramSvg: `<svg viewBox="0 0 540 175" width="540" height="175" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- RC Charging Curve -->
        <line x1="60" y1="145" x2="480" y2="145" stroke="currentColor" stroke-width="2"/>
        <line x1="60" y1="20" x2="60" y2="145" stroke="currentColor" stroke-width="2"/>
        <text x="472" y="162" fill="currentColor" font-size="11" font-weight="700">t</text>
        <text x="16" y="30" fill="currentColor" font-size="11" font-weight="700">v_C(t)</text>
        <!-- Steady state asymptote -->
        <line x1="60" y1="40" x2="475" y2="40" stroke="#dc2626" stroke-width="1.5" stroke-dasharray="5,4"/>
        <text x="380" y="32" fill="#dc2626" font-size="11" font-weight="700">v_C(∞) = V_s</text>
        <!-- Exponential charging curve -->
        <path d="M 60 145 Q 115 62 210 46 T 465 40.5" fill="none" stroke="#2563eb" stroke-width="2.8"/>
        <!-- 1 tau point (63.2%) -->
        <line x1="130" y1="79" x2="130" y2="145" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="60" y1="79" x2="130" y2="79" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="4,3"/>
        <circle cx="130" cy="79" r="4" fill="#0d9488"/>
        <text x="122" y="160" fill="#0d9488" font-size="11" font-weight="700">τ</text>
        <text x="138" y="83" fill="#0d9488" font-size="11" font-weight="700">63.2% of V_s</text>
        <!-- 5 tau point -->
        <line x1="410" y1="41" x2="410" y2="145" stroke="currentColor" stroke-width="1.2" stroke-dasharray="3,3"/>
        <text x="396" y="160" fill="currentColor" font-size="11" font-weight="700">5τ (99.3%)</text>
      </svg>`,
      diagramCaption: "Figure 5.2: First-order RC step charging response — reaches 63.2% at t = τ and >99.3% (steady state) by t = 5τ.",
      methodSteps: [
        "**Step 1 ($t = 0^-$):** Draw the pre-switch DC steady-state circuit ($C =$ open, $L =$ short) to find $v_C(0^-)$ or $i_L(0^-)$. By continuity, this equals $v_C(0^+)$ or $i_L(0^+)$.",
        "**Step 2 ($t \\to \\infty$):** Draw the post-switch DC steady-state circuit ($C =$ open, $L =$ short) to find $v_C(\\infty)$ or $i_L(\\infty)$.",
        "**Step 3 ($\\tau$ for $t > 0$):** Turn off independent sources in the **post-switch** circuit and find $R_{\\text{th}}$ across the $C$ or $L$ terminals to compute $\\tau = R_{\\text{th}}C$ or $L/R_{\\text{th}}$.",
        "**Step 4:** Plug into $x(t) = x(\\infty) + [x(0^+) - x(\\infty)]e^{-t/\\tau}$."
      ],
      workedExample: {
        problem: "A capacitor $C = 10\\,\\mu\\text{F}$ is initially charged to $v_C(0^-) = 12\\text{ V}$. At $t = 0$, it is connected across a $2\\text{ k}\\Omega$ resistor in parallel with a $3\\text{ k}\\Omega$ resistor and a $6\\text{ V}$ Thévenin source ($R_{\\text{th}} = 2\\,\\text{k}\\Omega \\parallel 3\\,\\text{k}\\Omega$). Find $v_C(t)$ for $t \\ge 0$.",
        steps: [
          "Initial value: $v_C(0^+) = v_C(0^-) = 12\\text{ V}$.",
          "Final steady-state value: $v_C(\\infty) = 6\\text{ V}$.",
          "Thévenin resistance: $R_{\\text{th}} = \\frac{2 \\times 3}{2 + 3} = 1.2\\text{ k}\\Omega \\implies \\tau = (1.2\\times 10^3)(10\\times 10^{-6}) = 12\\text{ ms} = 0.012\\text{ s}$.",
          "Plug in: $v_C(t) = 6 + (12 - 6)e^{-t/0.012} = 6 + 6e^{-83.3t}\\text{ V}$."
        ],
        answer: "$v_C(t) = 6 + 6e^{-83.3t}\\text{ V}$ ($t \\ge 0$)"
      },
      examTraps: [
        "Always compute $R_{\\text{th}}$ from the **POST-switch ($t > 0$)** circuit—never the pre-switch circuit!",
        "In AC phasor problems, convert $\\sin(\\omega t)$ to $\\cos(\\omega t - 90^\\circ)$ before writing the phasor angle!"
      ]
    },
    {
      id: "e2420-note-3",
      title: "3. Digital Logic: K-Maps, Combinational Blocks & Sequential FSMs",
      subtitle: "Gray-Code Grouping, Don't Cares, Flip-Flop Excitation & State Tables",
      concepts: [
        "A **4-variable Karnaugh Map (K-map)** arranges cells in **Gray code** (`00, 01, 11, 10`) so every physically adjacent cell (including wrap-around top↔bottom and left↔right edges!) differs by exactly 1 bit. Group 1s in largest possible rectangles of size $1, 2, 4, 8, 16$.",
        "**Sequential Logic** introduces memory via clock-synchronized flip-flops. Memorize the **Excitation Tables** (what input causes transition $Q \\to Q^+$): for **D-FF**, $D = Q^+$; for **T-FF**, $T = Q \\oplus Q^+$; for **JK-FF**, $0\\to 0: (0, X)$, $0\\to 1: (1, X)$, $1\\to 0: (X, 1)$, $1\\to 1: (X, 0)$.",
        "Every synchronous counter or **Finite State Machine (FSM)** design follows one foolproof 5-step pipeline: **State Diagram** $\\to$ **State Transition Table** $\\to$ **Flip-Flop Excitation Columns** $\\to$ **K-maps for each FF input** $\\to$ **Logic Gate Schematic**."
      ],
      diagramSvg: `<svg viewBox="0 0 540 185" width="540" height="185" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- 4-var K-map grid (Left) -->
        <text x="36" y="28" fill="currentColor" font-size="11" font-weight="700">AB \\ CD</text>
        <text x="104" y="28" fill="currentColor" font-size="11" font-family="monospace">00</text>
        <text x="144" y="28" fill="currentColor" font-size="11" font-family="monospace">01</text>
        <text x="184" y="28" fill="currentColor" font-size="11" font-family="monospace">11</text>
        <text x="224" y="28" fill="currentColor" font-size="11" font-family="monospace">10</text>
        <text x="64" y="58" fill="currentColor" font-size="11" font-family="monospace">00</text>
        <text x="64" y="90" fill="currentColor" font-size="11" font-family="monospace">01</text>
        <text x="64" y="122" fill="currentColor" font-size="11" font-family="monospace">11</text>
        <text x="64" y="154" fill="currentColor" font-size="11" font-family="monospace">10</text>
        <rect x="92" y="36" width="160" height="128" fill="var(--surface)" stroke="currentColor" stroke-width="1.8"/>
        <line x1="132" y1="36" x2="132" y2="164" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="172" y1="36" x2="172" y2="164" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="212" y1="36" x2="212" y2="164" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="92" y1="68" x2="252" y2="68" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="92" y1="100" x2="252" y2="100" stroke="var(--border-strong)" stroke-width="1"/>
        <line x1="92" y1="132" x2="252" y2="132" stroke="var(--border-strong)" stroke-width="1"/>
        <!-- Highlight 4-group in middle -->
        <rect x="136" y="72" width="72" height="56" rx="8" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="2"/>
        <text x="148" y="89" fill="#2563eb" font-size="12" font-weight="700">1</text>
        <text x="188" y="89" fill="#2563eb" font-size="12" font-weight="700">1</text>
        <text x="148" y="121" fill="#2563eb" font-size="12" font-weight="700">1</text>
        <text x="188" y="121" fill="#2563eb" font-size="12" font-weight="700">1</text>
        <text x="108" y="57" fill="#dc2626" font-size="12" font-weight="700">1</text>
        <text x="228" y="57" fill="#dc2626" font-size="12" font-weight="700">1</text>
        <text x="108" y="153" fill="#dc2626" font-size="12" font-weight="700">1</text>
        <text x="228" y="153" fill="#dc2626" font-size="12" font-weight="700">1</text>
        <!-- Legend right -->
        <rect x="285" y="34" width="235" height="130" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="298" y="58" fill="currentColor" font-size="11" font-weight="700">K-Map Simplification Example:</text>
        <text x="298" y="84" fill="#2563eb" font-size="11" font-weight="700">• Blue 2×2 center quad → B·D</text>
        <text x="298" y="110" fill="#dc2626" font-size="11" font-weight="700">• Red 4 corners wrap → B'·D'</text>
        <text x="298" y="140" fill="currentColor" font-size="12" font-weight="700">Result: F = B·D + B'·D'</text>
      </svg>`,
      diagramCaption: "Figure 5.3: 4-variable K-map showing an interior quad (B·D) and a 4-corner wrap-around quad (B'·D').",
      methodSteps: [
        "For K-maps: always check **4-corner wrap-around** and **edge wrap-around** before making smaller pairs!",
        "Include **Don't Cares (`X`)** inside a group ONLY if they double the group size; never make a group consisting solely of `X`s.",
        "For FSM/Counter design: list every present state $Q_1 Q_0$ and next state $Q_1^+ Q_0^+$, fill in excitation columns ($D_1, D_0$ or $J_1, K_1, J_0, K_0$), and minimize each input with a K-map."
      ],
      workedExample: {
        problem: "Design a 2-bit synchronous counter using **D flip-flops** that cycles $00 \\to 01 \\to 10 \\to 00$ (state $11$ is unused / Don't Care).",
        steps: [
          "State table ($Q_1 Q_0 \\to Q_1^+ Q_0^+$): $00 \\to 01$; $01 \\to 10$; $10 \\to 00$; $11 \\to XX$.",
          "For D flip-flops, $D_1 = Q_1^+$ and $D_0 = Q_0^+$.",
          "K-map for $D_1$ (minterm $01$, don't care $11$): grouping $01$ with $11$ gives $D_1 = Q_0$.",
          "K-map for $D_0$ (minterm $00$, don't care $11$): only $00$ is 1, so $D_0 = \\overline{Q_1}\\cdot\\overline{Q_0}$."
        ],
        answer: "$D_1 = Q_0$, $D_0 = \\overline{Q_1}\\,\\overline{Q_0}$ (check unused state $11 \\to 01$, safely self-correcting!)."
      },
      examTraps: [
        "NEVER write K-map columns as `00, 01, 10, 11`—it MUST be Gray code `00, 01, 11, 10`!",
        "When designing with unused states, always verify that if the circuit powers up in an unused state, it transitions back into the valid loop (self-starting) rather than getting stuck."
      ]
    }
  ],
  practicePaper: {
    title: "ELEC 2420 — Final Exam Written Practice Paper",
    durationMinutes: 150,
    totalMarks: 100,
    instructions: "Answer ALL 5 written questions. No multiple-choice questions. Show all circuit diagrams, KCL/KVL equations, phasor arithmetic, K-maps, and timing/state diagrams clearly.",
    questions: [
      {
        id: "e2420-p-q1",
        number: 1,
        title: "DC Nodal Analysis, Thévenin Equivalent & Max Power Transfer",
        marks: 20,
        topic: "Ch 2: DC Circuit Analysis",
        type: "written",
        stem: "Consider a linear DC network with a $24\\text{ V}$ voltage source connected through a $6\\,\\Omega$ resistor to node $A$. From node $A$, a $12\\,\\Omega$ resistor goes to ground, and a $4\\,\\Omega$ resistor goes to output terminal $b$. Additionally, a $2\\text{ A}$ independent current source feeds upward from ground directly into node $A$. Terminal $b$ and ground form the load port across which a variable resistor $R_L$ will be connected.",
        parts: [
          { label: "(a)", marks: 7, text: "Remove $R_L$ and use Nodal Analysis at node $A$ to find the open-circuit Thévenin voltage $V_{\\text{th}} = V_b$." },
          { label: "(b)", marks: 7, text: "Turn off all independent sources and calculate the Thévenin equivalent resistance $R_{\\text{th}}$ seen from terminal $b$ to ground." },
          { label: "(c)", marks: 6, text: "Sketch the Thévenin equivalent circuit connected to $R_L$, state the value of $R_L$ for maximum power transfer, and compute $P_{\\max}$." }
        ],
        solution: {
          steps: [
            "**(a) Open-circuit $V_{\\text{th}}$:** With $R_L$ removed, zero current flows through the $4\\,\\Omega$ resistor, so $V_{\\text{th}} = V_b = V_A$. KCL at node $A$: $\\frac{V_A - 24}{6} + \\frac{V_A}{12} - 2 = 0$.",
            "Multiply by $12$: $2(V_A - 24) + V_A - 24 = 0 \\implies 3V_A = 72 \\implies V_{\\text{th}} = V_A = 24\\text{ V}$.",
            "**(b) $R_{\\text{th}}$:** Short the $24\\text{ V}$ source, open the $2\\text{ A}$ source. Looking in from $b$: $4\\,\\Omega$ is in series with $(6\\,\\Omega \\parallel 12\\,\\Omega) = 4\\,\\Omega$. Thus $R_{\\text{th}} = 4 + 4 = 8\\,\\Omega$.",
            "**(c) Max Power:** Choose $R_L = R_{\\text{th}} = 8\\,\\Omega$. $P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}} = \\frac{24^2}{4(8)} = \\frac{576}{32} = 18.0\\text{ W}$."
          ],
          finalAnswer: "$V_{\\text{th}} = 24\\text{ V}$, $R_{\\text{th}} = 8\\,\\Omega$, $R_L = 8\\,\\Omega$, $P_{\\max} = 18.0\\text{ W}$."
        }
      },
      {
        id: "e2420-p-q2",
        number: 2,
        title: "AC Phasor Impedance Analysis & Average Power",
        marks: 20,
        topic: "Ch 3: AC Circuit Analysis",
        type: "written",
        stem: "A sinusoidal voltage source $v_s(t) = 20\\cos(1000t)\\text{ V}$ drives a series $R\\text{–}L\\text{–}C$ circuit with $R = 30\\,\\Omega$, $L = 60\\text{ mH}$, and $C = 50\\,\\mu\\text{F}$.",
        parts: [
          { label: "(a)", marks: 6, text: "Compute the complex impedances $Z_R$, $Z_L$, $Z_C$, and the total impedance $Z_{\\text{tot}}$ in both rectangular and polar form." },
          { label: "(b)", marks: 7, text: "Find the current phasor $\\mathbf{I}$ and write the steady-state time-domain current $i(t)$." },
          { label: "(c)", marks: 7, text: "Calculate the circuit's power factor (state whether leading or lagging) and the average power $P_{\\text{avg}}$ delivered by the source." }
        ],
        solution: {
          steps: [
            "**(a) Impedances ($\\omega = 1000\\text{ rad/s}$):** $Z_R = 30\\,\\Omega$; $Z_L = j(1000)(0.06) = j60\\,\\Omega$; $Z_C = \\frac{-j}{1000(50\\times 10^{-6})} = -j20\\,\\Omega$.",
            "Total: $Z_{\\text{tot}} = 30 + j(60 - 20) = 30 + j40\\,\\Omega = 50\\angle 53.13^\\circ\\,\\Omega$.",
            "**(b) Current:** $\\mathbf{V}_s = 20\\angle 0^\\circ\\text{ V} \\implies \\mathbf{I} = \\frac{20\\angle 0^\\circ}{50\\angle 53.13^\\circ} = 0.40\\angle -53.13^\\circ\\text{ A}$. Time domain: $i(t) = 0.40\\cos(1000t - 53.13^\\circ)\\text{ A}$.",
            "**(c) Power:** $\\text{PF} = \\cos(53.13^\\circ) = 0.60$ **lagging** (inductive: current lags voltage). $P_{\\text{avg}} = \\frac{1}{2} V_m I_m \\cos\\theta = \\frac{1}{2}(20)(0.40)(0.60) = 2.40\\text{ W}$ (verified: $\\frac{1}{2}I_m^2 R = 0.5(0.16)(30) = 2.40\\text{ W}$)."
          ],
          finalAnswer: "$Z_{\\text{tot}} = 30 + j40\\,\\Omega$; $i(t) = 0.40\\cos(1000t - 53.1^\\circ)\\text{ A}$; $\\text{PF} = 0.60$ lagging, $P_{\\text{avg}} = 2.40\\text{ W}$."
        }
      },
      {
        id: "e2420-p-q3",
        number: 3,
        title: "Op-Amp Cascaded Amplifier & First-Order RC Transient Sketch",
        marks: 20,
        topic: "Ch 4 & 5: Op-Amps & Transients",
        type: "graph",
        stem: "Part I: An ideal non-inverting amplifier ($R_1 = 4\\text{ k}\\Omega$, $R_f = 12\\text{ k}\\Omega$, rails $\\pm 15\\text{ V}$) feeds directly into an inverting amplifier ($R_{\\text{in}} = 5\\text{ k}\\Omega$, $R_{f2} = 10\\text{ k}\\Omega$, rails $\\pm 15\\text{ V}$). Part II: A series $RC$ circuit ($R = 5\\text{ k}\\Omega$, $C = 4\\,\\mu\\text{F}$) has initial capacitor voltage $v_C(0^-) = 2\\text{ V}$. At $t = 0$, a switch connects a $10\\text{ V}$ DC source across the $RC$ series branch.",
        parts: [
          { label: "(a)", marks: 7, text: "For Part I, compute the overall voltage gain $v_{\\text{out}} / v_{\\text{in}}$ and determine $v_{\\text{out}}$ when (i) $v_{\\text{in}} = 1.0\\text{ V}$ and (ii) $v_{\\text{in}} = 2.5\\text{ V}$ (check saturation!)." },
          { label: "(b)", marks: 7, text: "For Part II, derive the exact expression for $v_C(t)$ and $i_C(t)$ for $t \\ge 0$." },
          { label: "(c)", marks: 6, text: "Sketch the waveform $v_C(t)$ from $t = 0$ to $t = 5\\tau$, clearly labeling $v_C(0^+)$, $v_C(\\tau)$, and $v_C(\\infty)$." }
        ],
        solution: {
          steps: [
            "**(a) Cascaded Op-Amps:** Stage 1 gain $A_{v1} = 1 + 12/4 = +4$. Stage 2 gain $A_{v2} = -10/5 = -2$. Overall gain $A_v = (4)(-2) = -8$.",
            "When $v_{\\text{in}} = 1.0\\text{ V}$: $v_1 = 4.0\\text{ V}$, $v_{\\text{out}} = -8.0\\text{ V}$ (linear). When $v_{\\text{in}} = 2.5\\text{ V}$: $v_1 = 10.0\\text{ V}$ (ok), ideal $v_{\\text{out}} = -20\\text{ V}$ exceeds $-15\\text{ V}$ rail $\\implies$ saturates at **$v_{\\text{out}} = -15.0\\text{ V}$**!",
            "**(b) RC Transient:** $\\tau = RC = (5\\times 10^3)(4\\times 10^{-6}) = 0.02\\text{ s} = 20\\text{ ms}$. $v_C(0^+) = 2\\text{ V}$, $v_C(\\infty) = 10\\text{ V} \\implies v_C(t) = 10 + (2 - 10)e^{-50t} = 10 - 8e^{-50t}\\text{ V}$.",
            "Current: $i_C(t) = C\\frac{dv_C}{dt} = (4\\times 10^{-6})(400e^{-50t}) = 1.6e^{-50t}\\text{ mA}$ (checks: $(10 - 2)/5\\text{ k}\\Omega = 1.6\\text{ mA}$ at $t = 0^+$!).",
            "**(c) Key sketch points:** $v_C(0^+) = 2.0\\text{ V}$, $v_C(\\tau = 20\\text{ ms}) = 10 - 8e^{-1} = 7.06\\text{ V}$, $v_C(5\\tau = 100\\text{ ms}) \\approx 9.95\\text{ V} \\to 10\\text{ V}$."
          ],
          finalAnswer: "(a) $A_v = -8$; $-8.0\\text{ V}$ and $-15.0\\text{ V}$ (saturated); (b) $v_C(t) = 10 - 8e^{-50t}\\text{ V}$, $i_C(t) = 1.6e^{-50t}\\text{ mA}$."
        }
      },
      {
        id: "e2420-p-q4",
        number: 4,
        title: "2's Complement Arithmetic & 4-Variable K-Map Minimization",
        marks: 20,
        topic: "Ch 6 & 7: Binary Arithmetic & Combinational Logic",
        type: "graph",
        stem: "Part I: Perform 8-bit 2's complement arithmetic for $(-45)_{10} - (+90)_{10}$. Part II: A 4-variable combinational logic function is given by $F(A, B, C, D) = \\sum m(0, 2, 5, 7, 8, 10, 13, 15) + \\sum d(1, 6)$.",
        parts: [
          { label: "(a)", marks: 7, text: "Convert $-45$ and $-90$ to 8-bit 2's complement binary, perform the binary addition $(-45) + (-90)$, and explicitly determine whether **signed overflow** occurred." },
          { label: "(b)", marks: 8, text: "Draw the 4-variable K-map for $F(A,B,C,D)$ using Gray code, circle the prime implicant groups, and write the minimal Sum-of-Products (SOP) expression." },
          { label: "(c)", marks: 5, text: "Sketch the minimal two-level **NAND-only** gate implementation of your simplified $F$." }
        ],
        solution: {
          steps: [
            "**(a) 8-bit 2's Complement:** $+45 = 00101101 \\implies -45 = 11010011$. $+90 = 01011010 \\implies -90 = 10100110$.",
            "Add: `11010011 + 10100110 = (1) 01111001`. Discarding carry-out leaves `01111001` ($+121$). Adding two negative numbers produced a positive MSB (`0`) $\\implies$ **SIGNED OVERFLOW OCCURRED!** (True sum $-135$ is outside 8-bit range $[-128, +127]$.)",
            "**(b) K-Map:** Minterms $0, 2, 8, 10$ form the **4-corner wrap-around quad** $\\to \\overline{B}\\,\\overline{D}$. Minterms $5, 7, 13, 15$ form the **center 2×2 quad** $\\to B\\,D$. (Don't cares $1, 6$ are not needed since neither enlarges either quad to an octet.)",
            "Minimal SOP: $F = B\\,D + \\overline{B}\\,\\overline{D}$ (XNOR of $B$ and $D$!).",
            "**(c) NAND-only:** Two 2-input NAND gates computing $\\overline{B\\cdot D}$ and $\\overline{\\overline{B}\\cdot\\overline{D}}$, feeding a third 2-input NAND gate (by De Morgan: $\\overline{\\overline{BD}\\cdot\\overline{\\overline{B}\\,\\overline{D}}} = BD + \\overline{B}\\,\\overline{D}$)."
          ],
          finalAnswer: "(a) `01111001` with **signed overflow**; (b) $F = BD + \\overline{B}\\,\\overline{D}$."
        }
      },
      {
        id: "e2420-p-q5",
        number: 5,
        title: "Sequential Logic — Synchronous Counter Design with JK Flip-Flops",
        marks: 20,
        topic: "Ch 8: Sequential Logic",
        type: "graph",
        stem: "Design a 2-bit synchronous counter using **JK flip-flops** ($Q_1$ as MSB, $Q_0$ as LSB) that repeats the sequence $00 \\to 10 \\to 11 \\to 01 \\to 00$ on every rising clock edge (a 2-bit Gray-code counter!).",
        parts: [
          { label: "(a)", marks: 4, text: "Draw the **State Diagram** of this counter." },
          { label: "(b)", marks: 8, text: "Construct the complete **State Transition & JK Excitation Table** ($Q_1, Q_0 \\to Q_1^+, Q_0^+$ and $J_1, K_1, J_0, K_0$)." },
          { label: "(c)", marks: 8, text: "Use K-maps to derive the minimal Boolean equations for $J_1, K_1, J_0, K_0$, and verify the transition from $10$ on the next clock edge." }
        ],
        solution: {
          steps: [
            "**(b) Excitation Table:**\n• $00 \\to 10$: $J_1=1, K_1=X$; $J_0=0, K_0=X$\n• $10 \\to 11$: $J_1=X, K_1=0$; $J_0=1, K_0=X$\n• $11 \\to 01$: $J_1=X, K_1=1$; $J_0=X, K_0=0$\n• $01 \\to 00$: $J_1=0, K_1=X$; $J_0=X, K_0=1$",
            "**(c) Minimal Equations from 2-variable K-maps:**\n• $J_1 = \\overline{Q_0}$  (1 at $00$, 0 at $01$, $X$ at $10, 11$)\n• $K_1 = Q_0$  (0 at $10$, 1 at $11$, $X$ at $00, 01$)\n• $J_0 = Q_1$  (0 at $00$, 1 at $10$, $X$ at $01, 11$)\n• $K_0 = \\overline{Q_1}$  (1 at $01$, 0 at $11$, $X$ at $00, 10$)",
            "**Verification at $Q_1 Q_0 = 10$:** $J_1 = 1, K_1 = 0 \\implies Q_1^+ = 1$ (Set/Hold); $J_0 = 1, K_0 = 0 \\implies Q_0^+ = 1$ (Set). Next state $= 11$ ✓!"
          ],
          finalAnswer: "$J_1 = \\overline{Q_0}$, $K_1 = Q_0$, $J_0 = Q_1$, $K_0 = \\overline{Q_1}$."
        }
      }
    ]
  }
};
