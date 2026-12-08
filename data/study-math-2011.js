// ============================================================================
// MATH 2011 (L2) — Intro to Multivariable Calculus: Detailed Notes & Written Mock Paper
// ============================================================================

window.SUBJECT_STUDY = window.SUBJECT_STUDY || {};
window.SUBJECT_STUDY["math-2011"] = {
  detailedNotes: [
    {
      id: "m2011-note-1",
      title: "1. Multivariable Limits, Continuity & Differentiability",
      subtitle: "Two-Path Test, Polar Squeeze, Tangent Planes & Chain Rule",
      concepts: [
        "Unlike 1D calculus where $x$ approaches $a$ only from left or right, in $\\mathbb{R}^2$ the point $(x,y)$ can approach $(0,0)$ along **infinitely many paths** ($y = mx$, $y = kx^2$, $x = 0$). If two different paths give different limits, the limit **does not exist (DNE)**.",
        "To **prove** a limit exists (usually $0$), switch to polar coordinates $x = r\\cos\\theta$, $y = r\\sin\\theta$ and bound $|f(r,\\theta) - L| \\le g(r) \\to 0$ **uniformly in $\\theta$** (independent of $\\theta$!).",
        "Crucial hierarchy at $(x_0, y_0)$: **Continuous partials $f_x, f_y$** $\\implies$ **Differentiable** $\\implies$ **Continuous** AND **all directional derivatives exist**. Existence of $f_x$ and $f_y$ alone does NOT guarantee continuity or differentiability!"
      ],
      diagramSvg: `<svg viewBox="0 0 540 170" width="540" height="170" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Axes -->
        <line x1="60" y1="85" x2="250" y2="85" stroke="currentColor" stroke-width="1.5"/>
        <line x1="155" y1="15" x2="155" y2="155" stroke="currentColor" stroke-width="1.5"/>
        <text x="242" y="78" fill="currentColor" font-size="11">x</text>
        <text x="162" y="24" fill="currentColor" font-size="11">y</text>
        <!-- Paths to origin -->
        <line x1="90" y1="145" x2="220" y2="25" stroke="#2563eb" stroke-width="2"/>
        <text x="200" y="34" fill="#2563eb" font-size="11" font-weight="700">y = mx</text>
        <path d="M 85 15 Q 155 155 225 15" fill="none" stroke="#dc2626" stroke-width="2"/>
        <text x="72" y="30" fill="#dc2626" font-size="11" font-weight="700">y = kx²</text>
        <circle cx="155" cy="85" r="4" fill="currentColor"/>
        <!-- Hierarchy boxes on right -->
        <rect x="295" y="18" width="215" height="32" rx="6" fill="rgba(124,58,237,0.14)" stroke="#7c3aed" stroke-width="1.5"/>
        <text x="315" y="39" fill="#7c3aed" font-size="11" font-weight="700">Continuous partials f_x, f_y</text>
        <text x="398" y="64" fill="currentColor" font-size="13">⇓</text>
        <rect x="295" y="70" width="215" height="32" rx="6" fill="rgba(37,99,235,0.14)" stroke="#2563eb" stroke-width="1.5"/>
        <text x="330" y="91" fill="#2563eb" font-size="11" font-weight="700">Differentiable (Tangent Plane)</text>
        <text x="398" y="116" fill="currentColor" font-size="13">⇓</text>
        <rect x="295" y="122" width="215" height="32" rx="6" fill="rgba(13,148,136,0.14)" stroke="#0d9488" stroke-width="1.5"/>
        <text x="310" y="143" fill="#0d9488" font-size="11" font-weight="700">Continuous &amp; D_u f = ∇f · u</text>
      </svg>`,
      diagramCaption: "Figure 2.1: Left — testing multiple approach paths to (0,0); Right — the differentiability implication chain.",
      methodSteps: [
        "Compare degrees of numerator and denominator: if they are equal (or can be matched via $y = kx^2$), test paths to prove **DNE**.",
        "If numerator degree strictly exceeds denominator degree, convert to polar $(r,\\theta)$ and use $|\\cos\\theta|, |\\sin\\theta| \\le 1$ to squeeze to $0$.",
        "To test **differentiability** at $(0,0)$ directly: compute $f_x(0,0), f_y(0,0)$ from the limit definition, then check if $\\lim_{(h,k)\\to(0,0)} \\frac{f(h,k) - f(0,0) - f_x h - f_y k}{\\sqrt{h^2 + k^2}} = 0$."
      ],
      workedExample: {
        problem: "Evaluate $\\lim_{(x,y)\\to(0,0)} \\frac{x^2 y}{x^4 + y^2}$ or show it does not exist.",
        steps: [
          "Along any straight line $y = mx$: $\\frac{x^2(mx)}{x^4 + m^2 x^2} = \\frac{mx}{x^2 + m^2} \\to 0$. (Don't stop here!)",
          "Try the parabola $y = kx^2$ (matching powers $x^4$ and $y^2$): $\\frac{x^2(kx^2)}{x^4 + k^2 x^4} = \\frac{k}{1 + k^2}$.",
          "For $k = 1$, the limit is $1/2 \\ne 0$. Two paths yield different limits."
        ],
        answer: "The limit **does not exist (DNE)**."
      },
      examTraps: [
        "Getting $0$ along ALL straight lines $y = mx$ does NOT prove the limit is $0$—always test curves like $y = kx^2$ or $x = ky^2$ that balance denominator powers!",
        "For directional derivative $D_{\\hat{u}} f = \\nabla f \\cdot \\hat{u}$, ALWAYS normalize $\\vec{u}$ to a **unit vector** ($|\\hat{u}| = 1$) first!"
      ]
    },
    {
      id: "m2011-note-2",
      title: "2. Optimization: Local Extrema, Closed Domains & Lagrange Multipliers",
      subtitle: "Hessian Test, Boundary Reduction & Constrained Optimization",
      concepts: [
        "Interior critical points satisfy $\\nabla f = \\langle f_x, f_y \\rangle = \\langle 0, 0 \\rangle$. Classify each with the discriminant $D = f_{xx} f_{yy} - (f_{xy})^2$: $D > 0, f_{xx} > 0 \\to$ **local min**; $D > 0, f_{xx} < 0 \\to$ **local max**; $D < 0 \\to$ **saddle point**.",
        "For **absolute extrema on a closed, bounded region $R$** (e.g., triangle or disk), you MUST check: (1) interior critical points, (2) 1D extrema along every boundary edge/curve, AND (3) all corner vertices!",
        "For **constrained optimization** of $f(x,y,z)$ subject to $g(x,y,z) = c$, solve $\\nabla f = \\lambda \\nabla g$ together with $g = c$. Always factor equations rather than dividing by a variable that could be $0$!"
      ],
      diagramSvg: `<svg viewBox="0 0 540 165" width="540" height="165" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Constraint circle -->
        <circle cx="160" cy="85" r="55" fill="rgba(124,58,237,0.08)" stroke="#7c3aed" stroke-width="2.5"/>
        <text x="115" y="154" fill="#7c3aed" font-size="11" font-weight="700">Constraint g(x,y) = c</text>
        <!-- Level curves of f -->
        <ellipse cx="265" cy="85" rx="50" ry="34" fill="none" stroke="#2563eb" stroke-width="1.8" stroke-dasharray="4,3"/>
        <ellipse cx="265" cy="85" rx="80" ry="54" fill="none" stroke="#2563eb" stroke-width="1.5" stroke-dasharray="4,3"/>
        <text x="278" y="42" fill="#2563eb" font-size="11" font-weight="700">Level curves f = k</text>
        <!-- Tangent point -->
        <circle cx="215" cy="85" r="4.5" fill="#dc2626"/>
        <line x1="215" y1="85" x2="255" y2="85" stroke="#dc2626" stroke-width="2.5"/>
        <text x="220" y="75" fill="#dc2626" font-size="11" font-weight="700">∇f ∥ ∇g</text>
        <!-- Right summary box -->
        <rect x="365" y="25" width="155" height="115" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="377" y="48" fill="currentColor" font-size="11" font-weight="700">Closed Region Checklist:</text>
        <text x="377" y="72" fill="currentColor" font-size="11">1. Interior: ∇f = 0</text>
        <text x="377" y="96" fill="currentColor" font-size="11">2. Each boundary edge</text>
        <text x="377" y="120" fill="currentColor" font-size="11">3. All corner vertices</text>
      </svg>`,
      diagramCaption: "Figure 2.2: Geometric meaning of Lagrange Multipliers (∇f = λ∇g at tangency) and the 3-step absolute extrema checklist.",
      methodSteps: [
        "Find all interior points in $R$ where $f_x = 0$ and $f_y = 0$ (discard any point outside $R$).",
        "Parametrize each boundary segment (e.g., $y = 0$, $x = 0$, $x + y = 2$, or $x^2 + y^2 = R^2$ via Lagrange) and find 1D critical points.",
        "Make a single table evaluating $f$ at EVERY candidate (interior + boundary critical + corners): the largest value is the absolute max, smallest is the absolute min."
      ],
      workedExample: {
        problem: "Find the maximum and minimum values of $f(x,y) = x + 2y$ subject to the circle constraint $x^2 + y^2 = 5$.",
        steps: [
          "Set $\\nabla f = \\lambda \\nabla g$: $1 = 2\\lambda x$ and $2 = 2\\lambda y \\implies x = \\frac{1}{2\\lambda}$, $y = \\frac{1}{\\lambda}$ (note $\\lambda \\ne 0$).",
          "Substitute into $x^2 + y^2 = 5$: $\\frac{1}{4\\lambda^2} + \\frac{1}{\\lambda^2} = 5 \\implies \\frac{5}{4\\lambda^2} = 5 \\implies \\lambda = \\pm\\frac{1}{2}$.",
          "For $\\lambda = +\\frac{1}{2}$: $(x,y) = (1, 2) \\implies f(1,2) = 5$. For $\\lambda = -\\frac{1}{2}$: $(x,y) = (-1, -2) \\implies f(-1,-2) = -5$."
        ],
        answer: "Absolute max $= 5$ at $(1,2)$; absolute min $= -5$ at $(-1,-2)$."
      },
      examTraps: [
        "Never divide an equation like $2x = 2\\lambda x$ by $x$ without first recording the case $x = 0$!",
        "When optimizing on a **closed disk** $x^2 + y^2 \\le R^2$, Lagrange multipliers only find boundary candidates—you MUST still check interior points where $\\nabla f = 0$."
      ]
    },
    {
      id: "m2011-note-3",
      title: "3. Double & Triple Integrals (Order Reversal, Polar, Cylindrical, Spherical)",
      subtitle: "Sketching Regions, Jacobians & Coordinate Choice",
      concepts: [
        "Whenever an iterated integral contains an unintegrable inner function like $\\int e^{y^2}\\,dy$ or $\\int \\frac{\\sin x}{x}\\,dx$, **sketch the 2D region $R$** and **reverse the order of integration** ($dy\\,dx \\leftrightarrow dx\\,dy$).",
        "Choose 3D coordinates by symmetry: use **Cylindrical** $(r, \\theta, z)$ for circular cylinders & paraboloids ($dV = r\\,dz\\,dr\\,d\\theta$); use **Spherical** $(\\rho, \\phi, \\theta)$ for spheres & cones ($dV = \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta$, where $\\phi$ is the angle from the $+z$ axis: $0 \\le \\phi \\le \\pi$).",
        "For general **Change of Variables** $(x,y) = T(u,v)$, remember $dA = \\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right|du\\,dv$, or if $u(x,y), v(x,y)$ are easier to differentiate, use the reciprocal: $\\frac{\\partial(x,y)}{\\partial(u,v)} = \\left(\\frac{\\partial(u,v)}{\\partial(x,y)}\\right)^{-1}$."
      ],
      diagramSvg: `<svg viewBox="0 0 540 180" width="540" height="180" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Left: 2D Order reversal region -->
        <line x1="40" y1="145" x2="210" y2="145" stroke="currentColor" stroke-width="1.5"/>
        <line x1="55" y1="20" x2="55" y2="155" stroke="currentColor" stroke-width="1.5"/>
        <polygon points="55,145 185,35 55,35" fill="rgba(124,58,237,0.16)" stroke="#7c3aed" stroke-width="2"/>
        <text x="140" y="95" fill="#7c3aed" font-size="11" font-weight="700">y = x</text>
        <text x="64" y="55" fill="currentColor" font-size="11" font-weight="700">0 ≤ x ≤ y ≤ 1</text>
        <text x="58" y="168" fill="currentColor" font-size="11">Sketch region before reversing order!</text>
        <!-- Right: Spherical coordinates -->
        <line x1="370" y1="130" x2="370" y2="20" stroke="currentColor" stroke-width="1.5"/>
        <line x1="370" y1="130" x2="490" y2="130" stroke="currentColor" stroke-width="1.5"/>
        <line x1="370" y1="130" x2="310" y2="165" stroke="currentColor" stroke-width="1.5"/>
        <text x="376" y="28" fill="currentColor" font-size="11">z</text>
        <text x="485" y="122" fill="currentColor" font-size="11">y</text>
        <text x="302" y="160" fill="currentColor" font-size="11">x</text>
        <line x1="370" y1="130" x2="435" y2="55" stroke="#2563eb" stroke-width="2.5"/>
        <circle cx="435" cy="55" r="4" fill="#2563eb"/>
        <line x1="435" y1="55" x2="435" y2="146" stroke="#0d9488" stroke-width="1.5" stroke-dasharray="4,3"/>
        <line x1="370" y1="130" x2="435" y2="146" stroke="#0d9488" stroke-width="2"/>
        <text x="392" y="82" fill="#2563eb" font-size="12" font-weight="700">ρ</text>
        <text x="374" y="68" fill="#dc2626" font-size="12" font-weight="700">φ</text>
        <text x="378" y="152" fill="#0d9488" font-size="12" font-weight="700">θ</text>
        <text x="442" y="56" fill="currentColor" font-size="11">z = ρ cos φ</text>
        <text x="442" y="72" fill="currentColor" font-size="11">r = ρ sin φ</text>
      </svg>`,
      diagramCaption: "Figure 2.3: Left — Triangular region for reversing integration order; Right — Spherical coordinates (ρ, φ, θ).",
      methodSteps: [
        "Always **sketch** the 2D projection/region $R$ and label every intersection point before writing integration limits.",
        "For **polar** double integrals: replace $x^2 + y^2 = r^2$ and NEVER forget the Jacobian factor $r\\,dr\\,d\\theta$.",
        "For **spherical** triple integrals: cone $z = \\sqrt{x^2 + y^2}$ is $\\phi = \\pi/4$; sphere $x^2 + y^2 + z^2 = a^2$ is $\\rho = a$; sphere $x^2 + y^2 + z^2 = 2az$ is $\\rho = 2a\\cos\\phi$ ($0 \\le \\phi \\le \\pi/2$)."
      ],
      workedExample: {
        problem: "Evaluate $\\int_0^1 \\int_x^1 e^{y^2}\\,dy\\,dx$ by reversing the order of integration.",
        steps: [
          "Region $R$: $0 \\le x \\le 1$ and $x \\le y \\le 1$ (upper-left triangle bounded by $y = x$, $x = 0$, $y = 1$).",
          "Rewrite horizontally (Type II): $0 \\le y \\le 1$ and $0 \\le x \\le y$.",
          "Integrate: $\\int_0^1 \\left[x e^{y^2}\\right]_{x=0}^{x=y} dy = \\int_0^1 y e^{y^2}\\,dy = \\left[\\frac{1}{2}e^{y^2}\\right]_0^1 = \\frac{e - 1}{2}$."
        ],
        answer: "$\\frac{e - 1}{2}$"
      },
      examTraps: [
        "Forgetting the Jacobian ($r$ in polar/cylindrical, $\\rho^2\\sin\\phi$ in spherical) is the #1 lost-mark mistake on MATH 2011 finals!",
        "In spherical coordinates, $\\phi$ goes from $0$ (north pole $+z$) to $\\pi$ (south pole $-z$)—NEVER $0$ to $2\\pi$!"
      ]
    },
    {
      id: "m2011-note-4",
      title: "4. Line Integrals, Conservative Fields, Green's & Divergence Theorems",
      subtitle: "Path Independence, Closing Open Curves, Singularities & 3D Flux",
      concepts: [
        "A 2D vector field $\\vec{F} = \\langle P, Q \\rangle$ on a simply connected domain is **conservative** ($\\vec{F} = \\nabla f$) iff $Q_x = P_y$. Then $\\int_C \\vec{F}\\cdot d\\vec{r} = f(B) - f(A)$ regardless of path!",
        "**Green's Theorem** converts a counterclockwise closed loop integral into a 2D area integral: $$\\oint_C (P\\,dx + Q\\,dy) = \\iint_D (Q_x - P_y)\\,dA.$$ If $C$ is **open**, add a simple closing segment $L$ so $C \\cup L$ is closed, apply Green's Theorem, and subtract $\\int_L$.",
        "If $\\vec{F}$ has a **singularity** (e.g., denominator $x^2 + y^2$ at the origin) inside $C$, you CANNOT apply Green's Theorem across the origin! Instead, punch out a small circle $C_\\varepsilon$ around $(0,0)$ and apply Green's Theorem on the **annulus** between $C$ and $C_\\varepsilon$."
      ],
      diagramSvg: `<svg viewBox="0 0 540 165" width="540" height="165" xmlns="http://www.w3.org/2000/svg" style="color:var(--text)">
        <!-- Annulus for singularity -->
        <ellipse cx="145" cy="82" rx="95" ry="56" fill="rgba(13,148,136,0.14)" stroke="#0d9488" stroke-width="2.5"/>
        <circle cx="145" cy="82" r="24" fill="var(--surface)" stroke="#dc2626" stroke-width="2" stroke-dasharray="4,3"/>
        <circle cx="145" cy="82" r="3" fill="#dc2626"/>
        <text x="135" y="100" fill="#dc2626" font-size="10" font-weight="700">(0,0)</text>
        <text x="58" y="34" fill="#0d9488" font-size="11" font-weight="700">Outer C (CCW)</text>
        <text x="172" y="78" fill="#dc2626" font-size="10" font-weight="700">Inner C_ε (CW)</text>
        <!-- Formula panel -->
        <rect x="275" y="20" width="245" height="125" rx="8" fill="var(--surface)" stroke="var(--border)" stroke-width="1.5"/>
        <text x="288" y="44" fill="currentColor" font-size="11" font-weight="700">Singularity Trick (Q_x = P_y on annulus):</text>
        <text x="288" y="72" fill="#0d9488" font-size="12" font-weight="700">∮_C F·dr  =  ∮_(C_ε, CCW) F·dr</text>
        <text x="288" y="98" fill="currentColor" font-size="11">Replace awkward outer loop C with</text>
        <text x="288" y="116" fill="currentColor" font-size="11">a tiny unit circle x = cos t, y = sin t!</text>
      </svg>`,
      diagramCaption: "Figure 2.4: Green's Theorem on an annulus — when Q_x = P_y everywhere except a singularity at (0,0), deform C to a small circle C_ε.",
      methodSteps: [
        "Always compute $Q_x - P_y$ **first**: if it equals $0$ on a simply connected domain, find potential $f$ and use $f(B) - f(A)$.",
        "If $Q_x - P_y$ is a simple constant or polynomial on a closed curve $C$, use **Green's Theorem** (watch orientation: clockwise adds a minus sign!).",
        "For 3D flux $\\iint_S \\vec{F}\\cdot d\\vec{S}$ over a **closed** surface $S$, compute $\\nabla\\cdot\\vec{F} = P_x + Q_y + R_z$ and apply the **Divergence Theorem** $\\iiint_E (\\nabla\\cdot\\vec{F})\\,dV$."
      ],
      workedExample: {
        problem: "Evaluate $\\oint_C \\frac{-y\\,dx + x\\,dy}{x^2 + y^2}$ where $C$ is the counterclockwise ellipse $\\frac{x^2}{9} + \\frac{y^2}{4} = 1$.",
        steps: [
          "Direct check: $Q_x = \\frac{y^2 - x^2}{(x^2 + y^2)^2} = P_y$ everywhere except $(0,0)$.",
          "Since $(0,0)$ lies inside $C$, punch out the unit circle $C_1: x = \\cos t, y = \\sin t$ ($0 \\le t \\le 2\\pi$).",
          "By Green's Theorem on the annulus: $\\oint_C \\vec{F}\\cdot d\\vec{r} - \\oint_{C_1} \\vec{F}\\cdot d\\vec{r} = \\iint_{\\text{annulus}} 0\\,dA = 0$.",
          "On $C_1$: $x^2 + y^2 = 1$, $dx = -\\sin t\\,dt$, $dy = \\cos t\\,dt$, so $\\oint_{C_1} (-\\sin t)(-\\sin t) + (\\cos t)(\\cos t)\\,dt = \\int_0^{2\\pi} 1\\,dt = 2\\pi$."
        ],
        answer: "$2\\pi$"
      },
      examTraps: [
        "Never blindly say $\\oint_C \\vec{F}\\cdot d\\vec{r} = 0$ just because $Q_x = P_y$—ALWAYS check if $\\vec{F}$ has a singularity inside $C$!",
        "Check orientation: Green's Theorem requires **counterclockwise**; Divergence Theorem requires **outward** normal."
      ]
    }
  ],
  practicePaper: {
    title: "MATH 2011 — Final Exam Written Practice Paper",
    durationMinutes: 150,
    totalMarks: 100,
    instructions: "Answer ALL 5 written questions. No multiple-choice questions. Show all intermediate steps, region sketches, and justifications clearly.",
    questions: [
      {
        id: "m2011-p-q1",
        number: 1,
        title: "Multivariable Continuity, Differentiability & Directional Derivative",
        marks: 20,
        topic: "Limits & Partial Derivatives",
        type: "written",
        stem: "Consider the piecewise function $$f(x, y) = \\begin{cases} \\dfrac{x^3 - y^3}{x^2 + y^2}, & (x, y) \\ne (0, 0), \\\\[6pt] 0, & (x, y) = (0, 0). \\end{cases}$$",
        parts: [
          { label: "(a)", marks: 5, text: "Prove that $f(x, y)$ is continuous at $(0, 0)$ using polar coordinates." },
          { label: "(b)", marks: 6, text: "Compute $f_x(0, 0)$ and $f_y(0, 0)$ directly from the limit definition of partial derivatives." },
          { label: "(c)", marks: 9, text: "Determine whether $f$ is differentiable at $(0, 0)$, and find the directional derivative $D_{\\hat{u}} f(0, 0)$ in the direction of $\\vec{v} = \\langle 1, 1 \\rangle$ using the limit definition." }
        ],
        solution: {
          steps: [
            "**(a) Continuity:** In polar, $|f(r,\\theta)| = \\left|\\frac{r^3(\\cos^3\\theta - \\sin^3\\theta)}{r^2}\\right| = r|\\cos^3\\theta - \\sin^3\\theta| \\le 2r \\to 0$ as $r \\to 0^+$. Since $\\lim f = 0 = f(0,0)$, $f$ is continuous at $(0,0)$.",
            "**(b) Partials at $(0,0)$:** $f_x(0,0) = \\lim_{h\\to 0} \\frac{f(h,0) - 0}{h} = \\lim_{h\\to 0} \\frac{h^3/h^2}{h} = 1$. Similarly, $f_y(0,0) = \\lim_{k\\to 0} \\frac{-k^3/k^2}{k} = -1$.",
            "**(c) Differentiability:** Test $\\lim_{(h,k)\\to(0,0)} \\frac{f(h,k) - 0 - (1)h - (-1)k}{\\sqrt{h^2+k^2}} = \\lim \\frac{h^3 - k^3 - (h - k)(h^2 + k^2)}{(h^2 + k^2)^{3/2}} = \\lim \\frac{h^2 k - h k^2}{(h^2+k^2)^{3/2}}$. Along $k = h > 0$, this is $0$; along $k = 2h > 0$, numerator is $2h^3 - 4h^3 = -2h^3$ and denominator is $(5h^2)^{3/2} = 5\\sqrt{5}h^3$, giving $-2/(5\\sqrt{5}) \\ne 0$. Hence $f$ is **NOT differentiable** at $(0,0)$!",
            "**(c) Directional derivative:** Unit vector $\\hat{u} = \\langle 1/\\sqrt{2}, 1/\\sqrt{2} \\rangle$. By definition: $D_{\\hat{u}} f(0,0) = \\lim_{t\\to 0} \\frac{f(t/\\sqrt{2}, t/\\sqrt{2}) - 0}{t} = \\lim_{t\\to 0} \\frac{0}{t} = 0$."
          ],
          finalAnswer: "Continuous at $(0,0)$; $f_x(0,0)=1, f_y(0,0)=-1$; **Not differentiable** at $(0,0)$; $D_{\\hat{u}} f(0,0) = 0$."
        }
      },
      {
        id: "m2011-p-q2",
        number: 2,
        title: "Absolute Extrema on a Closed Triangular Domain",
        marks: 20,
        topic: "Optimization",
        type: "graph",
        stem: "Find the absolute maximum and absolute minimum values of $f(x, y) = x^2 + y^2 - 2x - 4y + 5$ on the closed triangular region $R$ with vertices $A(0,0)$, $B(4,0)$, and $C(0,4)$.",
        parts: [
          { label: "(a)", marks: 4, text: "Sketch the triangular region $R$ and write the equations of all three boundary edges." },
          { label: "(b)", marks: 6, text: "Find all critical points of $f$ strictly inside $R$ and classify them using the Second Derivative Test." },
          { label: "(c)", marks: 10, text: "Analyze all three boundary edges and corner vertices to determine the absolute maximum and minimum of $f$ on $R$." }
        ],
        solution: {
          steps: [
            "**(a) Region:** Triangle bounded by $y = 0$ ($0 \\le x \\le 4$), $x = 0$ ($0 \\le y \\le 4$), and hypotenuse $x + y = 4$ ($0 \\le x \\le 4$).",
            "**(b) Interior:** $f_x = 2x - 2 = 0 \\implies x = 1$; $f_y = 2y - 4 = 0 \\implies y = 2$. Point $(1,2)$ satisfies $1 + 2 = 3 < 4$, so it is strictly inside $R$. $f_{xx} = 2, f_{yy} = 2, f_{xy} = 0 \\implies D = 4 > 0, f_{xx} > 0$ (local min). Value: $f(1,2) = 1 + 4 - 2 - 8 + 5 = 0$.",
            "**(c) Boundaries:**\n• Edge $y = 0$: $g_1(x) = x^2 - 2x + 5 \\implies g_1'(x) = 2x - 2 = 0 \\implies (1,0)$ with $f(1,0) = 4$.\n• Edge $x = 0$: $g_2(y) = y^2 - 4y + 5 \\implies g_2'(y) = 2y - 4 = 0 \\implies (0,2)$ with $f(0,2) = 1$.\n• Edge $y = 4 - x$: $g_3(x) = x^2 + (4-x)^2 - 2x - 4(4-x) + 5 = 2x^2 - 6x + 5 \\implies g_3'(x) = 4x - 6 = 0 \\implies x = 3/2, y = 5/2$ with $f(1.5, 2.5) = 0.5$.",
            "**Corners:** $f(0,0) = 5$, $f(4,0) = 16 - 8 + 5 = 13$, $f(0,4) = 16 - 16 + 5 = 5$."
          ],
          finalAnswer: "Absolute minimum $= 0$ at $(1, 2)$; Absolute maximum $= 13$ at $(4, 0)$."
        }
      },
      {
        id: "m2011-p-q3",
        number: 3,
        title: "Double Integral — Order Reversal & Jacobian Change of Variables",
        marks: 20,
        topic: "Double Integrals",
        type: "graph",
        stem: "This question tests two core double-integration techniques.",
        parts: [
          { label: "(a)", marks: 10, text: "Sketch the region of integration and evaluate $\\displaystyle \\int_0^2 \\int_{x/2}^1 \\cos(y^2)\\,dy\\,dx$ by reversing the order of integration." },
          { label: "(b)", marks: 10, text: "Use the transformation $u = x + y$, $v = y - x$ to evaluate $\\displaystyle \\iint_R (x + y)\\,e^{y - x}\\,dA$, where $R$ is the square bounded by $x + y = 0$, $x + y = 2$, $y - x = 0$, and $y - x = 2$." }
        ],
        solution: {
          steps: [
            "**(a) Order reversal:** Region is $0 \\le x \\le 2$, $x/2 \\le y \\le 1$ (triangle with vertices $(0,0), (0,1), (2,1)$). Reversing: $0 \\le y \\le 1$, $0 \\le x \\le 2y$.",
            "Evaluate: $\\int_0^1 \\left[x\\cos(y^2)\\right]_0^{2y} dy = \\int_0^1 2y\\cos(y^2)\\,dy = \\left[\\sin(y^2)\\right]_0^1 = \\sin(1)$.",
            "**(b) Change of variables:** Solve for $x, y$: $x = \\frac{u - v}{2}$, $y = \\frac{u + v}{2}$. Jacobian: $\\frac{\\partial(x,y)}{\\partial(u,v)} = \\det\\begin{pmatrix} 1/2 & -1/2 \\\\ 1/2 & 1/2 \\end{pmatrix} = \\frac{1}{2}$.",
            "New region $S$: $0 \\le u \\le 2$, $0 \\le v \\le 2$. Integral $= \\int_0^2 \\int_0^2 u e^v \\cdot \\frac{1}{2}\\,du\\,dv = \\frac{1}{2}\\left[\\frac{u^2}{2}\\right]_0^2 \\left[e^v\\right]_0^2 = \\frac{1}{2}(2)(e^2 - 1) = e^2 - 1$."
          ],
          finalAnswer: "(a) $\\sin(1)$; (b) $e^2 - 1$."
        }
      },
      {
        id: "m2011-p-q4",
        number: 4,
        title: "Triple Integral in Spherical Coordinates",
        marks: 20,
        topic: "Triple Integrals",
        type: "graph",
        stem: "Let $E$ be the 3D solid 'ice-cream cone' lying **above** the cone $z = \\sqrt{x^2 + y^2}$ and **inside** the sphere $x^2 + y^2 + z^2 = 4$.",
        parts: [
          { label: "(a)", marks: 5, text: "Sketch the cross-section of $E$ in the $rz$-plane and determine the exact spherical coordinate bounds for $(\\rho, \\phi, \\theta)$." },
          { label: "(b)", marks: 8, text: "Compute the volume of $E$ using a spherical triple integral." },
          { label: "(c)", marks: 7, text: "Evaluate $\\displaystyle \\iiint_E z\\,dV$ (and hence find the centroid height $\\bar{z}$ of $E$)." }
        ],
        solution: {
          steps: [
            "**(a) Bounds:** Sphere $x^2+y^2+z^2=4 \\implies 0 \\le \\rho \\le 2$. Cone $z = r \\implies \\tan\\phi = 1 \\implies 0 \\le \\phi \\le \\pi/4$. Full revolution: $0 \\le \\theta \\le 2\\pi$.",
            "**(b) Volume:** $V = \\int_0^{2\\pi} d\\theta \\int_0^{\\pi/4} \\sin\\phi\\,d\\phi \\int_0^2 \\rho^2\\,d\\rho = (2\\pi)\\left[-\\cos\\phi\\right]_0^{\\pi/4}\\left[\\frac{\\rho^3}{3}\\right]_0^2 = 2\\pi\\left(1 - \\frac{\\sqrt{2}}{2}\\right)\\frac{8}{3} = \\frac{8\\pi}{3}(2 - \\sqrt{2})$.",
            "**(c) $\\iiint_E z\\,dV$:** Since $z = \\rho\\cos\\phi$: $\\int_0^{2\\pi} d\\theta \\int_0^{\\pi/4} \\sin\\phi\\cos\\phi\\,d\\phi \\int_0^2 \\rho^3\\,d\\rho = (2\\pi)\\left[\\frac{\\sin^2\\phi}{2}\\right]_0^{\\pi/4}\\left[\\frac{\\rho^4}{4}\\right]_0^2 = (2\\pi)\\left(\\frac{1}{4}\\right)(4) = 2\\pi$.",
            "Centroid: $\\bar{z} = \\frac{2\\pi}{\\frac{8\\pi}{3}(2 - \\sqrt{2})} = \\frac{3}{4(2 - \\sqrt{2})} = \\frac{3(2 + \\sqrt{2})}{8} \\approx 1.28$."
          ],
          finalAnswer: "$V = \\frac{8\\pi}{3}(2 - \\sqrt{2})$; $\\iiint_E z\\,dV = 2\\pi$; $\\bar{z} = \\frac{3(2 + \\sqrt{2})}{8}$."
        }
      },
      {
        id: "m2011-p-q5",
        number: 5,
        title: "Green's Theorem (Open Arc) & 3D Divergence Theorem",
        marks: 20,
        topic: "Vector Calculus",
        type: "written",
        stem: "Apply the integral theorems of vector calculus to evaluate the following integrals.",
        parts: [
          { label: "(a)", marks: 10, text: "Evaluate $\\displaystyle \\int_C (y^2 + 3x^2)\\,dx + (3xy + \\cos(y^3))\\,dy$, where $C$ is the **upper semicircle** $x^2 + y^2 = 4$ ($y \\ge 0$) oriented counterclockwise from $(2, 0)$ to $(-2, 0)$." },
          { label: "(b)", marks: 10, text: "Use the Divergence Theorem to compute the outward flux $\\displaystyle \\iint_S \\vec{F}\\cdot d\\vec{S}$ for $\\vec{F}(x,y,z) = \\langle x^3 + yz, \\; y^3 - xz, \\; z^3 + xy \\rangle$ across the closed sphere $S: x^2 + y^2 + z^2 = 9$." }
        ],
        solution: {
          steps: [
            "**(a) Close the curve:** Add the line segment $L$ along $y = 0$ from $(-2,0)$ to $(2,0)$ so $C \\cup L$ is a positively oriented closed half-disk $D$.",
            "Compute $Q_x - P_y = 3y - 2y = y$. By Green's Theorem: $\\oint_{C \\cup L} \\vec{F}\\cdot d\\vec{r} = \\iint_D y\\,dA = \\int_0^\\pi \\int_0^2 (r\\sin\\theta)\\,r\\,dr\\,d\\theta = \\left[\\frac{r^3}{3}\\right]_0^2 [-\\cos\\theta]_0^\\pi = \\frac{8}{3}(2) = \\frac{16}{3}$.",
            "Compute $\\int_L$: along $L$ ($y = 0, dy = 0$), $\\int_L \\vec{F}\\cdot d\\vec{r} = \\int_{-2}^2 3x^2\\,dx = \\left[x^3\\right]_{-2}^2 = 8 - (-8) = 16$.",
            "Subtract: $\\int_C = \\oint_{C \\cup L} - \\int_L = \\frac{16}{3} - 16 = -\\frac{32}{3}$.",
            "**(b) Divergence Theorem:** $\\nabla\\cdot\\vec{F} = 3x^2 + 3y^2 + 3z^2 = 3\\rho^2$. In spherical coordinates ($0 \\le \\rho \\le 3$): $\\iiint_E 3\\rho^2 \\cdot \\rho^2\\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta = (2\\pi)(2)\\left[\\frac{3\\rho^5}{5}\\right]_0^3 = 4\\pi \\cdot \\frac{729}{5} = \\frac{2916\\pi}{5}$."
          ],
          finalAnswer: "(a) $-\\frac{32}{3}$; (b) $\\frac{2916\\pi}{5}$."
        }
      }
    ]
  }
};
