// ============================================================================
// MECH 2020 (L1) — Statics and Dynamics: Detailed Notes & Written Mock Paper
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["mech-2020"] = {
  detailedNotes: [
    {
      id: "m2020-note-1",
      title: "1. Rigid-Body Equilibrium, Trusses & Frames",
      subtitle: "Free-Body Diagrams, Support Reactions, Method of Joints & Sections",
      concepts: [
        "Every Statics problem begins by isolating the body of interest from its surroundings with a **Free-Body Diagram (FBD)**. Every removed support is replaced by its exact reaction unknowns: a **roller/rocker** exerts 1 force perpendicular to the surface, a **pin/hinge** exerts 2 orthogonal components $(A_x, A_y)$, and a **fixed cantilever support** exerts 2 forces plus 1 reaction couple moment $(A_x, A_y, M_A)$.",
        "For 2D equilibrium, three scalar equations govern the entire body: $$\\sum F_x = 0, \\qquad \\sum F_y = 0, \\qquad \\sum M_O = 0.$$ Choosing point $O$ at the intersection of two unknown reaction lines eliminates both unknowns from the moment equation immediately.",
        "In **pin-connected trusses**, loads act only at joints, making every bar a **two-force member** (pure tension $T$ pulling away from the joint, or compression $C$ pushing into it). Always scan for **zero-force members** before calculating: (i) two non-collinear unloaded members at a joint are both zero; (ii) three members at an unloaded joint where two are collinear force the third member to zero."
      ],
      diagramSvg: `<svg viewBox="0 0 560 190" width="560" height="190" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <defs>
          <marker id="arrB" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker>
          <marker id="arrR" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker>
        </defs>
        <!-- Truss outline -->
        <line x1="80" y1="140" x2="260" y2="140" stroke="currentColor" stroke-width="3"/>
        <line x1="260" y1="140" x2="440" y2="140" stroke="currentColor" stroke-width="3"/>
        <line x1="80" y1="140" x2="170" y2="45" stroke="currentColor" stroke-width="3"/>
        <line x1="170" y1="45" x2="260" y2="140" stroke="currentColor" stroke-width="3"/>
        <line x1="170" y1="45" x2="350" y2="45" stroke="currentColor" stroke-width="3"/>
        <line x1="260" y1="140" x2="350" y2="45" stroke="currentColor" stroke-width="3"/>
        <line x1="350" y1="45" x2="440" y2="140" stroke="currentColor" stroke-width="3"/>
        <!-- Section cut line -->
        <line x1="230" y1="20" x2="230" y2="165" stroke="#d97706" stroke-width="2.5" stroke-dasharray="6,4"/>
        <text x="236" y="30" fill="#d97706" font-size="12" font-weight="700">Section Cut a–a (≤ 3 members)</text>
        <!-- Joints -->
        <circle cx="80" cy="140" r="4.5" fill="currentColor"/><text x="64" y="135" fill="currentColor" font-size="12" font-weight="700">A</text>
        <circle cx="260" cy="140" r="4.5" fill="currentColor"/><text x="255" y="158" fill="currentColor" font-size="12" font-weight="700">B</text>
        <circle cx="440" cy="140" r="4.5" fill="currentColor"/><text x="448" y="135" fill="currentColor" font-size="12" font-weight="700">C</text>
        <circle cx="170" cy="45" r="4.5" fill="currentColor"/><text x="163" y="35" fill="currentColor" font-size="12" font-weight="700">D</text>
        <circle cx="350" cy="45" r="4.5" fill="currentColor"/><text x="346" y="35" fill="currentColor" font-size="12" font-weight="700">E</text>
        <!-- External Load at B -->
        <line x1="260" y1="95" x2="260" y2="134" stroke="#dc2626" stroke-width="2.5" marker-end="url(#arrR)"/>
        <text x="268" y="114" fill="#dc2626" font-size="12" font-weight="700">P = 20 kN</text>
        <!-- Support reactions -->
        <line x1="80" y1="180" x2="80" y2="148" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrB)"/>
        <text x="86" y="176" fill="#2563eb" font-size="12" font-weight="700">Ay</text>
        <line x1="36" y1="140" x2="72" y2="140" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrB)"/>
        <text x="32" y="132" fill="#2563eb" font-size="12" font-weight="700">Ax</text>
        <line x1="440" y1="180" x2="440" y2="148" stroke="#2563eb" stroke-width="2.5" marker-end="url(#arrB)"/>
        <text x="448" y="176" fill="#2563eb" font-size="12" font-weight="700">Cy (Roller)</text>
      </svg>`,
      diagramCaption: "Figure 1.1: Method of Sections — cut through at most 3 truss members, keep one side, and take moments about the intersection of two unknown cut members.",
      methodSteps: [
        "Draw the complete FBD of the entire structure and solve for external support reactions using $\\sum M = 0$, $\\sum F_x = 0$, $\\sum F_y = 0$.",
        "Identify any **zero-force members** by inspection to simplify the truss immediately.",
        "For **all** member forces, use **Method of Joints** starting at a joint with $\\le 2$ unknowns; assume unknown members are in Tension (pulling away from the joint)—a negative answer means Compression.",
        "For **specific internal members**, use **Method of Sections**: cut through $\\le 3$ members, draw the FBD of the simpler side, and take moments about the point where two cut members intersect."
      ],
      workedExample: {
        problem: "In the symmetric truss above (span $AC = 8\\text{ m}$, height $h = 3\\text{ m}$, $B$ at midpoint), a downward load $P = 20\\text{ kN}$ acts at $B$. Find the force in top chord $DE$ using Method of Sections.",
        steps: [
          "By symmetry and $\\sum F_x = 0$: $A_x = 0$, $A_y = C_y = 10\\text{ kN}$.",
          "Make section cut $a\\text{–}a$ through $DE$, $DB$, and $AB$, and keep the left half.",
          "Take moments about joint $B$ (eliminating both $F_{DB}$ and $F_{AB}$ simultaneously): $\\sum M_B = 0 \\implies -A_y(4) - F_{DE}(3) = 0$.",
          "Solve: $F_{DE} = -\\frac{10 \\times 4}{3} = -13.33\\text{ kN}$ (negative sign indicates **Compression**)."
        ],
        answer: "$F_{DE} = 13.33\\text{ kN (Compression)}$"
      },
      examTraps: [
        "Never assume a member in a **Frame or Machine** is a two-force member unless it has pins ONLY at its two ends and NO loads/couples applied between the ends.",
        "When dismembering a frame at an internal pin, ALWAYS draw equal and opposite components $(B_x, B_y)$ on the two mating members."
      ]
    },
    {
      id: "m2020-note-2",
      title: "2. Internal Forces, Shear ($V$) & Bending Moment ($M$) Diagrams",
      subtitle: "Sign Conventions, Graphical Integration & Critical Extrema",
      concepts: [
        "Cutting a beam at section $x$ exposes three internal loadings: axial normal force $N(x)$, shear force $V(x)$, and bending moment $M(x)$. Standard beam sign convention: positive $V$ rotates the segment clockwise (down on right face); positive $M$ bends the beam concave-up (smiley face, compression on top fiber).",
        "Differential equilibrium of a slice $dx$ under downward distributed load $w(x)$ gives the graphical rules: $$\\frac{dV}{dx} = -w(x) \\implies \\Delta V = -\\int w(x)\\,dx, \\qquad \\frac{dM}{dx} = V(x) \\implies \\Delta M = \\int V(x)\\,dx.$$",
        "Point loads $P$ cause an abrupt jump in $V$ (downward $P$ jumps $V$ down by $P$). Concentrated external couples $M_0$ cause an abrupt jump in $M$ (clockwise $M_0$ jumps $M$ **up** by $M_0$, counterclockwise jumps $M$ **down**)."
      ],
      diagramSvg: `<svg viewBox="0 0 560 250" width="560" height="250" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Beam -->
        <text x="14" y="24" fill="currentColor" font-size="12" font-weight="700">Beam (UDL w)</text>
        <rect x="120" y="18" width="360" height="22" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="1.5"/>
        <line x1="120" y1="40" x2="480" y2="40" stroke="currentColor" stroke-width="4"/>
        <text x="278" y="33" fill="#2563eb" font-size="11" font-weight="700">w = const</text>
        <polygon points="120,42 112,56 128,56" fill="currentColor"/>
        <circle cx="480" cy="48" r="6" fill="none" stroke="currentColor" stroke-width="2"/>
        <!-- V Diagram -->
        <text x="14" y="105" fill="#dc2626" font-size="12" font-weight="700">Shear V(x)</text>
        <line x1="120" y1="108" x2="495" y2="108" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
        <polygon points="120,108 120,74 300,108" fill="rgba(220,38,38,0.16)"/>
        <polygon points="300,108 480,142 480,108" fill="rgba(220,38,38,0.16)"/>
        <polyline points="120,108 120,74 480,142 480,108" fill="none" stroke="#dc2626" stroke-width="2.5"/>
        <text x="124" y="72" fill="#dc2626" font-size="11" font-weight="700">+wL/2</text>
        <text x="435" y="155" fill="#dc2626" font-size="11" font-weight="700">-wL/2</text>
        <text x="280" y="122" fill="currentColor" font-size="10">V = 0 (L/2)</text>
        <!-- M Diagram -->
        <text x="14" y="200" fill="#0d9488" font-size="12" font-weight="700">Moment M(x)</text>
        <line x1="120" y1="226" x2="495" y2="226" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4,3"/>
        <path d="M 120 226 Q 300 132 480 226 Z" fill="rgba(13,148,136,0.18)" stroke="#0d9488" stroke-width="2.5"/>
        <circle cx="300" cy="179" r="3.5" fill="#0d9488"/>
        <text x="256" y="172" fill="#0d9488" font-size="11" font-weight="700">M_max = wL²/8</text>
      </svg>`,
      diagramCaption: "Figure 1.2: Simply supported beam under uniform load w — linear shear V(x) crosses zero at midspan where parabolic moment M(x) peaks at wL²/8.",
      methodSteps: [
        "Solve for all external support reactions on the beam first.",
        "Draw $V(x)$ from left to right: jump at point loads, change by $-\\text{Area}(w)$ across distributed loads, and check that $V$ returns to $0$ at the right end.",
        "Locate every point where $V(x) = 0$ (using similar triangles if $V$ is linear)—these are local extrema of $M(x)$.",
        "Draw $M(x)$ from left to right: change by $+\\text{Area}(V)$ between key points; slope of $M$ equals $V$, so positive $V$ means rising $M$ and decreasing $V$ means concave-down parabola."
      ],
      workedExample: {
        problem: "A simply supported beam of length $L = 6\\text{ m}$ carries a uniform downward load $w = 4\\text{ kN/m}$ over its entire span. Find the maximum shear and maximum bending moment.",
        steps: [
          "Total load $W = wL = 4 \\times 6 = 24\\text{ kN}$. By symmetry, $A_y = B_y = 12\\text{ kN}$.",
          "Shear starts at $V(0^+) = +12\\text{ kN}$ and decreases linearly at slope $-4\\text{ kN/m}$ to $V(6^-) = -12\\text{ kN}$.",
          "$V(x) = 0$ at $x = 12/4 = 3\\text{ m}$.",
          "Area of the positive shear triangle gives $M_{\\max} = \\frac{1}{2}(3)(12) = 18\\text{ kN}\\cdot\\text{m}$ (matches $wL^2/8 = 4(36)/8 = 18$)."
        ],
        answer: "$|V|_{\\max} = 12\\text{ kN}$, $M_{\\max} = 18\\text{ kN}\\cdot\\text{m}$ at $x = 3\\text{ m}$."
      },
      examTraps: [
        "Remember the couple jump rule: a **clockwise** external couple $M_0$ causes $M(x)$ to jump **UP** ($+M_0$); a counterclockwise couple jumps **DOWN** ($-M_0$).",
        "Always check boundary closure: at a free end or pin/roller end without an applied couple, $M$ MUST close back to $0$!"
      ]
    },
    {
      id: "m2020-note-3",
      title: "3. Particle Kinematics & Kinetics ($n\\text{–}t$, Polar, Work-Energy, Impulse)",
      subtitle: "Choosing the Fastest Dynamics Framework",
      concepts: [
        "In **normal-tangential ($n\\text{–}t$) coordinates**, the tangential unit vector $\\hat{u}_t$ points along velocity and $\\hat{u}_n$ points inward toward the center of curvature: $$\\vec{a} = \\dot{v}\\,\\hat{u}_t + \\frac{v^2}{\\rho}\\,\\hat{u}_n.$$ Even at constant speed ($\\dot{v}=0$), a particle on a curve accelerates inward at $v^2/\\rho$.",
        "When choosing a kinetics method, match the given/asked variables: **Newton's 2nd Law** ($\\sum \\vec{F} = m\\vec{a}$) gives instantaneous forces & accelerations; **Work-Energy** ($T_1 + V_1 + U_{nc} = T_2 + V_2$) links speeds & distances without needing time; **Impulse-Momentum** ($m\\vec{v}_1 + \\int \\vec{F}\\,dt = m\\vec{v}_2$) links speeds, time, and collisions.",
        "For **oblique or central impact**, split velocities into components **along the line of impact ($n$)** and **along the plane of contact ($t$)**. For smooth spheres: (i) $t$-velocity of each sphere is individually conserved; (ii) total $n$-momentum is conserved; (iii) restitution applies along $n$: $e = (v_{Bn}' - v_{An}')/(v_{An} - v_{Bn})$."
      ],
      diagramSvg: `<svg viewBox="0 0 560 175" width="560" height="175" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <defs>
          <marker id="aB2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker>
          <marker id="aR2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker>
          <marker id="aT2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#0d9488"/></marker>
        </defs>
        <!-- Curved path -->
        <path d="M 60 150 Q 220 20 490 110" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="6,4"/>
        <!-- Particle P -->
        <circle cx="245" cy="70" r="6" fill="#2563eb"/>
        <text x="234" y="56" fill="currentColor" font-size="12" font-weight="700">P</text>
        <!-- Tangential vector -->
        <line x1="245" y1="70" x2="345" y2="62" stroke="#2563eb" stroke-width="2.5" marker-end="url(#aB2)"/>
        <text x="352" y="64" fill="#2563eb" font-size="12" font-weight="700">a_t = dv/dt (u_t)</text>
        <!-- Normal vector -->
        <line x1="245" y1="70" x2="253" y2="155" stroke="#dc2626" stroke-width="2.5" marker-end="url(#aR2)"/>
        <text x="262" y="150" fill="#dc2626" font-size="12" font-weight="700">a_n = v²/ρ (u_n)</text>
        <!-- Resultant a -->
        <line x1="245" y1="70" x2="335" y2="132" stroke="#0d9488" stroke-width="2.5" marker-end="url(#aT2)"/>
        <text x="342" y="138" fill="#0d9488" font-size="12" font-weight="700">a = √(a_t² + a_n²)</text>
        <!-- Center of curvature -->
        <circle cx="256" cy="164" r="3" fill="currentColor"/>
        <text x="160" y="166" fill="currentColor" font-size="11">Center of curvature O'</text>
      </svg>`,
      diagramCaption: "Figure 1.3: Normal–tangential (n–t) acceleration components along a curved trajectory.",
      methodSteps: [
        "Decide whether the question asks for **force/acceleration** ($F=ma$), **speed vs. distance** (Work-Energy), or **speed vs. time / collision** (Impulse-Momentum).",
        "For $n\\text{–}t$ kinetics (e.g., car over a hill or pendulum): draw FBD with $+n$ pointing toward the center of curvature and write $\\sum F_n = m v^2/\\rho$, $\\sum F_t = m a_t$.",
        "For Work-Energy: set a horizontal datum for $V_g = mgy$, include spring energy $V_e = \\frac{1}{2}ks^2$ (using **total** stretch $s$ from unstretched length), and subtract friction work $U_f = -f_k d$."
      ],
      workedExample: {
        problem: "A $2\\text{ kg}$ block slides from rest down a rough $30^\\circ$ incline ($\\mu_k = 0.2$) for $d = 4\\text{ m}$ and hits an uncompressed spring ($k = 400\\text{ N/m}$). Find the block's speed just before hitting the spring.",
        steps: [
          "Normal force on incline: $N = mg\\cos 30^\\circ = 2(9.81)(0.866) = 16.99\\text{ N}$.",
          "Kinetic friction: $f_k = \\mu_k N = 0.2(16.99) = 3.40\\text{ N}$.",
          "Vertical drop: $\\Delta h = d\\sin 30^\\circ = 4(0.5) = 2.0\\text{ m}$.",
          "Work-Energy: $0 + mg\\Delta h - f_k d = \\frac{1}{2}mv^2 \\implies 2(9.81)(2) - 3.40(4) = 1\\cdot v^2 \\implies v^2 = 39.24 - 13.60 = 25.64$."
        ],
        answer: "$v = 5.06\\text{ m/s}$"
      },
      examTraps: [
        "Spring potential energy $V_e = \\frac{1}{2}ks^2$ uses the displacement $s$ from the **unstretched** length—NOT $\\frac{1}{2}k(s_2 - s_1)^2$!",
        "Normal force $N$ on a curved track is NOT equal to $mg\\cos\\theta$; you MUST solve $\\sum F_n = m v^2/\\rho$ to include centripetal acceleration."
      ]
    },
    {
      id: "m2020-note-4",
      title: "4. Rigid-Body Planar Kinematics & Instantaneous Center (IC)",
      subtitle: "Relative Velocity, IC Method & Relative Acceleration",
      concepts: [
        "Any planar motion of a rigid body is a superposition of **translation** of a reference point $A$ and **rotation** about $A$: $$\\vec{v}_B = \\vec{v}_A + \\vec{\\omega} \\times \\vec{r}_{B/A}, \\qquad \\vec{a}_B = \\vec{a}_A + \\vec{\\alpha} \\times \\vec{r}_{B/A} - \\omega^2 \\vec{r}_{B/A}.$$",
        "The **Instantaneous Center of Zero Velocity (IC)** is the unique point (on or off the body) whose velocity is momentarily zero. At that instant, the entire body behaves like pure rotation about IC: every point $P$ has $v_P = \\omega\\,r_{P/\\text{IC}}$ perpendicular to $r_{P/\\text{IC}}$.",
        "For a wheel/cylinder **rolling without slipping** on a stationary surface, the contact point is the IC, giving $v_G = \\omega r$ and $a_G = \\alpha r$ (note: the contact point has $v_C = 0$ but its **acceleration is NOT zero**—it accelerates upward at $a_C = \\omega^2 r$!)."
      ],
      diagramSvg: `<svg viewBox="0 0 560 185" width="560" height="185" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <defs>
          <marker id="aB3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker>
          <marker id="aR3" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker>
        </defs>
        <!-- Ground -->
        <line x1="60" y1="155" x2="500" y2="155" stroke="currentColor" stroke-width="2.5"/>
        <!-- Rolling Disk -->
        <circle cx="220" cy="95" r="60" fill="rgba(37,99,235,0.08)" stroke="currentColor" stroke-width="2.5"/>
        <circle cx="220" cy="95" r="4" fill="#2563eb"/>
        <circle cx="220" cy="155" r="4.5" fill="#dc2626"/>
        <circle cx="220" cy="35" r="4" fill="#2563eb"/>
        <!-- Linear velocity profile -->
        <line x1="220" y1="155" x2="220" y2="35" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="220" y1="95" x2="310" y2="95" stroke="#2563eb" stroke-width="2.5" marker-end="url(#aB3)"/>
        <text x="318" y="99" fill="#2563eb" font-size="12" font-weight="700">v_G = ωr</text>
        <line x1="220" y1="35" x2="400" y2="35" stroke="#2563eb" stroke-width="2.5" marker-end="url(#aB3)"/>
        <text x="408" y="39" fill="#2563eb" font-size="12" font-weight="700">v_top = 2ωr = 2v_G</text>
        <line x1="220" y1="155" x2="400" y2="35" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="5,3"/>
        <text x="162" y="175" fill="#dc2626" font-size="12" font-weight="700">IC (v_IC = 0, a_IC = ω²r ↑)</text>
        <text x="188" y="99" fill="currentColor" font-size="12" font-weight="700">G</text>
      </svg>`,
      diagramCaption: "Figure 1.4: Rolling without slipping — velocity grows linearly with height above the Instantaneous Center (IC).",
      methodSteps: [
        "To locate the **IC**: draw lines perpendicular to the velocity vectors of two known points $A$ and $B$—their intersection is the IC.",
        "Compute $\\omega = v_A / r_{A/\\text{IC}}$ (sense matches $\\vec{v}_A$), then find any other point's speed via $v_B = \\omega\\,r_{B/\\text{IC}}$.",
        "For **accelerations**, you CANNOT use IC! Write $\\vec{a}_B = \\vec{a}_A + \\vec{\\alpha} \\times \\vec{r}_{B/A} - \\omega^2 \\vec{r}_{B/A}$ in $\\hat{i}, \\hat{j}$ vector form and equate $\\hat{i}$ and $\\hat{j}$ components."
      ],
      workedExample: {
        problem: "A $2\\text{ m}$ ladder $AB$ leans at $60^\\circ$ to the horizontal floor. Bottom end $A$ slides right at $v_A = 3\\text{ m/s}$. Find $\\omega_{AB}$ and the speed of top end $B$ sliding down the wall.",
        steps: [
          "Draw perpendiculars to $\\vec{v}_A$ (vertical line up from $A$) and $\\vec{v}_B$ (horizontal line right from $B$); they meet at IC directly above $A$ and right of $B$.",
          "Distances to IC: $r_{A/\\text{IC}} = L\\sin 60^\\circ = 2(0.866) = 1.732\\text{ m}$, $r_{B/\\text{IC}} = L\\cos 60^\\circ = 1.0\\text{ m}$.",
          "$\\omega_{AB} = v_A / r_{A/\\text{IC}} = 3 / 1.732 = 1.732\\text{ rad/s}$ (counterclockwise).",
          "$v_B = \\omega_{AB}\\,r_{B/\\text{IC}} = 1.732(1.0) = 1.732\\text{ m/s}$ downward."
        ],
        answer: "$\\omega_{AB} = \\sqrt{3} \\approx 1.73\\text{ rad/s}$ (CCW), $v_B = 1.73\\text{ m/s}$ (downward)"
      },
      examTraps: [
        "Never use the IC for **accelerations**: $a_{\\text{IC}} \\ne 0$ in general!",
        "In 2D vector cross products, always verify sign with the right-hand rule: $\\hat{k} \\times \\hat{i} = +\\hat{j}$ and $\\hat{k} \\times \\hat{j} = -\\hat{i}$."
      ]
    },
    {
      id: "m2020-note-5",
      title: "5. Rigid-Body Planar Kinetics ($\\sum M_G = I_G\\alpha$ & Work-Energy)",
      subtitle: "Equations of Motion, Slipping Check & Rotational Kinetic Energy",
      concepts: [
        "For a rigid body in general plane motion, three kinetics equations apply: $$\\sum F_x = m a_{Gx}, \\qquad \\sum F_y = m a_{Gy}, \\qquad \\sum M_G = I_G \\alpha.$$ For pure rotation about a fixed pin $O$, you may directly write $\\sum M_O = I_O \\alpha$ using the Parallel-Axis Theorem $I_O = I_G + md^2$.",
        "When rolling on a rough incline, **static friction $f$ is an unknown**—NEVER substitute $f = \\mu_s N$ automatically! Assume rolling without slipping ($a_G = \\alpha r$), solve for $f$ and $N$, and verify $|f| \\le \\mu_s N$.",
        "Rigid-body **Work-Energy** is often 3× faster when asked for speed after a drop or rotation: $$T = \\frac{1}{2}m v_G^2 + \\frac{1}{2}I_G \\omega^2, \\qquad U_M = \\int M\\,d\\theta.$$ Because the contact point of a no-slip rolling wheel has $v = 0$, **static friction does ZERO work**!"
      ],
      diagramSvg: `<svg viewBox="0 0 560 175" width="560" height="175" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <defs>
          <marker id="aB4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#2563eb"/></marker>
          <marker id="aR4" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker>
        </defs>
        <!-- Incline -->
        <line x1="60" y1="60" x2="310" y2="150" stroke="currentColor" stroke-width="2.5"/>
        <!-- Disk FBD -->
        <circle cx="190" cy="70" r="38" fill="rgba(37,99,235,0.08)" stroke="currentColor" stroke-width="2.5"/>
        <circle cx="190" cy="70" r="3.5" fill="currentColor"/>
        <!-- Weight mg -->
        <line x1="190" y1="70" x2="190" y2="132" stroke="#dc2626" stroke-width="2.2" marker-end="url(#aR4)"/>
        <text x="196" y="132" fill="#dc2626" font-size="11" font-weight="700">mg</text>
        <!-- Normal N -->
        <line x1="177" y1="106" x2="205" y2="30" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB4)"/>
        <text x="210" y="34" fill="#2563eb" font-size="11" font-weight="700">N</text>
        <!-- Friction f up incline -->
        <line x1="177" y1="106" x2="115" y2="83" stroke="#2563eb" stroke-width="2.2" marker-end="url(#aB4)"/>
        <text x="98" y="78" fill="#2563eb" font-size="11" font-weight="700">f (unknown)</text>
        <!-- Equals Kinetic Diagram -->
        <text x="325" y="92" fill="currentColor" font-size="22" font-weight="700">=</text>
        <circle cx="430" cy="75" r="38" fill="none" stroke="currentColor" stroke-width="2" stroke-dasharray="5,3"/>
        <line x1="430" y1="75" x2="495" y2="98" stroke="#0d9488" stroke-width="2.5" marker-end="url(#aB4)"/>
        <text x="488" y="114" fill="#0d9488" font-size="11" font-weight="700">m a_G</text>
        <path d="M 412 52 A 24 24 0 0 1 452 58" fill="none" stroke="#d97706" stroke-width="2.2" marker-end="url(#aR4)"/>
        <text x="414" y="38" fill="#d97706" font-size="11" font-weight="700">I_G α</text>
        <text x="132" y="165" fill="currentColor" font-size="11" font-weight="600">Free-Body Diagram (FBD)</text>
        <text x="380" y="165" fill="currentColor" font-size="11" font-weight="600">Kinetic Diagram (KD)</text>
      </svg>`,
      diagramCaption: "Figure 1.5: FBD = Kinetic Diagram for a cylinder rolling down an incline — verify |f| ≤ μ_s N after solving.",
      methodSteps: [
        "Draw BOTH the **FBD** (external forces/moments) and the **Kinetic Diagram** ($m\\vec{a}_G$ and $I_G\\alpha$).",
        "Keep sign conventions consistent: if $+x$ is down the incline and clockwise $\\alpha$ is positive, then $a_G = +\\alpha r$.",
        "Solve $\\sum F_x = ma_G$, $\\sum F_y = 0$, $\\sum M_G = I_G\\alpha$ simultaneously.",
        "Verify $|f| \\le \\mu_s N$. If violated, re-solve with $f = \\mu_k N$ and drop $a_G = \\alpha r$."
      ],
      workedExample: {
        problem: "A solid cylinder ($m = 10\\text{ kg}$, $r = 0.2\\text{ m}$, $I_G = \\frac{1}{2}mr^2$) is released from rest on a $30^\\circ$ incline ($\\mu_s = 0.25$). Find $a_G$ and check if it slips.",
        steps: [
          "Assume no slip ($\\alpha = a_G / r$). Along incline: $mg\\sin 30^\\circ - f = m a_G$.",
          "Moment about $G$: $f\\,r = I_G\\alpha = (\\frac{1}{2}mr^2)(a_G/r) \\implies f = \\frac{1}{2}m a_G$.",
          "Substitute into force equation: $mg\\sin 30^\\circ = \\frac{3}{2}m a_G \\implies a_G = \\frac{2}{3}g\\sin 30^\\circ = \\frac{1}{3}(9.81) = 3.27\\text{ m/s}^2$.",
          "Check friction: $f = \\frac{1}{2}(10)(3.27) = 16.35\\text{ N}$; $f_{\\max} = \\mu_s mg\\cos 30^\\circ = 0.25(98.1)(0.866) = 21.24\\text{ N}$. Since $16.35 \\le 21.24\\text{ N}$, **no slipping occurs**!"
        ],
        answer: "$a_G = 3.27\\text{ m/s}^2$ down incline; rolls **without slipping**."
      },
      examTraps: [
        "Taking moments about an arbitrary accelerating point $P$ requires $\\sum M_P = I_G\\alpha + (\\vec{r}_{G/P} \\times m\\vec{a}_G)$—NOT just $I_P\\alpha$ (unless $P$ is a fixed pin or accelerates directly toward $G$)!",
        "For a slender rod pinned at one end, $I_O = \\frac{1}{3}mL^2$, NOT $\\frac{1}{12}mL^2$."
      ]
    }
  ],
  practicePaper: {
    title: "MECH 2020 — Final Exam Written Practice Paper",
    durationMinutes: 150,
    totalMarks: 100,
    instructions: "Answer ALL 5 written questions. No multiple-choice questions. Show clear Free-Body Diagrams (FBDs), coordinate axes, units, and step-by-step calculations. Take g = 9.81 m/s².",
    questions: [
      {
        id: "m2020-p-q1",
        number: 1,
        title: "Beam Reactions, Shear Force & Bending Moment Diagrams",
        marks: 20,
        topic: "Statics: Internal Forces",
        type: "graph",
        stem: "A simply supported beam $ABC$ has a pin at $A$ ($x = 0$), a roller at $B$ ($x = 6\\text{ m}$), and an overhang $BC$ of length $2\\text{ m}$ ($x = 6$ to $8\\text{ m}$). A uniformly distributed downward load $w = 6\\text{ kN/m}$ acts over $AB$ ($0 \\le x \\le 6\\text{ m}$), and a downward point load $P = 12\\text{ kN}$ acts at free end $C$ ($x = 8\\text{ m}$).",
        diagramSvg: `<svg viewBox="0 0 540 120" width="540" height="120" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
          <defs><marker id="pArr1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0,1 L9,5 L0,9 z" fill="#dc2626"/></marker></defs>
          <rect x="70" y="34" width="270" height="24" fill="rgba(37,99,235,0.18)" stroke="#2563eb" stroke-width="1.5"/>
          <text x="160" y="50" fill="#2563eb" font-size="11" font-weight="700">w = 6 kN/m</text>
          <line x1="70" y1="58" x2="430" y2="58" stroke="currentColor" stroke-width="4.5"/>
          <line x1="430" y1="16" x2="430" y2="52" stroke="#dc2626" stroke-width="2.5" marker-end="url(#pArr1)"/>
          <text x="438" y="32" fill="#dc2626" font-size="11" font-weight="700">P = 12 kN</text>
          <polygon points="70,60 61,76 79,76" fill="currentColor"/><text x="64" y="94" fill="currentColor" font-size="12" font-weight="700">A</text>
          <circle cx="340" cy="68" r="7" fill="none" stroke="currentColor" stroke-width="2"/><text x="336" y="94" fill="currentColor" font-size="12" font-weight="700">B</text>
          <text x="426" y="80" fill="currentColor" font-size="12" font-weight="700">C</text>
          <text x="195" y="106" fill="currentColor" font-size="11">6 m</text>
          <text x="378" y="106" fill="currentColor" font-size="11">2 m</text>
        </svg>`,
        diagramCaption: "Problem 1: Overhanging beam ABC.",
        parts: [
          { label: "(a)", marks: 5, text: "Draw the FBD of beam $ABC$ and calculate the support reactions at pin $A$ and roller $B$." },
          { label: "(b)", marks: 8, text: "Sketch the complete Shear Force diagram $V(x)$ and Bending Moment diagram $M(x)$, clearly labeling all critical values and the location where $V(x) = 0$." },
          { label: "(c)", marks: 7, text: "Determine the maximum positive bending moment, maximum negative bending moment, and the exact $x$-coordinate where $M(x) = 0$ inside span $AB$." }
        ],
        solution: {
          steps: [
            "**(a) Reactions:** Resultant of UDL is $W = 6 \\times 6 = 36\\text{ kN}$ at $x = 3\\text{ m}$. $\\sum M_A = 0 \\implies B_y(6) - 36(3) - 12(8) = 0 \\implies 6 B_y = 204 \\implies B_y = 34\\text{ kN} \\uparrow$. $\\sum F_y = 0 \\implies A_y = 36 + 12 - 34 = 14\\text{ kN} \\uparrow$, $A_x = 0$.",
            "**(b) Shear $V(x)$:** Starts at $V(0^+) = +14\\text{ kN}$, drops linearly at $-6\\text{ kN/m}$ to $V(6^-) = 14 - 36 = -22\\text{ kN}$. Crosses $V = 0$ at $x_0 = 14/6 = 2.333\\text{ m}$. At $B$, $B_y = +34\\text{ kN}$ jumps $V$ up to $V(6^+) = -22 + 34 = +12\\text{ kN}$, stays constant across $BC$, and drops to $0$ at $C$.",
            "**(b/c) Moment $M(x)$:** $M(0) = 0$. Max positive moment at $x = 2.333\\text{ m}$: $M_{\\max,+} = \\frac{1}{2}(2.333)(14) = +16.33\\text{ kN}\\cdot\\text{m}$. At $B$ ($x = 6\\text{ m}$): $M(6) = 16.33 - \\frac{1}{2}(6 - 2.333)(22) = -24.0\\text{ kN}\\cdot\\text{m}$ (also verified from overhang: $-12 \\times 2 = -24\\text{ kN}\\cdot\\text{m}$). From $B$ to $C$, $M$ rises linearly back to $0$.",
            "**(c) Inflection point ($M = 0$ in $AB$):** $M(x) = 14x - 3x^2 = 0 \\implies x(14 - 3x) = 0 \\implies x = 14/3 = 4.67\\text{ m}$."
          ],
          finalAnswer: "$A_y = 14\\text{ kN}$, $B_y = 34\\text{ kN}$; $M_{\\max,+} = +16.33\\text{ kN}\\cdot\\text{m}$ at $x = 2.33\\text{ m}$; $M_{\\max,-} = -24.0\\text{ kN}\\cdot\\text{m}$ at $B$; $M = 0$ at $x = 4.67\\text{ m}$."
        }
      },
      {
        id: "m2020-p-q2",
        number: 2,
        title: "Friction — Slipping vs. Tipping Analysis",
        marks: 18,
        topic: "Statics: Friction",
        type: "written",
        stem: "A uniform rectangular crate of mass $m = 50\\text{ kg}$, width $b = 0.8\\text{ m}$, and height $h = 1.4\\text{ m}$ rests on a rough horizontal floor ($\\mu_s = 0.35$). A horizontal pushing force $P$ is applied to the left face at height $y = 1.1\\text{ m}$ above the floor.",
        parts: [
          { label: "(a)", marks: 5, text: "Draw the FBD of the crate showing $P$, $W$, friction $f$, and normal force $N$ located at offset distance $x$ from the centerline." },
          { label: "(b)", marks: 6, text: "Calculate the force $P_{\\text{slip}}$ required to initiate **slipping** without tipping." },
          { label: "(c)", marks: 7, text: "Calculate the force $P_{\\text{tip}}$ required to initiate **tipping** about the bottom-right corner, and conclude whether the crate slips or tips first." }
        ],
        solution: {
          steps: [
            "Weight $W = mg = 50(9.81) = 490.5\\text{ N}$. Vertical equilibrium: $N = W = 490.5\\text{ N}$.",
            "**(b) Impending slip:** $P_{\\text{slip}} = f_{\\max} = \\mu_s N = 0.35(490.5) = 171.7\\text{ N}$.",
            "**(c) Impending tip:** At tipping, $N$ shifts to the bottom-right corner ($x = b/2 = 0.4\\text{ m}$). Take moments about bottom-right corner: $\\sum M_{\\text{corner}} = 0 \\implies W(0.4) - P_{\\text{tip}}(1.1) = 0 \\implies P_{\\text{tip}} = \\frac{490.5 \\times 0.4}{1.1} = 178.4\\text{ N}$.",
            "Compare: since $P_{\\text{slip}} = 171.7\\text{ N} < P_{\\text{tip}} = 178.4\\text{ N}$, the crate **slips first** at $P = 171.7\\text{ N}$."
          ],
          finalAnswer: "$P_{\\text{slip}} = 171.7\\text{ N}$, $P_{\\text{tip}} = 178.4\\text{ N}$ $\\implies$ **Slips first**."
        }
      },
      {
        id: "m2020-p-q3",
        number: 3,
        title: "Curvilinear Kinetics & Work-Energy on a Circular Track",
        marks: 20,
        topic: "Dynamics: Particle Kinetics",
        type: "written",
        stem: "A small $0.5\\text{ kg}$ collar starts from rest at the top of a smooth vertical circular loop of radius $R = 1.2\\text{ m}$ (angle $\\theta = 0^\\circ$ at the top, measured downward from the vertical). At $\\theta = 0^\\circ$, it is given a tiny nudge and slides down the **outer** surface of the smooth circular track.",
        parts: [
          { label: "(a)", marks: 7, text: "Using Conservation of Energy, express the collar's speed $v(\\theta)$ as a function of $\\theta$." },
          { label: "(b)", marks: 7, text: "Draw the FBD in $n\\text{–}t$ coordinates and derive an expression for the normal force $N(\\theta)$ exerted by the track." },
          { label: "(c)", marks: 6, text: "Find the exact angle $\\theta^*$ and speed $v^*$ at which the collar loses contact with the circular surface." }
        ],
        solution: {
          steps: [
            "**(a) Energy:** Vertical drop from top is $\\Delta h = R(1 - \\cos\\theta)$. Thus $\\frac{1}{2}mv^2 = mgR(1 - \\cos\\theta) \\implies v^2 = 2gR(1 - \\cos\\theta)$.",
            "**(b) $n\\text{–}t$ Kinetics:** Inward radial equation: $mg\\cos\\theta - N = m\\frac{v^2}{R} = 2mg(1 - \\cos\\theta)$. Rearranging gives $N(\\theta) = mg(3\\cos\\theta - 2)$.",
            "**(c) Loss of contact ($N = 0$):** $3\\cos\\theta^* - 2 = 0 \\implies \\cos\\theta^* = \\frac{2}{3} \\implies \\theta^* = 48.19^\\circ$.",
            "Speed at separation: $v^* = \\sqrt{2(9.81)(1.2)(1 - 2/3)} = \\sqrt{7.848} = 2.80\\text{ m/s}$."
          ],
          finalAnswer: "$\\theta^* = 48.2^\\circ$, $v^* = 2.80\\text{ m/s}$."
        }
      },
      {
        id: "m2020-p-q4",
        number: 4,
        title: "Planar Rigid-Body Kinematics — Crank-Slider Mechanism",
        marks: 20,
        topic: "Dynamics: Rigid-Body Kinematics",
        type: "graph",
        stem: "In a crank-slider mechanism, crank $OA$ (length $0.3\\text{ m}$) rotates clockwise at constant angular velocity $\\omega_{OA} = 10\\text{ rad/s}$. At the instant shown, crank $OA$ is vertical ($A$ directly above $O$), and connecting rod $AB$ (length $0.5\\text{ m}$) connects $A$ to piston $B$, which slides horizontally to the right along the $x$-axis through $O$.",
        parts: [
          { label: "(a)", marks: 5, text: "Find the horizontal distance $OB$ and the velocity vector $\\vec{v}_A$ of pin $A$." },
          { label: "(b)", marks: 7, text: "Sketch the Instantaneous Center (IC) geometry for rod $AB$, and determine both $\\omega_{AB}$ and the piston velocity $v_B$." },
          { label: "(c)", marks: 8, text: "Determine the angular acceleration $\\alpha_{AB}$ of rod $AB$ and the linear acceleration $a_B$ of piston $B$." }
        ],
        solution: {
          steps: [
            "**(a) Geometry & $\\vec{v}_A$:** Right triangle $OAB$ has $OA = 0.3\\text{ m}$, $AB = 0.5\\text{ m} \\implies OB = \\sqrt{0.5^2 - 0.3^2} = 0.4\\text{ m}$. Since $OA$ is vertical and rotates CW ($\\vec{\\omega}_{OA} = -10\\hat{k}$): $\\vec{v}_A = (-10\\hat{k}) \\times (0.3\\hat{j}) = +3.0\\hat{i}\\text{ m/s}$.",
            "**(b) Velocity & IC:** Since BOTH $\\vec{v}_A$ and $\\vec{v}_B$ are horizontal (parallel!), perpendicular lines to $\\vec{v}_A$ and $\\vec{v}_B$ are parallel and meet at infinity $\\implies$ rod $AB$ is in instantaneous **pure translation**: $\\omega_{AB} = 0$ and $\\vec{v}_B = \\vec{v}_A = +3.0\\hat{i}\\text{ m/s}$!",
            "**(c) Acceleration:** $\\vec{a}_A = -\\omega_{OA}^2 \\vec{r}_{A/O} = -(100)(0.3\\hat{j}) = -30\\hat{j}\\text{ m/s}^2$. Using $\\vec{r}_{B/A} = 0.4\\hat{i} - 0.3\\hat{j}$ and $\\omega_{AB} = 0$: $a_B\\hat{i} = -30\\hat{j} + (\\alpha_{AB}\\hat{k}) \\times (0.4\\hat{i} - 0.3\\hat{j}) = 0.3\\alpha_{AB}\\hat{i} + (0.4\\alpha_{AB} - 30)\\hat{j}$.",
            "Equate $\\hat{j}$: $0.4\\alpha_{AB} - 30 = 0 \\implies \\alpha_{AB} = +75.0\\text{ rad/s}^2$ (CCW). Equate $\\hat{i}$: $a_B = 0.3(75.0) = +22.5\\text{ m/s}^2$ (to the right)."
          ],
          finalAnswer: "$\\omega_{AB} = 0$, $v_B = 3.0\\text{ m/s} \\to$; $\\alpha_{AB} = 75.0\\text{ rad/s}^2$ (CCW), $a_B = 22.5\\text{ m/s}^2 \\to$."
        }
      },
      {
        id: "m2020-p-q5",
        number: 5,
        title: "Rigid-Body Kinetics — Falling Pivoted Rod & Pin Reactions",
        marks: 22,
        topic: "Dynamics: Rigid-Body Kinetics",
        type: "written",
        stem: "A uniform slender rod of mass $m = 6\\text{ kg}$ and length $L = 1.2\\text{ m}$ is hinged at a smooth fixed pin $O$ at its left end. It is released from rest in the horizontal position ($\\theta = 0^\\circ$) and swings downward under gravity.",
        parts: [
          { label: "(a)", marks: 6, text: "Calculate the mass moment of inertia $I_O$ about pin $O$, and find the initial angular acceleration $\\alpha_0$ immediately after release." },
          { label: "(b)", marks: 8, text: "Using Conservation of Energy, find the angular velocity $\\omega_1$ of the rod when it reaches the vertical position ($\\theta = 90^\\circ$)." },
          { label: "(c)", marks: 8, text: "Draw the FBD at the vertical position ($\\theta = 90^\\circ$) and compute the horizontal and vertical pin reaction forces $(O_x, O_y)$ at that instant." }
        ],
        solution: {
          steps: [
            "**(a) Initial release:** $I_O = \\frac{1}{3}mL^2 = \\frac{1}{3}(6)(1.2)^2 = 2.88\\text{ kg}\\cdot\\text{m}^2$. Taking moments about $O$: $mg(L/2) = I_O \\alpha_0 \\implies \\alpha_0 = \\frac{3g}{2L} = \\frac{3(9.81)}{2.4} = 12.26\\text{ rad/s}^2$ (CW).",
            "**(b) Vertical position ($\\theta = 90^\\circ$):** Mass center $G$ drops by $L/2 = 0.6\\text{ m}$. Energy: $mg(L/2) = \\frac{1}{2}I_O \\omega_1^2 \\implies \\omega_1 = \\sqrt{\\frac{3g}{L}} = \\sqrt{\\frac{3(9.81)}{1.2}} = 4.95\\text{ rad/s}$.",
            "**(c) Pin reactions at $\\theta = 90^\\circ$:** At vertical, gravity passes through $O$, so $\\alpha_1 = 0 \\implies a_{Gx} = 0 \\implies O_x = 0$. Vertically, $a_{Gy} = \\omega_1^2 (L/2) \\uparrow$: $O_y - mg = m\\omega_1^2(L/2) = m\\left(\\frac{3g}{L}\\right)\\frac{L}{2} = 1.5mg \\implies O_y = 2.5mg = 2.5(6)(9.81) = 147.2\\text{ N} \\uparrow$."
          ],
          finalAnswer: "$I_O = 2.88\\text{ kg}\\cdot\\text{m}^2$, $\\alpha_0 = 12.26\\text{ rad/s}^2$; $\\omega_1 = 4.95\\text{ rad/s}$; $O_x = 0$, $O_y = 147.2\\text{ N} \\uparrow$."
        }
      }
    ]
  }
};
