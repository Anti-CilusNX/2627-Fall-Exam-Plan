// ============================================================================
// MECH 2310 (L2) — Thermodynamics
// Exam: 2026-12-17 (Thu) 12:30 · LG1 Table Tennis Room
// ============================================================================

window.SUBJECT_MODULES = window.SUBJECT_MODULES || {};
window.SUBJECT_MODULES["mech-2310"] = {
  id: "mech-2310",
  code: "MECH 2310 (L2)",
  name: "Thermodynamics",
  accent: "#dc2626",
  examDate: "2026-12-17",
  examTime: "12:30",
  venue: "LG1 Table Tennis Room",
  overview: "Basic thermodynamic concepts, energy transfer, properties of pure substances, closed-system & control-volume First Law analysis, Second Law, and entropy.",
  slides: [
    // Lecture Chapters
    {
      id: "mech2310-ch1",
      title: "Chapter 1: Introduction and Basic Concepts",
      chapter: "Chapter 1",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 1.pdf",
      notes: "Closed vs open systems, intensive/extensive properties, state postulate, Zeroth Law, pressure & manometers."
    },
    {
      id: "mech2310-ch2",
      title: "Chapter 2: Energy, Energy Transfer & General Energy Analysis",
      chapter: "Chapter 2",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 2.pdf",
      notes: "Forms of energy, heat vs work (path functions), mechanical/electrical/shaft/spring work, First Law."
    },
    {
      id: "mech2310-ch3",
      title: "Chapter 3: Properties of Pure Substances",
      chapter: "Chapter 3",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 3.pdf",
      notes: "Phase-change processes, T-v & P-v diagrams, saturation quality x, steam tables, ideal gas & compressibility Z."
    },
    {
      id: "mech2310-ch4",
      title: "Chapter 4: Energy Analysis of Closed Systems",
      chapter: "Chapter 4",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 4.pdf",
      notes: "Moving boundary work (∫ P dV), polytropic processes, specific heats c_v & c_p, ideal gases & incompressible substances."
    },
    {
      id: "mech2310-ch5-pdf",
      title: "Chapter 5: Mass & Energy Analysis of Control Volumes (PDF)",
      chapter: "Chapter 5",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 5.pdf",
      notes: "Conservation of mass, flow work, enthalpy h = u + Pv, steady-flow devices (nozzles, turbines, compressors, heat exchangers)."
    },
    {
      id: "mech2310-ch5-ppt",
      title: "Chapter 5: Control Volumes (PowerPoint Slides)",
      chapter: "Chapter 5 (PPT)",
      category: "Lecture Chapters",
      type: "ppt",
      file: "materials/mech-2310/Chapter 5.ppt",
      notes: "Original PowerPoint deck for Chapter 5 (open/download in PowerPoint; use the PDF above for inline viewing)."
    },
    {
      id: "mech2310-ch6",
      title: "Chapter 6: The Second Law of Thermodynamics",
      chapter: "Chapter 6",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 6.pdf",
      notes: "Thermal reservoirs, heat engines, refrigerators, heat pumps, Kelvin-Planck & Clausius statements, Carnot cycle."
    },
    {
      id: "mech2310-ch7",
      title: "Chapter 7: Entropy (Full Lecture)",
      chapter: "Chapter 7",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 7.pdf",
      notes: "Clausius inequality, entropy generation, T-s diagrams, T ds relations, isentropic processes & isentropic efficiencies."
    },
    {
      id: "mech2310-ch7-concepts",
      title: "Chapter 7: Entropy (Concepts Summary)",
      chapter: "Chapter 7 (Concepts)",
      category: "Lecture Chapters",
      type: "pdf",
      file: "materials/mech-2310/Chapter 7_with_only_concepts.pdf",
      notes: "Streamlined conceptual overview of Chapter 7 entropy principles."
    },
    // Reference Questions
    {
      id: "mech2310-ref1",
      title: "Chapter 1 Reference Questions",
      chapter: "Ch 1 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter1_reference_questions.pdf",
      notes: "Pressure gauge/absolute conversions, manometers, and basic definitions."
    },
    {
      id: "mech2310-ref2",
      title: "Chapter 2 Reference Questions",
      chapter: "Ch 2 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter2_reference_questions.pdf",
      notes: "Energy transfer rates, shaft/electrical work, and general energy balance."
    },
    {
      id: "mech2310-ref3",
      title: "Chapter 3 Reference Questions",
      chapter: "Ch 3 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter3_reference_questions.pdf",
      notes: "Property table lookup, saturated mixtures (quality x), and ideal gas calculations."
    },
    {
      id: "mech2310-ref4",
      title: "Chapter 4 Reference Questions",
      chapter: "Ch 4 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter4_reference_questions.pdf",
      notes: "Piston-cylinder boundary work, spring-loaded pistons, and closed-system energy balances."
    },
    {
      id: "mech2310-ref5",
      title: "Chapter 5 Reference Questions",
      chapter: "Ch 5 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter5_reference_questions.pdf",
      notes: "Steady-flow turbines, compressors, nozzles, throttling valves, and heat exchangers."
    },
    {
      id: "mech2310-ref6",
      title: "Chapter 6 Reference Questions",
      chapter: "Ch 6 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter6_reference_questions.pdf",
      notes: "Heat engine efficiency, refrigerator/heat pump COP, and Carnot bounds."
    },
    {
      id: "mech2310-ref7",
      title: "Chapter 7 Reference Questions",
      chapter: "Ch 7 Practice",
      category: "Reference Questions",
      type: "pdf",
      file: "materials/mech-2310/Chapter7_reference_questions.pdf",
      notes: "Entropy change of pure substances & ideal gases, entropy balance, and isentropic efficiency."
    },
    // Reference Tables
    {
      id: "mech2310-app1",
      title: "Appendix 1: Property Tables & Charts (SI Units)",
      chapter: "Property Tables",
      category: "Reference Tables",
      type: "pdf",
      file: "materials/mech-2310/Appendix1_SIunits.pdf",
      notes: "Essential SI steam tables (A-4 to A-6), R-134a tables, and ideal gas property tables."
    }
  ],
  summary: {
    lastUpdated: "Generated from MECH 2310 Chapters 1–7 & Reference Questions",
    highYieldTips: [
      "Always draw the system boundary first and classify it as a Closed System (fixed mass, uses u) or Control Volume / Open System (mass crosses boundary, uses h = u + Pv).",
      "Check phase BEFORE using formulas: never apply the ideal gas law PV = mRT to saturated steam or R-134a! Always check Table A-4/A-5 first.",
      "Watch units carefully: P in kPa and v in m³/kg gives Pv in kJ/kg; KE = V²/2 in m²/s² must be divided by 1000 to get kJ/kg!",
      "For a closed system piston-cylinder at constant pressure: Q = ΔU + W_b = ΔH (enthalpy change directly equals heat transfer if no other work).",
      "In steady-flow devices, memorize the standard simplifications: Throttling valve → h₁ = h₂; Nozzle/Diffuser → Ẇ = 0; Adiabatic turbine/compressor → Q̇ = 0.",
      "For isentropic efficiency: η_T = w_a / w_s (actual < ideal for turbines), while η_C = w_s / w_a (actual > ideal work input for compressors/pumps)."
    ],
    sections: [
      {
        id: "mech2310-sec-1",
        title: "1. Basic Concepts, Pressure & State Postulate (Ch 1)",
        keyPoints: [
          "Closed system (control mass): fixed mass, only energy crosses boundary. Open system (control volume): both mass and energy cross boundary.",
          "Intensive properties (T, P, ρ, v, u, h, s) are independent of mass; extensive properties (m, V, U, H, S) scale with mass.",
          "State Postulate: the state of a simple compressible system is completely specified by TWO independent, intensive properties.",
          "Absolute pressure is always used in thermodynamic relations: P_abs = P_atm + P_gage (or P_atm - P_vac)."
        ],
        formulas: [
          "P_abs = P_atm + P_gage   |   P_abs = P_atm - P_vac",
          "Hydrostatic Pressure: ΔP = ρ · g · h   |   T(K) = T(°C) + 273.15"
        ]
      },
      {
        id: "mech2310-sec-2",
        title: "2. Energy, Heat, Work & General First Law (Ch 2)",
        keyPoints: [
          "Total energy E = U (internal) + KE (½mV²) + PE (mgz). Heat Q and Work W are boundary phenomena (path functions, not properties).",
          "General energy balance: E_in - E_out = ΔE_system (or rate form: Ė_in - Ė_out = dE_system/dt).",
          "Energy transfer efficiency: η_overall = η_combustion · η_thermal · η_mechanical · η_generator."
        ],
        formulas: [
          "E_in - E_out = ΔE_system = ΔU + ΔKE + ΔPE",
          "Shaft Work: W_sh = 2π n T   |   Electrical Work: W_e = V · I · Δt"
        ]
      },
      {
        id: "mech2310-sec-3",
        title: "3. Properties of Pure Substances & Ideal Gases (Ch 3)",
        keyPoints: [
          "Phase regions: Compressed Liquid (T < T_sat or P > P_sat), Saturated Liquid-Vapor Mixture (T = T_sat, 0 ≤ x ≤ 1), Superheated Vapor (T > T_sat or P < P_sat).",
          "Quality x = m_vapor / m_total applies ONLY in the saturated mixture region; any specific property y = y_f + x · y_fg.",
          "Compressed liquid approximation (when compressed liquid table isn't available): approximate v, u, s as saturated liquid at the given T (v ≈ v_f@T, u ≈ u_f@T), and h ≈ h_f@T + v_f(P - P_sat@T).",
          "Ideal gas equation of state applies at low pressure / high temperature (Z = Pv/(RT) ≈ 1)."
        ],
        formulas: [
          "Quality: x = (v - v_f) / v_fg   |   y = y_f + x · y_fg   (y = v, u, h, s)",
          "Ideal Gas: P·v = R·T   |   P·V = m·R·T = N·R_u·T   (R = R_u / M, R_u = 8.314 kJ/(kmol·K))"
        ]
      },
      {
        id: "mech2310-sec-4",
        title: "4. Energy Analysis of Closed Systems (Ch 4)",
        keyPoints: [
          "Moving boundary work for a quasi-equilibrium process is the area under the P-V curve: W_b = ∫₁² P dV.",
          "First Law for stationary closed systems: Q_net,in - W_net,out = ΔU (with W_net,out = W_other + W_b).",
          "For ideal gases, u and h depend ONLY on temperature: Δu = c_v,avg ΔT and Δh = c_p,avg ΔT, with c_p - c_v = R and k = c_p / c_v.",
          "For incompressible solids/liquids (v = const): c_p ≈ c_v = c, Δu = c ΔT, and Δh = c ΔT + v ΔP."
        ],
        formulas: [
          "Boundary Work: Isobaric W_b = P(V₂ - V₁)  |  Isothermal Ideal Gas W_b = mRT ln(V₂/V₁)",
          "Polytropic (PVⁿ = C): W_b = (P₂V₂ - P₁V₁) / (1 - n)   (for n ≠ 1)",
          "Ideal Gas Specific Heats: Δu = c_v ΔT  |  Δh = c_p ΔT  |  c_p - c_v = R  |  k = c_p / c_v"
        ]
      },
      {
        id: "mech2310-sec-5",
        title: "5. Mass & Energy Analysis of Control Volumes (Ch 5)",
        keyPoints: [
          "Conservation of Mass (Steady Flow): Σṁ_in = Σṁ_out, where ṁ = ρ A V = A V / v.",
          "Flowing fluid carries total energy θ = h + V²/2 + gz (enthalpy h = u + Pv combines internal energy and flow work).",
          "Steady-Flow Energy Equation (SFEE, single stream): q_in - w_out = (h₂ - h₁) + (V₂² - V₁²)/2 + g(z₂ - z₁).",
          "Key steady-flow devices: Nozzles (increase V, drop h, Ẇ=0), Turbines (produce Ẇ, drop h), Compressors/Pumps (consume Ẇ, raise h), Throttling valves (isenthalpic h₂ = h₁), Heat Exchangers (mixing or separate streams, Ẇ=0)."
        ],
        formulas: [
          "Mass Flow Rate: ṁ = ρ A V = A V / v",
          "SFEE: Q̇_in + Σṁ_in(h + V²/2 + gz)_in = Ẇ_out + Σṁ_out(h + V²/2 + gz)_out",
          "Throttling Valve: h₂ = h₁   |   Adiabatic Nozzle: h₁ + V₁²/2 = h₂ + V₂²/2"
        ]
      },
      {
        id: "mech2310-sec-6",
        title: "6. The Second Law of Thermodynamics (Ch 6)",
        keyPoints: [
          "Kelvin-Planck Statement: no cyclic heat engine can convert 100% of heat from a single reservoir into net work.",
          "Clausius Statement: no cyclic device can transfer heat from a cooler body to a hotter body without work input.",
          "Reversible processes have zero friction, unrestrained expansion, or finite-ΔT heat transfer; real processes are always irreversible.",
          "Carnot Principles: no heat engine is more efficient than a reversible (Carnot) engine between the same T_H and T_C."
        ],
        formulas: [
          "Heat Engine: η_th = W_net,out / Q_H = 1 - Q_L / Q_H   ≤   η_rev = 1 - T_L / T_H",
          "Refrigerator: COP_R = Q_L / W_net,in   ≤   1 / (T_H/T_L - 1)",
          "Heat Pump: COP_HP = Q_H / W_net,in = COP_R + 1   ≤   1 / (1 - T_L/T_H)"
        ]
      },
      {
        id: "mech2310-sec-7",
        title: "7. Entropy & Isentropic Efficiency (Ch 7)",
        keyPoints: [
          "Clausius Inequality: ∮ (δQ / T) ≤ 0. Entropy is a property defined by dS = (δQ / T)_int rev.",
          "Increase of Entropy Principle: S_gen = ΔS_total = ΔS_sys + ΔS_surr ≥ 0 (= 0 reversible, > 0 irreversible, < 0 impossible).",
          "An adiabatic AND internally reversible process is isentropic (Δs = 0). On a T-s diagram, area under a reversible path equals heat transfer q = ∫ T ds.",
          "Entropy balance for steady-flow single stream: s_gen = (s₂ - s₁) - Σ(q_k / T_k) ≥ 0."
        ],
        formulas: [
          "Gibbs T ds Relations: T ds = du + P dv   |   T ds = dh - v dP",
          "Ideal Gas (const c): Δs = c_v ln(T₂/T₁) + R ln(v₂/v₁) = c_p ln(T₂/T₁) - R ln(P₂/P₁)",
          "Isentropic Ideal Gas (const k): T₂/T₁ = (v₁/v₂)^(k-1) = (P₂/P₁)^((k-1)/k)",
          "Isentropic Efficiencies: η_T = (h₁ - h₂a)/(h₁ - h₂s)   |   η_C = (h₂s - h₁)/(h₂a - h₁)"
        ]
      }
    ]
  },
  exercises: [
    {
      id: "mech2310-q1",
      type: "mcq",
      topic: "Pure Substances (Ch 3)",
      question: "A rigid tank contains saturated water mixture at 100 °C with quality x = 0.6. If v_f = 0.001043 m³/kg and v_g = 1.6720 m³/kg, what is the specific volume v of the mixture?",
      options: ["0.670 m³/kg", "1.004 m³/kg", "1.673 m³/kg", "0.837 m³/kg"],
      answerIndex: 1,
      explanation: "v = v_f + x(v_g - v_f) = 0.001043 + 0.6 × (1.6720 - 0.001043) ≈ 0.001 + 1.0026 = 1.0036 ≈ 1.004 m³/kg."
    },
    {
      id: "mech2310-q2",
      type: "mcq",
      topic: "Closed Systems (Ch 4)",
      question: "An ideal gas expands isothermally in a piston-cylinder device from V₁ = 0.2 m³ to V₂ = 0.6 m³ at constant T. What is ΔU for this process?",
      options: ["Positive", "Negative", "Zero", "Equal to P₁(V₂ - V₁)"],
      answerIndex: 2,
      explanation: "For an ideal gas, internal energy u = u(T) depends ONLY on temperature. Since T is constant, ΔU = 0 (and Q = W_b)."
    },
    {
      id: "mech2310-q3",
      type: "mcq",
      topic: "Closed Systems (Ch 4)",
      question: "A piston-cylinder device containing gas is heated at CONSTANT PRESSURE with no shaft or electrical work. What does the heat transfer Q equal?",
      options: ["ΔU", "ΔH", "W_b", "Zero"],
      answerIndex: 1,
      explanation: "From the First Law: Q = ΔU + W_b. At constant pressure, W_b = PΔV, so Q = ΔU + PΔV = Δ(U + PV) = ΔH."
    },
    {
      id: "mech2310-q4",
      type: "mcq",
      topic: "Control Volumes (Ch 5)",
      question: "Which thermodynamic property remains essentially constant across an adiabatic throttling valve (steady flow, negligible ΔKE and ΔPE)?",
      options: ["Temperature T", "Pressure P", "Enthalpy h", "Entropy s"],
      answerIndex: 2,
      explanation: "In a throttling valve, Q̇ ≈ 0, Ẇ = 0, Δke ≈ 0, Δpe ≈ 0, so the SFEE reduces directly to h₂ = h₁ (isenthalpic process)."
    },
    {
      id: "mech2310-q5",
      type: "mcq",
      topic: "Control Volumes (Ch 5)",
      question: "Steam enters an adiabatic nozzle at h₁ = 3000 kJ/kg with negligible velocity and exits at h₂ = 2820 kJ/kg. What is the exit velocity V₂?",
      options: ["19.0 m/s", "600 m/s", "424 m/s", "360 m/s"],
      answerIndex: 1,
      explanation: "From SFEE: V₂ = √(2(h₁ - h₂)) — remember to convert kJ/kg to J/kg (×1000)! V₂ = √(2 × 180 × 1000) = √(360,000) = 600 m/s."
    },
    {
      id: "mech2310-q6",
      type: "mcq",
      topic: "Second Law (Ch 6)",
      question: "An inventor claims a heat engine receives 500 kJ from a 600 K reservoir, rejects 200 kJ to a 300 K reservoir, and produces 300 kJ of work. Is this engine possible?",
      options: [
        "Yes, it is reversible",
        "Yes, it is irreversible",
        "No, it violates the Second Law (η = 60% > η_Carnot = 50%)",
        "No, it violates the First Law"
      ],
      answerIndex: 2,
      explanation: "First Law is satisfied (500 = 300 + 200), giving η = 300/500 = 60%. However, η_Carnot = 1 - 300/600 = 50%. Since η > η_Carnot, it is impossible!"
    },
    {
      id: "mech2310-q7",
      type: "mcq",
      topic: "Entropy (Ch 7)",
      question: "Which statement is ALWAYS true for an adiabatic, irreversible process in a closed system?",
      options: [
        "ΔS_system = 0",
        "ΔS_system > 0",
        "ΔS_system < 0",
        "S_gen = 0"
      ],
      answerIndex: 1,
      explanation: "From the entropy balance ΔS_sys = ∫(δQ/T) + S_gen. Since adiabatic (Q = 0) and irreversible (S_gen > 0), ΔS_sys = S_gen > 0."
    },
    {
      id: "mech2310-q8",
      type: "mcq",
      topic: "Isentropic Efficiency (Ch 7)",
      question: "Steam expands through an adiabatic turbine from h₁ = 3400 kJ/kg to an actual exit h₂a = 2760 kJ/kg, whereas an isentropic expansion to the same exit pressure gives h₂s = 2600 kJ/kg. What is the isentropic efficiency η_T?",
      options: ["80%", "75%", "125%", "94%"],
      answerIndex: 0,
      explanation: "η_T = (h₁ - h₂a) / (h₁ - h₂s) = (3400 - 2760) / (3400 - 2600) = 640 / 800 = 0.80 = 80%."
    },
    {
      id: "mech2310-q9",
      type: "flashcard",
      topic: "Pure Substances (Ch 3)",
      question: "How do you determine the phase of water given P and T (or P and v) using the steam tables?",
      answer: "Look up T_sat at the given P (Table A-5): if T < T_sat → Compressed Liquid; if T > T_sat → Superheated Vapor. Given P and v: if v < v_f → Compressed Liquid; if v_f ≤ v ≤ v_g → Saturated Mixture; if v > v_g → Superheated Vapor."
    },
    {
      id: "mech2310-q10",
      type: "flashcard",
      topic: "Control Volumes (Ch 5)",
      question: "Why does the Steady-Flow Energy Equation use enthalpy (h) instead of internal energy (u)?",
      answer: "Because pushing mass into or out of a control volume requires flow work Pv per unit mass. Combining internal energy u and flow work Pv yields enthalpy h = u + Pv, simplifying the energy balance."
    },
    {
      id: "mech2310-q11",
      type: "flashcard",
      topic: "Entropy (Ch 7)",
      question: "Can the entropy of a system decrease during a real process? Explain why or why not.",
      answer: "YES! A system's entropy can decrease if heat is removed from it (Q_out > 0), as long as the entropy increase of the surroundings is larger so that total entropy generation S_gen = ΔS_sys + ΔS_surr ≥ 0."
    },
    {
      id: "mech2310-q12",
      type: "flashcard",
      topic: "Isentropic Relations (Ch 7)",
      question: "Write the three isentropic relations for an ideal gas with constant specific heats (k = c_p/c_v).",
      answer: "1) T₂/T₁ = (v₁/v₂)^(k-1);  2) T₂/T₁ = (P₂/P₁)^((k-1)/k);  3) P₂/P₁ = (v₁/v₂)^k  (i.e. Pv^k = constant)."
    }
  ]
};
