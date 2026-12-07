// ============================================================================
// ELEC 2420 (L1) — Basic Electronics
// Exam: 2026-12-19 (Sat) 08:30 · LG4 Multi-purpose Room, Lift 6
// ============================================================================

window.SUBJECT_MODULES = window.SUBJECT_MODULES || {};
window.SUBJECT_MODULES["elec-2420"] = {
  id: "elec-2420",
  code: "ELEC 2420 (L1)",
  name: "Basic Electronics",
  accent: "#d97706",
  examDate: "2026-12-19",
  examTime: "08:30",
  venue: "LG4 Multi-purpose Room, Lift 6",
  overview: "DC & AC circuit analysis, operational amplifiers, first-order RC/RL transients, binary arithmetic, Boolean algebra, K-maps, combinational & sequential logic.",
  slides: [
    // Exam Prep
    {
      id: "elec2420-booster",
      title: "Final Exam Booster (Fall 2026–27)",
      chapter: "Exam Prep",
      category: "Exam Prep",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_final_booster_fall_2026-27.pdf",
      notes: "High-priority final exam review problems and key concepts."
    },
    {
      id: "elec2420-extra6",
      title: "Extra Practice Questions — Ch 6 (Binary Arithmetic)",
      chapter: "Ch 6 Extra",
      category: "Exam Prep",
      type: "pdf",
      file: "materials/elec-2420/extra_CH6_Q_2026.pdf",
      notes: "Extra drills on base conversions, 2's complement, and overflow detection."
    },
    {
      id: "elec2420-extra8",
      title: "Extra Practice Problems — Ch 8 (Sequential Logic)",
      chapter: "Ch 8 Extra",
      category: "Exam Prep",
      type: "pdf",
      file: "materials/elec-2420/Extra_Problem_ch_8_29_11_2026.pdf",
      notes: "Extra problems on flip-flops, state tables, and finite state machine (FSM) design."
    },
    // Lectures Ch 1–8
    {
      id: "elec2420-ch1",
      title: "Ch 1: Circuit Fundamentals (Corrected Slide 42)",
      chapter: "Chapter 1",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_1_Fundamentals_1_09-2026_correction_Slide-42.pdf",
      notes: "Ohm's Law, KCL, KVL, passive sign convention, series/parallel resistors, dividers."
    },
    {
      id: "elec2420-ch2",
      title: "Ch 2: DC Circuit Analysis",
      chapter: "Chapter 2",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_2_DC_Analysis_2026_27_06-09-2026.pdf",
      notes: "Nodal analysis, mesh analysis, superposition, Thévenin & Norton equivalents, max power transfer."
    },
    {
      id: "elec2420-ch3",
      title: "Ch 3: AC Circuit Analysis",
      chapter: "Chapter 3",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_3_AC_Analysis_22_09_2026.pdf",
      notes: "Sinusoids, phasors, impedance (R, jωL, 1/jωC), AC nodal/mesh, average & complex power."
    },
    {
      id: "elec2420-ch4",
      title: "Ch 4: Operational Amplifiers (Op-Amps)",
      chapter: "Chapter 4",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_4_OpAmp_2026_28_09.pdf",
      notes: "Ideal op-amp rules, inverting, non-inverting, summing, difference, voltage follower, saturation."
    },
    {
      id: "elec2420-ch5",
      title: "Ch 5: Transient Analysis (RC & RL Circuits)",
      chapter: "Chapter 5",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_5_Transient_12_10_2026.pdf",
      notes: "Capacitor/inductor continuity, time constants τ = RC & L/R, natural & step response."
    },
    {
      id: "elec2420-ch6",
      title: "Ch 6: Binary Arithmetic & Number Systems",
      chapter: "Chapter 6",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_6_BinaryArithmetic_3_11_2026.pdf",
      notes: "Binary/octal/hex conversions, 1's & 2's complement, signed addition/subtraction, overflow."
    },
    {
      id: "elec2420-ch7",
      title: "Ch 7: Boolean Algebra & Combinational Logic",
      chapter: "Chapter 7",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_7_BAlg&CombLogic_09-11_2026.pdf",
      notes: "Logic gates, De Morgan's laws, SOP/POS, K-map simplification, MUX, decoders, adders."
    },
    {
      id: "elec2420-ch8",
      title: "Ch 8: Sequential Logic",
      chapter: "Chapter 8",
      category: "Lectures (Ch 1–8)",
      type: "pdf",
      file: "materials/elec-2420/ELEC2420_8_SequentialLogic_23_11_2026.pdf",
      notes: "SR, D, JK, T flip-flops, excitation tables, Mealy vs Moore FSMs, counters & shift registers."
    },
    // Tutorials
    {
      id: "elec2420-tut1",
      title: "Tutorial 1 (Class Version)",
      chapter: "Tutorial 1",
      category: "Tutorials",
      type: "pdf",
      file: "materials/elec-2420/tutorial1(ver1) class.pdf",
      notes: "Practice on KCL, KVL, dividers, and power balance."
    },
    {
      id: "elec2420-tut2",
      title: "Tutorial 2",
      chapter: "Tutorial 2",
      category: "Tutorials",
      type: "pdf",
      file: "materials/elec-2420/tutorial2(ver1).pdf",
      notes: "Nodal/mesh analysis, superposition, and Thévenin equivalents."
    },
    {
      id: "elec2420-tut3",
      title: "Tutorial 3",
      chapter: "Tutorial 3",
      category: "Tutorials",
      type: "pdf",
      file: "materials/elec-2420/Tutorial 3.pdf",
      notes: "Phasor transforms and AC steady-state impedance analysis."
    },
    {
      id: "elec2420-tut4",
      title: "Tutorial 4",
      chapter: "Tutorial 4",
      category: "Tutorials",
      type: "pdf",
      file: "materials/elec-2420/tutorial4(ver1).pdf",
      notes: "Ideal op-amp circuit configurations and cascaded stages."
    },
    {
      id: "elec2420-tut5",
      title: "Tutorial 5",
      chapter: "Tutorial 5",
      category: "Tutorials",
      type: "pdf",
      file: "materials/elec-2420/tutorial5(ver1).pdf",
      notes: "First-order RC/RL switching transients and steady-state initial/final values."
    },
    {
      id: "elec2420-tut8",
      title: "Tutorial 8",
      chapter: "Tutorial 8",
      category: "Tutorials",
      type: "pdf",
      file: "materials/elec-2420/tutorial8(ver1).pdf",
      notes: "Sequential logic timing diagrams, flip-flop state tables, and counter design."
    }
  ],
  summary: {
    lastUpdated: "Generated from ELEC 2420 course chapters & tutorials",
    highYieldTips: [
      "Passive Sign Convention: P = +VI when current enters the '+' terminal (absorbing power); if P < 0, the element is supplying power.",
      "For Thévenin resistance R_th: turn off independent sources (Voltage → Short, Current → Open). If dependent sources exist, apply a test source V_test / I_test!",
      "Ideal Op-Amp Golden Rules (with negative feedback): i_+ = i_- = 0 and v_+ = v_-. Always check if v_out exceeds ±V_sat!",
      "First-order transients ALWAYS follow x(t) = x(∞) + [x(0⁺) - x(∞)]e^(-t/τ). Remember: v_C(0⁺) = v_C(0⁻) and i_L(0⁺) = i_L(0⁻).",
      "In 2's complement addition, signed overflow occurs ONLY when adding two numbers of the SAME sign produces a result of the OPPOSITE sign (equivalently C_in ≠ C_out at the MSB).",
      "In K-maps, group 1s in powers of 2 (1, 2, 4, 8) as large as possible, including wrap-around edges and 'don't care' (X) cells only when they enlarge a group."
    ],
    sections: [
      {
        id: "elec2420-sec-1",
        title: "1. Fundamentals: Ohm's Law, KCL, KVL & Dividers",
        keyPoints: [
          "KCL: Algebraic sum of currents entering a node equals zero (Σi_in = Σi_out).",
          "KVL: Algebraic sum of voltages around any closed loop equals zero (Σv = 0).",
          "Series resistors share the same current (R_eq = R₁ + R₂); parallel resistors share the same voltage (1/R_eq = 1/R₁ + 1/R₂).",
          "Use voltage division for series resistors and current division for parallel resistors."
        ],
        formulas: [
          "Ohm's Law: V = IR   |   Power: P = VI = I²R = V²/R",
          "Voltage Divider: V₁ = V_s · R₁ / (R₁ + R₂)",
          "Current Divider (2 parallel): I₁ = I_s · R₂ / (R₁ + R₂)"
        ]
      },
      {
        id: "elec2420-sec-2",
        title: "2. DC Analysis: Nodal, Mesh, Superposition & Thévenin",
        keyPoints: [
          "Nodal Analysis applies KCL at each non-reference node; use a supernode when a voltage source connects two non-reference nodes.",
          "Mesh Analysis applies KVL around each independent mesh; use a supermesh when a current source is shared between two meshes.",
          "Superposition (linear circuits only): find response to one independent source at a time (zero others: V→short, I→open) and sum; never apply superposition directly to power!",
          "Maximum power is transferred to a load R_L when R_L = R_th, giving P_max = V_th² / (4 R_th)."
        ],
        formulas: [
          "Thévenin ↔ Norton: V_th = I_N · R_th   |   R_N = R_th = V_oc / I_sc",
          "Max Power Transfer: R_L = R_th   ⇒   P_max = V_th² / (4 R_th)"
        ]
      },
      {
        id: "elec2420-sec-3",
        title: "3. AC Analysis: Phasors & Impedance",
        keyPoints: [
          "Convert time-domain sinusoids A cos(ωt + φ) into phasors A∠φ (remember sin(ωt) = cos(ωt - 90°)).",
          "All DC circuit laws (Ohm's, KCL, KVL, dividers, nodal, Thévenin) apply identically in the phasor domain using complex impedance Z.",
          "Inductors have impedance Z_L = jωL (voltage leads current by 90°); capacitors have Z_C = 1/(jωC) = -j/(ωC) (current leads voltage by 90°).",
          "Average (real) AC power is P = ½ V_m I_m cos(θ_v - θ_i) = V_rms I_rms cos(θ), where cos(θ) is the power factor."
        ],
        formulas: [
          "Z_R = R   |   Z_L = jωL   |   Z_C = 1 / (jωC) = -j / (ωC)",
          "V_rms = V_m / √2   |   P_avg = V_rms · I_rms · cos(θ_v - θ_i)"
        ]
      },
      {
        id: "elec2420-sec-4",
        title: "4. Operational Amplifiers (Op-Amps)",
        keyPoints: [
          "Ideal Op-Amp assumptions with negative feedback: infinite input resistance (i_+ = i_- = 0) and virtual short (v_+ = v_-).",
          "Always write KCL at the inverting/non-inverting input nodes — NEVER write KCL at the op-amp output terminal (unknown output current).",
          "Voltage follower (buffer) has gain A_v = 1 and isolates stages with high input impedance and low output impedance.",
          "Output voltage is clipped to +V_CC or -V_EE if the ideal calculated output exceeds the power supply rails."
        ],
        formulas: [
          "Inverting Amplifier: v_out = -(R_f / R_in) · v_in",
          "Non-Inverting Amplifier: v_out = (1 + R_f / R_1) · v_in",
          "Inverting Summer: v_out = -R_f · (v₁/R₁ + v₂/R₂ + …)",
          "Difference Amplifier (R₂/R₁ = R₄/R₃): v_out = (R₂ / R₁) · (v₂ - v₁)"
        ]
      },
      {
        id: "elec2420-sec-5",
        title: "5. First-Order Transient Analysis (RC & RL)",
        keyPoints: [
          "In DC steady state (t → ∞ or before switching): capacitors act as OPEN circuits (i_C = 0) and inductors act as SHORT circuits (v_L = 0).",
          "Continuity conditions across switching at t = 0: capacitor voltage v_C(0⁺) = v_C(0⁻) and inductor current i_L(0⁺) = i_L(0⁻).",
          "Find R_th seen by C or L for t > 0 (with independent sources turned off) to get τ = R_th C (for RC) or τ = L / R_th (for RL).",
          "After 5τ, the transient has decayed by >99.3% and is effectively in steady state."
        ],
        formulas: [
          "i_C = C (dv_C/dt)   |   v_L = L (di_L/dt)",
          "General First-Order Response: x(t) = x(∞) + [x(0⁺) - x(∞)] · e^(-t/τ)",
          "Time Constants: τ_RC = R_th · C   |   τ_RL = L / R_th"
        ]
      },
      {
        id: "elec2420-sec-6",
        title: "6. Binary Arithmetic & Number Representations",
        keyPoints: [
          "Convert between binary, octal (3-bit groups), and hexadecimal (4-bit groups) directly by grouping bits.",
          "n-bit 2's complement represents signed integers from -2^(n-1) to +(2^(n-1) - 1) with a single representation of zero.",
          "To negate a 2's complement number: invert all bits (1's complement) and add 1.",
          "Subtract A - B by computing A + (-B) in 2's complement and discarding any carry out beyond n bits."
        ],
        formulas: [
          "n-bit 2's Complement Range: [-2^(n-1),  +2^(n-1) - 1]   (e.g., 8-bit: -128 to +127)",
          "2's Complement Overflow: occurs iff C_in(MSB) ≠ C_out(MSB)"
        ]
      },
      {
        id: "elec2420-sec-7",
        title: "7. Boolean Algebra, K-Maps & Combinational Logic",
        keyPoints: [
          "De Morgan's Laws convert between NAND/NOR and AND/OR forms: (A·B)' = A' + B' and (A+B)' = A'·B'.",
          "NAND and NOR are universal gates — any Boolean function can be implemented using only NANDs or only NORs.",
          "Karnaugh Maps (K-maps) use Gray code ordering (00, 01, 11, 10) so adjacent cells differ by only 1 bit.",
          "Key combinational blocks: Half/Full Adders, Multiplexers (2ⁿ-to-1 MUX can implement any n-variable function), and Decoders."
        ],
        formulas: [
          "De Morgan: (A·B)' = A' + B'   |   (A + B)' = A' · B'",
          "Absorption: A + A·B = A   |   A + A'·B = A + B",
          "Full Adder: Sum = A ⊕ B ⊕ C_in   |   C_out = A·B + C_in·(A ⊕ B)"
        ]
      },
      {
        id: "elec2420-sec-8",
        title: "8. Sequential Logic, Flip-Flops & FSMs",
        keyPoints: [
          "Sequential circuits have memory (state) stored in edge-triggered flip-flops (D, JK, T) synchronized by a clock.",
          "Characteristic equations: D-FF: Q⁺ = D; T-FF: Q⁺ = T ⊕ Q; JK-FF: Q⁺ = J·Q' + K'·Q.",
          "Moore FSM: outputs depend ONLY on current state (cleaner timing). Mealy FSM: outputs depend on current state AND current inputs (often fewer states).",
          "FSM Design Steps: State Diagram → State Table → State Assignment → Flip-Flop Excitation Table → K-map for Next-State & Output Logic."
        ],
        formulas: [
          "D Flip-Flop: Q⁺ = D   |   T Flip-Flop: Q⁺ = T ⊕ Q",
          "JK Flip-Flop: Q⁺ = J·Q' + K'·Q   (J=K=0 Hold, 0/1 Reset, 1/0 Set, 1/1 Toggle)",
          "Mod-N Counter: requires at least ⌈log₂(N)⌉ flip-flops"
        ]
      }
    ]
  },
  exercises: [
    {
      id: "elec2420-q1",
      type: "mcq",
      topic: "DC Analysis",
      question: "A Thévenin equivalent circuit has V_th = 12 V and R_th = 6 Ω. What is the maximum power that can be delivered to a variable load resistor R_L?",
      options: ["6 W", "12 W", "24 W", "4 W"],
      answerIndex: 0,
      explanation: "Max power occurs when R_L = R_th = 6 Ω. P_max = V_th² / (4 R_th) = 144 / (4 × 6) = 144 / 24 = 6 W."
    },
    {
      id: "elec2420-q2",
      type: "mcq",
      topic: "AC Analysis",
      question: "At angular frequency ω = 1000 rad/s, what is the impedance of a 2 µF capacitor?",
      options: ["j500 Ω", "-j500 Ω", "-j0.002 Ω", "j2000 Ω"],
      answerIndex: 1,
      explanation: "Z_C = 1 / (jωC) = -j / (1000 × 2 × 10⁻⁶) = -j / 0.002 = -j500 Ω."
    },
    {
      id: "elec2420-q3",
      type: "mcq",
      topic: "Op-Amps",
      question: "An ideal non-inverting amplifier has R_1 = 2 kΩ (from v_- to ground) and feedback resistor R_f = 10 kΩ. If v_in = 1.5 V and supply rails are ±12 V, what is v_out?",
      options: ["-7.5 V", "7.5 V", "9.0 V", "12.0 V"],
      answerIndex: 2,
      explanation: "Gain A_v = 1 + R_f/R_1 = 1 + 10/2 = 6. Thus v_out = 6 × 1.5 V = 9.0 V (within ±12 V saturation limits)."
    },
    {
      id: "elec2420-q4",
      type: "mcq",
      topic: "Transient Analysis",
      question: "In an RC charging circuit with R = 4 kΩ, C = 5 µF, V_s = 10 V, and v_C(0⁻) = 0 V, what is the time constant τ and v_C(t) for t ≥ 0?",
      options: [
        "τ = 20 ms, v_C(t) = 10(1 - e^(-50t)) V",
        "τ = 20 ms, v_C(t) = 10 e^(-50t) V",
        "τ = 0.8 ms, v_C(t) = 10(1 - e^(-1250t)) V",
        "τ = 20 s, v_C(t) = 10(1 - e^(-0.05t)) V"
      ],
      answerIndex: 0,
      explanation: "τ = RC = (4 × 10³)(5 × 10⁻⁶) = 0.02 s = 20 ms, so 1/τ = 50 s⁻¹. With v_C(0⁺) = 0 and v_C(∞) = 10 V, v_C(t) = 10 + (0 - 10)e^(-50t) = 10(1 - e^(-50t)) V."
    },
    {
      id: "elec2420-q5",
      type: "mcq",
      topic: "Binary Arithmetic",
      question: "What is the 6-bit 2's complement representation of -13?",
      options: ["101101", "110011", "110010", "001101"],
      answerIndex: 1,
      explanation: "+13 in 6-bit binary is 001101. Invert bits → 110010. Add 1 → 110011. Check: -32 + 16 + 2 + 1 = -13."
    },
    {
      id: "elec2420-q6",
      type: "mcq",
      topic: "Binary Arithmetic",
      question: "When adding two 4-bit 2's complement numbers 0110 (+6) and 0101 (+5), what happens?",
      options: [
        "Result is 1011 (+11), no overflow",
        "Result is 1011 (-5), signed overflow occurred",
        "Result is 0011 (+3), no overflow",
        "Result is 1111 (-1), no overflow"
      ],
      answerIndex: 1,
      explanation: "4-bit 2's complement range is [-8, +7]. Adding two positive numbers (+6 and +5) gives 1011 (negative MSB = 1), indicating signed overflow!"
    },
    {
      id: "elec2420-q7",
      type: "mcq",
      topic: "Boolean Algebra",
      question: "Simplify the Boolean expression F = A·B + A·B' + A'·B.",
      options: ["A · B", "A + B", "A ⊕ B", "A' + B'"],
      answerIndex: 1,
      explanation: "A·B + A·B' = A(B + B') = A. Then A + A'·B = A + B (by the absorption/redundancy law)."
    },
    {
      id: "elec2420-q8",
      type: "mcq",
      topic: "Sequential Logic",
      question: "A JK flip-flop currently has Q = 1. On the next active clock edge, J = 1 and K = 1. What is the next state Q⁺?",
      options: ["0 (Toggle)", "1 (Hold)", "1 (Set)", "Undefined"],
      answerIndex: 0,
      explanation: "When J = 1 and K = 1, a JK flip-flop toggles its state: Q⁺ = Q' = 0."
    },
    {
      id: "elec2420-q9",
      type: "flashcard",
      topic: "Thévenin Equivalent",
      question: "How do you find R_th when a linear DC circuit contains a dependent source?",
      answer: "Turn off all INDEPENDENT sources (Voltage → Short, Current → Open), leave all DEPENDENT sources active, apply a test voltage V_test (or test current I_test) across the output terminals, and compute R_th = V_test / I_test."
    },
    {
      id: "elec2420-q10",
      type: "flashcard",
      topic: "Op-Amp Saturation",
      question: "What happens in an ideal op-amp circuit when the output hits saturation (±V_sat)?",
      answer: "Negative feedback is broken, so the virtual short assumption (v_+ = v_-) NO LONGER HOLDS! The output simply stays clamped at +V_sat (if v_+ > v_-) or -V_sat (if v_+ < v_-), while i_+ = i_- = 0 still holds."
    },
    {
      id: "elec2420-q11",
      type: "flashcard",
      topic: "Combinational Logic",
      question: "How can you implement a 3-variable function F(A, B, C) using a single 4-to-1 Multiplexer?",
      answer: "Connect A and B to the two select lines S₁, S₀. For each of the 4 combinations of (A, B), express F in terms of C alone (0, 1, C, or C') and connect those four signals to MUX data inputs D₀, D₁, D₂, D₃."
    },
    {
      id: "elec2420-q12",
      type: "flashcard",
      topic: "Sequential Logic",
      question: "Compare Moore and Mealy finite state machines (FSMs).",
      answer: "Moore FSM: outputs depend ONLY on the current state (changes only on clock edges, immune to input glitches, often needs more states). Mealy FSM: outputs depend on BOTH current state and current inputs (responds immediately to input changes, typically requires fewer states)."
    }
  ]
};
