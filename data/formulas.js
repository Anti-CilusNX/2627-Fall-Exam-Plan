// ============================================================================
// COMPREHENSIVE LaTeX FORMULA SHEETS (All 5 Courses)
// Rendered via KaTeX in the "Formula Sheet" tab of each subject page.
// Includes Physical Meaning, Primary SI Unit, and Variable Breakdown.
// ============================================================================

window.SUBJECT_FORMULAS = {
  // --------------------------------------------------------------------------
  // 1. MECH 2020 — Statics and Dynamics
  // --------------------------------------------------------------------------
  "mech-2020": [
    {
      name: "Moment of a Force about a Point",
      topic: "Statics: Moments",
      latex: "\\vec{M}_O = \\vec{r} \\times \\vec{F}, \\qquad M_O = F d_{\\perp}",
      units: "N·m",
      meaning: "Measures the rotational tendency (torque) of a force about point O. Direction follows the right-hand rule.",
      variables: [
        { sym: "\\vec{M}_O", desc: "Moment vector about point O", unit: "N·m" },
        { sym: "\\vec{r}", desc: "Position vector from O to any point on the line of action of F", unit: "m" },
        { sym: "\\vec{F}", desc: "Applied force vector", unit: "N" },
        { sym: "d_{\\perp}", desc: "Perpendicular moment arm distance", unit: "m" }
      ]
    },
    {
      name: "Rigid-Body Static Equilibrium",
      topic: "Statics: Equilibrium",
      latex: "\\sum \\vec{F} = \\vec{0}, \\qquad \\sum \\vec{M}_O = \\vec{0}",
      units: "N ; N·m",
      meaning: "Necessary and sufficient conditions for a rigid body to remain at rest (zero net translational force and zero net rotational moment about any point O).",
      variables: [
        { sym: "\\sum \\vec{F}", desc: "Vector sum of all external forces on the FBD", unit: "N" },
        { sym: "\\sum \\vec{M}_O", desc: "Vector sum of all external moments & couples about O", unit: "N·m" }
      ]
    },
    {
      name: "Beam Shear & Bending Moment Relations",
      topic: "Statics: Internal Forces",
      latex: "\\frac{dV}{dx} = -w(x), \\qquad \\frac{dM}{dx} = V(x)",
      units: "N/m ; N",
      meaning: "Relates downward distributed load intensity w(x) to the slope of the shear force diagram V(x), and V(x) to the slope of the bending moment diagram M(x).",
      variables: [
        { sym: "w(x)", desc: "Downward distributed load intensity", unit: "N/m" },
        { sym: "V(x)", desc: "Internal shear force at section x", unit: "N" },
        { sym: "M(x)", desc: "Internal bending moment at section x", unit: "N·m" },
        { sym: "x", desc: "Position along the beam axis", unit: "m" }
      ]
    },
    {
      name: "Coulomb Dry Friction",
      topic: "Statics: Friction",
      latex: "f_s \\le \\mu_s N \\;\\text{(static)}, \\qquad f_k = \\mu_k N \\;\\text{(sliding)}",
      units: "N",
      meaning: "Static friction opposes impending motion up to a maximum limit μ_s N; once sliding begins, kinetic friction acts opposite to relative motion with magnitude μ_k N.",
      variables: [
        { sym: "f_s, f_k", desc: "Static / kinetic friction force", unit: "N" },
        { sym: "\\mu_s, \\mu_k", desc: "Coefficients of static / kinetic friction", unit: "dimensionless" },
        { sym: "N", desc: "Normal contact force perpendicular to surface", unit: "N" }
      ]
    },
    {
      name: "Parallel-Axis Theorem (Mass & Area)",
      topic: "Statics: Inertia",
      latex: "I_O = I_G + m d^2, \\qquad I_x = \\bar{I}_x + A d_y^2",
      units: "kg·m² ; m⁴",
      meaning: "Transfers mass moment of inertia (rotational inertia) or area moment of inertia from the centroidal axis G to any parallel axis at perpendicular distance d.",
      variables: [
        { sym: "I_O, I_G", desc: "Mass moment of inertia about axis O / centroid G", unit: "kg·m²" },
        { sym: "m", desc: "Mass of the rigid body", unit: "kg" },
        { sym: "d", desc: "Perpendicular distance between parallel axes", unit: "m" },
        { sym: "A", desc: "Cross-sectional area", unit: "m²" }
      ]
    },
    {
      name: "Curvilinear Acceleration (n–t Coordinates)",
      topic: "Dynamics: Kinematics",
      latex: "\\vec{a} = \\dot{v}\\,\\hat{u}_t + \\frac{v^2}{\\rho}\\,\\hat{u}_n",
      units: "m/s²",
      meaning: "Decomposes particle acceleration along a curved path into tangential acceleration (change in speed) and normal/centripetal acceleration (change in direction toward center of curvature).",
      variables: [
        { sym: "\\dot{v}", desc: "Tangential acceleration (dv/dt)", unit: "m/s²" },
        { sym: "v", desc: "Instantaneous speed along the path", unit: "m/s" },
        { sym: "\\rho", desc: "Radius of curvature of the path", unit: "m" }
      ]
    },
    {
      name: "Polar Coordinates Velocity & Acceleration",
      topic: "Dynamics: Kinematics",
      latex: "\\vec{v} = \\dot{r}\\,\\hat{u}_r + r\\dot{\\theta}\\,\\hat{u}_\\theta, \\qquad \\vec{a} = (\\ddot{r} - r\\dot{\\theta}^2)\\,\\hat{u}_r + (r\\ddot{\\theta} + 2\\dot{r}\\dot{\\theta})\\,\\hat{u}_\\theta",
      units: "m/s ; m/s²",
      meaning: "Describes planar motion using radial distance r and angle θ; includes centripetal (-rθ̇²) and Coriolis (2ṙθ̇) acceleration terms.",
      variables: [
        { sym: "r, \\dot{r}, \\ddot{r}", desc: "Radial position, velocity, and acceleration", unit: "m ; m/s ; m/s²" },
        { sym: "\\theta, \\dot{\\theta}, \\ddot{\\theta}", desc: "Angular position, velocity, and acceleration", unit: "rad ; rad/s ; rad/s²" }
      ]
    },
    {
      name: "Principle of Work & Energy (Particle)",
      topic: "Dynamics: Work-Energy",
      latex: "T_1 + \\sum U_{1\\to 2} = T_2, \\qquad T = \\tfrac{1}{2} m v^2, \\quad V_e = \\tfrac{1}{2} k s^2",
      units: "J (N·m)",
      meaning: "Relates a particle's change in kinetic energy directly to the net work done by forces (gravity, springs, friction) over a displacement, without needing time or acceleration.",
      variables: [
        { sym: "T_1, T_2", desc: "Initial and final kinetic energy", unit: "J" },
        { sym: "U_{1\\to 2}", desc: "Work done by forces from state 1 to state 2", unit: "J" },
        { sym: "k", desc: "Linear spring stiffness constant", unit: "N/m" },
        { sym: "s", desc: "Spring deformation from unstretched length", unit: "m" }
      ]
    },
    {
      name: "Linear Impulse-Momentum & Restitution",
      topic: "Dynamics: Momentum",
      latex: "m\\vec{v}_1 + \\int_{t_1}^{t_2} \\vec{F}\\,dt = m\\vec{v}_2, \\qquad e = \\frac{v_B' - v_A'}{v_A - v_B}",
      units: "N·s (kg·m/s) ; dimensionless",
      meaning: "Relates force integrated over time (impulse) to change in momentum; e quantifies elasticity of central impacts (e = 1 elastic, e = 0 perfectly plastic).",
      variables: [
        { sym: "m\\vec{v}", desc: "Linear momentum vector", unit: "kg·m/s (N·s)" },
        { sym: "\\int \\vec{F}\\,dt", desc: "Linear impulse over time interval", unit: "N·s" },
        { sym: "e", desc: "Coefficient of restitution", unit: "dimensionless" }
      ]
    },
    {
      name: "Rigid-Body Planar Relative Kinematics",
      topic: "Dynamics: Rigid Bodies",
      latex: "\\vec{v}_B = \\vec{v}_A + \\vec{\\omega} \\times \\vec{r}_{B/A}, \\qquad \\vec{a}_B = \\vec{a}_A + \\vec{\\alpha} \\times \\vec{r}_{B/A} - \\omega^2 \\vec{r}_{B/A}",
      units: "m/s ; m/s²",
      meaning: "Links velocity and acceleration of any two points A and B on the same rigid body undergoing general plane motion (translation + rotation).",
      variables: [
        { sym: "\\vec{\\omega}", desc: "Angular velocity vector of the rigid body", unit: "rad/s" },
        { sym: "\\vec{\\alpha}", desc: "Angular acceleration vector of the rigid body", unit: "rad/s²" },
        { sym: "\\vec{r}_{B/A}", desc: "Position vector from point A to point B", unit: "m" }
      ]
    },
    {
      name: "Rigid-Body Planar Equations of Motion",
      topic: "Dynamics: Rigid Bodies",
      latex: "\\sum \\vec{F} = m\\vec{a}_G, \\qquad \\sum M_G = I_G \\alpha, \\qquad \\sum M_O = I_O \\alpha \\;\\text{(fixed pin)}",
      units: "N ; N·m",
      meaning: "Newton-Euler laws for planar rigid bodies: net force accelerates mass center G, while net moment about G (or a fixed pivot O) produces angular acceleration α.",
      variables: [
        { sym: "\\vec{a}_G", desc: "Acceleration of the mass center G", unit: "m/s²" },
        { sym: "I_G, I_O", desc: "Mass moment of inertia about G / fixed pin O", unit: "kg·m²" },
        { sym: "\\alpha", desc: "Angular acceleration", unit: "rad/s²" }
      ]
    },
    {
      name: "Rigid-Body Kinetic Energy (General Plane Motion)",
      topic: "Dynamics: Rigid Bodies",
      latex: "T = \\tfrac{1}{2} m v_G^2 + \\tfrac{1}{2} I_G \\omega^2 = \\tfrac{1}{2} I_{\\text{IC}} \\omega^2",
      units: "J",
      meaning: "Total kinetic energy of a planar rigid body equals translational kinetic energy of mass center G plus rotational kinetic energy about G.",
      variables: [
        { sym: "v_G", desc: "Speed of mass center G", unit: "m/s" },
        { sym: "\\omega", desc: "Angular speed of the rigid body", unit: "rad/s" },
        { sym: "I_{\\text{IC}}", desc: "Mass moment of inertia about instantaneous center of zero velocity", unit: "kg·m²" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 2. MATH 2011 — Intro to Multivariable Calculus
  // --------------------------------------------------------------------------
  "math-2011": [
    {
      name: "Dot Product & Cross Product",
      topic: "Vectors & Geometry",
      latex: "\\vec{u}\\cdot\\vec{v} = |\\vec{u}||\\vec{v}|\\cos\\theta, \\qquad |\\vec{u}\\times\\vec{v}| = |\\vec{u}||\\vec{v}|\\sin\\theta",
      units: "Geometric (units of |u||v|)",
      meaning: "Dot product measures projection/orthogonality (0 iff perpendicular); cross product gives a normal vector whose magnitude equals the parallelogram area.",
      variables: [
        { sym: "\\vec{u}, \\vec{v}", desc: "3D vectors in ℝ³", unit: "m (or dimensionless)" },
        { sym: "\\theta", desc: "Angle between vectors u and v (0 ≤ θ ≤ π)", unit: "rad" }
      ]
    },
    {
      name: "Distance from a Point to a Plane",
      topic: "Vectors & Geometry",
      latex: "D = \\frac{|ax_0 + by_0 + cz_0 - d|}{\\sqrt{a^2 + b^2 + c^2}}",
      units: "Length (m)",
      meaning: "Shortest perpendicular distance from point (x₀, y₀, z₀) to the plane ax + by + cz = d with normal vector n = ⟨a, b, c⟩.",
      variables: [
        { sym: "(x_0, y_0, z_0)", desc: "Coordinates of external point", unit: "m" },
        { sym: "\\langle a, b, c \\rangle", desc: "Normal vector to the plane", unit: "dimensionless" }
      ]
    },
    {
      name: "Arc Length & Curvature of a Space Curve",
      topic: "Curves & Motion",
      latex: "L = \\int_a^b |\\vec{r}'(t)|\\,dt, \\qquad \\kappa(t) = \\frac{|\\vec{r}'(t) \\times \\vec{r}''(t)|}{|\\vec{r}'(t)|^3}",
      units: "m ; m⁻¹",
      meaning: "L integrates speed |r'(t)| to find curve length; curvature κ measures how sharply a curve bends per unit arc length (radius of curvature ρ = 1/κ).",
      variables: [
        { sym: "\\vec{r}(t)", desc: "Parametric position vector", unit: "m" },
        { sym: "\\kappa", desc: "Curvature (1/ρ)", unit: "m⁻¹" }
      ]
    },
    {
      name: "Gradient & Directional Derivative",
      topic: "Partial Derivatives",
      latex: "\\nabla f = \\left\\langle \\frac{\\partial f}{\\partial x}, \\frac{\\partial f}{\\partial y}, \\frac{\\partial f}{\\partial z} \\right\\rangle, \\qquad D_{\\hat{u}} f = \\nabla f \\cdot \\hat{u}",
      units: "[f] / m",
      meaning: "The gradient ∇f points in the direction of steepest ascent and is orthogonal to level surfaces; D_u f gives the rate of change of f along unit vector û.",
      variables: [
        { sym: "\\nabla f", desc: "Gradient vector of scalar field f", unit: "[f] / m" },
        { sym: "\\hat{u}", desc: "Unit direction vector (|û| = 1)", unit: "dimensionless" }
      ]
    },
    {
      name: "Tangent Plane & Linear Approximation",
      topic: "Partial Derivatives",
      latex: "z \\approx f(x_0, y_0) + f_x(x_0, y_0)(x - x_0) + f_y(x_0, y_0)(y - y_0)",
      units: "[f]",
      meaning: "First-order linear approximation to surface z = f(x, y) near (x₀, y₀), valid when f is differentiable at (x₀, y₀).",
      variables: [
        { sym: "f_x, f_y", desc: "Partial derivatives evaluated at (x₀, y₀)", unit: "[f] / m" },
        { sym: "\\Delta x, \\Delta y", desc: "Small displacements (x - x₀), (y - y₀)", unit: "m" }
      ]
    },
    {
      name: "Second Derivative Test (2D Extrema)",
      topic: "Optimization",
      latex: "D(x_0, y_0) = f_{xx} f_{yy} - (f_{xy})^2",
      units: "([f] / m²)²",
      meaning: "Classifies a critical point (∇f = 0): D > 0 & f_xx > 0 → local min; D > 0 & f_xx < 0 → local max; D < 0 → saddle point; D = 0 → inconclusive.",
      variables: [
        { sym: "D", desc: "Hessian determinant (discriminant)", unit: "([f]/m²)²" },
        { sym: "f_{xx}, f_{yy}, f_{xy}", desc: "Second-order partial derivatives", unit: "[f]/m²" }
      ]
    },
    {
      name: "Lagrange Multipliers (Constrained Extrema)",
      topic: "Optimization",
      latex: "\\nabla f(x,y,z) = \\lambda \\nabla g(x,y,z), \\qquad g(x,y,z) = c",
      units: "[f] / [g]",
      meaning: "At a constrained extremum of f subject to g = c, the level surfaces of f and g are tangent, so their gradient vectors are parallel.",
      variables: [
        { sym: "\\lambda", desc: "Lagrange multiplier (sensitivity of max f to c)", unit: "[f] / [g]" },
        { sym: "g(x,y,z)=c", desc: "Constraint surface equation", unit: "[g]" }
      ]
    },
    {
      name: "Change of Variables & Jacobian (Double Integral)",
      topic: "Multiple Integrals",
      latex: "\\iint_R f(x,y)\\,dA = \\iint_S f(x(u,v), y(u,v)) \\left|\\frac{\\partial(x,y)}{\\partial(u,v)}\\right| du\\,dv",
      units: "[f] · m²",
      meaning: "Transforms an integral over region R to simpler coordinates (u, v); the Jacobian |∂(x,y)/∂(u,v)| measures the local area scaling factor (e.g., r for polar).",
      variables: [
        { sym: "\\frac{\\partial(x,y)}{\\partial(u,v)}", desc: "Jacobian determinant (x_u y_v - x_v y_u)", unit: "m² / ([u][v])" },
        { sym: "dA", desc: "Infinitesimal area element (dx dy = r dr dθ)", unit: "m²" }
      ]
    },
    {
      name: "Cylindrical & Spherical Volume Elements",
      topic: "Multiple Integrals",
      latex: "dV_{\\text{cyl}} = r\\,dz\\,dr\\,d\\theta, \\qquad dV_{\\text{sph}} = \\rho^2 \\sin\\phi\\,d\\rho\\,d\\phi\\,d\\theta",
      units: "m³",
      meaning: "Infinitesimal 3D volume elements for triple integrals in cylindrical (r, θ, z) and spherical (ρ, φ, θ) coordinates (φ = polar angle from +z axis).",
      variables: [
        { sym: "r, \\rho", desc: "Cylindrical / spherical radius", unit: "m" },
        { sym: "\\phi, \\theta", desc: "Colatitude (0 ≤ φ ≤ π) and azimuth (0 ≤ θ ≤ 2π)", unit: "rad" }
      ]
    },
    {
      name: "Fundamental Theorem of Line Integrals",
      topic: "Vector Calculus",
      latex: "\\int_C \\nabla f \\cdot d\\vec{r} = f(\\vec{r}(b)) - f(\\vec{r}(a))",
      units: "J (if F = ∇f is force)",
      meaning: "For a conservative vector field F = ∇f, the work/line integral depends ONLY on the endpoints and is independent of the path (0 around any closed loop).",
      variables: [
        { sym: "f", desc: "Scalar potential function (∇f = F)", unit: "J (or [F]·m)" },
        { sym: "d\\vec{r}", desc: "Differential displacement vector along curve C", unit: "m" }
      ]
    },
    {
      name: "Green's Theorem (2D)",
      topic: "Vector Calculus",
      latex: "\\oint_C (P\\,dx + Q\\,dy) = \\iint_D \\left(\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}\\right) dA",
      units: "[P]·m",
      meaning: "Relates counterclockwise circulation around a positively oriented simple closed curve C to the double integral of 2D curl (microscopic rotation) over the enclosed region D.",
      variables: [
        { sym: "P, Q", desc: "Components of 2D vector field F = ⟨P, Q⟩", unit: "N (or general)" },
        { sym: "D", desc: "2D region enclosed by boundary C", unit: "m²" }
      ]
    },
    {
      name: "Divergence Theorem (Gauss's Theorem, 3D)",
      topic: "Vector Calculus",
      latex: "\\iint_S \\vec{F} \\cdot d\\vec{S} = \\iiint_E (\\nabla \\cdot \\vec{F})\\,dV",
      units: "[F] · m²",
      meaning: "Total outward flux of a vector field F across a closed surface S equals the triple integral of its divergence (net source density) inside the enclosed volume E.",
      variables: [
        { sym: "\\nabla \\cdot \\vec{F}", desc: "Divergence (∂P/∂x + ∂Q/∂y + ∂R/∂z)", unit: "[F] / m" },
        { sym: "d\\vec{S}", desc: "Outward-pointing surface area vector (n̂ dS)", unit: "m²" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 3. MECH 2310 — Thermodynamics
  // --------------------------------------------------------------------------
  "mech-2310": [
    {
      name: "Hydrostatic & Absolute Pressure",
      topic: "Ch 1: Basic Concepts",
      latex: "P_{\\text{abs}} = P_{\\text{atm}} + P_{\\text{gage}}, \\qquad \\Delta P = \\rho g h",
      units: "Pa (N/m²) or kPa",
      meaning: "Thermodynamic equations always require absolute pressure; ΔP gives pressure variation with depth h in a static incompressible fluid.",
      variables: [
        { sym: "P_{\\text{abs}}", desc: "Absolute pressure", unit: "Pa (or kPa)" },
        { sym: "\\rho", desc: "Fluid density", unit: "kg/m³" },
        { sym: "g", desc: "Gravitational acceleration (9.81)", unit: "m/s²" },
        { sym: "h", desc: "Vertical fluid column height", unit: "m" }
      ]
    },
    {
      name: "Quality & Saturated Mixture Properties",
      topic: "Ch 3: Pure Substances",
      latex: "x = \\frac{m_g}{m_f + m_g}, \\qquad y = y_f + x\\,y_{fg} \\quad (y \\in \\{v, u, h, s\\})",
      units: "dimensionless (0 ≤ x ≤ 1)",
      meaning: "Quality x is the mass fraction of vapor in a saturated liquid-vapor mixture; linearly interpolates any intensive property between saturated liquid (f) and saturated vapor (g).",
      variables: [
        { sym: "x", desc: "Vapor quality (mass fraction)", unit: "dimensionless" },
        { sym: "y_f, y_g", desc: "Saturated liquid / vapor specific property", unit: "m³/kg ; kJ/kg ; kJ/(kg·K)" },
        { sym: "y_{fg}", desc: "Difference y_g - y_f", unit: "same as y" }
      ]
    },
    {
      name: "Ideal Gas Equation of State",
      topic: "Ch 3: Pure Substances",
      latex: "P V = m R T, \\qquad P v = R T, \\qquad R = \\frac{R_u}{M}",
      units: "Pa·m³ = J (or kPa·m³ = kJ)",
      meaning: "Relates pressure, specific volume, and absolute temperature for low-pressure, high-temperature gases where intermolecular forces are negligible (Z ≈ 1).",
      variables: [
        { sym: "P", desc: "Absolute pressure", unit: "kPa (or Pa)" },
        { sym: "v", desc: "Specific volume (V/m)", unit: "m³/kg" },
        { sym: "R", desc: "Specific gas constant (R_u = 8.314 kJ/(kmol·K))", unit: "kJ/(kg·K)" },
        { sym: "T", desc: "Absolute temperature (T[°C] + 273.15)", unit: "K" }
      ]
    },
    {
      name: "Moving Boundary Work (Closed System)",
      topic: "Ch 4: Closed Systems",
      latex: "W_b = \\int_{V_1}^{V_2} P\\,dV, \\qquad W_{b,\\text{poly}} = \\frac{P_2 V_2 - P_1 V_1}{1 - n} \\; (n \\neq 1)",
      units: "kJ (or J)",
      meaning: "Work done BY a gas expanding against a movable boundary (e.g., piston) during a quasi-equilibrium process; equals the area under the P-V curve.",
      variables: [
        { sym: "W_b", desc: "Boundary work (+ for expansion, - for compression)", unit: "kJ" },
        { sym: "V_1, V_2", desc: "Initial and final system volumes", unit: "m³" },
        { sym: "n", desc: "Polytropic exponent in P Vⁿ = const", unit: "dimensionless" }
      ]
    },
    {
      name: "First Law for a Closed System",
      topic: "Ch 4: Closed Systems",
      latex: "Q_{\\text{net,in}} - W_{\\text{net,out}} = \\Delta U + \\Delta \\text{KE} + \\Delta \\text{PE}",
      units: "kJ (or J)",
      meaning: "Conservation of energy for a fixed mass: net heat added minus net work done equals the change in total stored energy (for constant-P piston with no other work, Q = ΔH).",
      variables: [
        { sym: "Q_{\\text{net,in}}", desc: "Net heat transferred into the system", unit: "kJ" },
        { sym: "W_{\\text{net,out}}", desc: "Net work done by the system (W_b + W_other)", unit: "kJ" },
        { sym: "\\Delta U", desc: "Change in internal energy m(u₂ - u₁)", unit: "kJ" }
      ]
    },
    {
      name: "Ideal Gas Specific Heats & Enthalpy",
      topic: "Ch 4: Closed Systems",
      latex: "h = u + Pv, \\qquad \\Delta u = c_v \\Delta T, \\qquad \\Delta h = c_p \\Delta T, \\qquad c_p - c_v = R",
      units: "kJ/kg ; kJ/(kg·K)",
      meaning: "Enthalpy h combines internal energy and flow work. For ideal gases, u and h depend solely on T, and specific heat ratio k = c_p / c_v.",
      variables: [
        { sym: "h, u", desc: "Specific enthalpy / specific internal energy", unit: "kJ/kg" },
        { sym: "c_v, c_p", desc: "Specific heats at constant volume / pressure", unit: "kJ/(kg·K)" }
      ]
    },
    {
      name: "Conservation of Mass (Control Volume)",
      topic: "Ch 5: Control Volumes",
      latex: "\\dot{m} = \\rho A V = \\frac{A V}{v}, \\qquad \\sum \\dot{m}_{\\text{in}} = \\sum \\dot{m}_{\\text{out}} \\;\\text{(steady)}",
      units: "kg/s",
      meaning: "Mass flow rate across an inlet/outlet of cross-sectional area A; under steady flow, total mass entering equals total mass leaving per second.",
      variables: [
        { sym: "\\dot{m}", desc: "Mass flow rate", unit: "kg/s" },
        { sym: "A", desc: "Cross-sectional flow area", unit: "m²" },
        { sym: "V", desc: "Average fluid velocity normal to A", unit: "m/s" }
      ]
    },
    {
      name: "Steady-Flow Energy Equation (SFEE)",
      topic: "Ch 5: Control Volumes",
      latex: "\\dot{Q}_{\\text{in}} + \\sum \\dot{m}_{\\text{in}}\\!\\left(h + \\frac{V^2}{2} + gz\\right)_{\\text{in}} = \\dot{W}_{\\text{out}} + \\sum \\dot{m}_{\\text{out}}\\!\\left(h + \\frac{V^2}{2} + gz\\right)_{\\text{out}}",
      units: "kW (kJ/s)",
      meaning: "First Law for steady-flow open devices (turbines, compressors, nozzles, throttling valves, heat exchangers). Remember to divide V²/2 and gz by 1000 to match kJ/kg!",
      variables: [
        { sym: "\\dot{Q}_{\\text{in}}, \\dot{W}_{\\text{out}}", desc: "Rate of heat input / shaft power output", unit: "kW (kJ/s)" },
        { sym: "h", desc: "Specific enthalpy of stream", unit: "kJ/kg" },
        { sym: "z", desc: "Elevation relative to datum", unit: "m" }
      ]
    },
    {
      name: "Heat Engine Thermal Efficiency & Carnot Limit",
      topic: "Ch 6: Second Law",
      latex: "\\eta_{\\text{th}} = \\frac{W_{\\text{net,out}}}{Q_H} = 1 - \\frac{Q_L}{Q_H} \\;\\le\\; \\eta_{\\text{rev}} = 1 - \\frac{T_L}{T_H}",
      units: "dimensionless (%)",
      meaning: "Fraction of absorbed heat converted to net work; bounded above by the reversible Carnot efficiency determined solely by reservoir Kelvin temperatures T_H and T_L.",
      variables: [
        { sym: "Q_H, Q_L", desc: "Heat absorbed from hot / rejected to cold reservoir", unit: "kJ" },
        { sym: "T_H, T_L", desc: "Absolute temperatures of hot / cold reservoirs", unit: "K" }
      ]
    },
    {
      name: "Refrigerator & Heat Pump COP",
      topic: "Ch 6: Second Law",
      latex: "\\text{COP}_R = \\frac{Q_L}{W_{\\text{in}}} \\le \\frac{T_L}{T_H - T_L}, \\qquad \\text{COP}_{\\text{HP}} = \\frac{Q_H}{W_{\\text{in}}} = \\text{COP}_R + 1",
      units: "dimensionless",
      meaning: "Coefficient of Performance measures desired thermal transfer per unit work input; cooling focuses on Q_L, heating focuses on Q_H.",
      variables: [
        { sym: "\\text{COP}_R, \\text{COP}_{\\text{HP}}", desc: "COP of refrigerator / heat pump", unit: "dimensionless" },
        { sym: "W_{\\text{in}}", desc: "Net work input (Q_H - Q_L)", unit: "kJ" }
      ]
    },
    {
      name: "Entropy Balance & Increase of Entropy",
      topic: "Ch 7: Entropy",
      latex: "\\Delta S_{\\text{sys}} = \\int_1^2 \\frac{\\delta Q}{T} + S_{\\text{gen}}, \\qquad S_{\\text{gen}} \\ge 0",
      units: "kJ/K",
      meaning: "Second Law in entropy form: entropy generation S_gen = 0 for reversible processes, > 0 for real irreversible processes, and < 0 is impossible.",
      variables: [
        { sym: "\\Delta S_{\\text{sys}}", desc: "Change in system entropy (m(s₂ - s₁))", unit: "kJ/K" },
        { sym: "S_{\\text{gen}}", desc: "Total entropy generated by irreversibilities", unit: "kJ/K" }
      ]
    },
    {
      name: "Ideal Gas Entropy Change & Isentropic Relations",
      topic: "Ch 7: Entropy",
      latex: "\\Delta s = c_p \\ln\\frac{T_2}{T_1} - R \\ln\\frac{P_2}{P_1}, \\qquad \\frac{T_2}{T_1} = \\left(\\frac{P_2}{P_1}\\right)^{\\frac{k-1}{k}} = \\left(\\frac{v_1}{v_2}\\right)^{k-1}",
      units: "kJ/(kg·K)",
      meaning: "Computes specific entropy change for an ideal gas with constant specific heats; setting Δs = 0 yields the isentropic (reversible adiabatic) process relations.",
      variables: [
        { sym: "\\Delta s", desc: "Specific entropy change", unit: "kJ/(kg·K)" },
        { sym: "k", desc: "Specific heat ratio (c_p / c_v, ~1.4 for air)", unit: "dimensionless" }
      ]
    },
    {
      name: "Isentropic Efficiencies (Turbine & Compressor)",
      topic: "Ch 7: Entropy",
      latex: "\\eta_T = \\frac{h_1 - h_{2a}}{h_1 - h_{2s}}, \\qquad \\eta_C = \\frac{h_{2s} - h_1}{h_{2a} - h_1}",
      units: "dimensionless (%)",
      meaning: "Compares actual adiabatic device performance (state 2a) against an ideal isentropic device (state 2s, s₂s = s₁) operating between the same inlet state and exit pressure.",
      variables: [
        { sym: "h_{2a}", desc: "Actual exit specific enthalpy", unit: "kJ/kg" },
        { sym: "h_{2s}", desc: "Ideal isentropic exit specific enthalpy", unit: "kJ/kg" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 4. PHYS 1003 — Energy & Environmental Issues
  // --------------------------------------------------------------------------
  "phys-1003": [
    {
      name: "Energy, Power & Unit Conversions",
      topic: "Energy & Units",
      latex: "P = \\frac{\\Delta E}{\\Delta t}, \\qquad 1\\,\\text{kWh} = 3.6 \\times 10^6\\,\\text{J}, \\qquad \\eta_{\\text{tot}} = \\eta_1 \\eta_2 \\cdots \\eta_n",
      units: "W (J/s) ; J",
      meaning: "Power is the rate of energy conversion; overall efficiency of a multi-stage energy chain is the product of each stage's efficiency.",
      variables: [
        { sym: "P", desc: "Power (rate of energy transfer)", unit: "W (J/s)" },
        { sym: "\\Delta E", desc: "Energy transferred or consumed", unit: "J (or kWh)" },
        { sym: "\\eta_i", desc: "Efficiency of stage i", unit: "dimensionless" }
      ]
    },
    {
      name: "Sensible & Latent Heat",
      topic: "Heat & Thermodynamics",
      latex: "Q = m c \\Delta T, \\qquad Q = m L",
      units: "J",
      meaning: "Sensible heat raises/lowers temperature without phase change; latent heat melts/boils a substance at constant temperature.",
      variables: [
        { sym: "m", desc: "Mass of substance", unit: "kg" },
        { sym: "c", desc: "Specific heat capacity (water ≈ 4186)", unit: "J/(kg·K)" },
        { sym: "L", desc: "Specific latent heat of fusion/vaporization", unit: "J/kg" }
      ]
    },
    {
      name: "Thermal Conduction & R-Value",
      topic: "Heat & Buildings",
      latex: "P_{\\text{cond}} = \\frac{k A \\Delta T}{d} = \\frac{A \\Delta T}{R_{\\text{th}}}, \\qquad R_{\\text{th}} = \\frac{d}{k}",
      units: "W",
      meaning: "Rate of conductive heat flow through a wall/window; higher thermal resistance R_th (or lower U = 1/R_th) means better building insulation.",
      variables: [
        { sym: "k", desc: "Thermal conductivity of material", unit: "W/(m·K)" },
        { sym: "A, d", desc: "Surface area and wall thickness", unit: "m² ; m" },
        { sym: "R_{\\text{th}}", desc: "Thermal resistance (R-value)", unit: "m²·K/W" }
      ]
    },
    {
      name: "Stefan-Boltzmann Radiation Law",
      topic: "Heat & Climate",
      latex: "P_{\\text{rad}} = \\varepsilon \\sigma A T^4, \\qquad \\sigma = 5.67 \\times 10^{-8}\\,\\text{W}\\cdot\\text{m}^{-2}\\cdot\\text{K}^{-4}",
      units: "W",
      meaning: "Total electromagnetic power radiated by a body at absolute temperature T; fundamental to solar radiation and Earth's infrared cooling.",
      variables: [
        { sym: "\\varepsilon", desc: "Emissivity (1 for an ideal blackbody)", unit: "dimensionless" },
        { sym: "\\sigma", desc: "Stefan-Boltzmann constant", unit: "W/(m²·K⁴)" },
        { sym: "T", desc: "Absolute surface temperature", unit: "K" }
      ]
    },
    {
      name: "Carnot Efficiency & Heat Pump COP",
      topic: "Engines & Heat Pumps",
      latex: "\\eta_{\\text{Carnot}} = 1 - \\frac{T_C}{T_H}, \\qquad \\text{COP}_{\\text{heat}} = \\frac{Q_H}{W} \\le \\frac{T_H}{T_H - T_C}",
      units: "dimensionless",
      meaning: "Sets the strict thermodynamic ceiling for heat engines (e.g., power plants, ICE cars) and heating heat pumps operating between T_H and T_C (in Kelvin).",
      variables: [
        { sym: "T_H, T_C", desc: "Hot and cold reservoir temperatures", unit: "K" },
        { sym: "Q_H, W", desc: "Heat delivered to warm space / electrical work input", unit: "J" }
      ]
    },
    {
      name: "Vehicle Cruising Power (Rolling + Drag)",
      topic: "Transportation",
      latex: "P_{\\text{cruise}} = C_r m g v + \\tfrac{1}{2} \\rho C_d A v^3",
      units: "W",
      meaning: "Power needed to cruise at speed v: rolling resistance power grows linearly with v, while aerodynamic drag power scales with v³ (dominates at highway speeds).",
      variables: [
        { sym: "C_r, C_d", desc: "Rolling resistance / aerodynamic drag coefficient", unit: "dimensionless" },
        { sym: "\\rho", desc: "Air density (~1.225)", unit: "kg/m³" },
        { sym: "A, v", desc: "Frontal cross-sectional area / vehicle speed", unit: "m² ; m/s" }
      ]
    },
    {
      name: "Electric Power & High-Voltage Line Loss",
      topic: "Electricity & Grid",
      latex: "P = I V, \\qquad P_{\\text{loss}} = I^2 R_{\\text{line}} = \\left(\\frac{P}{V}\\right)^2 R_{\\text{line}}, \\qquad \\frac{V_s}{V_p} = \\frac{N_s}{N_p}",
      units: "W",
      meaning: "Stepping up AC voltage V via transformers reduces current I = P/V and cuts transmission cable resistive losses by V².",
      variables: [
        { sym: "V, I", desc: "Voltage and electric current", unit: "V ; A" },
        { sym: "R_{\\text{line}}", desc: "Resistance of transmission line", unit: "Ω" },
        { sym: "N_s, N_p", desc: "Secondary and primary transformer coil turns", unit: "dimensionless" }
      ]
    },
    {
      name: "Hydroelectric Power Output",
      topic: "Renewables",
      latex: "P_{\\text{hydro}} = \\eta \\rho g Q h",
      units: "W",
      meaning: "Electrical power generated from falling water of volumetric flow rate Q dropping through vertical hydraulic head h.",
      variables: [
        { sym: "\\eta", desc: "Turbine-generator efficiency (~0.85–0.90)", unit: "dimensionless" },
        { sym: "\\rho", desc: "Water density (1000)", unit: "kg/m³" },
        { sym: "Q", desc: "Volumetric water flow rate", unit: "m³/s" },
        { sym: "h", desc: "Effective vertical drop (head)", unit: "m" }
      ]
    },
    {
      name: "Wind Power & Betz Limit",
      topic: "Renewables",
      latex: "P_{\\text{wind}} = \\tfrac{1}{2} \\rho A v^3, \\qquad P_{\\max} = \\frac{16}{27} P_{\\text{wind}} \\approx 0.593\\, P_{\\text{wind}}",
      units: "W",
      meaning: "Available wind power scales with rotor swept area A = πr² and wind speed cubed; no turbine can extract more than 59.3% (Betz limit).",
      variables: [
        { sym: "\\rho", desc: "Air density (~1.225)", unit: "kg/m³" },
        { sym: "A", desc: "Rotor swept area (πr²)", unit: "m²" },
        { sym: "v", desc: "Undisturbed wind speed", unit: "m/s" }
      ]
    },
    {
      name: "Solar Photovoltaic Power & Photon Energy",
      topic: "Renewables",
      latex: "P_{\\text{PV}} = \\eta I_{\\text{solar}} A, \\qquad E_{\\text{photon}} = h f = \\frac{h c}{\\lambda}",
      units: "W ; J (or eV)",
      meaning: "PV output depends on panel efficiency η, incident irradiance I_solar, and area A. Photons must have E ≥ E_gap to excite electrons in the solar cell.",
      variables: [
        { sym: "I_{\\text{solar}}", desc: "Incident solar irradiance (peak ~1000)", unit: "W/m²" },
        { sym: "h", desc: "Planck's constant (6.626 × 10⁻³⁴)", unit: "J·s" },
        { sym: "\\lambda", desc: "Light wavelength", unit: "m" }
      ]
    },
    {
      name: "Nuclear Mass-Energy Equivalence",
      topic: "Nuclear Energy",
      latex: "E = \\Delta m\\, c^2, \\qquad 1\\,\\text{u} \\approx 931.5\\,\\text{MeV}/c^2",
      units: "J (or MeV)",
      meaning: "Energy released in nuclear fission (e.g., U-235 ≈ 200 MeV) or D-T fusion (17.6 MeV) comes directly from the mass defect Δm between reactants and products.",
      variables: [
        { sym: "\\Delta m", desc: "Mass defect (m_reactants - m_products)", unit: "kg (or u)" },
        { sym: "c", desc: "Speed of light (3.00 × 10⁸)", unit: "m/s" }
      ]
    },
    {
      name: "Planetary Radiative Energy Balance",
      topic: "Climate Change",
      latex: "(1 - \\alpha)\\frac{S}{4} = \\sigma T_{\\text{eq}}^4",
      units: "W/m²",
      meaning: "Balances absorbed solar flux (albedo α ≈ 0.30, solar constant S ≈ 1361 W/m², factor 1/4 from πR²/4πR²) against outgoing blackbody radiation; yields T_eq ≈ 255 K without greenhouse gases.",
      variables: [
        { sym: "\\alpha", desc: "Planetary albedo (reflected fraction)", unit: "dimensionless" },
        { sym: "S", desc: "Solar constant (~1361)", unit: "W/m²" },
        { sym: "T_{\\text{eq}}", desc: "Effective radiative equilibrium temperature", unit: "K" }
      ]
    }
  ],

  // --------------------------------------------------------------------------
  // 5. ELEC 2420 — Basic Electronics
  // --------------------------------------------------------------------------
  "elec-2420": [
    {
      name: "Ohm's Law & Electrical Power",
      topic: "Ch 1: Fundamentals",
      latex: "V = I R, \\qquad P = V I = I^2 R = \\frac{V^2}{R}",
      units: "V ; W",
      meaning: "Relates voltage across a resistor to current through it; under Passive Sign Convention, P > 0 means power absorbed (dissipated), P < 0 means power supplied.",
      variables: [
        { sym: "V", desc: "Voltage (potential difference)", unit: "V (J/C)" },
        { sym: "I", desc: "Electric current", unit: "A (C/s)" },
        { sym: "R", desc: "Electrical resistance", unit: "Ω (V/A)" },
        { sym: "P", desc: "Electrical power", unit: "W (J/s)" }
      ]
    },
    {
      name: "Kirchhoff's Current & Voltage Laws (KCL / KVL)",
      topic: "Ch 1: Fundamentals",
      latex: "\\sum_{\\text{node}} i_k = 0, \\qquad \\sum_{\\text{loop}} v_k = 0",
      units: "A ; V",
      meaning: "KCL expresses conservation of charge at any circuit node; KVL expresses conservation of energy around any closed loop.",
      variables: [
        { sym: "i_k", desc: "Branch current entering/leaving a node", unit: "A" },
        { sym: "v_k", desc: "Voltage drop/rise around a closed loop", unit: "V" }
      ]
    },
    {
      name: "Voltage Divider & Current Divider",
      topic: "Ch 1: Fundamentals",
      latex: "V_1 = V_s \\frac{R_1}{R_1 + R_2}, \\qquad I_1 = I_s \\frac{R_2}{R_1 + R_2}",
      units: "V ; A",
      meaning: "Quickly finds voltage across one of two series resistors (proportional to R₁) or current through one of two parallel resistors (proportional to the opposite resistor R₂).",
      variables: [
        { sym: "V_s, I_s", desc: "Total source voltage / source current", unit: "V ; A" },
        { sym: "R_1, R_2", desc: "Series or parallel resistances", unit: "Ω" }
      ]
    },
    {
      name: "Thévenin–Norton Equivalence & Max Power Transfer",
      topic: "Ch 2: DC Analysis",
      latex: "V_{\\text{th}} = I_N R_{\\text{th}}, \\qquad R_L = R_{\\text{th}} \\implies P_{\\max} = \\frac{V_{\\text{th}}^2}{4 R_{\\text{th}}}",
      units: "V ; Ω ; W",
      meaning: "Any linear two-terminal network reduces to V_th in series with R_th (or I_N in parallel with R_th); load R_L extracts maximum power when matched to R_th.",
      variables: [
        { sym: "V_{\\text{th}}", desc: "Open-circuit Thévenin voltage (V_oc)", unit: "V" },
        { sym: "I_N", desc: "Short-circuit Norton current (I_sc)", unit: "A" },
        { sym: "R_{\\text{th}}", desc: "Equivalent Thévenin resistance", unit: "Ω" }
      ]
    },
    {
      name: "AC Complex Impedances",
      topic: "Ch 3: AC Analysis",
      latex: "Z_R = R, \\qquad Z_L = j\\omega L, \\qquad Z_C = \\frac{1}{j\\omega C} = -\\frac{j}{\\omega C}",
      units: "Ω",
      meaning: "Frequency-domain opposition to sinusoidal AC current at angular frequency ω = 2πf; allows all DC circuit methods to work directly with phasors.",
      variables: [
        { sym: "\\omega", desc: "Angular frequency (2πf)", unit: "rad/s" },
        { sym: "L", desc: "Inductance", unit: "H (V·s/A)" },
        { sym: "C", desc: "Capacitance", unit: "F (C/V)" }
      ]
    },
    {
      name: "AC RMS Values & Average Power",
      topic: "Ch 3: AC Analysis",
      latex: "V_{\\text{rms}} = \\frac{V_m}{\\sqrt{2}}, \\qquad P_{\\text{avg}} = V_{\\text{rms}} I_{\\text{rms}} \\cos(\\theta_v - \\theta_i)",
      units: "V ; W",
      meaning: "RMS gives the DC-equivalent heating value of a sinusoid; cos(θ_v - θ_i) is the power factor (1 for pure resistor, 0 for pure inductor/capacitor).",
      variables: [
        { sym: "V_m", desc: "Peak sinusoidal voltage amplitude", unit: "V" },
        { sym: "\\theta_v - \\theta_i", desc: "Phase angle difference between voltage and current", unit: "rad (or °)" }
      ]
    },
    {
      name: "Ideal Op-Amp Golden Rules & Gains",
      topic: "Ch 4: Op-Amps",
      latex: "i_+ = i_- = 0,\\; v_+ = v_-, \\qquad A_{v,\\text{inv}} = -\\frac{R_f}{R_{\\text{in}}}, \\qquad A_{v,\\text{non-inv}} = 1 + \\frac{R_f}{R_1}",
      units: "V/V (dimensionless)",
      meaning: "With negative feedback (and unsaturated output), an ideal op-amp draws zero input current and forces both input terminals to the same voltage (virtual short).",
      variables: [
        { sym: "R_f", desc: "Feedback resistance from output to inverting input", unit: "Ω" },
        { sym: "R_{\\text{in}}, R_1", desc: "Input / ground-side resistance", unit: "Ω" }
      ]
    },
    {
      name: "Capacitor & Inductor i–v Laws",
      topic: "Ch 5: Transients",
      latex: "i_C(t) = C\\frac{dv_C}{dt}, \\qquad v_L(t) = L\\frac{di_L}{dt}, \\qquad E_C = \\tfrac{1}{2}Cv^2, \\quad E_L = \\tfrac{1}{2}Li^2",
      units: "A ; V ; J",
      meaning: "Capacitors store energy in electric fields (v_C cannot jump instantaneously); inductors store energy in magnetic fields (i_L cannot jump instantaneously).",
      variables: [
        { sym: "C, L", desc: "Capacitance / Inductance", unit: "F ; H" },
        { sym: "E_C, E_L", desc: "Stored electric / magnetic energy", unit: "J" }
      ]
    },
    {
      name: "First-Order RC / RL Transient Response",
      topic: "Ch 5: Transients",
      latex: "x(t) = x(\\infty) + \\big[x(0^+) - x(\\infty)\\big]e^{-t/\\tau}, \\qquad \\tau_{RC} = R_{\\text{th}}C, \\quad \\tau_{RL} = \\frac{L}{R_{\\text{th}}}",
      units: "V or A ; τ in s",
      meaning: "Universal solution for any voltage or current in a first-order RC or RL circuit after switching at t = 0; reaches >99.3% of steady state after 5τ.",
      variables: [
        { sym: "x(0^+), x(\\infty)", desc: "Initial value just after switching / final steady-state value", unit: "V or A" },
        { sym: "\\tau", desc: "Circuit time constant", unit: "s" }
      ]
    },
    {
      name: "n-Bit 2's Complement Range",
      topic: "Ch 6: Binary Arithmetic",
      latex: "-2^{n-1} \\le N \\le 2^{n-1} - 1, \\qquad -N = \\overline{N} + 1",
      units: "bits (dimensionless)",
      meaning: "Defines the signed integer range of n-bit 2's complement numbers; negation is performed by inverting all bits and adding 1.",
      variables: [
        { sym: "n", desc: "Word bit-width (e.g., 8-bit → -128 to +127)", unit: "bits" },
        { sym: "\\overline{N}", desc: "Bitwise 1's complement of N", unit: "binary" }
      ]
    },
    {
      name: "De Morgan's Laws & Boolean Simplification",
      topic: "Ch 7: Combinational Logic",
      latex: "\\overline{A \\cdot B} = \\overline{A} + \\overline{B}, \\qquad \\overline{A + B} = \\overline{A} \\cdot \\overline{B}, \\qquad A + \\overline{A}B = A + B",
      units: "Boolean (0 or 1)",
      meaning: "Converts between NAND/NOR and AND/OR gate structures ('break the bar, change the operator') and simplifies combinational logic circuits.",
      variables: [
        { sym: "A, B", desc: "Binary logic variables ∈ {0, 1}", unit: "bit" }
      ]
    },
    {
      name: "Flip-Flop Characteristic Equations",
      topic: "Ch 8: Sequential Logic",
      latex: "Q^+_D = D, \\qquad Q^+_T = T \\oplus Q, \\qquad Q^+_{JK} = J\\overline{Q} + \\overline{K}Q",
      units: "Boolean state (0 or 1)",
      meaning: "Predicts the next state Q⁺ after an active clock edge from the current state Q and synchronous flip-flop inputs (D, T, or J & K).",
      variables: [
        { sym: "Q, Q^+", desc: "Present state / next state after clock edge", unit: "bit" },
        { sym: "D, T, J, K", desc: "Synchronous flip-flop control inputs", unit: "bit" }
      ]
    }
  ]
};
