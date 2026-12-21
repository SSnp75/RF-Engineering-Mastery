// RF Engineering: Complete Mastery Roadmap (Levels 1-6) and supplementary topics 55-79.
// Content is plain data. app.js renders it into the site pages.
const ROADMAP = {
  levels: [
    {
      level: 1,
      name: "Foundation",
      focus: "RF fundamentals, circuits, signals, electromagnetic theory",
      objective: "Develop a strong foundation in electrical engineering, signals, and electromagnetic theory.",
      goal: "Analyze RF power, impedance, waveforms, basic electromagnetic behavior, and simple resonant circuits.",
      sections: [
        { no: 1, title: "RF Engineering Fundamentals", items: [
          "Introduction to radio frequency engineering", "RF spectrum and frequency bands", "RF versus microwave engineering",
          "Microwave versus millimeter-wave engineering", "RF applications and use cases", "Analog versus digital RF systems",
          "Narrowband versus broadband systems", "Continuous-wave and pulsed RF", "RF signal generation", "RF signal reception",
          "Frequency, wavelength, and propagation velocity", "RF system block diagrams"] },
        { no: 2, title: "Essential Mathematics for RF Engineering", items: [
          "Complex numbers", "Phasor representation", "Euler's formula", "Complex impedance", "Differential equations",
          "Linear algebra", "Vector calculus", "Fourier series", "Fourier transforms", "Laplace transforms", "Z-transforms",
          "Convolution", "Probability and random processes", "Gaussian noise", "Numerical methods"] },
        { no: 3, title: "Electrical Circuit Fundamentals", items: [
          "Ohm's law", "Kirchhoff's laws", "Resistance, capacitance, and inductance", "AC circuit analysis", "Resonant circuits",
          "RLC networks", "Quality factor", "Bandwidth", "Filters", "Impedance transformations", "Power transfer", "Network theorems"] },
        { no: 4, title: "RF Power and Decibels", items: [
          "RF power measurement", "Watts and milliwatts", "Decibels", "dBm", "dBW", "dBc", "Voltage gain", "Power gain",
          "Insertion loss", "Return loss", "Attenuation", "Cascaded gain calculations", "Power spectral density",
          "Peak versus average power", "RMS power"] },
        { no: 5, title: "Electromagnetic Fundamentals", items: [
          "Electric fields", "Magnetic fields", "Maxwell's equations", "Electromagnetic waves", "Plane waves", "Wave polarization",
          "Phase velocity", "Group velocity", "Wave impedance", "Reflection", "Refraction", "Diffraction", "Interference",
          "Skin effect", "Poynting vector", "Electromagnetic energy transfer"] },
        { no: 6, title: "Basic RF Signals", items: [
          "Sinusoidal signals", "Frequency", "Amplitude", "Phase", "Period", "Harmonics", "Spectral content",
          "Modulation fundamentals", "Carrier signals", "Sidebands", "Frequency mixing", "Noise", "Signal-to-noise ratio",
          "Signal bandwidth", "Time-domain versus frequency-domain analysis"] }
      ]
    },
    {
      level: 2,
      name: "Intermediate",
      focus: "Transmission lines, impedance matching, S-parameters, RF components",
      objective: "Understand transmission lines, matching networks, S-parameters, and passive RF components.",
      goal: "Build and characterize impedance-matching networks, transmission lines, and RF passive circuits.",
      sections: [
        { no: 7, title: "Transmission Line Theory", items: [
          "Lumped versus distributed circuits", "Transmission line equations", "Telegrapher's equations", "Characteristic impedance",
          "Propagation constant", "Attenuation constant", "Phase constant", "Lossless transmission lines", "Lossy transmission lines",
          "Transmission line reflections", "Voltage standing waves", "VSWR", "Reflection coefficient", "Input impedance",
          "Quarter-wave transformers", "Half-wave transmission lines", "Stub matching", "Transmission line resonators"] },
        { no: 8, title: "Types of RF Transmission Lines", items: [
          "Coaxial transmission lines", "Microstrip", "Stripline", "Coplanar waveguide", "Grounded coplanar waveguide",
          "Parallel-wire transmission lines", "Slotline", "Waveguides", "Substrate integrated waveguides",
          "Differential transmission lines", "Flexible RF cables", "Transmission line discontinuities"] },
        { no: 9, title: "Smith Chart Mastery", items: [
          "Smith chart construction", "Normalized impedance", "Reflection coefficient mapping", "Resistance circles",
          "Reactance circles", "Smith chart rotation", "Admittance Smith chart", "Impedance transformations",
          "Series-component matching", "Shunt-component matching", "Single-stub matching", "Double-stub matching",
          "Broadband matching", "Constant-Q circles", "Stability circles"] },
        { no: 10, title: "S-Parameters", items: [
          "Two-port networks", "Scattering parameters", "S11", "S21", "S12", "S22", "Reflection parameters",
          "Transmission parameters", "Multiport S-parameters", "S-parameter matrices", "Reciprocity", "Network passivity",
          "Network stability", "S-parameter cascading", "ABCD parameters", "Impedance parameters", "Admittance parameters",
          "Touchstone files", "Mixed-mode S-parameters", "Reference impedance renormalization"] },
        { no: 11, title: "Impedance Matching", items: [
          "Maximum power transfer", "Conjugate matching", "L-networks", "Pi-networks", "T-networks", "Transformer matching",
          "Transmission-line matching", "Single-stub matching", "Double-stub matching", "Broadband matching",
          "Multisection transformers", "Matching-network losses", "Matching bandwidth", "Noise matching", "Load matching"] },
        { no: 12, title: "RF Passive Components", items: [
          "RF resistors", "High-frequency capacitors", "RF inductors", "Parasitic resistance", "Parasitic inductance",
          "Parasitic capacitance", "Self-resonant frequency", "Component quality factor", "RF transformers", "Baluns",
          "RF chokes", "Ferrite components", "Attenuators", "Directional couplers", "Power splitters", "Power combiners"] },
        { no: 13, title: "RF Measurement Fundamentals", items: [
          "Spectrum analyzers", "Vector network analyzers", "Scalar network analyzers", "RF signal generators", "RF power meters",
          "Frequency counters", "Oscilloscopes", "Noise sources", "Tracking generators", "Directional couplers",
          "Measurement calibration", "RF connectors and cable handling"] }
      ]
    },
    {
      level: 3,
      name: "Advanced",
      focus: "RF amplifiers, filters, oscillators, mixers, antennas",
      objective: "Design and analyze active RF circuits and understand device-level behavior.",
      goal: "Design RF amplifiers, filters, mixers, oscillators, and basic antenna systems.",
      sections: [
        { no: 14, title: "RF Semiconductor Devices", items: [
          "RF diodes", "PIN diodes", "Schottky diodes", "Varactor diodes", "BJTs", "RF MOSFETs", "HEMTs", "GaAs transistors",
          "GaN transistors", "SiGe HBTs", "Semiconductor noise", "High-frequency transistor models", "Parasitic effects",
          "Transit frequency (fT)", "Maximum oscillation frequency (fmax)"] },
        { no: 15, title: "RF Amplifier Design", items: [
          "Amplifier classifications", "Small-signal amplifiers", "Low-noise amplifiers", "Driver amplifiers", "Power amplifiers",
          "Gain calculations", "Input matching", "Output matching", "Stability analysis", "Rollet stability factor",
          "Gain circles", "Noise circles", "Gain-bandwidth tradeoffs", "Amplifier compression", "Harmonic distortion",
          "Biasing", "Thermal design", "Broadband amplifiers", "Distributed amplifiers", "Multistage amplifiers"] },
        { no: 16, title: "Noise Engineering", items: [
          "Thermal noise", "Shot noise", "Flicker noise", "Device noise", "Noise figure", "Noise factor",
          "Equivalent noise temperature", "Cascaded noise figure", "Friis noise equation", "Minimum detectable signal",
          "Receiver sensitivity", "Noise bandwidth", "Noise matching", "Noise circles", "Noise measurement", "Noise optimization"] },
        { no: 17, title: "RF Nonlinearity", items: [
          "Nonlinear transfer functions", "Harmonic distortion", "Intermodulation distortion", "Second-order intercept point",
          "Third-order intercept point", "IIP2", "IIP3", "OIP3", "1 dB compression point", "Blocking", "Desensitization",
          "Cross modulation", "AM-AM distortion", "AM-PM distortion", "Memory effects", "Spectral regrowth", "Dynamic range"] },
        { no: 18, title: "RF Filter Design", items: [
          "Low-pass filters", "High-pass filters", "Band-pass filters", "Band-stop filters", "Butterworth filters",
          "Chebyshev filters", "Elliptic filters", "Bessel filters", "Coupled-resonator filters", "Distributed-element filters",
          "Microstrip filters", "Cavity filters", "SAW filters", "BAW filters", "Ceramic filters", "Dielectric resonator filters",
          "Tunable filters", "Filter synthesis", "Coupling matrices", "Filter sensitivity analysis"] },
        { no: 19, title: "RF Oscillator Design", items: [
          "Oscillator fundamentals", "Barkhausen criterion", "LC oscillators", "Hartley oscillators", "Colpitts oscillators",
          "Crystal oscillators", "Dielectric resonator oscillators", "Voltage-controlled oscillators", "Negative-resistance oscillators",
          "Oscillator startup", "Frequency stability", "Phase noise", "Frequency pulling", "Frequency pushing",
          "Injection locking", "Oscillator tuning", "Temperature compensation"] },
        { no: 20, title: "RF Mixer Design", items: [
          "Frequency conversion", "Upconversion", "Downconversion", "Heterodyne mixing", "Active mixers", "Passive mixers",
          "Single-balanced mixers", "Double-balanced mixers", "Gilbert-cell mixers", "Image-rejection mixers", "Conversion gain",
          "Conversion loss", "Mixer noise figure", "Local oscillator leakage", "Mixer linearity", "Mixer spurious products",
          "Harmonic mixers", "Subharmonic mixers"] },
        { no: 21, title: "Phase-Locked Loops", items: [
          "PLL architecture", "Phase detectors", "Phase-frequency detectors", "Charge pumps", "Loop filters",
          "Voltage-controlled oscillators", "Frequency dividers", "Integer-N PLLs", "Fractional-N PLLs", "PLL bandwidth",
          "Lock time", "Frequency settling", "Loop stability", "Reference spurs", "Phase noise transfer functions",
          "Sigma-delta fractional-N synthesis", "Clock jitter", "PLL noise optimization"] },
        { no: 22, title: "Antenna Fundamentals", items: [
          "Radiation mechanisms", "Antenna parameters", "Radiation patterns", "Antenna gain", "Directivity", "Efficiency",
          "Polarization", "Bandwidth", "Antenna impedance", "Dipole antennas", "Monopole antennas", "Loop antennas",
          "Patch antennas", "Helical antennas", "Yagi antennas", "Horn antennas", "Antenna matching", "Near-field and far-field regions"] }
      ]
    },
    {
      level: 4,
      name: "Expert",
      focus: "RF transceivers, wireless systems, microwave design, RF testing",
      objective: "Design complete RF communication chains and advanced microwave systems.",
      goal: "Design and characterize complete RF transmitters, receivers, and microwave subsystems.",
      sections: [
        { no: 23, title: "RF Receiver Architectures", items: [
          "Superheterodyne receivers", "Direct-conversion receivers", "Low-IF receivers", "Zero-IF receivers",
          "Image-rejection receivers", "Software-defined receivers", "Receiver gain distribution", "Receiver noise budgeting",
          "Receiver linearity budgeting", "Automatic gain control", "DC offset cancellation", "IQ imbalance correction",
          "Receiver spurious analysis", "Receiver blocking", "Sensitivity optimization", "Frequency planning"] },
        { no: 24, title: "RF Transmitter Architectures", items: [
          "Direct-conversion transmitters", "Heterodyne transmitters", "Polar transmitters", "Cartesian transmitters",
          "Digital transmitters", "RF DAC architectures", "Transmitter linearity", "Power control", "Spectral emission control",
          "Harmonic suppression", "LO leakage cancellation", "IQ calibration", "Transmitter modulation accuracy",
          "Efficiency optimization"] },
        { no: 25, title: "Wireless Communication Fundamentals", items: [
          "Analog modulation", "AM", "FM", "PM", "ASK", "FSK", "PSK", "QPSK", "QAM", "OFDM", "Spread-spectrum communication",
          "Channel coding", "Symbol synchronization", "Carrier recovery", "Equalization", "Digital modulation performance"] },
        { no: 26, title: "RF Link Budget Engineering", items: [
          "Transmitter output power", "Antenna gain", "Free-space path loss", "Cable loss", "Connector loss", "Receiver sensitivity",
          "Noise floor", "Fading margin", "Link margin", "Interference margin", "System noise temperature", "Received signal strength",
          "SNR", "SINR", "Link availability"] },
        { no: 27, title: "RF Propagation", items: [
          "Free-space propagation", "Ground reflection", "Multipath propagation", "Rayleigh fading", "Rician fading", "Doppler shift",
          "Shadow fading", "Atmospheric absorption", "Rain attenuation", "Diffraction", "Scattering", "Indoor propagation",
          "Outdoor propagation", "Urban propagation", "Channel modeling", "Path-loss models"] },
        { no: 28, title: "Advanced Microwave Engineering", items: [
          "Rectangular waveguides", "Circular waveguides", "Waveguide modes", "Waveguide dispersion", "Waveguide transitions",
          "Microwave resonators", "Cavity resonators", "Directional couplers", "Hybrid couplers", "Microwave power dividers",
          "Microwave circulators", "Isolators", "Ferrite devices", "Microwave phase shifters", "Microwave switches",
          "Microwave attenuators", "Microwave oscillators"] },
        { no: 29, title: "Advanced RF Measurements", items: [
          "Vector network analyzer calibration", "SOLT calibration", "TRL calibration", "De-embedding", "Port extension",
          "Time-domain gating", "Group-delay measurements", "Noise-figure measurements", "Phase-noise measurements",
          "Power compression measurements", "Harmonic measurements", "Intermodulation measurements", "EVM measurements",
          "ACPR/ACLR measurements", "Receiver sensitivity measurements", "Dynamic range measurements", "Modulation analysis",
          "Measurement uncertainty"] },
        { no: 30, title: "Electromagnetic Compatibility", items: [
          "EMI fundamentals", "EMC fundamentals", "Conducted emissions", "Radiated emissions", "Conducted susceptibility",
          "Radiated susceptibility", "Shielding effectiveness", "Grounding", "Filtering", "Common-mode noise",
          "Differential-mode noise", "PCB coupling", "Cable emissions", "RF immunity", "ESD", "EMC test procedures"] },
        { no: 31, title: "RF PCB Engineering", items: [
          "RF stackup design", "Controlled impedance", "Microstrip implementation", "Coplanar waveguide implementation",
          "Ground-plane design", "Via inductance", "Ground stitching", "RF isolation", "Shielding cans", "Return-current management",
          "Crosstalk reduction", "Component placement", "RF connectors", "Thermal considerations", "PCB material selection",
          "Dielectric loss", "Conductor loss", "Manufacturing tolerances"] }
      ]
    },
    {
      level: 5,
      name: "Professional",
      focus: "RFIC/MMIC design, advanced antennas, mmWave, optimization",
      objective: "Develop professional competence in RF integrated circuits, advanced antennas, microwave design, and wireless hardware.",
      goal: "Design professional RFIC, MMIC, wireless front-end, and advanced antenna subsystems.",
      sections: [
        { no: 32, title: "RF Integrated Circuit Design", items: [
          "CMOS RFIC technology", "SiGe RFIC technology", "GaAs MMIC technology", "GaN MMIC technology", "RF transistor modeling",
          "RF device layout", "On-chip inductors", "On-chip transformers", "On-chip capacitors", "RF parasitic extraction",
          "Substrate coupling", "RF noise modeling", "RF circuit simulation", "Electromagnetic co-simulation", "RFIC packaging",
          "RFIC testing", "Yield optimization"] },
        { no: 33, title: "Advanced Low-Noise Amplifiers", items: [
          "Common-source LNAs", "Common-gate LNAs", "Cascode LNAs", "Inductively degenerated LNAs", "Noise-canceling LNAs",
          "Wideband LNAs", "Variable-gain LNAs", "Differential LNAs", "Noise matching", "Gain matching", "Linearity optimization",
          "Input protection", "Power optimization", "Millimeter-wave LNAs", "LNA stability analysis"] },
        { no: 34, title: "Advanced Power Amplifiers", items: [
          "Class A amplifiers", "Class B amplifiers", "Class AB amplifiers", "Class C amplifiers", "Class D amplifiers",
          "Class E amplifiers", "Class F amplifiers", "Inverse Class F", "Doherty amplifiers", "Outphasing amplifiers",
          "Envelope tracking", "Load modulation", "Harmonic termination", "Load-pull techniques", "Source-pull techniques",
          "Digital predistortion", "PA memory effects", "Thermal modeling", "Efficiency optimization", "Linearity optimization"] },
        { no: 35, title: "Advanced Frequency Synthesis", items: [
          "Fractional-N synthesizers", "Sigma-delta modulation", "Spur cancellation", "Low-phase-noise PLLs", "Digital PLLs",
          "All-digital PLLs", "Injection-locked oscillators", "Multiplying delay-locked loops", "Frequency multiplication",
          "Frequency distribution", "Reference clock design", "Jitter optimization", "Phase noise optimization",
          "Frequency agility", "Multi-band synthesis"] },
        { no: 36, title: "Advanced Antenna Engineering", items: [
          "Antenna arrays", "Phased arrays", "Beamforming", "Beam steering", "Array factor", "Mutual coupling", "Array calibration",
          "Adaptive antennas", "Smart antennas", "MIMO antennas", "Massive MIMO", "Reconfigurable antennas",
          "Electrically small antennas", "Wideband antennas", "Ultra-wideband antennas", "Millimeter-wave antennas",
          "Antenna-in-package", "Antenna-on-chip", "Antenna measurement", "Antenna optimization"] },
        { no: 37, title: "RF Front-End Modules", items: [
          "Front-end module architecture", "Duplexers", "Diplexers", "Multiplexers", "RF switches", "LNAs", "Power amplifiers",
          "Antenna tuning", "Diversity switching", "Carrier aggregation", "Multi-band operation", "Front-end filtering",
          "RF shielding", "Thermal integration", "Package parasitics", "Front-end calibration"] },
        { no: 38, title: "Millimeter-Wave Engineering", items: [
          "Millimeter-wave propagation", "Semiconductor device limitations", "MmWave amplifiers", "MmWave mixers",
          "MmWave oscillators", "MmWave PLLs", "MmWave phase shifters", "Beamforming ICs", "MmWave antennas",
          "Antenna-in-package", "MmWave interconnects", "MmWave packaging", "MmWave measurement", "MmWave calibration",
          "System integration"] },
        { no: 39, title: "RF Simulation and Design Automation", items: [
          "SPICE", "Harmonic balance simulation", "Periodic steady-state analysis", "Periodic noise analysis", "Load-pull simulation",
          "Source-pull simulation", "S-parameter simulation", "EM simulation", "Finite-element analysis", "Method of moments",
          "FDTD", "Circuit-EM co-simulation", "Parametric optimization", "Monte Carlo analysis", "Statistical yield analysis",
          "PVT analysis"] },
        { no: 40, title: "Advanced RF Systems", items: [
          "Cellular RF systems", "Wi-Fi radio design", "Bluetooth RF design", "Satellite RF systems", "GNSS receivers",
          "Radar systems", "Software-defined radio", "Cognitive radio", "Full-duplex radios", "Massive MIMO",
          "Distributed antenna systems", "RF sensing", "RF localization", "High-reliability wireless links",
          "RF interference mitigation"] }
      ]
    },
    {
      level: 6,
      name: "Research / Architect",
      focus: "Advanced electromagnetics, RF semiconductor physics, system architecture, research",
      objective: "Achieve deep expertise in RF semiconductor physics, electromagnetic theory, advanced architectures, optimization, and research-level engineering.",
      goal: "Derive and apply advanced electromagnetic models, develop RFIC and MMIC architectures, and conduct original RF research.",
      sections: [
        { no: 41, title: "Advanced Electromagnetic Field Theory", items: [
          "Maxwell's equations in differential form", "Maxwell's equations in integral form", "Electromagnetic boundary conditions",
          "Vector potentials", "Scalar potentials", "Green's functions", "Dyadic Green's functions", "Electromagnetic reciprocity",
          "Electromagnetic duality", "Waveguide eigenvalue problems", "Mode orthogonality", "Electromagnetic field singularities",
          "Complex propagation constants", "Guided-wave dispersion", "Anisotropic media", "Nonlinear electromagnetic media",
          "Time-varying electromagnetic media", "Electromagnetic inverse problems", "Computational electromagnetic theory",
          "Advanced electromagnetic optimization"] },
        { no: 42, title: "Advanced RF Semiconductor Physics", items: [
          "Carrier transport", "High-field transport", "Velocity saturation", "Hot-carrier effects", "Short-channel effects",
          "Quantum confinement", "Semiconductor heterojunctions", "Two-dimensional electron gases", "HEMT physics", "GaN device physics",
          "SiGe device physics", "RF CMOS scaling", "Transistor noise mechanisms", "Nonlinear device modeling", "Charge-based modeling",
          "Compact models", "Device self-heating", "Breakdown behavior", "RF reliability mechanisms", "Semiconductor process variation"] },
        { no: 43, title: "Advanced RFIC and MMIC Architecture", items: [
          "Complete RF transceiver chip architecture", "Multi-band RFIC design", "Wideband RFIC architectures", "Highly integrated radios",
          "Mixed-signal RFIC co-design", "Noise-cancellation architectures", "Feedforward linearization", "Feedback linearization",
          "Calibration-aware architectures", "Digitally assisted RF circuits", "Self-calibrating transceivers", "Reconfigurable RFICs",
          "Ultra-low-power RFICs", "RFIC floorplanning", "Substrate isolation", "On-chip electromagnetic coupling",
          "Design for manufacturability", "RFIC yield modeling", "Reliability-aware RFIC design", "RFIC architectural optimization"] },
        { no: 44, title: "Advanced Power Amplifier Physics and Design", items: [
          "Nonlinear transistor behavior", "Large-signal device modeling", "Harmonic balance theory", "Nonlinear load-line analysis",
          "Harmonic impedance engineering", "Continuous-mode power amplifiers", "Advanced Doherty architectures",
          "Multi-way Doherty architectures", "Load-modulated balanced amplifiers", "Broadband power amplifiers",
          "Envelope tracking architecture", "Digital predistortion algorithms", "Volterra-series behavioral models",
          "Memory polynomial models", "Thermal memory effects", "Electrical memory effects", "Stability under nonlinear operation",
          "Efficiency-linearity tradeoffs", "Wideband PA optimization", "PA co-design with digital baseband"] },
        { no: 45, title: "Advanced Phase Noise and Frequency Synthesis", items: [
          "Oscillator phase noise theory", "Leeson's model", "Noise upconversion", "Flicker noise conversion", "AM-to-PM conversion",
          "Impulse sensitivity functions", "Phase noise in LC oscillators", "Phase noise in ring oscillators",
          "PLL noise transfer functions", "Charge-pump noise", "Divider noise", "Reference noise", "Fractional-N quantization noise",
          "Sigma-delta noise shaping", "Fractional spurs", "Deterministic jitter", "Random jitter", "Integrated phase noise",
          "Low-jitter clocks", "Frequency synthesis optimization"] },
        { no: 46, title: "Advanced Antenna and Array Theory", items: [
          "Aperture theory", "Integral-equation methods", "Array synthesis", "Nonuniform antenna arrays", "Sparse arrays",
          "Conformal arrays", "Mutual coupling compensation", "Active impedance", "Embedded element patterns", "Array scan blindness",
          "Grating lobes", "Wideband beamforming", "True-time-delay arrays", "Hybrid beamforming", "Digital beamforming",
          "Adaptive beamforming", "Array calibration", "Antenna-array optimization", "Antenna-in-package co-design",
          "Large-scale array architectures"] },
        { no: 47, title: "Computational Electromagnetics", items: [
          "Method of moments", "Finite-element method", "Finite-difference time-domain method", "Finite integration technique",
          "Boundary-element methods", "Integral-equation solvers", "Eigenmode solvers", "Frequency-domain solvers",
          "Time-domain solvers", "Mesh generation", "Adaptive mesh refinement", "Numerical dispersion",
          "Perfectly matched layers", "Open-boundary modeling", "Port excitation modeling", "Multiphysics simulation",
          "EM-thermal co-simulation", "EM-circuit co-simulation", "Model-order reduction", "High-performance computational EM"] },
        { no: 48, title: "Advanced RF Measurement Science", items: [
          "Scattering-parameter metrology", "Vector error correction", "Calibration standards", "Advanced TRL calibration",
          "Multiline TRL", "Calibration uncertainty", "Measurement traceability", "On-wafer RF probing", "Probe-pad de-embedding",
          "Fixture de-embedding", "Nonlinear vector network analysis", "X-parameter measurements", "Load-pull characterization",
          "Noise parameter extraction", "Phase noise characterization", "Large-signal device characterization",
          "Pulsed RF measurements", "Time-domain waveform reconstruction", "Measurement repeatability", "Automated RF characterization"] },
        { no: 49, title: "RF System-Level Optimization", items: [
          "Complete transceiver budgeting", "Gain distribution optimization", "Noise-linearity tradeoffs",
          "Receiver sensitivity optimization", "Blocking analysis", "Intermodulation budgeting", "Spur planning", "Frequency planning",
          "ADC dynamic range", "DAC dynamic range", "Clock jitter requirements", "RF/baseband co-design", "Calibration algorithms",
          "Digital impairment compensation", "System simulation", "Statistical performance modeling", "RF power optimization",
          "Thermal constraints", "Reliability constraints", "Multi-objective optimization"] },
        { no: 50, title: "RF Reliability and Failure Physics", items: [
          "Semiconductor aging", "Hot-carrier degradation", "Bias temperature instability", "Electromigration", "Dielectric breakdown",
          "Thermal cycling", "RF power cycling", "Packaging stress", "Moisture effects", "High-power breakdown", "ESD robustness",
          "RF latch-up considerations", "Component derating", "Reliability acceleration models", "Failure analysis", "Design margins",
          "Lifetime estimation", "Statistical reliability", "Reliability verification", "Field failure diagnostics"] },
        { no: 51, title: "Advanced Terahertz Engineering", items: [
          "Terahertz electromagnetic theory", "Terahertz propagation", "Terahertz material properties", "Terahertz semiconductor devices",
          "Terahertz oscillators", "Frequency multipliers", "Terahertz mixers", "Terahertz detectors", "Terahertz antennas",
          "Terahertz waveguides", "Terahertz packaging", "Terahertz measurement", "Terahertz imaging", "Terahertz spectroscopy",
          "Terahertz communication", "Terahertz integrated circuits", "Terahertz system architectures", "Terahertz calibration",
          "Terahertz computational modeling", "Terahertz research challenges"] },
        { no: 52, title: "Emerging RF Technologies", items: [
          "Reconfigurable intelligent surfaces", "Metamaterials", "Metasurfaces", "RF photonics", "Microwave photonics",
          "Photonic RF filters", "Optical beamforming", "Integrated sensing and communications", "Joint radar-communication systems",
          "Ultra-massive MIMO", "Cell-free massive MIMO", "AI-assisted RF design", "Machine-learning-based calibration", "RF digital twins",
          "Self-healing RF systems", "Quantum microwave devices", "Superconducting microwave circuits", "Cryogenic RF electronics",
          "Space-qualified RF systems", "Next-generation wireless architectures"] },
        { no: 53, title: "RF Engineering Research Methods", items: [
          "RF research problem formulation", "Analytical model development", "Mathematical derivation", "Hypothesis testing",
          "Experimental design", "Circuit simulation", "Electromagnetic simulation", "Multiphysics simulation", "Prototype development",
          "Measurement uncertainty", "Model validation", "Simulation-to-measurement correlation", "Statistical analysis",
          "Parameter sensitivity", "Design-space exploration", "Optimization algorithms", "Reproducible experiments",
          "Research documentation", "Technical paper analysis", "Research contribution evaluation"] },
        { no: 54, title: "RF Safety, Standards, and Regulatory Engineering", items: [
          "RF exposure", "Specific absorption rate", "Maximum permissible exposure", "RF power density",
          "Electromagnetic environment assessment", "Spectrum allocation", "Spectrum coexistence", "Emission masks",
          "Spurious emission limits", "Adjacent-channel interference", "EMC standards", "Equipment authorization",
          "Regional certification", "Antenna compliance", "Safety interlocks", "Laboratory RF safety",
          "Product compliance planning", "Regulatory test documentation"] }
      ]
    }
  ],

  supplementary: [
    { no: 55, title: "Advanced RF Digital Signal Processing", levels: "3–6", priority: "Critical", items: [
      "Complex baseband representations", "IQ signal processing", "Analytic signals and Hilbert transforms", "Digital filtering",
      "FIR and IIR architectures", "Polyphase filter banks", "Digital upconversion", "Digital downconversion",
      "Numerically controlled oscillators", "Direct digital synthesis", "Multirate signal processing", "Decimation and interpolation",
      "Carrier frequency offset correction", "Carrier phase recovery", "Timing recovery", "Adaptive equalization",
      "Digital predistortion", "Crest factor reduction", "IQ imbalance compensation", "Fixed-point implementation",
      "FPGA-based DSP", "Real-time DSP optimization"] },
    { no: 56, title: "Software-Defined Radio Architecture", levels: "3–6", priority: "Critical", items: [
      "SDR fundamentals", "RF front-end architecture", "Direct-sampling receivers", "Superheterodyne SDR", "Zero-IF SDR",
      "Digital intermediate frequencies", "IQ sample streaming", "Software-based modulation", "Software-based demodulation",
      "GNU Radio architecture", "FPGA-based SDR", "FPGA-to-processor interfaces", "Real-time data pipelines", "Buffering and latency",
      "Synchronization", "Multi-channel SDR", "Remote radio architectures", "SDR calibration", "SDR performance benchmarking",
      "SDR security and isolation"] },
    { no: 57, title: "RF ADC and DAC Engineering", levels: "4–6", priority: "Critical", items: [
      "Sampling theorem", "Aliasing and anti-aliasing", "Undersampling", "Bandpass sampling", "ADC architectures", "Flash ADCs",
      "Pipeline ADCs", "SAR ADCs", "Sigma-delta ADCs", "RF-sampling ADCs", "DAC architectures", "RF DACs", "Quantization noise",
      "Effective number of bits", "Spurious-free dynamic range", "Aperture jitter", "Clock phase noise",
      "Interleaved ADC calibration", "Converter linearity", "ADC/DAC RF interface design"] },
    { no: 58, title: "Advanced Radar Engineering", levels: "4–6", priority: "High", items: [
      "Radar range equations", "Radar cross section", "Pulsed radar", "Continuous-wave radar", "FMCW radar", "Pulse compression",
      "Matched filtering", "Range-Doppler processing", "Doppler estimation", "Clutter suppression",
      "Constant false-alarm-rate detection", "Radar tracking", "Multiple-target detection", "MIMO radar", "Phased-array radar",
      "Synthetic aperture radar", "Automotive radar", "Weather radar", "Radar calibration", "Radar signal processing"] },
    { no: 59, title: "Advanced RF and Microwave Filter Synthesis", levels: "4–6", priority: "Critical", items: [
      "Insertion-loss synthesis", "Image-parameter methods", "Prototype low-pass filters", "Frequency transformations",
      "Coupling-matrix synthesis", "Cross-coupled filters", "Transmission zeros", "Generalized Chebyshev responses",
      "Quasi-elliptic filters", "Dual-mode resonators", "Multimode resonators", "Combline filters", "Interdigital filters",
      "Hairpin filters", "Cavity filters", "Waveguide filters", "Dielectric resonator filters", "Diplexers", "Triplexers",
      "Multiplexers", "Reconfigurable filters", "Filter tuning and sensitivity", "Multipaction and power handling"] },
    { no: 60, title: "Acoustic-Wave RF Devices", levels: "4–6", priority: "High", items: [
      "Piezoelectric theory", "Surface acoustic waves", "Bulk acoustic waves", "SAW resonators", "SAW filters", "BAW resonators",
      "FBAR technology", "Solidly mounted resonators", "Acoustic filter synthesis", "Electromechanical coupling",
      "Temperature compensation", "Acoustic loss mechanisms", "Parasitic modes", "Acoustic impedance", "RF power handling",
      "Device reliability", "Acoustic multiphysics simulation", "Manufacturing variation", "Filter packaging",
      "Acoustic-device characterization"] },
    { no: 61, title: "RF MEMS", levels: "5–6", priority: "High", items: [
      "Electrostatic actuation", "MEMS switches", "Tunable capacitors", "MEMS resonators", "Pull-in voltage",
      "Contact reliability", "Stiction", "Packaging"] },
    { no: 62, title: "RF Packaging and Heterogeneous Integration", levels: "4–6", priority: "Critical", items: [
      "Flip-chip", "Wire bonds", "Wafer-level packaging", "Fan-out packaging", "SiP", "Chiplets", "Antenna-in-package",
      "Interposers", "Thermal interfaces"] },
    { no: 63, title: "RF Materials and Dielectric Characterization", levels: "4–6", priority: "High", items: [
      "Complex permittivity", "Permeability", "Loss tangent", "Dielectric dispersion", "Conductor roughness",
      "Substrate characterization", "Magnetic materials"] },
    { no: 64, title: "Passive Intermodulation (PIM)", levels: "4–6", priority: "Critical", items: [
      "Nonlinear contacts", "Material interfaces", "Connector defects", "PIM measurement", "PIM mitigation",
      "Environmental sensitivity"] },
    { no: 65, title: "RF Switches, Duplexers, and Multiplexers", levels: "3–6", priority: "High", items: [
      "PIN-diode switches", "FET switches", "SOI switches", "Insertion loss", "Isolation", "Power handling", "Switching speed"] },
    { no: 66, title: "RF Detection, Rectification, and Envelope Circuits", levels: "3–6", priority: "High", items: [
      "Envelope detectors", "Logarithmic detectors", "RMS detectors", "Power detectors", "RF rectifiers", "Detector calibration"] },
    { no: 67, title: "Wireless Power Transfer and Energy Harvesting", levels: "4–6", priority: "High", items: [
      "Inductive coupling", "Resonant coupling", "Rectennas", "RF energy harvesting", "Impedance optimization",
      "Conversion efficiency"] },
    { no: 68, title: "RFID, NFC, and Backscatter Communication", levels: "3–6", priority: "High", items: [
      "Tag architectures", "Load modulation", "Backscatter link budgets", "Readers", "Anti-collision", "Passive sensors"] },
    { no: 69, title: "Advanced RF Channel Modeling", levels: "4–6", priority: "High", items: [
      "Statistical propagation models", "Geometry-based channel models", "Ray tracing", "Channel impulse response", "Delay spread",
      "Coherence bandwidth", "Coherence time", "Doppler spectrum", "Spatial correlation", "Directional channel models",
      "Millimeter-wave propagation models", "Material penetration losses", "Human-body blockage", "Dynamic obstruction modeling",
      "Channel sounding", "Channel model validation"] },
    { no: 70, title: "Advanced MIMO Engineering", levels: "4–6", priority: "Critical", items: [
      "MIMO channel matrices", "Spatial multiplexing", "Spatial diversity", "Beamforming mathematics", "Singular value decomposition",
      "Channel-state information", "Channel estimation", "Pilot design", "Zero-forcing receivers", "MMSE receivers",
      "Maximum-likelihood detection", "Hybrid beamforming", "Multiuser MIMO", "Massive MIMO calibration", "Channel reciprocity",
      "Reciprocity calibration", "RF impairments in MIMO", "Distributed MIMO", "MIMO performance evaluation", "MIMO hardware architecture"] },
    { no: 71, title: "Satellite and Aerospace RF", levels: "4–6", priority: "High", items: [
      "Satellite link budgets", "Ground-station RF architecture", "Satellite transponders", "Frequency conversion",
      "Doppler compensation", "Antenna pointing", "Tracking systems", "Propagation impairments", "High-reliability RF hardware",
      "Radiation effects", "Thermal design", "Space-qualified components", "RF redundancy", "Satellite RF testing"] },
    { no: 72, title: "Microwave Photonics", levels: "5–6", priority: "High", items: [
      "RF-over-fiber fundamentals", "Electro-optic modulation", "Photonic frequency conversion", "Microwave photonic filters",
      "Optical true-time delay", "Photonic beamforming", "Optical heterodyning", "Photonic oscillators", "Integrated photonics",
      "RF-photonic system noise", "Link gain", "Link dynamic range", "Photonic signal processing", "RF-photonic integration"] },
    { no: 73, title: "RF Manufacturing Test and Design for Testability", levels: "5–6", priority: "Critical", items: [
      "RF design for testability", "Built-in self-test", "On-chip RF sensors", "Loopback testing", "Production RF calibration",
      "Semiconductor automatic test equipment", "Wafer-level testing", "Known-good-die screening", "Package-level testing",
      "RF test fixtures", "Test coverage", "Test time reduction", "Statistical process control", "Production yield analysis",
      "RF binning", "Test correlation", "Failure analysis", "Reliability screening"] },
    { no: 74, title: "Over-the-Air (OTA) Testing", levels: "4–6", priority: "Critical", items: [
      "Anechoic chambers", "Reverberation chambers", "Compact antenna test ranges", "Near-field antenna scanning",
      "Far-field measurements", "Near-field-to-far-field transformations", "Total radiated power", "Total isotropic sensitivity",
      "Beam pattern measurements", "Beam steering accuracy", "Radiation efficiency", "Antenna diversity performance",
      "MIMO OTA testing", "Active antenna testing", "Chamber calibration", "Measurement uncertainty",
      "Radiated spurious emissions", "Automated OTA testing"] },
    { no: 75, title: "Advanced RF Calibration and Metrology", levels: "5–6", priority: "Critical", items: [
      "Measurement traceability", "Calibration reference planes", "Vector error models", "Multiline TRL calibration",
      "On-wafer calibration", "Waveguide calibration", "Probe characterization", "Measurement uncertainty budgets",
      "Noise parameter extraction", "High-power RF measurements", "Pulsed RF characterization", "Large-signal network analysis",
      "Differential S-parameter measurement", "De-embedding uncertainty", "Instrument drift", "Calibration verification",
      "Interlaboratory comparisons", "Automated calibration"] },
    { no: 76, title: "RF Coexistence and Interference Engineering", levels: "4–6", priority: "High", items: [
      "Co-channel interference", "Adjacent-channel interference", "Receiver blocking", "Intermodulation interference",
      "Transmitter leakage", "Harmonic interference", "Self-interference", "Antenna isolation", "Multi-radio coexistence",
      "Desensitization", "RF front-end coexistence", "Interference cancellation", "Adaptive filtering", "Spectrum monitoring",
      "Interference budgeting", "Coexistence validation"] },
    { no: 77, title: "RF Thermal and Multiphysics Engineering", levels: "5–6", priority: "High", items: [
      "Electrothermal simulation", "Semiconductor self-heating", "Thermal resistance networks", "Thermal impedance",
      "Junction-temperature estimation", "Temperature-dependent RF parameters", "Thermal runaway", "Heat spreading",
      "Packaging thermal design", "Temperature-dependent matching", "Thermal effects on phase noise", "Thermomechanical stress",
      "Thermal cycling", "RF power derating", "Coupled EM-thermal simulations", "Thermal reliability testing"] },
    { no: 78, title: "RF Hardware Security", levels: "5–6", priority: "Medium", items: [
      "RF fingerprints", "Device identification", "Physical-layer authentication", "RF impairment signatures",
      "Transmitter identification", "Signal anomaly detection", "RF side-channel analysis", "Defensive interference detection",
      "Secure RF hardware architecture", "RF tamper detection", "Security-oriented signal processing", "Hardware trust assessment"] },
    { no: 79, title: "Biomedical RF and Microwave Applications", levels: "5–6", priority: "Specialized", items: [
      "RF tissue properties", "Biological dielectric characterization", "RF exposure modeling", "Specific absorption rate",
      "Microwave imaging", "Biomedical radar sensing", "RF implant telemetry", "Wireless powering of implants", "Wearable RF sensors",
      "Microwave biosensors", "Noninvasive sensing", "Medical device EMC", "Patient safety considerations",
      "Biomedical antenna design", "RF system verification"] }
  ],

  levelOverview: [
    { level: 1, expertise: "Foundation", focus: "RF fundamentals, circuits, signals, electromagnetic theory" },
    { level: 2, expertise: "Intermediate", focus: "Transmission lines, impedance matching, S-parameters, RF components" },
    { level: 3, expertise: "Advanced", focus: "RF amplifiers, filters, oscillators, mixers, antennas" },
    { level: 4, expertise: "Expert", focus: "RF transceivers, wireless systems, microwave design, RF testing" },
    { level: 5, expertise: "Professional", focus: "RFIC/MMIC design, advanced antennas, mmWave, optimization" },
    { level: 6, expertise: "Research / Architect", focus: "Advanced electromagnetics, RF semiconductor physics, system architecture, cutting-edge research" }
  ],

  specializations: [
    { area: "RF Circuit Design", sections: "9–21, 32–35, 42–45" },
    { area: "RFIC / MMIC Design", sections: "14–21, 32–35, 42–45, 50" },
    { area: "Microwave Engineering", sections: "7–12, 28, 38, 41, 47" },
    { area: "Antenna Engineering", sections: "5, 22, 27, 36, 46–47" },
    { area: "Wireless Systems", sections: "23–27, 40, 49, 52" },
    { area: "RF Measurements", sections: "13, 29, 48" },
    { area: "RF Signal Integrity / PCB", sections: "7–12, 30–31, 41, 47" },
    { area: "Radar and RF Sensing", sections: "22, 27–29, 36, 40, 46–49" },
    { area: "Terahertz Engineering", sections: "38, 41–42, 47, 51–52" },
    { area: "RF Research", sections: "41–54" }
  ],

  projects: [
    { project: "Design a low-noise amplifier", skills: "RFIC, noise, matching" },
    { project: "Design a 2.4 GHz RF front end", skills: "RF circuits, filtering" },
    { project: "Design a microwave band-pass filter", skills: "Filter synthesis, EM simulation" },
    { project: "Build a VCO and PLL model", skills: "Oscillators, control, phase noise" },
    { project: "Model a CMOS RF mixer", skills: "Nonlinearity, frequency conversion" },
    { project: "Design a microstrip antenna", skills: "Antennas, EM modeling" },
    { project: "Simulate a phased antenna array", skills: "Array theory, beamforming" },
    { project: "Characterize an RF amplifier using a VNA", skills: "S-parameters, calibration" },
    { project: "Develop a receiver link budget", skills: "RF system architecture" },
    { project: "Simulate a complete RF transceiver", skills: "RF/baseband integration" },
    { project: "Perform RF PCB signal-integrity analysis", skills: "Transmission lines, EM" },
    { project: "Characterize PA compression and linearity", skills: "Large-signal RF measurements" },
    { project: "Design an integrated RF front end", skills: "RFIC architecture" },
    { project: "Develop an automated RF measurement system", skills: "Instrumentation, software" },
    { project: "Perform EM-circuit co-simulation", skills: "Computational electromagnetics" }
  ],

  references: [
    { name: "IEEE Microwave Theory and Technology Society", use: "Professional research across RF, microwave, and terahertz engineering", url: "https://www.mtts.org/" },
    { name: "IEEE Transactions on Microwave Theory and Techniques", use: "Subject areas for identifying advanced research directions", url: "https://ieeexplore.ieee.org/xpl/RecentIssue.jsp?punumber=22" },
    { name: "Keysight S-Parameter Design", use: "Network analysis, impedance matching, stability, amplifier design", url: "https://www.keysight.com/" },
    { name: "Rohde & Schwarz RF Engineering Essentials", use: "Foundational RF concepts and measurement methods", url: "https://www.rohde-schwarz.com/" },
    { name: "Cadence RF Electronics: Design and Simulation", use: "RF circuit analysis, simulation, filters, mixers, oscillators, amplifiers", url: "https://www.cadence.com/" }
  ],

  targets: [
    "Derive and apply advanced electromagnetic models.",
    "Design RF and microwave circuits from specifications.",
    "Analyze noise, nonlinearities, stability, and phase noise.",
    "Develop RFIC and MMIC architectures.",
    "Model antennas, propagation, and electromagnetic coupling.",
    "Perform accurate RF measurements and calibration.",
    "Use circuit, electromagnetic, and multiphysics simulation tools.",
    "Design and optimize complete transceiver systems.",
    "Evaluate reliability, manufacturability, and compliance.",
    "Conduct original RF engineering research."
  ],

  compliance: "For products marketed in the United States, FCC equipment authorization and applicable technical requirements are essential considerations. International spectrum management is governed through the ITU Radio Regulations."
};
