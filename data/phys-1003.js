// ============================================================================
// PHYS 1003 (L1) — Energy & Environmental Issues
// Exam: 2026-12-18 (Fri) 16:30 · S H Ho Sports Hall
// ============================================================================

window.SUBJECT_MODULES = window.SUBJECT_MODULES || {};
window.SUBJECT_MODULES["phys-1003"] = {
  id: "phys-1003",
  code: "PHYS 1003 (L1)",
  name: "Energy & Environmental Issues",
  accent: "#0d9488",
  examDate: "2026-12-18",
  examTime: "16:30",
  venue: "S H Ho Sports Hall",
  overview: "Energy units, thermodynamics, heat engines & heat pumps, transportation, electricity, renewables (hydro/wind/solar), nuclear fission & fusion, and climate change.",
  slides: [
    // Exam Prep & Reference
    {
      id: "phys1003-sample-q",
      title: "Final Exam Sample Paper (Questions)",
      chapter: "Exam Prep",
      category: "Exam Prep & Reference",
      type: "pdf",
      file: "materials/phys-1003/Final Exam Sample Paper_Question.pdf",
      notes: "Practice under timed exam conditions before checking the official solution."
    },
    {
      id: "phys1003-sample-sol",
      title: "Final Exam Sample Paper (Solutions)",
      chapter: "Exam Prep",
      category: "Exam Prep & Reference",
      type: "pdf",
      file: "materials/phys-1003/Final Exam Sample Paper_Solution.pdf",
      notes: "Review calculation steps, unit conversions, and conceptual justifications."
    },
    {
      id: "phys1003-units",
      title: "Comparison of Units and Scales",
      chapter: "Reference Sheet",
      category: "Exam Prep & Reference",
      type: "pdf",
      file: "materials/phys-1003/Comparison of units and scales.pdf",
      notes: "Key energy/power conversions: J, kWh, cal, Btu, toe, eV, W, hp."
    },
    {
      id: "phys1003-thermal",
      title: "Thermal Processes Summary",
      chapter: "Reference Sheet",
      category: "Exam Prep & Reference",
      type: "pdf",
      file: "materials/phys-1003/thermal_processes.pdf",
      notes: "Quick comparison of isothermal, isobaric, isochoric, and adiabatic processes."
    },
    // Lectures L01–L22
    {
      id: "phys1003-l01",
      title: "L01: Intro and Energy",
      chapter: "Lecture 01",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L01 Intro and Energy.pdf",
      notes: "Forms of energy, conservation of energy, power vs energy, global energy overview."
    },
    {
      id: "phys1003-l02",
      title: "L02: Fossil Fuels and Temperature",
      chapter: "Lecture 02",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L02 Fossil Fuels and Temperature.pdf",
      notes: "Coal, oil, natural gas reserves/energy density, temperature scales (K, °C, °F)."
    },
    {
      id: "phys1003-l03",
      title: "L03: Heat and Internal Energy",
      chapter: "Lecture 03",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L03 Heat and Internal Energy.pdf",
      notes: "Specific heat capacity, latent heat, conduction, convection, and radiation."
    },
    {
      id: "phys1003-l04",
      title: "L04: Thermodynamics I",
      chapter: "Lecture 04",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L04 Thermodynamics I.pdf",
      notes: "Ideal gas law, work done by gas (PΔV), and the First Law of Thermodynamics."
    },
    {
      id: "phys1003-l05",
      title: "L05: Thermodynamics II",
      chapter: "Lecture 05",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L05 Thermodynamics II.pdf",
      notes: "Thermodynamic processes on PV diagrams and internal energy changes."
    },
    {
      id: "phys1003-l06",
      title: "L06: Thermodynamics III",
      chapter: "Lecture 06",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L06 Thermodynamics III.pdf",
      notes: "Second Law of Thermodynamics, entropy, reversibility, and Carnot limit."
    },
    {
      id: "phys1003-l07",
      title: "L07: Heat Pumps in Our Daily Lives",
      chapter: "Lecture 07",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L07 Heat Pumps in our daily lives.pdf",
      notes: "Refrigerators, air conditioners, heating heat pumps, and Coefficient of Performance (COP)."
    },
    {
      id: "phys1003-l08",
      title: "L08: Heat Engines",
      chapter: "Lecture 08",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L08 Heat Engines.pdf",
      notes: "Thermal efficiency, Carnot efficiency, steam turbines, and power plant losses."
    },
    {
      id: "phys1003-l09",
      title: "L09: Transportation I",
      chapter: "Lecture 09",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L09 - Transportation I.pdf",
      notes: "Rolling resistance, aerodynamic drag, kinetic energy, and fuel consumption."
    },
    {
      id: "phys1003-l10",
      title: "L10: Transportation II",
      chapter: "Lecture 10",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L10 - Transportation II.pdf",
      notes: "Internal combustion engines, hybrids, EVs, regenerative braking, and battery density."
    },
    {
      id: "phys1003-l11",
      title: "L11: Physics of Electricity",
      chapter: "Lecture 11",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L11 Physics of Electricity.pdf",
      notes: "Voltage, current, resistance, Ohm's law, electric power, and Joule heating."
    },
    {
      id: "phys1003-l12",
      title: "L12: Electricity Generation & Distribution",
      chapter: "Lecture 12",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L12 Electricity Generation and Distribution.pdf",
      notes: "Electromagnetic induction, AC generators, transformers, and high-voltage transmission."
    },
    {
      id: "phys1003-l13",
      title: "L13: Hydro Power",
      chapter: "Lecture 13",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L13 - Hydro Power.pdf",
      notes: "Gravitational potential energy, hydraulic head, flow rate, and pumped-storage hydro."
    },
    {
      id: "phys1003-l14",
      title: "L14: Wind Power",
      chapter: "Lecture 14",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L14 - Wind Power.pdf",
      notes: "Cubic wind speed scaling (P ∝ v³), swept area, and the Betz limit (59.3%)."
    },
    {
      id: "phys1003-l15",
      title: "L15: Solar Power",
      chapter: "Lecture 15",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L15 - Solar power.pdf",
      notes: "Solar constant (~1361 W/m²), insolation, photovoltaic cells, bandgap, and solar thermal."
    },
    {
      id: "phys1003-l16",
      title: "L16: Nuclear Energy — Fission",
      chapter: "Lecture 16",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L16 -  Nuclear Energy Fission.pdf",
      notes: "Mass defect (E = Δmc²), U-235 chain reaction, moderators, control rods, and waste."
    },
    {
      id: "phys1003-l17",
      title: "L17: Nuclear Energy — Fusion",
      chapter: "Lecture 17",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L17 - Nuclear Energy Fusion.pdf",
      notes: "D-T fusion, Coulomb barrier, plasma confinement (magnetic/inertial), and Lawson criterion."
    },
    {
      id: "phys1003-l18",
      title: "L18: Energy Consumption in Daily Lives I",
      chapter: "Lecture 18",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L18 - Energy Consumption in Daily Lives I.pdf",
      notes: "Building heating/cooling, lighting efficiency (LED vs incandescent), and appliances."
    },
    {
      id: "phys1003-l19",
      title: "L19: Energy Consumption in Daily Lives II",
      chapter: "Lecture 19",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L19 - Energy Consumption in Daily Lives II.pdf",
      notes: "Thermal insulation (R-value/U-value), double glazing, and energy conservation."
    },
    {
      id: "phys1003-l20",
      title: "L20: Impact of Nonrenewables I",
      chapter: "Lecture 20",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L20 - Impact nonrenewables I.pdf",
      notes: "Environmental impacts of fossil fuel extraction, oil spills, and thermal pollution."
    },
    {
      id: "phys1003-l21",
      title: "L21: Impact of Nonrenewables II — Air Pollution",
      chapter: "Lecture 21",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L21 - Impact nonrenewables II Air pollution.pdf",
      notes: "SO₂, NOₓ, PM2.5/PM10, acid rain, photochemical smog, and ozone depletion."
    },
    {
      id: "phys1003-l22",
      title: "L22: Global Warming & Climate Change",
      chapter: "Lecture 22",
      category: "Lectures (L01–L22)",
      type: "pdf",
      file: "materials/phys-1003/L1 L22 - Global warming and Climate change.pdf",
      notes: "Greenhouse effect, blackbody radiation, albedo, radiative forcing, and feedback loops."
    }
  ],
  summary: {
    lastUpdated: "Generated from PHYS 1003 course syllabus & materials",
    highYieldTips: [
      "Always convert temperatures to Kelvin (T[K] = T[°C] + 273.15) before computing Carnot efficiency, COP, or Stefan-Boltzmann radiation!",
      "Distinguish Energy (J, kWh, MJ) from Power (W = J/s, kW): remember 1 kWh = 3.6 × 10⁶ J = 3.6 MJ.",
      "High-voltage transmission reduces power loss P_loss = I²R = (P/V)²R by the square of the voltage increase.",
      "Wind power scales with the CUBE of wind speed (P = ½ρAv³) and is capped by the Betz limit (16/27 ≈ 59.3%).",
      "For Heat Pumps vs Air Conditioners: COP_heating = Q_H / W = COP_cooling + 1, so heating COP is always ≥ 1.",
      "In climate physics, Earth's equilibrium temperature uses incoming solar flux (1 - α)S/4 balanced by outgoing blackbody radiation σT⁴."
    ],
    sections: [
      {
        id: "phys1003-sec-1",
        title: "1. Energy, Power, Units & Fossil Fuels (L01–L02)",
        keyPoints: [
          "Energy is the capacity to do work (measured in Joules); Power is the rate of energy transfer (Watts = J/s).",
          "Primary energy sources (coal, oil, natural gas, nuclear, hydro, wind, solar) are converted to secondary energy (electricity, gasoline) with conversion losses.",
          "Fossil fuels have high energy density (~42–46 MJ/kg for oil/gasoline, ~24–30 MJ/kg for coal, ~50–55 MJ/kg for natural gas) but release CO₂ when combusted.",
          "Overall efficiency of a multi-stage energy chain is the product of individual stage efficiencies: η_total = η₁ × η₂ × η₃."
        ],
        formulas: [
          "1 kWh = 3.6 × 10⁶ J = 3.6 MJ  |  1 cal = 4.184 J  |  1 eV = 1.602 × 10⁻¹⁹ J",
          "Power: P = ΔE / Δt   |   Kinetic Energy: KE = ½mv²   |   Potential Energy: PE = mgh",
          "Multi-stage efficiency: η_total = η₁ · η₂ · … · ηₙ"
        ]
      },
      {
        id: "phys1003-sec-2",
        title: "2. Heat Transfer & Laws of Thermodynamics (L03–L06)",
        keyPoints: [
          "Sensible heat changes temperature (Q = mcΔT); latent heat changes phase at constant temperature (Q = mL).",
          "Three heat transfer modes: conduction (through solids, governed by thermal conductivity k), convection (fluid motion), and radiation (electromagnetic waves, P = εσAT⁴).",
          "First Law (Energy Conservation): ΔU = Q - W (where W is work done BY the gas; W = ∫ P dV).",
          "Second Law: Heat spontaneously flows from hot to cold; total entropy of an isolated system never decreases (ΔS_universe ≥ 0)."
        ],
        formulas: [
          "Q = mcΔT (sensible)  |  Q = mL (latent)  |  Conduction: P = kAΔT / d",
          "Stefan-Boltzmann Radiation: P = εσAT⁴  (σ = 5.67 × 10⁻⁸ W·m⁻²·K⁻⁴)",
          "First Law: ΔU = Q - W   |   Ideal Gas: PV = nRT",
          "Isothermal (ΔT=0): ΔU=0, Q=W  |  Isochoric (ΔV=0): W=0, Q=ΔU  |  Adiabatic (Q=0): ΔU=-W"
        ]
      },
      {
        id: "phys1003-sec-3",
        title: "3. Heat Engines & Heat Pumps (L07–L08)",
        keyPoints: [
          "A heat engine absorbs heat Q_H from a hot reservoir, produces net work W = Q_H - Q_C, and rejects waste heat Q_C to a cold reservoir.",
          "No heat engine operating between T_H and T_C can exceed the Carnot efficiency η_Carnot = 1 - T_C/T_H (temperatures in Kelvin).",
          "A heat pump / refrigerator uses work input W to move heat Q_C from a cold space to a hot space (Q_H = Q_C + W).",
          "Heat pumps are far more efficient than resistive electric heaters because COP_heating > 1 (typically 3–4 in practice)."
        ],
        formulas: [
          "Engine Efficiency: η = W / Q_H = 1 - Q_C / Q_H   ≤   η_Carnot = 1 - T_C / T_H",
          "Refrigerator / AC: COP_cooling = Q_C / W   ≤   T_C / (T_H - T_C)",
          "Heat Pump (Heating): COP_heating = Q_H / W = COP_cooling + 1   ≤   T_H / (T_H - T_C)"
        ]
      },
      {
        id: "phys1003-sec-4",
        title: "4. Transportation Physics & Efficiency (L09–L10)",
        keyPoints: [
          "Cruising energy overcomes two main resistive forces: rolling resistance (nearly speed-independent, F_r = C_r mg) and aerodynamic drag (scales with v², so drag power scales with v³!).",
          "Stop-and-go city driving wastes kinetic energy (½mv²) as brake heat unless recovered via regenerative braking in hybrids/EVs.",
          "Internal combustion engines (ICE) have ~20–35% tank-to-wheel efficiency due to Carnot & mechanical losses, while EV drivetrains achieve ~80–90%.",
          "Li-ion batteries have much lower gravimetric energy density (~0.9 MJ/kg) than gasoline (~44 MJ/kg), partially offset by much higher drivetrain efficiency."
        ],
        formulas: [
          "Rolling Resistance: F_r = C_r · m · g   |   Power: P_r = C_r · m · g · v",
          "Aerodynamic Drag: F_d = ½ · ρ · C_d · A · v²   |   Drag Power: P_d = ½ · ρ · C_d · A · v³",
          "Total Cruising Power: P_total = (C_r mg + ½ρC_d Av²) · v"
        ]
      },
      {
        id: "phys1003-sec-5",
        title: "5. Electricity Generation & Grid Distribution (L11–L12)",
        keyPoints: [
          "Ohm's Law relates voltage, current, and resistance (V = IR); electrical power is P = IV = I²R = V²/R.",
          "AC generators convert mechanical rotation into alternating current via Faraday's Law of electromagnetic induction.",
          "Transformers step AC voltage up for long-distance transmission and down for safe household use (V₂/V₁ = N₂/N₁ = I₁/I₂).",
          "Stepping transmission voltage up by a factor of 10 reduces current by 10× and line resistive losses (I²R) by 100×."
        ],
        formulas: [
          "Ohm's Law: V = IR   |   Power: P = IV = I²R = V²/R",
          "Transmission Line Loss: P_loss = I²R_line = (P_transmitted / V)² · R_line",
          "Ideal Transformer: V_s / V_p = N_s / N_p = I_p / I_s"
        ]
      },
      {
        id: "phys1003-sec-6",
        title: "6. Renewable Energy: Hydro, Wind & Solar (L13–L15)",
        keyPoints: [
          "Hydropower converts gravitational potential energy of falling water (head h, mass flow rate ṁ = ρQ) into electricity with ~85–90% efficiency.",
          "Wind turbine power is proportional to air density ρ, swept area A = πr², and wind speed cubed (v³); theoretical maximum extraction is the Betz limit (59.3%).",
          "Solar constant at top of atmosphere is ~1361 W/m²; peak ground irradiance is ~1000 W/m² (average ~150–250 W/m² depending on latitude & weather).",
          "Photovoltaic (PV) cells use semiconductor p-n junctions: photons with E = hf ≥ E_gap excite electrons; commercial silicon panels achieve ~18–23% efficiency (Shockley-Queisser single-junction limit ~33%)."
        ],
        formulas: [
          "Hydro Power: P = η · ρ · g · Q · h   (Q = volumetric flow rate in m³/s)",
          "Wind Power: P_avail = ½ · ρ · A · v³   |   P_max (Betz) = (16/27) · ½ρAv³ ≈ 0.593 · P_avail",
          "Solar PV Power: P = η · I_solar · A_panel   |   Photon Energy: E = hf = hc / λ"
        ]
      },
      {
        id: "phys1003-sec-7",
        title: "7. Nuclear Energy: Fission & Fusion (L16–L17)",
        keyPoints: [
          "Nuclear binding energy per nucleon peaks near Iron-56 (Fe-56): splitting heavy nuclei (fission, e.g., U-235) or combining light nuclei (fusion, e.g., D + T) releases mass-defect energy E = Δmc².",
          "Thermal fission reactors use a moderator (water/graphite) to slow neutrons so U-235 can absorb them, and control rods (boron/cadmium) to absorb excess neutrons and maintain k = 1.",
          "D-T fusion (²H + ³H → ⁴He + n + 17.6 MeV) requires ~100 million K plasma to overcome electrostatic Coulomb repulsion, confined magnetically (tokamak/ITER) or inertially (lasers).",
          "Nuclear power emits near-zero operational CO₂, but fission faces radioactive waste management and proliferation/safety concerns."
        ],
        formulas: [
          "Mass-Energy Equivalence: E = Δm · c²   (1 u ≈ 931.5 MeV/c²)",
          "U-235 Fission: ~200 MeV per fission (~82 TJ/kg of U-235)",
          "D-T Fusion: ²₁H + ³₁H → ⁴₂He (3.5 MeV) + ¹₀n (14.1 MeV) = 17.6 MeV"
        ]
      },
      {
        id: "phys1003-sec-8",
        title: "8. Daily Consumption, Air Pollution & Climate Change (L18–L22)",
        keyPoints: [
          "Building heat loss is reduced by higher R-value (R = d/k) insulation, double-glazed windows, and efficient LED lighting (~100 lm/W vs ~15 lm/W incandescent).",
          "Fossil fuel combustion emits SO₂ and NOₓ (causing acid rain and respiratory illness), PM2.5 particulates, and ground-level ozone (photochemical smog).",
          "Greenhouse gases (H₂O, CO₂, CH₄, N₂O) are transparent to incoming shortwave solar radiation but absorb and re-emit outgoing longwave infrared radiation, warming Earth from ~255 K (-18 °C) to ~288 K (+15 °C).",
          "Positive climate feedbacks (ice-albedo feedback, water vapor feedback, permafrost methane release) amplify initial warming from anthropogenic CO₂."
        ],
        formulas: [
          "Thermal Resistance: R = d / k   |   Heat Loss Rate: P = A · ΔT / R_total = U · A · ΔT",
          "Planetary Energy Balance (no GHG): (1 - α) · (S / 4) = σ · T_eq⁴   (α ≈ 0.30, S ≈ 1361 W/m² → T_eq ≈ 255 K)"
        ]
      }
    ]
  },
  exercises: [
    {
      id: "phys1003-q1",
      type: "mcq",
      topic: "Energy & Units",
      question: "A 1.5 kW air conditioner runs for 4 hours. How much electrical energy does it consume in megajoules (MJ)?",
      options: ["6.0 MJ", "21.6 MJ", "14.4 MJ", "3.6 MJ"],
      answerIndex: 1,
      explanation: "Energy = 1.5 kW × 4 h = 6.0 kWh. Since 1 kWh = 3.6 MJ, 6.0 × 3.6 = 21.6 MJ."
    },
    {
      id: "phys1003-q2",
      type: "mcq",
      topic: "Heat Engines",
      question: "A steam power plant operates between a boiler at 527 °C and a cooling river at 27 °C. What is its maximum possible (Carnot) efficiency?",
      options: ["37.5%", "62.5%", "94.9%", "50.0%"],
      answerIndex: 1,
      explanation: "Convert to Kelvin first! T_H = 527 + 273 = 800 K, T_C = 27 + 273 = 300 K. η_Carnot = 1 - (300 / 800) = 5/8 = 62.5%."
    },
    {
      id: "phys1003-q3",
      type: "mcq",
      topic: "Heat Pumps",
      question: "An ideal Carnot heat pump heats a room at 27 °C using outside air at 7 °C. What is its maximum theoretical COP for heating?",
      options: ["15.0", "14.0", "3.86", "0.067"],
      answerIndex: 0,
      explanation: "T_H = 300 K, T_C = 280 K. COP_heating = T_H / (T_H - T_C) = 300 / (300 - 280) = 300 / 20 = 15.0."
    },
    {
      id: "phys1003-q4",
      type: "mcq",
      topic: "Transportation",
      question: "If a highway driver doubles their cruising speed from 60 km/h to 120 km/h, by what factor does the aerodynamic drag POWER required increase?",
      options: ["2 times", "4 times", "8 times", "16 times"],
      answerIndex: 2,
      explanation: "Drag force F_d ∝ v², and power P_d = F_d · v ∝ v³. Doubling v increases aerodynamic drag power by 2³ = 8 times!"
    },
    {
      id: "phys1003-q5",
      type: "mcq",
      topic: "Electricity Grid",
      question: "A power station transmits the same power P over a cable of resistance R, but steps up the transmission voltage by a factor of 5. How do the resistive power losses in the line change?",
      options: ["Reduced to 1/5", "Reduced to 1/25", "Increased by 5×", "Unchanged"],
      answerIndex: 1,
      explanation: "Since I = P/V, stepping up V by 5× reduces current I by 5×. Line loss P_loss = I²R therefore drops by 5² = 25× (to 1/25)."
    },
    {
      id: "phys1003-q6",
      type: "mcq",
      topic: "Wind Power",
      question: "According to the Betz limit, what is the maximum fraction of kinetic energy in wind that any wind turbine can theoretically extract?",
      options: ["33.0%", "50.0%", "59.3%", "85.0%"],
      answerIndex: 2,
      explanation: "The Betz limit is 16/27 ≈ 59.3%. Stopping the wind completely (100%) would block air from flowing through the rotor."
    },
    {
      id: "phys1003-q7",
      type: "mcq",
      topic: "Nuclear Energy",
      question: "What is the primary role of the moderator (e.g., water or graphite) in a Uranium-235 nuclear fission reactor?",
      options: [
        "To absorb excess neutrons and shut down the reactor",
        "To slow down fast neutrons so they are more likely to induce U-235 fission",
        "To enrich U-235 concentration in the fuel rods",
        "To convert gamma rays directly into electricity"
      ],
      answerIndex: 1,
      explanation: "U-235 has a much higher fission cross-section for slow (thermal) neutrons. The moderator slows down fast fission neutrons; control rods absorb excess neutrons."
    },
    {
      id: "phys1003-q8",
      type: "mcq",
      topic: "Climate Change",
      question: "Why does Earth's natural greenhouse effect keep the average surface temperature near +15 °C instead of -18 °C?",
      options: [
        "Greenhouse gases block incoming visible sunlight from reaching the ground",
        "Greenhouse gases trap geothermal heat coming from Earth's core",
        "Greenhouse gases transmit incoming shortwave solar radiation but absorb and re-emit outgoing longwave infrared radiation",
        "Greenhouse gases decrease Earth's albedo to zero"
      ],
      answerIndex: 2,
      explanation: "Shortwave solar radiation passes largely through the atmosphere to warm the surface, whereas greenhouse gases (H₂O, CO₂, CH₄) absorb outgoing terrestrial infrared radiation and re-radiate part of it back downward."
    },
    {
      id: "phys1003-q9",
      type: "flashcard",
      topic: "Hydro Power",
      question: "A hydroelectric dam has a water head of 50 m, a flow rate of 20 m³/s, and 85% efficiency. Calculate its electrical power output (ρ = 1000 kg/m³, g = 9.8 m/s²).",
      answer: "P = η · ρ · g · Q · h = 0.85 × 1000 × 9.8 × 20 × 50 = 8,330,000 W = 8.33 MW."
    },
    {
      id: "phys1003-q10",
      type: "flashcard",
      topic: "Solar Power",
      question: "Why is a single-junction silicon solar cell limited to ~33% theoretical efficiency (Shockley-Queisser limit)?",
      answer: "1) Photons with energy below the semiconductor bandgap (E < E_gap) pass through without exciting electrons. 2) Photons with energy above the bandgap (E > E_gap) lose their excess energy (E - E_gap) as heat (thermalization)."
    },
    {
      id: "phys1003-q11",
      type: "flashcard",
      topic: "Climate Feedbacks",
      question: "Explain the ice-albedo feedback loop and state whether it is a positive or negative feedback.",
      answer: "It is a POSITIVE (amplifying) feedback loop: warming melts bright snow/ice (high albedo), exposing darker ocean/land (lower albedo), which absorbs more solar radiation and causes further warming."
    },
    {
      id: "phys1003-q12",
      type: "flashcard",
      topic: "Air Pollution",
      question: "Distinguish between stratospheric ozone depletion and tropospheric (ground-level) ozone.",
      answer: "Stratospheric ozone ('good ozone') shields Earth from harmful UV radiation and is depleted by CFCs. Tropospheric ozone ('bad ozone') is a lung-irritating pollutant formed in photochemical smog from NOₓ + VOCs + sunlight."
    }
  ]
};
