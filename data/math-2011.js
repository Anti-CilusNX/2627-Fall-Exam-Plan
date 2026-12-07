window.SUBJECT_MODULES = window.SUBJECT_MODULES || {};

window.SUBJECT_MODULES["math-2011"] = {
  id: "math-2011",
  code: "MATH 2011 (L2)",
  name: "Intro to Multivariable Calculus",
  accent: "#7c3aed",
  examDate: "2026-12-16",
  examTime: "12:30",
  venue: "LG1 Table Tennis Room",
  overview:
    "Cumulative multivariable calculus final (120 min, 100 marks, closed-book, no calculator) with heavier emphasis on post-midterm topics: multivariable differentiation, extrema, double & triple integrals, coordinate changes, line integrals, conservative fields, and Green's theorem.",
  slides: [
    // Exam Prep (2)
    {
      id: "math-prep-recap",
      title: "Final Exam Recap — Core Formulas & Methods",
      chapter: "Exam Prep",
      category: "Exam Prep",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_Final_Recap.pdf",
      notes: "Master checklist of every tested formula, condition, and decision tree from Sections 1–7."
    },
    {
      id: "math-prep-mock",
      title: "Mock Final Examination (10 Questions, 100 Marks)",
      chapter: "Exam Prep",
      category: "Exam Prep",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_Final_Mock.pdf",
      notes: "Timed 120-minute closed-book practice paper covering planes, polar curves, differentiability, extrema, multiple integrals, line integrals, and Green's theorem."
    },

    // Lecture Notes (11)
    {
      id: "math-notes-1",
      title: "Notes 1: 3D Coordinates, Cylinders & Quadric Surfaces",
      chapter: "Lecture 1",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_1.pdf",
      notes: "Focus on completing squares for spheres, recognizing cylinders from missing variables, and reading traces."
    },
    {
      id: "math-notes-2",
      title: "Notes 2: Vectors, Dot Product, Projections & Cross Product",
      chapter: "Lecture 2",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_2-2.pdf",
      notes: "Review orthogonality, projection onto a vector, triangle/parallelogram area, and 3×3 determinant triple scalar product."
    },
    {
      id: "math-notes-3",
      title: "Notes 3: Geometry of Lines and Planes by Vectors",
      chapter: "Lecture 3",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_3.pdf",
      notes: "Practice plane-plane intersection lines (n₁ × n₂), point-to-plane distance, and finding the closest point on a plane."
    },
    {
      id: "math-notes-4",
      title: "Notes 4: Parametric Curves, Motion, Curvature & Polar Geometry",
      chapter: "Lecture 4",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_4-2.pdf",
      notes: "Review tangent lines, arc length s(t), curvature κ(t), T/N/B frame, and polar area & arc length formulas."
    },
    {
      id: "math-notes-5",
      title: "Notes 5: Functions of Several Variables, Limits & Continuity",
      chapter: "Lecture 5",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_5.pdf",
      notes: "Distinguish disproving limits via two paths from proving limits via uniform radial/polar estimates."
    },
    {
      id: "math-notes-6",
      title: "Notes 6: Differentiation, Chain Rule, Gradients & Tangent Planes",
      chapter: "Lecture 6",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_6-3.pdf",
      notes: "Master partial derivatives from definitions, differentiability, total differentials, chain rules, directional derivatives, and level-surface tangent planes."
    },
    {
      id: "math-notes-7",
      title: "Notes 7: Extrema of Functions of Two Variables",
      chapter: "Lecture 7",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_7.pdf",
      notes: "Always separate local extrema (Second Derivative Test D = f_xx f_yy − f_xy²) from absolute extrema on closed, bounded regions (interior + boundary pieces)."
    },
    {
      id: "math-notes-8",
      title: "Notes 8: Double Integrals, Polar Coordinates & Change of Variables",
      chapter: "Lecture 8",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_8-2.pdf",
      notes: "High-yield post-midterm topic: reversing integration order, polar dA = r dr dθ, Jacobian |∂(x,y)/∂(u,v)|, and surface area."
    },
    {
      id: "math-notes-9",
      title: "Notes 9: Triple Integrals in Cartesian, Cylindrical & Spherical Coordinates",
      chapter: "Lecture 9",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_9-4.pdf",
      notes: "Practice slicing solids, projecting onto coordinate planes, and setting up cylindrical (r dz dr dθ) and spherical (ρ² sin φ dρ dφ dθ) bounds."
    },
    {
      id: "math-notes-10",
      title: "Notes 10: Line Integrals, Vector Fields, Conservative Fields & Div/Curl",
      chapter: "Lecture 10",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_10-3.pdf",
      notes: "Contrast scalar line integrals (∫ f ds) vs work integrals (∫ F · dr), test conservativeness, and recover potentials Φ systematically."
    },
    {
      id: "math-notes-11",
      title: "Notes 11: Green's Theorem, Divergence & Stokes' Theorem",
      chapter: "Lecture 11",
      category: "Lecture Notes",
      type: "pdf",
      file: "materials/math-2011/Notes_11-1.pdf",
      notes: "Focus deeply on Green's theorem (orientation, closing open arcs, area formula, holes/singularities) and know the outline of Gauss' and Stokes' theorems."
    },

    // Tutorials (11)
    {
      id: "math-tut-1",
      title: "Tutorial 1 — Vectors & 3D Geometry",
      chapter: "Tutorial 1",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T1.pdf",
      notes: "Worked practice on vector operations, dot/cross products, and 3D coordinate geometry."
    },
    {
      id: "math-tut-2",
      title: "Tutorial 2 — Lines, Planes & Quadric Surfaces",
      chapter: "Tutorial 2",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T2.pdf",
      notes: "Practice constructing lines and planes, finding intersections, and computing point-to-plane distances."
    },
    {
      id: "math-tut-3",
      title: "Tutorial 3 — Parametric Curves, Motion & Polar Geometry",
      chapter: "Tutorial 3",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T3.pdf",
      notes: "Practice curve parametrizations, tangent lines, arc length, curvature, and polar area/length."
    },
    {
      id: "math-tut-4",
      title: "Tutorial 4 — Multivariable Limits & Continuity",
      chapter: "Tutorial 4",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T4.pdf",
      notes: "Worked examples on two-path limit disproofs, squeeze/polar bounds, and continuity at the origin."
    },
    {
      id: "math-tut-5",
      title: "Tutorial 5 — Partial Derivatives, Tangent Planes & Chain Rule",
      chapter: "Tutorial 5",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T5.pdf",
      notes: "Practice limit definitions of partials, differentiability tests, directional derivatives, and multivariable chain rule."
    },
    {
      id: "math-tut-7",
      title: "Tutorial 7 — Local & Absolute Extrema",
      chapter: "Tutorial 7",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T7.pdf",
      notes: "Worked problems on Hessian classification and boundary-search optimization on closed, bounded sets."
    },
    {
      id: "math-tut-8",
      title: "Tutorial 8 — Double Integrals & Order Reversal",
      chapter: "Tutorial 8",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T8.pdf",
      notes: "Practice sketching integration regions, swapping dx dy ↔ dy dx, and switching to polar coordinates."
    },
    {
      id: "math-tut-9",
      title: "Tutorial 9 — Change of Variables, Jacobians & Surface Area",
      chapter: "Tutorial 9",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T9.pdf",
      notes: "Practice linear/elliptical coordinate transforms with |J| and computing surface areas of graphs and parametric surfaces."
    },
    {
      id: "math-tut-10",
      title: "Tutorial 10 — Triple Integrals (Cylindrical & Spherical)",
      chapter: "Tutorial 10",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T10.pdf",
      notes: "Practice setting up volume and density integrals for cones, paraboloids, and spherical caps."
    },
    {
      id: "math-tut-11",
      title: "Tutorial 11 — Line Integrals & Conservative Vector Fields",
      chapter: "Tutorial 11",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T11.pdf",
      notes: "Practice evaluating ∫ f ds and ∫ F · dr, checking curl = 0, and constructing 2D/3D potential functions."
    },
    {
      id: "math-tut-12",
      title: "Tutorial 12 — Green's Theorem & Boundary Orientation",
      chapter: "Tutorial 12",
      category: "Tutorials",
      type: "pdf",
      file: "materials/math-2011/math2011_T2AC_T12.pdf",
      notes: "Practice circulation on closed curves, closing open planar arcs, boundary area integrals, and annular domains with holes."
    }
  ],
  summary: {
    lastUpdated: "Generated from uploaded MATH 2011 materials",
    highYieldTips: [
      "Always normalize the direction vector v to u = v / ‖v‖ before computing D_u f = ∇f · u; for rates along a curve r(t), use the chain rule ∇f(r(t)) · r'(t) without normalizing.",
      "Existence of partial derivatives at (0,0) does NOT imply continuity or differentiability — check the limit definition of partials and the linear-approximation error quotient separately.",
      "For absolute extrema on a closed, bounded region, the Second Derivative Test is not enough: always restrict f to every boundary piece, find 1D stationary points + corners, and compare f-values directly.",
      "Whenever an inner double integral has no elementary antiderivative (like e^(x²) or cos(x²)), sketch the region from the inequalities and reverse the order of integration.",
      "Before parametrizing a work integral ∫_C F · dr, check if F is conservative (curl F = 0 on a simply connected domain) or if Green's theorem applies; remember reversing C negates ∫ F · dr but leaves ∫ f ds unchanged.",
      "Watch for holes/singularities in Green's theorem and conservative-field tests: Q_x − P_y = 0 on ℝ² \\ {(0,0)} can still have nonzero circulation around the origin (e.g., (−y dx + x dy)/(x² + y²) gives 2π)."
    ],
    sections: [
      {
        id: "math-s1",
        title: "1. Vectors, Lines, Planes & 3D Surfaces",
        keyPoints: [
          "Dot product measures angle and orthogonality (u · v = 0 ⇔ u ⊥ v); cross product u × v produces a vector orthogonal to both u and v (u × v = 0 ⇔ linearly dependent).",
          "Three noncollinear points P, Q, R determine a plane normal via n = (Q − P) × (R − P), giving n · (r − p) = 0.",
          "For two planes with nonparallel normals n₁, n₂, their intersection line has direction v = n₁ × n₂ and passes through any common point found by solving the two equations.",
          "For a line meeting a plane, substitute r(t) = p + tv into ax + by + cz = k and solve the linear equation for t (one point, no point, or the entire line).",
          "To recognize a surface: complete squares for spheres, note that a missing variable gives a cylinder parallel to that coordinate axis, and fix one coordinate to inspect traces. A plane at distance h from a sphere's center (radius R) intersects in a circle of radius √(R² − h²) when h < R."
        ],
        formulas: [
          "cos α = (u · v) / (‖u‖ ‖v‖)   |   Proj_u(v) = [(v · u) / ‖u‖²] u",
          "Triangle area = (1/2) ‖u × v‖   |   Parallelogram area = ‖u × v‖",
          "Tetrahedron volume = (1/6) |w · (u × v)|   |   Parallelepiped volume = |w · (u × v)|",
          "Distance from Q(x₀, y₀, z₀) to ax + by + cz = k:  d = |ax₀ + by₀ + cz₀ − k| / √(a² + b² + c²)",
          "Closest point on plane to Q:  q − [(ax₀ + by₀ + cz₀ − k) / ‖n‖²] n"
        ]
      },
      {
        id: "math-s2",
        title: "2. Parametric Curves, Motion, Curvature & Polar Geometry",
        keyPoints: [
          "Parametrize first, then differentiate: segment A → B uses r(t) = (1 − t)a + tb (0 ≤ t ≤ 1); ellipses use x = a cos t, y = b sin t; hyperbolas xy = k use x = t, y = k/t. Substitute into a second surface equation to get the remaining coordinate.",
          "At t = t₀, the tangent line to a regular curve is r(t₀) + s r'(t₀). For a plane curve, slope is y'/x' (vertical tangent when x' = 0 and y' ≠ 0).",
          "Velocity v = r', acceleration a = v'. Recover r(t) from a(t) by integrating twice with initial velocity and position. Displacement is r(b) − r(a), whereas distance travelled is ∫_a^b ‖r'(t)‖ dt.",
          "Invert arc length s(t) to get the unit-speed parametrization r(t(s)). The Frenet frame (T, N, B) requires r' ≠ 0 for T and T' ≠ 0 for N.",
          "In polar coordinates (x = r cos θ, y = r sin θ), always check which rays belong to the region, whether the curve crosses the pole, and how many times an arc is traced."
        ],
        formulas: [
          "Arc length: s(t) = ∫_a^t ‖r'(u)‖ du   |   Curvature: κ(t) = ‖r'(t) × r''(t)‖ / ‖r'(t)‖³",
          "Frenet frame: T = r'/‖r'‖,   N = T'/‖T'‖,   B = T × N",
          "Polar area: A = (1/2) ∫_α^β (r_outer² − r_inner²) dθ",
          "Polar arc length: L = ∫_α^β √(r(θ)² + [r'(θ)]²) dθ"
        ]
      },
      {
        id: "math-s3",
        title: "3. Multivariable Limits, Continuity & Differentiation",
        keyPoints: [
          "To disprove a limit, find two paths (e.g., y = mx or y = kx²) giving different values. Agreement along several paths NEVER proves a limit exists.",
          "To prove lim f(x,y) = L, establish a uniform bound such as |f(x,y) − L| ≤ K(x² + y²)^(α/2) (K, α > 0) or a polar bound independent of θ.",
          "Partial derivatives at a point use 1D difference quotients; their existence alone does not guarantee continuity or differentiability. Continuous first partials near P guarantee differentiability (and continuous second partials guarantee f_xy = f_yx by Clairaut's theorem).",
          "The gradient ∇F(P) is normal to the regular level curve/surface F = c at P and points in the direction of steepest ascent (max rate ‖∇F(P)‖).",
          "Use the chain rule along a curve (d/dt)F(r(t)) = ∇F(r(t)) · r'(t); along a level curve F(x, y) = c, implicit differentiation gives dy/dx = −F_x / F_y."
        ],
        formulas: [
          "Differentiability at (x₀, y₀): lim_{(Δx,Δy)→(0,0)} [f(x,y) − f(x₀,y₀) − f_x Δx − f_y Δy] / √(Δx² + Δy²) = 0",
          "Tangent plane to z = f(x,y):  z = f(a,b) + f_x(a,b)(x − a) + f_y(a,b)(y − b)",
          "Tangent plane to level surface F(x,y,z) = c at P:  ∇F(P) · ⟨x − x₀, y − y₀, z − z₀⟩ = 0",
          "Directional derivative:  D_u F(P) = ∇F(P) · u,   where u = v / ‖v‖",
          "Chain rule & total differential:  dF/dt = F_x x' + F_y y' + F_z z'   |   df = f_x dx + f_y dy + f_z dz"
        ]
      },
      {
        id: "math-s4",
        title: "4. Local & Absolute Extrema of Two-Variable Functions",
        keyPoints: [
          "For interior local extrema of a C² function f(x,y), first solve the stationary-point system f_x(x,y) = 0 and f_y(x,y) = 0.",
          "Classify each interior critical point using the Hessian determinant D = f_xx f_yy − f_xy².",
          "By the Extreme Value Theorem, a continuous function on a closed and bounded region D attains both an absolute maximum and an absolute minimum on D.",
          "To find absolute extrema on closed, bounded D: (1) find interior critical points inside D, (2) restrict f to each boundary segment/curve to get 1D optimization problems and include all corners/endpoints and nondifferentiable points, (3) compare actual f(x,y) values across all candidates."
        ],
        formulas: [
          "Hessian determinant:  D = f_xx f_yy − (f_xy)²",
          "D > 0 and f_xx > 0  ⇒  local minimum",
          "D > 0 and f_xx < 0  ⇒  local maximum",
          "D < 0  ⇒  saddle point   |   D = 0  ⇒  test inconclusive"
        ]
      },
      {
        id: "math-s5",
        title: "5. Double Integrals, Polar Coordinates & Change of Variables",
        keyPoints: [
          "Read the original bounds as inequalities to sketch D, locate intersections, and reslice horizontally or vertically when reversing integration order. Split into subregions if one formula cannot describe all slices.",
          "Area of D integrates f = 1; volume between z_bottom(x,y) and z_top(x,y) integrates z_top − z_bottom.",
          "For polar double integrals, radial bounds run along a ray from the origin and angular bounds come from boundary intersections. Do not confuse dA = r dr dθ with the 1/2 in polar sector area.",
          "For a smooth invertible transformation (u,v) ↦ (x,y), transform the domain R to R*, substitute x(u,v), y(u,v) into the integrand, and multiply by |J| = |∂(x,y)/∂(u,v)|. Ellipses scale cleanly to unit disks via x = a r cos θ, y = b r sin θ (|J| = abr).",
          "For surface area of a graph z = f(x,y), if you evaluate the base integral in polar coordinates, you get BOTH the slope factor √(1 + f_x² + f_y²) and the polar factor r."
        ],
        formulas: [
          "Iterated vertical slices:  ∬_D f dA = ∫_a^b ∫_{g₁(x)}^{g₂(x)} f(x,y) dy dx",
          "Polar double integral:  x = r cos θ,  y = r sin θ,  dA = r dr dθ",
          "General change of variables:  ∬_R f(x,y) dA = ∬_{R*} f(x(u,v), y(u,v)) |∂(x,y)/∂(u,v)| du dv",
          "Surface area (graph):  dS = √(1 + f_x² + f_y²) dx dy",
          "Surface area (parametric r(u,v)):  dS = ‖r_u × r_v‖ du dv"
        ]
      },
      {
        id: "math-s6",
        title: "6. Triple Integrals: Cartesian, Cylindrical & Spherical",
        keyPoints: [
          "In a triple integral, fixing two coordinates (x, y) gives the vertical column bounds z_bottom(x,y) ≤ z ≤ z_top(x,y); the remaining 2D bounds come from the projection D of the solid Ω onto the xy-plane.",
          "Integrating 1 gives volume; integrating a density function δ(x,y,z) gives total mass.",
          "Cylindrical coordinates (r, θ, z) are ideal when the solid or integrand has circular symmetry around the z-axis (cylinders, paraboloids z = x² + y² = r², cones z = c√(x² + y²) = cr).",
          "Spherical coordinates (ρ, φ, θ) use distance ρ from the origin, polar angle φ ∈ [0, π] from the +z-axis, and azimuth θ ∈ [0, 2π]. Spheres centered at the origin are ρ = R, cones with vertex at the origin are φ = const (cot φ = z/√(x² + y²)), and horizontal planes z = h become ρ cos φ = h (ρ = h sec φ)."
        ],
        formulas: [
          "Column projection:  ∭_Ω f dV = ∬_D [ ∫_{z_bottom(x,y)}^{z_top(x,y)} f(x,y,z) dz ] dA",
          "Cylindrical:  x = r cos θ,  y = r sin θ,  z = z,   dV = r dz dr dθ",
          "Spherical:  x = ρ sin φ cos θ,  y = ρ sin φ sin θ,  z = ρ cos φ",
          "Spherical volume element:  dV = ρ² sin φ dρ dφ dθ   (x² + y² + z² = ρ²)"
        ]
      },
      {
        id: "math-s7",
        title: "7. Line Integrals, Conservative Fields, Green's Theorem & 3D Flux",
        keyPoints: [
          "Distinguish scalar line integrals ∫_C f ds (arc-length weighted; unchanged if C is reversed) from work integrals ∫_C F · dr (oriented displacement; negated if C is reversed).",
          "A field F = ∇Φ is conservative; work depends only on endpoints: ∫_C F · dr = Φ(B) − Φ(A), and circulation around any closed curve is 0.",
          "Necessary test on an open domain: P_y = Q_x (2D), plus P_z = R_x and Q_z = R_y (3D, i.e., ∇ × F = 0). Sufficient on an open simply connected domain (no holes). To recover Φ, integrate Φ_x = P to get ∫ P dx + h(y,z), then differentiate wrt y and z to determine h.",
          "Green's theorem converts positively oriented (region on your left: outer CCW, holes CW) planar circulation into a double integral of Q_x − P_y. Use it to simplify closed loops, compute areas via (1/2)∮(x dy − y dx), or evaluate open arcs by adding a convenient closing segment and subtracting its integral.",
          "Watch for singularities inside the loop: on an annulus D excluding a singularity, Green's theorem applies to BOTH boundary components together (outer CCW + inner CW).",
          "Lecture-end 3D overview: Divergence (Gauss') theorem equates outward flux across a closed surface ∂V to ∭_V (∇ · F) dV; Stokes' theorem equates circulation around ∂S (right-hand rule with n) to ∬_S (∇ × F) · n dS."
        ],
        formulas: [
          "Scalar line integral:  ∫_C f ds = ∫_a^b f(r(t)) ‖r'(t)‖ dt",
          "Work line integral:  ∫_C F · dr = ∫_a^b F(r(t)) · r'(t) dt = Φ(B) − Φ(A)  (if F = ∇Φ)",
          "Green's theorem:  ∮_{∂D} P dx + Q dy = ∬_D (∂Q/∂x − ∂P/∂y) dA",
          "Planar area by Green's theorem:  Area(D) = (1/2) ∮_{∂D} (x dy − y dx)",
          "3D Flux, Div & Curl:  ∇ · F = P_x + Q_y + R_z   |   ∇ × F = ⟨R_y − Q_z, P_z − R_x, Q_x − P_y⟩",
          "Divergence & Stokes:  ∬_{∂V} F · n dS = ∭_V (∇ · F) dV   |   ∮_{∂S} F · dr = ∬_S (∇ × F) · n dS"
        ]
      }
    ]
  },
  exercises: [
    {
      id: "math-q1",
      type: "mcq",
      topic: "Planes & Distance",
      question: "For the plane Π₁: x + y + z = 3, what is the point on Π₁ closest to the origin (0, 0, 0) and its distance from the origin?",
      options: [
        "Closest point (1, 1, 1), distance √3",
        "Closest point (1, 1, 1), distance 3",
        "Closest point (3, 0, 0), distance 3",
        "Closest point (1/3, 1/3, 1/3), distance 1/√3"
      ],
      answerIndex: 0,
      explanation:
        "The normal vector is n = ⟨1, 1, 1⟩ with ‖n‖ = √3 and ‖n‖² = 3. The distance from Q(0,0,0) to x + y + z = 3 is |0 + 0 + 0 − 3| / √3 = 3/√3 = √3. The closest point is q − [(0 − 3)/3]⟨1, 1, 1⟩ = (1, 1, 1)."
    },
    {
      id: "math-q2",
      type: "mcq",
      topic: "Polar Geometry",
      question: "Consider the polar curve r = 2 sin θ for 0 ≤ θ ≤ π/2. What are the area swept out by rays from the origin and the arc length over this interval?",
      options: [
        "Area = π, arc length = 2π",
        "Area = π/2, arc length = π",
        "Area = π/2, arc length = 2",
        "Area = 1, arc length = π"
      ],
      answerIndex: 1,
      explanation:
        "Area A = (1/2) ∫_0^{π/2} (2 sin θ)² dθ = 2 ∫_0^{π/2} sin² θ dθ = 2(π/4) = π/2. Arc length L = ∫_0^{π/2} √(r² + (r')²) dθ = ∫_0^{π/2} √(4 sin² θ + 4 cos² θ) dθ = ∫_0^{π/2} 2 dθ = π. Geometrically, this is half of a circle of radius 1 centered at (0, 1)."
    },
    {
      id: "math-q3",
      type: "mcq",
      topic: "Limits & Differentiability",
      question: "Let f(x, y) = x²y / (x² + y²) for (x, y) ≠ (0, 0), and f(0, 0) = 0. Which statement about f at the origin (0, 0) is correct?",
      options: [
        "f is discontinuous at (0, 0) because the limit depends on the path.",
        "f is continuous at (0, 0), but f_x(0, 0) does not exist.",
        "f is continuous and f_x(0, 0) = f_y(0, 0) = 0, but f is not differentiable at (0, 0).",
        "f is differentiable at (0, 0) because both first partial derivatives exist and equal 0."
      ],
      answerIndex: 2,
      explanation:
        "Since |x²y / (x² + y²)| ≤ |y| → 0 as (x,y) → (0,0), f is continuous at (0,0). By definition, f_x(0,0) = lim (0/h) = 0 and f_y(0,0) = lim (0/k) = 0. However, the differentiability quotient [f(x,y) − 0] / √(x² + y²) = x²y / (x² + y²)^(3/2) equals 1/(2√2) ≠ 0 along y = x (x > 0), so f is NOT differentiable at (0, 0)."
    },
    {
      id: "math-q4",
      type: "mcq",
      topic: "Gradients & Directional Derivatives",
      question: "Let f(x, y) = x² + xy + y². What is the directional derivative of f at (1, 1) in the direction of v = ⟨3, −4⟩?",
      options: [
        "−3",
        "−3/5",
        "3/5",
        "3√2"
      ],
      answerIndex: 1,
      explanation:
        "Compute ∇f(x, y) = ⟨2x + y, x + 2y⟩, so ∇f(1, 1) = ⟨3, 3⟩. First normalize v: ‖v‖ = √(3² + (−4)²) = 5, so u = ⟨3/5, −4/5⟩. Then D_u f(1, 1) = ⟨3, 3⟩ · ⟨3/5, −4/5⟩ = (9 − 12)/5 = −3/5. (Note: 3√2 is the maximum directional derivative ‖∇f(1,1)‖.)"
    },
    {
      id: "math-q5",
      type: "mcq",
      topic: "Double Integrals — Order Reversal",
      question: "Evaluate the iterated integral ∫_0^1 ∫_y^1 e^(x²) dx dy by reversing the order of integration.",
      options: [
        "e − 1",
        "(e − 1) / 2",
        "(e + 1) / 2",
        "e / 2"
      ],
      answerIndex: 1,
      explanation:
        "The inequalities 0 ≤ y ≤ 1 and y ≤ x ≤ 1 describe the triangle 0 ≤ x ≤ 1, 0 ≤ y ≤ x. Reversing the order gives ∫_0^1 ∫_0^x e^(x²) dy dx = ∫_0^1 x e^(x²) dx = [(1/2) e^(x²)]_0^1 = (e − 1) / 2."
    },
    {
      id: "math-q6",
      type: "mcq",
      topic: "Change of Variables & Jacobian",
      question: "Let R be the parallelogram defined by 0 ≤ x + y ≤ 2 and 0 ≤ x − y ≤ 1. What is the value of ∬_R (x + y) dA?",
      options: [
        "1/2",
        "1",
        "2",
        "4"
      ],
      answerIndex: 1,
      explanation:
        "Set u = x + y (0 ≤ u ≤ 2) and v = x − y (0 ≤ v ≤ 1). Inverting gives x = (u + v)/2 and y = (u − v)/2. The Jacobian is ∂(x,y)/∂(u,v) = (1/2)(−1/2) − (1/2)(1/2) = −1/2, so |J| = 1/2. Thus ∬_R (x + y) dA = ∫_0^1 ∫_0^2 u · (1/2) du dv = (1/2)[u²/2]_0^2 · 1 = 1."
    },
    {
      id: "math-q7",
      type: "mcq",
      topic: "Triple Integrals — Cylindrical",
      question: "What is the volume of the solid Ω lying between the paraboloid z = x² + y² and the cone z = 2√(x² + y²), with the cone above the paraboloid?",
      options: [
        "4π / 3",
        "8π / 3",
        "16π / 3",
        "4π"
      ],
      answerIndex: 1,
      explanation:
        "In cylindrical coordinates, the surfaces are z = r² and z = 2r, which intersect at r² = 2r ⇒ r = 2 (and r = 0). Thus V = ∫_0^{2π} ∫_0^2 ∫_{r²}^{2r} r dz dr dθ = 2π ∫_0^2 (2r² − r³) dr = 2π [(2/3)r³ − (1/4)r⁴]_0^2 = 2π (16/3 − 4) = 8π / 3."
    },
    {
      id: "math-q8",
      type: "mcq",
      topic: "Line Integrals & Conservative Fields",
      question: "Let F(x, y, z) = ⟨2xy, x² + z, y + 2z⟩ and let C be parametrized by r(t) = ⟨t, t², t⟩ for 0 ≤ t ≤ 1. What is the work ∫_C F · dr?",
      options: [
        "1",
        "2",
        "3",
        "4"
      ],
      answerIndex: 2,
      explanation:
        "Check curl F: P_y = 2x = Q_x, P_z = 0 = R_x, Q_z = 1 = R_y on all of ℝ³, so F is conservative. Integrating gives potential Φ(x, y, z) = x²y + yz + z² (verify ∇Φ = F). Since r(0) = (0,0,0) and r(1) = (1,1,1), ∫_C F · dr = Φ(1,1,1) − Φ(0,0,0) = 3 − 0 = 3."
    },
    {
      id: "math-q9",
      type: "flashcard",
      topic: "Absolute Extrema",
      question: "Find the absolute maximum and minimum values of f(x, y) = x² + y² − 2x − 2y on the closed triangle D = {(x, y) : x ≥ 0, y ≥ 0, x + y ≤ 3}, and list all points where they are attained.",
      answer:
        "1. Interior: f_x = 2x − 2 = 0 and f_y = 2y − 2 = 0 ⇒ (1, 1), which lies inside D (1 + 1 < 3), giving f(1, 1) = −2.\n2. Boundary y = 0 (0 ≤ x ≤ 3): g₁(x) = x² − 2x has stationary point at (1, 0) with f(1, 0) = −1, and endpoints f(0, 0) = 0, f(3, 0) = 3.\n3. Boundary x = 0 (0 ≤ y ≤ 3): by symmetry, stationary point (0, 1) gives f(0, 1) = −1, and endpoint f(0, 3) = 3.\n4. Boundary x + y = 3 (0 ≤ x ≤ 3): g₃(x) = x² + (3 − x)² − 6 = 2x² − 6x + 3 has g₃'(x) = 4x − 6 = 0 ⇒ (3/2, 3/2) with f(3/2, 3/2) = −3/2.\n5. Conclusion: Absolute minimum is −2 at (1, 1); absolute maximum is 3 at both (3, 0) and (0, 3)."
    },
    {
      id: "math-q10",
      type: "flashcard",
      topic: "Triple Integrals — Spherical Cap",
      question: "Let E be the solid region x² + y² + z² ≤ 4 with z ≥ 1. Express ∭_E z dV as an iterated integral in spherical coordinates, then evaluate it.",
      answer:
        "1. Spherical bounds: sphere ρ ≤ 2; plane z ≥ 1 ⇒ ρ cos φ ≥ 1 ⇒ ρ ≥ sec φ. They intersect when 2 cos φ = 1 ⇒ φ = π/3. Thus 0 ≤ θ ≤ 2π, 0 ≤ φ ≤ π/3, sec φ ≤ ρ ≤ 2.\n2. Spherical setup: ∭_E z dV = ∫_0^{2π} ∫_0^{π/3} ∫_{sec φ}^2 (ρ cos φ)(ρ² sin φ) dρ dφ dθ = ∫_0^{2π} ∫_0^{π/3} ∫_{sec φ}^2 ρ³ sin φ cos φ dρ dφ dθ.\n3. Fast evaluation (cylindrical): 1 ≤ z ≤ 2, 0 ≤ r ≤ √(4 − z²), so 2π ∫_1^2 ∫_0^{√(4−z²)} z r dr dz = π ∫_1^2 (4z − z³) dz = π [2z² − z⁴/4]_1^2 = π (4 − 7/4) = 9π / 4."
    },
    {
      id: "math-q11",
      type: "flashcard",
      topic: "Green's Theorem — Open Arc",
      question: "Let C run along y = x² from (0, 0) to (1, 1). Evaluate ∫_C (−y² dx + x dy) by closing C with a line segment and applying Green's theorem.",
      answer:
        "1. Close C with the segment L from (1, 1) back to (0, 0) along y = x. Then C + L is the positively oriented (CCW) boundary of D = {(x, y) : 0 ≤ x ≤ 1, x² ≤ y ≤ x}.\n2. Here P = −y², Q = x ⇒ Q_x − P_y = 1 + 2y.\n3. By Green's theorem: ∮_{C+L} (−y² dx + x dy) = ∫_0^1 ∫_{x²}^x (1 + 2y) dy dx = ∫_0^1 [y + y²]_{x²}^x dx = ∫_0^1 (x − x⁴) dx = 1/2 − 1/5 = 3/10.\n4. Along L (y = x from x = 1 to x = 0): ∫_L (−y² dx + x dy) = ∫_1^0 (−x² + x) dx = ∫_0^1 (x² − x) dx = 1/3 − 1/2 = −1/6.\n5. Subtract: ∫_C = ∮_{C+L} − ∫_L = 3/10 − (−1/6) = 7/15."
    },
    {
      id: "math-q12",
      type: "flashcard",
      topic: "Green's Theorem — Annulus & Singularity",
      question: "Let D = {(x, y) : 1 ≤ x² + y² ≤ 4} with positively oriented boundary ∂D. Evaluate ∮_{∂D} (−y dx + x dy)/(x² + y²) and the integral along the outer circle alone (CCW). Why doesn't Q_x − P_y = 0 make the outer integral zero?",
      answer:
        "1. On D (which avoids the origin), P = −y/(x² + y²) and Q = x/(x² + y²) are C¹ with Q_x = (y² − x²)/(x² + y²)² = P_y, so Q_x − P_y = 0 throughout D.\n2. By Green's theorem on the annulus D (outer circle C₂ CCW + inner circle C₁ CW): ∮_{∂D} P dx + Q dy = ∬_D 0 dA = 0.\n3. Along C₂ alone (x = 2 cos t, y = 2 sin t, 0 ≤ t ≤ 2π): ∫_{C₂} = ∫_0^{2π} [(4 sin² t + 4 cos² t)/4] dt = ∫_0^{2π} 1 dt = 2π.\n4. Why nonzero: F has a singularity at (0, 0) inside C₂, so Green's theorem cannot be applied to the full disk x² + y² ≤ 4 (and ℝ² \\ {(0,0)} is not simply connected). The annulus integral vanishes only because ∮_{C₂ (CCW)} + ∮_{C₁ (CW)} = 2π + (−2π) = 0."
    }
  ]
};
