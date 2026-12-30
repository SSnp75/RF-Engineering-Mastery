// Detailed notes for individual topics. Keys are "section.index", where index starts at 1
// in the order the topic appears in roadmap-data.js (for example "1.3" is the third topic
// of section 1). Topics without an entry show a placeholder on their detail page.
//
// Fields:
//   summary  - one or two sentences defining the topic
//   points   - key ideas (array of strings)
//   formula  - optional, plain-text equation(s) (array of strings)
//   example  - optional worked example (string)
const TOPIC_DETAILS = {
  "1.1": {
    summary: "RF engineering designs circuits and systems that generate, transmit, receive, and process signals at radio frequencies, roughly 3 kHz to 300 GHz.",
    points: [
      "At RF, wire lengths and component sizes become a meaningful fraction of a wavelength, so parasitic effects and transmission-line behavior matter.",
      "Ordinary low-frequency circuit assumptions (ideal wires, lumped components) stop being accurate as frequency rises.",
      "The work spans circuit design, electromagnetics, measurement, and system design.",
    ],
  },
  "1.2": {
    summary: "The RF spectrum is divided into named bands. Radio regulators allocate these bands to services, and engineering practice uses several different band naming schemes.",
    points: [
      "ITU band names: VHF 30–300 MHz, UHF 300 MHz–3 GHz, SHF 3–30 GHz, EHF 30–300 GHz.",
      "IEEE radar letter bands: L 1–2 GHz, S 2–4 GHz, C 4–8 GHz, X 8–12 GHz, Ku 12–18 GHz, K 18–27 GHz, Ka 27–40 GHz, V 40–75 GHz, W 75–110 GHz.",
      "Common unlicensed bands: 2.4 GHz and 5 GHz (Wi-Fi, Bluetooth), and 900 MHz (ISM).",
      "Spectrum allocation is set by national regulators (FCC in the US) and the ITU Radio Regulations internationally.",
    ],
  },
  "1.3": {
    summary: "RF and microwave engineering overlap. The boundary is a convention, not a physical change. Microwave work usually means frequencies high enough that waveguides, distributed elements, and full electromagnetic analysis are the normal tools.",
    points: [
      "Microwave is commonly taken as roughly 300 MHz to 300 GHz, although some texts start at 1 GHz.",
      "At microwave frequencies, lumped-element models break down, so designers rely on transmission lines, S-parameters, and EM simulation.",
    ],
  },
  "1.4": {
    summary: "Millimeter-wave (mmWave) engineering covers roughly 30 to 300 GHz, where free-space wavelengths are 1 to 10 mm.",
    points: [
      "Path loss increases with frequency, so mmWave links usually need high-gain antennas or beamforming.",
      "Atmospheric absorption is significant in some bands, for example near 60 GHz from oxygen.",
      "Circuits and packages get very small. Antennas are often built into the package or onto the chip.",
      "Device limits, such as transit frequency, set the practical gain and noise of active circuits.",
    ],
  },
  "1.5": {
    summary: "RF technology appears in many systems. Each application sets its own frequency, power, range, and linearity requirements.",
    points: [
      "Communications: cellular (4G/LTE, 5G NR), Wi-Fi, Bluetooth, satellite links.",
      "Navigation and timing: GNSS receivers such as GPS and Galileo.",
      "Sensing: radar for automotive safety, weather, and aviation.",
      "Industrial and consumer: RFID tags, microwave ovens (2.45 GHz), garage door openers, remote keyless entry.",
      "Medical and scientific: MRI front ends, microwave imaging, radio astronomy.",
    ],
  },
  "1.6": {
    summary: "An analog RF system processes the signal continuously in amplifiers, mixers, and filters. A digital RF system converts the signal to digital form early, so more of the processing happens in software or logic.",
    points: [
      "Analog RF gives low power and high performance at high frequencies, and it is still the common choice for front ends.",
      "Digital RF gives flexibility, calibration, and reconfigurability, but it needs fast, accurate data converters.",
      "Most practical radios mix both: analog front end, with digital filtering, correction, and demodulation.",
    ],
  },
  "1.7": {
    summary: "Narrowband and broadband describe a system's bandwidth compared to its center frequency. The comparison uses fractional bandwidth, not absolute bandwidth.",
    points: [
      "Fractional bandwidth is the signal or device bandwidth divided by the center frequency.",
      "Narrowband designs (commonly under about 1%) are easy to match and filter. Wideband designs need broadband matching and often more power and noise.",
      "The FCC defines ultra-wideband (UWB) as signals with at least 500 MHz of bandwidth, or 20% fractional bandwidth.",
    ],
    formula: ["Fractional bandwidth = BW / f_center"],
    example: "An 80 MHz wide channel centered at 2.4 GHz has a fractional bandwidth of 80 / 2400 = 3.3%, which is narrowband.",
  },
  "1.8": {
    summary: "Continuous-wave (CW) signals transmit constantly. Pulsed RF transmits short bursts, which lets radar measure range and lets some systems save average power.",
    points: [
      "Duty cycle is the fraction of time the transmitter is on.",
      "For a fixed average power, peak power rises as duty cycle falls. Peak-power limits can therefore set a pulsed design.",
      "Pulse width sets range resolution in radar. Shorter pulses give finer resolution but need more bandwidth.",
    ],
    formula: ["Duty cycle D = tau x PRF", "Peak power = Average power / D"],
    example: "A radar with 1 microsecond pulses and a 1 kHz pulse repetition frequency has D = 0.001. A 1 W average power means a peak power of 1 kW.",
  },
  "1.9": {
    summary: "RF signal generation creates a stable carrier at the target frequency, adds modulation, and raises the signal to the required output power.",
    points: [
      "A stable oscillator (LC, crystal, or VCO) produces the carrier. Phase-locked loops set and stabilize the frequency.",
      "The modulator imposes data on the carrier, and an upconverter moves it to the transmit frequency if needed.",
      "A power amplifier raises the power level. Filters after the amplifier suppress harmonics and spurs.",
    ],
  },
  "1.10": {
    summary: "RF signal reception picks up a weak signal from the antenna, amplifies it with low added noise, selects the wanted channel, converts it to a lower frequency, and digitizes or demodulates it.",
    points: [
      "Typical chain: antenna, filter, low-noise amplifier (LNA), mixer with local oscillator, intermediate-frequency (IF) or baseband filter, then ADC or demodulator.",
      "The key receiver performance measures are sensitivity (weakest usable signal), selectivity (rejection of nearby channels), and dynamic range (strongest-to-weakest signal range handled).",
    ],
  },
  "1.11": {
    summary: "Frequency, wavelength, and propagation velocity are linked. A wave's wavelength equals its velocity divided by its frequency. In a material, velocity is lower than the speed of light, so the wavelength is shorter.",
    points: [
      "In free space the velocity is the speed of light, c.",
      "In a non-magnetic dielectric, velocity falls by the square root of the relative permittivity.",
      "Wavelength determines antenna size, transmission-line length, and where distributed-circuit effects begin.",
    ],
    formula: ["lambda = v / f", "Free space: lambda = c / f, with c = 3 x 10^8 m/s", "Dielectric: v = c / sqrt(eps_r)"],
    example: "At 2.4 GHz in free space, lambda = 3e8 / 2.4e9 = 0.125 m (12.5 cm). On FR-4 PCB material (eps_r about 4.3), the wavelength is about 0.125 / sqrt(4.3), or 6 cm.",
  },
  "1.12": {
    summary: "A block diagram shows the main functional stages of a transmitter or receiver and how the signal flows between them. Designers use it to allocate gain, noise, and linearity across the chain.",
    points: [
      "Transmitter (typical): baseband DAC, upconverter with local oscillator, driver and power amplifier, filter, antenna.",
      "Receiver (typical superheterodyne): antenna, preselect filter, LNA, mixer, IF filter and amplifier, ADC or demodulator.",
      "Duplexers or T/R switches share one antenna between transmit and receive paths.",
    ],
  },
  "2.1": {
    summary: "A complex number has a real part and an imaginary part, written as a + jb with j = sqrt(-1). RF engineers use complex numbers to represent sinusoids, impedances, and phase.",
    points: [
      "Rectangular form: z = a + jb, where a is the real part and b is the imaginary part.",
      "Polar form: z = r at angle theta, where r = sqrt(a^2 + b^2) and theta = atan2(b, a).",
      "Converting back: a = r cos(theta) and b = r sin(theta).",
      "Multiplying complex numbers multiplies their magnitudes and adds their angles. Dividing divides magnitudes and subtracts angles.",
      "The complex conjugate of a + jb is a - jb. Multiplying z by its conjugate gives |z|^2, a real number.",
    ],
    formula: [
      "z = a + jb",
      "r = sqrt(a^2 + b^2), theta = atan2(b, a)",
      "a = r cos(theta), b = r sin(theta)",
    ],
    example: "z = 3 + j4. r = sqrt(9 + 16) = 5 and theta = atan(4/3) = 53.13 degrees, so z = 5 at 53.13 degrees.",
  },
  "2.2": {
    summary: "A phasor is a complex number that stores the amplitude and phase of a sinusoid at one fixed frequency. Phasors turn sinusoidal steady-state analysis into algebra.",
    points: [
      "A sinusoid v(t) = Vm cos(omega t + phi) maps to the phasor V = Vm at angle phi, using peak amplitude. RMS phasors, common in power work, are scaled by 1/sqrt(2).",
      "The frequency is not stored in the phasor. Every term in a linear circuit is assumed to have the same frequency.",
      "Differentiation becomes multiplication by j omega, and integration becomes division by j omega.",
      "Phasors let AC circuits be solved with the same methods as DC circuits, using complex impedances.",
    ],
    formula: [
      "v(t) = Vm cos(omega t + phi) maps to V = Vm at angle phi",
      "d/dt maps to multiplying by j omega",
      "integral of dt maps to dividing by j omega",
    ],
    example: "v(t) = 10 cos(omega t + 30 degrees) maps to V = 10 at 30 degrees. At 1 kHz (omega = 6283 rad/s), the derivative has phasor j omega V = 62830 at 120 degrees.",
  },
  "2.3": {
    summary: "Euler's formula states that e^(j theta) = cos(theta) + j sin(theta). It links exponentials to sinusoids and is the basis of complex phasor notation.",
    points: [
      "cos(theta) is the real part of e^(j theta), and sin(theta) is the imaginary part.",
      "Multiplying by e^(j theta) rotates a complex number counterclockwise by theta radians in the complex plane.",
      "e^(j pi) = -1, which gives Euler's identity e^(j pi) + 1 = 0.",
      "A real sinusoid is the real part of a rotating phasor: A cos(omega t + phi) = Re{A e^(j phi) e^(j omega t)}.",
    ],
    formula: [
      "e^(j theta) = cos(theta) + j sin(theta)",
      "cos(theta) = (e^(j theta) + e^(-j theta)) / 2",
      "A cos(omega t + phi) = Re{A e^(j phi) e^(j omega t)}",
    ],
    example: "e^(j pi/2) = cos(90 degrees) + j sin(90 degrees) = j. Multiplying by j twice gives j^2 = -1, a 180 degree rotation.",
  },
  "2.4": {
    summary: "Complex impedance Z = R + jX is the ratio of phasor voltage to phasor current in a circuit. The real part is resistance and the imaginary part is reactance.",
    points: [
      "Resistor: Z = R. Inductor: Z = j omega L, so its reactance grows with frequency. Capacitor: Z = 1/(j omega C) = -j/(omega C).",
      "Series impedances add. Parallel impedances combine as reciprocals, the same way resistors do.",
      "Positive reactance (X > 0) is inductive. Negative reactance (X < 0) is capacitive.",
      "Magnitude |Z| = sqrt(R^2 + X^2) and phase angle theta = atan(X/R).",
    ],
    formula: [
      "Z = V / I = R + jX",
      "Z_R = R, Z_L = j omega L, Z_C = 1/(j omega C)",
      "|Z| = sqrt(R^2 + X^2), theta = atan(X/R)",
    ],
    example: "R = 50 ohm in series with L = 80 nH at 100 MHz. omega = 2 pi x 100e6 = 6.283e8 rad/s, so X_L = omega L = 50.27 ohm. Z = 50 + j50.27 ohm and |Z| = 70.9 ohm.",
  },
  "2.5": {
    summary: "A differential equation relates a function to its derivatives. Circuits and structures that store energy, such as capacitors, inductors, and transmission lines, are described by them.",
    points: [
      "A series RLC circuit driven by a voltage source v(t) obeys L d2q/dt2 + R dq/dt + q/C = v(t), where q is the capacitor charge.",
      "For constant coefficients, the natural (unforced) response comes from the characteristic equation. Sinusoidal steady state is easier to find with phasors.",
      "The natural response of a second-order circuit is oscillatory or non-oscillatory, depending on R, L, and C.",
      "The telegrapher's equations are a pair of coupled differential equations for voltage and current along a transmission line.",
    ],
    formula: [
      "L d2q/dt2 + R dq/dt + q/C = v(t)",
      "s^2 + (R/L) s + 1/(LC) = 0 (characteristic equation of the unforced circuit)",
    ],
    example: "R = 2 ohm, L = 1 H, C = 1 F gives s^2 + 2s + 1 = 0, with a repeated root s = -1. The natural response is critically damped.",
  },
  "2.6": {
    summary: "Linear algebra solves systems of linear equations using vectors and matrices. In RF it solves nodal equations and handles multiport network parameters.",
    points: [
      "A system of N linear equations in N unknowns is written as A x = b.",
      "Nodal analysis gives a matrix equation Y V = I, where Y is the nodal admittance matrix.",
      "When A is nonsingular, x = A^-1 b is the unique solution. A singular matrix has no unique solution.",
      "ABCD matrices of cascaded two-ports multiply. S-parameters do not cascade by simple multiplication, so they are converted to another matrix form first.",
    ],
    formula: [
      "A x = b, so x = A^-1 b",
      "[ABCD total] = [ABCD 1] x [ABCD 2]",
    ],
    example: "Solve 2x + y = 5 and x - y = 1. Adding the equations gives 3x = 6, so x = 2 and y = 1. Check: 2(2) + 1 = 5 and 2 - 1 = 1.",
  },
  "2.7": {
    summary: "Vector calculus describes fields that vary in space using the gradient, divergence, and curl. Maxwell's equations are written with these operators.",
    points: [
      "The gradient of a scalar field is a vector that points in the direction of steepest increase.",
      "Divergence measures the net outflow of a vector field from a point. Curl measures how strongly the field circulates around a point.",
      "The divergence theorem and Stokes' theorem convert volume integrals to surface integrals and surface integrals to line integrals.",
      "In electrostatics, the electric field is the negative gradient of the potential: E = -grad V.",
    ],
    formula: [
      "grad V = (dV/dx, dV/dy, dV/dz)",
      "div F = dFx/dx + dFy/dy + dFz/dz",
      "curl F = (dFz/dy - dFy/dz, dFx/dz - dFz/dx, dFy/dx - dFx/dy)",
      "Integral over volume of div F dV = integral over surface of F . dA",
    ],
    example: "V = x^2 + 3y gives grad V = (2x, 3). At the point (1, 0), grad V = (2, 3), which points toward increasing V.",
  },
  "2.8": {
    summary: "A Fourier series expresses a periodic signal as a sum of sinusoids at integer multiples of the fundamental frequency. Each term has its own amplitude and phase.",
    points: [
      "The fundamental frequency is f0 = 1/T, where T is the period. The nth harmonic is at n f0.",
      "The coefficients a_n and b_n set the amplitude and phase of each harmonic. The DC term is a0/2.",
      "A square wave that switches between -A and +A has only odd harmonics, with amplitudes that fall as 1/n.",
      "Nonlinear circuits create harmonics, and a limited bandwidth rounds the sharp edges of a pulse train.",
    ],
    formula: [
      "x(t) = a0/2 + sum over n = 1 to infinity of [a_n cos(n omega0 t) + b_n sin(n omega0 t)]",
      "omega0 = 2 pi / T",
      "a_n = (2/T) x integral over one period of x(t) cos(n omega0 t) dt",
      "Square wave from -A to +A: harmonic amplitude = 4A / (n pi) for odd n",
    ],
    example: "A square wave from -1 V to +1 V with T = 1 us has f0 = 1 MHz. Its 3rd harmonic has amplitude 4 / (3 pi) = 0.424 V at 3 MHz.",
  },
  "2.9": {
    summary: "The Fourier transform converts a non-periodic signal in time into its frequency spectrum. It is the main tool for moving between the time-domain and frequency-domain views of a signal.",
    points: [
      "The forward transform X(f) gives the spectrum. The inverse transform recovers x(t) from X(f).",
      "Multiplication in time corresponds to convolution in frequency, and convolution in time corresponds to multiplication in frequency.",
      "A short pulse has a wide spectrum, and a narrow spectrum needs a long pulse. This is the time-bandwidth tradeoff.",
      "Digital systems use the discrete Fourier transform (computed with the FFT) on sampled data of finite length.",
    ],
    formula: [
      "X(f) = integral from -infinity to infinity of x(t) e^(-j 2 pi f t) dt",
      "x(t) = integral from -infinity to infinity of X(f) e^(j 2 pi f t) df",
      "Rectangular pulse of width T: X(f) = T sin(pi f T) / (pi f T)",
    ],
    example: "A rectangular pulse of width T = 1 us has its first spectral null at f = 1/T = 1 MHz.",
  },
  "2.10": {
    summary: "The Laplace transform extends the Fourier transform to complex frequency s = sigma + j omega. It turns linear differential equations with initial conditions into algebra and is used for transient and stability analysis.",
    points: [
      "Definition: X(s) = integral from 0 to infinity of x(t) e^(-s t) dt, for causal signals.",
      "The derivative property is L{dx/dt} = s X(s) - x(0), so initial conditions appear in the algebra directly.",
      "Poles of a transfer function set the natural response. A pole in the left half of the s-plane gives a decaying response.",
      "Step responses of circuits, including rise time and overshoot, are found from the transfer function's poles and zeros.",
    ],
    formula: [
      "X(s) = integral from 0 to infinity of x(t) e^(-s t) dt",
      "L{dx/dt} = s X(s) - x(0)",
      "L{e^(-a t)} = 1/(s + a)",
    ],
    example: "H(s) = 1/(s + 2) has a pole at s = -2. Its impulse response h(t) = e^(-2t) decays with a time constant of 0.5 s.",
  },
  "2.11": {
    summary: "The Z-transform is the discrete-time counterpart of the Laplace transform. It describes sampled signals and digital filters.",
    points: [
      "Definition: X(z) = sum of x[n] z^(-n). For causal signals the sum runs from n = 0 to infinity.",
      "The mapping z = e^(s T) connects the s-plane to the z-plane, where T is the sampling period.",
      "A discrete-time system is stable when all of its poles lie inside the unit circle |z| = 1.",
      "A one-sample delay is multiplication by z^(-1).",
    ],
    formula: [
      "X(z) = sum over n = 0 to infinity of x[n] z^(-n) (causal signal)",
      "z = e^(s T)",
      "A pole at z = a is stable when |a| < 1",
    ],
    example: "y[n] = x[n] + 0.5 y[n-1] has H(z) = 1 / (1 - 0.5 z^(-1)). The pole is at z = 0.5, inside the unit circle, so the filter is stable.",
  },
  "2.12": {
    summary: "Convolution gives the output of a linear time-invariant system from its input and its impulse response. It is how filtering and channel effects are computed in the time domain.",
    points: [
      "Continuous time: y(t) = integral of x(tau) h(t - tau) d tau.",
      "In the frequency domain the same operation is a product: Y(f) = X(f) H(f).",
      "Discrete time: y[n] is the sum over k of x[k] h[n - k].",
      "Convolving two equal-width rectangular pulses gives a triangular pulse.",
    ],
    formula: [
      "y(t) = x(t) * h(t) = integral of x(tau) h(t - tau) d tau",
      "Y(f) = X(f) H(f)",
    ],
    example: "x = [1, 2] convolved with h = [1, 1, 1] gives y = [1, 3, 3, 2]. Check: y[1] = 1 x 1 + 2 x 1 = 3 and y[2] = 1 x 1 + 2 x 1 = 3.",
  },
  "2.13": {
    summary: "A random process is a signal whose value at each time is a random variable. Noise models and receiver performance analysis use probability and statistics to describe these signals.",
    points: [
      "Variance is the mean-square value minus the square of the mean. The standard deviation is its square root.",
      "A wide-sense stationary process has a constant mean, and its autocorrelation depends only on the time difference.",
      "The power spectral density is the Fourier transform of the autocorrelation function (Wiener-Khinchin theorem).",
      "For a zero-mean signal, the average power equals the variance.",
    ],
    formula: [
      "Mean: mu = E[x]",
      "Variance: sigma^2 = E[(x - mu)^2] = E[x^2] - mu^2",
      "Autocorrelation: R(tau) = E[x(t) x(t + tau)]",
      "Wiener-Khinchin: S(f) = integral of R(tau) e^(-j 2 pi f tau) d tau",
    ],
    example: "A zero-mean voltage with an RMS value of 2 V has a variance of 4 V^2 and a standard deviation of 2 V.",
  },
  "2.14": {
    summary: "Gaussian noise has amplitude that follows a normal (bell-shaped) distribution. Thermal and shot noise are commonly modeled as Gaussian because the sum of many independent random effects tends toward a Gaussian distribution (central limit theorem).",
    points: [
      "A Gaussian distribution is fully defined by its mean and variance.",
      "Thermal noise is white: its power spectral density is flat over a wide frequency range.",
      "The envelope of narrowband Gaussian noise follows a Rayleigh distribution, and its power follows an exponential distribution.",
      "The chance that a Gaussian sample exceeds the mean by 1, 2, or 3 standard deviations is about 15.9 percent, 2.3 percent, and 0.13 percent, respectively.",
    ],
    formula: [
      "p(x) = (1 / (sigma sqrt(2 pi))) exp(-(x - mu)^2 / (2 sigma^2))",
      "Thermal noise power in bandwidth B: P = k T B, with k = 1.38e-23 J/K",
    ],
    example: "At T = 290 K, kT is about -174 dBm/Hz. Over a 1 MHz bandwidth, the thermal noise power is -174 + 10 log10(1e6) = -114 dBm.",
  },
  "2.15": {
    summary: "Numerical methods solve equations and integrals that have no closed-form answer. RF engineers use them for root finding, optimization, matrix solving, and field simulation.",
    points: [
      "Newton-Raphson finds a root of f(x) with the update x(n+1) = x(n) - f(x(n)) / f'(x(n)). It converges quickly when the starting guess is close to the root.",
      "Bisection converges for a root bracketed by a sign change, but more slowly than Newton-Raphson.",
      "Finite-difference and finite-element methods discretize Maxwell's equations so they can be solved on a computer.",
      "Discretization and round-off errors limit accuracy. Checking results on a finer grid confirms convergence.",
    ],
    formula: [
      "x(n+1) = x(n) - f(x(n)) / f'(x(n))",
      "f'(x) is approximated by (f(x + h) - f(x)) / h for a small step h",
    ],
    example: "Solve x^2 - 2 = 0 starting at x0 = 1. x1 = 1 - (1 - 2)/2 = 1.5, and x2 = 1.5 - (2.25 - 2)/3 = 1.4167. The exact root is sqrt(2) = 1.41421.",
  },
  "3.1": {
    summary: "Ohm's law states that the voltage across a resistor equals its current times its resistance: V = I R. It is the basic relation for resistive circuits and the starting point for impedance.",
    points: [
      "Power dissipated in a resistor: P = V I = I^2 R = V^2 / R.",
      "For a linear resistor, resistance is the ratio of voltage to current, and it does not depend on the sign of the voltage.",
      "Ohm's law applies to resistors at any frequency. Reactive elements need impedance instead.",
      "A real RF resistor has parasitic inductance and capacitance that matter at high frequency.",
    ],
    formula: [
      "V = I R",
      "P = V I = I^2 R = V^2 / R",
    ],
    example: "A 50 ohm load carrying 2 A has V = 2 x 50 = 100 V across it, so P = 100 x 2 = 200 W.",
  },
  "3.2": {
    summary: "Kirchhoff's current law (KCL) states that the currents entering a node sum to zero, and Kirchhoff's voltage law (KVL) states that the voltages around any closed loop sum to zero. Together they solve any lumped circuit.",
    points: [
      "KCL is conservation of charge applied at each node.",
      "KVL is conservation of energy applied around each loop.",
      "Writing KCL at each node, or KVL around each mesh, gives a set of linear equations that can be solved.",
      "Lumped-circuit KVL holds only when the circuit is small compared with a wavelength. At RF, transmission-line theory is needed for longer connections.",
    ],
    formula: [
      "Sum of currents into a node = 0",
      "Sum of voltage drops around a closed loop = 0",
    ],
    example: "A 100 ohm and a 200 ohm resistor in series across 9 V carry I = 9 / 300 = 0.03 A. The drops are 3 V and 6 V, and they sum to 9 V.",
  },
  "3.3": {
    summary: "Resistance, capacitance, and inductance are the three passive lumped elements. Resistance dissipates energy, capacitance stores energy in an electric field, and inductance stores energy in a magnetic field.",
    points: [
      "Resistor: V = I R, with voltage and current in phase.",
      "Capacitor: I = C dV/dt, so current leads voltage by 90 degrees. Stored energy is 0.5 C V^2.",
      "Inductor: V = L dI/dt, so voltage leads current by 90 degrees. Stored energy is 0.5 L I^2.",
      "Real components have parasitics, such as series inductance in a capacitor and series resistance in an inductor. These dominate at RF.",
    ],
    formula: [
      "V_R = I R",
      "I = C dV/dt",
      "V = L dI/dt",
      "E_C = 0.5 C V^2",
      "E_L = 0.5 L I^2",
    ],
    example: "A 10 nF capacitor charged to 1 V stores 0.5 x 10e-9 x 1^2 = 5 nJ.",
  },
  "3.4": {
    summary: "AC circuit analysis finds the steady-state voltages and currents in a circuit driven by a sinusoid. Phasors and complex impedances make it follow the same algebra as DC analysis.",
    points: [
      "Represent each source as a phasor and each element as a complex impedance.",
      "Apply Ohm's law, KVL, and KCL in complex form.",
      "A voltage divider gives V_out = V_in Z2 / (Z1 + Z2).",
      "The result is magnitude and phase at one frequency. Repeat the analysis across frequency to get a response curve.",
    ],
    formula: [
      "Z_R = R, Z_L = j omega L, Z_C = 1/(j omega C)",
      "V_out = V_in x Z2 / (Z1 + Z2)",
    ],
    example: "R = 1 kohm in series with C = 159 nF at 1 kHz. Z_C = -j 1000 ohm, so V_out / V_in = Z_C / (R + Z_C) = (-j 1000) / (1000 - j 1000) = 0.5 - j0.5. The magnitude is 0.707 and the phase is -45 degrees.",
  },
  "3.5": {
    summary: "A resonant circuit has a reactance that cancels at one frequency, so its impedance is purely resistive there. Resonance is the basis of filters, oscillators, and matching networks.",
    points: [
      "In a series LC circuit at resonance, the reactances cancel and the impedance is at its minimum.",
      "In a parallel LC circuit at resonance, the impedance is at its maximum.",
      "Energy swaps between the inductor and the capacitor each cycle. Above the resonant frequency the LC branch is inductive, and below it the branch is capacitive.",
      "The resonant frequency is f0 = 1 / (2 pi sqrt(LC)).",
    ],
    formula: [
      "f0 = 1 / (2 pi sqrt(L C))",
      "omega0 = 1 / sqrt(L C)",
    ],
    example: "L = 100 nH and C = 10 pF give LC = 1e-18 s^2, so sqrt(LC) = 1e-9 s. f0 = 1 / (2 pi x 1e-9) = 159 MHz.",
  },
  "3.6": {
    summary: "An RLC network combines resistance, inductance, and capacitance. Its response sets the bandwidth and damping of filters and matching circuits.",
    points: [
      "Series RLC: Z = R + j(omega L - 1/(omega C)). At resonance, Z equals R.",
      "Parallel RLC: Y = 1/R + j(omega C - 1/(omega L)).",
      "Damping ratio for a series RLC: zeta = (R/2) sqrt(C/L). A value below 1 gives ringing, and a value of 1 or more gives no oscillation.",
      "The 3 dB bandwidth of a series RLC circuit is B (Hz) = R / (2 pi L).",
    ],
    formula: [
      "Series: Z = R + j(omega L - 1/(omega C))",
      "Parallel: Y = 1/R + j(omega C - 1/(omega L))",
      "zeta = (R/2) sqrt(C/L)",
      "B (Hz) = R / (2 pi L) for a series RLC",
    ],
    example: "Series RLC with R = 10 ohm, L = 1 uH, and C = 1 nF. f0 = 1 / (2 pi sqrt(1e-15)) = 5.03 MHz, and zeta = 5 x sqrt(1e-9 / 1e-6) = 0.158.",
  },
  "3.7": {
    summary: "Quality factor Q is the ratio of energy stored to energy lost per cycle in a resonant circuit. A high Q means low loss and a narrow resonance.",
    points: [
      "For a series RLC, Q = omega0 L / R = 1 / (omega0 C R).",
      "For a parallel RLC, Q = R / (omega0 L) = omega0 C R, where R is the parallel loss resistance.",
      "Q sets the bandwidth: B = f0 / Q.",
      "Loaded Q includes the source and load resistances. Unloaded Q includes only the component losses.",
    ],
    formula: [
      "Series: Q = omega0 L / R = 1 / (omega0 C R)",
      "Parallel: Q = R / (omega0 L) = omega0 C R",
      "B = f0 / Q",
    ],
    example: "f0 = 100 MHz and Q = 50 give B = 100 / 50 = 2 MHz.",
  },
  "3.8": {
    summary: "Bandwidth is the range of frequencies over which a circuit passes power above a set level, usually measured between the half-power (-3 dB) points. Signal bandwidth is the width of the occupied spectrum.",
    points: [
      "The -3 dB points are where power falls to half its peak. In voltage terms, they are where the voltage falls to 0.707 of its peak.",
      "For a bandpass filter, fractional bandwidth = B / f0.",
      "Occupied bandwidth is the band that contains a set share of the signal power, often 99 percent.",
      "A wider bandwidth passes more noise power into the receiver.",
    ],
    formula: [
      "B = f_high - f_low (between the -3 dB points)",
      "Fractional bandwidth = B / f0",
    ],
    example: "A filter with -3 dB points at 980 MHz and 1020 MHz has B = 40 MHz and a fractional bandwidth of 40 / 1000 = 4 percent.",
  },
  "3.9": {
    summary: "A filter passes some frequencies and attenuates others. RF filters are built from LC, distributed, acoustic, or cavity elements and are classified as lowpass, highpass, bandpass, or bandstop.",
    points: [
      "A lowpass filter passes frequencies below its cutoff. A highpass filter passes frequencies above it. A bandpass filter passes a band, and a bandstop (notch) filter rejects a band.",
      "Butterworth responses are maximally flat in the passband. Chebyshev responses roll off faster but have passband ripple. Bessel responses keep group delay flat.",
      "A first-order RC lowpass has cutoff f_c = 1 / (2 pi R C) and rolls off at 20 dB per decade above cutoff.",
      "The main filter specifications are insertion loss in the passband and rejection in the stopband.",
    ],
    formula: [
      "RC lowpass cutoff: f_c = 1 / (2 pi R C)",
      "First-order roll-off above f_c: -20 dB per decade",
    ],
    example: "R = 1 kohm and C = 100 nF give f_c = 1 / (2 pi x 1000 x 100e-9) = 1.59 kHz.",
  },
  "3.10": {
    summary: "An impedance transformation changes a load impedance into a different value as seen from the source. Matching networks and transmission-line sections do this.",
    points: [
      "A quarter-wave line of impedance Z_T transforms a load Z_load into Z_in = Z_T^2 / Z_load.",
      "An L-section of lumped elements changes the real part of the impedance and cancels the reactance.",
      "A line of length lambda/4 inverts the impedance, and a line of length lambda/2 reproduces the load impedance.",
      "A quarter-wave transformer matches only at its design frequency, so it is a narrowband technique.",
    ],
    formula: [
      "Quarter-wave transformer: Z_T = sqrt(Z_in x Z_load)",
      "Length lambda/2 line: Z_in = Z_load",
    ],
    example: "To match a 100 ohm load to a 50 ohm line, Z_T = sqrt(50 x 100) = 70.7 ohm.",
  },
  "3.11": {
    summary: "Maximum power transfer occurs when the load impedance is the complex conjugate of the source impedance. For purely resistive source and load, this means equal resistances.",
    points: [
      "For a source with Thevenin voltage Vs (peak amplitude) and source resistance Rs, the maximum available power is Pmax = Vs^2 / (8 Rs), delivered to a matched load.",
      "At the matched condition, half the source power is dissipated in the source, so efficiency is 50 percent.",
      "Maximum power transfer is about delivering the most power, not about efficiency. Power amplifiers are often designed for other operating points.",
      "A mismatch reduces delivered power by the factor (1 - |Gamma|^2), where Gamma is the reflection coefficient.",
    ],
    formula: [
      "Matched condition: Z_L = Z_S*",
      "Pmax = Vs^2 / (8 Rs) for peak source voltage Vs",
      "P_delivered = P_available x (1 - |Gamma|^2)",
    ],
    example: "A 10 V peak source with Rs = 50 ohm delivers Pmax = 100 / 400 = 0.25 W into a matched 50 ohm load.",
  },
  "3.12": {
    summary: "Network theorems simplify linear circuits: Thevenin and Norton equivalents replace any linear two-terminal network with one source and one impedance. Superposition applies to linear networks, and reciprocity applies to passive, bilateral networks.",
    points: [
      "Thevenin: V_th is the open-circuit voltage at the terminals. Z_th is the impedance seen into the network with its independent sources turned off.",
      "Norton: the Norton current is I_n = V_th / Z_th, in parallel with Z_th.",
      "Superposition: for a linear circuit, the response to several sources is the sum of the responses to each source acting alone.",
      "Reciprocity: in a passive, linear, bilateral network, the transfer from port 1 to port 2 equals the transfer from port 2 to port 1, so S12 = S21.",
    ],
    formula: [
      "I_n = V_th / Z_th",
      "Maximum power to a complex load: Z_L = Z_th*",
    ],
    example: "An open-circuit voltage of 6 V and Z_th = 100 ohm give a Norton current of 6 / 100 = 60 mA.",
  },
  "4.1": {
    summary: "RF power measurement finds the power delivered to or from a port. It uses a power meter with a sensor, a spectrum analyzer, or a calibrated detector, and the result depends on the method.",
    points: [
      "Thermal power sensors measure the heat from absorbed RF power. They give true average power for any waveform.",
      "Diode sensors respond to the envelope and need calibration for frequency and waveform.",
      "Mismatch between the source and the sensor changes the reading. A correction is needed when the mismatch is significant.",
      "Measurement uncertainty comes from the sensor, its calibration factor, mismatch, and noise.",
    ],
    formula: [
      "P = V_rms^2 / R, for power in a resistive load",
    ],
    example: "A 50 ohm load with 7.07 V RMS across it absorbs P = 7.07^2 / 50 = 1.0 W.",
  },
  "4.2": {
    summary: "The watt is the SI unit of power. The milliwatt (mW) is one thousandth of a watt and is common in RF measurement, where levels are often small.",
    points: [
      "1 W = 1000 mW, and 1 mW = 0.001 W.",
      "Power in mW converts to dBm with P(dBm) = 10 log10(P in mW).",
      "Very large or very small powers are often written in kW or microwatts.",
      "For modulated signals, peak envelope power and average power differ. State which one is meant.",
    ],
    formula: [
      "P (mW) = P (W) x 1000",
      "P (dBm) = 10 log10(P in mW)",
    ],
    example: "0.25 W = 250 mW. In dBm, 10 log10(250) = 23.98 dBm, or about 24 dBm.",
  },
  "4.3": {
    summary: "A decibel (dB) is a logarithmic ratio of two quantities. It turns multiplication into addition, which simplifies gain, loss, and cascaded system calculations.",
    points: [
      "Power ratio: dB = 10 log10(P2 / P1). Voltage or current ratio across equal impedances: dB = 20 log10(V2 / V1).",
      "Gains add in dB. A 10 dB amplifier followed by a 6 dB attenuator gives a net gain of 4 dB.",
      "A dB value is a ratio with no unit. dBm, dBW, and dBc add a reference.",
      "3 dB is a factor of 2 in power, 10 dB is a factor of 10, and 20 dB is a factor of 100 in power.",
    ],
    formula: [
      "dB = 10 log10(P2 / P1)",
      "dB = 20 log10(V2 / V1) (equal impedances)",
    ],
    example: "A power ratio of 2 gives 10 log10(2) = 3.01 dB. A voltage ratio of 2 across the same impedance gives 20 log10(2) = 6.02 dB.",
  },
  "4.4": {
    summary: "dBm is a power level in decibels relative to 1 milliwatt. It is the standard unit for RF power in system design, measurement, and specifications.",
    points: [
      "0 dBm = 1 mW, +10 dBm = 10 mW, +20 dBm = 100 mW, -10 dBm = 0.1 mW, and -30 dBm = 1 uW.",
      "Conversion: P(dBm) = 10 log10(P in mW), and P in mW = 10^(P(dBm) / 10).",
      "Gains and losses in dB add to a dBm level. Two dBm powers cannot be added directly, so convert each to mW first.",
      "dBmV is a different reference, 1 mV, and is used in cable television systems.",
    ],
    formula: [
      "P(dBm) = 10 log10(P in mW)",
      "P in mW = 10^(P(dBm) / 10)",
      "P_out(dBm) = P_in(dBm) + gain (dB)",
    ],
    example: "A +13 dBm signal through a 20 dB amplifier and a 3 dB filter has an output of 13 + 20 - 3 = 30 dBm, which is 1 W.",
  },
  "4.5": {
    summary: "dBW is a power level in decibels relative to 1 watt. It is used for high-power systems such as transmitters and radar.",
    points: [
      "0 dBW = 1 W, which is the same as +30 dBm.",
      "Conversion: P(dBW) = P(dBm) - 30.",
      "A 1 kW transmitter is +30 dBW, or +60 dBm.",
    ],
    formula: [
      "P(dBW) = 10 log10(P in W)",
      "P(dBW) = P(dBm) - 30",
    ],
    example: "A 50 W amplifier output is 10 log10(50) = 16.99 dBW, or about 47 dBm.",
  },
  "4.6": {
    summary: "dBc is a level in decibels relative to the carrier power. It expresses spurious emissions, harmonics, and intermodulation products relative to the wanted signal.",
    points: [
      "A harmonic at -40 dBc is 40 dB below the carrier power.",
      "To get an absolute level in dBm, add the dBc value to the carrier power in dBm.",
      "State the reference bandwidth for spurs and noise. Phase noise is usually given in dBc/Hz, which is the level in a 1 Hz bandwidth.",
    ],
    formula: [
      "Level (dBc) = P_spur(dBm) - P_carrier(dBm)",
      "Absolute spur (dBm) = P_carrier(dBm) + level (dBc)",
    ],
    example: "A carrier at +20 dBm with a 2nd harmonic at -35 dBc puts the harmonic at 20 - 35 = -15 dBm.",
  },
  "4.7": {
    summary: "Voltage gain is the ratio of a circuit's output voltage to its input voltage. In dB it is 20 log10 of that ratio.",
    points: [
      "Voltage gain is A_v = V_out / V_in.",
      "In dB, voltage gain and power gain have the same value only when input and output impedances are equal, because Ap = Av^2 (Rin/RL).",
      "A gain below 1 is attenuation. In dB, attenuation is a negative gain.",
      "Voltage gain depends on the source and load impedances, which should be stated with the value.",
    ],
    formula: [
      "A_v = V_out / V_in",
      "A_v (dB) = 20 log10(V_out / V_in)",
    ],
    example: "V_in = 0.1 V and V_out = 2 V give A_v = 20, or 26.02 dB.",
  },
  "4.8": {
    summary: "Power gain is the ratio of output power to input power of a device or stage. In RF it is often defined as transducer gain, which includes the effect of source and load mismatch.",
    points: [
      "Power gain in dB: G (dB) = 10 log10(P_out / P_in).",
      "Transducer gain includes mismatch at the input and output. Available gain and operating gain are other definitions.",
      "With unequal impedances, power gain and voltage gain are related by the impedance ratio: P_out / P_in = A_v^2 (Rin / RL).",
      "Amplifier gain compresses at high input power. The 1 dB compression point marks the input level where gain drops by 1 dB.",
    ],
    formula: [
      "G = P_out / P_in",
      "G (dB) = 10 log10(P_out / P_in)",
      "P_out / P_in = A_v^2 (Rin / RL)",
    ],
    example: "An input of 1 mW and an output of 100 mW give G = 100, or 20 dB.",
  },
  "4.9": {
    summary: "Insertion loss is the power lost when a device is placed between a source and a load, compared with a direct connection. It is always stated as a positive number of dB.",
    points: [
      "IL (dB) = 10 log10(P_direct / P_with device).",
      "Insertion loss includes mismatch loss, conductor loss, and dielectric loss in passive devices.",
      "The insertion loss of cables and connectors adds in dB to give the total path loss.",
      "Insertion loss and return loss are different. Return loss measures the power reflected from the port.",
    ],
    formula: [
      "IL (dB) = 10 log10(P_direct / P_with device)",
      "IL (dB) = -20 log10(|S21|) for a matched two-port",
    ],
    example: "A device that passes 0.8 W from a 1 W input has IL = 10 log10(1 / 0.8) = 0.97 dB.",
  },
  "4.10": {
    summary: "Return loss is the ratio in dB of incident power to reflected power at a port. A larger return loss means a better match.",
    points: [
      "RL (dB) = -20 log10(|Gamma|), where Gamma is the reflection coefficient.",
      "A return loss of 20 dB means |Gamma| = 0.1, which corresponds to a VSWR of 1.22.",
      "Infinite return loss is a perfect match. A return loss of 0 dB means all power is reflected.",
      "Mismatch loss is the power not delivered because of reflection: -10 log10(1 - |Gamma|^2).",
    ],
    formula: [
      "Gamma = (Z_L - Z0) / (Z_L + Z0)",
      "RL (dB) = -20 log10(|Gamma|)",
      "VSWR = (1 + |Gamma|) / (1 - |Gamma|)",
    ],
    example: "A 75 ohm load on a 50 ohm line gives Gamma = 25 / 125 = 0.2, so RL = -20 log10(0.2) = 13.98 dB.",
  },
  "4.11": {
    summary: "Attenuation is the reduction of signal level as a signal passes through a medium, cable, or circuit. It is usually expressed as a positive number of dB of loss.",
    points: [
      "Attenuation in dB = 10 log10(P_in / P_out) for power, and 20 log10(V_in / V_out) for voltage.",
      "Fixed attenuators are resistive networks, such as pi or T pads. They also improve the match.",
      "Cable attenuation rises with frequency and length, so it is specified in dB per meter at a stated frequency.",
      "Attenuation in dB adds when stages are cascaded.",
    ],
    formula: [
      "Attenuation (dB) = 10 log10(P_in / P_out)",
      "Power ratio = 10^(-dB / 10)",
    ],
    example: "A 20 dB attenuator with 1 W input gives an output of 10^(-2) W = 10 mW.",
  },
  "4.12": {
    summary: "Cascaded gain calculations find the total gain of a chain of stages. Because dB values add, the total gain is the sum of the stage gains in dB.",
    points: [
      "Total gain in dB is the sum of the stage gains in dB.",
      "Output power in dBm equals input power in dBm plus the total gain in dB.",
      "Stage gains must include impedance mismatch between stages, because mismatch lowers the transducer gain.",
      "Noise figure does not simply add across stages. The first stage usually sets the system noise figure.",
    ],
    formula: [
      "G_total (dB) = G1 + G2 + ... + Gn",
      "P_out (dBm) = P_in (dBm) + G_total (dB)",
    ],
    example: "An input of -20 dBm passes through gains of +15 dB and +12 dB, then a -3 dB filter. The total gain is 24 dB and the output is -20 + 24 = +4 dBm.",
  },
  "4.13": {
    summary: "Power spectral density (PSD) gives power per unit bandwidth as a function of frequency. It shows how signal or noise power is spread across frequency.",
    points: [
      "Integrating the PSD over a frequency band gives the power in that band.",
      "PSD units are W/Hz, or dBm/Hz in logarithmic form.",
      "Thermal noise has a flat PSD of about -174 dBm/Hz at 290 K.",
      "A spectrum analyzer reads power in its resolution bandwidth (RBW). To get the PSD, subtract 10 log10(RBW in Hz) from the reading.",
    ],
    formula: [
      "P_band = integral of S(f) df over the band",
      "S (dBm/Hz) = P (dBm) - 10 log10(B in Hz)",
    ],
    example: "A 1 MHz band with a total power of -60 dBm has an average PSD of -60 - 60 = -120 dBm/Hz.",
  },
  "4.14": {
    summary: "Peak power is the highest instantaneous power of a signal, and average power is its time-averaged value. The ratio between them, the peak-to-average power ratio (PAPR), affects amplifier sizing and linearity.",
    points: [
      "A sine wave has a PAPR of 3.01 dB, because its peak power is twice its average power.",
      "Modulated signals such as OFDM can have a PAPR above 10 dB. The amplifier must then back off from saturation to avoid distortion.",
      "Average power sets heating. Peak power sets breakdown and compression limits.",
    ],
    formula: [
      "PAPR (dB) = 10 log10(P_peak / P_avg)",
      "Sine wave: PAPR = 3.01 dB",
    ],
    example: "A signal with a peak power of 10 W and an average power of 1 W has a PAPR of 10 dB.",
  },
  "4.15": {
    summary: "RMS (root mean square) power is the power of a signal referenced to its RMS voltage or current. For a sine wave, the RMS value is the peak value divided by sqrt(2), and the average power is half the peak power.",
    points: [
      "For a sinusoid, V_rms = V_peak / sqrt(2).",
      "Average power is P = V_rms^2 / R = V_peak^2 / (2R).",
      "The RMS value of a noise or modulated signal is the square root of its mean-square value over time.",
      "True-RMS meters measure any waveform. Average-reading meters are accurate only for sine waves.",
    ],
    formula: [
      "V_rms = V_peak / sqrt(2)",
      "P = V_rms^2 / R",
    ],
    example: "V_peak = 10 V into 50 ohm gives V_rms = 7.07 V and P = 7.07^2 / 50 = 1.0 W.",
  },
  "5.1": {
    summary: "An electric field is a force field around electric charges. Its strength E is the force per unit charge, and it drives current and sets the voltage between two points.",
    points: [
      "The force on a charge is F = q E.",
      "Field lines point away from positive charges and toward negative charges.",
      "Between two parallel plates, E = V / d, which is uniform away from the edges.",
      "The field of a point charge falls off with the square of distance: E = Q / (4 pi eps0 r^2).",
    ],
    formula: [
      "F = q E",
      "E = V / d (parallel plates)",
      "E = Q / (4 pi eps0 r^2) (point charge)",
      "eps0 = 8.854e-12 F/m",
    ],
    example: "Plates 1 mm apart with 10 V across them have E = 10 / 0.001 = 10,000 V/m, or 10 kV/m.",
  },
  "5.2": {
    summary: "A magnetic field B is produced by moving charges, currents, and magnetic materials. It exerts a force on moving charges and links with the electric field in electromagnetic waves.",
    points: [
      "The force on a moving charge is F = q (v x B).",
      "A long straight wire produces B = mu0 I / (2 pi r), circling the wire.",
      "Inside a long solenoid, B = mu0 N I / l.",
      "The unit of B is the tesla (T). In free space, mu0 = 4 pi x 1e-7 H/m.",
    ],
    formula: [
      "F = q (v x B)",
      "B = mu0 I / (2 pi r) (long wire)",
      "B = mu0 N I / l (long solenoid)",
      "mu0 = 4 pi x 1e-7 H/m",
    ],
    example: "A 1 A current at r = 1 cm gives B = 4 pi x 1e-7 x 1 / (2 pi x 0.01) = 2e-5 T, or 20 uT.",
  },
  "5.3": {
    summary: "Maxwell's equations are four laws that describe how electric and magnetic fields are produced by charges and currents, and by each other. Together they predict electromagnetic waves.",
    points: [
      "Gauss's law for electric fields: electric charge is the source of electric field divergence.",
      "Gauss's law for magnetism: magnetic field lines have no start or end, so there are no magnetic monopoles.",
      "Faraday's law: a changing magnetic field produces a circulating electric field.",
      "Ampere-Maxwell law: a current or a changing electric field produces a circulating magnetic field.",
    ],
    formula: [
      "div D = rho",
      "div B = 0",
      "curl E = -dB/dt",
      "curl H = J + dD/dt",
    ],
    example: "With no charge or current (rho = 0, J = 0), the equations give a wave speed c = 1 / sqrt(mu0 eps0) = 3.0 x 10^8 m/s.",
  },
  "5.4": {
    summary: "An electromagnetic wave is a self-sustaining oscillation of electric and magnetic fields that travels through space. Radio, microwave, visible light, and X-rays are all electromagnetic waves at different frequencies.",
    points: [
      "In a plane wave, the electric field, the magnetic field, and the propagation direction are mutually perpendicular.",
      "In free space the wave speed is c = 3.0 x 10^8 m/s. In a medium it is c / sqrt(eps_r mu_r).",
      "Wavelength is lambda = c / f.",
      "Power from a point source spreads over a sphere, so the power density falls as 1/r^2 with distance.",
    ],
    formula: [
      "c = 1 / sqrt(mu0 eps0) = 3.0 x 10^8 m/s",
      "lambda = v / f",
      "v = c / sqrt(eps_r mu_r)",
    ],
    example: "At 2.4 GHz in free space, lambda = 3e8 / 2.4e9 = 0.125 m, or 12.5 cm.",
  },
  "5.5": {
    summary: "A plane wave has electric and magnetic fields that are uniform over planes perpendicular to the direction of travel. It is the usual model for a wave far from its source.",
    points: [
      "For a wave traveling in +z, E lies along x, H lies along y, and E x H points along +z.",
      "In free space, the ratio of E to H is the intrinsic impedance eta0 = sqrt(mu0 / eps0), about 377 ohm.",
      "The average power density is S = E_rms^2 / eta.",
      "Far from an antenna, the wavefront is locally close to a plane wave.",
    ],
    formula: [
      "eta0 = sqrt(mu0 / eps0) = 376.7 ohm (about 377 ohm)",
      "S_avg = E_rms^2 / eta",
      "E = eta H",
    ],
    example: "An E_rms of 1 V/m in free space gives S = 1 / 377 = 2.65 mW/m^2.",
  },
  "5.6": {
    summary: "Polarization describes the direction and pattern traced by the electric field vector as a wave travels. Antennas must have matching polarization for maximum power transfer.",
    points: [
      "Linear polarization: the field stays on one line, such as vertical or horizontal.",
      "Circular polarization: two perpendicular linear components of equal amplitude, 90 degrees out of phase, produce a rotating field. Unequal amplitudes give elliptical polarization.",
      "Elliptical polarization is the general case. Linear and circular are special cases.",
      "Two linear antennas misaligned by theta lose -10 log10(cos^2(theta)) of power. A 90 degree misalignment ideally blocks reception.",
    ],
    formula: [
      "Polarization loss (dB) = -10 log10(cos^2(theta)) for linear antennas misaligned by theta",
      "A linear antenna and a circular antenna together give a 3 dB loss",
    ],
    example: "Two linear antennas misaligned by 45 degrees have a loss of -10 log10(cos^2 45 degrees) = -10 log10(0.5) = 3.01 dB.",
  },
  "5.7": {
    summary: "Phase velocity is the speed at which a point of constant phase moves along a wave. In a dispersive medium it can differ from the speed at which energy travels.",
    points: [
      "Phase velocity is v_p = omega / k = lambda f.",
      "In a lossless nonmagnetic dielectric, v_p = c / sqrt(eps_r).",
      "Phase velocity can exceed c in some waveguide modes. This does not carry information faster than c.",
      "At a given frequency, phase velocity sets the wavelength in a line or medium.",
    ],
    formula: [
      "v_p = omega / k",
      "v_p = lambda f",
      "v_p = c / sqrt(eps_r) (nonmagnetic dielectric)",
    ],
    example: "A coax with eps_r = 2.25 at 1 GHz has v_p = 3e8 / 1.5 = 2e8 m/s and a wavelength of 0.2 m.",
  },
  "5.8": {
    summary: "Group velocity is the speed at which the energy or envelope of a wave packet travels. For a narrowband signal, it is the speed at which information moves.",
    points: [
      "Group velocity is v_g = d omega / dk.",
      "In a nondispersive medium, v_g equals v_p.",
      "In an ideal waveguide mode, v_g x v_p = c^2, so v_g is less than c whenever v_p is greater than c.",
      "Outside ideal waveguide modes, group velocity is not bounded by c. Anomalous dispersion near absorption lines can give v_g greater than c.",
    ],
    formula: [
      "v_g = d omega / dk",
      "v_p x v_g = c^2 (ideal waveguide mode)",
    ],
    example: "An ideal waveguide mode with v_p = 1.25 c has v_g = c^2 / v_p = 0.8 c.",
  },
  "5.9": {
    summary: "Wave impedance is the ratio of the electric field to the magnetic field in a wave, E / H. It depends on the medium and on the type of wave.",
    points: [
      "A plane wave in free space has a wave impedance of about 377 ohm.",
      "In a lossless nonmagnetic dielectric, eta = eta0 / sqrt(eps_r).",
      "A TEM wave on a transmission line has a wave impedance set by the line geometry, which is Z0.",
      "Near an antenna, the wave impedance differs from eta0 and depends on distance. This region is the near field.",
    ],
    formula: [
      "eta = sqrt(mu / eps)",
      "eta = eta0 / sqrt(eps_r) (nonmagnetic dielectric)",
    ],
    example: "In a material with eps_r = 4, eta = 377 / 2 = 188.5 ohm.",
  },
  "5.10": {
    summary: "Reflection occurs when a wave meets a boundary between media with different impedances. Part of the wave returns, and its amplitude depends on the impedance mismatch.",
    points: [
      "At normal incidence, the reflection coefficient is Gamma = (eta2 - eta1) / (eta2 + eta1).",
      "Gamma is the ratio of reflected field amplitude to incident field amplitude.",
      "A metal boundary, where the impedance is nearly zero, reflects almost all of the incident power.",
      "The reflected power fraction is |Gamma|^2. For a lossless boundary, the rest is transmitted.",
    ],
    formula: [
      "Gamma = (eta2 - eta1) / (eta2 + eta1)",
      "Reflected power fraction = |Gamma|^2",
    ],
    example: "Air (377 ohm) meeting a medium with eta = 188.5 ohm gives Gamma = (188.5 - 377) / (188.5 + 377) = -1/3. The reflected power is 1/9, or 11.1 percent.",
  },
  "5.11": {
    summary: "Refraction is the bending of a wave when it passes into a medium with a different phase velocity. Snell's law gives the bend angle.",
    points: [
      "Snell's law: n1 sin(theta1) = n2 sin(theta2), where the refractive index is n = c / v = sqrt(eps_r mu_r).",
      "A wave bends toward the normal when it enters a medium with a higher index.",
      "Total internal reflection occurs when a wave goes from a higher index to a lower one at angles beyond the critical angle.",
      "Refraction is used in RF dielectric lenses, and it affects propagation through walls and other building materials.",
    ],
    formula: [
      "n1 sin(theta1) = n2 sin(theta2)",
      "n = sqrt(eps_r mu_r)",
      "Critical angle: sin(theta_c) = n2 / n1 (n1 > n2)",
    ],
    example: "A wave in air (n = 1) enters a dielectric with eps_r = 4 (n = 2) at 30 degrees. sin(theta2) = 0.5 / 2 = 0.25, so theta2 = 14.48 degrees.",
  },
  "5.12": {
    summary: "Diffraction is the bending of waves around edges and through openings. It lets radio waves reach places that are outside the direct line of sight.",
    points: [
      "Diffraction is strongest when the size of the obstacle is comparable to the wavelength.",
      "The first Fresnel zone is the region around the direct path that carries most of the received energy. Blocking part of it adds loss.",
      "Knife-edge diffraction is a standard model for loss over a rounded hill or a building edge.",
      "Higher frequencies have shorter wavelengths, diffract less, and are blocked more easily.",
    ],
    formula: [
      "First Fresnel zone radius at a point between two ends: r1 = sqrt(lambda d1 d2 / (d1 + d2))",
    ],
    example: "At 2.4 GHz (lambda = 0.125 m), with d1 = d2 = 500 m, r1 = sqrt(0.125 x 500 x 500 / 1000) = sqrt(31.25) = 5.59 m.",
  },
  "5.13": {
    summary: "Interference is the combination of two or more waves that adds or cancels their fields. The result at each point depends on the relative phase and amplitude of the waves.",
    points: [
      "Constructive interference occurs when the waves are in phase, and their amplitudes add. Destructive interference occurs when they are out of phase and cancel.",
      "For two waves of equal amplitude A, the combined amplitude is 2A |cos(delta phi / 2)|.",
      "The phase difference from a path difference is delta phi = 2 pi delta d / lambda.",
      "Standing waves form from the interference of incident and reflected waves. They produce nulls and a VSWR above 1.",
    ],
    formula: [
      "Combined amplitude for equal amplitudes A: |E| = 2 A |cos(delta phi / 2)|",
      "delta phi = 2 pi delta d / lambda",
    ],
    example: "At 1 GHz (lambda = 0.3 m), a path difference of 7.5 cm gives delta phi = 90 degrees. The combined amplitude is 2A |cos 45 degrees| = 1.41 A.",
  },
  "5.14": {
    summary: "Skin effect is the tendency of alternating current to flow near the surface of a conductor at high frequency. It reduces the effective cross-section and raises the resistance.",
    points: [
      "Skin depth is delta = 1 / sqrt(pi f mu sigma), where sigma is the conductivity and mu is the permeability.",
      "Current density falls to 1/e of its surface value at one skin depth below the surface.",
      "Above the frequency where the skin depth is comparable to the conductor dimensions, AC resistance rises roughly as sqrt(f).",
      "Silver plating reduces RF loss because most of the current flows in the outer layer. Thickening a conductor helps only up to a few skin depths. Beyond that, extra thickness adds nothing.",
    ],
    formula: [
      "delta = 1 / sqrt(pi f mu sigma)",
      "Copper: delta = 66 um at 1 MHz, scaling as 1 / sqrt(f)",
    ],
    example: "Copper at 1 GHz has delta = 66 um x sqrt(1e6 / 1e9) = 66 um / 31.6 = 2.1 um.",
  },
  "5.15": {
    summary: "The Poynting vector S = E x H gives the power flow per unit area of an electromagnetic field. Its direction is the direction of energy flow.",
    points: [
      "The units of S are W/m^2.",
      "For sinusoidal fields, the time-averaged value is S_avg = 0.5 Re{E x H*}, using phasor fields.",
      "Integrating the normal component of S over a closed surface gives the net power leaving the enclosed volume.",
      "Poynting's theorem links the change in stored field energy and the power lost in the materials.",
    ],
    formula: [
      "S = E x H",
      "S_avg = 0.5 Re(E x H*) (phasor fields)",
    ],
    example: "A plane wave with E_peak = 10 V/m in free space has S_avg = E_peak^2 / (2 eta0) = 100 / 754 = 0.133 W/m^2.",
  },
  "5.16": {
    summary: "Electromagnetic energy transfer moves power from a source to a load through space or a guided structure. The energy travels in the fields around the conductors and dielectrics, not inside the conductors.",
    points: [
      "On a transmission line, power flows in the fields between the conductors, and the Poynting vector points along the line.",
      "In free space, energy travels at the speed of light, and power density falls as 1/r^2 from a point source.",
      "Near-field coupling, either inductive or capacitive, transfers energy over short distances, as in wireless charging.",
      "Loss in the conductors and dielectrics removes energy from the field and lowers the transfer efficiency.",
    ],
    formula: [
      "Friis transmission: P_r / P_t = G_t G_r (lambda / (4 pi d))^2",
    ],
    example: "With G_t = G_r = 1 (0 dBi), lambda = 0.125 m (2.4 GHz), and d = 100 m, P_r / P_t = (0.125 / (4 pi x 100))^2 = 9.9e-9, which is about -80 dB.",
  },
  "6.1": {
    summary: "A sinusoidal signal is a sine or cosine waveform described by its amplitude, frequency, and phase. It is the basic building block of RF signals and the starting point of Fourier analysis.",
    points: [
      "The general form is v(t) = A cos(2 pi f t + phi).",
      "A sinusoid is fully defined by its amplitude, frequency, and phase.",
      "A sine and a cosine differ by a 90 degree phase shift.",
      "A pure sinusoid has a single spectral line. Real RF signals always have some spreading or distortion.",
    ],
    formula: [
      "v(t) = A cos(2 pi f t + phi)",
      "omega = 2 pi f",
    ],
    example: "A = 1 V, f = 1 GHz, and phi = 0. At t = 0.25 ns, the phase is 2 pi x 1e9 x 0.25e-9 = pi/2, so v = cos(pi/2) = 0.",
  },
  "6.2": {
    summary: "Frequency is the number of complete cycles per second of a periodic signal, measured in hertz (Hz). In RF it sets the band, the wavelength, and the propagation behavior.",
    points: [
      "f = 1 / T, where T is the period.",
      "Angular frequency is omega = 2 pi f, in radians per second.",
      "The free-space wavelength is lambda = c / f.",
      "In steady state, a linear circuit keeps the same frequency at every point. Only the amplitude and phase change.",
    ],
    formula: [
      "f = 1 / T",
      "omega = 2 pi f",
      "lambda = c / f",
    ],
    example: "A 2.4 GHz signal has T = 1 / 2.4e9 = 0.417 ns and lambda = 3e8 / 2.4e9 = 0.125 m.",
  },
  "6.3": {
    summary: "Amplitude is the size of a sinusoid's variation. It is given as peak, peak-to-peak, or RMS value, and the choice must be stated.",
    points: [
      "Peak amplitude V_peak is the maximum value measured from zero.",
      "Peak-to-peak amplitude is 2 V_peak.",
      "For a sinusoid, the RMS value is V_peak / sqrt(2).",
      "Power in a load depends on the RMS voltage, so conversions must be checked when comparing dBm values.",
    ],
    formula: [
      "V_pp = 2 V_peak",
      "V_rms = V_peak / sqrt(2)",
    ],
    example: "A signal with 2 V peak-to-peak has V_peak = 1 V and V_rms = 0.707 V. Into 50 ohm, P = 0.707^2 / 50 = 10 mW, or 10 dBm.",
  },
  "6.4": {
    summary: "Phase is the position of a sinusoid within its cycle at a given time, measured in degrees or radians. The phase difference between two signals determines whether they add constructively or destructively.",
    points: [
      "Phase is the angle phi in cos(omega t + phi).",
      "A time delay dt adds a phase lag: phi becomes phi - 360 f dt degrees.",
      "A 180 degree phase shift inverts the signal.",
      "Phase is measured relative to a reference. The absolute phase of a single signal has no meaning on its own.",
    ],
    formula: [
      "delta phi (radians) = -2 pi f dt",
      "delta phi (degrees) = -360 f dt",
    ],
    example: "A 1 GHz signal delayed by 0.25 ns has a phase lag of 360 x 1e9 x 0.25e-9 = 90 degrees.",
  },
  "6.5": {
    summary: "The period T is the time taken by one complete cycle of a periodic signal. It is the reciprocal of the frequency.",
    points: [
      "T = 1 / f.",
      "The period is measured in seconds.",
      "The period of a sum of sinusoids is the least common multiple of the individual periods, when the frequencies are integer multiples of one another.",
      "The period sets the time scale that an oscilloscope must display.",
    ],
    formula: [
      "T = 1 / f",
      "f = 1 / T",
    ],
    example: "A 100 MHz signal has T = 1 / 100e6 = 10 ns.",
  },
  "6.6": {
    summary: "Harmonics are integer multiples of a fundamental frequency. Nonlinear circuits generate them, and they can cause spurious emissions and interference.",
    points: [
      "The nth harmonic is at n times the fundamental frequency f0.",
      "Push-pull and balanced circuits suppress even-order harmonics. Odd-order harmonics remain.",
      "Harmonic levels are specified in dBc, relative to the carrier.",
      "A filter after an amplifier reduces harmonics before they reach the antenna.",
    ],
    formula: [
      "f_n = n f0",
      "Harmonic level (dBc) = P_n (dBm) - P_carrier (dBm)",
    ],
    example: "A 900 MHz carrier produces a 2nd harmonic at 1.8 GHz and a 3rd harmonic at 2.7 GHz.",
  },
  "6.7": {
    summary: "Spectral content is the set of frequencies and their amplitudes that make up a signal. It is shown as a spectrum, which reveals bandwidth, harmonics, spurs, and noise.",
    points: [
      "A spectrum plot shows amplitude or power against frequency.",
      "The spectrum of a modulated signal is spread around the carrier across its bandwidth.",
      "Spurious signals appear as narrow lines at frequencies separate from the carrier.",
      "A spectrum analyzer shows spectral content. An oscilloscope shows the time-domain waveform.",
    ],
    example: "A 2.4 GHz carrier with a 20 MHz bandwidth occupies roughly 2.39 GHz to 2.41 GHz.",
  },
  "6.8": {
    summary: "Modulation varies a carrier's amplitude, frequency, or phase in step with an information signal. It lets low-frequency information travel efficiently at RF.",
    points: [
      "Amplitude modulation (AM) varies amplitude, frequency modulation (FM) varies frequency, and phase modulation (PM) varies phase.",
      "Digital schemes map bits onto symbol states: QAM and PSK use amplitude and phase, and FSK uses frequency.",
      "Modulation creates sidebands around the carrier. The bandwidth depends on the modulation scheme and the information rate.",
      "Demodulation recovers the information from the modulated carrier.",
    ],
    formula: [
      "s(t) = A(t) cos(2 pi f_c t + phi(t))",
    ],
    example: "AM with a 1 MHz carrier and a 10 kHz tone has sidebands at 990 kHz and 1010 kHz.",
  },
  "6.9": {
    summary: "A carrier is a high-frequency sinusoid that carries information after modulation. Its frequency sets the channel and the band the signal occupies.",
    points: [
      "The carrier frequency f_c is the center of the transmitted spectrum.",
      "In suppressed-carrier schemes, the carrier itself carries no information. The information sits in the sidebands or in the phase.",
      "Carrier frequency stability matters. Drift moves the signal out of its channel.",
      "The unmodulated carrier has power P_c. Modulation adds sideband power on either side.",
    ],
    formula: [
      "Unmodulated carrier: v(t) = A cos(2 pi f_c t)",
    ],
    example: "A 2.4 GHz Wi-Fi channel is centered on its carrier frequency, and the signal spreads over about 20 MHz.",
  },
  "6.10": {
    summary: "Sidebands are the frequency components on either side of a carrier, created by modulation. Their spacing and content depend on the modulating signal.",
    points: [
      "Amplitude modulation with a tone at f_m creates sidebands at f_c + f_m and f_c - f_m.",
      "In standard AM, the upper and lower sidebands carry the same information.",
      "Single-sideband (SSB) modulation suppresses one sideband and the carrier, which saves bandwidth.",
      "In AM, the sidebands extend to the highest modulating frequency on each side of the carrier.",
    ],
    formula: [
      "AM sidebands: f_c + f_m and f_c - f_m",
      "AM occupied bandwidth = 2 f_m",
    ],
    example: "A 100 MHz carrier modulated by a 1 MHz tone has sidebands at 99 MHz and 101 MHz, and an occupied bandwidth of 2 MHz.",
  },
  "6.11": {
    summary: "Frequency mixing multiplies two signals to produce their sum and difference frequencies. Mixers use it to translate frequency in receivers and transmitters.",
    points: [
      "Ideal multiplication: cos(a) cos(b) = 0.5 [cos(a - b) + cos(a + b)].",
      "Output frequencies are f_RF + f_LO and f_RF - f_LO. Real mixers also produce harmonics of both inputs, which must be filtered.",
      "In a downconverter, the image frequency f_image = 2 f_LO - f_RF also mixes down to the same IF.",
      "Spurs from LO and RF harmonics limit the spur-free dynamic range of a mixer.",
    ],
    formula: [
      "f_IF = |f_RF - f_LO|",
      "f_image = 2 f_LO - f_RF",
    ],
    example: "RF = 2.45 GHz and LO = 2.0 GHz give IF = 450 MHz. The image is at 2 x 2.0 - 2.45 = 1.55 GHz.",
  },
  "6.12": {
    summary: "Noise is random, unwanted variation in a signal. In RF, thermal noise sets the floor that limits the smallest signal a receiver can detect.",
    points: [
      "Thermal noise power is P = k T B, where k is Boltzmann's constant, T is absolute temperature, and B is the bandwidth.",
      "Noise power rises with both bandwidth and temperature.",
      "Other noise sources include shot noise in devices, 1/f (flicker) noise at low frequency, and phase noise in oscillators.",
      "Noise is random, so it is described statistically, using power and noise density.",
    ],
    formula: [
      "P_n = k T B",
      "k = 1.38e-23 J/K",
      "At 290 K, kT is about -174 dBm/Hz",
    ],
    example: "Over 10 MHz at 290 K, the thermal noise power is -174 + 10 log10(1e7) = -174 + 70 = -104 dBm.",
  },
  "6.13": {
    summary: "Signal-to-noise ratio (SNR) is the ratio of signal power to noise power. It sets the limit on how well a system can detect or decode a signal.",
    points: [
      "SNR (dB) = 10 log10(P_signal / P_noise).",
      "Noise figure NF is the input SNR divided by the output SNR, in linear terms. It measures how much a device degrades the SNR.",
      "The minimum detectable signal depends on the SNR required by the modulation and on the noise floor.",
      "Higher-order modulations need more SNR to reach the same bit error rate.",
    ],
    formula: [
      "SNR (dB) = 10 log10(P_signal / P_noise)",
      "SNR (dB) = P_signal (dBm) - N (dBm)",
    ],
    example: "A signal at -80 dBm and noise at -100 dBm in the same bandwidth give an SNR of 20 dB.",
  },
  "6.14": {
    summary: "Signal bandwidth is the width of the frequency band a signal occupies. It sets the minimum channel width and affects the amount of noise collected and the data rate.",
    points: [
      "Occupied bandwidth is the band that contains a set share of the power, often 99 percent.",
      "For a rectangular pulse of width T, the first spectral null is at 1/T.",
      "Shannon capacity is C = B log2(1 + S/N), so bandwidth and SNR both limit the data rate.",
      "The passband bandwidth of a raised-cosine pulse with roll-off alpha is (1 + alpha) times the symbol rate.",
    ],
    formula: [
      "C = B log2(1 + S/N)",
      "Passband bandwidth = (1 + alpha) x symbol rate",
    ],
    example: "A symbol rate of 1 Msym/s with a roll-off of 0.25 gives a passband bandwidth of 1.25 MHz.",
  },
  "6.15": {
    summary: "Time-domain analysis shows how a signal changes with time, and frequency-domain analysis shows which frequencies make up the signal. Both views describe the same signal, and each reveals different problems.",
    points: [
      "An oscilloscope displays the time domain, and a spectrum analyzer displays the frequency domain.",
      "A sharp transient in the time domain spreads across a wide frequency range.",
      "Transfer functions are easiest to analyze in the frequency domain. Transients are easiest to analyze in the time domain.",
      "The Fourier transform links the two views.",
    ],
    formula: [
      "X(f) = integral of x(t) e^(-j 2 pi f t) dt",
    ],
    example: "A 1 MHz tone appears as one spectral line at 1 MHz on a spectrum analyzer. On an oscilloscope, it is a repeating sine wave with a period of 1 us.",
  },
  "7.1": {
    summary: "A lumped circuit treats each element as a single point with one voltage and one current at its terminals. A distributed circuit spreads the behavior along the length, so voltage and current change with position.",
    points: [
      "Lumped analysis is usually acceptable when the largest physical dimension is below about one tenth of a wavelength.",
      "An ideal lumped wire has no delay. A distributed model includes propagation delay, phase shift, and standing waves.",
      "Transmission-line models are the standard distributed model in RF design.",
    ],
    example: "At 1 GHz the free-space wavelength is 0.3 m, so one tenth is 3 cm. A 10 cm PCB trace is well above that limit and must be treated as distributed. The guided wavelength on a PCB is shorter than 0.3 m, so the limit is even tighter.",
  },
  "7.2": {
    summary: "The transmission line equations give voltage and current at any position along a line. The general solution is a sum of a forward wave, traveling toward the load, and a backward wave, traveling toward the source.",
    points: [
      "The solution is set by two complex amplitudes, V+ and V-, which are fixed by the source and load.",
      "The backward wave is the reflected wave. It exists only when the load does not match the line impedance.",
      "The whole line is described by its characteristic impedance Z0 and propagation constant gamma.",
    ],
    formula: [
      "V(z) = V+ x e^(-gamma z) + V- x e^(+gamma z)",
      "I(z) = (V+ x e^(-gamma z) - V- x e^(+gamma z)) / Z0",
    ],
  },
  "7.3": {
    summary: "The telegrapher's equations are two coupled first-order differential equations that relate voltage and current along a line. They follow from Kirchhoff's laws applied to a short section of line of length dz.",
    points: [
      "R and L are series resistance and inductance per unit length. G and C are shunt conductance and capacitance per unit length.",
      "Per-unit-length units: R in ohms/m, L in henries/m, G in siemens/m, C in farads/m.",
      "Solving these equations gives the transmission line equations and the propagation constant.",
    ],
    formula: [
      "dV/dz = -(R + j omega L) x I",
      "dI/dz = -(G + j omega C) x V",
    ],
  },
  "7.4": {
    summary: "Characteristic impedance Z0 is the ratio of forward voltage to forward current on a line. It depends on the line's geometry and materials, not on its length or its load.",
    points: [
      "Z0 is not a resistance that an ohmmeter can measure. It is a property of the traveling wave.",
      "A lossless line has a real Z0 equal to sqrt(L/C).",
      "Common values are 50 ohms for RF and microwave systems and 75 ohms for video and cable TV.",
      "When the load equals Z0, there is no reflection.",
    ],
    formula: [
      "Z0 = sqrt((R + j omega L) / (G + j omega C))",
      "Lossless: Z0 = sqrt(L / C)",
    ],
    example: "A line with L = 250 nH/m and C = 100 pF/m has Z0 = sqrt(250e-9 / 100e-12) = sqrt(2500) = 50 ohms.",
  },
  "7.5": {
    summary: "The propagation constant gamma describes how a wave changes with distance along a line. Its real part is attenuation and its imaginary part is phase shift per unit length.",
    points: [
      "gamma = alpha + j beta. Alpha is the attenuation constant in nepers per meter. Beta is the phase constant in radians per meter.",
      "On a lossless line gamma = j beta, so the wave does not decay.",
      "Gamma is calculated from the per-unit-length R, L, G, and C values.",
    ],
    formula: [
      "gamma = sqrt((R + j omega L) x (G + j omega C))",
      "gamma = alpha + j beta",
    ],
  },
  "7.6": {
    summary: "The attenuation constant alpha is the real part of the propagation constant. It sets how fast the wave amplitude decays along the line.",
    points: [
      "Alpha is given in nepers per meter. Converting to dB gives alpha_dB = 8.686 x alpha.",
      "Conductor loss often dominates on low-loss substrates at moderate frequencies, because skin effect raises the series resistance R with the square root of frequency. Dielectric loss can dominate on lossy substrates such as FR-4 as frequency rises.",
      "Dielectric loss also rises with frequency and depends on the loss tangent of the substrate.",
      "Low-loss approximation: alpha = R / (2 Z0) + G Z0 / 2.",
    ],
    formula: [
      "alpha (Np/m) = Re(gamma)",
      "alpha_dB (dB/m) = 8.686 x alpha (Np/m)",
    ],
    example: "A line with alpha = 0.1 Np/m loses 8.686 x 0.1 x 10 = 8.7 dB over 10 m.",
  },
  "7.7": {
    summary: "The phase constant beta is the phase change per unit length along a line. It sets the guided wavelength, which is the distance over which the phase changes by 2 pi radians.",
    points: [
      "Guided wavelength lambda_g = 2 pi / beta. It is shorter than the free-space wavelength on any line with a dielectric.",
      "Phase velocity v_p = omega / beta. On a lossless line, v_p = 1 / sqrt(LC).",
      "The electrical length of a line is its physical length divided by lambda_g, so beta sets how long a section looks to a signal.",
    ],
    formula: [
      "beta = 2 pi / lambda_g",
      "lambda_g = v_p / f",
      "Lossless: beta = omega x sqrt(LC)",
    ],
    example: "A line with v_p = 2 x 10^8 m/s has lambda_g = 2e8 / 1e9 = 0.2 m at 1 GHz.",
  },
  "7.8": {
    summary: "A lossless line has R = 0 and G = 0. It has no attenuation, its characteristic impedance is real, and it only shifts phase and reflects waves.",
    points: [
      "Z0 = sqrt(L/C) is real, and gamma = j beta.",
      "Input impedance repeats every half wavelength along the line.",
      "Standing waves persist on a lossless line that has a mismatched load, because the reflected wave keeps its full amplitude.",
      "Short low-loss lines are often treated as lossless in design.",
    ],
    formula: [
      "Zin = Z0 x (ZL + j Z0 tan(beta l)) / (Z0 + j ZL tan(beta l))",
    ],
    example: "A 50 ohm lossless line, a quarter wavelength long, terminated in 25 ohms has Zin = 50^2 / 25 = 100 ohms.",
  },
  "7.9": {
    summary: "A lossy line has R greater than zero, G greater than zero, or both. Power decays along the line, and the characteristic impedance becomes complex.",
    points: [
      "Alpha is greater than zero, so the wave amplitude falls with distance.",
      "Z0 has a small imaginary part on a lossy line.",
      "Loss reduces the amplitude of reflected waves, so the input impedance changes less with load mismatch on a long lossy line.",
    ],
    example: "A cable rated at 0.5 dB/m loses 5 dB over 10 m. Only 10^(-0.5) = 0.316, or 31.6 percent, of the input power reaches the far end.",
  },
  "7.10": {
    summary: "A reflection occurs when a wave meets a change in impedance, such as a mismatched load or a discontinuity. Part of the wave reflects back toward the source, and the reflected fraction is set by the reflection coefficient.",
    points: [
      "No reflection occurs when the load equals Z0.",
      "Reflected power travels back toward the source and is not delivered to the load. Standing waves distort the signal.",
      "Time-domain reflectometry uses reflections to locate cable faults and discontinuities.",
    ],
    formula: [
      "Gamma_L = (ZL - Z0) / (ZL + Z0)",
    ],
    example: "A 75 ohm load on a 50 ohm line gives Gamma = 25 / 125 = 0.2. The reflected power is 0.2^2 = 4 percent, and the return loss is 14 dB.",
  },
  "7.11": {
    summary: "A standing wave pattern forms when a forward wave and a reflected wave add on a mismatched line. Voltage maxima and minima stay fixed in place along the line.",
    points: [
      "A maximum forms where the two waves add in phase. A minimum forms where they cancel.",
      "Adjacent maxima are spaced lambda/2 apart.",
      "A slotted line or a vector network analyzer can measure the pattern and find the mismatch.",
    ],
    formula: [
      "|V|max = |V+| x (1 + |Gamma|)",
      "|V|min = |V+| x (1 - |Gamma|)",
    ],
    example: "With |Gamma| = 0.2 and |V+| = 1 V, the maximum is 1.2 V and the minimum is 0.8 V. Their ratio is 1.5, which is the VSWR.",
  },
  "7.12": {
    summary: "VSWR, the voltage standing wave ratio, is the ratio of the maximum to the minimum voltage magnitude on a line. It is a single number that describes the mismatch.",
    points: [
      "VSWR is 1 for a perfect match and infinite for total reflection.",
      "VSWR and |Gamma| convert to each other one to one, so either one fully describes the magnitude of the mismatch.",
      "A VSWR of 2:1 corresponds to |Gamma| = 1/3, which is a return loss of 9.5 dB.",
    ],
    formula: [
      "VSWR = (1 + |Gamma|) / (1 - |Gamma|)",
      "|Gamma| = (VSWR - 1) / (VSWR + 1)",
      "Return loss (dB) = -20 x log10(|Gamma|)",
    ],
    example: "A VSWR of 1.5 gives |Gamma| = 0.5 / 2.5 = 0.2, which is a return loss of 14 dB.",
  },
  "7.13": {
    summary: "The reflection coefficient Gamma is the complex ratio of the reflected voltage to the incident voltage at a point on the line. It gives the magnitude and phase of the mismatch.",
    points: [
      "Gamma = 0 means a perfect match. |Gamma| = 1 means full reflection, such as an open, a short, or a pure reactance.",
      "On a lossless line, |Gamma| is the same at every point. Only its phase changes.",
      "At any point, Gamma = (Z - Z0) / (Z + Z0), where Z is the impedance at that point.",
    ],
    formula: [
      "Gamma(d) = Gamma_L x e^(-j 2 beta d)",
      "Gamma = (Z - Z0) / (Z + Z0)",
    ],
    example: "With Gamma_L = 0.2 at angle 0 degrees, moving a distance lambda/8 toward the generator gives Gamma = 0.2 at -90 degrees, which is -j0.2.",
  },
  "7.14": {
    summary: "Input impedance is the impedance seen looking into a line of length l that is terminated by a load. It depends on Z0, the load impedance, and the electrical length of the line.",
    points: [
      "The input impedance repeats every lambda/2 along the line.",
      "An open or shorted line section acts as a pure reactance, which is the basis for stub design.",
      "The source sees Zin, not the load impedance.",
    ],
    formula: [
      "Zin = Z0 x (ZL + j Z0 tan(beta l)) / (Z0 + j ZL tan(beta l))",
      "Open-circuit load: Zin = -j Z0 / tan(beta l)",
    ],
    example: "A 50 ohm line that is lambda/8 long and open at the far end has beta l = pi/4, so Zin = -j50 ohms. That is a capacitive reactance.",
  },
  "7.15": {
    summary: "A quarter-wave transformer is a line section one quarter wavelength long with impedance Z1. It transforms a real load into a different real impedance at one design frequency.",
    points: [
      "The required section impedance is Z1 = sqrt(Z0 x ZL).",
      "The match works at the design frequency only. Away from it, the section is no longer a quarter wave and the reflection rises.",
      "Narrow bandwidth is the main limit. Multisection designs widen the band.",
    ],
    formula: [
      "Z1 = sqrt(Z0 x ZL)",
      "Section length = lambda / 4 at the design frequency",
    ],
    example: "To match a 100 ohm load to a 50 ohm line, Z1 = sqrt(50 x 100) = 70.7 ohms.",
  },
  "7.16": {
    summary: "A half-wave line is a section one half wavelength long. At its design frequency, its input impedance equals its load impedance, so it repeats the load without transforming it there.",
    points: [
      "At beta l = pi, tan(beta l) = 0, so Zin = ZL.",
      "Half-wave lines are used as impedance-preserving connections or delays between two parts of a circuit.",
      "The line is exact at the design frequency and its integer harmonics (2 f0, 3 f0, and so on). At other frequencies, it transforms the impedance.",
    ],
    formula: [
      "Zin = ZL when l = lambda/2",
    ],
    example: "On a coax with velocity factor 0.66, lambda_g at 1 GHz is 0.66 x 0.3 m = 0.198 m. A half-wave section is 9.9 cm long.",
  },
  "7.17": {
    summary: "A stub is a short open or shorted line section connected in parallel with the main line. A stub placed at the right distance cancels the reactive part of a load and brings the admittance to match Z0.",
    points: [
      "A single stub has two design values: its distance from the load and its length.",
      "The stub distance is chosen so the admittance real part equals the line's characteristic admittance. The stub length then cancels the remaining susceptance.",
      "Shorted stubs are common in microstrip because they are easy to build with a via to ground.",
      "A single stub matches only at one frequency.",
    ],
    formula: [
      "Shorted stub: Zs = j Z0 tan(beta l_s)",
      "Open stub: Zs = -j Z0 / tan(beta l_s)",
    ],
  },
  "7.18": {
    summary: "A transmission line resonator is a line section whose ends are open or shorted. It resonates where its length is a whole number of half wavelengths for open-open or short-short ends, or odd multiples of quarter wavelength for open-short ends.",
    points: [
      "Open-open or short-short line: resonates when l = n lambda/2.",
      "Open-short line: resonates at odd multiples of lambda/4.",
      "Losses set the quality factor Q, which sets how sharp the resonance is.",
      "Resonators are used in filters, oscillators, and matching networks.",
    ],
    formula: [
      "Half-wave resonance: f_n = n x c / (2 l sqrt(eps_eff)), n = 1, 2, 3",
      "Quarter-wave resonance: f_n = (2n - 1) x c / (4 l sqrt(eps_eff)), n = 1, 2, 3",
    ],
    example: "A microstrip half-wave resonator with l = 30 mm and eps_eff = 4 resonates at f1 = 3e8 / (2 x 0.03 x 2) = 2.5 GHz.",
  },
  "8.1": {
    summary: "Coaxial line has a center conductor inside a dielectric and a cylindrical outer shield. The fields stay inside the cable, so it is shielded and usable from DC to tens of GHz.",
    points: [
      "Z0 = (60 / sqrt(eps_r)) x ln(D/d), where D is the inner diameter of the outer conductor and d is the outer diameter of the center conductor.",
      "Common impedances are 50 ohms for RF and 75 ohms for video.",
      "Common RF connectors include SMA, N, and BNC.",
    ],
    formula: [
      "Z0 = (60 / sqrt(eps_r)) x ln(D / d)",
    ],
    example: "An air-filled coax with D/d = 2.3 has Z0 = 60 x ln(2.3) = 60 x 0.833 = 50 ohms.",
  },
  "8.2": {
    summary: "Microstrip is a conductor trace on top of a dielectric substrate, with a ground plane underneath. It is the most common planar RF transmission line.",
    points: [
      "The mode is quasi-TEM. The effective permittivity lies between 1 and the substrate permittivity eps_r.",
      "Z0 depends on the width-to-height ratio W/h. A wider trace lowers Z0.",
      "The line is open on its top side, so it radiates and couples to nearby traces more than stripline does.",
    ],
    formula: [
      "eps_eff = (eps_r + 1)/2 + (eps_r - 1)/2 x 1 / sqrt(1 + 12 h / W)",
      "Z0 = 120 pi / (sqrt(eps_eff) x (W/h + 1.393 + 0.667 x ln(W/h + 1.444))), for W/h >= 1",
    ],
    example: "For eps_r = 4.3, h = 1.6 mm, and W = 3 mm, eps_eff = 3.26 and Z0 = 51 ohms.",
  },
  "8.3": {
    summary: "Stripline is a conductor centered between two ground planes inside a dielectric. It is fully enclosed, so it radiates less and disperses less than microstrip.",
    points: [
      "The mode is a true TEM mode, because the dielectric is uniform on all sides of the conductor.",
      "Ground-to-ground spacing sets the impedance together with the conductor width.",
      "The conductor is buried in the board, so probing and tuning after fabrication are harder.",
      "Ground-plane vias are used to stitch the planes together and suppress unwanted modes.",
    ],
  },
  "8.4": {
    summary: "Coplanar waveguide (CPW) is a center strip with ground conductors on both sides, all on the same surface of the substrate, separated by narrow gaps.",
    points: [
      "Z0 depends on the strip width and the ratio of strip width to gap width.",
      "Shunt components can connect the strip to ground directly on the same layer.",
      "The slotline mode is an odd mode in which the two coplanar grounds sit at unequal potential. Air bridges or ground-to-ground connections suppress it. With a bottom ground plane, the parallel-plate mode can also occur, and vias from the coplanar grounds to that plane suppress it.",
    ],
  },
  "8.5": {
    summary: "Grounded coplanar waveguide (GCPW) is a CPW with a ground plane added on the bottom of the substrate. The bottom plane gives more control over impedance and suppresses unwanted substrate modes.",
    points: [
      "The bottom plane adds a second return path, so the impedance depends on both the gap and the substrate height.",
      "Ground vias along the coplanar grounds keep both ground planes at the same potential.",
    ],
  },
  "8.6": {
    summary: "A parallel-wire line is two parallel conductors of radius a with center-to-center spacing D, usually in air or in a low-loss dielectric. It is a balanced line.",
    points: [
      "Z0 = (120 / sqrt(eps_r)) x arccosh(D / 2a). It depends on the spacing-to-radius ratio, and on eps_r through the 1/sqrt(eps_r) factor.",
      "Parallel-wire lines have low loss in air, but they radiate and pick up interference unless they are twisted or shielded.",
      "Ladder line is a common example, used to feed antennas.",
    ],
    formula: [
      "Z0 = (120 / sqrt(eps_r)) x arccosh(D / (2a))",
    ],
    example: "With D = 10 mm, a = 1 mm, and air dielectric, Z0 = 120 x arccosh(5) = 120 x 2.292 = 275 ohms.",
  },
  "8.7": {
    summary: "A slotline is a slot cut in the ground plane of a substrate. The two sides of the slot act as the conductors of a balanced line.",
    points: [
      "Slotline is a balanced line, so it suits balanced mixers, balanced amplifiers, and some antennas.",
      "Its fields lie mostly inside the slot, so the impedance is usually higher than microstrip of the same size.",
      "Slotline must be fed with a transition from microstrip or CPW, which adds a small discontinuity.",
    ],
  },
  "8.8": {
    summary: "A waveguide is a hollow metal tube, usually rectangular, that carries waves above a cutoff frequency. It has very low loss and high power handling.",
    points: [
      "The dominant mode in rectangular waveguide is TE10. Its cutoff frequency is fc = c / (2a), where a is the wider internal dimension.",
      "Below cutoff, the wave does not propagate. The waveguide must be used above fc.",
      "WR-90 has a = 22.86 mm and is used for the 8.2 to 12.4 GHz X band.",
    ],
    formula: [
      "fc = c / (2a) for TE10",
      "c = 3 x 10^8 m/s",
    ],
    example: "For WR-90, fc = 3e8 / (2 x 0.02286) = 6.56 GHz, so the 8.2 to 12.4 GHz band is above cutoff.",
  },
  "8.9": {
    summary: "A substrate integrated waveguide (SIW) is a waveguide built inside a dielectric board. Two rows of metal vias connect the top and bottom ground planes to form the side walls.",
    points: [
      "SIW has lower loss than microstrip and can be made with standard PCB processes.",
      "Its behavior is close to that of a rectangular waveguide, with a cutoff set by the spacing between the via rows.",
      "Via spacing and diameter must be small enough to prevent leakage between vias, which limits the design.",
    ],
  },
  "8.10": {
    summary: "A differential transmission line carries two signals of equal magnitude and opposite phase. The information is in their difference, so noise that appears equally on both lines cancels out.",
    points: [
      "Differential impedance is approximately 2 x Z_odd, where Z_odd is the odd-mode impedance of one line in the pair.",
      "Common-mode impedance is approximately Z_even / 2.",
      "Coupled microstrip or stripline pairs are the usual implementation.",
      "Differential lines are standard in high-speed digital links, and they are also used for balanced RF circuits.",
    ],
    formula: [
      "Z_diff = 2 x Z_odd (approximate, loosely coupled pair)",
    ],
    example: "A pair with Z_odd = 50 ohms has Z_diff = 100 ohms, the differential impedance specified for Ethernet.",
  },
  "8.11": {
    summary: "Flexible RF cables are coaxial cables with a flexible dielectric and a braided or foil shield. They connect instruments, antennas, and modules.",
    points: [
      "Loss is specified in dB per meter or per 100 feet at a stated frequency.",
      "Bending changes the impedance and phase. Each cable has a minimum bend radius, which should not be exceeded.",
      "Semi-rigid cables have a solid outer conductor. They give more stable phase when flexed than flexible cables.",
      "Connectors are crimped or soldered to the cable.",
    ],
  },
  "8.12": {
    summary: "A discontinuity is any local change in a line's geometry or material, such as a bend, a step in width, a via, a gap, or a connector. Each one causes local reflection and can add parasitic reactance.",
    points: [
      "A step in width creates a reflection set by the two impedances on either side of the step.",
      "Vias add parasitic inductance and capacitance. The effect grows with frequency.",
      "Designers reduce discontinuities with mitred bends, tapers, and compensation, or they remove them from measurements with de-embedding.",
    ],
    formula: [
      "Gamma_step = (Z2 - Z1) / (Z2 + Z1)",
    ],
    example: "A step from 50 ohms to 25 ohms reflects Gamma = (25 - 50) / 75 = -1/3, or about 33 percent of the amplitude.",
  },
  "9.1": {
    summary: "The Smith chart is a polar plot of the reflection coefficient. It maps the impedance plane so that impedance, reflection, and line transformations can be read directly on one chart.",
    points: [
      "The chart maps normalized impedance z = Z / Z0 through Gamma = (z - 1) / (z + 1).",
      "The center of the chart is the matched point, z = 1.",
      "The outer circle, |Gamma| = 1, holds all lossless loads. Points in the upper half have positive reactance.",
      "Moving toward the generator on a lossless line means moving clockwise around the chart.",
    ],
    formula: [
      "z = Z / Z0",
      "Gamma = (z - 1) / (z + 1)",
      "z = (1 + Gamma) / (1 - Gamma)",
    ],
  },
  "9.2": {
    summary: "Normalized impedance z is the impedance divided by the reference impedance Z0. Normalizing lets one Smith chart serve any Z0.",
    points: [
      "Normalized admittance is y = 1 / z = Y / Y0.",
      "A 50 ohm reference and a 75 ohm reference need different charts unless both values are normalized.",
      "Normalized impedances near 1 are close to a match.",
    ],
    formula: [
      "z = Z / Z0",
      "y = 1 / z",
    ],
    example: "A load of 75 + j50 ohms on a 50 ohm line has z = 1.5 + j1.0.",
  },
  "9.3": {
    summary: "Each normalized impedance maps to one point on the Smith chart, and each point corresponds to one complex reflection coefficient.",
    points: [
      "The distance from the chart center equals |Gamma|.",
      "The angle of the point, measured from the positive real axis, equals the angle of Gamma.",
      "On a lossless line, moving toward the generator rotates the point clockwise by 2 beta d for a distance d.",
    ],
    formula: [
      "Gamma = (z - 1) / (z + 1)",
    ],
    example: "A real normalized impedance z = 0.5 gives Gamma = -0.5 / 1.5 = -1/3. The point sits on the real axis, one third of the way from the center to the left edge.",
  },
  "9.4": {
    summary: "A resistance circle is the set of points with one fixed normalized resistance r. On the Smith chart, each resistance circle is a circle with its center on the real axis.",
    points: [
      "Center = r / (r + 1), radius = 1 / (r + 1), on the real axis.",
      "Every resistance circle passes through the right edge point, Gamma = 1.",
      "Resistance r = 1 passes through the chart center. Resistance r = 0 is the outer circle.",
      "Large r shrinks the circle toward the right edge point.",
    ],
    formula: [
      "Center = r / (r + 1)",
      "Radius = 1 / (r + 1)",
    ],
  },
  "9.5": {
    summary: "A reactance arc is the set of points with one fixed normalized reactance x. Each arc starts at the right edge point and ends on the outer circle.",
    points: [
      "Center = (1, 1/x) and radius = |1/x|.",
      "Positive reactance arcs lie in the upper half of the chart, and negative reactance arcs lie in the lower half.",
      "The real axis is the case x = 0.",
      "Reactance arcs cross resistance circles at right angles.",
    ],
    formula: [
      "Center = (1, 1/x)",
      "Radius = |1/x|",
    ],
  },
  "9.6": {
    summary: "Moving along a lossless line toward the generator rotates the impedance around the chart center. The rotation depends only on the electrical distance moved.",
    points: [
      "Moving toward the generator is a clockwise rotation.",
      "A full turn of 360 degrees corresponds to a distance of lambda/2.",
      "A quarter-wave move rotates the point by 180 degrees, to the opposite side of the chart.",
    ],
    formula: [
      "Rotation angle (degrees) = 720 x d / lambda, clockwise toward the generator",
    ],
    example: "A load with z = 0.5 has Gamma = -1/3. Moving lambda/8 toward the generator rotates Gamma by 90 degrees clockwise, to j/3, which corresponds to z = 0.8 + j0.6.",
  },
  "9.7": {
    summary: "The admittance Smith chart is the impedance Smith chart rotated by 180 degrees. It lets you read normalized admittances directly.",
    points: [
      "Admittance y = 1 / z. On the chart, the reflection coefficient for y is -Gamma for z.",
      "Shunt elements add susceptance in parallel, so they are easier to place on the admittance chart.",
      "The admittance chart and the impedance chart share the same circles. Only their labels change.",
    ],
    formula: [
      "y = 1 / z",
      "Gamma_y = -Gamma_z",
    ],
    example: "The impedance z = 0.5 + j0.5 corresponds to y = 1 - j1.",
  },
  "9.8": {
    summary: "Smith chart moves represent impedance transformations. Each element or line section moves the impedance point along a predictable path on the chart.",
    points: [
      "A series reactance moves the point along a constant-resistance circle.",
      "A shunt susceptance moves the point along a constant-conductance circle on the admittance chart.",
      "A line section moves the point along a circle of constant |Gamma|, which is a clockwise rotation.",
    ],
    example: "The point z = 0.5 - j1.0 moves to z = 0.5 + j0 after a series reactance of +j1.0. The move follows the r = 0.5 resistance circle.",
  },
  "9.9": {
    summary: "A series element, an inductor or a capacitor, adds reactance to the load. On the Smith chart, its effect is a move along a constant-resistance circle.",
    points: [
      "A series inductor adds +j omega L. A series capacitor adds -j / (omega C).",
      "Series elements are used in L-networks and in other matching networks.",
      "The reactance needed to cancel a given load reactance equals the load reactance with the opposite sign.",
    ],
    formula: [
      "Series inductor: X = omega L",
      "Series capacitor: X = -1 / (omega C)",
    ],
    example: "At 1 GHz, a 3.18 nH inductor has X = 2 pi x 1e9 x 3.18e-9 = 20.0 ohms.",
  },
  "9.10": {
    summary: "A shunt element, placed across the line, adds susceptance. On the admittance Smith chart, its effect is a move along a constant-conductance circle.",
    points: [
      "A shunt capacitor adds +j omega C to the admittance. A shunt inductor adds -j / (omega L).",
      "Shunt elements are often paired with series elements in L-networks and pi-networks.",
      "Shunt elements are easy to place on the admittance chart, which is why designers use it for them.",
    ],
    formula: [
      "Shunt capacitor: B = omega C",
      "Shunt inductor: B = -1 / (omega L)",
    ],
    example: "At 1 GHz, a 1.59 pF shunt capacitor adds B = 2 pi x 1e9 x 1.59e-12 = 0.010 siemens, or 100 ohms of reactance.",
  },
  "9.11": {
    summary: "A single-stub match adds one open or shorted line section at a fixed distance from the load. The stub cancels the leftover susceptance, so the line sees a match at one frequency.",
    points: [
      "The stub distance is set so the real part of the admittance equals the normalized conductance of 1.",
      "The stub length is set to cancel the remaining imaginary part of the admittance.",
      "A single stub gives a narrow match, because its distance and length are fixed at one frequency.",
    ],
  },
  "9.12": {
    summary: "A double-stub match uses two stubs at fixed positions with fixed spacing between them. The two stub lengths are chosen to match the load.",
    points: [
      "Two stub lengths give two design values, so the match can cancel both parts of the admittance.",
      "Fixed spacing often uses lambda/8 or 3 lambda/8. The spacing limits which loads can be matched.",
      "Double-stub matching is narrowband, like a single stub.",
    ],
  },
  "9.13": {
    summary: "Broadband matching keeps the reflection low over a range of frequencies, not just one frequency. It uses multisection transformers, tapered lines, or resistive loading.",
    points: [
      "A single section matches well at only one frequency. Adding sections widens the match.",
      "The Smith chart shows a frequency sweep as a curve, and a good broadband match keeps the curve near the center.",
      "The bandwidth limit depends on the load's Q, which is set by its reactance and resistance.",
    ],
  },
  "9.14": {
    summary: "Constant-Q circles mark impedances that share the same Q, where Q is the ratio of reactance to resistance. They help estimate how narrow a matching network's bandwidth will be.",
    points: [
      "Q = |X| / R for a series equivalent circuit.",
      "A matching network with a high Q has a narrow bandwidth. A network with a low Q has a wide bandwidth.",
      "Unverified: the exact circle geometry on the Smith chart depends on how the source defines Q. Check against a Smith chart reference before using these circles for design.",
    ],
    formula: [
      "Q = |X| / R",
      "Bandwidth is roughly f0 / Q",
    ],
    example: "A match with Q = 10 at 1 GHz has a bandwidth of roughly 1 GHz / 10 = 100 MHz.",
  },
  "9.15": {
    summary: "Stability circles show which source or load reflection coefficients make a two-port network unstable, so it can oscillate. The circles come from the S-parameters.",
    points: [
      "If K > 1 and |Delta| < 1, the two-port is unconditionally stable. This check uses the Rollett K factor.",
      "If the test fails, the network is potentially unstable. Stability circles show which source and load reflection coefficients can cause oscillation.",
      "Delta = S11 x S22 - S12 x S21.",
    ],
    formula: [
      "Delta = S11 x S22 - S12 x S21",
      "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 x S21|)",
    ],
    example: "With S11 = 0.5, S22 = 0.6, S12 = 0.05, and S21 = 2, Delta = 0.2 and K = 2.15. Both tests pass, so the two-port is unconditionally stable.",
  },
  "10.1": {
    summary: "A two-port network has two pairs of terminals, an input port and an output port. Examples include amplifiers, filters, attenuators, and transmission lines.",
    points: [
      "Each port carries one signal in and one signal out.",
      "A two-port is fully described by a 2 x 2 matrix. Z, Y, ABCD, and S are the common forms.",
      "S-parameters are the usual form for RF work, because they use waves that can be measured directly.",
    ],
  },
  "10.2": {
    summary: "S-parameters describe a network by the waves that enter and leave each port. They are measured with every port terminated in the reference impedance.",
    points: [
      "a1 and a2 are incident waves. b1 and b2 are outgoing waves.",
      "S-parameters are measured directly with a vector network analyzer.",
      "For power-wave normalization, |a|^2 equals the incident power.",
    ],
    formula: [
      "b1 = S11 x a1 + S12 x a2",
      "b2 = S21 x a1 + S22 x a2",
    ],
    example: "With a1 = 1 and a2 = 0, if S21 = 0.5 then b2 = 0.5. The transmitted power is |S21|^2 = 25 percent of the incident power.",
  },
  "10.3": {
    summary: "S11 is the reflection coefficient at port 1 when port 2 is terminated in the reference impedance.",
    points: [
      "S11 is the input reflection coefficient, so |S11| shows how well the input is matched.",
      "For a passive network, |S11| is at most 1.",
      "The input impedance is Zin = Z0 x (1 + S11) / (1 - S11) when port 2 is matched.",
    ],
    formula: [
      "S11 = b1 / a1, with a2 = 0",
    ],
    example: "S11 = 0.2 gives VSWR = 1.5, which matches the example in 7.12.",
  },
  "10.4": {
    summary: "S21 is the forward transmission coefficient from port 1 to port 2, measured with port 2 terminated in the reference impedance.",
    points: [
      "For an amplifier, |S21| is greater than 1 in the linear region.",
      "For a passive network, insertion loss in dB = -20 x log10(|S21|).",
      "The power gain in dB is 20 x log10(|S21|).",
    ],
    formula: [
      "S21 = b2 / a1, with a2 = 0",
      "Gain (dB) = 20 x log10(|S21|)",
    ],
    example: "|S21| = 0.5 gives 20 x log10(0.5) = -6.0 dB, so 25 percent of the power is transmitted.",
  },
  "10.5": {
    summary: "S12 is the reverse transmission coefficient from port 2 to port 1, measured with port 1 terminated in the reference impedance.",
    points: [
      "S12 measures reverse isolation. In an amplifier, a small |S12| means little feedback from output to input.",
      "For a reciprocal network, S12 equals S21.",
      "Isolation in dB is -20 x log10(|S12|).",
    ],
    formula: [
      "S12 = b1 / a2, with a1 = 0",
    ],
    example: "|S12| = 0.0316 gives an isolation of 30 dB.",
  },
  "10.6": {
    summary: "S22 is the reflection coefficient at port 2 when port 1 is terminated in the reference impedance. It describes the output match.",
    points: [
      "S22 is used with S11 to check stability and to design output matching networks.",
      "A small |S22| means a good output match.",
    ],
    formula: [
      "S22 = b2 / a2, with a1 = 0",
    ],
    example: "|S22| = 0.1 gives VSWR = 1.1 / 0.9 = 1.22.",
  },
  "10.7": {
    summary: "Reflection parameters are the diagonal S-parameters of a network. For a two-port, they are S11 and S22.",
    points: [
      "Each reflection parameter is measured with the other ports matched.",
      "They describe the input and output matches separately.",
      "Reflection parameters depend on the test fixture, so calibration matters when measuring them.",
    ],
  },
  "10.8": {
    summary: "Transmission parameters are the off-diagonal S-parameters of a network. For a two-port, they are S21 and S12, which describe the wave transfer in each direction.",
    points: [
      "S21 gives forward gain or loss.",
      "S12 gives reverse transfer. For a reciprocal network, S12 equals S21.",
      "Insertion loss and isolation are usually quoted in dB.",
    ],
  },
  "10.9": {
    summary: "A multiport network has N ports and an N x N S-matrix. Each element S_ij gives the wave out of port i for a wave into port j, with all other ports matched.",
    points: [
      "A two-port has four S-parameters, and a three-port has nine. An N-port has N^2.",
      "Three-port networks include circulators and power dividers. Four-port networks include directional couplers and balanced devices.",
      "Reciprocity reduces the number of independent entries in the S-matrix.",
    ],
    formula: [
      "S_ij = b_i / a_j, with a_k = 0 for all k not equal to j",
    ],
  },
  "10.10": {
    summary: "The S-matrix collects all S-parameters for a network so that the output waves can be found from the input waves in one matrix equation.",
    points: [
      "For a two-port, [S] = [[S11, S12], [S21, S22]].",
      "A reciprocal network has a symmetric S-matrix.",
      "A lossless network satisfies S^H x S = I, where S^H is the conjugate transpose of S.",
    ],
    formula: [
      "[b] = [S] x [a]",
      "Lossless: S^H x S = I",
    ],
  },
  "10.11": {
    summary: "A reciprocal network has the same transfer in both directions, so S_ij equals S_ji. Passive networks without magnetized materials are reciprocal.",
    points: [
      "Coaxial cables, attenuators, filters, and transmission lines are reciprocal.",
      "Ferrite circulators and isolators are nonreciprocal. Amplifiers are also nonreciprocal.",
      "Reciprocity lets a measurement fix two S-parameters with one test.",
    ],
    example: "A passive attenuator with S21 = 0.5 also has S12 = 0.5.",
  },
  "10.12": {
    summary: "A passive network cannot deliver more power than it receives. Its S-parameters therefore satisfy magnitude limits.",
    points: [
      "For a passive network, the largest singular value of [S] is at most 1.",
      "For a lossless network, |S11|^2 + |S21|^2 = 1 for a two-port.",
      "A passive network with a large reflection leaves little power to transmit.",
    ],
    formula: [
      "Lossless two-port: |S11|^2 + |S21|^2 = 1",
    ],
    example: "With |S11| = 0.6 on a lossless two-port, |S21| = sqrt(1 - 0.36) = 0.8.",
  },
  "10.13": {
    summary: "A network is stable if it does not oscillate with any passive source or load. Stability is checked with the K factor and Delta from the S-parameters.",
    points: [
      "Unconditional stability requires K > 1 and |Delta| < 1.",
      "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 x S21|).",
      "If K < 1, the network may oscillate with some passive source or load. Stability circles show which terminations are safe.",
    ],
    formula: [
      "Delta = S11 x S22 - S12 x S21",
      "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 x S21|)",
    ],
    example: "With S11 = 0.8, S22 = 0.9, S12 = 0.1, and S21 = 3, Delta = 0.42 and K = -0.456. K is below 1, so the device is not unconditionally stable.",
  },
  "10.14": {
    summary: "Cascading two-ports means connecting one network's output to the next network's input. S-parameters do not multiply directly for this, so designers convert to a form that does, such as ABCD parameters.",
    points: [
      "Convert each two-port to ABCD parameters, multiply the matrices, then convert back to S-parameters.",
      "Each block can be converted to ABCD parameters with its own reference impedance, and the products stay valid.",
      "The final conversion back to S-parameters must use one chosen reference impedance, because the S-parameters depend on it.",
    ],
    formula: [
      "[ABCD]total = [ABCD]1 x [ABCD]2",
    ],
  },
  "10.15": {
    summary: "ABCD parameters, also called chain or transmission parameters, relate the input voltage and current to the output voltage and current. Cascaded networks multiply as matrices in this form.",
    points: [
      "For a series impedance Z: A = 1, B = Z, C = 0, D = 1.",
      "For a shunt admittance Y: A = 1, B = 0, C = Y, D = 1.",
      "For a lossless line of length l: A = D = cos(beta l), B = j Z0 sin(beta l), C = j sin(beta l) / Z0.",
    ],
    formula: [
      "V1 = A x V2 + B x I2",
      "I1 = C x V2 + D x I2",
    ],
  },
  "10.16": {
    summary: "Z parameters, the open-circuit impedance parameters, relate port voltages to port currents. They are defined with the other port left open.",
    points: [
      "Z11 = V1 / I1 with I2 = 0, which is the input impedance with port 2 open.",
      "Z parameters suit series-connected networks.",
      "Open circuits are hard to realize at RF, so Z parameters are rarely measured directly at high frequency.",
    ],
    formula: [
      "V1 = Z11 x I1 + Z12 x I2",
      "V2 = Z21 x I1 + Z22 x I2",
    ],
  },
  "10.17": {
    summary: "Y parameters, the short-circuit admittance parameters, relate port currents to port voltages. They are defined with the other port shorted.",
    points: [
      "Y11 = I1 / V1 with V2 = 0.",
      "Y parameters suit shunt-connected networks, and transistor models often use them at low frequency.",
      "A short circuit is easy to make at low frequency but not at RF, where the leads add inductance.",
    ],
    formula: [
      "I1 = Y11 x V1 + Y12 x V2",
      "I2 = Y21 x V1 + Y22 x V2",
    ],
  },
  "10.18": {
    summary: "A Touchstone file is a text file that stores S-parameters versus frequency for an N-port device. Its extension is .sNp, for example .s2p for a two-port.",
    points: [
      "The option line, for example '# GHz S MA R 50', sets the frequency unit, the data format (MA, DB, or RI), and the reference impedance.",
      "For a two-port in Touchstone v1, each data row lists S11, S21, S12, and S22 in that order.",
      "Each row starts with a frequency value followed by the S-parameter values.",
    ],
    example: "The option line '# GHz S MA R 50' means frequency in GHz, magnitude and angle data, and a 50 ohm reference.",
  },
  "10.19": {
    summary: "Mixed-mode S-parameters describe the differential and common-mode behavior of a balanced four-port network. They are derived from the single-ended four-port S-matrix.",
    points: [
      "The modes are differential (d) and common (c). Sdd21 is the differential transmission, and Scc21 is the common-mode transmission.",
      "Common-mode rejection is the differential-mode gain relative to the common-mode gain, CMRR = |Sdd21 / Scc21|. Sdc21 is common-to-differential conversion, a separate term that does not give the CMRR. Scd21 is differential-to-common conversion, which relates to emissions.",
      "Unverified: the exact transformation matrix and port ordering vary between tools. Confirm the convention in the tool's documentation before comparing results.",
    ],
  },
  "10.20": {
    summary: "Renormalization converts S-parameters measured with one reference impedance into S-parameters for another reference impedance.",
    points: [
      "Measurements are usually made with 50 ohms, but a device may need a different reference, such as 75 ohms.",
      "For one port, Gamma_new = (Gamma_old - r) / (1 - r x Gamma_old), where r = (Z_new - Z_old) / (Z_new + Z_old).",
      "The same transform is applied to each port of a multiport network, with matrix operations for the coupled terms.",
    ],
    formula: [
      "r = (Z_new - Z_old) / (Z_new + Z_old)",
      "Gamma_new = (Gamma_old - r) / (1 - r x Gamma_old)",
    ],
    example: "A device that is perfectly matched to 50 ohms (Gamma_old = 0) has Gamma_new = -0.2 when referred to 75 ohms, since r = 25 / 125 = 0.2.",
  },
  "11.1": {
    summary: "A source delivers maximum power to a load when the load resistance equals the source resistance, with the reactances cancelled. This is the maximum power transfer condition.",
    points: [
      "With RL = Rs, half of the source's power is dissipated in the source, so efficiency is 50 percent.",
      "If the load does not match, delivered power falls.",
      "In RF design, matching often targets noise, gain, or efficiency rather than maximum power.",
    ],
    formula: [
      "P_max = Vs^2 / (8 Rs), with Vs the peak open-circuit source voltage and RL = Rs",
    ],
    example: "A source with Vs = 1 V peak and Rs = 50 ohms delivers 1 / (8 x 50) = 2.5 mW, which is 4.0 dBm.",
  },
  "11.2": {
    summary: "Conjugate matching sets the load impedance equal to the complex conjugate of the source impedance. This gives maximum power transfer for any source impedance, real or complex.",
    points: [
      "The reactance of the load cancels the reactance of the source.",
      "The resistances still match.",
      "A matching network transforms the actual load to the conjugate of the source impedance.",
    ],
    formula: [
      "ZL = Zs*, where Zs = Rs + j Xs and ZL = Rs - j Xs",
    ],
    example: "A source of 50 + j20 ohms needs a load of 50 - j20 ohms for conjugate matching.",
  },
  "11.3": {
    summary: "An L-network uses one series element and one shunt element to match a higher resistance to a lower resistance.",
    points: [
      "The shunt element sits on the higher-resistance side. The series element sits on the lower-resistance side.",
      "Q = sqrt(Rhigh / Rlow - 1). The network is narrowband because Q is set by the two resistances.",
      "Series reactance magnitude = Q x Rlow. Shunt reactance magnitude = Rhigh / Q.",
    ],
    formula: [
      "Q = sqrt(Rhigh / Rlow - 1)",
      "Series reactance = Q x Rlow",
      "Shunt reactance = Rhigh / Q",
    ],
    example: "To match 100 ohms to 50 ohms, Q = 1. A shunt inductor with reactance +j100 across the 100 ohm side gives 50 + j50. A series capacitor with reactance -j50 cancels the imaginary part and leaves 50 ohms.",
  },
  "11.4": {
    summary: "A pi-network has a shunt element at each end and a series element between them. Its intermediate resistance sets the network's Q independently of the resistance ratio, which an L-network cannot do.",
    points: [
      "The pi-network is two L-networks joined at an intermediate resistance.",
      "The intermediate resistance is lower than both end resistances. That sets the network's Q.",
      "Pi-networks are common in power amplifier output matching and in antenna tuners.",
    ],
  },
  "11.5": {
    summary: "A T-network has two series elements and one shunt element. It is the dual of the pi-network and matches resistances in the opposite direction.",
    points: [
      "The T-network is two L-networks joined at an intermediate resistance.",
      "The intermediate resistance is higher than both end resistances.",
      "T-networks are common in filter and tuning designs.",
    ],
  },
  "11.6": {
    summary: "An ideal transformer changes impedance by the square of its turns ratio. A load impedance ZL seen through a transformer with turns ratio n appears as n^2 x ZL at its primary.",
    points: [
      "Zin = n^2 x ZL, where n = N1 / N2.",
      "Real transformers have magnetizing inductance and leakage, which limit the bandwidth at low frequency and high frequency.",
      "At RF, matching is usually done with coupled lines, baluns, or transmission-line transformers.",
    ],
    formula: [
      "Zin = n^2 x ZL",
      "n = N1 / N2",
    ],
    example: "A 2:1 turns ratio transforms a 50 ohm load to 4 x 50 = 200 ohms at the primary.",
  },
  "11.7": {
    summary: "Transmission-line matching uses a line section, usually a quarter wave, to transform impedance without lumped components.",
    points: [
      "The quarter-wave transformer in 7.15 is the simplest form, with Z1 = sqrt(Z0 x ZL).",
      "Stubs in 9.11 are a second form of transmission-line matching.",
      "A single line section, such as one quarter-wave or stub match, is narrowband, because it is a fixed electrical length at one frequency. Multisection line transformers in 11.11 widen the band.",
    ],
  },
  "11.8": {
    summary: "A single stub is a short or open line section placed at a fixed distance from the load. It cancels the susceptance that remains after the line is moved to a suitable point.",
    points: [
      "The stub distance and length are both needed to match.",
      "The stub is placed where the admittance real part equals the reference conductance.",
      "A single stub gives a narrowband match.",
    ],
  },
  "11.9": {
    summary: "A double-stub match uses two stubs at a fixed spacing, which lets two stub lengths match the load.",
    points: [
      "The first stub is placed at a fixed distance from the load, and the second stub is placed at the fixed spacing.",
      "The two stub lengths are chosen to cancel the susceptance that remains.",
      "The spacing limits which loads can be matched. Check the Smith chart for each design.",
    ],
  },
  "11.10": {
    summary: "Broadband matching keeps the reflection low over a range of frequencies. The usual methods are multisection transformers, tapered lines, and resistive loading.",
    points: [
      "A single section gives a narrow match. More sections give a wider one.",
      "The Bode-Fano theory sets the best achievable match for a load with a given Q.",
      "Wider bandwidth costs more length, more components, or more loss.",
    ],
  },
  "11.11": {
    summary: "A multisection transformer is a cascade of quarter-wave sections with stepped impedances. Its design gives a flat response over a wider band than a single section.",
    points: [
      "Binomial designs give a maximally flat response. Chebyshev designs give equal ripple across the band.",
      "More sections give a wider band or a lower ripple, but the total length grows with the number of sections.",
      "Each section is a quarter wave at the center frequency.",
    ],
  },
  "11.12": {
    summary: "Real matching elements have loss, so part of the power is dissipated in the network instead of reaching the load.",
    points: [
      "Inductor loss is modeled as a series resistance. Its value is the reactance divided by the component Q.",
      "Higher-Q networks have higher loss in their components, so high transformation ratios cost more efficiency.",
      "Measure component Q at the frequency of use, because Q varies with frequency.",
    ],
    formula: [
      "Series resistance = X / Q_component",
    ],
    example: "A 10 nH inductor at 1 GHz has X = 2 pi x 1e9 x 10e-9 = 62.8 ohms. With Q = 30, its series resistance is 62.8 / 30 = 2.1 ohms.",
  },
  "11.13": {
    summary: "Matching bandwidth is the frequency range over which the reflection stays below a set limit, such as a VSWR of 2:1.",
    points: [
      "For a narrowband match, the bandwidth is roughly f0 / Q.",
      "A higher transformation ratio gives a higher Q and a narrower band.",
      "The reflection limit, such as VSWR 2:1 or |Gamma| below 1/3, sets where the band ends.",
    ],
    formula: [
      "Bandwidth is roughly f0 / Q",
    ],
    example: "A match with Q = 5 at 2 GHz has a bandwidth of roughly 2 GHz / 5 = 400 MHz.",
  },
  "11.14": {
    summary: "Noise matching chooses the source impedance that gives the lowest noise figure. That impedance is usually not the same as the impedance for maximum power transfer.",
    points: [
      "Noise parameters are Fmin, Rn, and Yopt, the optimum source admittance.",
      "A low-noise amplifier often trades some power gain for a better noise figure by moving away from the power match.",
      "Noise matching and power matching are both checked when designing an LNA input.",
    ],
    formula: [
      "F = Fmin + (Rn / Gs) x |Ys - Yopt|^2, where Gs = Re(Ys)",
    ],
  },
  "11.15": {
    summary: "Load matching makes a source, such as a power amplifier, see the load impedance it needs for its best power, efficiency, or linearity. A matching network between the amplifier and the antenna sets this impedance.",
    points: [
      "The required load impedance is set by the device, not by the reference impedance alone.",
      "Load-pull measurements find the best load for power, efficiency, or linearity.",
      "A load that is off target reduces output power and can change linearity.",
    ],
  },
  "12.1": {
    summary: "RF resistors are thin-film or thick-film chip resistors chosen for low series inductance. Above a few hundred MHz, lead and body inductance makes the impedance differ from the DC resistance.",
    points: [
      "Wirewound resistors have large series inductance and are a poor choice at RF. Thin-film chip resistors are preferred.",
      "Series inductance raises the impedance magnitude above R as frequency increases.",
      "Resistors serve as terminations, bias dividers, and loss pads in RF circuits.",
    ],
    formula: [
      "|Z| approx. sqrt(R^2 + (2 pi f L)^2), for a resistor R with series inductance L",
    ],
    example: "A 50 ohm resistor with 1 nH of series inductance at 1 GHz: 2 pi x 1e9 x 1e-9 = 6.28 ohm, so |Z| = sqrt(50^2 + 6.28^2) = 50.39 ohm.",
  },
  "12.2": {
    summary: "High-frequency capacitors are usually multilayer ceramic (MLCC) chips used to block DC or bypass RF to ground. Their useful range ends at the self-resonant frequency, where lead and electrode inductance take over.",
    points: [
      "C0G (NP0) ceramic dielectric has stable, low-loss behavior and is the usual choice for RF.",
      "Equivalent series inductance (ESL) limits the high-frequency range of a capacitor.",
      "Parallel capacitors of different values (for example 100 pF and 10 nF) keep the impedance low over a wider band.",
    ],
    formula: [
      "X_C = 1 / (2 pi f C)",
    ],
    example: "100 pF at 1 GHz: X_C = 1 / (2 pi x 1e9 x 100e-12) = 1.59 ohm.",
  },
  "12.3": {
    summary: "RF inductors are air-core, wirewound, multilayer chip, or on-chip spiral parts. They store energy in a magnetic field, and their quality factor and self-resonant frequency limit their RF performance.",
    points: [
      "Air-core inductors have high Q but are large. Chip inductors trade some Q for size.",
      "Inter-winding capacitance sets the self-resonant frequency. Above it, the inductor looks capacitive.",
      "On-chip spiral inductors have lower Q because of resistive loss in the silicon substrate.",
    ],
    formula: [
      "X_L = 2 pi f L",
    ],
    example: "10 nH at 2.4 GHz: X_L = 2 pi x 2.4e9 x 10e-9 = 150.8 ohm.",
  },
  "12.4": {
    summary: "Parasitic resistance is unwanted series resistance in conductors, leads, and component bodies. At RF it adds loss and thermal noise, and it lowers the Q of reactive parts.",
    points: [
      "Skin effect confines current to a thin surface layer, so conductor resistance rises with frequency.",
      "Dielectric loss tangent adds loss in capacitors and substrates, which acts like a parallel resistance.",
      "Series resistance reduces Q and increases the insertion loss of matching networks.",
    ],
    formula: [
      "Skin depth delta = 1 / sqrt(pi f mu0 sigma)",
      "mu0 = 4 pi x 1e-7 H/m",
    ],
    example: "Copper (sigma = 5.8e7 S/m) at 1 GHz: delta = 1 / sqrt(pi x 1e9 x 4 pi x 1e-7 x 5.8e7) = 2.1 micrometers.",
  },
  "12.5": {
    summary: "Parasitic inductance is unwanted series inductance from leads, pads, vias, and bond wires. At RF, these short paths add enough reactance to change circuit behavior.",
    points: [
      "Long leads and thin traces add more inductance than most designers expect at RF.",
      "Parasitic inductance lowers the self-resonant frequency of capacitors and the effective value of matching elements.",
      "Short leads, nearby ground vias, and surface-mount parts reduce parasitic inductance.",
    ],
    formula: [
      "X_Lpar = 2 pi f L_par",
    ],
    example: "A 1 nH lead at 2 GHz: X = 2 pi x 2e9 x 1e-9 = 12.57 ohm, which is large compared with a 50 ohm system.",
  },
  "12.6": {
    summary: "Parasitic capacitance is unwanted capacitance between conductors, between leads, or across a device body. It loads RF nodes and combines with inductance to set resonances.",
    points: [
      "Inter-winding capacitance in inductors and transformers limits their high-frequency performance.",
      "Pad-to-ground and trace-to-ground capacitance shifts the values in matching networks.",
      "Stray capacitance across an inductor creates a parallel resonance that can be near the operating band.",
    ],
    formula: [
      "f = 1 / (2 pi sqrt(L C))",
    ],
    example: "A 5 pF stray capacitance across a 10 nH inductor: f = 1 / (2 pi sqrt(10e-9 x 5e-12)) = 712 MHz.",
  },
  "12.7": {
    summary: "Self-resonant frequency (SRF) is the frequency where a component's reactance is zero and it behaves as a pure resistance. Above SRF, an inductor acts as a capacitor and a capacitor acts as an inductor.",
    points: [
      "For a practical inductor, SRF is set by its inductance L and its parasitic capacitance C_par.",
      "Use a component only well below its SRF if you need the reactance it was chosen for.",
      "SRF is a main selection criterion for RF chokes and bypass capacitors.",
    ],
    formula: [
      "f_SRF = 1 / (2 pi sqrt(L C_par))",
    ],
    example: "A 10 nH inductor with 0.1 pF of parasitic capacitance: f_SRF = 1 / (2 pi sqrt(10e-9 x 0.1e-12)) = 5.03 GHz.",
  },
  "12.8": {
    summary: "Component quality factor (Q) is the ratio of reactance to series resistance for an inductor or capacitor. Higher Q means lower loss and sharper resonance.",
    points: [
      "Q falls as frequency approaches the self-resonant frequency.",
      "Conductor skin effect, dielectric loss, and substrate loss all reduce Q.",
      "A matching network built from low-Q parts has more loss and a wider, less selective response.",
    ],
    formula: [
      "Q = X / R = 2 pi f L / R (inductor, series loss R)",
    ],
    example: "A 10 nH inductor at 2.4 GHz with 2.5 ohm of series resistance: Q = 150.8 / 2.5 = 60.3.",
  },
  "12.9": {
    summary: "An RF transformer couples energy between windings or lines to change impedance, provide isolation, or convert between balanced and unbalanced signals. Its bandwidth is limited by magnetizing inductance at low frequency and by leakage and winding capacitance at high frequency.",
    points: [
      "Impedance ratio equals the square of the turns ratio.",
      "Transmission-line transformers, often built with ferrite cores, give much wider bandwidth than conventional wound transformers.",
      "Insertion loss rises at the band edges, where the transformer stops coupling efficiently.",
    ],
    formula: [
      "Z_in = n^2 x Z_load, where n = N1 / N2 (turns ratio)",
    ],
    example: "A 4:1 impedance transformer (n = 2) loaded with 50 ohm presents Z_in = 4 x 50 = 200 ohm to its primary.",
  },
  "12.10": {
    summary: "A balun converts between a single-ended (unbalanced) line, such as coaxial cable, and a balanced line, such as a two-wire feed. The name comes from balanced-unbalanced.",
    points: [
      "Used to feed balanced antennas such as dipoles and to drive push-pull amplifiers.",
      "Common types are transformer baluns, coaxial choke baluns, and lumped-element or Marchand baluns.",
      "A coaxial choke balun also suppresses common-mode current on the cable shield.",
    ],
  },
  "12.11": {
    summary: "An RF choke is an inductor that passes DC and blocks RF current. It keeps RF out of a DC supply or bias line.",
    points: [
      "Choose the inductance so its reactance is high at the lowest frequency of interest.",
      "The choke's self-resonant frequency must be above the operating band, or the choke stops blocking.",
      "At microwave frequencies, a quarter-wavelength line stub can serve as a choke.",
    ],
    formula: [
      "X_L = 2 pi f L",
    ],
    example: "A 1 uH choke at 100 MHz: X_L = 2 pi x 1e8 x 1e-6 = 628 ohm.",
  },
  "12.12": {
    summary: "Ferrite components are beads, cores, and sleeves made of magnetic ferrite material. They add lossy impedance over a set frequency range, which suppresses EMI and common-mode noise.",
    points: [
      "A ferrite bead acts as a resistive loss at high frequency, which damps resonances and attenuates noise.",
      "Impedance depends on material and geometry, and it peaks over a band rather than staying constant.",
      "Ferrite cores are used in transformers, baluns, and cable chokes on power and signal lines.",
    ],
  },
  "12.13": {
    summary: "An attenuator is a passive network that reduces signal power by a known number of decibels. Fixed attenuators are common in test setups and in amplifier chains.",
    points: [
      "Pi and T resistive networks are the usual forms. They are designed for a reference impedance, often 50 ohm.",
      "Attenuation in dB is 10 log10(P_in / P_out) for power.",
      "An attenuator placed between mismatched stages improves the match seen by each stage.",
    ],
    formula: [
      "A_dB = 10 log10(P_in / P_out)",
    ],
    example: "A 20 dB attenuator with 1 W input delivers 10 mW: 10 log10(1 / 0.01) = 20 dB.",
  },
  "12.14": {
    summary: "A directional coupler is a four-port device that samples a known fraction of the power traveling in one direction. It lets an instrument read forward power without interrupting the main line.",
    points: [
      "Coupling factor is the ratio of input power to coupled-port power, in dB.",
      "Directivity is the ratio of coupled power for a forward wave to coupled power for a reverse wave. High directivity means accurate reflection readings.",
      "Used for power monitoring, reflection measurement, and feedback leveling.",
    ],
    formula: [
      "Coupling (dB) = 10 log10(P_in / P_coupled)",
      "Directivity (dB) = 10 log10(P_coupled / P_isolated)",
    ],
    example: "A 20 dB coupler with 1 W input gives 10 mW at the coupled port: 10 log10(1 / 0.01) = 20 dB.",
  },
  "12.15": {
    summary: "A power splitter divides one input into two or more outputs. An ideal N-way split gives each output 1/N of the input power.",
    points: [
      "A two-way ideal split gives each output half the power, or -3 dB.",
      "A Wilkinson splitter gives matched ports and isolation between outputs, using a resistor between them.",
      "Real splitters add insertion loss beyond the ideal split.",
    ],
    formula: [
      "Ideal output per port = P_in / N",
      "Ideal split loss (dB) = 10 log10(N)",
    ],
    example: "A 4-way ideal split of 1 W gives 0.25 W per port, a loss of 10 log10(4) = 6.02 dB.",
  },
  "12.16": {
    summary: "A power combiner merges several input signals into one output. For in-phase inputs of unequal power, the output is set by the voltage sum, not the power sum.",
    points: [
      "In a lossless Wilkinson combiner with in-phase inputs, the output power is (sqrt(P1) + sqrt(P2))^2 / 2. The simple sum of the input powers holds only when the inputs have equal power.",
      "Isolation between inputs keeps one source from loading another. Wilkinson combiners provide this isolation.",
      "Out-of-phase power is dissipated in the isolation resistor rather than reaching the output.",
    ],
    formula: [
      "Ideal Wilkinson output (in phase) = (sqrt(P1) + sqrt(P2))^2 / 2",
      "Equal inputs (P1 = P2 = P): P_out = 2P",
    ],
    example: "Two 10 W amplifiers feeding an ideal lossless Wilkinson combiner in phase give (sqrt(10) + sqrt(10))^2 / 2 = 20 W at the output. With 10 W and 2.5 W in phase, the output is (3.162 + 1.581)^2 / 2 = 11.25 W.",
  },
  "13.1": {
    summary: "A spectrum analyzer displays signal amplitude against frequency. It is the main tool for checking spectral purity, harmonics, spurs, and occupied bandwidth.",
    points: [
      "Swept-tuned analyzers step through frequency. Real-time analyzers capture a span in one acquisition.",
      "Main settings are resolution bandwidth (RBW), video bandwidth (VBW), span, reference level, and sweep time.",
      "The displayed noise floor falls as RBW narrows.",
    ],
    formula: [
      "Change in displayed noise (dB) = 10 log10(RBW_new / RBW_old)",
    ],
    example: "Reducing RBW from 1 MHz to 10 kHz (a factor of 100) lowers the displayed noise by 10 log10(100) = 20 dB.",
  },
  "13.2": {
    summary: "A vector network analyzer (VNA) measures the complex S-parameters of a device, giving magnitude and phase across frequency. It is the standard instrument for characterizing RF components and amplifiers.",
    points: [
      "A two-port device is described by S11, S21, S12, and S22.",
      "Calibration removes systematic errors from cables, adapters, and the instrument. Common methods are SOLT (short, open, load, thru) and TRL (thru, reflect, line).",
      "A VNA can also display Smith charts, group delay, and time-domain responses.",
    ],
    formula: [
      "S21 = b2 / a1 (with port 2 terminated in a matched load)",
    ],
    example: "If a1 = 1 and b2 = 0.5, then S21 = 0.5, which is 20 log10(0.5) = -6.02 dB.",
  },
  "13.3": {
    summary: "A scalar network analyzer measures only the magnitude of transmission or reflection, without phase. It is simpler and cheaper than a VNA, and it suits gain and return-loss sweeps.",
    points: [
      "It uses a detector and a directional coupler at each port.",
      "Without phase, it cannot give complex impedance or group delay.",
      "It is enough for many production tests where only magnitude limits apply.",
    ],
  },
  "13.4": {
    summary: "An RF signal generator produces a controlled carrier at a set frequency and output level, with optional modulation. It is the stimulus source for receiver and amplifier tests.",
    points: [
      "Key specifications are frequency range, output level accuracy, phase noise, and spurious and harmonic levels.",
      "Analog generators give simple CW and AM/FM. Vector signal generators use I/Q modulation to produce digital standards.",
      "Output power is quoted in dBm, where P_dBm = 10 log10(P_mW).",
    ],
    formula: [
      "P_dBm = 10 log10(P_mW)",
    ],
    example: "0 dBm = 1 mW, and +10 dBm = 10 mW.",
  },
  "13.5": {
    summary: "An RF power meter measures average RF power using a thermal or diode sensor. It is the reference instrument for absolute power calibration.",
    points: [
      "Thermal sensors (thermocouple or thermistor) measure true average power independent of waveform.",
      "Diode sensors respond quickly and are sensitive, but they need waveform-dependent correction for modulated signals.",
      "The sensor's calibration factor corrects its response at each frequency.",
    ],
    formula: [
      "P_dBm = 10 log10(P_mW)",
    ],
    example: "0.25 W = 250 mW, which is 10 log10(250) = 23.98 dBm.",
  },
  "13.6": {
    summary: "A frequency counter measures the frequency of a signal by counting its cycles during a set gate time. It gives the most accurate frequency reading of the common instruments.",
    points: [
      "Resolution equals 1 divided by the gate time. A 1 s gate gives 1 Hz resolution.",
      "Accuracy is set by the time base, usually a crystal oscillator specified in parts per million (ppm).",
      "Microwave counters use a prescaler to divide the input frequency before counting.",
    ],
    formula: [
      "Resolution = 1 / t_gate",
    ],
    example: "A 10 ms gate gives a resolution of 1 / 0.01 s = 100 Hz.",
  },
  "13.7": {
    summary: "An oscilloscope plots voltage against time, which shows waveform shape, timing, and rise and fall times. Its bandwidth limits the fastest edges it can measure accurately.",
    points: [
      "Rise time is approximately 0.35 divided by the scope bandwidth.",
      "Probe loading and long ground leads add inductance and capacitance that distort fast RF signals.",
      "For RF signals above a few GHz, a spectrum analyzer or VNA is usually the better tool.",
    ],
    formula: [
      "Rise time approx. 0.35 / BW",
    ],
    example: "A scope with 350 MHz bandwidth has a rise time of about 0.35 / 350e6 = 1 ns.",
  },
  "13.8": {
    summary: "A noise source is a calibrated broadband noise generator that switches between a hot and a cold state. It is used to measure noise figure by the Y-factor method.",
    points: [
      "Excess noise ratio (ENR) states the excess noise power of the hot state over the cold state, in dB.",
      "The cold state is normally a 290 K reference load.",
      "The ENR value is a calibration result and sets the accuracy of the noise figure measurement.",
    ],
    formula: [
      "ENR (dB) = 10 log10((T_hot - 290) / 290)",
    ],
    example: "An ENR of 0 dB means T_hot = 580 K, because (T_hot - 290) / 290 = 1.",
  },
  "13.9": {
    summary: "A tracking generator is a swept source that moves in step with a spectrum analyzer. Together they measure the scalar frequency response of a device.",
    points: [
      "The generator and analyzer tune together, so the analyzer shows the device response at each frequency.",
      "This gives transmission and reflection plots without a VNA.",
      "A through-connection normalization removes the response of the generator and cables.",
    ],
  },
  "13.10": {
    summary: "A directional coupler used for measurement samples forward and reflected power so the reflection coefficient can be computed. It is the basis of return-loss and VSWR measurements.",
    points: [
      "Reflection coefficient magnitude is |Gamma| = sqrt(P_reflected / P_incident).",
      "Return loss in dB is -20 log10(|Gamma|), and VSWR = (1 + |Gamma|) / (1 - |Gamma|).",
      "Directivity sets the lowest reflection that the measurement can resolve correctly.",
    ],
    formula: [
      "|Gamma| = sqrt(P_r / P_i)",
      "RL (dB) = -20 log10(|Gamma|)",
      "VSWR = (1 + |Gamma|) / (1 - |Gamma|)",
    ],
    example: "If P_r / P_i = 0.01, then |Gamma| = 0.1, RL = 20 dB, and VSWR = 1.1 / 0.9 = 1.22.",
  },
  "13.11": {
    summary: "Measurement calibration removes known systematic errors from the test setup by measuring standards with known responses. Random noise and drift after calibration are not corrected.",
    points: [
      "Systematic errors include directivity, source match, load match, and frequency response.",
      "SOLT is the standard method for coaxial measurements. TRL is used for fixtures and when standards are not ideal.",
      "Set the calibration reference plane at the device connector, and recalibrate after changing cables or after large temperature changes.",
    ],
  },
  "13.12": {
    summary: "Connector type sets the usable frequency range and the repeatability of a measurement. Cable handling controls loss and phase stability.",
    points: [
      "Check the manufacturer datasheet for the upper frequency limit of each connector type before use.",
      "Tighten SMA connectors to about 0.9 N.m (8 in-lb) with a torque wrench. Overtightening damages the threads.",
      "Sharp bends and repeated flexing change cable phase and loss. Use phase-stable test cables and keep them in place during calibration.",
    ],
  },
  "14.1": {
    summary: "RF diodes are used for detection, mixing, switching, limiting, and frequency multiplication. Their junction capacitance and series resistance limit how high in frequency they work.",
    points: [
      "The diode current follows the Shockley equation, which is exponential in forward voltage.",
      "Junction capacitance and series resistance set the frequency limit of each diode type.",
      "Diode type is chosen by the job: detector, mixer, switch, or limiter.",
    ],
    formula: [
      "I = Is (exp(V / (n Vt)) - 1)",
      "Vt = kT / q = 25.9 mV at 300 K",
    ],
    example: "With Is = 1e-12 A, n = 1, and V = 0.6 V: I = 1e-12 x exp(0.6 / 0.02585) = 1e-12 x 1.2e10 = 12 mA.",
  },
  "14.2": {
    summary: "A PIN diode has a lightly doped intrinsic layer between its p and n regions. Its RF resistance is set by the DC bias current, which makes it useful as a switch or attenuator.",
    points: [
      "Forward bias gives a low RF resistance. Reverse bias gives a high resistance and low capacitance.",
      "RF resistance falls as forward DC current rises.",
      "Because the DC current sets RF attenuation, PIN diodes make voltage-controlled attenuators and switches.",
    ],
  },
  "14.3": {
    summary: "A Schottky diode is a metal-semiconductor junction with a lower forward voltage and faster switching than a silicon PN junction. It is widely used in RF mixers and detectors.",
    points: [
      "Its forward voltage is lower than that of a silicon PN diode, which helps small-signal detection.",
      "It stores little minority charge, so it switches quickly.",
      "Low junction capacitance makes it useful in high-frequency mixers.",
    ],
  },
  "14.4": {
    summary: "A varactor is a diode operated in reverse bias whose junction capacitance changes with the applied voltage. It is used as a voltage-controlled capacitor in tuning circuits.",
    points: [
      "Capacitance falls as reverse voltage rises.",
      "Varactors tune VCOs, tunable filters, and phase shifters.",
      "Tuning ratio (maximum capacitance divided by minimum) and Q set the tuning range and the phase noise.",
    ],
    formula: [
      "C(V_R) = C0 / (1 + V_R / V_bi)^m, with m about 0.5 for an abrupt junction",
    ],
    example: "With C0 = 10 pF, V_bi = 0.7 V, m = 0.5, and V_R = 3.3 V: C = 10 / sqrt(1 + 3.3 / 0.7) = 10 / 2.39 = 4.18 pF. These are illustrative values.",
  },
  "14.5": {
    summary: "A bipolar junction transistor (BJT) is a current-controlled device with high transconductance and good linearity at moderate RF frequencies. It is widely used in RF amplifiers and oscillators.",
    points: [
      "Collector current rises exponentially with base-emitter voltage.",
      "Transconductance gm is proportional to collector current, so the bias current sets the gain.",
      "Base resistance and the base-emitter and base-collector capacitances limit the high-frequency gain.",
    ],
    formula: [
      "I_C = I_S exp(V_BE / V_T)",
      "gm = I_C / V_T, with V_T = 25.9 mV at 300 K",
    ],
    example: "At I_C = 10 mA: gm = 0.01 / 0.02585 = 0.387 S.",
  },
  "14.6": {
    summary: "RF MOSFETs are metal-oxide-semiconductor transistors used in RF power and low-power circuits. The gate is insulated, so the input draws almost no DC current.",
    points: [
      "Laterally diffused MOS (LDMOS) is common in high-power amplifiers, such as base-station PAs at frequencies up to a few GHz.",
      "CMOS is used for low-power and highly integrated RF transceivers.",
      "In the square-law model, transconductance rises with drain current and falls with gate overdrive.",
    ],
    formula: [
      "gm = 2 I_D / (V_GS - V_TH)  (square-law model)",
    ],
    example: "With I_D = 20 mA and V_GS - V_TH = 0.2 V: gm = 2 x 0.02 / 0.2 = 0.2 S.",
  },
  "14.7": {
    summary: "A high electron mobility transistor (HEMT) uses a heterojunction between two semiconductors to form a two-dimensional electron gas (2DEG) channel. The channel gives high electron mobility and low noise.",
    points: [
      "The 2DEG forms at the interface between a wide-bandgap layer and a narrow-bandgap layer.",
      "HEMTs give low noise figures at high frequencies, so they are common in LNAs.",
      "Pseudomorphic (pHEMT) and metamorphic (mHEMT) variants improve performance further.",
    ],
  },
  "14.8": {
    summary: "GaAs transistors are field-effect and bipolar devices built on gallium arsenide. Gallium arsenide has higher electron mobility than silicon, and its semi-insulating substrate supports low-loss passive circuits.",
    points: [
      "Electron mobility in GaAs is about 8500 cm^2/V.s at low field, compared with about 1400 for silicon.",
      "GaAs is common in handset power amplifiers and low-noise front ends.",
      "Its breakdown voltage is lower than GaN's, so its power density is lower.",
    ],
  },
  "14.9": {
    summary: "GaN transistors are wide-bandgap devices with high breakdown voltage and high power density. They are used for high-power RF at microwave frequencies.",
    points: [
      "The bandgap of GaN is about 3.4 eV, compared with 1.12 eV for silicon.",
      "High power density allows compact PAs for radar, base stations, and satellite links.",
      "GaN needs higher drain voltage and careful thermal design.",
    ],
  },
  "14.10": {
    summary: "SiGe HBTs are silicon-germanium heterojunction bipolar transistors. The germanium in the base layer gives high transit frequency while keeping the silicon process.",
    points: [
      "A SiGe base layer lowers base resistance and raises fT and fmax.",
      "SiGe can be integrated with CMOS on one chip (BiCMOS), which lowers the cost of RF ICs.",
      "SiGe is used in many millimeter-wave ICs, including 77 GHz automotive radar front ends.",
    ],
  },
  "14.11": {
    summary: "Semiconductor noise comes from thermal agitation, the discrete nature of charge carriers, and trapping at interfaces. These sources set the minimum noise an active device can add.",
    points: [
      "Thermal (Johnson) noise is present in every resistive element and does not depend on bias.",
      "Shot noise appears wherever DC current crosses a junction, and it rises with current.",
      "Flicker (1/f) noise dominates at low frequency and is set by device process quality.",
    ],
    formula: [
      "Thermal noise voltage: v_n = sqrt(4 k T R B)",
      "k = 1.381e-23 J/K, T = 290 K",
    ],
    example: "A 50 ohm resistor at 290 K over 1 MHz: v_n = sqrt(4 x 1.381e-23 x 290 x 50 x 1e6) = 0.895 microvolts rms.",
  },
  "14.12": {
    summary: "A high-frequency transistor model is an equivalent circuit that represents the device at RF. The hybrid-pi model is the common small-signal form used for BJTs and FETs.",
    points: [
      "The hybrid-pi model includes transconductance gm, the input and feedback capacitances, base or gate resistance, and output resistance.",
      "Model parameters are extracted from S-parameter measurements at several bias points.",
      "A model fits well within its range but loses accuracy near and above fT.",
    ],
    formula: [
      "fT approx. gm / (2 pi (C_pi + C_mu)) for a BJT",
    ],
    example: "With gm = 0.387 S (from the 14.5 example) and C_pi + C_mu = 1 pF: fT = 0.387 / (2 pi x 1e-12) = 61.6 GHz.",
  },
  "14.13": {
    summary: "Parasitic effects are unwanted package, bond-wire, pad, and layout elements that degrade RF performance. At high frequency they can limit gain, shift matching, and cause instability.",
    points: [
      "Bond wires and package leads add series inductance. Pads and substrate add shunt capacitance.",
      "Feedback through the gate-drain or base-collector capacitance can make an amplifier unstable.",
      "Short bond wires, ground vias, and careful layout reduce parasitic effects.",
    ],
  },
  "14.14": {
    summary: "Transit frequency (fT) is the frequency where the short-circuit current gain of a device falls to unity (0 dB). It is the main figure of merit for how fast a transistor can switch.",
    points: [
      "A higher fT supports higher gain and operating frequency.",
      "fT rises with bias current up to a point, where velocity saturation or high-current effects limit it.",
      "fT is measured from S-parameters or extracted from a device model.",
    ],
    formula: [
      "fT = gm / (2 pi C_gs) for a FET",
    ],
    example: "With gm = 0.1 S and C_gs = 0.5 pF: fT = 0.1 / (2 pi x 0.5e-12) = 31.8 GHz.",
  },
  "14.15": {
    summary: "Maximum oscillation frequency (fmax) is the frequency where the unilateral power gain of a device falls to unity. It is the upper limit for a device to provide power gain with a passive matched network.",
    points: [
      "fmax depends on fT and on gate resistance and gate-drain capacitance, so a low-resistance gate raises fmax.",
      "Unverified: fmax is often estimated with the approximation below. The exact value depends on the device model and on the extraction method.",
      "A device with fmax well above the operating frequency has enough gain margin for matching losses.",
    ],
    formula: [
      "fmax approx. sqrt(fT / (8 pi R_g C_gd))",
    ],
    example: "With fT = 30 GHz, R_g = 2 ohm, and C_gd = 0.1 pF: fmax approx. sqrt(30e9 / (8 pi x 2 x 0.1e-12)) = 77 GHz. This is an approximation and is illustrative only.",
  },
  "15.1": {
    summary: "Amplifiers are grouped by their bias class, which sets the conduction angle and the trade-off between linearity and efficiency. They are also grouped by function, such as LNA, driver, or power amplifier.",
    points: [
      "Class A conducts over the full cycle. It is the most linear, but its ideal efficiency is at most 50% for transformer coupling (25% for a resistive load).",
      "Class B conducts over half the cycle, with ideal maximum efficiency of 78.5%.",
      "Class AB sits between A and B and is the common compromise for linear RF power amplifiers.",
      "Class C conducts for less than half the cycle. It is efficient but nonlinear, so it suits constant-envelope signals.",
    ],
    formula: [
      "Ideal maximum efficiency: class A 50% (transformer-coupled) or 25% (resistive load); class B pi/4 = 78.5%",
    ],
  },
  "15.2": {
    summary: "A small-signal amplifier works with signals small enough that the device behaves linearly. Its performance is described by S-parameters, with S21 as the forward gain.",
    points: [
      "Bias is chosen for gain and stability at the operating point.",
      "Gain flatness across the band matters, since it sets the frequency response of the system.",
      "Analysis uses the device's linearized small-signal model.",
    ],
  },
  "15.3": {
    summary: "A low-noise amplifier (LNA) is the first active stage of a receiver, designed to add as little noise as possible while giving enough gain.",
    points: [
      "The LNA is placed first in the receive chain, so its noise figure dominates the system noise figure.",
      "It is designed for noise match, which often differs from the power match, so gain and input return loss trade off against noise.",
      "The high gain of the first stage sets the linearity needed for the chain.",
    ],
  },
  "15.4": {
    summary: "A driver amplifier raises the signal from an exciter or mixer to the level needed to drive the power amplifier to full output.",
    points: [
      "It provides the gain between the exciter and the PA.",
      "It must be linear and stable, since its distortion adds to the PA output.",
      "Its compression point sets the maximum drive level it can deliver to the PA.",
    ],
  },
  "15.5": {
    summary: "A power amplifier (PA) is the final stage that delivers RF power to the antenna. It is designed for output power, efficiency, and linearity.",
    points: [
      "Main specifications are output power (P1dB), power-added efficiency (PAE), linearity, and thermal limits.",
      "Class AB is a common linear design. Doherty and envelope tracking raise efficiency for modulated signals.",
      "Efficiency falls when the PA backs off from its peak power, which is why efficiency techniques matter for modulated signals.",
    ],
    formula: [
      "PAE = (P_out - P_in) / P_DC",
    ],
    example: "With P_out = 10 W, P_in = 0.5 W, and P_DC = 40 W: PAE = (10 - 0.5) / 40 = 23.75%.",
  },
  "15.6": {
    summary: "Amplifier gain is the ratio of output power to input power, usually given in dB. Different gain definitions include the effect of source and load mismatch in different ways.",
    points: [
      "Transducer gain G_T compares load power to the power available from the source. Gs and GL are the source and load reflection coefficients. G_T includes both source and load mismatch.",
      "Operating power gain is load power divided by the power delivered to the input.",
      "Available gain uses the power available at the output and is independent of the load.",
    ],
    formula: [
      "G_T = |S21|^2 (1 - |Gs|^2)(1 - |GL|^2) / |(1 - S11 Gs)(1 - S22 GL) - S12 S21 Gs GL|^2",
    ],
    example: "With |S21| = 2 (6.02 dB) and Gs = GL = 0, G_T = 2^2 = 4, which is 6.02 dB.",
  },
  "15.7": {
    summary: "An input matching network transforms the amplifier input impedance into the source impedance Z0 seen from the source, which keeps reflections low.",
    points: [
      "A good input match reduces reflected power and improves return loss.",
      "Matching networks are built from L-sections, stubs, or transmission-line sections.",
      "In LNAs, the input match is often set for noise, not for maximum power transfer.",
    ],
    formula: [
      "Gamma_in = (Z_in - Z0) / (Z_in + Z0)",
    ],
    example: "With Z_in = 25 ohm into a 50 ohm system: Gamma = (25 - 50) / (25 + 50) = -0.333, so the return loss is -20 log10(0.333) = 9.5 dB.",
  },
  "15.8": {
    summary: "An output matching network transforms the device output impedance to the load, usually for maximum power or efficiency. The network also filters harmonics.",
    points: [
      "High-power devices have a low optimum load impedance, often much lower than 50 ohm.",
      "The output network also provides harmonic termination.",
      "Output matching trades bandwidth and efficiency against output power.",
    ],
    formula: [
      "Approximate optimum load (ideal load line): R_opt = (V_DD - V_knee)^2 / (2 P_out)",
    ],
    example: "With V_DD = 28 V, V_knee = 2 V, and P_out = 50 W: R_opt = 26^2 / 100 = 6.76 ohm. This is an approximation for an ideal load line.",
  },
  "15.9": {
    summary: "Stability analysis checks whether an amplifier can oscillate with any passive source or load. An amplifier that is unstable can oscillate and fail in use.",
    points: [
      "An amplifier is unconditionally stable if no passive source or load impedance causes oscillation.",
      "The Rollet conditions K > 1 and |Delta| < 1 test unconditional stability.",
      "If the amplifier is potentially unstable, stability circles show which source and load impedances to avoid.",
    ],
    formula: [
      "Delta = S11 S22 - S12 S21",
      "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 S21|)",
    ],
  },
  "15.10": {
    summary: "The Rollet stability factor K is a single number computed from S-parameters. Together with |Delta|, it tests unconditional stability.",
    points: [
      "Unconditional stability requires K > 1 and |Delta| < 1.",
      "If both K > 1 and |Delta| < 1 hold, the amplifier is unconditionally stable. If either fails, it is potentially unstable and stability circles are needed.",
      "K is computed from the S-parameters at one frequency.",
    ],
    formula: [
      "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 S21|)",
    ],
    example: "With S11 = 0.5, S22 = 0.4, S12 = 0.05, and S21 = 3 (real values): Delta = 0.2 - 0.15 = 0.05. K = (1 - 0.25 - 0.16 + 0.0025) / (2 x 0.15) = 1.98, so the amplifier is unconditionally stable.",
  },
  "15.11": {
    summary: "Gain circles are loci on the Smith chart of source or load reflection coefficients that give a constant gain. They help the designer choose a matching point that gives the target gain.",
    points: [
      "Each circle corresponds to one gain value.",
      "Circle centers and radii are calculated from the S-parameters.",
      "Gain circles are used with noise circles to find a compromise between gain and noise.",
    ],
  },
  "15.12": {
    summary: "Noise circles are loci on the Smith chart of source reflection coefficients that give a constant noise figure. The noise figure is lowest at one point, the optimum source reflection coefficient.",
    points: [
      "The minimum noise figure F_min occurs at Gamma_opt.",
      "The circles grow larger as the noise figure rises above F_min.",
      "The circles depend on the device parameters F_min, R_n, and Gamma_opt.",
    ],
    formula: [
      "F = F_min + 4 (R_n / Z0) |Gamma_s - Gamma_opt|^2 / ((1 - |Gamma_s|^2) |1 + Gamma_opt|^2)",
    ],
  },
  "15.13": {
    summary: "Gain and bandwidth trade against each other in amplifier design. Higher gain from a matching network usually narrows the bandwidth, and broadband designs give up some gain.",
    points: [
      "High-Q matching networks give high gain but a narrow bandwidth.",
      "Feedback and distributed techniques trade gain for bandwidth.",
      "The available gain-bandwidth product is set by the device fT and the circuit.",
    ],
  },
  "15.14": {
    summary: "Amplifier compression is the gain drop that occurs as output power rises. The 1 dB compression point (P1dB) is the output power where gain has fallen by 1 dB from its small-signal value.",
    points: [
      "P1dB is the standard linearity specification for a power amplifier.",
      "Compression distorts modulated signals and causes spectral regrowth into adjacent channels.",
      "Input-referred P1dB (P_in,1dB) is the input power at which gain has fallen by 1 dB. The output P1dB is 1 dB below the linear output at that input.",
    ],
    formula: [
      "P_out,1dB = P_in,1dB + G - 1 dB (G in dB)",
    ],
    example: "An input P1dB of -10 dBm with 20 dB of gain gives an output P1dB of -10 + 20 - 1 = +9 dBm.",
  },
  "15.15": {
    summary: "Harmonic distortion produces outputs at integer multiples of the input frequency, and intermodulation produces products between tones. Both come from nonlinearity in the amplifier.",
    points: [
      "Second and third harmonics are the largest. Harmonics far from the operating band can be filtered out.",
      "Third-order intermodulation (IM3) products fall close to the signal and are hard to filter.",
      "Unverified: the rule of thumb that output IP3 is about 9.6 dB above output P1dB varies with the device and should be checked against measured data.",
    ],
    formula: [
      "OIP3 approx. OP1dB + 9.6 dB (rule of thumb)",
    ],
    example: "With OP1dB = 30 dBm, the estimated OIP3 is 30 + 9.6 = 39.6 dBm.",
  },
  "15.16": {
    summary: "Biasing sets the DC operating point (current and voltage) so the device operates in its intended region. The bias point sets gain, linearity, noise, and efficiency.",
    points: [
      "A bias network must keep RF out of the DC supply. RF chokes and bypass capacitors do this job.",
      "Temperature and process variation shift the bias point. Active bias circuits correct for this shift.",
      "Bias current is a design trade-off between linearity and efficiency.",
    ],
  },
  "15.17": {
    summary: "Thermal design keeps the device junction temperature below its maximum rating. Heat from dissipated power raises the junction temperature above ambient.",
    points: [
      "Junction temperature is found from ambient temperature and dissipated power through the thermal resistance.",
      "Heat sinks, thermal vias, and copper area lower the thermal resistance.",
      "Higher junction temperature reduces device lifetime.",
    ],
    formula: [
      "Tj = Ta + P_diss x R_th(j-a)",
    ],
    example: "With Ta = 25 C, P_diss = 5 W, and R_th = 10 C/W: Tj = 25 + 5 x 10 = 75 C.",
  },
  "15.18": {
    summary: "A broadband amplifier covers a wide fractional bandwidth, often more than an octave. Designers use feedback, balanced structures, and wideband matching to achieve this.",
    points: [
      "Gain flatness and input and output return loss across the band are the main specifications.",
      "Resistive feedback flattens the gain response, but it adds noise and reduces gain.",
      "Balanced amplifiers improve the match across the band.",
    ],
  },
  "15.19": {
    summary: "A distributed amplifier combines device capacitances with artificial transmission lines to give gain over a very wide band. Gain from many devices adds at the output.",
    points: [
      "Device capacitances are absorbed into artificial gate and drain lines.",
      "Each cell adds a small gain, and the cells together give a useful total gain over a wide bandwidth.",
      "Distributed amplifiers are used in test equipment and ultra-wideband systems.",
    ],
  },
  "15.20": {
    summary: "A multistage amplifier is a cascade of stages whose total gain is the sum of the stage gains in dB. The stages must be matched and stable together.",
    points: [
      "The total gain in dB is the sum of the stage gains in dB.",
      "Inter-stage matching and stability must be designed for the whole chain, not for each stage alone.",
      "The first stage dominates the noise figure, and the linearity of the later stages limits the output.",
    ],
    formula: [
      "G_total (dB) = G1 + G2 + G3 + ...",
    ],
    example: "Three stages of 12 dB, 15 dB, and 10 dB give 37 dB total, which is a power ratio of 10^3.7 = 5,012.",
  },
  "16.1": {
    summary: "Thermal noise is the random voltage across a resistor caused by thermal motion of electrons. Its power depends only on temperature and bandwidth, not on the resistance value.",
    points: [
      "Noise power spectral density is kT in W/Hz, independent of the resistance.",
      "Available noise power over bandwidth B is kTB.",
      "Noise voltage across a resistor R is sqrt(4 kTRB).",
    ],
    formula: [
      "P_n = k T B",
      "v_n = sqrt(4 k T R B)",
    ],
    example: "kTB at 290 K over 1 MHz is 1.381e-23 x 290 x 1e6 = 4.0e-15 W, which is -114 dBm.",
  },
  "16.2": {
    summary: "Shot noise comes from the discrete arrival of charge carriers across a junction. Its current noise rises with the DC current.",
    points: [
      "Current noise is i_n = sqrt(2 q I B), with q = 1.602e-19 C.",
      "Shot noise is present in diodes and bipolar transistors under DC bias.",
      "Shot noise does not depend on temperature, only on current and bandwidth.",
    ],
    formula: [
      "i_n = sqrt(2 q I B)",
    ],
    example: "With I = 1 mA and B = 1 MHz: i_n = sqrt(2 x 1.602e-19 x 1e-3 x 1e6) = 17.9 nA rms.",
  },
  "16.3": {
    summary: "Flicker noise, or 1/f noise, has a power spectral density that rises as frequency falls. It dominates at low frequencies and matters most for oscillators and direct-conversion receivers.",
    points: [
      "Flicker noise is caused by traps and defects, mainly at semiconductor interfaces.",
      "Below a corner frequency, flicker noise is larger than the white noise floor. The corner frequency depends on the device.",
      "Flicker noise up-converts to close-in phase noise in oscillators.",
    ],
    formula: [
      "S(f) = K / f (1/f noise, power spectral density)",
    ],
  },
  "16.4": {
    summary: "Device noise is the total noise added by an active device, combining channel or base noise, shot noise, flicker noise, and gate noise. It is usually summarized by the minimum noise figure, the noise resistance, and the optimum source impedance.",
    points: [
      "The noise parameters are F_min, R_n, and Gamma_opt.",
      "Device noise models include the van der Ziel model for FETs and the hybrid models for BJTs.",
      "Device noise is referred to the input when calculating the noise figure.",
    ],
  },
  "16.5": {
    summary: "Noise figure (NF) is the ratio of input signal-to-noise ratio to output signal-to-noise ratio, in dB. A noiseless device would have an NF of 0 dB.",
    points: [
      "NF in dB is 10 log10(F), where F is the linear noise factor.",
      "The reference source is at 290 K.",
      "A lower NF gives better receiver sensitivity.",
    ],
    formula: [
      "F = SNR_in / SNR_out",
      "NF (dB) = 10 log10(F)",
    ],
    example: "If the input SNR is 20 dB and the output SNR is 17 dB, the NF is 20 - 17 = 3 dB, which is F = 2.",
  },
  "16.6": {
    summary: "The noise factor F is the linear, unitless form of noise figure. It is always at least 1 for a real device.",
    points: [
      "F is the ratio of input to output SNR as a plain number.",
      "Noise figure in dB is 10 log10(F).",
      "Calculations such as Friis's formula use F, not NF in dB.",
    ],
    formula: [
      "F = 10^(NF_dB / 10)",
    ],
    example: "A 1 dB noise figure corresponds to F = 10^0.1 = 1.259.",
  },
  "16.7": {
    summary: "Equivalent noise temperature is the temperature of a resistor that would give the same added noise as the device. It is more sensitive than noise figure for very low-noise systems.",
    points: [
      "Te = (F - 1) T0, where T0 = 290 K.",
      "For receivers with noise figures near 0 dB, Te shows small differences in noise performance more clearly than NF in dB.",
      "Equivalent noise temperature is common in satellite and radio astronomy receivers.",
    ],
    formula: [
      "Te = (F - 1) x T0, with T0 = 290 K",
    ],
    example: "NF = 0.5 dB gives F = 1.122, so Te = 0.122 x 290 = 35.4 K.",
  },
  "16.8": {
    summary: "Cascaded noise figure is the overall noise figure of stages connected in series. The first stages determine most of the result.",
    points: [
      "The Friis equation gives the cascade noise factor (see 16.9).",
      "A lossy element before the LNA adds its loss directly to the system noise figure.",
      "A high-gain, low-noise first stage limits the noise contribution of later stages.",
    ],
    example: "A 1 dB cable loss (F = 1.259, gain 0.794) before an LNA with NF = 1 dB (F = 1.259, gain 15 dB) and a receiver with NF = 10 dB (F = 10): F_total = 1.259 + 0.259 / 0.794 + 9 / (0.794 x 31.62) = 1.944, or NF = 2.9 dB.",
  },
  "16.9": {
    summary: "The Friis noise equation gives the noise factor of a cascade of stages. It uses linear values, not dB.",
    points: [
      "F_total = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 G2) + ...",
      "The first stage dominates when its gain is high.",
      "The equation guides the choice of stage order and gain distribution.",
    ],
    formula: [
      "F_total = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 G2) + ...",
    ],
    example: "Two stages with F1 = 2 (3 dB), G1 = 10 (10 dB), and F2 = 10 (10 dB): F_total = 2 + (10 - 1) / 10 = 2.9, which is 4.6 dB.",
  },
  "16.10": {
    summary: "Minimum detectable signal (MDS) is the smallest input power a receiver can detect with a required SNR. It depends on the noise floor, the bandwidth, and the noise figure.",
    points: [
      "The noise floor of a 1 Hz bandwidth at 290 K is -174 dBm.",
      "MDS rises with bandwidth and with noise figure, and it falls with a lower SNR requirement.",
      "The required SNR depends on the modulation and the detection method.",
    ],
    formula: [
      "MDS (dBm) = -174 + 10 log10(B in Hz) + NF (dB) + SNR_min (dB)",
    ],
    example: "With B = 1 MHz, NF = 5 dB, and SNR_min = 10 dB: MDS = -174 + 60 + 5 + 10 = -99 dBm.",
  },
  "16.11": {
    summary: "Receiver sensitivity is the weakest signal a receiver can demodulate at a stated data rate and bit error rate (BER) or SNR. It is set by the noise figure, the noise bandwidth, and the SNR the demodulator needs.",
    points: [
      "A sensitivity figure is valid only with its stated condition, such as data rate, BER, or SNR.",
      "A lower noise figure or a narrower noise bandwidth improves sensitivity.",
      "Implementation loss in the demodulator reduces sensitivity beyond the ideal value.",
    ],
    formula: [
      "Sensitivity (dBm) = -174 + 10 log10(B in Hz) + NF (dB) + SNR_req (dB) + implementation loss (dB)",
    ],
    example: "With B = 10 MHz, NF = 6 dB, and SNR_req = 12 dB (no implementation loss): sensitivity = -174 + 70 + 6 + 12 = -86 dBm.",
  },
  "16.12": {
    summary: "Noise bandwidth is the width of an ideal rectangular filter that passes the same noise power as the real filter. It is wider than the 3 dB bandwidth by a factor that depends on the filter order, which is pi/2 (about 1.57) for a single-pole filter.",
    points: [
      "Noise bandwidth is the integral of |H(f)|^2 divided by the peak |H|^2.",
      "For a single-pole low-pass filter, the noise bandwidth is pi/2 times the 3 dB bandwidth.",
      "Noise bandwidth is the B in kTB and in the sensitivity calculations.",
    ],
    formula: [
      "B_n = (pi / 2) x B_3dB, for a single-pole filter",
    ],
    example: "A single-pole filter with a 1 MHz 3 dB bandwidth has B_n = 1.571 MHz.",
  },
  "16.13": {
    summary: "Noise matching chooses the source impedance that gives the lowest noise figure. This is usually different from the conjugate match that gives maximum gain.",
    points: [
      "The optimum source reflection coefficient is Gamma_opt.",
      "A noise match can lower gain or worsen input return loss, so the designer balances them.",
      "A matching network is usually needed to move from 50 ohm to Gamma_opt.",
    ],
  },
  "16.14": {
    summary: "Noise circles show the noise figure for each source reflection coefficient on the Smith chart. They are used to pick a source match that gives an acceptable noise figure.",
    points: [
      "Each circle is a locus of constant noise figure.",
      "The minimum noise figure occurs at Gamma_opt, which lies inside the smallest circle. The circles are not centered on Gamma_opt in general.",
      "Circles are plotted with gain circles to find a source match that balances noise and gain.",
    ],
    formula: [
      "F = F_min + 4 (R_n / Z0) |Gamma_s - Gamma_opt|^2 / ((1 - |Gamma_s|^2) |1 + Gamma_opt|^2)",
    ],
  },
  "16.15": {
    summary: "Noise measurement determines the noise figure of a device or receiver. The Y-factor method uses a calibrated noise source in its hot and cold states.",
    points: [
      "Y = P_hot / P_cold, measured with the noise source on and off.",
      "Noise factor F = ENR_linear / (Y - 1).",
      "The accuracy of the noise figure depends on the ENR calibration and on the noise of the measurement system.",
    ],
    formula: [
      "Y = P_hot / P_cold",
      "F = ENR_linear / (Y - 1)",
      "ENR_linear = 10^(ENR_dB / 10)",
    ],
    example: "With ENR = 15 dB (linear 31.62) and Y = 4: F = 31.62 / 3 = 10.54, which is NF = 10.2 dB.",
  },
  "16.16": {
    summary: "Noise optimization adjusts device size, bias, and matching so that the noise figure is as low as the other requirements allow. Gain, match, and stability must still meet their specifications.",
    points: [
      "Bias current and device size set F_min, so they are the first design choices.",
      "A noise matching network moves the source impedance to Gamma_opt.",
      "Loss before the device adds to the noise figure directly, so the input network must have low loss.",
    ],
  },
  "17.1": {
    summary: "A nonlinear transfer function maps input voltage to output voltage with terms beyond the linear gain. Amplifiers, mixers, and diodes all show this behavior at large signal levels.",
    points: [
      "The output is often modeled as a power series: vout = a1 x vin + a2 x vin^2 + a3 x vin^3 + ...",
      "a1 is the small-signal gain. a2 creates second-order products, and a3 creates third-order products.",
      "Even-order terms produce DC, the second harmonic at 2f, and sum and difference frequencies. Odd-order terms produce the third harmonic, which is usually out of band and can be filtered, and in-band intermodulation products, which cannot be filtered out.",
    ],
    formula: [
      "vout = a1 x vin + a2 x vin^2 + a3 x vin^3 + ...",
    ],
    example: "With a1 = 10, a3 = -0.5, and a single tone of amplitude A = 1 V, the cubic term reduces the fundamental gain to 10 + (3/4) x (-0.5) x 1^2 = 9.625.",
  },
  "17.2": {
    summary: "Harmonic distortion is the creation of new signals at integer multiples of the input frequency. A single tone at f produces components at 2f, 3f, and so on.",
    points: [
      "Second harmonic comes from the even-order terms. Third harmonic comes from the cubic term.",
      "Total harmonic distortion (THD) is the rms sum of the harmonic amplitudes divided by the fundamental amplitude.",
      "Harmonics are usually well out of band and can be filtered, unlike intermodulation products that fall near the wanted signal.",
    ],
    formula: [
      "THD = sqrt(V2^2 + V3^2 + ...) / V1",
      "With only a2: V2 / V1 = a2 x A / (2 x a1)",
      "With only a3: V3 / V1 = a3 x A^2 / (4 x a1)",
    ],
    example: "With a1 = 10, a2 = 0.2, and input amplitude A = 0.5 V: V2 = a2 x A^2 / 2 = 0.025 V, V1 = a1 x A = 5 V, so the second-harmonic ratio is 0.5 percent.",
  },
  "17.3": {
    summary: "Intermodulation distortion (IMD) occurs when two or more tones pass through a nonlinear device and produce mixing products at sums and differences of the tone frequencies. Products that fall in band cannot be removed by filtering.",
    points: [
      "For tones f1 and f2, the third-order products appear at 2 x f1 - f2 and 2 x f2 - f1.",
      "When the tones are close together, the third-order products lie close to f1 and f2, so they are usually in band.",
      "Second-order products at f1 + f2 and |f1 - f2| matter most in wideband and direct-conversion receivers.",
      "IMD is measured with a two-tone test.",
    ],
    formula: [
      "Third-order products: 2 x f1 - f2 and 2 x f2 - f1",
      "Second-order products: f1 + f2 and |f1 - f2|",
    ],
    example: "Tones at 1000 MHz and 1010 MHz produce third-order products at 2 x 1000 - 1010 = 990 MHz and 2 x 1010 - 1000 = 1020 MHz. The 990 MHz product is 10 MHz from the nearest tone.",
  },
  "17.4": {
    summary: "The second-order intercept point (IP2) is the extrapolated power where the second-order product would equal the fundamental output. It is a figure of merit, not a level the device actually reaches.",
    points: [
      "The fundamental output rises 1 dB for each 1 dB of input. The second-order product rises 2 dB for each 1 dB of input.",
      "The intercept is found by extrapolating from measurements taken well below compression.",
      "A higher IP2 means lower even-order products at a given input level.",
    ],
    formula: [
      "OIP2 = Pfund_out + (Pfund_out - P2nd_out), all in dBm",
    ],
    example: "A fundamental output of 0 dBm and a second-order product of -40 dBm give OIP2 = 0 + (0 - (-40)) = +40 dBm.",
  },
  "17.5": {
    summary: "The third-order intercept point (IP3) is the extrapolated power where the third-order product would equal the fundamental output. It is the standard linearity figure of merit for amplifiers and mixers.",
    points: [
      "The fundamental output rises 1 dB for each 1 dB of input. The third-order product rises 3 dB for each 1 dB of input.",
      "IIP3 is the input-referred intercept and OIP3 is the output-referred intercept. OIP3 = IIP3 + gain.",
      "IP3 is measured with a two-tone test and extrapolated to the intercept point.",
    ],
    formula: [
      "OIP3 = Pfund_out + (Pfund_out - PIM3_out) / 2, all in dBm",
      "IIP3 = Pin + (Pfund_out - PIM3_out) / 2, all in dBm",
    ],
    example: "Each tone is at -10 dBm input with 15 dB gain, so Pfund_out = +5 dBm. The IM3 output is -25 dBm. Then OIP3 = 5 + (5 - (-25)) / 2 = +20 dBm and IIP3 = -10 + 30 / 2 = +5 dBm.",
  },
  "17.6": {
    summary: "IIP2 is the input-referred second-order intercept point. It gives the input power at which the second-order product would equal the fundamental output, found by extrapolation.",
    points: [
      "IIP2 = OIP2 - gain, in dB.",
      "For a fixed input power, a 10 dB higher IIP2 lowers the second-order product by 10 dB.",
      "IIP2 predicts products at f1 + f2 and f1 - f2, which matter most in direct-conversion receivers.",
    ],
    formula: [
      "IIP2 = OIP2 - G (dB)",
      "P2nd_out (dBm) = 2 x Pin - IIP2 + G, with Pin in dBm and G in dB",
    ],
    example: "A mixer with IIP2 = +30 dBm, gain 10 dB, and input power -20 dBm has a second-order product of 2 x (-20) - 30 + 10 = -60 dBm at its output.",
  },
  "17.7": {
    summary: "IIP3 is the input-referred third-order intercept point. It shows the input level at which third-order products would reach the input tone level if the power-law trend continued.",
    points: [
      "IIP3 = OIP3 - gain, in dB.",
      "A higher IIP3 lets the device handle larger input tones before intermodulation products become large.",
      "In a receiver, IIP3 under blocker conditions sets the level of in-band IM3 products.",
    ],
    formula: [
      "IIP3 = OIP3 - G (dB)",
      "IM3 output (dBm) = 3 x Pin - 2 x IIP3 + G, with Pin in dBm and G in dB",
    ],
    example: "A receiver with IIP3 = -5 dBm, gain 20 dB, and input tones at -30 dBm has IM3 output = 3 x (-30) - 2 x (-5) + 20 = -60 dBm.",
  },
  "17.8": {
    summary: "OIP3 is the output-referred third-order intercept point. It is the extrapolated output power where the third-order products would equal the output fundamental tones.",
    points: [
      "OIP3 = IIP3 + gain, in dB. For a fixed IIP3, OIP3 rises with gain.",
      "Power amplifiers are usually specified with OIP3 because output power is the main concern.",
      "Third-order products sit 2 x (OIP3 - Pout per tone) dB below each output tone.",
    ],
    formula: [
      "OIP3 = IIP3 + G (dB)",
      "IM3 output (dBm) = 3 x Pout_per_tone - 2 x OIP3, all in dBm",
    ],
    example: "A power amplifier with OIP3 = +43 dBm and +30 dBm output per tone has third-order products 2 x (43 - 30) = 26 dB below each tone, or 30 - 26 = +4 dBm.",
  },
  "17.9": {
    summary: "The 1 dB compression point (P1dB) is the output power at which the gain has dropped by 1 dB from its small-signal value. Above this level the nonlinear distortion grows quickly, so P1dB is a common practical limit for large signals.",
    points: [
      "P1dB is measured with a single tone, so it is simpler to measure than IP3.",
      "For a simple cubic nonlinearity, IIP3 is about 9.6 dB above the input P1dB. Real devices can differ from this rule by several dB.",
      "Linear operation requires backing off the input well below P1dB.",
    ],
    formula: [
      "Gain at P1dB = small-signal gain - 1 dB",
      "IIP3 is about IP1dB + 9.6 dB (rule of thumb for a cubic nonlinearity)",
    ],
    example: "An amplifier with 20 dB gain and output P1dB of +20 dBm has input P1dB of 0 dBm. Its IIP3 is about +9.6 dBm, and its OIP3 is about +29.6 dBm.",
  },
  "17.10": {
    summary: "Blocking happens when a strong out-of-band signal, called the blocker, drives a receiver into compression. The wanted signal loses gain even though the blocker is outside the channel.",
    points: [
      "Blocking is quoted as the blocker level that causes a specified drop in wanted-signal gain, often 1 dB or 3 dB.",
      "Blocker tolerance depends on the linearity of the front end (P1dB and IIP3) and on the filtering before the LNA.",
      "Blocking is a large-signal compression effect. Desensitization (topic 17.11) is a related effect that raises the minimum usable signal.",
    ],
  },
  "17.11": {
    summary: "Desensitization is a loss of receiver sensitivity caused by a strong nearby signal. The wanted signal becomes hard to detect at its usual level because the strong signal lowers gain, raises the noise floor, or both.",
    points: [
      "Causes include compression in the LNA or mixer and reciprocal mixing, where the local oscillator phase noise mixes the interferer onto the wanted signal.",
      "It is measured as the rise in minimum detectable signal, or the drop in SNR, in the presence of the interferer.",
      "Preselection filtering and a low-phase-noise local oscillator reduce it.",
    ],
  },
  "17.12": {
    summary: "Cross modulation transfers the modulation of an unwanted strong signal onto the wanted signal. A nonlinear stage does this when the strong interferer's amplitude changes the gain that the wanted carrier sees.",
    points: [
      "A common case is an AM broadcast interferer whose audio appears on the wanted carrier.",
      "It is reduced by better linearity (IIP3 and P1dB) and by preselection filtering that attenuates the interferer before the nonlinear stage.",
    ],
  },
  "17.13": {
    summary: "AM-AM distortion is the change in output amplitude as a function of input amplitude, and it shows up as gain compression at high drive. It is one of the two amplitude-dependent distortions of an amplifier, the other being AM-PM distortion (topic 17.14).",
    points: [
      "It is plotted as output envelope versus input envelope, or as gain versus input level.",
      "Compression appears as the curve bending below the ideal straight line.",
      "Digital predistortion (DPD) can correct AM-AM error by pre-expanding the input envelope.",
    ],
    formula: [
      "Aout = f(Ain), the output envelope as a function of the input envelope",
    ],
  },
  "17.14": {
    summary: "AM-PM distortion is the change in output phase as a function of input amplitude. A varying envelope produces phase modulation at the output, even when the phase of the input is constant.",
    points: [
      "It causes phase errors in QAM and OFDM signals and raises error vector magnitude (EVM).",
      "The phase shift usually grows as the amplifier approaches compression.",
      "It is corrected with predistortion or reduced by backing off the amplifier.",
    ],
    formula: [
      "phase_out = g(Ain), the output phase as a function of the input envelope",
    ],
  },
  "17.15": {
    summary: "Memory effects are nonlinear distortions that depend on past signal values, not only on the instantaneous input. They appear when thermal, bias-circuit, or trapping time constants are comparable to the time variation of a wideband modulated signal.",
    points: [
      "A memoryless polynomial model cannot fit wideband measurements where memory effects are strong.",
      "Sources include bias-network time constants, thermal changes in the device, and charge trapping.",
      "Memory polynomial or Volterra models describe these effects, and envelope-based predistortion can correct them.",
    ],
  },
  "17.16": {
    summary: "Spectral regrowth is the widening of a modulated signal's spectrum caused by nonlinear distortion. Energy spreads into adjacent channels, where standards limit it.",
    points: [
      "It comes from intermodulation products around the modulated carrier, mainly from third-order and higher-order terms.",
      "It is measured as adjacent channel power ratio (ACPR) or adjacent channel leakage ratio (ACLR), in dBc.",
      "It is reduced by backing off the input power, by linearization such as digital predistortion, or by a more linear device.",
    ],
  },
  "17.17": {
    summary: "Dynamic range is the span of input power between the smallest usable signal and the level where distortion or compression limits the device. For receivers, the usual measure is spurious-free dynamic range (SFDR).",
    points: [
      "The lower limit is set by the noise floor, which sets sensitivity. The upper limit is set by compression or intermodulation.",
      "SFDR is the input range over which intermodulation products stay below the noise floor.",
      "Dynamic range in dB is the maximum usable input level minus the minimum usable input level.",
    ],
    formula: [
      "Dynamic range (dB) = Pmax - Pmin",
      "Two-tone SFDR (dB) = (2/3) x (IIP3 - Pnoise), with IIP3 and Pnoise in dBm",
    ],
    example: "A receiver with IIP3 = +5 dBm and an input-referred noise floor of -100 dBm has SFDR = (2/3) x (5 - (-100)) = 70 dB.",
  },
  "18.1": {
    summary: "A low-pass filter passes signals below a cutoff frequency and attenuates signals above it. In RF chains it suppresses harmonics and out-of-band products from transmitters and mixers.",
    points: [
      "For most designs, the cutoff frequency fc is the 3 dB point.",
      "Common topologies are ladder LC networks with series inductors and shunt capacitors, or distributed stubs at microwave frequencies.",
      "Passband insertion loss and stopband attenuation are the main specifications.",
    ],
    formula: [
      "Resonance of one LC pair: f0 = 1 / (2 x pi x sqrt(L x C))",
    ],
    example: "A 10 nH inductor and a 10 pF capacitor resonate at 1 / (2 x pi x sqrt(10e-9 x 10e-12)) = 503 MHz.",
  },
  "18.2": {
    summary: "A high-pass filter passes signals above a cutoff frequency and attenuates signals below it. It blocks DC and low-frequency interference, such as power-supply noise, from RF stages.",
    points: [
      "The basic ladder uses series capacitors and shunt inductors. This is the dual of the low-pass ladder.",
      "A low-pass prototype becomes a high-pass by replacing each inductor with a capacitor and each capacitor with an inductor, with values scaled to the cutoff.",
      "The passband starts at the cutoff frequency and extends to the top of the band of interest.",
    ],
  },
  "18.3": {
    summary: "A band-pass filter passes a band of frequencies between a lower and an upper cutoff and attenuates everything outside it. Receivers use it to select the wanted channel, and transmitters use it to clean up output spectra.",
    points: [
      "It is defined by center frequency, bandwidth (usually the 3 dB bandwidth), and out-of-band rejection.",
      "It is built from resonators: LC tanks, coupled resonators, SAW or BAW resonators, or cavities.",
      "Loaded Q sets the bandwidth. A higher Q gives a narrower bandwidth for the same center frequency.",
    ],
    formula: [
      "Fractional bandwidth = BW / f0",
      "Loaded Q = f0 / BW (3 dB bandwidth)",
    ],
    example: "A 2.4 GHz filter with 80 MHz 3 dB bandwidth has Q = 2400 / 80 = 30 and a fractional bandwidth of 3.3 percent.",
  },
  "18.4": {
    summary: "A band-stop (notch) filter rejects a band of frequencies and passes the frequencies on either side. It removes a known interferer, such as a nearby strong transmitter, while keeping the wanted band.",
    points: [
      "A series LC branch in shunt, or a parallel LC tank in series, produces a notch at its resonant frequency.",
      "Notch depth and width depend on the Q of the resonator.",
      "Notch filters protect LNAs from blockers and suppress known spurs.",
    ],
    formula: [
      "Notch frequency: f0 = 1 / (2 x pi x sqrt(L x C))",
    ],
  },
  "18.5": {
    summary: "A Butterworth filter has a maximally flat passband with no ripple. Its roll-off is smooth, so it suits designs where flat gain matters more than a sharp cutoff.",
    points: [
      "The magnitude squared is 1 / (1 + (w / wc)^(2N)), where N is the filter order.",
      "The roll-off beyond cutoff is 20 x N dB per decade.",
      "For a given order, the transition is gentler than Chebyshev or elliptic responses, so more elements are needed for the same selectivity.",
    ],
    formula: [
      "|H(w)|^2 = 1 / (1 + (w / wc)^(2N))",
      "Roll-off beyond cutoff = 20 x N dB per decade",
    ],
    example: "At twice the cutoff frequency, a 3rd-order Butterworth gives |H|^2 = 1 / (1 + 2^6) = 1 / 65, which is about -18.1 dB.",
  },
  "18.6": {
    summary: "A Chebyshev filter has equal ripple across the passband and a steeper roll-off than a Butterworth filter of the same order. The cost is passband ripple, which the design sets.",
    points: [
      "The magnitude squared is 1 / (1 + eps^2 x TN(w / wc)^2), where TN is the Chebyshev polynomial of order N.",
      "The ripple value in dB sets eps.",
      "A larger allowed ripple gives a steeper transition for the same order.",
    ],
    formula: [
      "eps = sqrt(10^(Rdb / 10) - 1), where Rdb is the passband ripple in dB",
      "|H(w)|^2 = 1 / (1 + eps^2 x TN(w / wc)^2)",
    ],
    example: "For 0.5 dB ripple, eps^2 = 10^0.05 - 1 = 0.122, so eps = 0.349.",
  },
  "18.7": {
    summary: "An elliptic (Cauer) filter has equal ripple in both the passband and the stopband. It gives the sharpest transition for a given order, at the cost of ripple in both bands and a more involved design.",
    points: [
      "Transmission zeros placed in the stopband create the sharp transition.",
      "It meets a given selectivity with a lower order than Butterworth or Chebyshev filters.",
      "Its element values are sensitive to tolerances, so tuning or careful yield analysis is usually needed.",
    ],
  },
  "18.8": {
    summary: "A Bessel filter has maximally flat group delay in the passband. It preserves pulse shape better than the other common responses, but its roll-off is the slowest.",
    points: [
      "It suits pulsed or wideband digital signals where phase linearity matters.",
      "The phase response is nearly linear in the passband, so the group delay is nearly constant.",
      "Selectivity is poor for the same order, so more poles are needed to reject nearby channels.",
    ],
  },
  "18.9": {
    summary: "A coupled-resonator filter links several resonators through coupling elements such as irises, probes, or capacitors. The coupling pattern sets the bandwidth and the response shape.",
    points: [
      "The coupling strength between adjacent resonators sets the bandwidth. Tuning adjusts these couplings.",
      "The approach is common in cavity, dielectric, and planar (microstrip or hairpin) filters.",
      "The response is usually described with a coupling matrix (topic 18.19).",
    ],
  },
  "18.10": {
    summary: "A distributed-element filter uses transmission-line sections and stubs in place of lumped L and C. Its size and response depend on electrical lengths, which makes it practical at microwave frequencies.",
    points: [
      "Typical elements are quarter-wave or half-wave lines and open or shorted stubs.",
      "The response repeats at harmonic frequencies, so a spurious passband can appear above the designed band.",
      "Common in microstrip and stripline designs.",
    ],
    formula: [
      "Quarter-wave length: L = c / (4 x f0 x sqrt(eps_eff))",
    ],
    example: "At 2.4 GHz on a substrate with eps_eff = 3.0, a quarter wave is 3e8 / (4 x 2.4e9 x sqrt(3.0)) = 0.0180 m, or 18.0 mm.",
  },
  "18.11": {
    summary: "A microstrip filter is built on a PCB with a conductor trace over a ground plane. It uses coupled lines, stubs, or hairpin resonators, which keeps cost and size low.",
    points: [
      "Dimensions depend on substrate height, dielectric constant, and trace width.",
      "Loss is higher than in cavity filters because of conductor and substrate loss.",
      "Designers usually check the response with EM simulation, since fabrication tolerances shift the response.",
    ],
  },
  "18.12": {
    summary: "A cavity filter uses metal resonant cavities coupled by irises or posts. Its high Q gives low insertion loss and high selectivity.",
    points: [
      "Unloaded Q is high, often in the thousands, so insertion loss is low.",
      "Cavity filters are bulkier and heavier than planar, acoustic, or ceramic filters.",
      "They are tuned by adjusting screws or posts.",
    ],
  },
  "18.13": {
    summary: "A surface acoustic wave (SAW) filter converts an electrical signal into an acoustic wave on a piezoelectric substrate and back, using interdigital transducers. It is small and widely used in phone front ends.",
    points: [
      "Acoustic wave velocity on common substrates is roughly 3000 to 4000 m/s, so the device is far smaller than an electromagnetic resonator at the same frequency.",
      "Unverified: the upper frequency limit for practical SAW phone filters. It depends on the process and substrate.",
      "Insertion loss is higher than in BAW or cavity filters at the same frequency.",
    ],
  },
  "18.14": {
    summary: "A bulk acoustic wave (BAW) filter uses a thin piezoelectric film that resonates through its thickness. Its resonant frequency depends on film thickness, so it works at higher frequencies than SAW.",
    points: [
      "Thinner films give higher resonant frequencies.",
      "It is used mainly in mobile front ends where SAW is no longer practical.",
      "Compared with SAW at higher frequency, it has lower loss and better power handling.",
    ],
    formula: [
      "Half-wave thickness resonance: f = v / (2 x t), with v the acoustic velocity in the film and t the film thickness",
    ],
  },
  "18.15": {
    summary: "A ceramic filter uses resonators made from a high-permittivity ceramic block. It is compact and low in cost, and it is used at IF and some RF bands in consumer equipment.",
    points: [
      "Quarter-wave coaxial-type resonators are formed in the ceramic block. Resonator size scales with 1 / sqrt(eps_r).",
      "Temperature stability depends on the ceramic formulation.",
      "Its Q is lower than that of cavity filters, so insertion loss is higher.",
    ],
    formula: [
      "Quarter-wave resonator length in the ceramic: L = c / (4 x f0 x sqrt(eps_r))",
    ],
  },
  "18.16": {
    summary: "A dielectric resonator filter uses a high-permittivity ceramic puck inside a metal enclosure. The puck stores the field, giving high Q in a smaller volume than an air-filled cavity.",
    points: [
      "Unloaded Q is high, often in the thousands, at microwave frequencies.",
      "The temperature coefficient of the ceramic must be controlled in the design.",
      "It is used in base stations and satellite equipment.",
    ],
  },
  "18.17": {
    summary: "A tunable filter changes its center frequency or bandwidth under electrical control. It lets one front end cover several bands without a separate filter for each band.",
    points: [
      "Tuning elements include varactors, MEMS switches, ferrite or YIG resonators, and mechanical tuners.",
      "Tuning usually adds insertion loss and limits power handling.",
      "A calibration table or a tuning loop is needed to hold the center frequency.",
    ],
  },
  "18.18": {
    summary: "Filter synthesis derives the topology and element values that meet a required response, such as order, ripple, bandwidth, and rejection. It starts from a normalized low-pass prototype and transforms it to the target band.",
    points: [
      "Start from the specs: center frequency, bandwidth, passband ripple or return loss, and stopband rejection at a stated frequency offset.",
      "Choose the prototype (Butterworth, Chebyshev, or elliptic) and the lowest order that meets the stopband spec.",
      "Scale the prototype element values to the target impedance and bandwidth.",
    ],
    formula: [
      "Low-pass to bandpass: Omega = (1 / FBW) x (f / f0 - f0 / f), with FBW = BW / f0",
      "Prototype element values g_k come from published tables for the chosen response",
    ],
  },
  "18.19": {
    summary: "A coupling matrix is a square matrix that holds the couplings between the resonators and the input and output ports of a filter. Its entries determine the filter response, and it is the basis for synthesizing coupled-resonator filters.",
    points: [
      "For N resonators, the matrix is (N + 2) by (N + 2), because the source and load are included.",
      "Diagonal entries hold the resonator detuning. Off-diagonal entries hold the couplings.",
      "Similarity transforms can rotate the matrix into a physical topology, such as a folded or cross-coupled layout.",
    ],
  },
  "18.20": {
    summary: "Filter sensitivity analysis measures how much the filter response changes when a component value, dimension, or material property changes. It shows which tolerances matter and sets manufacturing limits.",
    points: [
      "Sensitivity is the change in response per unit change in a parameter. It is computed numerically or with EM simulation.",
      "Tight tolerances on high-Q resonators and coupling gaps often limit production yield.",
      "The results set the tuning range and the tolerance budget.",
    ],
  },
  "19.1": {
    summary: "An oscillator is a circuit that produces a periodic output without an external input signal. It combines an amplifier with frequency-selective feedback so that the loop sustains oscillation at one frequency.",
    points: [
      "It needs a gain element, a frequency-selective network (resonator), and feedback.",
      "The resonator sets the output frequency, and nonlinearity or limiting sets the amplitude.",
      "Key specifications are frequency, output power, phase noise, frequency stability, and tuning range.",
    ],
  },
  "19.2": {
    summary: "The Barkhausen criterion gives the conditions for sustained oscillation in a feedback loop. The loop gain magnitude must equal 1, and the total phase around the loop must be zero or a multiple of 360 degrees.",
    points: [
      "The loop gain magnitude is 1 at the oscillation frequency.",
      "The loop phase is 0 degrees, or a multiple of 360 degrees.",
      "In practice the loop gain is made slightly greater than 1 at startup, and amplitude control then lowers it to 1.",
    ],
    formula: [
      "|A x beta| = 1",
      "angle(A x beta) = 0 degrees (mod 360 degrees)",
    ],
  },
  "19.3": {
    summary: "An LC oscillator uses an inductor and a capacitor as the frequency-selective element. The resonant frequency is set by L and C, and active gain compensates the resonator loss.",
    points: [
      "The oscillation frequency is f0 = 1 / (2 x pi x sqrt(L x C)).",
      "A higher resonator Q gives lower phase noise for the same power.",
      "Common forms are Colpitts, Hartley, and cross-coupled differential pairs (LC VCO).",
    ],
    formula: [
      "f0 = 1 / (2 x pi x sqrt(L x C))",
    ],
    example: "With L = 5 nH and C = 2 pF, f0 = 1 / (2 x pi x sqrt(5e-9 x 2e-12)) = 1.59 GHz.",
  },
  "19.4": {
    summary: "A Hartley oscillator uses a tapped inductor in its resonant tank, with the amplifier output at one end of the coil, the amplifier input at the other end, and the tap at the common (ground, emitter, or source) terminal. The frequency depends on the total inductance.",
    points: [
      "The feedback amount is set by the tap position on the coil.",
      "Tuning is easy with a variable capacitor, so Hartley circuits suit tunable oscillators.",
      "Mutual coupling between the coil sections changes the effective inductance, which must be included in the design.",
    ],
    formula: [
      "f0 = 1 / (2 x pi x sqrt((L1 + L2) x C)), ignoring mutual coupling",
    ],
  },
  "19.5": {
    summary: "A Colpitts oscillator uses two capacitors in series in the tank, with their junction giving the feedback tap. The feedback amount is set by the capacitor ratio.",
    points: [
      "The frequency depends on the inductor and on the series combination of the two capacitors.",
      "The feedback amount is set by the ratio of the two capacitors.",
    ],
    formula: [
      "f0 = 1 / (2 x pi x sqrt(L x Ceq))",
      "Ceq = C1 x C2 / (C1 + C2)",
    ],
    example: "With L = 100 nH, C1 = 100 pF, and C2 = 100 pF, Ceq = 50 pF and f0 = 1 / (2 x pi x sqrt(100e-9 x 50e-12)) = 71.2 MHz.",
  },
  "19.6": {
    summary: "A crystal oscillator uses a quartz crystal as the frequency-selective element. The crystal's very high Q gives much tighter frequency stability than an LC oscillator, and a temperature-compensated crystal oscillator (TCXO) is more stable still.",
    points: [
      "Near resonance, the crystal behaves like a series RLC circuit with a very high Q.",
      "The series and parallel resonances are close together. A parallel-resonant crystal depends on the load capacitance.",
      "Unverified: the practical upper frequency for a fundamental-mode crystal, commonly quoted as about 30 to 50 MHz. Higher frequencies use overtone modes.",
    ],
  },
  "19.7": {
    summary: "A dielectric resonator oscillator (DRO) uses a ceramic dielectric resonator as its frequency element. At microwave frequencies it gives higher Q than planar LC tanks, with good phase noise in a compact size.",
    points: [
      "Unloaded Q is in the thousands, much higher than a planar LC tank.",
      "The frequency is set by the resonator dimensions and permittivity. It can be trimmed slightly by a coupling loop or a varactor.",
      "Used in radar, microwave links, and local oscillator sources.",
    ],
  },
  "19.8": {
    summary: "A voltage-controlled oscillator (VCO) changes its output frequency with a control voltage. VCOs are core elements of phase-locked loops and frequency synthesizers.",
    points: [
      "Key parameters are tuning range, tuning gain Kvco (in MHz/V), phase noise, and output power.",
      "The usual tuning element in an LC VCO is a varactor.",
      "A high tuning gain makes the VCO more sensitive to control-line noise.",
    ],
    formula: [
      "f_out = f0 + Kvco x Vtune (linear approximation)",
    ],
    example: "With Kvco = 50 MHz/V, a change in Vtune from 1 V to 3 V shifts the output by 50 x 2 = 100 MHz.",
  },
  "19.9": {
    summary: "A negative-resistance oscillator uses an active device whose port presents a negative resistance at the frequency of interest. A resonator connected to that port cancels its losses and starts oscillation.",
    points: [
      "Start-up requires that the magnitude of the negative resistance exceed the resonator loss resistance.",
      "Common devices include transistors and two-terminal devices such as Gunn and IMPATT diodes.",
      "At oscillation, the device impedance and the resonator impedance cancel.",
    ],
    formula: [
      "Oscillation condition: Z_device(w, A) + Z_resonator(w) = 0",
      "Start-up condition: |R_neg| > R_loss",
    ],
  },
  "19.10": {
    summary: "Startup is the period in which the oscillator amplitude grows from noise to its steady-state level, with the small-signal loop gain above 1 during growth. The amplitude then settles where the large-signal gain falls to 1.",
    points: [
      "Thermal noise at the resonant frequency seeds the growth.",
      "Startup is slower for a higher resonator Q, because the stored energy is larger.",
      "The active device nonlinearity sets the final amplitude.",
    ],
  },
  "19.11": {
    summary: "Frequency stability describes how much an oscillator's output frequency drifts over time and with changes in temperature, supply voltage, and load. It is stated in parts per million (ppm) or as a fraction.",
    points: [
      "Short-term stability is set mainly by noise. Long-term stability is set mainly by aging.",
      "Fractional stability is delta_f / f0, often expressed in ppm.",
      "Crystal oscillators are far more stable than LC oscillators, and temperature-compensated crystal oscillators are better still.",
    ],
    formula: [
      "Stability (ppm) = (delta_f / f0) x 10^6",
    ],
    example: "A 10 MHz oscillator that drifts by 50 Hz has a stability of (50 / 10e6) x 10^6 = 5 ppm.",
  },
  "19.12": {
    summary: "Phase noise is the random fluctuation of an oscillator's phase, seen in the spectrum as noise sidebands around the carrier. It limits channel selectivity and signal quality in radios and radars.",
    points: [
      "It is quoted as L(offset) in dBc/Hz, the noise power in a 1 Hz bandwidth at a given offset from the carrier, relative to the carrier.",
      "Close to the carrier, the noise falls about 30 dB per decade (1/f^3) below both the flicker corner fc and f0 / (2 x QL). Between those corners it falls about 20 dB per decade (1/f^2) if fc is below f0 / (2 x QL), or about 10 dB per decade (1/f) if fc is above it. The noise flattens only above the larger of the two corners.",
      "Higher resonator Q, higher output power, and lower amplifier noise all reduce phase noise.",
    ],
    formula: [
      "L(fm) = 10 x log10[ (F x k x T / (2 x Ps)) x (1 + (f0 / (2 x QL x fm))^2) x (1 + fc / fm) ] (Leeson's model, in dBc/Hz)",
      "F is the amplifier noise factor, k is Boltzmann's constant (1.38e-23 J/K), T is temperature in K, Ps is the signal power in W, and fc is the flicker corner frequency",
    ],
    example: "With F = 2, T = 290 K, Ps = 10 mW, f0 = 1 GHz, QL = 10, fm = 1 MHz, and fc = 0: L = 10 x log10[(2 x 1.38e-23 x 290 / 0.02) x (1 + (1e9 / (2 x 10 x 1e6))^2)] = -150 dBc/Hz.",
  },
  "19.13": {
    summary: "Frequency pulling is a shift of an oscillator's frequency caused by a change in its load impedance, such as an output mismatch. The frequency moves toward the resonance of the load.",
    points: [
      "It is caused by load VSWR or reactive loads near the oscillator.",
      "A buffer amplifier between the oscillator and the load reduces it.",
      "A higher-Q resonator resists pulling. Crystal oscillators are much less affected than LC oscillators.",
    ],
  },
  "19.14": {
    summary: "Frequency pushing is the change in oscillator frequency caused by a change in supply voltage. Supply noise appears on the output as frequency modulation.",
    points: [
      "It is expressed as frequency change per volt of supply, in MHz/V or ppm/V.",
      "A regulated bias supply and supply filtering reduce it.",
      "It is measured as a supply step at fixed tuning voltage, with the result recorded as delta f per volt.",
    ],
  },
  "19.15": {
    summary: "Injection locking happens when an external signal near an oscillator's frequency pulls the oscillator onto that signal. The oscillator then runs at the injected frequency, which can clean up a noisy source.",
    points: [
      "The lock range grows with injection strength and falls with oscillator Q.",
      "Outside the lock range, the oscillator runs at its own frequency and the two signals beat together.",
      "Injection locking is used in frequency dividers and harmonic sources.",
    ],
    formula: [
      "Lock range (approximate) = +/- (w0 / (2 x Q)) x (V_inj / V_osc), in rad/s",
    ],
    example: "With f0 = 1 GHz, Q = 20, and V_inj / V_osc = 0.1, the lock range is about +/- 2.5 MHz, since (2 x pi x 1e9 / 40) x 0.1 / (2 x pi) = 2.5e6 Hz.",
  },
  "19.16": {
    summary: "Oscillator tuning changes the output frequency over a set range. It is done with a control voltage on a varactor for fine tuning, or with switched elements for coarse band selection.",
    points: [
      "Coarse tuning uses switched capacitor banks or inductors. Fine tuning uses varactors.",
      "The tuning range must cover process, temperature, and voltage variation, not only the target band.",
      "Tuning gain affects phase noise and sensitivity to spurs on the control line.",
    ],
  },
  "19.17": {
    summary: "Temperature compensation reduces an oscillator's frequency drift with temperature. Methods include low-drift components, a crystal cut with a small temperature coefficient, and a correction voltage from a temperature sensor.",
    points: [
      "In an analog TCXO, a thermistor or diode network drives a varactor to correct the frequency.",
      "A digital TCXO (DTCXO) applies a stored correction table, usually from a calibration step.",
      "An AT-cut crystal has a near-zero temperature coefficient near room temperature, which keeps its drift small without compensation.",
    ],
  },
  "20.1": {
    summary: "Frequency conversion shifts a signal to a new frequency by multiplying it with a local oscillator (LO) signal. The mixer produces sum and difference frequencies, and filtering selects the wanted product.",
    points: [
      "An ideal multiplying mixer gives an output of RF x LO, with products at f_RF + f_LO and f_RF - f_LO.",
      "A real mixer also produces spurious products from its nonlinearity.",
      "Frequency conversion is the core of superheterodyne receivers and upconverting transmitters.",
    ],
    formula: [
      "f_IF = |f_RF - f_LO|",
      "f_RF_up = f_LO + f_IF",
    ],
    example: "With f_RF = 2.45 GHz and f_LO = 2.0 GHz, the difference product is 450 MHz and the sum product is 4.45 GHz.",
  },
  "20.2": {
    summary: "Upconversion moves a baseband or IF signal to a higher RF frequency, usually for transmission. A mixer multiplies the IF by the LO, and a filter selects the upper or lower sideband.",
    points: [
      "The high-side output is f_LO + f_IF. The low-side output is f_LO - f_IF.",
      "A filter after the mixer removes the unwanted sideband and LO feedthrough.",
      "The unwanted sideband is the image of the wanted one.",
    ],
    formula: [
      "High-side: f_RF = f_LO + f_IF",
      "Low-side: f_RF = f_LO - f_IF",
    ],
    example: "With f_LO = 3.0 GHz and f_IF = 200 MHz, the high-side output is 3.2 GHz and the low-side output is 2.8 GHz.",
  },
  "20.3": {
    summary: "Downconversion moves an RF signal to a lower IF or to baseband, where it is easier to filter and digitize. Receivers apply it after the LNA.",
    points: [
      "The IF output is |f_RF - f_LO|.",
      "The choice of LO side sets which image frequency falls on top of the wanted signal after conversion.",
      "A lower IF makes filtering and amplification easier, but image rejection becomes harder to manage.",
    ],
    formula: [
      "f_IF = |f_RF - f_LO|",
      "Image (for an RF above the LO): f_image = f_LO - f_IF",
    ],
    example: "With f_RF = 2.45 GHz, f_LO = 2.0 GHz, and f_IF = 450 MHz, the image is at 2.0 - 0.45 = 1.55 GHz.",
  },
  "20.4": {
    summary: "Heterodyne mixing converts an input signal to a fixed intermediate frequency (IF) by mixing it with a local oscillator that tracks the input. The superheterodyne receiver is built on this method.",
    points: [
      "The IF stays fixed as the input tunes, because the LO moves with the input.",
      "A fixed IF lets the receiver use high-Q IF filters and fixed-tuned amplifiers.",
      "High-performance receivers often use two or more conversion stages.",
    ],
  },
  "20.5": {
    summary: "An active mixer uses transistors that switch or multiply the signals, and it can provide conversion gain. The Gilbert cell (topic 20.9) is the common example.",
    points: [
      "Conversion gain lets the mixer reduce the noise contribution of the following stage.",
      "It draws DC power, and it adds more noise than a passive mixer.",
      "Headroom is limited, so linearity is often lower than in a passive mixer at the same power.",
    ],
  },
  "20.6": {
    summary: "A passive mixer uses diodes or switches driven by the LO, with no DC power. It has conversion loss, but its linearity and noise figure are good.",
    points: [
      "Unverified: typical conversion loss for diode ring mixers, commonly quoted as about 5 to 8 dB. The exact value depends on the design and LO drive.",
      "Unverified: the LO drive level for good switching, commonly quoted as about +7 dBm or more.",
      "It suits receivers where linearity and low power draw matter more than gain.",
    ],
  },
  "20.7": {
    summary: "A single-balanced mixer uses a balanced pair or balun on one port to cancel one feedthrough signal at the IF port. It gives better isolation than an unbalanced mixer.",
    points: [
      "Depending on which port is balanced, it cancels either the LO feedthrough or the RF feedthrough at the IF port.",
      "The other feedthrough still passes, so filtering is still needed.",
      "It is common in receivers and upconverters.",
    ],
  },
  "20.8": {
    summary: "A double-balanced mixer uses two balanced stages, typically a four-diode ring, to cancel both LO and RF feedthrough at the IF port. It has the best isolation of the common passive mixers.",
    points: [
      "Unverified: isolation between ports, commonly quoted as 30 dB or more. The value depends on the baluns and the device match.",
      "Baluns or transformers at each port add loss and limit the bandwidth.",
      "Mixing products of the LO and RF harmonics still reach the IF port, so filtering is still needed.",
    ],
  },
  "20.9": {
    summary: "A Gilbert cell is an active double-balanced mixer built from a transconductance pair and a switching quad. It provides conversion gain and good balance, and it is common in integrated RF transceivers.",
    points: [
      "The RF input drives a transconductance pair. The LO drives a switching quad that steers the current.",
      "Conversion gain depends on the transconductance and the load resistance.",
      "Linearity is limited by the RF transconductor. Emitter or source degeneration raises IIP3 at the cost of gain.",
    ],
    formula: [
      "Voltage conversion gain (ideal hard switching, differential output) = (2 / pi) x gm x RL",
    ],
    example: "With gm = 50 mA/V and RL = 200 ohm, the gain is (2 / pi) x 0.05 x 200 = 6.37 V/V, or 16.1 dB.",
  },
  "20.10": {
    summary: "An image-rejection mixer suppresses the image frequency using two mixers with quadrature LO signals and a 90 degree phase shift in one path. It passes one sideband without a sharp image filter.",
    points: [
      "The two mixer outputs are combined so that the wanted sideband adds and the image cancels.",
      "Rejection is limited by gain mismatch and phase error between the two paths.",
      "The formula below gives the image rejection ratio (IRR) for a given gain and phase error.",
    ],
    formula: [
      "IRR = (1 + 2 x g x cos(phi) + g^2) / (1 - 2 x g x cos(phi) + g^2), where g is the gain ratio and phi is the phase error in radians",
    ],
    example: "With g = 1 and a 2 degree phase error, cos(2 degrees) = 0.9993908, so IRR = 3.9987817 / 0.0012183 = 3282, or about 35.2 dB.",
  },
  "20.11": {
    summary: "Conversion gain is the ratio of IF output power to RF input power, in dB. Active mixers can have positive conversion gain, while passive mixers always have conversion loss.",
    points: [
      "Conversion gain depends on LO drive, bias, and load.",
      "Conversion loss is the negative of conversion gain.",
    ],
    formula: [
      "Conversion gain (dB) = 10 x log10(P_IF_out / P_RF_in)",
    ],
    example: "With an RF input of -20 dBm and an IF output of -14 dBm, the conversion gain is +6 dB.",
  },
  "20.12": {
    summary: "Conversion loss is the drop in signal power from RF input to IF output in a passive mixer, written as a positive dB number. It draws directly on the receiver noise and gain budget.",
    points: [
      "Conversion loss is the RF input power minus the IF output power, both in dBm.",
      "Lower conversion loss improves the receiver noise figure and sensitivity.",
    ],
    formula: [
      "Conversion loss (dB) = P_RF_in (dBm) - P_IF_out (dBm)",
    ],
    example: "With an RF input of -10 dBm and an IF output of -16 dBm, the conversion loss is -10 - (-16) = 6 dB.",
  },
  "20.13": {
    summary: "Mixer noise figure (NF) measures how much the mixer lowers the signal-to-noise ratio. An active mixer adds noise from its transistors.",
    points: [
      "The single-sideband (SSB) NF is the usual figure. It is 3 dB higher than the double-sideband (DSB) NF.",
      "Unverified: For an ideal passive mixer at room temperature, the NF is often quoted as equal to its conversion loss. The sideband basis of that quote is not confirmed here. If the quoted figure is DSB, the SSB NF is about 3 dB higher than the conversion loss.",
      "Flicker noise matters for direct-conversion mixers, where the IF is near DC.",
    ],
    formula: [
      "SSB NF = DSB NF + 3 dB",
    ],
  },
  "20.14": {
    summary: "Local oscillator (LO) leakage is LO power that passes through the mixer to the RF or IF port. It can radiate from the antenna or land on the IF path.",
    points: [
      "Leakage depends on the balance and isolation of the mixer. A double-balanced mixer reduces it.",
      "It is specified as an absolute power in dBm at a port, or relative to the desired output in dBc.",
      "Balanced layout, DC offset correction, and filtering reduce the effect.",
      "In a direct-conversion receiver, LO leakage that reaches the RF port can reflect and self-mix with the LO, producing a DC offset at the IF output.",
    ],
  },
  "20.15": {
    summary: "Mixer linearity describes how well the output stays proportional to the input. It is measured with input P1dB and IIP3, and nonlinearity creates spurious products and intermodulation, especially with strong blockers.",
    points: [
      "Input P1dB and IIP3 are the common specifications, with the same meaning as for amplifiers.",
      "Passive mixers with strong LO drive often have higher IIP3 than active mixers.",
      "Raising the LO drive generally improves passive mixer linearity, up to a limit.",
    ],
  },
  "20.16": {
    summary: "Spurious products are unwanted outputs at frequencies of the form m x f_RF plus or minus n x f_LO, where m and n are integers. They come from the nonlinear switching of the mixer and from harmonics of the RF and LO signals.",
    points: [
      "Low-order products (small |m| + |n|) are usually the strongest. The 2 x 2 product is fourth order.",
      "Balanced topologies, correct LO drive, and IF filtering reduce spurs.",
      "A spur can land in the IF band and be indistinguishable from the wanted signal.",
    ],
    formula: [
      "f_spur = |m x f_RF - n x f_LO|, with m and n integers",
    ],
    example: "With f_RF = 2.45 GHz and f_LO = 2.0 GHz, the 2 x 2 product is at |2 x 2.45 - 2 x 2.0| = 0.9 GHz.",
  },
  "20.17": {
    summary: "A harmonic mixer uses the nth harmonic of the LO, so the LO can run at a lower frequency. The needed harmonic is generated inside the mixer.",
    points: [
      "The IF output is |f_RF - n x f_LO| for the nth harmonic.",
      "A lower LO frequency eases LO design, but conversion loss is higher and more spurs appear.",
      "Harmonic mixers are used at millimeter-wave frequencies, where high-frequency LO sources are hard to build.",
    ],
    formula: [
      "f_IF = |f_RF - n x f_LO|",
    ],
    example: "With f_RF = 40 GHz, f_LO = 9.5 GHz, and n = 4, the IF is |40 - 4 x 9.5| = |40 - 38| = 2 GHz.",
  },
  "20.18": {
    summary: "A subharmonic mixer is driven by an LO at a fraction of the frequency needed for mixing, typically one half. The mixer generates the required harmonic internally.",
    points: [
      "The LO input is at f_sub, and the mixer multiplies it by n internally.",
      "This is the same mixing relation as a harmonic mixer, but the LO input is a lower frequency.",
      "The approach lowers the LO frequency further than a harmonic mixer driven at its fundamental.",
    ],
    formula: [
      "f_IF = |f_RF - n x f_sub|, where f_sub is the LO input frequency",
    ],
    example: "With f_RF = 40 GHz, f_sub = 19 GHz, and n = 2, the IF is |40 - 2 x 19| = 2 GHz.",
  },
  "21.1": {
    summary: "A phase-locked loop (PLL) is a feedback system that forces an output oscillator to track the phase of a reference signal. Its core blocks are a phase detector, a loop filter, a voltage-controlled oscillator (VCO), and a feedback divider.",
    points: [
      "The phase detector compares the reference phase with the divided VCO phase and produces an error signal.",
      "The loop filter, usually a low-pass network, turns the error into a smooth control voltage and sets the loop dynamics.",
      "The VCO produces the output. In an integer-N loop, the feedback divider makes the locked output equal N times the reference.",
      "In lock, the phase error is constant, so the output frequency is exactly N times the reference frequency.",
    ],
    formula: [
      "f_out = N x f_ref (locked, integer-N loop)",
    ],
    example: "With a 25 MHz reference and N = 144, the output is 144 x 25 MHz = 3600 MHz, or 3.6 GHz.",
  },
  "21.2": {
    summary: "A phase detector outputs a signal that depends on the phase difference between two inputs. It is the sensing element of a PLL, and its gain sets part of the loop gain.",
    points: [
      "An analog multiplier detector gives a DC term proportional to the cosine of the phase error, plus a ripple at twice the input frequency.",
      "An XOR detector outputs a pulse train whose average is proportional to the phase difference over a range of 0 to 180 degrees.",
      "Phase detector gain is the change in average output per radian of phase error. It multiplies into the loop gain.",
      "Sequential phase-frequency detectors, covered in 21.3, also respond to frequency error.",
    ],
    formula: [
      "XOR detector gain: K_pd = V_DD / pi (volts per radian, for a 0 to V_DD output)",
    ],
    example: "With V_DD = 1.8 V, K_pd = 1.8 / 3.1416 = 0.57 V per radian.",
  },
  "21.3": {
    summary: "A phase-frequency detector (PFD) compares both phase and frequency. It has UP and DOWN outputs that tell the charge pump to raise or lower the VCO control voltage.",
    points: [
      "A common PFD uses two D flip-flops and a reset path that clears both once both outputs have fired.",
      "The width of each output pulse equals the phase error, so the average charge pump current is proportional to the phase error.",
      "Because it responds to frequency error, a PFD can pull the loop in from a large starting frequency offset, where an XOR detector cannot.",
      "A reset delay avoids a dead zone at small phase errors, but the delay adds noise and must be traded off in the design.",
    ],
  },
  "21.4": {
    summary: "A charge pump converts the PFD UP and DOWN pulses into current pulses that charge or discharge the loop filter capacitor. It links digital phase-error pulses to the analog control voltage.",
    points: [
      "The UP pulse turns on a source current and the DOWN pulse turns on a sink current, both of magnitude I_cp.",
      "The average control current is proportional to phase error, so the charge pump gain is I_cp / (2 x pi) amps per radian.",
      "Mismatch between the UP and DOWN currents creates periodic error that shows up as reference spurs.",
      "Leakage and noise from the current sources add to the output phase noise.",
    ],
    formula: [
      "Charge pump gain: K_pd = I_cp / (2 x pi) (amps per radian)",
    ],
    example: "With I_cp = 100 uA, K_pd = 100e-6 / (2 x 3.1416) = 15.9 uA per radian.",
  },
  "21.5": {
    summary: "The loop filter integrates the charge pump output and sets the loop dynamics, including bandwidth, phase margin, and spur attenuation. Most PLLs use a passive or active low-pass network of resistors and capacitors.",
    points: [
      "A second-order passive filter, with one shunt capacitor and a series resistor and capacitor branch, adds a zero that provides phase margin.",
      "Third- and fourth-order filters add extra poles that attenuate reference spurs, but each extra pole costs phase margin.",
      "The filter components set the loop bandwidth. Resistor thermal noise adds to the output phase noise.",
      "Larger capacitors reduce control-voltage ripple but slow the settling.",
    ],
  },
  "21.6": {
    summary: "A voltage-controlled oscillator (VCO) generates an output frequency that changes with its control voltage. In a PLL, the VCO sets the output frequency, and its noise dominates the output far from the carrier.",
    points: [
      "The tuning gain K_vco, in hertz per volt, sets how far the frequency moves for a given control-voltage change.",
      "The tuning range must cover the full band across process, voltage, and temperature variation.",
      "Most RF VCOs are LC oscillators with varactor tuning. A lower K_vco reduces sensitivity to control-voltage noise.",
      "Inside the loop bandwidth, reference noise dominates. Outside it, VCO noise dominates.",
    ],
    formula: [
      "f_out = f_0 + K_vco x V_ctrl",
    ],
    example: "With f_0 = 3.0 GHz, K_vco = 50 MHz/V, and V_ctrl = 1.2 V, f_out = 3.0 GHz + 60 MHz = 3.06 GHz.",
  },
  "21.7": {
    summary: "A frequency divider reduces the VCO frequency by an integer or fractional factor N, so the PLL can compare it with the reference. The divider sets the frequency multiplication of the loop.",
    points: [
      "A prescaler (dual-modulus divider) divides by P or P+1 under the control of counters, which gives a programmable N.",
      "Divider noise is added in-band and rises by 20 x log10(N), so a large divide ratio raises the in-band noise.",
      "The first stage must run at the VCO frequency, so high-frequency dividers are often built in current-mode logic (CML).",
      "A reference divider R sets the comparison frequency at the phase detector.",
    ],
    formula: [
      "f_ref = f_in / R",
      "f_out = N x f_ref",
    ],
    example: "A 40 MHz crystal with R = 4 gives f_ref = 10 MHz. With N = 300, f_out = 300 x 10 MHz = 3 GHz.",
  },
  "21.8": {
    summary: "An integer-N PLL uses a feedback divider with a whole-number ratio N. Its output is always an integer multiple of the reference, so the channel step equals the reference frequency.",
    points: [
      "The channel spacing equals f_ref, which limits fine tuning unless the reference is made small.",
      "The loop bandwidth must be well below f_ref so the loop filters the reference and suppresses spurs.",
      "The design is simple, with low noise and low spurs compared with fractional-N designs.",
      "A large N raises the in-band phase noise by 20 x log10(N), so the design balances step size against noise.",
    ],
    formula: [
      "Channel step = f_ref",
      "f_out = N x f_ref",
    ],
    example: "With f_ref = 1 MHz and N from 2400 to 2480, the output tunes from 2.400 GHz to 2.480 GHz in 1 MHz steps.",
  },
  "21.9": {
    summary: "A fractional-N PLL allows the divide ratio to take non-integer values, so the output can fall between multiples of the reference. It does this by switching the divider between integer values, usually under control of a sigma-delta modulator.",
    points: [
      "The output is f_out = (N + F/M) x f_ref, where F/M is the fractional part of the divide ratio.",
      "Switching between integer divide values creates fractional spurs and quantization noise, which the loop filter and modulator must manage.",
      "For a given channel step, a higher reference frequency allows a smaller N, which lowers the 20 x log10(N) in-band noise term.",
      "Low spurs require careful matching of charge pump currents and compensation of the pump nonlinearity.",
    ],
    formula: [
      "f_out = (N + F/M) x f_ref",
      "Channel step = f_ref / M",
    ],
    example: "With f_ref = 26 MHz, N = 100, and F/M = 1/8, f_out = 100.125 x 26 MHz = 2603.25 MHz.",
  },
  "21.10": {
    summary: "The loop bandwidth is the frequency range over which the PLL tracks the reference and suppresses VCO noise. It sets the trade-off between reference noise, VCO noise, spurs, and settling time.",
    points: [
      "Inside the bandwidth, the output follows the reference and its noise. Outside it, the VCO noise dominates.",
      "A wider bandwidth speeds lock and suppresses VCO noise better, but it passes more reference noise and spurs.",
      "Unverified: a common starting point is a loop bandwidth of about 1/10 to 1/20 of the reference frequency. Check this against the loop's phase-margin and spur targets.",
    ],
    example: "For f_ref = 10 MHz, the starting bandwidth from the 1/10 to 1/20 rule is 0.5 MHz to 1 MHz.",
  },
  "21.11": {
    summary: "Lock time is the time a PLL takes to reach the target frequency and stay within a stated error band after a frequency step. It depends on loop bandwidth, damping, and the size of the step.",
    points: [
      "Lock time is usually defined as the time to settle within a tolerance, given in hertz or ppm of the output frequency.",
      "A wider loop bandwidth shortens lock time, until stability and spurs limit it.",
      "Frequency settling (see 21.12) is the detailed transient. Lock time is the single summary figure.",
      "Large steps can take longer because of slewing limits and cycle slips in the loop.",
    ],
  },
  "21.12": {
    summary: "Frequency settling describes how the output frequency moves from the old value to the new one after a divider or reference change. It is the transient response, including overshoot and ringing.",
    points: [
      "Overshoot and ringing depend on phase margin. Low phase margin causes large overshoot.",
      "Settling is measured against a target tolerance band around the final frequency.",
      "Loop filter order and bandwidth set the shape of the settling curve.",
      "In a fractional-N PLL, the divider switching during a step can add spurs to the settling transient.",
    ],
  },
  "21.13": {
    summary: "A PLL is a feedback loop, so it is stable only when the open-loop gain has enough phase margin at the crossover frequency. Phase margin is the standard measure of loop stability.",
    points: [
      "Phase margin is 180 degrees plus the phase of the open-loop transfer function at the frequency where its gain equals 1.",
      "A common design target is 45 to 60 degrees of phase margin.",
      "Low phase margin gives peaking, overshoot, and ringing in the closed-loop response.",
      "Divider delay, extra loop filter poles, and changes in VCO gain can move the crossover and reduce phase margin.",
    ],
    formula: [
      "Phase margin = 180 deg + phase of G(s) x H(s) at the crossover frequency",
    ],
    example: "If the open-loop phase at crossover is -130 degrees, the phase margin is 180 - 130 = 50 degrees.",
  },
  "21.14": {
    summary: "Reference spurs are discrete tones in the VCO output at offsets equal to the reference frequency and its harmonics. They come from periodic leakage in the charge pump and phase detector, such as UP and DOWN current mismatch.",
    points: [
      "Spurs appear at offsets of f_ref, 2 x f_ref, and so on from the carrier.",
      "Mismatch between the charge pump source and sink currents creates a periodic pulse that frequency-modulates the VCO.",
      "Extra loop filter poles attenuate spurs. The attenuation depends on the filter order and the spur frequency.",
      "Spur level is usually specified in dBc, which means dB relative to the carrier.",
    ],
    formula: [
      "Spur offset = m x f_ref, where m = 1, 2, 3, ...",
    ],
    example: "For f_ref = 25 MHz, spurs appear at 25 MHz, 50 MHz, and 75 MHz offsets from the carrier.",
  },
  "21.15": {
    summary: "Phase noise transfer functions describe how each noise source in a PLL, including the reference, divider, phase detector, and VCO, reaches the output. They show which source dominates at each offset frequency.",
    points: [
      "Reference and in-band noise pass through the loop with a low-pass shape, up to the loop bandwidth.",
      "VCO noise passes through a high-pass shape, so it dominates far from the carrier.",
      "The total output noise is the sum of each source multiplied by its transfer function, added in power.",
      "The designer picks the loop bandwidth where the in-band and VCO noise contributions cross over, or where the application needs it.",
    ],
    formula: [
      "Reference-to-output: T(s) = G(s) / (1 + G(s))",
      "VCO-to-output: 1 - T(s)",
    ],
  },
  "21.16": {
    summary: "A sigma-delta modulator (SDM) produces the rapidly changing integer divide sequence that gives a fractional average divide ratio. Its quantization noise is pushed to high offset frequencies, where the loop filter attenuates it.",
    points: [
      "Noise shaping moves quantization noise to high offset frequencies. A higher-order modulator moves more noise out but produces larger divide-ratio swings.",
      "The loop filter must suppress the shaped noise before it reaches the output.",
      "A higher-order modulator can make the loop unstable if the divider range is limited.",
      "Patterns in the modulator output create fractional spurs. Dithering breaks these patterns and reduces the spurs.",
    ],
  },
  "21.17": {
    summary: "Clock jitter is the variation in the timing of clock edges from their ideal positions. In a PLL, jitter appears as phase noise on the output, and it limits data-converter SNR and timing margin.",
    points: [
      "For small jitter, time jitter and phase jitter are linked by t_rms = phi_rms / (2 x pi x f), where phi_rms is in radians.",
      "Integrated jitter sums the phase noise over a stated offset-frequency range.",
      "Noise from the reference clock and from the divider both feed into the output jitter.",
      "Sampling-clock jitter lowers the SNR of a converter, and the effect grows with the input frequency.",
    ],
    formula: [
      "t_rms = phi_rms / (2 x pi x f_carrier)",
    ],
    example: "A phase jitter of 0.01 rad at 1 GHz gives t_rms = 0.01 / (2 x 3.1416 x 1e9) = 1.6 ps.",
  },
  "21.18": {
    summary: "PLL noise optimization sets the reference frequency, divide ratio, loop bandwidth, and VCO choice to minimize output phase noise and spurs for a given application. It is a trade-off among in-band noise, VCO noise, and spurs.",
    points: [
      "Raising the reference frequency adds 10 x log10(f_PD) to the in-band noise, while lowering N reduces the 20 x log10(N) term. If f_ref rises by a factor r and N falls by a factor k, the noise drops only when k squared is greater than r. Doubling f_ref and halving N gives +3.0 dB and -6.0 dB, a net -3.0 dB.",
      "The loop bandwidth is placed where the in-band and VCO noise contributions meet the application's requirement.",
      "A matched, low-noise charge pump and good loop filter components reduce both noise and spurs.",
      "Verify with phase-noise simulation and measurement, not only with first-order formulas.",
    ],
    formula: [
      "L_in-band = PN_norm + 10 x log10(f_PD) + 20 x log10(N)",
      "PN_norm = normalized in-band noise floor of the PFD and charge pump, in dBc/Hz (a device figure of merit)",
    ],
    example: "Halving N from 200 to 100 lowers the divider's in-band contribution by 20 x log10(2) = 6 dB.",
  },
  "22.1": {
    summary: "An antenna radiates when charges accelerate, which happens when the current on it changes with time. A steady DC current does not radiate.",
    points: [
      "An AC current on a straight conductor radiates. The radiation is strongest when the conductor is a significant fraction of a wavelength long.",
      "A short element carries little radiating current, so it radiates weakly.",
      "Near fields store reactive energy and do not carry power away. Far fields carry radiated power.",
      "A resonant structure concentrates current so it radiates efficiently at one frequency.",
    ],
  },
  "22.2": {
    summary: "Antenna parameters are the measured figures that describe an antenna's performance, including gain, directivity, efficiency, impedance, polarization, bandwidth, and radiation pattern. They define how an antenna fits a link or system.",
    points: [
      "Input impedance and return loss show how well the antenna couples to its feed line.",
      "The radiation pattern, gain, and polarization define where and how the antenna sends energy.",
      "Bandwidth is the frequency range over which the other parameters stay within specification.",
      "Gain, directivity, and efficiency are linked (see 22.4 to 22.6).",
    ],
  },
  "22.3": {
    summary: "A radiation pattern is a plot of radiated power or field strength against direction. It shows where an antenna sends and receives energy.",
    points: [
      "Patterns are usually plotted in the principal planes (E-plane and H-plane), in polar or dB form.",
      "The main lobe points in the direction of maximum radiation. Side lobes and back lobes are smaller.",
      "Half-power beamwidth (HPBW) is the angle between the two directions where the power is half (-3 dB) of the maximum.",
      "A dipole has an omnidirectional pattern in the azimuth plane, perpendicular to its axis.",
    ],
  },
  "22.4": {
    summary: "Antenna gain is the directivity multiplied by the radiation efficiency, so it includes the losses in the antenna. It is usually given in dBi, relative to an isotropic radiator, or in dBd, relative to a half-wave dipole.",
    points: [
      "Gain is the linear product G = e_r x D, where e_r is radiation efficiency and D is directivity.",
      "A half-wave dipole has 2.15 dBi of gain, so the dBi value equals the dBd value plus 2.15.",
      "Higher gain gives a narrower beam, so the antenna must be aimed at the other station.",
      "Gain is quoted for the direction of maximum radiation unless the datasheet says otherwise.",
    ],
    formula: [
      "G (linear) = e_r x D",
      "G (dBi) = 10 x log10(G linear)",
      "G (dBi) = G (dBd) + 2.15",
    ],
    example: "An antenna with 10 dBi directivity (linear 10) and 80 percent efficiency has gain 0.8 x 10 = 8, or 10 x log10(8) = 9.0 dBi.",
  },
  "22.5": {
    summary: "Directivity is the ratio of the radiation intensity in one direction to the average intensity over all directions. It describes how well an antenna focuses power, and it ignores losses.",
    points: [
      "An isotropic radiator has directivity 1, which is 0 dBi.",
      "A half-wave dipole has directivity 1.64, which is 2.15 dBi.",
      "Directivity depends only on the shape of the radiation pattern, not on losses.",
      "For a narrow beam, D is approximately 41253 divided by the product of the two half-power beamwidths in degrees.",
    ],
    formula: [
      "D = 4 x pi x U_max / P_rad",
      "D (approx.) = 41253 / (HPBW_az x HPBW_el), with beamwidths in degrees",
    ],
    example: "A pattern with 30 degree by 30 degree half-power beamwidths has D = 41253 / 900 = 45.8, or 16.6 dBi.",
  },
  "22.6": {
    summary: "Radiation efficiency is the fraction of the power fed to the antenna that is radiated, rather than lost as heat in the conductors and dielectrics. Mismatch loss at the feed is a separate factor.",
    points: [
      "Conductor loss rises with frequency because of the skin effect, and it rises for thin wires.",
      "Dielectric loss matters for substrates such as FR-4 at GHz frequencies.",
      "An electrically small antenna has a small radiation resistance compared with its loss resistance, so its efficiency is low.",
      "Total efficiency, including mismatch, is the product of radiation efficiency and the mismatch factor (1 - |Gamma|^2).",
    ],
    formula: [
      "e_r = R_rad / (R_rad + R_loss)",
    ],
    example: "With R_rad = 2 ohm and R_loss = 8 ohm, e_r = 2 / 10 = 20 percent.",
  },
  "22.7": {
    summary: "Polarization is the orientation of the electric field vector of a radiated wave. The transmit and receive antennas need matched polarization for maximum received power.",
    points: [
      "Linear polarization keeps the field along one axis, such as vertical or horizontal.",
      "Circular polarization rotates the field, either right-hand or left-hand. It tolerates changes in antenna rotation, so it is common in satellite links.",
      "The axial ratio measures how close an elliptical polarization is to circular. An axial ratio of 1 (0 dB) is ideal circular.",
      "For two linear antennas misaligned by angle theta, the polarization mismatch loss is cos^2(theta). Crossed linear antennas receive almost nothing.",
    ],
    formula: [
      "Polarization mismatch loss = cos^2(theta)",
    ],
    example: "A 45 degree misalignment between two linear antennas gives cos^2(45) = 0.5, or about 3 dB loss.",
  },
  "22.8": {
    summary: "Antenna bandwidth is the frequency range over which the antenna meets a stated performance limit, such as VSWR below 2:1, a gain level, or a pattern shape. A bandwidth figure is meaningful only with its performance limit.",
    points: [
      "Fractional bandwidth is the band divided by the center frequency, the same measure used for circuits (see 1.7).",
      "Resonant elements such as patches are often narrowband, with a fractional bandwidth of a few percent.",
      "Bandwidth can be limited by the matching network, by pattern change across the band, or by gain roll-off.",
      "A lower antenna Q gives a wider bandwidth.",
    ],
    formula: [
      "Fractional bandwidth = (f_high - f_low) / f_center",
    ],
    example: "A band from 2.40 to 2.48 GHz has a center of 2.44 GHz and a fractional bandwidth of 0.08 / 2.44 = 3.3 percent.",
  },
  "22.9": {
    summary: "Antenna input impedance is the ratio of voltage to current at the feed terminals. The antenna must match the feed line, usually 50 ohm, for efficient power transfer.",
    points: [
      "The input impedance is Z_in = R_in + jX_in. The resistive part includes the radiation resistance plus the loss resistance.",
      "At resonance, X_in = 0. Electrically short antennas show large reactance, which can be capacitive or inductive.",
      "The reflection coefficient is Gamma = (Z_in - Z0) / (Z_in + Z0), and the return loss is -20 x log10(|Gamma|).",
      "Impedance is measured with a vector network analyzer (VNA) at the antenna feed.",
    ],
    formula: [
      "Gamma = (Z_in - Z0) / (Z_in + Z0)",
      "Return loss (dB) = -20 x log10(|Gamma|)",
    ],
    example: "With Z_in = 75 ohm and Z0 = 50 ohm, Gamma = 25 / 125 = 0.2, the return loss is 14 dB, and the VSWR is 1.5.",
  },
  "22.10": {
    summary: "A dipole is two conductors, each about a quarter wavelength long, fed at the center. The half-wave dipole is the standard reference antenna for gain measurements.",
    points: [
      "A half-wave dipole has a total length of about lambda/2, an input resistance of about 73 ohm, and a gain of 2.15 dBi.",
      "The pattern is donut-shaped, with a null along the wire axis and the maximum broadside to the wire.",
      "A dipole shorter than lambda/2 has lower radiation resistance and capacitive reactance.",
      "Dipoles are used as reference antennas and as the driven element in Yagi arrays.",
    ],
    formula: [
      "Half-wave dipole length (m) = 150 / f (MHz), in free space",
    ],
    example: "A half-wave dipole for 2.4 GHz is 150 / 2400 = 6.25 cm long in free space, so each arm is about 3.1 cm.",
  },
  "22.11": {
    summary: "A monopole is a quarter-wavelength element above a ground plane. Image theory makes it act like half of a dipole, with half the length and half the impedance.",
    points: [
      "A quarter-wave monopole has an input resistance of about 36.5 ohm and a gain of about 5.15 dBi over a perfect ground plane.",
      "The ground plane must be large compared with a wavelength. A small or missing ground changes the impedance and the pattern.",
      "Handsets and vehicles often use the metal body as the ground plane.",
      "The pattern is omnidirectional in the azimuth plane.",
    ],
    formula: [
      "Quarter-wave monopole length (m) = 75 / f (MHz)",
    ],
    example: "A quarter-wave monopole for 900 MHz is 75 / 900 = 0.083 m, or 8.3 cm, long.",
  },
  "22.12": {
    summary: "A loop antenna is a conductor bent into a closed loop, usually small compared with a wavelength. A small loop acts as a magnetic dipole, so its pattern and impedance differ from those of a wire dipole.",
    points: [
      "A small loop has low radiation resistance, high Q, and narrow bandwidth.",
      "A small loop's maximum radiation is along the loop axis, perpendicular to the plane of the loop. It has nulls in the plane of the loop.",
      "Small loops are used as receive antennas in AM radios and in near-field RFID systems.",
      "A loop with circumference near one wavelength radiates much like a dipole and has higher radiation resistance.",
    ],
  },
  "22.13": {
    summary: "A patch antenna is a flat metal patch on a dielectric substrate above a ground plane. It is low profile, easy to build on a PCB, and radiates mainly broadside to the patch.",
    points: [
      "A rectangular patch is roughly half a guided wavelength long. Fringing fields make the real length a little shorter than the first estimate.",
      "The bandwidth is narrow, typically a few percent, and it grows with substrate thickness and lower permittivity.",
      "A single patch has moderate gain, and several patches can be combined in an array for higher gain.",
      "Patches are used in GPS receivers, mobile devices, and phased arrays.",
    ],
    formula: [
      "Patch length (first estimate, m) = c / (2 x f x sqrt(eps_eff))",
    ],
    example: "At 2.4 GHz with eps_eff = 4.0, L = 3e8 / (2 x 2.4e9 x 2) = 0.031 m, or about 31 mm before the fringing correction.",
  },
  "22.14": {
    summary: "A helical antenna is a wire wound into a helix above a ground plane. In axial mode it radiates along the helix axis with circular polarization.",
    points: [
      "In axial mode, the helix circumference is about one wavelength and the turn spacing is about 0.25 wavelength.",
      "Gain increases with the number of turns, so a longer helix gives a narrower and higher-gain beam.",
      "In normal mode, a small helix radiates linearly polarized energy broadside, with low gain.",
      "Axial-mode helices are used in satellite telemetry and ground-station links.",
    ],
  },
  "22.15": {
    summary: "A Yagi-Uda antenna is a driven element with parasitic reflector and director elements. The parasitic elements shape the pattern into a directional beam along the boresight.",
    points: [
      "The reflector is slightly longer than the driven element and sits behind it, so it pushes energy forward.",
      "The directors are slightly shorter than the driven element and sit in front of it, which adds forward gain.",
      "More directors raise the gain and narrow the beam, with less gain added per element as the count grows.",
      "Unverified: a three-element Yagi typically gives about 6 to 8 dBi of gain. Check the exact figure against a design tool or measurement.",
    ],
  },
  "22.16": {
    summary: "A horn antenna is a flared end on a waveguide that matches the guide to free space. It gives moderate to high gain with low loss and wide bandwidth, and it is common at microwave and millimeter-wave frequencies.",
    points: [
      "Gain rises with aperture size. Pyramidal and conical horns are the common types.",
      "The flare length sets the phase error across the aperture, so an optimum horn length gives the best gain for its size.",
      "Horns have low VSWR over a wide band, and they are standard gain references for antenna measurements.",
      "Gain follows from the aperture area and the aperture efficiency, which is usually 0.5 to 0.6.",
    ],
    formula: [
      "G = eta x 4 x pi x A / lambda^2",
      "A = aperture area (m^2), eta = aperture efficiency",
    ],
    example: "A horn with a 10 cm by 10 cm aperture at 10 GHz (lambda = 0.03 m) and eta = 0.5 has G = 0.5 x 4 x pi x 0.01 / 0.0009 = 70, or 18.4 dBi.",
  },
  "22.17": {
    summary: "Antenna matching adds a network between the feed line and the antenna that transforms the antenna impedance to the line impedance, usually 50 ohm. It reduces reflection and delivers more power to the radiator.",
    points: [
      "Common methods include L-networks, stubs, transformers, and baluns for balanced-to-unbalanced conversion.",
      "Matching is usually narrowband. The bandwidth depends on the Q of the matching network.",
      "Losses in the matching network reduce efficiency, so the network should have low loss.",
      "Tune the match on the finished antenna, because the impedance changes with nearby objects and the housing.",
    ],
  },
  "22.18": {
    summary: "The near field is the region close to an antenna, where the field pattern and impedance depend strongly on distance. The far field lies beyond it, where the field falls as 1/r and the angular pattern is stable.",
    points: [
      "The reactive near field extends to about lambda/(2 x pi) from an electrically small antenna, and stored energy dominates there.",
      "The radiating near field lies between the reactive near field and the far field.",
      "The far-field (Fraunhofer) distance is r = 2 x D^2 / lambda, where D is the largest antenna dimension.",
      "Gain and pattern measurements must be made in the far field, or in a near-field range with a transform.",
    ],
    formula: [
      "Reactive near-field boundary: r = lambda / (2 x pi)",
      "Far-field distance: r = 2 x D^2 / lambda",
    ],
    example: "A 1 m antenna at 3 GHz (lambda = 0.1 m) has a far-field distance of 2 x 1^2 / 0.1 = 20 m.",
  },
  "23.1": {
    summary: "A superheterodyne receiver mixes the RF signal with a local oscillator (LO) to a fixed intermediate frequency (IF), where filtering and amplification are easier. The IF stays the same for every tuned channel.",
    points: [
      "Downconversion gives f_IF = |f_RF - f_LO|. The LO can be placed above or below the RF signal.",
      "The fixed IF filter provides sharp selectivity that is hard to build at RF.",
      "The image frequency also mixes to the IF and must be rejected by the preselect filter before the mixer.",
      "Most traditional radios and many modern receivers use this architecture.",
    ],
    formula: [
      "f_IF = |f_RF - f_LO|",
      "Image (high-side LO) = f_RF + 2 x f_IF",
      "Image (low-side LO) = f_RF - 2 x f_IF",
    ],
    example: "With f_RF = 2400 MHz, f_IF = 400 MHz, and a low-side LO at 2000 MHz, the image is at 2000 - 400 = 1600 MHz.",
  },
  "23.2": {
    summary: "A direct-conversion (homodyne or zero-IF) receiver mixes the RF signal straight to baseband with an LO at the carrier frequency. It needs no IF filter, but it has DC offset, LO leakage, and I/Q errors.",
    points: [
      "The image of the desired band falls on the desired band itself, so no separate image filter is needed.",
      "LO leakage can reach the antenna, reflect, and self-mix into a DC offset at the baseband output.",
      "Even-order distortion and 1/f (flicker) noise affect the low-frequency baseband.",
      "Accurate I/Q matching is needed, because imbalance leaks interference into the wanted signal.",
    ],
  },
  "23.3": {
    summary: "A low-IF receiver downconverts the RF signal to a small intermediate frequency, typically a few MHz, instead of to zero. It avoids DC offset and flicker noise while keeping the baseband away from DC.",
    points: [
      "The image lies 2 x IF away from the signal, so it must be removed with I/Q mixing or a polyphase filter.",
      "A complex (I/Q) filter in the digital domain can remove the image after the ADC.",
      "The IF must be large enough to keep the signal away from DC and the 1/f noise region.",
      "Image rejection depends on tight I/Q balance, and the IF filter must pass the full channel bandwidth.",
    ],
  },
  "23.4": {
    summary: "A zero-IF receiver is the same architecture as direct conversion, with the LO at the carrier so the wanted channel lands at DC. This note covers the baseband chain that follows the mixer.",
    points: [
      "The I and Q baseband low-pass filters select the channel, so they must be steep and low in noise.",
      "DC offset sits on top of the wanted signal and must be removed by AC coupling or a DC-offset loop.",
      "Strong interferers near the channel can saturate the baseband amplifiers.",
      "Even-order distortion (IIP2) matters because it creates products at and near DC.",
    ],
  },
  "23.5": {
    summary: "An image-rejection receiver cancels the image frequency by combining two mixer paths with a 90 degree phase shift, or by using a second mixing stage. The image rejection ratio (IRR) measures how well the image is suppressed.",
    points: [
      "The Hartley architecture uses a 90 degree phase shift at the IF, followed by a sum.",
      "The Weaver architecture uses a second mixer with quadrature LOs at the IF frequency instead of a 90 degree IF shift.",
      "IRR is limited by gain and phase errors between the I and Q paths.",
      "For small errors, IRR is approximately 4 / (eps^2 + phi^2), where eps is the fractional gain error and phi is the phase error in radians.",
    ],
    formula: [
      "IRR (approx.) = 4 / (eps^2 + phi^2)",
      "IRR (dB) = 10 x log10(IRR)",
    ],
    example: "A 1 percent gain error (eps = 0.01) and a 0.01 rad phase error give IRR = 4 / (0.0001 + 0.0001) = 20000, or 43 dB.",
  },
  "23.6": {
    summary: "A software-defined radio (SDR) receiver digitizes the signal early, often right after a wideband front end. Channel selection, filtering, and demodulation are then done in software or programmable logic.",
    points: [
      "The receiver's standard changes through software updates, so one front end can serve several standards.",
      "A high-speed ADC with enough dynamic range is needed, and ADC noise and spurs limit performance.",
      "Anti-alias filtering in front of the ADC is required, because the wideband input can fold unwanted signals into the band.",
      "Available processing power limits the channel bandwidth and the latency of the receiver.",
    ],
  },
  "23.7": {
    summary: "Gain distribution splits the total receiver gain across stages to meet the noise, linearity, and dynamic range targets. Early stages need high gain and low noise, and later stages need high linearity.",
    points: [
      "Gain in the first stage (the LNA) reduces the noise contribution of the later stages.",
      "Too much early gain overloads the later stages. Too little early gain raises the noise figure of the whole chain.",
      "The total gain is set by the signal level required at the ADC or demodulator.",
      "Per-stage gain control handles both weak and strong input signals.",
    ],
    formula: [
      "Friis: F = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 x G2) + ... (linear values)",
    ],
    example: "An LNA with 15 dB gain (31.6) and 1.5 dB noise figure (1.41), followed by a mixer with 10 dB noise figure, gives F = 1.41 + 9 / 31.6 = 1.70, or about 2.3 dB.",
  },
  "23.8": {
    summary: "Noise budgeting allocates a target system noise figure among the receiver stages so the total meets the sensitivity specification. It starts from the required sensitivity and works back to the allowed noise figure.",
    points: [
      "The noise floor for a bandwidth B is -174 dBm/Hz + 10 x log10(B) + NF, using thermal noise at 290 K.",
      "The required SNR for the modulation sets the weakest usable signal, and that sets the sensitivity.",
      "The LNA usually sets most of the system noise figure, so it gets the tightest budget.",
      "Any loss before the LNA adds its full value to the system noise figure.",
    ],
    formula: [
      "Noise floor (dBm) = -174 + 10 x log10(B in Hz) + NF (dB)",
      "Sensitivity (dBm) = Noise floor + SNR_min (dB)",
    ],
    example: "For a 1 MHz channel and NF = 5 dB, the noise floor is -174 + 60 + 5 = -109 dBm. With SNR_min = 10 dB, the sensitivity is -99 dBm.",
  },
  "23.9": {
    summary: "Linearity budgeting allocates the input-referred third-order intercept (IIP3), or the 1 dB compression point, across the stages. This keeps strong interferers from creating distortion inside the channel.",
    points: [
      "For cascaded stages, 1 / IIP3_total = 1 / IIP3_1 + G_1 / IIP3_2 + ..., using linear power values.",
      "A two-tone test measures IIP3. The third-order products grow 3 dB for each 1 dB increase in input power.",
      "Later stages see the amplified interferers, so they need a higher IIP3 than the early stages.",
      "The blocker and intermodulation specifications set the required IIP3.",
    ],
    formula: [
      "1 / IIP3_total = 1 / IIP3_1 + G_1 / IIP3_2 + G_1 x G_2 / IIP3_3 + ... (linear power)",
    ],
    example: "An LNA with IIP3 = -5 dBm (0.316 mW) and 15 dB gain (31.6) before a mixer with IIP3 = +5 dBm (3.16 mW) gives 1 / IIP3 = 3.16 + 10.0 = 13.2 per mW, so IIP3 = 0.076 mW, or -11.2 dBm.",
  },
  "23.10": {
    summary: "Automatic gain control (AGC) adjusts the receiver gain to keep the output level within a set range as the input level changes. It protects later stages from overload and keeps the ADC or demodulator in its working range.",
    points: [
      "A detector measures the signal level, and a loop compares it with a set point and adjusts the gain.",
      "The attack time (fast) and decay time (slow) balance the response to bursts against the response to fading.",
      "Variable-gain amplifiers or digital attenuators provide the gain steps.",
      "Changing the gain also changes the noise figure and linearity, so the weakest signal must still meet sensitivity at the AGC setting used for it.",
    ],
  },
  "23.11": {
    summary: "DC offset is a constant voltage at the baseband output of a direct-conversion receiver. It comes from LO self-mixing, leakage, and device mismatch, and it masks the wanted signal, especially at high gain.",
    points: [
      "LO leakage reaches the antenna, reflects from nearby objects, and mixes with the LO to produce DC.",
      "Cancellation methods include AC coupling (a high-pass filter), digital offset estimation and subtraction, and a feedback DC-offset loop.",
      "AC coupling also removes low-frequency content of long packets, so the corner frequency must sit well below the lowest data frequency.",
      "The offset changes with gain and temperature, so it may need repeated calibration.",
    ],
    formula: [
      "High-pass corner frequency: f_c = 1 / (2 x pi x R x C)",
    ],
    example: "With R = 10 kohm and C = 1 uF, f_c = 1 / (2 x 3.1416 x 10000 x 1e-6) = 15.9 Hz.",
  },
  "23.12": {
    summary: "IQ imbalance is the gain and phase mismatch between the I and Q paths of a quadrature receiver. It leaks the image into the wanted signal and limits the image rejection, and digital correction estimates and removes the error.",
    points: [
      "A gain error eps and a phase error phi produce image leakage, with the IRR limit given in 23.5.",
      "Digital correction estimates the imbalance from a known signal or from the received data, then applies a 2 x 2 correction matrix.",
      "Calibration can run once at production or continuously, and it must track temperature changes.",
      "The same correction approach applies to the transmitter (see 24.12).",
    ],
    formula: [
      "IRR (approx.) = 4 / (eps^2 + phi^2), eps = gain error (fraction), phi = phase error (rad)",
    ],
    example: "A 1 percent gain error and a 0.5 degree phase error (0.00873 rad) give IRR = 4 / (0.0001 + 0.0000762) = 22700, or 43.6 dB.",
  },
  "23.13": {
    summary: "Spurious analysis lists the unwanted responses a receiver produces from mixing products, harmonics, and LO leakage. It predicts which frequencies can land in the IF band and produce false signals.",
    points: [
      "A spur falls at the IF when |m x f_LO - n x f_RF| = f_IF, for integers m and n.",
      "A spur chart over the input band shows which combinations fall in the channel.",
      "LO harmonics and ADC clock spurs can also reach the band.",
      "Mitigation uses filtering, frequency planning (see 23.16), and balanced mixers.",
    ],
    formula: [
      "Spur at IF when |m x f_LO - n x f_RF| = f_IF, with m and n integers",
    ],
    example: "With f_LO = 1000 MHz and f_RF = 1500 MHz, the second LO harmonic gives 2 x 1000 - 1500 = 500 MHz, which lands on a 500 MHz IF.",
  },
  "23.14": {
    summary: "Blocking is the degradation of the wanted signal caused by a strong out-of-band interferer, which can push the receiver into compression and reduce its gain. The blocking specification sets how strong an interferer the receiver tolerates while still meeting sensitivity.",
    points: [
      "A blocker near the 1 dB compression point reduces the front-end gain and raises the effective noise floor.",
      "A blocking test sets the wanted signal a few dB above sensitivity, then adds a blocker at a specified offset and level.",
      "Blocking is set mainly by the front-end IIP3 and 1 dB compression point, and by the preselect filtering.",
      "A narrower preselect filter improves blocking but adds loss, which raises the noise figure.",
    ],
  },
  "23.15": {
    summary: "Sensitivity is the weakest signal power a receiver can detect with the required signal quality. Optimizing it means lowering the noise figure and the noise bandwidth, and matching the front end to the channel.",
    points: [
      "Sensitivity (dBm) = -174 + 10 x log10(B) + NF + SNR_min.",
      "Lowering the front-end noise figure (low-loss filters, a low-noise LNA, a good match) improves sensitivity directly, dB for dB.",
      "Narrowing the bandwidth to what the signal needs improves sensitivity by 10 dB per decade of bandwidth reduction.",
      "Interference and blocking can limit the practical sensitivity above the thermal limit.",
    ],
    formula: [
      "Sensitivity (dBm) = -174 + 10 x log10(B in Hz) + NF (dB) + SNR_min (dB)",
    ],
    example: "For B = 200 kHz, NF = 4 dB, and SNR_min = 6 dB, the sensitivity is -174 + 53.0 + 4 + 6 = -111 dBm.",
  },
  "23.16": {
    summary: "Frequency planning chooses the LO and IF frequencies so that images and strong spurs fall outside the channels of interest. It is done early in a design, because it sets the filter requirements and the spur map.",
    points: [
      "Choose the IF and LO so that images and strong spurs land far from the wanted band, or where a filter can reject them.",
      "LO leakage can radiate and interfere with other receivers in the same device.",
      "Check harmonics and mixing products across the full band with a spur chart.",
      "The ADC clock and digital processing frequencies can also create spurs, and they belong in the plan.",
    ],
  },
  "24.1": {
    summary: "A direct-conversion transmitter mixes the baseband I and Q signals straight to the carrier frequency with an LO at the output frequency. It needs no IF stage, but LO leakage and I/Q imbalance appear directly at the output.",
    points: [
      "The architecture is simple, with few filters, and it is common in integrated transceivers.",
      "LO leakage at the carrier frequency adds a carrier tone, and baseband DC offset is a main cause of it.",
      "LO pulling by the power amplifier is a concern, because PA output couples back into the LO.",
      "The design needs IQ calibration (24.12) and LO leakage cancellation (24.11).",
    ],
  },
  "24.2": {
    summary: "A heterodyne transmitter upconverts the baseband signal to an intermediate frequency, filters it, and then upconverts again to the carrier frequency. The two-stage upconversion moves LO leakage and spurs away from the output band.",
    points: [
      "It uses two mixers and two LOs, with the IF stage followed by the RF stage.",
      "The first mixer produces an unwanted image at f_LO - f_IF, which the IF filter or an image-reject mixer must remove.",
      "It gives better LO leakage and spur performance than direct conversion, at the cost of more filters and area.",
      "The second upconversion must be clean, because LO harmonics can create spurs in the output band.",
    ],
    formula: [
      "f_out = f_LO + f_IF (upper sideband), with the unwanted image at f_LO - f_IF",
    ],
    example: "With f_LO = 2.0 GHz and f_IF = 400 MHz, the upper sideband is at 2.4 GHz and the image is at 1.6 GHz.",
  },
  "24.3": {
    summary: "A polar transmitter splits the modulated signal into an amplitude path and a phase (or frequency) path. The phase path drives a constant-envelope PA, and the amplitude path modulates the PA supply or bias, which lets the PA run at high efficiency.",
    points: [
      "A constant-envelope PA can run at high efficiency, because the amplitude does not pass through the RF path.",
      "The amplitude is restored by modulating the supply or bias of the final stage.",
      "The amplitude and phase paths must be time-aligned. A delay mismatch causes spectral regrowth.",
      "The bandwidth of the amplitude path limits the modulation bandwidth.",
    ],
  },
  "24.4": {
    summary: "A Cartesian (IQ) transmitter modulates the I and Q components separately onto the carrier through quadrature mixers. It is the common linear architecture for signals with varying amplitude.",
    points: [
      "Signals with varying envelope, such as OFDM and QAM, need a linear PA, which lowers its efficiency.",
      "Accuracy depends on the I/Q balance, LO quality, and LO leakage.",
      "Digital predistortion (DPD) is often used to linearize the PA.",
      "The architecture is the most common choice for LTE and Wi-Fi transmitters.",
    ],
  },
  "24.5": {
    summary: "A digital transmitter generates the RF waveform in the digital domain, using digital upconversion and a high-speed DAC or switching output stage. Most of the signal processing happens in logic, which leaves fewer analog stages.",
    points: [
      "A digital upconverter (DUC) shifts the baseband to an IF using numerical mixing and filtering.",
      "The DAC sample rate sets the highest output frequency, because the output image bands repeat around multiples of the sample rate.",
      "A digital (switch-mode) PA delivers power as a stream of pulses, and filters remove the harmonics.",
      "Quantization noise, DAC spurs, and sample-clock jitter (see 21.17) limit performance.",
    ],
  },
  "24.6": {
    summary: "An RF DAC generates the RF signal directly from digital codes, which removes analog mixers. Common approaches include current-steering DACs, return-to-zero (RZ) operation, and switching output stages.",
    points: [
      "A DAC sampling at fs produces images in successive Nyquist zones. The image in a higher zone is used by choosing the output filter for that band.",
      "The zero-order hold gives a sinc roll-off, which attenuates the output near fs/2.",
      "Return-to-zero operation widens the usable output bandwidth, with lower in-band output power.",
      "Current-steering DACs are fast and common, and their output power and linearity depend on the matching of the current cells.",
    ],
    formula: [
      "Zero-order hold roll-off at frequency f: sin(pi x f / fs) / (pi x f / fs)",
    ],
    example: "At f = fs / 4, the roll-off is sin(pi/4) / (pi/4) = 0.707 / 0.785 = 0.900, or about -0.9 dB.",
  },
  "24.7": {
    summary: "Transmitter linearity describes how closely the output follows the input without adding spectral regrowth or distortion. Nonlinear amplification causes adjacent-channel leakage and out-of-band emissions.",
    points: [
      "Key metrics are ACLR (adjacent channel leakage ratio), EVM (error vector magnitude), and the output 1 dB compression point (P1dB).",
      "The PA is usually the most nonlinear block, so the required back-off from P1dB sets the linearity.",
      "Digital predistortion inverts the PA nonlinearity, which recovers linearity while the PA runs at higher efficiency.",
      "Third-order intermodulation creates regrowth on both sides of the carrier. The IM3 product rises 3 dB for each 1 dB of input power.",
    ],
    formula: [
      "IM3 relative to the carrier (dBc) changes by 2 dB for each 1 dB change in input power",
    ],
    example: "If the output IM3 is -40 dBc at a given input, backing the input off by 3 dB gives -46 dBc.",
  },
  "24.8": {
    summary: "Power control sets the transmit output power to a target level, which can change with distance, interference, or regulatory limits. It uses variable-gain stages and a power detector.",
    points: [
      "In closed-loop control, a power detector measures the output and an error amplifier adjusts the gain.",
      "Open-loop control uses a pre-calibrated gain table. It is simpler, but it is less accurate over temperature and load.",
      "Lowering the output power of a fixed-bias PA usually lowers its efficiency and changes its linearity.",
      "Regulations set the maximum EIRP and the spectral mask, and both must be met at every power setting.",
    ],
  },
  "24.9": {
    summary: "Spectral emission control keeps the transmitter's out-of-band and spurious emissions within the spectral mask set by standards and regulators. It is met with linear PA operation, filtering, and careful layout.",
    points: [
      "A spectral mask gives the allowed power at each frequency offset from the carrier, often in dBc or dBm/Hz.",
      "Emissions come from modulation sidelobes, PA intermodulation, harmonics, LO leakage, and spurs.",
      "The mask must be met at every power setting, not only at maximum power.",
      "Filters after the PA suppress harmonics and out-of-band emissions.",
    ],
  },
  "24.10": {
    summary: "Harmonic suppression reduces the power at integer multiples of the carrier, such as 2f and 3f, that the PA generates. Harmonics are a regulatory limit and can interfere with other services.",
    points: [
      "Harmonics come from PA nonlinearity. A class AB PA produces large second and third harmonics.",
      "A low-pass filter after the PA is the standard fix. A harmonic trap or a tuned matching network can also reduce harmonics.",
      "Standards set harmonic limits in dBc or in absolute dBm.",
      "A harmonic can fall in another band, so the filter must reject that band as well.",
    ],
    formula: [
      "Harmonic n of carrier f_c is at n x f_c",
    ],
    example: "A 900 MHz transmitter has its 2nd harmonic at 1800 MHz and its 3rd harmonic at 2700 MHz.",
  },
  "24.11": {
    summary: "LO leakage is LO power that couples through the mixer to the RF output, creating a carrier tone at the transmit frequency. Cancellation injects a compensating DC offset or uses calibration to null the leakage.",
    points: [
      "LO leakage appears as a tone at the carrier, which can break the spectral mask. In direct conversion, mixer DC offset is a main cause.",
      "Cancellation injects a DC offset into the baseband I and Q paths that cancels the leakage vector.",
      "The leakage changes with temperature and frequency, so the calibration must be repeated.",
      "Good layout and balanced mixers reduce the amount of leakage that must be cancelled.",
    ],
  },
  "24.12": {
    summary: "IQ calibration removes the gain and phase errors between the transmit I and Q paths. It improves the image rejection of the transmitter output and its EVM.",
    points: [
      "An I/Q error creates an image sideband at the mirror frequency, which calibration suppresses.",
      "Calibration estimates the gain and phase errors, then predistorts the baseband signal with a correction matrix.",
      "Transmit image rejection is specified in dBc. The math is the same as in 23.5.",
      "Calibration must be repeated as temperature changes, and many radios calibrate for each channel.",
    ],
    formula: [
      "Transmit image rejection (approx.) = 4 / (eps^2 + phi^2)",
    ],
  },
  "24.13": {
    summary: "Modulation accuracy describes how closely the transmitted symbols match the ideal constellation. EVM (error vector magnitude) is the common measure, and it depends on IQ errors, phase noise, PA distortion, and noise.",
    points: [
      "EVM is the RMS error vector divided by the RMS reference amplitude, given in percent or in dB.",
      "EVM in dB is 20 x log10 of the EVM fraction.",
      "Uncorrelated EVM contributions add in power: the total EVM squared equals the sum of each contribution squared.",
      "Phase noise, LO leakage, IQ imbalance, PA nonlinearity, and clock jitter each add to the EVM.",
    ],
    formula: [
      "EVM (%) = 100 x sqrt(mean |error|^2 / mean |reference|^2)",
      "EVM (dB) = 20 x log10(EVM fraction)",
      "Total EVM^2 = EVM_1^2 + EVM_2^2 + ... (uncorrelated sources)",
    ],
    example: "An EVM of 3 percent (0.03) is 20 x log10(0.03) = -30.5 dB. Two uncorrelated 3 percent sources add to sqrt(0.0009 + 0.0009) = 4.2 percent.",
  },
  "24.14": {
    summary: "Efficiency optimization raises the fraction of DC power that becomes RF output power, mainly in the PA. Higher efficiency lowers heat and battery drain, and the PA's efficiency often limits its usable linear output power.",
    points: [
      "Power added efficiency (PAE) subtracts the input RF power from the output RF power before dividing by DC power.",
      "Class AB gives good linearity. Class E, class F, and switch-mode designs give higher efficiency with less linearity.",
      "Envelope tracking and Doherty amplifiers raise the average efficiency for signals with a high peak-to-average ratio.",
      "The peak-to-average power ratio (PAPR) of OFDM signals lowers the average efficiency unless the PA is backed off or uses these techniques.",
    ],
    formula: [
      "PAE = (P_out - P_in) / P_DC",
      "Drain efficiency = P_out / P_DC",
    ],
    example: "A PA that outputs 1 W of RF power from 2 W of DC power, with 0.1 W of RF input, has PAE = (1 - 0.1) / 2 = 45 percent.",
  },
  "25.1": {
    summary: "Analog modulation varies a carrier's amplitude, frequency, or phase in proportion to a continuous message signal. AM, FM, and PM are the three basic forms.",
    points: [
      "The carrier is c(t) = A cos(2 x pi x f_c x t + phi), and the message changes A, f, or phi.",
      "Analog modulation is still used in broadcast radio and legacy systems.",
      "An analog link degrades gradually as noise rises, while a digital link often fails sharply below its threshold SNR.",
    ],
    formula: [
      "c(t) = A cos(2 x pi x f_c x t + phi)",
    ],
  },
  "25.2": {
    summary: "Amplitude modulation (AM) varies the carrier amplitude with the message. The full-carrier double-sideband form (DSB-FC) is the one used in AM broadcast.",
    points: [
      "The modulation index m = (A_max - A_min) / (A_max + A_min). Overmodulation, with m above 1, causes distortion.",
      "The carrier carries no information, so part of the transmitted power is spent on it.",
      "For m = 1, only one third of the total power is in the sidebands.",
      "The occupied bandwidth is twice the highest message frequency.",
    ],
    formula: [
      "m = (A_max - A_min) / (A_max + A_min)",
      "Bandwidth = 2 x f_m",
      "Sideband power fraction = m^2 / (2 + m^2)",
    ],
    example: "A 5 V peak message on a 10 V carrier gives m = 5 / 10 = 0.5.",
  },
  "25.3": {
    summary: "Frequency modulation (FM) varies the instantaneous carrier frequency with the message while the amplitude stays constant. It resists amplitude noise, at the cost of a wider bandwidth.",
    points: [
      "Frequency deviation is the peak change in carrier frequency from its center value.",
      "The modulation index beta = deviation / message frequency. Carson's rule gives an approximate bandwidth of 2 x (deviation + message frequency).",
      "Wideband FM (beta above 1) gives better noise performance and needs more bandwidth.",
      "FM broadcast uses 200 kHz channel spacing.",
    ],
    formula: [
      "beta = delta_f / f_m",
      "Carson bandwidth: BW = 2 x (delta_f + f_m)",
    ],
    example: "FM broadcast with 75 kHz deviation and 15 kHz audio has beta = 5 and BW = 2 x (75 + 15) = 180 kHz.",
  },
  "25.4": {
    summary: "Phase modulation (PM) varies the carrier phase in proportion to the message. It is closely related to FM, because frequency is the rate of change of phase.",
    points: [
      "The phase deviation is the peak change in carrier phase, in radians.",
      "With PM, the frequency deviation grows with message frequency. With FM, it does not.",
      "Digital phase-shift keying (PSK, see 25.7) is PM with a finite set of phase states.",
    ],
    formula: [
      "s(t) = A cos(2 x pi x f_c x t + k_p x m(t))",
    ],
  },
  "25.5": {
    summary: "Amplitude-shift keying (ASK) encodes digital data as discrete carrier amplitude levels. On-off keying (OOK) is the simplest form, with the carrier on for a 1 and off for a 0.",
    points: [
      "ASK is sensitive to amplitude noise and fading, so it is used in short-range, simple links such as some remote controls and RFID.",
      "OOK can be detected noncoherently with an envelope detector.",
      "Multilevel ASK carries more bits per symbol, but it needs a higher SNR for the same error rate.",
    ],
  },
  "25.6": {
    summary: "Frequency-shift keying (FSK) encodes data as discrete carrier frequencies. Binary FSK uses one frequency for each bit value.",
    points: [
      "FSK has a constant envelope, so it tolerates nonlinear PAs well.",
      "The modulation index is h = frequency separation / bit rate. Minimum-shift keying (MSK) uses h = 0.5.",
      "Noncoherent FSK is simple to build. Coherent FSK gives a lower error rate but needs phase tracking.",
    ],
    formula: [
      "h = (f_1 - f_0) / R_b",
      "MSK: h = 0.5",
    ],
    example: "A 9600 bit/s link with tones 4800 Hz apart has h = 4800 / 9600 = 0.5, which is MSK.",
  },
  "25.7": {
    summary: "Phase-shift keying (PSK) encodes data as discrete carrier phases. Binary PSK (BPSK) uses two phases 180 degrees apart, so each symbol carries one bit.",
    points: [
      "PSK has a constant envelope and good power efficiency, so it is a common choice for coherent links.",
      "The receiver needs coherent carrier recovery (see 25.14).",
      "An M-PSK symbol carries log2(M) bits. For example, 8-PSK carries 3 bits per symbol.",
      "BPSK gives the lowest bit error rate for a given energy per bit, among the common PSK forms.",
    ],
    formula: [
      "Bits per symbol = log2(M)",
    ],
    example: "8-PSK at 1 Msymbol/s carries 3 x 1 = 3 Mbit/s.",
  },
  "25.8": {
    summary: "Quadrature phase-shift keying (QPSK) uses four carrier phases, spaced 90 degrees apart. Each symbol carries two bits, so QPSK doubles the bit rate of BPSK at the same symbol rate and bandwidth.",
    points: [
      "QPSK is two BPSK signals on I and Q carriers that are 90 degrees apart.",
      "Gray coding makes adjacent symbols differ by one bit, so a symbol error usually causes only one bit error.",
      "At the same Eb/N0, QPSK has the same bit error rate as BPSK.",
      "QPSK is used in satellite links, including DVB-S.",
    ],
    formula: [
      "QPSK bit rate = 2 x symbol rate",
    ],
    example: "A QPSK link at 2 Msymbol/s carries 4 Mbit/s.",
  },
  "25.9": {
    summary: "Quadrature amplitude modulation (QAM) varies both the amplitude and the phase of the carrier, using a grid of I and Q levels. 16-QAM, 64-QAM, and 256-QAM are common in Wi-Fi, cable, and cellular systems.",
    points: [
      "Each constellation point is an I and Q pair. An M-QAM symbol carries log2(M) bits.",
      "Higher-order QAM carries more bits per symbol, but it needs a higher SNR and a more linear PA.",
      "Constellation power is normalized so that different orders compare fairly.",
      "256-QAM is used in LTE and 5G NR, and up to 4096-QAM appears in some cable standards.",
    ],
    formula: [
      "Bits per symbol = log2(M)",
      "Bit rate = symbol rate x log2(M)",
    ],
    example: "64-QAM at 10 Msymbol/s carries 6 x 10 = 60 Mbit/s.",
  },
  "25.10": {
    summary: "Orthogonal frequency-division multiplexing (OFDM) splits the channel into many narrow subcarriers, each modulated at a low symbol rate. The subcarriers are orthogonal, so they can overlap in frequency without interfering, and a cyclic prefix handles multipath delay.",
    points: [
      "The subcarrier spacing equals 1 / T_u, where T_u is the useful symbol time without the prefix.",
      "A cyclic prefix longer than the channel delay spread removes intersymbol interference.",
      "OFDM has a high peak-to-average power ratio, which requires a linear PA or power back-off.",
      "OFDM is used in Wi-Fi, LTE, 5G NR, and DVB-T.",
    ],
    formula: [
      "Subcarrier spacing = 1 / T_u",
      "Symbol duration with prefix: T_s = T_u + T_cp",
    ],
    example: "A 3.2 microsecond useful symbol gives a subcarrier spacing of 1 / 3.2 us = 312.5 kHz, as in 802.11a/g Wi-Fi.",
  },
  "25.11": {
    summary: "Spread-spectrum communication spreads the signal over a bandwidth much wider than the data rate, using a code. The receiver removes the code to recover the data, which gives processing gain against interference and jamming.",
    points: [
      "Direct-sequence spread spectrum (DSSS) multiplies the data by a pseudo-random chip sequence.",
      "Frequency-hopping spread spectrum (FHSS) moves the carrier among many frequencies in a fixed pattern. Classic Bluetooth uses FHSS.",
      "The same spreading codes let several users share one band, which is code-division multiple access (CDMA).",
    ],
    formula: [
      "Processing gain (dB) = 10 x log10(chip rate / data rate)",
    ],
    example: "A 1 Mbit/s DSSS signal with an 11-chip code runs at 11 Mchip/s, so its processing gain is 10 x log10(11) = 10.4 dB.",
  },
  "25.12": {
    summary: "Channel coding adds structured redundancy to the data so the receiver can detect and correct errors caused by noise and fading. Common codes include convolutional, Reed-Solomon, turbo, LDPC, and polar codes.",
    points: [
      "The code rate R = k / n is the fraction of transmitted bits that carry data.",
      "Coding gain is the reduction in Eb/N0 needed for a given bit error rate, compared with uncoded transmission.",
      "A lower code rate gives more protection but less throughput.",
      "5G NR uses LDPC codes for the data channel and polar codes for the control channel.",
    ],
    formula: [
      "Code rate R = k / n",
      "Effective data rate = R x raw bit rate",
    ],
    example: "A rate 1/2 code on a 2 Mbit/s raw link gives 1 Mbit/s of data.",
  },
  "25.13": {
    summary: "Symbol synchronization aligns the receiver's sampling clock with the symbol boundaries of the incoming signal. Sampling at the wrong instant closes the eye and raises the bit error rate.",
    points: [
      "A timing error detector compares samples to estimate the timing offset, and a loop corrects it. The Gardner detector is a common choice and needs two samples per symbol.",
      "A sampling offset of half a symbol can cause a large loss in the decision margin.",
      "Preamble or training symbols give a fast initial timing estimate in packet systems.",
    ],
  },
  "25.14": {
    summary: "Carrier recovery estimates and removes the carrier frequency and phase offset so coherent detection works. Without it, the constellation rotates and symbol decisions fail.",
    points: [
      "A phase-locked loop tracks the carrier phase from the modulated signal. A Costas loop does this for BPSK and QPSK.",
      "The frequency offset from oscillator mismatch and Doppler must be removed first, then the residual phase is tracked.",
      "Pilot tones or preambles give a simpler carrier estimate in OFDM systems.",
      "LO phase noise limits EVM and the highest usable modulation order.",
    ],
  },
  "25.15": {
    summary: "Equalization compensates for the distortion that a multipath or dispersive channel adds to a signal, usually by filtering at the receiver. It reduces intersymbol interference (ISI).",
    points: [
      "A linear equalizer is a finite-impulse-response filter whose taps are set by the least-mean-squares (LMS) or zero-forcing criteria.",
      "A decision-feedback equalizer cancels ISI using past symbol decisions, and it avoids the noise enhancement of zero-forcing.",
      "An adaptive equalizer tracks a changing channel, using training sequences to adjust the taps.",
      "OFDM needs only one tap per subcarrier when the cyclic prefix is longer than the channel delay spread.",
    ],
  },
  "25.16": {
    summary: "Digital modulation performance is measured by bit error rate (BER) as a function of Eb/N0, the energy per bit divided by the noise density. Comparing modulations at the same BER shows which one needs less signal energy.",
    points: [
      "For coherent BPSK and QPSK in AWGN, the bit error rate is Pb = Q(sqrt(2 x Eb/N0)), where Q is the Gaussian tail function.",
      "At Eb/N0 = 9.6 dB (linear 9.12), BPSK and QPSK reach a BER of about 1 x 10^-5.",
      "Higher-order modulations need more Eb/N0 for the same BER, but they carry more bits per symbol.",
      "No single modulation gives both the best spectral efficiency and the best power efficiency.",
    ],
    formula: [
      "BPSK/QPSK BER in AWGN: Pb = Q(sqrt(2 x Eb/N0))",
      "Q(x) = 0.5 x erfc(x / sqrt(2))",
    ],
    example: "At Eb/N0 = 9.6 dB, the argument is sqrt(2 x 9.12) = 4.27, and Q(4.27) is about 1 x 10^-5.",
  },
  "26.1": {
    summary: "Transmitter output power is the RF power the transmitter delivers to the antenna port. Link budgets usually state it in dBm, where 0 dBm equals 1 mW.",
    points: [
      "Power in dBm is 10 x log10(P in mW). Power in watts converts as dBm = 10 x log10(P_W / 0.001).",
      "1 W is 30 dBm. Each 3 dB change roughly doubles or halves the power.",
      "The output power is the value at the antenna port, after any transmitter-side filter or cable loss.",
    ],
    formula: [
      "P(dBm) = 10 x log10(P(mW))",
    ],
    example: "A transmitter that delivers 0.5 W has P = 10 x log10(500) = 27 dBm.",
  },
  "26.2": {
    summary: "Antenna gain is how much an antenna concentrates power in its strongest direction compared with a reference. It is stated in dBi (relative to an isotropic radiator) or dBd (relative to a half-wave dipole).",
    points: [
      "dBd is dBi minus 2.15. A dipole has 2.15 dBi gain.",
      "Gain includes losses in the antenna. It equals directivity multiplied by radiation efficiency.",
      "Higher gain narrows the beam, so the antenna must be aimed at the other end of the link.",
    ],
    formula: [
      "G(dBd) = G(dBi) - 2.15",
      "G = D x eta",
    ],
    example: "A 12 dBi panel antenna has G = 12 - 2.15 = 9.85 dBd.",
  },
  "26.3": {
    summary: "Free-space path loss is the signal power lost as a wave spreads out over distance in empty space with a clear line of sight. It grows with distance and with frequency.",
    points: [
      "Path loss grows by 6 dB each time the distance doubles, and by 6 dB each time the frequency doubles.",
      "The formula assumes no obstacles, no ground reflection, and no atmospheric loss.",
      "Real links add extra loss on top of this value, so it is a lower bound on the total path loss.",
    ],
    formula: [
      "FSPL(dB) = 20 x log10(d_km) + 20 x log10(f_MHz) + 32.44",
      "FSPL(dB) = 20 x log10(4 x pi x d x f / c)",
    ],
    example: "For d = 1 km and f = 2400 MHz, FSPL = 0 + 67.60 + 32.44 = 100.0 dB.",
  },
  "26.4": {
    summary: "Cable loss is the power lost in the feed cable between the transmitter or receiver and the antenna. It is set by the cable type, its length, and the frequency.",
    points: [
      "Manufacturers publish loss in dB per meter or dB per 100 feet at a given frequency.",
      "Loss rises with frequency, so a cable that is acceptable at 900 MHz may be too lossy at 5 GHz.",
      "Shorter runs and larger-diameter cables reduce the loss.",
    ],
    formula: [
      "Cable loss (dB) = loss per meter (dB/m) x length (m)",
    ],
    example: "A 10 m cable rated at 0.5 dB/m has a loss of 10 x 0.5 = 5 dB.",
  },
  "26.5": {
    summary: "Connector loss is the small power loss at each mated connector pair in the RF path. Each connector is one more term in the link budget.",
    points: [
      "Each connector pair adds a few tenths of a dB in a typical budget. Use the vendor figure for a real design.",
      "Loss comes from impedance mismatch, contact resistance, and imperfect mating.",
      "Dirty or loose connectors can add much more loss than the datasheet value.",
    ],
  },
  "26.6": {
    summary: "Receiver sensitivity is the weakest input power at which the receiver still meets its required signal quality, such as a target SNR or bit error rate.",
    points: [
      "Minimum sensitivity in dBm = -174 + 10 x log10(B_Hz) + NF + SNR_min, where -174 dBm/Hz is the thermal noise floor at about 290 K.",
      "Wider bandwidth raises the noise, so sensitivity gets worse by 10 dB for each tenfold increase in bandwidth.",
      "Noise figure and the required SNR depend on the modulation and coding used.",
    ],
    formula: [
      "S_min(dBm) = -174 + 10 x log10(B) + NF + SNR_min",
    ],
    example: "For B = 1 MHz, NF = 6 dB, and SNR_min = 10 dB: S_min = -174 + 60 + 6 + 10 = -98 dBm.",
  },
  "26.7": {
    summary: "The noise floor is the total noise power in the receiver bandwidth. For thermal noise at about 290 K, it is set by bandwidth alone before the receiver adds its own noise.",
    points: [
      "Thermal noise power is N = k x T x B, where k is Boltzmann's constant and T is the temperature in kelvin.",
      "In dBm, the thermal noise floor is -174 dBm/Hz plus 10 x log10(B).",
      "Adding the noise figure raises the effective noise floor above the thermal value.",
    ],
    formula: [
      "N(dBm) = -174 + 10 x log10(B_Hz) + NF",
    ],
    example: "For B = 20 MHz and NF = 0 dB: N = -174 + 73.0 = -101 dBm.",
  },
  "26.8": {
    summary: "Fading margin is the extra dB of link budget reserved for signal fading, so the link still works during deep fades. It sets how often the link is allowed to drop below its requirement.",
    points: [
      "Fading margin covers multipath fading and shadow fading. It is chosen from the target outage probability.",
      "A larger fading margin gives higher reliability but needs more transmit power, antenna gain, or a smaller cell.",
      "Fading margin is subtracted from the received power before comparing against sensitivity.",
    ],
  },
  "26.9": {
    summary: "Link margin is the difference between the received signal power and the receiver sensitivity. A positive margin means the link closes.",
    points: [
      "Link margin (dB) = received power (dBm) - sensitivity (dBm).",
      "A margin of 0 dB is the break-even point. Designs usually keep a positive margin that covers fading and aging.",
      "Link margin is the result of the full link budget, so each loss term changes it directly.",
    ],
    formula: [
      "Link margin (dB) = P_rx (dBm) - S_min (dBm)",
    ],
    example: "A received power of -85 dBm and a sensitivity of -95 dBm give a link margin of 10 dB.",
  },
  "26.10": {
    summary: "Interference margin is the allowance in a link budget for the rise in receiver noise caused by interference from other signals. It is common in cellular uplinks, where many users share the same frequency.",
    points: [
      "The noise rise in dB is 10 x log10(1 + I/N), where I/N is the ratio of interference power to thermal noise power.",
      "An interference margin of 3 dB means the total noise has doubled.",
      "Interference margin is added to the noise term when computing the required signal level.",
    ],
    formula: [
      "Noise rise (dB) = 10 x log10(1 + I/N)",
    ],
    example: "If I/N = 1 (linear), the noise rise is 10 x log10(2) = 3.0 dB.",
  },
  "26.11": {
    summary: "System noise temperature is the total noise, expressed as an equivalent temperature, at the receiver input. It combines the antenna noise and the noise added by the receiver chain.",
    points: [
      "T_sys = T_antenna + T_e, where T_e is the equivalent noise temperature of the receiver.",
      "T_e = T0 x (F - 1), where F is the linear noise factor and T0 is 290 K.",
      "Low system noise temperature is important in satellite ground stations and radio astronomy. G/T, the receive figure of merit, combines antenna gain with system noise temperature, so a lower T_sys raises G/T.",
    ],
    formula: [
      "T_e = 290 x (F - 1)",
      "T_sys = T_antenna + T_e",
    ],
    example: "A receiver with NF = 3 dB has F = 10^(3/10) = 1.995, so T_e = 290 x (1.995 - 1) = 288.6 K (about 289 K).",
  },
  "26.12": {
    summary: "Received signal strength is the power that arrives at the receiver input. The link budget computes it by adding gains and subtracting losses from the transmit power.",
    points: [
      "P_rx (dBm) = P_tx + G_tx + G_rx - path loss - other losses, all in dB terms.",
      "Each term must be in the same units. Gains and losses are in dB, and powers are in dBm.",
      "Received signal strength is the value that is compared with sensitivity to find the link margin.",
    ],
    formula: [
      "P_rx(dBm) = P_tx(dBm) + G_tx(dBi) + G_rx(dBi) - L_path(dB) - L_other(dB)",
    ],
    example: "With P_tx = 27 dBm, G_tx = 12 dBi, G_rx = 2 dBi, path loss = 100 dB, and cable loss = 2 dB: P_rx = 27 + 12 + 2 - 100 - 2 = -61 dBm.",
  },
  "26.13": {
    summary: "SNR is the ratio of signal power to noise power at a point in the system. It sets the quality of the received signal and the achievable data rate.",
    points: [
      "SNR (dB) = 10 x log10(S / N), with S and N in the same units.",
      "When both are in dBm, SNR (dB) = S (dBm) - N (dBm).",
      "Required SNR depends on modulation and coding. Higher-order modulation needs more SNR.",
    ],
    formula: [
      "SNR(dB) = S(dBm) - N(dBm)",
    ],
    example: "For S = -80 dBm and N = -100 dBm, SNR = -80 - (-100) = 20 dB.",
  },
  "26.14": {
    summary: "SINR is the signal power divided by the sum of the interference and noise powers. It is the signal quality measure when interference from other transmitters is present.",
    points: [
      "SINR = S / (I + N). Add I and N in linear units (mW), not in dB.",
      "When interference is strong, SINR is limited by interference, and more transmit power does not help much.",
      "SINR is converted to dB with 10 x log10 after the division.",
    ],
    formula: [
      "SINR = S / (I + N)",
    ],
    example: "For S = -70 dBm, I = -90 dBm, and N = -90 dBm: I + N = 2 x 10^-9 mW, and S = 10^-7 mW, so SINR = 50, or 17 dB.",
  },
  "26.15": {
    summary: "Link availability is the fraction of time a link meets its performance requirement. It is one minus the outage probability.",
    points: [
      "Availability = 1 - outage probability.",
      "Outage happens when fading drops the received power below the level needed for the target quality.",
      "Higher availability targets need a larger fading margin or path diversity.",
    ],
    formula: [
      "Availability = 1 - P_outage",
    ],
    example: "An outage probability of 0.1% gives an availability of 99.9%, which is about 8.8 hours of outage per year.",
  },
  "27.1": {
    summary: "Free-space propagation describes a signal that travels from transmitter to receiver along a clear line of sight with no reflecting or blocking objects. It is the baseline model for all other propagation effects.",
    points: [
      "The Friis equation gives received power as P_r = P_t x G_t x G_r x (lambda / (4 x pi x d))^2.",
      "Power falls with the square of distance, so path loss rises by 20 dB per decade of distance.",
      "Real links are rarely pure free space. The ground, buildings, and weather add to this baseline.",
    ],
    formula: [
      "P_r = P_t x G_t x G_r x (lambda / (4 x pi x d))^2",
    ],
  },
  "27.2": {
    summary: "Ground reflection is a second signal path that bounces off the ground and combines with the direct path. The two paths interfere, which changes the received power.",
    points: [
      "The two-ray model combines the direct and ground-reflected rays. Their phase difference sets whether they add or cancel.",
      "At long distances, the two-ray model gives a path loss that rises by 40 dB per decade of distance, instead of 20 dB.",
      "Antenna heights matter: higher antennas reduce the path loss in the far-field region.",
    ],
    formula: [
      "PL(dB) = 40 x log10(d) - 20 x log10(h_t) - 20 x log10(h_r), far-field approximation",
    ],
    example: "For d = 1000 m, h_t = 10 m, and h_r = 10 m: PL = 120 - 20 - 20 = 80 dB.",
  },
  "27.3": {
    summary: "Multipath propagation happens when a signal reaches the receiver along several paths with different delays. The copies add constructively or destructively, which causes fading and intersymbol interference.",
    points: [
      "The RMS delay spread measures how spread out the arrival times are.",
      "Coherence bandwidth is roughly 1 / (5 x RMS delay spread). Signals narrower than this see flat fading.",
      "Wideband signals that are much wider than the coherence bandwidth see frequency-selective fading.",
    ],
    formula: [
      "B_c approximately 1 / (5 x sigma_tau)",
    ],
    example: "A delay spread of 1 microsecond gives a coherence bandwidth of about 1 / (5 x 1e-6) = 200 kHz.",
  },
  "27.4": {
    summary: "Rayleigh fading is the statistical model for signal envelope variation when there is no dominant line-of-sight path. Many scattered components add up with random phases.",
    points: [
      "The envelope follows a Rayleigh distribution, and the power follows an exponential distribution.",
      "Deep fades are common. The signal falls more than 10 dB below its average for about 10% of the time in a Rayleigh model.",
      "Rayleigh fading is the usual worst case for urban non-line-of-sight links.",
    ],
  },
  "27.5": {
    summary: "Rician fading is the statistical model for a signal with a dominant line-of-sight component plus scattered components. It describes fading in links with partial line of sight.",
    points: [
      "The K-factor is the ratio of line-of-sight power to scattered power, usually in dB.",
      "As K becomes large, the fading becomes shallower. As K approaches zero, the model approaches Rayleigh fading.",
      "Rician fading is common in indoor links and satellite links with a clear direct path.",
    ],
    formula: [
      "K (dB) = 10 x log10(P_LOS / P_scattered)",
    ],
  },
  "27.6": {
    summary: "Doppler shift is the change in observed frequency when the transmitter or receiver moves. It is a frequency offset that receivers must track.",
    points: [
      "The Doppler shift is f_d = (v / c) x f x cos(theta), where theta is the angle between the motion and the direction of the signal.",
      "The shift is largest when the motion is directly toward or away from the other end.",
      "High-speed rail, aircraft, and satellite links see large Doppler shifts that need frequency tracking.",
    ],
    formula: [
      "f_d = (v / c) x f x cos(theta)",
    ],
    example: "For v = 100 km/h (27.8 m/s), f = 2.4 GHz, and theta = 0: f_d = 27.8 x 2.4e9 / 3e8 = 222 Hz.",
  },
  "27.7": {
    summary: "Shadow fading is slow variation in received power caused by large obstacles such as buildings and hills. It is modeled as a log-normal random variable in dB.",
    points: [
      "Shadow fading changes slowly over distance, unlike multipath fading, which changes over a wavelength.",
      "In dB, the shadowing term is a zero-mean Gaussian random value. Its standard deviation depends on the environment and comes from measurement.",
      "Shadow fading is handled with a fade margin in the link budget.",
    ],
  },
  "27.8": {
    summary: "Atmospheric absorption is the loss of signal energy in gases in the air, mainly oxygen and water vapor. It depends strongly on frequency and has peaks at specific absorption lines.",
    points: [
      "Oxygen has a strong absorption peak near 60 GHz, roughly 15 dB/km at sea level.",
      "Water vapor has absorption lines near 22 GHz and 183 GHz.",
      "Between the peaks, there are windows with low loss that are used for long-range links.",
    ],
  },
  "27.9": {
    summary: "Rain attenuation is the loss caused by raindrops scattering and absorbing RF energy. It grows with frequency and rain rate, and it is a major limit for links above about 10 GHz.",
    points: [
      "Rain attenuation is often modeled as a power law: specific attenuation in dB/km = k x R^alpha, where R is the rain rate in mm/h.",
      "Unverified: the coefficients k and alpha come from ITU-R rain models. Take exact values from the current ITU-R recommendation, not from this note.",
      "Satellite and point-to-point microwave links use rain margin to keep availability high.",
    ],
    formula: [
      "gamma_R (dB/km) = k x R^alpha",
    ],
  },
  "27.10": {
    summary: "Diffraction is the bending of a wave around an obstacle edge into the shadow region. It lets a signal reach a receiver that is not in direct line of sight.",
    points: [
      "The first Fresnel zone is the region around the direct path that must stay clear for free-space behavior. A common rule is to keep 60% of its radius clear.",
      "The first Fresnel zone radius is r1 = sqrt(lambda x d1 x d2 / (d1 + d2)).",
      "Diffraction loss is largest when the obstacle sits right on the direct path.",
    ],
    formula: [
      "r1 = sqrt(lambda x d1 x d2 / (d1 + d2))",
    ],
    example: "At 2.4 GHz (lambda = 0.125 m) with d1 = d2 = 5 km, r1 = sqrt(0.125 x 5000 x 5000 / 10000) = 17.7 m. Keeping 60% clear means 10.6 m.",
  },
  "27.11": {
    summary: "Scattering is the redirection of a wave in many directions by rough surfaces or objects that are small compared with the wavelength. It spreads energy into paths that the receiver may or may not see.",
    points: [
      "Scattering comes from rough surfaces, foliage, street furniture, and small objects.",
      "Scattered energy adds to multipath and can make signals arrive from many angles.",
      "Rough-surface scattering is reduced by smoother surfaces, and it increases at higher frequencies.",
    ],
  },
  "27.12": {
    summary: "Indoor propagation describes signal behavior inside buildings, where walls, floors, furniture, and people affect the signal. Path loss depends on the building layout and materials, and it is often higher than outdoors at the same distance.",
    points: [
      "Each wall or floor adds penetration loss that depends on the material and frequency.",
      "The indoor path-loss exponent depends on the environment. It is often above 2 with walls and floors, and it can be below 2 in line-of-sight corridors.",
      "Indoor systems often use access points spaced closer together to cover the area.",
    ],
  },
  "27.13": {
    summary: "Outdoor propagation covers links over open areas, rural terrain, and suburbs. Distance, terrain, and vegetation are the main factors.",
    points: [
      "Terrain such as hills and trees causes diffraction and extra loss.",
      "Foliage adds attenuation that depends on the frequency, the season, and the amount of water in the leaves.",
      "Long outdoor links must check Fresnel zone clearance and ground reflection.",
    ],
  },
  "27.14": {
    summary: "Urban propagation describes signal behavior in dense cities, where tall buildings block most direct paths. The signal reaches the receiver mainly through reflection, diffraction, and scattering.",
    points: [
      "Non-line-of-sight conditions are common, so Rayleigh-like fading and shadow fading both apply.",
      "Multipath delay spread is larger than in suburban or rural areas, which limits the data rate.",
      "Urban cells are small, so the density of base stations and the handover design are important.",
    ],
  },
  "27.15": {
    summary: "Channel modeling describes how a radio channel changes the transmitted signal, so designers can simulate and test systems. Models are either deterministic (site-specific) or statistical (random over many sites).",
    points: [
      "Large-scale models predict average path loss over distance. Small-scale models describe the fast fading around that average.",
      "Ray tracing is deterministic and site-specific. Tapped-delay-line models are statistical and widely used in simulation.",
      "A channel model must match the environment, frequency, bandwidth, and mobility of the target system.",
    ],
  },
  "27.16": {
    summary: "Path-loss models are equations that predict the average path loss as a function of distance, frequency, and environment. They are the core of link budget and coverage planning.",
    points: [
      "The log-distance model is PL(d) = PL(d0) + 10 x n x log10(d / d0), where n is the path-loss exponent. Free space has n = 2, and cluttered environments have larger n.",
      "Empirical models, such as Okumura-Hata and COST 231, are fitted to measured data for specific environments and frequency ranges.",
      "Models must be used within their stated frequency and distance ranges.",
    ],
    formula: [
      "PL(d) = PL(d0) + 10 x n x log10(d / d0)",
    ],
    example: "With PL(1 m) = 40 dB and n = 3, the path loss at 100 m is 40 + 30 x log10(100) = 40 + 60 = 100 dB.",
  },
  "28.1": {
    summary: "A rectangular waveguide is a hollow metal tube with a rectangular cross-section that guides microwave energy. It passes signals above a cutoff frequency, and the dominant TE10 mode has the lowest cutoff.",
    points: [
      "For the TE10 mode, the cutoff frequency is f_c = c / (2a), where a is the wide dimension.",
      "Standard WR-90 guide has a = 22.86 mm and covers the 8.2 to 12.4 GHz band.",
      "Waveguide has very low loss but is large and heavy at lower frequencies.",
    ],
    formula: [
      "f_c(TE10) = c / (2a)",
      "f_c(mn) = (c / 2) x sqrt((m/a)^2 + (n/b)^2)",
    ],
    example: "For WR-90 with a = 22.86 mm: f_c = 3e8 / (2 x 0.02286) = 6.56 GHz.",
  },
  "28.2": {
    summary: "A circular waveguide is a hollow metal pipe with a circular cross-section. Its dominant mode is TE11, and it is used where a rotationally symmetric structure or polarization rotation is needed.",
    points: [
      "For the TE11 mode, the cutoff frequency is f_c = 1.841 x c / (2 x pi x a), where a is the radius, or about 0.293 x c / a.",
      "The TM01 mode has a higher cutoff than TE11 and sets the upper limit of single-mode operation.",
      "Circular guide is used in rotary joints and in antenna feeds, because the TE11 mode can rotate without changing the polarization pattern.",
    ],
    formula: [
      "f_c(TE11) = 1.841 x c / (2 x pi x a) = 0.293 x c / a",
    ],
    example: "For a radius a = 25 mm: f_c = 0.293 x 3e8 / 0.025 = 3.5 GHz.",
  },
  "28.3": {
    summary: "A waveguide mode is one field pattern that can propagate inside the guide. Each mode has its own cutoff frequency, and it propagates only above that frequency.",
    points: [
      "TE modes have no electric field along the propagation direction. TM modes have no magnetic field along it. A hollow metal guide does not support a pure TEM mode.",
      "Mode indices m and n are the number of half-wave variations across the two cross-section dimensions.",
      "Operation is normally kept in the single-mode band, between the dominant mode cutoff and the next mode cutoff.",
    ],
    formula: [
      "f_c(mn) = (c / 2) x sqrt((m/a)^2 + (n/b)^2)",
    ],
  },
  "28.4": {
    summary: "Waveguide dispersion is the frequency dependence of propagation in a guide. The phase and group velocities differ, and the guide wavelength is longer than the free-space wavelength.",
    points: [
      "The guide wavelength is lambda_g = lambda_0 / sqrt(1 - (f_c / f)^2), where lambda_0 is the free-space wavelength.",
      "Phase velocity is greater than c, and group velocity is less than c. Their product equals c^2.",
      "Dispersion is strongest near cutoff, where the group velocity goes to zero.",
    ],
    formula: [
      "lambda_g = lambda_0 / sqrt(1 - (f_c / f)^2)",
      "v_p x v_g = c^2",
    ],
    example: "For WR-90 at 10 GHz: lambda_0 = 3.0 cm and f_c = 6.56 GHz, so lambda_g = 3.0 / sqrt(1 - 0.431) = 3.98 cm.",
  },
  "28.5": {
    summary: "A waveguide transition connects a waveguide to another line type, such as coaxial cable or a different waveguide size. A good transition keeps reflections and loss low.",
    points: [
      "Coax-to-waveguide transitions use a probe or loop that excites the desired mode.",
      "Gradual tapers between two waveguide sizes reduce reflection over a wide band.",
      "The transition must launch only the intended mode. Unwanted modes add loss and ripple.",
    ],
  },
  "28.6": {
    summary: "A microwave resonator is a structure that stores energy at a specific frequency. It is the basis for filters, oscillators, and high-Q measurements.",
    points: [
      "The resonant frequency is where the stored electric and magnetic energies balance.",
      "Q is the quality factor. Q = f_0 / (3 dB bandwidth), and high Q means low loss and a narrow response.",
      "Unloaded Q is the loss of the resonator alone. Loaded Q includes the coupling to external circuits.",
    ],
    formula: [
      "Q = f_0 / BW_3dB",
      "Q = 2 x pi x (stored energy) / (energy lost per cycle)",
    ],
    example: "A resonator at f_0 = 5 GHz with a 3 dB bandwidth of 5 MHz has Q = 5e9 / 5e6 = 1000.",
  },
  "28.7": {
    summary: "A cavity resonator is a closed metal box or cylinder that resonates at frequencies set by its dimensions. It stores energy in the mode pattern inside the cavity.",
    points: [
      "For a rectangular cavity, the TE101 resonant frequency is f = (c / 2) x sqrt((1/a)^2 + (1/d)^2), where a is the width and d is the length along the propagation direction.",
      "Cavity Q is high, often thousands, because the walls have low loss.",
      "Cavities are used in filters, oscillator tuning, and frequency standards.",
    ],
    formula: [
      "f(TE101) = (c / 2) x sqrt((1/a)^2 + (1/d)^2)",
    ],
    example: "For a = 40 mm and d = 30 mm: f = 1.5e8 x sqrt(625 + 1111) = 1.5e8 x 41.7 = 6.25 GHz.",
  },
  "28.8": {
    summary: "A directional coupler is a four-port device that samples a known fraction of the power in a main line and sends it to a coupled port. It is used for power monitoring and signal sampling.",
    points: [
      "Coupling factor (dB) = 10 x log10(P_input / P_coupled). A 10 dB coupler sends one tenth of the input power to the coupled port.",
      "Directivity is the ratio of power at the coupled port to power at the isolated port, and it should be high.",
      "The coupler is reflectionless when the other ports are matched.",
    ],
    formula: [
      "C (dB) = 10 x log10(P_in / P_coupled)",
    ],
    example: "A 10 dB coupler with 1 W (30 dBm) input gives 20 dBm (100 mW) at the coupled port.",
  },
  "28.9": {
    summary: "A hybrid coupler is a four-port 3 dB coupler that splits the input power equally between two outputs. A 90 degree hybrid gives a quadrature phase difference, and a 180 degree hybrid gives a phase difference of 180 degrees.",
    points: [
      "In an ideal 3 dB hybrid, each output carries half the input power, which is 3 dB below the input.",
      "The 90 degree hybrid is used in balanced amplifiers and IQ mixers.",
      "The 180 degree hybrid (rat-race or magic-T) is used in balanced mixers and power combiners.",
    ],
    example: "A 3 dB hybrid with 1 W input gives two 0.5 W outputs.",
  },
  "28.10": {
    summary: "A microwave power divider splits one input into several outputs, or combines several inputs into one output. The Wilkinson divider is the common lossless-in-theory type that keeps the outputs isolated from each other.",
    points: [
      "An ideal two-way divider gives each output half the input power, which is 3 dB below the input.",
      "The Wilkinson divider uses a resistor between the two outputs to absorb signals that come back from the other side.",
      "Real dividers have some insertion loss in addition to the ideal split.",
    ],
  },
  "28.11": {
    summary: "A microwave circulator is a non-reciprocal device with three or more ports. Power entering one port leaves through the next port in a fixed rotation, so it can route signals from transmitter to antenna to receiver.",
    points: [
      "A three-port circulator passes signal 1 to 2, 2 to 3, and 3 to 1. Reverse paths are blocked.",
      "Non-reciprocity comes from a magnetized ferrite inside the device.",
      "Circulators are used to separate transmit and receive paths and to protect transmitters from reflected power.",
    ],
  },
  "28.12": {
    summary: "An isolator is a two-port non-reciprocal device that passes power in one direction and absorbs power in the reverse direction. It protects sources from reflections.",
    points: [
      "An isolator is a circulator with one port terminated in a matched load.",
      "Forward loss is low, and reverse isolation is high. Both are stated in dB in the datasheet.",
      "Isolators protect oscillators and power amplifiers from mismatched loads.",
    ],
  },
  "28.13": {
    summary: "Ferrite devices use a magnetized ferrite material to make microwave components non-reciprocal. The magnetic bias changes how the material responds to the RF field, depending on the direction of propagation.",
    points: [
      "A static magnetic field biases the ferrite. Its permeability becomes a tensor, which is the source of non-reciprocity.",
      "Circulators, isolators, and phase shifters are the main ferrite devices.",
      "Ferrite performance depends on temperature, so the bias field and material must be chosen for the operating range.",
    ],
  },
  "28.14": {
    summary: "A microwave phase shifter changes the phase of a signal by a controlled amount. It is a key part of phased arrays and vector modulators.",
    points: [
      "A switched-line phase shifter adds a length of line that is switched in or out, giving a phase change of beta x delta_l = 2 x pi x delta_l / lambda_g.",
      "Phase shifters can be switched-line, loaded-line, or reflection-type, and they trade insertion loss against bandwidth and phase accuracy.",
      "Phase error and insertion-loss variation across states must be checked for each design.",
    ],
    formula: [
      "phase (rad) = 2 x pi x delta_l / lambda_g",
    ],
    example: "A 90 degree switched-line section at 10 GHz in WR-90 needs delta_l = lambda_g / 4 = 3.98 / 4 = 1.0 cm.",
  },
  "28.15": {
    summary: "A microwave switch routes a signal to one of several paths, or turns a path on or off. PIN diodes and FETs are the common switching elements.",
    points: [
      "Key switch specs are insertion loss in the on state and isolation in the off state, both in dB.",
      "PIN diode switches handle higher power. FET switches are smaller and faster but handle less power.",
      "Switch speed, linearity, and power handling must match the system requirements.",
    ],
  },
  "28.16": {
    summary: "A microwave attenuator reduces signal power by a fixed or controlled amount. Fixed attenuators are common in test setups and in receiver chains.",
    points: [
      "Attenuation (dB) = 10 x log10(P_in / P_out).",
      "Fixed attenuators are usually resistive pi or T networks. They are matched, so they also improve the match of the path.",
      "Variable attenuators change the loss by changing the resistance of a network or a PIN diode bias.",
    ],
    formula: [
      "Attenuation (dB) = 10 x log10(P_in / P_out)",
    ],
    example: "A 20 dB pad with 100 mW input gives an output of 100 mW / 100 = 1 mW.",
  },
  "28.17": {
    summary: "A microwave oscillator generates a sinusoidal signal at a microwave frequency. It uses either a negative-resistance device, such as a Gunn or IMPATT diode, or an amplifier with positive feedback.",
    points: [
      "The Barkhausen criterion for an amplifier oscillator is a loop gain of 1 with a total phase shift of 0 degrees (or a multiple of 360 degrees).",
      "Dielectric resonator oscillators (DROs) use a high-Q resonator for good phase noise.",
      "Phase noise and frequency stability are the main quality measures.",
    ],
    formula: [
      "Barkhausen: loop gain = 1, loop phase = 0 degrees (mod 360)",
    ],
  },
  "29.1": {
    summary: "VNA calibration removes systematic measurement errors from the network analyzer and cables, so the measured S-parameters reflect the device under test. It is done by measuring known standards before the device is measured.",
    points: [
      "Systematic errors include directivity, source match, load match, reflection and transmission tracking, and isolation.",
      "A full two-port calibration uses a 12-term error model. A one-port calibration uses 3 terms.",
      "Calibration must be repeated after changes in cables, frequency range, power level, or temperature.",
    ],
  },
  "29.2": {
    summary: "SOLT is a VNA calibration method that uses a short, an open, a load, and a thru standard. It is the most common calibration for coaxial measurements.",
    points: [
      "Ideal reflection values are Gamma = -1 for the short and Gamma = +1 for the open.",
      "The load is a matched 50 ohm termination. The thru is a zero-length or known connection between the two ports.",
      "Real standards have a model with offset and loss, which the calibration kit file stores.",
    ],
    formula: [
      "Gamma(short) = -1",
      "Gamma(open) = +1",
    ],
  },
  "29.3": {
    summary: "TRL calibration uses a thru, a reflect, and a line standard. It defines the calibration reference from the line itself, so it is used for non-coaxial or on-wafer measurements where good load standards are hard to build.",
    points: [
      "The reflect standard can be an open or a short. Its reflection coefficient does not need to be known. It only needs to be the same on both ports and have a magnitude near 1, and calibration solves for its value.",
      "The line standard must have a different electrical length from the thru. The usable band depends on that length difference.",
      "TRL gives a reference impedance set by the line, so it does not need a precise 50 ohm load.",
    ],
  },
  "29.4": {
    summary: "De-embedding removes the effect of fixtures, probes, or test structures from a measurement, so only the device under test remains. It uses a measured or modeled network of the fixture.",
    points: [
      "De-embedding works by cascading two-port networks. The fixture is removed by multiplying by the inverse of its network.",
      "Common methods are S-parameter de-embedding, T-matrix de-embedding, and the use of dummy or open/thru structures.",
      "Errors in the fixture model directly appear as errors in the device result.",
    ],
    formula: [
      "T_DUT = inverse(T_fixture_in) x T_measured x inverse(T_fixture_out)",
    ],
  },
  "29.5": {
    summary: "Port extension moves the calibrated reference plane from the VNA connector to the end of a cable or fixture. It corrects for the electrical delay of that cable or fixture.",
    points: [
      "A port extension adds a phase shift to the measured phase. For transmission (S21), the shift is 360 x f x t_delay degrees, where t_delay is the one-way delay of the extension. For reflection (S11 or S22), the signal crosses the extension twice, so the shift is 720 x f x t_delay degrees.",
      "It does not remove loss. It only shifts the reference plane, so loss must be handled separately.",
      "Port extension can be entered as a delay or as a measured electrical length.",
    ],
    formula: [
      "phase correction, transmission (deg) = 360 x f x t_delay",
      "phase correction, reflection (deg) = 720 x f x t_delay",
    ],
    example: "A 100 ps delay at 5 GHz gives a transmission phase shift of 360 x 5e9 x 100e-12 = 180 degrees, and a reflection phase shift of 720 x 5e9 x 100e-12 = 360 degrees.",
  },
  "29.6": {
    summary: "Time-domain gating converts a frequency-domain measurement to the time domain, removes unwanted reflections in a chosen time window, and converts back. It isolates one discontinuity from the rest of the response.",
    points: [
      "Time resolution is roughly 1 / (frequency span), so a 1 GHz span gives about 1 ns of resolution.",
      "The distance to a reflection is d = c x t / 2, where t is the round-trip time.",
      "Gate width and shape affect ringing and the response near the gated feature.",
    ],
    formula: [
      "d = c x t / 2",
    ],
    example: "A reflection at t = 10 ns has d = 3e8 x 10e-9 / 2 = 1.5 m in air.",
  },
  "29.7": {
    summary: "Group delay is the time delay of the signal envelope through a device. It is the negative slope of phase versus angular frequency, and it shows how much the device distorts a modulated signal.",
    points: [
      "Group delay is tau_g = -d(phase) / d(omega), where omega = 2 x pi x f and phase is in radians.",
      "Flat group delay over the signal band means little envelope distortion.",
      "Group delay is measured directly by a VNA as a derived format from S21 phase.",
    ],
    formula: [
      "tau_g = -(1 / (2 x pi)) x d(phase in rad) / df",
    ],
    example: "If the phase changes by 36 degrees over 1 MHz, tau_g = (36 / 360) / 1e6 = 100 ns.",
  },
  "29.8": {
    summary: "Noise figure measurement finds how much noise a receiver or amplifier adds to the signal. The Y-factor method uses a noise source that is switched on and off to compare the output noise levels.",
    points: [
      "The Y-factor is Y = (noise power when hot) / (noise power when cold), in linear units.",
      "The noise factor is F = ENR / (Y - 1), where ENR is the excess noise ratio of the source in linear units.",
      "Noise figure in dB is 10 x log10(F).",
    ],
    formula: [
      "Y = P_hot / P_cold",
      "F = ENR / (Y - 1)",
      "NF (dB) = 10 x log10(F)",
    ],
    example: "With ENR = 15 dB (F_ENR = 31.6) and Y = 4: F = 31.6 / 3 = 10.5, so NF = 10.2 dB.",
  },
  "29.9": {
    summary: "Phase noise measurement finds the short-term random phase or frequency fluctuation of an oscillator. It is reported as the noise power in a 1 Hz bandwidth at a given offset from the carrier, in dBc/Hz.",
    points: [
      "Common methods are direct spectrum measurement, phase-noise analyzers with a phase detector, and cross-correlation of two channels.",
      "The offset frequency sets the region: close-in noise is from the reference and loop, and far-out noise is from the noise floor of the instrument.",
      "The measurement must be made with a low-noise reference, or the result is limited by the reference.",
    ],
  },
  "29.10": {
    summary: "Power compression measurement finds the input or output power where an amplifier's gain drops by a set amount, usually 1 dB. This point is the 1 dB compression point, P1dB.",
    points: [
      "P1dB is the output power at which the gain is 1 dB below its small-signal value.",
      "The sweep runs from low input power to above the compression point, and gain is plotted against input power.",
      "Compression sets the maximum linear output, so it limits how hard the amplifier can be driven.",
    ],
  },
  "29.11": {
    summary: "Harmonic measurement finds the power at multiples of the fundamental frequency, such as 2f and 3f, produced by a nonlinear device. Harmonics are usually reported relative to the fundamental, in dBc.",
    points: [
      "Harmonic power is measured with a spectrum analyzer or power meter, often with a filter to reject the fundamental.",
      "Second and third harmonics are the most common. They are reported in dBc, which is dB relative to the carrier.",
      "Harmonic filters are often needed in transmitters to meet emission limits.",
    ],
    example: "A fundamental at 0 dBm and a second harmonic at -30 dBm give a second-harmonic level of -30 dBc.",
  },
  "29.12": {
    summary: "Intermodulation measurement uses two closely spaced tones to find the spurious products created by nonlinear behavior. The third-order products at 2f1 - f2 and 2f2 - f1 are the most important.",
    points: [
      "IM3 is the power at 2f1 - f2 or 2f2 - f1. IIP3 and OIP3 are the intercept points, which are extrapolated from the tone and IM3 levels.",
      "OIP3 = P_out + delta/2, and IIP3 = P_in + delta/2, where delta is the difference in dB between the fundamental and IM3 outputs.",
      "IIP3 is a key linearity measure for receivers, because it sets how strong an interferer can be before it creates in-band distortion.",
    ],
    formula: [
      "delta = P_fundamental (dBm) - P_IM3 (dBm)",
      "IIP3 = P_in + delta / 2",
    ],
    example: "Two tones at -10 dBm each, with output fundamental at 10 dBm and IM3 at -30 dBm: delta = 40 dB, OIP3 = 10 + 20 = 30 dBm, and with 20 dB gain, IIP3 = 30 - 20 = 10 dBm.",
  },
  "29.13": {
    summary: "Error vector magnitude (EVM) measures how far the received modulated symbols are from their ideal positions on the constellation. It is the main quality measure for digital transmitters and receivers.",
    points: [
      "EVM (%) = 100 x (RMS error vector amplitude) / (RMS reference amplitude).",
      "EVM in dB is 20 x log10(EVM as a linear ratio).",
      "Required EVM depends on the modulation order. Higher-order modulation needs lower EVM.",
    ],
    formula: [
      "EVM (%) = 100 x |error|_rms / |reference|_rms",
      "EVM (dB) = 20 x log10(EVM ratio)",
    ],
    example: "An RMS error of 0.1 relative to an RMS reference of 1 gives EVM = 10%, or -20 dB.",
  },
  "29.14": {
    summary: "ACPR (adjacent channel power ratio), also called ACLR, measures how much power leaks from the transmit channel into the adjacent channel. It is reported in dBc relative to the main-channel power.",
    points: [
      "ACPR = P_adjacent / P_main, in dB. A value of -45 dBc means the leakage is 45 dB below the main channel.",
      "The measurement integrates power over a defined channel bandwidth in the adjacent channel.",
      "ACPR limits are set by the wireless standard and regulators.",
    ],
    example: "A main-channel power of 0 dBm and an adjacent-channel power of -45 dBm give ACPR = -45 dBc.",
  },
  "29.15": {
    summary: "Receiver sensitivity measurement finds the lowest input power at which a receiver still meets a required quality level, such as a target bit error rate or packet success rate.",
    points: [
      "The test sends a known signal at decreasing power and records the level where the quality target is just met.",
      "Sensitivity depends on bandwidth, modulation, and coding, so the test conditions must be stated with the result.",
      "The measurement is done with a signal generator and a bit error rate tester, or with a standard test mode in the device.",
    ],
  },
  "29.16": {
    summary: "Dynamic range measurement finds the span between the weakest signal a receiver or analyzer can detect and the strongest signal it can handle without distortion.",
    points: [
      "The lower limit is set by the noise floor or sensitivity. The upper limit is set by compression or spurious distortion.",
      "Dynamic range (dB) = P_max (dBm) - P_min (dBm).",
      "Spurious-free dynamic range (SFDR) adds the requirement that spurious products stay below the noise floor.",
    ],
    formula: [
      "Dynamic range (dB) = P_max (dBm) - P_min (dBm)",
    ],
    example: "A receiver that handles -10 dBm and detects -100 dBm has a dynamic range of 90 dB.",
  },
  "29.17": {
    summary: "Modulation analysis demodulates a measured RF signal and reports its quality, such as the constellation, EVM, magnitude error, phase error, and I/Q offset. It is done with a vector signal analyzer or with a software demodulator.",
    points: [
      "The constellation diagram shows symbol positions. Spread and rotation show noise and phase errors.",
      "Magnitude error and phase error are reported per symbol and as RMS values.",
      "I/Q offset and gain imbalance point to specific faults in the transmitter.",
    ],
  },
  "29.18": {
    summary: "Measurement uncertainty is the range within which the true value of a measurement is expected to lie. It is found by combining the uncertainties from each source, such as the instrument, calibration, and mismatch.",
    points: [
      "For independent sources, the combined standard uncertainty is the root sum of squares of the individual values.",
      "An expanded uncertainty is usually reported with a coverage factor k = 2, which gives about 95% coverage for a normal distribution.",
      "Uncertainty budgets list each source, its value, and how it was estimated.",
    ],
    formula: [
      "u_c = sqrt(u_1^2 + u_2^2 + ... + u_n^2)",
      "U = k x u_c, with k = 2",
    ],
    example: "Two independent sources of 0.3 dB and 0.4 dB give u_c = sqrt(0.09 + 0.16) = 0.5 dB.",
  },
  "30.1": {
    summary: "Electromagnetic interference (EMI) is unwanted electromagnetic energy that disrupts a device or system. It needs three parts: a source, a coupling path, and a victim.",
    points: [
      "Sources include switching power supplies, clocks, motors, and radio transmitters.",
      "Coupling paths are conduction through wires and radiation through the air or through the enclosure.",
      "Victims are sensitive circuits, receivers, and sensors.",
    ],
  },
  "30.2": {
    summary: "Electromagnetic compatibility (EMC) is the ability of a device to work correctly in its electromagnetic environment without causing unacceptable interference to other equipment. It has two sides: emission and immunity.",
    points: [
      "Emission limits control how much noise a device sends into the environment.",
      "Immunity requirements control how much external noise a device can tolerate.",
      "EMC is tested against standards and regulations, such as FCC Part 15 and CISPR limits.",
    ],
  },
  "30.3": {
    summary: "Conducted emissions are the noise that a device sends onto its power or signal cables. They are measured on the cable with a line impedance stabilization network (LISN) that defines the impedance seen by the device.",
    points: [
      "Conducted emission tests usually cover 150 kHz to 30 MHz, with limits set by the product standard.",
      "The LISN provides a defined 50 ohm impedance at RF and passes the mains voltage to the device.",
      "Switching power supplies are a common source. Filtering on the power input is the usual fix.",
    ],
  },
  "30.4": {
    summary: "Radiated emissions are the electromagnetic fields that a device sends into the air. They are measured with an antenna at a fixed distance in a controlled site, such as an anechoic chamber or an open-area test site.",
    points: [
      "Many product standards measure from 30 MHz to 1 GHz, with higher frequency ranges set by the specific standard.",
      "Measurement distances are commonly 3 m or 10 m.",
      "Cables are often the main radiators, so cable routing and shielding have a large effect.",
    ],
  },
  "30.5": {
    summary: "Conducted susceptibility is how well a device resists RF noise that is injected onto its cables. The test couples an RF disturbance onto the cables and checks for malfunction.",
    points: [
      "IEC 61000-4-6 is a common standard for conducted immunity. It covers the 150 kHz to 80 MHz range.",
      "Coupling uses a clamp, a coupling/decoupling network, or direct injection, depending on the cable.",
      "Susceptibility is often traced to input circuits and to missing filtering on cables.",
    ],
  },
  "30.6": {
    summary: "Radiated susceptibility is how well a device resists external RF fields. The test exposes the device to a known field from an antenna in a chamber and checks for malfunction.",
    points: [
      "IEC 61000-4-3 is a common standard for radiated immunity testing.",
      "Test fields are usually amplitude-modulated, which helps reveal sensitivity to pulsed or modulated interference.",
      "The field strength is set by the product standard, and it is measured at the device location.",
    ],
  },
  "30.7": {
    summary: "Shielding effectiveness (SE) is how much a metal barrier reduces the electromagnetic field passing through it, in dB. It is the sum of absorption loss, reflection loss, and multiple-reflection correction.",
    points: [
      "SE (dB) = A + R + B, where A is absorption loss, R is reflection loss, and B is the multiple-reflection correction.",
      "Absorption loss is A = 8.686 x t / delta, where t is the shield thickness and delta is the skin depth.",
      "Openings, seams, and cable entries often limit the real shielding far below the material value.",
    ],
    formula: [
      "SE (dB) = A + R + B",
      "A (dB) = 8.686 x t / delta",
    ],
    example: "A shield with A = 20 dB and R = 60 dB has SE of about 80 dB, neglecting B.",
  },
  "30.8": {
    summary: "Grounding provides low-impedance return paths for currents, so noise stays in a defined path and does not spread through the system. Good grounding reduces both emissions and susceptibility.",
    points: [
      "A low-impedance ground plane or a short bonding strap is needed at RF, because wire inductance dominates at high frequency.",
      "Single-point grounding suits low-frequency circuits. At RF, a single ground point has high inductive impedance over its wire length, so designers use multipoint, short-bond grounding to keep the return-path impedance low.",
      "Return currents follow the path of least impedance, so the return path should be planned with the signal path.",
    ],
  },
  "30.9": {
    summary: "EMC filtering attenuates unwanted noise on power and signal lines. Common elements are capacitors, inductors, ferrite beads, and feedthrough filters.",
    points: [
      "A simple RC low-pass has cutoff f_c = 1 / (2 x pi x R x C).",
      "Filter parasitics, such as capacitor lead inductance, limit the attenuation at high frequency.",
      "Filters must be grounded through a low-impedance path, or their effect is lost.",
    ],
    formula: [
      "f_c = 1 / (2 x pi x R x C)",
    ],
    example: "For R = 100 ohm and C = 1 nF: f_c = 1 / (2 x pi x 100 x 1e-9) = 1.59 MHz.",
  },
  "30.10": {
    summary: "Common-mode noise is noise that appears in the same direction on both conductors of a cable, with the return current flowing through ground or the chassis. It is a major source of radiated emissions from cables.",
    points: [
      "Common-mode current flows on the cable shield, ground, or both, so the cable acts as an antenna.",
      "Common-mode chokes and ferrites raise the impedance of the common-mode path. Grounding (bonding, or filter capacitors to chassis) gives the common-mode current a low-impedance return path.",
      "Common-mode noise is measured with a current probe or by the conducted emission test.",
    ],
  },
  "30.11": {
    summary: "Differential-mode noise is noise that flows in opposite directions on the two conductors of a loop, such as the supply and return lines. It radiates from the loop area.",
    points: [
      "The radiated field depends on the loop area and the loop current, so a small loop area reduces emissions.",
      "Keeping the supply and return lines close together reduces the loop area and the radiation.",
      "Differential-mode noise is reduced by filter capacitors placed close to the noise source.",
    ],
  },
  "30.12": {
    summary: "PCB coupling is the transfer of noise between traces, planes, and components on a circuit board by electric and magnetic fields. It is a main source of crosstalk and emissions in dense designs.",
    points: [
      "Capacitive coupling depends on the spacing and the overlap between traces. Inductive coupling depends on the loop areas.",
      "A broken return path under a signal trace increases coupling and radiation.",
      "Ground planes, guard traces, and separation between noisy and sensitive areas reduce PCB coupling.",
    ],
  },
  "30.13": {
    summary: "Cable emissions are the radiation from cables that carry common-mode current. A cable becomes an efficient antenna when its length is a fraction of the wavelength.",
    points: [
      "A cable is a resonant radiator at frequencies where its length is near a quarter wavelength or a multiple of it.",
      "Shielded cables with proper termination at both ends reduce radiation.",
      "Cable routing and length matter as much as cable type.",
    ],
    example: "A cable of length 1 m is a quarter wavelength at 75 MHz, because lambda = 3e8 / 75e6 = 4 m and lambda / 4 = 1 m.",
  },
  "30.14": {
    summary: "RF immunity is a device's ability to operate correctly in the presence of RF fields, such as from nearby transmitters. It is tested by exposing the device to a modulated RF field.",
    points: [
      "Tests commonly use an amplitude-modulated test signal, such as 80% AM at 1 kHz, as set by IEC 61000-4-3.",
      "Input circuits, cables, and the enclosure are the usual paths for RF energy into a device.",
      "Rectification of RF in semiconductor junctions can shift DC bias and cause errors.",
    ],
  },
  "30.15": {
    summary: "Electrostatic discharge (ESD) is a fast, high-voltage transient from static charge that flows into a device. It can damage components and cause temporary faults.",
    points: [
      "The human body model uses a 100 pF capacitor and a 1.5 kohm series resistance. IEC 61000-4-2 defines the standard test levels.",
      "The stored energy is E = 0.5 x C x V^2, so a higher voltage gives much more energy.",
      "ESD protection uses clamp diodes, series resistors, and careful grounding and layout.",
    ],
    formula: [
      "E = 0.5 x C x V^2",
    ],
    example: "A 100 pF body model charged to 4 kV stores E = 0.5 x 100e-12 x (4000)^2 = 0.8 mJ.",
  },
  "30.16": {
    summary: "EMC test procedures define how emission and immunity tests are set up, run, and reported. They specify the test site, the instruments, the device setup, and the pass criteria.",
    points: [
      "Emission tests use a LISN for conducted noise and an antenna in a chamber or open-area site for radiated noise.",
      "Immunity tests use a signal generator, an amplifier, and an antenna or injection network, with the device monitored for performance criteria.",
      "Pre-compliance testing in the lab finds most problems before the formal test at an accredited site.",
    ],
  },
  "31.1": {
    summary: "RF stackup design sets the order and thickness of copper and dielectric layers in a PCB. The stackup decides trace impedance, return paths, and how much coupling occurs between layers.",
    points: [
      "Each RF signal layer should sit next to an unbroken reference plane, so the return current has a clear path.",
      "The dielectric height between a signal layer and its reference plane sets the trace width needed for a target impedance.",
      "A common four-layer stack is signal, ground, power, signal. The ground plane sits directly under the top-layer RF traces.",
    ],
  },
  "31.2": {
    summary: "Controlled impedance means choosing trace geometry and dielectric so the characteristic impedance matches a target, usually 50 ohm single-ended or 100 ohm differential.",
    points: [
      "Impedance depends on trace width, dielectric height, dielectric constant, and copper thickness. Narrower traces raise impedance.",
      "Unverified: fabricators often quote about plus or minus 10 percent impedance tolerance. Check the tolerance in the fabricator's own specification.",
      "Field solvers or a stackup calculator give the final geometry. The closed-form estimate below is only a rough check.",
    ],
    formula: [
      "Z0 (ohm) = (87 / sqrt(er + 1.41)) x ln(5.98 x H / (0.8 x W + T))  [microstrip estimate; H, W, T in the same units]",
    ],
    example: "Assume er = 4.3, H = 0.2 mm, W = 0.35 mm, T = 0.035 mm. Then sqrt(5.71) = 2.390, 87 / 2.390 = 36.4, 5.98 x 0.2 / (0.28 + 0.035) = 3.80, and ln(3.80) = 1.334. Z0 = 36.4 x 1.334 = 48.6 ohm. Narrowing the trace slightly raises the impedance toward 50 ohm.",
  },
  "31.3": {
    summary: "A microstrip is a trace on the top layer over a ground plane. It is the most common transmission line on RF boards because it is simple to fabricate and easy to probe.",
    points: [
      "The characteristic impedance depends on trace width and the height above the ground plane.",
      "Part of the field sits in air above the trace, so the effective dielectric constant is lower than the laminate value.",
      "Keep the ground plane under the full length of the trace. A split or cutout under the line raises loss and changes the impedance.",
    ],
  },
  "31.4": {
    summary: "A coplanar waveguide (CPW) puts the signal trace between two ground strips on the same layer. The impedance is set by the center width and the gap to the grounds.",
    points: [
      "Impedance depends mainly on the center width and gap, and less on the dielectric height than microstrip does.",
      "Add ground vias or a via fence along the ground strips. This ties the grounds together and suppresses the slotline mode.",
      "A grounded CPW adds a ground plane below the trace. The plane gives more shielding and a lower-impedance return path.",
    ],
  },
  "31.5": {
    summary: "A ground plane gives RF current a low-impedance return path. Plane continuity matters more than plane area at RF.",
    points: [
      "Return current flows directly under the signal trace on the nearest plane. It takes the shortest, lowest-inductance path, not the shortest path in the layout.",
      "A slot or split under a high-speed trace forces the return current to detour. The detour increases loop area, crosstalk, and radiated emissions.",
      "Tie ground planes together with several vias, especially near layer changes and connectors.",
    ],
  },
  "31.6": {
    summary: "A via is a vertical copper barrel that connects layers. At RF it behaves as a small series inductance, which can detune matching networks and disturb impedance.",
    points: [
      "Via inductance grows with via length and falls slowly as the drill diameter grows.",
      "A single via in a matching path can shift the match by enough to matter above a few GHz.",
      "Use several vias in parallel, shorter vias where possible, and back-drilling on thick boards to reduce stub effects.",
    ],
    formula: [
      "L (nH) = 5.08 x h x [ln(4 x h / d) + 1], with h (via length) and d (drill diameter) both in inches",
    ],
    example: "A 0.063 in (1.6 mm) via with a 0.012 in drill has L = 5.08 x 0.063 x [ln(21) + 1] = 5.08 x 0.063 x 4.04 = 1.29 nH. At 2.4 GHz its reactance is 2 x pi x 2.4e9 x 1.29e-9 = 19.5 ohm, which is large compared with a 50 ohm line.",
  },
  "31.7": {
    summary: "Ground stitching places many vias that connect separate ground planes or ground pours. Stitching lowers the ground impedance and keeps return currents close to their signals.",
    points: [
      "Place stitching vias near signal vias, along the edges of RF traces, and around shield fences.",
      "A common rule of thumb is a via spacing well below one-tenth of a wavelength at the highest frequency of concern.",
      "Stitching vias that are too far apart let the ground planes resonate and radiate. Check spacing on boards with high-frequency content.",
    ],
  },
  "31.8": {
    summary: "RF isolation reduces unwanted coupling between circuit blocks on the same board, such as a transmitter and a sensitive receiver.",
    points: [
      "Isolation comes from distance, ground fences, shield cans, and separate return paths.",
      "Conducted coupling also travels through power rails, so filter each block's supply with decoupling and ferrite or RC filters.",
      "Isolation in dB is 20 x log10(V1 / V2), where V1 is the undisturbed voltage and V2 is the coupled voltage.",
    ],
  },
  "31.9": {
    summary: "A shielding can is a metal cover soldered over an RF circuit block. It blocks radiated coupling into and out of the block.",
    points: [
      "The can must be grounded to the board at many points along its edge. Gaps in the solder seal leak field and reduce shielding.",
      "Cans enclose a cavity, which can resonate at high frequency. Keep the cavity small or add absorbing material if needed.",
      "Cans add height and cost, and they make rework harder. Plan their space in the component placement early.",
    ],
  },
  "31.10": {
    summary: "Return-current management keeps the high-frequency return path close to the signal path. It controls loop area, EMI, and signal integrity.",
    points: [
      "When a signal changes layers, its return current must change reference planes. Place a stitching via next to the signal via to carry the return current.",
      "Plane cutouts, slots, or long detours in the return path increase loop inductance and create common-mode noise.",
      "Keep digital and RF return paths separate where they share a board, and join them at a single point.",
    ],
  },
  "31.11": {
    summary: "Crosstalk is unwanted coupling between nearby traces. It appears as noise or spurious signals on a victim trace.",
    points: [
      "Increase trace spacing, shorten parallel runs, and route adjacent layers orthogonally to reduce coupling.",
      "Rule of thumb: keep the center-to-center spacing at least three times the trace width for lower coupling.",
      "A grounded guard trace with stitching vias between two sensitive lines reduces coupling further.",
    ],
  },
  "31.12": {
    summary: "Component placement sets the length and parasitics of RF paths. Good placement puts matching parts and decoupling capacitors where the RF current needs them.",
    points: [
      "Place matching components next to the device pin they match. Long stubs between the device and its matching network add loss and detuning.",
      "Keep input and output paths apart so the output does not feed back into the input.",
      "Place decoupling capacitors close to the supply pins, with short vias to the ground plane.",
    ],
  },
  "31.13": {
    summary: "RF connectors transition a signal from a cable or instrument to a PCB trace. The connector type sets the usable frequency range, size, and mating cycles.",
    points: [
      "SMA is a common panel and board connector, with a 50 ohm interface and a rated frequency range that reaches into the mid-GHz range.",
      "U.FL (also called IPEX) is a small board-mount connector for compact modules and antennas.",
      "Unverified: typical rated limits are about 18 GHz for SMA, about 6 GHz for U.FL, and about 40 GHz for SMP. Check the datasheet of the exact part.",
      "The footprint and launch geometry on the PCB often limit performance more than the connector does.",
    ],
  },
  "31.14": {
    summary: "Thermal design removes the heat from power amplifiers and other dissipating parts. Temperature changes gain, efficiency, and component life.",
    points: [
      "Junction temperature is estimated from ambient temperature, power dissipated, and thermal resistance.",
      "Use thermal vias under exposed pads, copper pours on the outer layers, and a heat sink or metal case where needed.",
      "Keep hot parts apart from temperature-sensitive parts such as crystals and reference circuits.",
    ],
    formula: [
      "Tj = Ta + P x theta_JA  (Tj: junction temperature, Ta: ambient, P: dissipated power, theta_JA: junction-to-ambient thermal resistance in deg C/W)",
    ],
    example: "With Ta = 85 deg C, P = 2 W, and theta_JA = 25 deg C/W, Tj = 85 + 2 x 25 = 135 deg C.",
  },
  "31.15": {
    summary: "PCB material selection chooses the laminate by dielectric constant, loss, stability, and cost. The laminate sets impedance, loss, and how much the board performance varies.",
    points: [
      "Unverified: FR-4 is often quoted with a dielectric constant near 4.2 to 4.5 and a loss tangent near 0.02. These values vary by grade and lot, so use the laminate datasheet.",
      "PTFE-based and ceramic-filled RF laminates have lower loss and more stable dielectric constant, at higher cost and with harder fabrication.",
      "Match the laminate to the frequency, power, and budget. The choice affects both loss and the variation of impedance across the board.",
    ],
  },
  "31.16": {
    summary: "Dielectric loss is power absorbed by the insulating material between conductors. It increases with frequency and with the loss tangent of the laminate.",
    points: [
      "Loss tangent (tan delta) is the ratio of lossy to stored energy in the dielectric. Lower values mean less loss.",
      "Dielectric loss rises in proportion to frequency, so it matters more above a few GHz.",
      "Dielectric loss and conductor loss add together in the total line attenuation.",
    ],
    formula: [
      "alpha_d (Np/m) = pi x f x sqrt(er) x tan_delta / c, with c = 3 x 10^8 m/s",
      "alpha_d (dB/m) = 8.686 x alpha_d (Np/m)",
    ],
    example: "At 10 GHz with er = 3.5 and tan_delta = 0.002 (low-loss laminate): alpha_d = pi x 1e10 x 1.871 x 0.002 / 3e8 = 0.392 Np/m, which is 3.4 dB/m. For FR-4 with er = 4.3 and tan_delta = 0.02 at the same frequency, alpha_d = 37.7 dB/m. The values are assumed for illustration.",
  },
  "31.17": {
    summary: "Conductor loss is power lost in the copper of a trace or plane. It rises with the square root of frequency because current crowds into a thin layer at the surface.",
    points: [
      "The skin depth is the depth at which current density drops to 1/e of its surface value. Skin depth falls as frequency rises.",
      "Surface roughness adds loss, because current follows a longer path along a rough surface.",
      "Copper much thicker than a few skin depths adds little conduction at that frequency, because the current does not reach the inner copper.",
    ],
    formula: [
      "Skin depth delta = 1 / sqrt(pi x f x mu0 x sigma)",
      "mu0 = 4 x pi x 10^-7 H/m, sigma (copper) = 5.8 x 10^7 S/m",
    ],
    example: "At 1 GHz, delta = 1 / sqrt(pi x 1e9 x 4 pi x 1e-7 x 5.8e7) = 2.09 micrometers. Copper traces thicker than a few skin depths carry the current on their surface layer.",
  },
  "31.18": {
    summary: "Manufacturing tolerances are the allowed variations in etch width, dielectric thickness, and copper thickness. These variations shift impedance, loss, and tuning from one board to the next.",
    points: [
      "Etch width varies with the process, and narrow traces vary by a larger percentage than wide ones.",
      "Dielectric thickness and dielectric constant also vary between laminate lots, which shifts impedance.",
      "Use the fabricator's stated tolerances, and ask for impedance test coupons or time-domain reflectometry (TDR) checks on production boards.",
    ],
  },
  "32.1": {
    summary: "CMOS RFIC technology builds RF circuits in standard silicon CMOS processes. Its main advantage is low cost and easy integration with digital logic.",
    points: [
      "Scaled CMOS nodes reach high transistor transit frequencies, which makes CMOS practical up to millimeter-wave frequencies.",
      "Unverified: exact transit frequencies depend on the node and device flavor. Check the process design kit for the target node.",
      "The silicon substrate is lossy and metal layers are thin, so on-chip inductors and transmission lines have lower Q than in other technologies.",
    ],
  },
  "32.2": {
    summary: "SiGe RFIC technology uses silicon-germanium heterojunction bipolar transistors (HBTs). It combines silicon manufacturing with transistor speed close to compound semiconductors.",
    points: [
      "SiGe HBTs have high transit and maximum oscillation frequencies, which suits high-speed and millimeter-wave circuits.",
      "The devices offer good noise performance and high output power per unit area in power amplifiers.",
      "The process costs more than standard CMOS and offers less digital integration density.",
    ],
  },
  "32.3": {
    summary: "GaAs MMIC technology builds monolithic microwave integrated circuits on gallium arsenide, usually with pHEMT or HBT devices. It is a mature technology for low-noise and power circuits at microwave frequencies.",
    points: [
      "Electrons move faster in GaAs than in silicon, which gives good gain and low noise at microwave frequencies.",
      "The semi-insulating substrate supports low-loss passive components and good isolation.",
      "GaAs is common in handset power amplifiers and RF switches. Its power density is lower than GaN.",
    ],
  },
  "32.4": {
    summary: "GaN MMIC technology uses gallium nitride high-electron-mobility transistors (HEMTs) to build monolithic circuits. It offers high power density and high breakdown voltage.",
    points: [
      "GaN tolerates high drain voltage, so one device delivers high output power at a given area.",
      "GaN is used in base station and radar power amplifiers, where output power and efficiency matter most.",
      "Substrate cost and thermal management are the main challenges. Heat flows out of a small hot area, so the thermal path must be designed carefully.",
    ],
  },
  "32.5": {
    summary: "RF transistor modeling describes device behavior at RF frequencies with equivalent circuits and parameters. Models predict gain, noise, and nonlinearity before fabrication.",
    points: [
      "A small-signal model includes intrinsic transconductance, gate and drain capacitances, and parasitic resistances such as the gate resistance.",
      "A large-signal (nonlinear) model describes behavior at high power, where distortion and compression matter. Examples include BSIM and the Angelov model family.",
      "Verify models by comparing simulated S-parameters with measured S-parameters across the operating range and bias points.",
    ],
  },
  "32.6": {
    summary: "RF device layout arranges the transistor geometry to reduce parasitics. Layout choices often limit gain and noise more than the process does.",
    points: [
      "Split a wide transistor into many parallel fingers. This lowers gate resistance and keeps the device compact.",
      "Keep gate, drain, and source connections short and symmetric, and contact the fingers from both ends when the gate is long.",
      "Use guard rings and substrate contacts to limit coupling and latch-up risk.",
    ],
  },
  "32.7": {
    summary: "On-chip inductors are spiral or other coils fabricated in the metal stack of an RFIC. They realize matching networks, tank circuits, and filters.",
    points: [
      "Quality factor Q = wL / R, where R is the series loss. Metal resistance and substrate loss both lower Q.",
      "Inductance per unit area is limited, so inductors take up large die area, and Q is usually well below that of off-chip parts.",
      "Keep the inductor away from other inductors and from the substrate to limit coupling and Q loss.",
    ],
    formula: [
      "Q = w x L / R, with w = 2 x pi x f",
    ],
    example: "A 2 nH inductor with a 5 ohm series loss at 5 GHz has w = 2 x pi x 5e9 = 3.14e10 rad/s. Its reactance is wL = 62.8 ohm, so Q = 62.8 / 5 = 12.6.",
  },
  "32.8": {
    summary: "On-chip transformers are coupled coils that transform impedance, convert single-ended and differential signals, and provide DC isolation.",
    points: [
      "The turns ratio sets the impedance ratio. An ideal transformer with turns ratio n transforms a load ZL to ZL x n^2 at the primary.",
      "The coupling coefficient k determines how much magnetic energy the coils share. Low k reduces the bandwidth and power transfer.",
      "Symmetric layout keeps a differential transformer balanced, which improves common-mode rejection.",
    ],
    formula: [
      "Z_primary = (Np / Ns)^2 x Z_load  (ideal transformer)",
    ],
  },
  "32.9": {
    summary: "On-chip capacitors store charge in the metal and dielectric layers of an RFIC. Common types are metal-insulator-metal (MIM), metal-oxide-metal (MOM), and varactors.",
    points: [
      "MIM capacitors give high density and low loss, and they are the usual choice for matching and bypass.",
      "MOM capacitors use interdigitated metal fingers and need no extra mask, but they have lower density.",
      "Varactors give voltage-tuned capacitance. They are nonlinear and add loss, so they are used for tuning, not signal paths.",
    ],
    formula: [
      "C = eps0 x er x A / d  (parallel-plate estimate; eps0 = 8.854e-12 F/m)",
    ],
    example: "A MIM capacitor 100 um x 100 um (A = 1e-8 m^2) with a silicon nitride dielectric (er = 7, assumed) and a 50 nm gap has C = 8.854e-12 x 7 x 1e-8 / 5e-8 = 12.4 pF.",
  },
  "32.10": {
    summary: "RF parasitic extraction computes the resistance, capacitance, and inductance of the layout from its geometry. The extracted values feed a simulation to check the design after layout.",
    points: [
      "Extraction tools read the layout and the process file to build an RC or RLC netlist. Commercial extractors are common in production flows.",
      "Post-layout simulation often shifts the center frequency, reduces the gain, and changes the match compared with the schematic simulation.",
      "Check layout-versus-schematic consistency before extraction, so that device connections match the intended circuit.",
    ],
  },
  "32.11": {
    summary: "Substrate coupling is the transfer of signals between circuit blocks through the silicon substrate. It is a major source of isolation failure in mixed-signal and RF chips.",
    points: [
      "A lightly doped substrate conducts signals from one block to another, and the coupling grows with frequency.",
      "Guard rings, deep trench isolation, and separating sensitive blocks reduce coupling.",
      "Model the substrate with an RC network or a full-wave tool when isolation matters for the design.",
    ],
  },
  "32.12": {
    summary: "RF noise modeling represents the noise generated by transistors and passives in simulation. Accurate models predict noise figure and the noise of the complete receiver.",
    points: [
      "Thermal noise in a resistor has an rms voltage of sqrt(4 k T R B), where k is Boltzmann's constant, T is temperature, and B is bandwidth.",
      "Transistors add channel thermal noise, gate-induced noise, and flicker (1/f) noise. Flicker noise matters at low offset frequencies.",
      "Noise parameters (Fmin, Rn, and the optimum source reflection coefficient) describe a transistor's noise in a compact form.",
    ],
    formula: [
      "v_n (rms) = sqrt(4 x k x T x R x B)",
      "k = 1.381 x 10^-23 J/K, T = 290 K",
    ],
    example: "For R = 50 ohm, T = 290 K, and B = 1 MHz: 4 x 1.381e-23 x 290 x 50 x 1e6 = 8.0e-13 V^2, so v_n = 0.89 microvolts rms.",
  },
  "32.13": {
    summary: "RF circuit simulation predicts circuit behavior using small-signal and large-signal analysis. Engineers use it to verify gain, match, noise, and distortion before tape-out.",
    points: [
      "S-parameter analysis gives linear gain, match, and stability over frequency.",
      "Harmonic balance computes steady-state response of nonlinear circuits driven by RF tones, such as compression and intermodulation.",
      "Transient and envelope simulation handle modulated signals and settling. Commercial tools include Cadence Spectre RF and Keysight ADS.",
    ],
  },
  "32.14": {
    summary: "Electromagnetic (EM) co-simulation runs a full-wave solver on layout structures and combines the result with the circuit simulation. It captures coupling and radiation effects that circuit models miss.",
    points: [
      "Use EM simulation for on-chip inductors, transformers, pads, bond wires, and package traces, where distributed effects matter.",
      "Full-wave solutions are slow, so simulate blocks separately and connect them through port-based S-parameter models.",
      "Define ports and de-embed test fixtures carefully. A wrong reference plane shifts the simulated impedance.",
    ],
  },
  "32.15": {
    summary: "RFIC packaging encloses the die and connects it to the outside world. The package adds inductance, capacitance, and thermal resistance that change RF performance.",
    points: [
      "Wire bonds add series inductance, roughly 1 nH per mm of bond wire as a rule of thumb. Longer bonds reduce bandwidth.",
      "Flip-chip and wafer-level packaging shorten the interconnect and lower parasitics, at higher cost.",
      "The package thermal path carries heat from the die. Select the package and die attach with the total power dissipation in mind.",
    ],
    example: "A 0.5 mm bond wire, at about 1 nH per mm, has L = 0.5 nH. At 10 GHz its reactance is 2 x pi x 1e10 x 0.5e-9 = 31.4 ohm, which must be included in the match.",
  },
  "32.16": {
    summary: "RFIC testing measures the RF performance of dies or packaged parts. Tests cover S-parameters, output power, noise figure, and linearity.",
    points: [
      "On-wafer testing uses ground-signal-ground (GSG) probes and a vector network analyzer. Calibration such as TRL or SOLT sets the measurement reference plane.",
      "De-embedding removes the probe pads and test structures from the measurement, so the result describes only the device.",
      "Production test uses faster, cheaper measurements that cover the key specifications, and uses lab characterization for full characterization.",
    ],
  },
  "32.17": {
    summary: "Yield optimization designs an RFIC to meet specifications across process variation, so that a higher share of dies pass test.",
    points: [
      "Corner analysis checks the design at the slow, typical, and fast process corners and at the temperature and supply extremes.",
      "Monte Carlo analysis samples the random variation of device and passive parameters, and gives the probability that each specification is met.",
      "Center the design so the nominal performance sits in the middle of the allowed range, and add margin on the most sensitive specification.",
    ],
  },
  "33.1": {
    summary: "A common-source LNA has the input at the gate and the output at the drain, with the source at AC ground. It gives high voltage gain and low noise, but its feedback capacitance limits bandwidth.",
    points: [
      "The gain is about gm x RL, where gm is the transconductance and RL is the drain load.",
      "The gate-drain capacitance causes the Miller effect, which reduces bandwidth and worsens input-output isolation.",
      "Add a source inductor or a cascode device to improve match and isolation.",
    ],
    formula: [
      "Av (magnitude) = gm x RL",
    ],
    example: "With gm = 50 mS and RL = 100 ohm, Av = 5, which is 20 x log10(5) = 14 dB.",
  },
  "33.2": {
    summary: "A common-gate LNA has the input at the source, with the gate held at AC ground. Its input impedance is low and set by the transconductance, which makes it a simple wideband match to 50 ohm.",
    points: [
      "The input impedance is about 1 / gm, so the transistor bias sets the match.",
      "The gate shields the input from the output, which gives good isolation and a wide bandwidth.",
      "The noise figure is usually higher than a common-source LNA, because the input device adds noise directly to the signal path.",
    ],
    formula: [
      "Zin (ohm) = 1 / gm (approximate, ignores body effect)",
    ],
    example: "For a 50 ohm match, gm = 1 / 50 = 20 mS.",
  },
  "33.3": {
    summary: "A cascode LNA stacks a common-source transistor on a common-gate transistor. The stack gives the gain of a common-source amplifier with much less Miller effect.",
    points: [
      "The common-gate device holds the drain voltage of the input device nearly constant, which removes most of the Miller effect.",
      "The stack raises output impedance and improves isolation and bandwidth. It reduces the usable output swing.",
      "The stack needs more supply headroom. Check that the bias leaves enough voltage across both devices.",
    ],
  },
  "33.4": {
    summary: "An inductively degenerated LNA puts an inductor in the source of the input transistor. The source inductor sets a real input impedance, so the input matches to 50 ohm without a resistor.",
    points: [
      "The real part of the input impedance is wT x Ls, where wT is the transit frequency in rad/s and Ls is the source inductance.",
      "The gate inductor and gate-source capacitance resonate at the operating frequency, which sets the reactive part to zero.",
      "Degeneration improves linearity and stability, at the cost of some gain.",
    ],
    formula: [
      "Re(Zin) = wT x Ls, with wT = gm / Cgs = 2 x pi x fT",
    ],
    example: "With fT = 100 GHz and Ls = 0.08 nH, Re(Zin) = 2 x pi x 1e11 x 0.08e-9 = 50.3 ohm.",
  },
  "33.5": {
    summary: "A noise-canceling LNA adds a second signal path that cancels the noise of the main amplifier. It gives a wideband input match with a low noise figure.",
    points: [
      "The main path amplifies the signal, and the auxiliary path produces an opposite-phase copy of the noise, so the noise cancels at the output.",
      "Cancellation depends on matching the two paths. Gain and phase mismatch limit the noise reduction in practice.",
      "The extra path uses more power and die area than a single-path LNA.",
    ],
  },
  "33.6": {
    summary: "A wideband LNA keeps its input match and gain over a large fractional bandwidth. It is used in receivers that cover several bands or wide channels.",
    points: [
      "Common methods are resistive shunt feedback, distributed amplification, and band-pass matching networks.",
      "Resistive termination gives a broadband match but adds thermal noise, which raises the noise figure.",
      "Track the gain flatness and noise figure across the full band, not only at the center frequency.",
    ],
  },
  "33.7": {
    summary: "A variable-gain LNA can change its gain to handle a wide range of input signal levels. Lowering the gain prevents compression with strong signals.",
    points: [
      "Gain can be changed with switched feedback, switched degeneration, or switched load impedance.",
      "Linearity improves at low gain, while the noise figure rises because the front-end gain is lower.",
      "Place the variable-gain stage where the trade-off between noise and linearity is acceptable for the receiver chain.",
    ],
  },
  "33.8": {
    summary: "A differential LNA takes two complementary inputs and produces a balanced output. Balanced operation rejects common-mode noise and supply disturbances.",
    points: [
      "Even-order distortion products cancel in an ideal balanced amplifier, which improves second-order linearity.",
      "A balun or differential input stage is needed when the antenna or filter is single-ended.",
      "The two branches are matched halves, so a differential LNA needs about twice the devices and bias current of a single-ended LNA with the same per-branch design.",
    ],
  },
  "33.9": {
    summary: "Noise matching chooses the source impedance that gives the lowest noise figure. The optimum source impedance usually differs from the impedance for maximum gain or maximum power transfer.",
    points: [
      "The optimum noise source impedance (Gamma_opt) is generally not the conjugate of the input impedance for maximum gain.",
      "Designers trade noise figure against gain and bandwidth. A small gain loss can give a large noise improvement.",
      "In a cascade, the first stage sets most of the noise. The Friis formula below shows why.",
    ],
    formula: [
      "F_total = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 x G2) + ...  (linear noise factors and gains)",
    ],
    example: "Stage 1 has F1 = 2 (3 dB) and G1 = 10 (10 dB). Stage 2 has F2 = 5 (7 dB). F_total = 2 + (5 - 1) / 10 = 2.4, which is 10 x log10(2.4) = 3.8 dB.",
  },
  "33.10": {
    summary: "Gain matching sets the input or output network for maximum power gain. It differs from noise matching and from output power matching.",
    points: [
      "Maximum available gain occurs at the conjugate match of the input and output impedances, when the device is unconditionally stable.",
      "A gain match gives a higher noise figure than a noise match. The designer picks the match that meets the system target.",
    ],
  },
  "33.11": {
    summary: "Linearity optimization raises the input-referred third-order intercept point (IIP3) and the 1 dB compression point (P1dB) of an LNA. Strong signals then produce less distortion and compression.",
    points: [
      "Higher bias current or overdrive, and source degeneration, both improve linearity at the cost of power or gain.",
      "Measure IIP3 with a two-tone test. The two tones produce third-order products that fall close to the signal band.",
      "Simulate harmonic balance to check the linearity over temperature and supply variation.",
    ],
    formula: [
      "IIP3 (dBm) = Pin + (P_fund_out - P_IM3_out) / 2  (all values in dBm)",
    ],
    example: "With Pin = -20 dBm per tone, the output fundamental is +5 dBm and the third-order product is -35 dBm. IIP3 = -20 + (5 + 35) / 2 = 0 dBm.",
  },
  "33.12": {
    summary: "Input protection shields an LNA from strong input signals, electrostatic discharge (ESD), and leakage from a nearby transmitter. The protection devices must not destroy the noise figure.",
    points: [
      "Limiters and shunt diodes clip large signals. ESD clamps protect the gate oxide from discharge events.",
      "Every protection element adds series loss and noise, so place it before the LNA with the least loss possible.",
      "Use a transmit/receive switch or a limiter ahead of the LNA when the receiver shares an antenna with a high-power transmitter.",
    ],
  },
  "33.13": {
    summary: "Power optimization reduces the DC power of an LNA while it still meets the noise, gain, and linearity targets.",
    points: [
      "DC power is supply voltage times current. Lower bias current cuts power but reduces gm and raises noise.",
      "Choose the transistor size and bias point that give the best gm per unit current (gm/ID) for the target noise.",
      "Duty-cycle the LNA when the receiver does not need continuous operation.",
    ],
    formula: [
      "P_DC = Vdd x I",
    ],
    example: "A 1.2 V supply with 5 mA of bias current draws P_DC = 1.2 x 5 = 6 mW.",
  },
  "33.14": {
    summary: "Millimeter-wave LNAs operate above roughly 30 GHz. At these frequencies device gain, interconnect loss, and packaging dominate the design.",
    points: [
      "The transistor maximum oscillation frequency (fmax) limits the usable gain, so the device must be well above the operating frequency.",
      "Interconnects, transmission lines, and passive components add loss that is significant compared with the amplifier gain.",
      "Antenna-in-package and on-chip antennas often tie the LNA input directly to the antenna, which removes a connector loss.",
    ],
  },
  "33.15": {
    summary: "LNA stability analysis checks that the amplifier does not oscillate for any passive source or load. A stable LNA gives predictable gain and noise.",
    points: [
      "The Rollett stability factor K and the parameter Delta test unconditional stability for a two-port. K must be above 1 and |Delta| below 1.",
      "Check stability over the full frequency range, including out-of-band frequencies where gain is still present.",
      "If the device is potentially unstable, add a resistor, a neutralization network, or series or shunt feedback.",
    ],
    formula: [
      "Delta = S11 x S22 - S12 x S21",
      "K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 x |S12 x S21|)",
    ],
    example: "Take S11 = 0.5, S22 = 0.4, S12 = 0.05, S21 = 3 (real values for simplicity). Delta = 0.2 - 0.15 = 0.05. K = (1 - 0.25 - 0.16 + 0.0025) / (2 x 0.15) = 1.98. Since K > 1 and |Delta| < 1, the amplifier is unconditionally stable.",
  },
  "34.1": {
    summary: "A Class A amplifier conducts through the full input cycle, with the transistor biased near the middle of its load line. It has the lowest distortion of the classes and the lowest efficiency.",
    points: [
      "The transistor conducts all the time, so DC power is drawn even with no signal.",
      "Maximum drain efficiency is 50 percent for an ideal transformer-coupled load, and 25 percent for a resistive load.",
      "Class A is used where linearity matters more than efficiency, such as small-signal and driver stages.",
    ],
    formula: [
      "Drain efficiency = Pout / Pdc, with a maximum of 50 percent (ideal, transformer-coupled)",
    ],
  },
  "34.2": {
    summary: "A Class B amplifier conducts for half of each input cycle. Two devices in push-pull cover the full cycle.",
    points: [
      "With no signal, Class B draws almost no DC current, so efficiency is far higher than Class A.",
      "Each device turns off at the zero crossing. Without bias, this produces crossover distortion.",
      "The ideal maximum efficiency is pi/4, about 78.5 percent.",
    ],
    formula: [
      "Maximum drain efficiency = pi / 4 = 78.5 percent (ideal)",
    ],
  },
  "34.3": {
    summary: "A Class AB amplifier biases the transistor slightly above cutoff, so each device conducts a little more than half of the cycle. It trades some efficiency for lower crossover distortion.",
    points: [
      "Class AB is the standard choice for linear push-pull amplifiers, including audio and many RF power stages.",
      "Its efficiency falls between Class A and Class B, depending on the bias point.",
      "The conduction angle is between 180 and 360 degrees for each device.",
    ],
  },
  "34.4": {
    summary: "A Class C amplifier conducts for less than half of each cycle. Its output is a train of pulses, so it is efficient but not linear in amplitude.",
    points: [
      "Ideal efficiency approaches 100 percent as the conduction angle falls, but output power and gain drop.",
      "A tuned output network filters the pulses and selects the carrier frequency.",
      "Class C suits constant-envelope signals, such as FM, and it is not suitable for amplitude-modulated signals.",
    ],
  },
  "34.5": {
    summary: "A Class D amplifier uses transistors as switches that drive a low-pass filter. Its ideal efficiency is 100 percent because the switch dissipates almost no power.",
    points: [
      "Switching loss, gate drive, and dead time reduce the real efficiency.",
      "Class D is common in audio amplifiers and at lower RF frequencies, where switching loss stays small.",
      "The output filter removes the switching harmonics, and the filter design sets the bandwidth.",
    ],
  },
  "34.6": {
    summary: "A Class E amplifier uses one switch, a shunt capacitor, and a series resonant load network. Its switch turns on at zero voltage, so switching loss is small even at high frequency.",
    points: [
      "Zero-voltage switching at turn-on and zero slope of the voltage at turn-on give an ideal efficiency of 100 percent.",
      "The load network is sensitive to component values. Small detuning raises the switch voltage and loss.",
      "Class E works up to several GHz, where it is used in transmitters that need high efficiency with one device.",
    ],
  },
  "34.7": {
    summary: "A Class F amplifier shapes the output voltage and current with harmonic terminations. Shorting the even harmonics and opening the odd harmonics gives a square-like drain voltage with a half-sine current.",
    points: [
      "Harmonic terminations at the drain set the waveform shape. Less overlap between voltage and current means less dissipation.",
      "Adding third-harmonic control gives most of the efficiency benefit over Class B.",
      "Harmonic loads must be accurate at each frequency, or the waveform and efficiency fall short.",
    ],
  },
  "34.8": {
    summary: "An inverse Class F amplifier swaps the harmonic terminations of Class F. The drain voltage becomes half-sine and the current becomes square-like.",
    points: [
      "The harmonic terminations are reversed: odd harmonics are shorted and even harmonics are opened.",
      "Unverified: the efficiency advantage over Class F depends on the device, the harmonic loading, and the bias point. Check it against the design target.",
      "Inverse Class F is an option when the device is limited by its peak drain voltage.",
    ],
  },
  "34.9": {
    summary: "A Doherty amplifier combines a carrier amplifier and a peaking amplifier through a quarter-wave impedance inverter. It keeps high efficiency at a back-off power level below saturation.",
    points: [
      "The carrier amplifier runs efficiently at low power. The peaking amplifier turns on at higher power and changes the load seen by the carrier.",
      "The classic Doherty peaks in efficiency at saturation and again at 6 dB back-off.",
      "Doherty amplifiers are common in LTE and 5G base station power stages, where signals have a high peak-to-average ratio.",
    ],
    example: "At 6 dB back-off, the output power is one quarter of the peak. A Doherty amplifier with a 40 W peak gives about 10 W at that back-off point, with high efficiency there.",
  },
  "34.10": {
    summary: "An outphasing amplifier combines two constant-envelope amplifiers. Their phase difference sets the output amplitude, so the combined output can carry amplitude modulation.",
    points: [
      "Each amplifier runs at saturation, which is its most efficient operating point.",
      "The output amplitude equals 2 x A x cos(theta), where theta is half the phase difference between the two branches.",
      "A plain combiner loses efficiency at back-off. A reactive or Chireix combiner recovers some of that loss.",
    ],
    formula: [
      "Output amplitude = 2 x A x cos(theta), with theta the half phase offset between the two branches",
    ],
    example: "With theta = 60 deg, cos(60 deg) = 0.5, so the output is half of its maximum, which is 6 dB back-off.",
  },
  "34.11": {
    summary: "Envelope tracking varies the PA supply voltage so that it follows the signal envelope. The amplifier then runs near saturation at every power level.",
    points: [
      "Efficiency stays high because the supply drops with the output power, which reduces the voltage across the device.",
      "The supply modulator must be fast and wideband to follow the envelope. Modulator efficiency and bandwidth limit the overall gain.",
      "Envelope tracking works best with wideband signals that have a high peak-to-average ratio.",
    ],
  },
  "34.12": {
    summary: "Load modulation changes the impedance a device sees as the output power changes. It keeps the device near its efficient operating point across a range of power levels.",
    points: [
      "The Doherty amplifier is a passive example of load modulation, where the peaking amplifier changes the load of the carrier.",
      "The optimum load for a given peak voltage and output power is set by the output-power relation below.",
      "Active load modulation uses a second device or a varactor network to change the load in real time.",
    ],
    formula: [
      "R_opt = Vpk^2 / (2 x Pout)  (Vpk: peak voltage across the load)",
    ],
    example: "With Vpk = 20 V and Pout = 20 W, R_opt = 400 / 40 = 10 ohm. Check: Vpk^2 / (2 x R) = 400 / 20 = 20 W.",
  },
  "34.13": {
    summary: "Harmonic termination sets the impedance the device sees at harmonic frequencies. The harmonic impedances shape the drain voltage and current, which sets efficiency and output power.",
    points: [
      "In Class F, a short circuit at the second harmonic and an open circuit at the third harmonic set the waveform shape. Related modes use other terminations.",
      "Harmonic traps, stubs, or resonant networks implement the terminations on the PCB or in the package.",
      "Harmonic terminations must hold over frequency and bias, or the waveform and efficiency drift.",
    ],
  },
  "34.14": {
    summary: "Load-pull measures a power amplifier across a range of load impedances to find the load that gives the best output power, efficiency, or linearity.",
    points: [
      "A passive or active tuner sets the load. Measured power and efficiency are plotted as contours on the Smith chart.",
      "The best load for maximum power is often different from the best load for maximum efficiency. The designer picks the target from the system need.",
      "Load-pull data feeds the design of the output matching network.",
    ],
  },
  "34.15": {
    summary: "Source-pull varies the source (input) impedance of a power amplifier to find the input match that gives the best gain, power, or linearity.",
    points: [
      "It uses the same tuner setup as load-pull, applied at the input.",
      "The input impedance affects gain compression, AM-PM conversion, and the noise figure.",
      "Source-pull data helps choose the driver stage and its match to the PA.",
    ],
  },
  "34.16": {
    summary: "Digital predistortion (DPD) applies the inverse of the PA nonlinearity in the digital baseband. The PA output then looks linear, with less out-of-band emission and lower error vector magnitude (EVM).",
    points: [
      "A feedback path samples the PA output, and the DSP fits a model that describes the PA nonlinearity.",
      "Memory polynomials and Volterra models describe PA behavior with memory. The fitted inverse is then applied to the input signal.",
      "DPD needs an observation receiver, an ADC, and periodic recalibration when temperature or load changes.",
    ],
  },
  "34.17": {
    summary: "PA memory effects are dependencies of the output on past input values. They appear with wideband signals, where thermal and bias-network time constants are comparable to the signal changes.",
    points: [
      "Memory produces asymmetric spectral regrowth, where the lower and upper adjacent channels differ.",
      "Die-level thermal memory acts over microseconds to sub-millisecond, package and heatsink thermal memory acts over milliseconds or longer, and electrical memory from bias networks and matching acts over nanoseconds.",
      "Memory-aware predistortion models are required when memory effects limit the linearity.",
    ],
  },
  "34.18": {
    summary: "Thermal modeling predicts the junction temperature of a power amplifier and its effect on gain, efficiency, and reliability. Self-heating changes the device behavior during a burst or long transmission.",
    points: [
      "Junction temperature is found from the ambient temperature, power dissipated, and thermal resistance.",
      "Transient thermal impedance predicts how temperature changes during a short burst or a long transmission.",
      "Electrothermal co-simulation includes the feedback of temperature on device current and gain.",
    ],
    formula: [
      "Tj = Ta + Rth x Pdiss",
    ],
    example: "With Ta = 85 deg C, Pdiss = 10 W, and Rth = 3 deg C/W, Tj = 85 + 30 = 115 deg C.",
  },
  "34.19": {
    summary: "Efficiency optimization raises the power-added efficiency (PAE) of a power amplifier. PAE counts the RF power the amplifier adds to the input, which is a better measure than drain efficiency for low-gain stages.",
    points: [
      "PAE is zero for a unity-gain amplifier that adds no power, and it reaches the drain efficiency when the gain is very high.",
      "Choose the class, bias point, load line, and harmonic terminations that give the best PAE at the target output power.",
      "Efficiency at back-off matters for modulated signals, so optimize the average efficiency across the signal's power range.",
    ],
    formula: [
      "PAE = (Pout - Pin) / Pdc",
    ],
    example: "With Pout = 10 W, Pin = 0.5 W, and Pdc = 25 W, PAE = (10 - 0.5) / 25 = 38 percent. The drain efficiency is 10 / 25 = 40 percent.",
  },
  "34.20": {
    summary: "Linearity optimization reduces distortion in a power amplifier. The main measures are adjacent-channel power ratio (ACPR), error vector magnitude (EVM), and third-order intermodulation (IM3).",
    points: [
      "Backing off the output power improves linearity, but it lowers efficiency.",
      "Digital predistortion can restore linearity with little efficiency loss, if the PA memory is modest.",
      "Bias, load line, and harmonic terminations also change linearity. Measure ACPR and EVM with the real modulated signal.",
    ],
  },
  "35.1": {
    summary: "A fractional-N synthesizer uses a PLL whose feedback divider alternates between integer values. The average division ratio can be a fraction, which gives a finer frequency step than the reference allows.",
    points: [
      "The output frequency step is the reference frequency divided by the modulus of the fractional accumulator.",
      "Dividing between integers creates fractional spurs at offsets k x f_ref/M for k = 1 to M-1, excluding integer multiples of f_ref. The spurs must be suppressed.",
      "Sigma-delta modulation is the usual method to dither the divider and push the spurs out of band.",
    ],
    formula: [
      "f_out = (N + K / M) x f_ref",
      "Frequency step = f_ref / M",
    ],
    example: "With f_ref = 26 MHz, N = 100, and K/M = 0.25, f_out = 100.25 x 26 MHz = 2606.5 MHz.",
  },
  "35.2": {
    summary: "Sigma-delta modulation is a noise-shaping method. It moves quantization noise from the wanted band to higher frequencies, where the PLL loop filter removes it.",
    points: [
      "The modulator makes a sequence of integer divider values whose average matches the fractional target.",
      "An order-L modulator shapes the quantization noise with a slope of 20 x L dB per decade, so higher orders push more noise out of band.",
      "Higher orders produce larger out-of-band noise and can cause instability in the loop, so the loop filter must be designed with the modulator.",
    ],
  },
  "35.3": {
    summary: "Spur cancellation removes unwanted spurs from a frequency synthesizer. Spurs come from fractional-N dithering, reference leakage, and charge-pump mismatch.",
    points: [
      "A compensation DAC or a second charge pump injects a current that cancels the periodic spur current.",
      "Charge-pump mismatch and leakage create reference spurs. Balancing the pump currents and reducing leakage lowers them.",
      "Calibrate the cancellation over temperature and process, because the spur level changes with them.",
    ],
  },
  "35.4": {
    summary: "A low-phase-noise PLL keeps the output noise low in-band and out-of-band. The loop bandwidth, reference noise, and VCO noise set the result.",
    points: [
      "In-band phase noise is set mainly by the reference, the phase detector, and the divider. The loop bandwidth sets where the noise changes over to VCO-dominated.",
      "Out-of-band phase noise is mainly the free-running VCO noise, which the loop suppresses only inside its bandwidth.",
      "Choose the loop bandwidth to balance reference noise against VCO noise.",
    ],
  },
  "35.5": {
    summary: "A digital PLL replaces the analog phase detector and loop filter with digital blocks. A time-to-digital converter (TDC) measures the phase error, and digital filters process it.",
    points: [
      "Digital filters are easy to reconfigure and scale with process, which suits multi-mode radios.",
      "The TDC resolution sets a quantization noise floor, so fine TDC resolution is needed for low phase noise.",
      "Digital loops can drive a digitally controlled oscillator (DCO) directly.",
    ],
  },
  "35.6": {
    summary: "An all-digital PLL (ADPLL) uses a TDC, digital loop filter, and digitally controlled oscillator (DCO). It has no analog loop filter, so it is compact and scales well with process.",
    points: [
      "The DCO frequency step sets the output resolution and the in-band noise contributed by quantization.",
      "The loop gain depends on the DCO gain and TDC gain, so these must be calibrated over temperature.",
      "ADPLLs suit low-power and integrated systems, where analog loop filters take large area.",
    ],
  },
  "35.7": {
    summary: "An injection-locked oscillator (ILO) is an oscillator whose frequency is pulled to match a periodic signal injected into it. Locking uses the oscillator's own resonator, so no feedback loop is needed.",
    points: [
      "The locking range is the frequency span over which the oscillator stays locked. It is narrow for high-Q oscillators.",
      "Inside its locking range, an ILO output follows the injected signal's phase, and its own noise is filtered by the resonator. This suits frequency dividers and multipliers.",
      "Use the locking range to set the tolerance of the injected signal's frequency.",
    ],
    formula: [
      "Locking range (approximate): delta_f / f0 = (1 / (2 x Q)) x (I_inj / I_osc)",
    ],
    example: "With f0 = 5 GHz, Q = 10, and I_inj / I_osc = 0.1, the locking range is (1 / 20) x 0.1 x 5 GHz = 25 MHz (approximate).",
  },
  "35.8": {
    summary: "A multiplying delay-locked loop (MDLL) uses a delay line inside a loop to lock an oscillator to a reference and multiply its frequency. It combines the low jitter of a DLL with the frequency multiplication of a PLL.",
    points: [
      "The delay line locks to the reference, and the ring oscillator output is multiplied by the number of delay stages.",
      "Unverified: reported phase noise is lower than a conventional PLL at the same reference, but the comparison depends on the specific design.",
      "MDLLs are used in low-jitter clock generation, where frequency multiplication is needed.",
    ],
  },
  "35.9": {
    summary: "Frequency multiplication produces an output at N times the input frequency. A harmonic multiplier or a PLL with a divider ratio of N does this.",
    points: [
      "An ideal multiplier by N raises the phase noise by 20 x log10(N) dB, and it raises the phase error by N times.",
      "Harmonic multipliers generate the wanted harmonic with a nonlinear device, then filter the others.",
      "Multiplication is limited by the device bandwidth and the output power at the higher harmonic.",
    ],
    formula: [
      "L_out (dB) = L_in (dB) + 20 x log10(N)",
    ],
    example: "A x4 multiplier adds 20 x log10(4) = 12 dB to the phase-noise level at each offset.",
  },
  "35.10": {
    summary: "Frequency distribution sends a reference or local oscillator signal to several blocks on a chip or board. The distribution must keep the phase and amplitude consistent at each destination.",
    points: [
      "Clock trees and buffers split the signal. Balance the path lengths to limit skew between destinations.",
      "Loss and crosstalk along long distribution lines reduce the signal amplitude and add noise.",
      "Phase-matched distribution is needed where multiple receivers use the same LO, such as in phased arrays.",
    ],
  },
  "35.11": {
    summary: "Reference clock design produces a stable, low-noise frequency reference, usually a crystal oscillator or temperature-compensated crystal oscillator (TCXO). Every synthesized frequency inherits the reference accuracy and noise.",
    points: [
      "Accuracy is given in parts per million (ppm). A reference error is multiplied by the synthesis ratio.",
      "Reference phase noise sets the in-band noise of the synthesizer, so choose a low-noise oscillator and a clean supply.",
      "Crystal load capacitance, drive level, and duty cycle affect the frequency and noise of the oscillator.",
    ],
    example: "A 5 GHz output from a reference with a plus or minus 2 ppm error is off by 5e9 x 2e-6 = 10 kHz, so the output error is the reference error scaled by the output frequency.",
  },
  "35.12": {
    summary: "Jitter is the random timing variation of a clock edge. Jitter optimization lowers the integrated phase noise of the clock across the band that matters.",
    points: [
      "RMS jitter is the rms phase error divided by the angular frequency of the carrier.",
      "Integrate the phase noise over the range that affects the receiver or converter, not over the whole spectrum.",
      "Lower reference noise, a wider loop bandwidth, and a quiet supply all reduce jitter.",
    ],
    formula: [
      "t_jitter (rms) = phi_rms / (2 x pi x f0)  (phi_rms in radians)",
    ],
    example: "A 1 degree rms phase error (0.01745 rad) at 1 GHz gives t_jitter = 0.01745 / (2 x pi x 1e9) = 2.78 ps.",
  },
  "35.13": {
    summary: "Phase noise optimization lowers the noise sidebands of an oscillator or synthesizer at offsets from the carrier. Leeson's model describes how the oscillator's Q, power, and noise set the sidebands.",
    points: [
      "A higher loaded Q gives lower phase noise at offsets within the resonator bandwidth.",
      "Higher signal power lowers the noise level for the same noise factor, but it costs power and can cause compression.",
      "Above the loop bandwidth of a PLL, phase noise follows the VCO. Inside the loop bandwidth, it follows the reference and the divider.",
    ],
    formula: [
      "L(df) = 10 x log10 { (2 x F x k x T / Ps) x [1 + (f0 / (2 x Q x df))^2] x [1 + fc / df] }  (Leeson model; F is noise factor, k Boltzmann's constant, T temperature, Ps signal power, fc flicker corner)",
    ],
    example: "With f0 = 5 GHz, Q = 10, and offset df = 1 MHz, the resonator term is (5e9 / (20 x 1e6))^2 = 250^2 = 62,500, which is about 48 dB.",
  },
  "35.14": {
    summary: "Frequency agility is the ability to change the output frequency quickly and land accurately on the new frequency. The key measure is the settling or lock time after a frequency change.",
    points: [
      "Lock time depends on the loop bandwidth. A wider loop locks faster but passes more reference and divider noise.",
      "Fast hopping often needs a pre-set VCO band or a frequency-to-control-voltage lookup table to start close to the target.",
      "Measure the settling time to a stated frequency error, because the settling depends on the size of the frequency step.",
    ],
  },
  "35.15": {
    summary: "Multi-band synthesis generates signals in several frequency bands from one synthesizer. Switched VCO bands or a wide-tuning VCO cover the required ranges.",
    points: [
      "Band switching selects one of several overlapping VCO tuning ranges. Overlap is needed so that every frequency falls inside a band.",
      "Each band needs its own calibration of the VCO tuning curve and the loop gain over temperature.",
      "A multi-band synthesizer must avoid spurs that land in a different band, such as harmonics of the reference.",
    ],
  },
  "36.1": {
    summary: "An antenna array combines several antenna elements so their fields add in a chosen way. The combined pattern is narrower and has more gain than a single element.",
    points: [
      "With N identical elements fed in phase, the ideal gain rises by 10 log10(N) dB over one element. Real arrays lose some of this to mutual coupling and feed loss.",
      "Element spacing is usually about half a wavelength. Wider spacing can create grating lobes, which are extra main beams in unwanted directions.",
      "The total pattern equals the single-element pattern multiplied by the array factor, which depends only on element positions and excitation.",
    ],
    formula: [
      "Ideal array gain (N in-phase elements) = 10 log10(N) dB",
    ],
    example: "A 16-element array of identical in-phase elements has an ideal gain increase of 10 log10(16) = 12 dB over one element.",
  },
  "36.2": {
    summary: "A phased array is an array where each element has a controllable phase shifter. Changing the phase progression steers the beam electronically, with no moving parts.",
    points: [
      "A linear phase step between elements steers the beam. The phase step needed to point at angle theta0 is set by element spacing d and wavelength lambda.",
      "Spacing of half a wavelength or less lets the beam scan across the full plus or minus 90 degree range without grating lobes.",
      "Phase shifter resolution and amplitude errors set the sidelobe level and beam pointing accuracy.",
    ],
    formula: [
      "Progressive phase per element: psi = -(2 pi d / lambda) sin(theta0)",
    ],
    example: "With d = lambda/2 and a beam steered to 30 degrees, psi = -pi x sin(30 degrees) = -pi/2, or 90 degrees of phase shift per element.",
  },
  "36.3": {
    summary: "Beamforming combines the signals from several antenna elements with set weights, which controls the direction and shape of the received or transmitted beam.",
    points: [
      "Each element gets a complex weight, with its own amplitude and phase. The weights set both the beam direction and the sidelobe shape.",
      "Digital beamforming applies the weights in baseband, one per channel. Analog beamforming applies them at RF or IF with phase shifters and attenuators.",
      "Adaptive beamforming also places nulls toward interferers, using weights computed from the received data.",
    ],
    formula: [
      "Array output: y = sum over n of w_n x x_n, where w_n is the complex weight and x_n is the signal at element n",
    ],
  },
  "36.4": {
    summary: "Beam steering changes the direction where an array's main beam points. It can be mechanical, by rotating the antenna, or electronic, by changing element phases.",
    points: [
      "Electronic steering takes microseconds to change direction, while mechanical steering takes much longer.",
      "Gain falls as the beam moves away from broadside (the direction perpendicular to the array). The element pattern and the reduced projected aperture both cause this scan loss.",
      "In wideband arrays, a phase-only shifter makes the beam direction depend on frequency (beam squint). True-time-delay elements avoid this.",
    ],
    formula: [
      "Steering angle from phase step: sin(theta0) = -psi lambda / (2 pi d)",
    ],
  },
  "36.5": {
    summary: "The array factor is the part of an array's pattern that comes from element positions and excitations. It assumes identical, isotropic elements, so the element pattern is left out.",
    points: [
      "For a uniform linear array of N elements with spacing d, the array factor depends on the phase term psi = (2 pi d / lambda) sin(theta) plus any steering phase.",
      "The first null sits at psi = 2 pi / N. A longer array therefore has a narrower main beam.",
      "The array factor sets the beam shape. The full pattern is this factor multiplied by the element pattern.",
    ],
    formula: [
      "AF(psi) = sum from n = 0 to N-1 of exp(j n psi)",
      "Normalized magnitude: |sin(N psi / 2) / (N sin(psi / 2))|",
    ],
    example: "For N = 4 and d = lambda/2 at broadside, psi = 0 and the array factor is 1. The first null is at psi = 2 pi / 4 = pi/2, which means sin(theta) = 0.5, so the null is at 30 degrees off broadside.",
  },
  "36.6": {
    summary: "Mutual coupling is the energy exchanged between nearby array elements through their near fields and surface waves. It changes each element's impedance and radiation pattern.",
    points: [
      "Coupling grows as spacing shrinks. Elements in a dense array see an active impedance that differs from the impedance of an isolated element.",
      "Mutual coupling can shift the scan angles and raise sidelobes if the array is not designed for it.",
      "Designers reduce coupling with spacing, decoupling structures such as stubs or defected ground, and EM simulation of the full array.",
    ],
    formula: [
      "Active impedance of element m: Z_active,m = V_m / I_m = sum over n of Z_mn x (I_n / I_m)",
    ],
  },
  "36.7": {
    summary: "Array calibration measures and corrects the amplitude and phase differences between array channels so the array's pattern matches its design.",
    points: [
      "Errors come from component tolerances, temperature drift, cable lengths, and mutual coupling.",
      "Calibration is done with built-in reference couplers, over-the-air measurements, or a factory measurement stored as a correction table.",
      "Uncorrected phase errors raise sidelobes and reduce gain, so calibration sets the achievable pattern quality.",
    ],
  },
  "36.8": {
    summary: "An adaptive antenna changes its pattern automatically based on the received signal. It keeps gain toward the wanted signal and places nulls toward interference.",
    points: [
      "Adaptation uses an algorithm such as LMS (least mean squares) or RLS (recursive least squares) to update the weights.",
      "LMS is simple but converges slowly for signals with widely spread eigenvalues. RLS converges faster at a higher computational cost.",
      "A reference or training signal is needed to measure the error the algorithm reduces.",
    ],
    formula: [
      "Error: e(n) = d(n) - w^H(n) x(n), where d(n) is the reference signal, x(n) the input vector, and w^H(n) the conjugate transpose of the weight vector",
      "LMS weight update: w(n+1) = w(n) + mu x(n) e*(n), where mu is the step size and e*(n) is the complex conjugate of the error",
    ],
  },
  "36.9": {
    summary: "Smart antenna is a general term for array systems that use signal processing to improve the link. It covers switched-beam and adaptive-array designs.",
    points: [
      "A switched-beam system selects one of several fixed beams. It is simple, but it cannot place a null in an arbitrary direction.",
      "An adaptive array sets its weights continuously. It rejects interference better but needs more processing and calibration.",
      "The term is used loosely in industry, so the exact design should be defined by the beam type and the algorithm.",
    ],
  },
  "36.10": {
    summary: "MIMO antennas use several transmit and receive antennas together. They increase data rate through spatial multiplexing or link reliability through diversity.",
    points: [
      "Spatial multiplexing sends independent data streams on separate spatial channels. The number of streams is limited by the smaller of the transmit and receive antenna counts.",
      "Diversity sends the same data through independent paths, which reduces fading.",
      "Antenna correlation, from close spacing or poor scattering, lowers the capacity gain.",
    ],
    formula: [
      "Approximation (rich scattering, each stream sees the SNR in the formula): C = min(Nt, Nr) x log2(1 + SNR) bits/s/Hz",
    ],
    example: "A 4 x 4 MIMO link at SNR = 20 dB (linear 100) gives about 4 x log2(101) = 4 x 6.66 = 26.6 bits/s/Hz if each stream sees the full 20 dB. If the transmit power is split equally across four streams, each stream sees SNR/4 (linear 25, about 14 dB), and the same formula gives 4 x log2(26) = 4 x 4.70 = 18.8 bits/s/Hz.",
  },
  "36.11": {
    summary: "Massive MIMO uses a base station array with many antennas, often 64 or more, to serve several users at the same time on the same frequency.",
    points: [
      "The array forms narrow beams toward each user, which separates users spatially and cuts interference.",
      "Time-division duplex (TDD) lets the base station estimate the channel from uplink pilots, using channel reciprocity.",
      "Large arrays reduce the effect of small-scale fading on the total received signal, a property called channel hardening.",
    ],
  },
  "36.12": {
    summary: "A reconfigurable antenna can change its frequency, radiation pattern, or polarization during operation. This is done with switches, varactors, or tunable materials.",
    points: [
      "Switch types include PIN diodes, RF MEMS switches, and FET switches. Each adds loss and nonlinearity.",
      "Varactors give continuous tuning but limit power handling.",
      "A single antenna that covers several bands can replace several fixed antennas, but the control circuit adds size, cost, and loss.",
    ],
  },
  "36.13": {
    summary: "An electrically small antenna fits in a sphere much smaller than a wavelength. Such antennas have low efficiency and narrow bandwidth, which the Chu limit quantifies.",
    points: [
      "The electrical size is ka, where a is the radius of the smallest sphere that encloses the antenna and k = 2 pi / lambda. Small antennas have ka less than about 1.",
      "The Chu limit sets the minimum quality factor Q. A higher Q means narrower bandwidth.",
      "Approximate fractional bandwidth is about 1/Q. Matching networks and loss reduce efficiency further.",
    ],
    formula: [
      "ka = 2 pi a / lambda",
      "Chu lower bound on Q: Q = 1/(ka)^3 + 1/(ka)",
    ],
    example: "A sphere of radius a = 0.1 m at lambda = 1 m has ka = 0.628. Then Q = 1/0.628^3 + 1/0.628 = 4.04 + 1.59 = 5.6, so the fractional bandwidth is roughly 1/5.6, or about 18%, before losses.",
  },
  "36.14": {
    summary: "A wideband antenna works over a large range of frequencies, often a frequency ratio of 2:1 or more. Bandwidth is usually defined by the impedance match.",
    points: [
      "A common match limit is VSWR 2:1, which corresponds to a return loss of about 9.5 dB.",
      "Common wideband designs include log-periodic, spiral, bowtie, and tapered-slot (Vivaldi) antennas.",
      "Pattern stability, gain, and polarization must also stay acceptable across the whole band, not only the impedance.",
    ],
    formula: [
      "Reflection coefficient magnitude: |Gamma| = (VSWR - 1) / (VSWR + 1)",
      "Return loss (dB) = -20 log10(|Gamma|)",
    ],
    example: "VSWR = 2 gives |Gamma| = 1/3, so the return loss is -20 log10(1/3) = 9.5 dB.",
  },
  "36.15": {
    summary: "An ultra-wideband (UWB) antenna covers the very wide bandwidth required by UWB systems. It must meet the same impedance, pattern, and group delay requirements as other wideband antennas.",
    points: [
      "The FCC defines a UWB signal as one with at least 500 MHz of bandwidth, or 20% fractional bandwidth.",
      "The FCC indoor UWB allocation is 3.1 to 10.6 GHz, so antennas for that band must cover this range.",
      "Group delay must stay nearly constant across the band, or pulses will distort. Monopoles, Vivaldi antennas, and planar disks are common choices.",
    ],
  },
  "36.16": {
    summary: "Millimeter-wave antennas operate roughly from 30 to 300 GHz, where wavelengths are 1 to 10 mm. Their small size allows dense arrays, but they face higher path loss and tighter manufacturing tolerances.",
    points: [
      "Element spacing near half a wavelength is only a few millimeters, so arrays can be built on PCBs or in packages.",
      "Surface roughness, dielectric loss, and feed-line loss become significant at these frequencies.",
      "High-gain arrays with electronic steering are common, because path loss at mmWave frequencies is high.",
    ],
    example: "At 28 GHz, the wavelength is 3e8 / 28e9 = 10.7 mm, so half-wave element spacing is about 5.4 mm.",
  },
  "36.17": {
    summary: "Antenna-in-package (AiP) integrates the antenna into the IC package. This removes the long interconnect between the chip and an external antenna.",
    points: [
      "Shorter feed lines reduce loss, and the package can be made small enough for handheld devices.",
      "The package substrate and its dielectric loss limit efficiency. Surface waves in the substrate can also reduce gain.",
      "Designers trade antenna performance against packaging cost, thermal behavior, and yield.",
    ],
  },
  "36.18": {
    summary: "Antenna-on-chip (AoC) puts the antenna directly on the silicon die. It is the most integrated option, but the lossy silicon substrate limits performance.",
    points: [
      "Low-resistivity silicon absorbs much of the radiated power. Designers use high-resistivity substrates, trenches, or SOI to reduce the loss.",
      "Unverified: typical AoC gain values in published work are only a few dBi. Confirm against a specific design before using a number.",
      "AoC is mainly used for short-range links, such as within a chip-to-chip or on-chip radar system.",
    ],
  },
  "36.19": {
    summary: "Antenna measurement finds the pattern, gain, efficiency, and impedance of an antenna. Accurate results depend on the test range and on the distance from the antenna to the probe.",
    points: [
      "Far-field ranges and anechoic chambers measure the pattern directly. Near-field scanning gives the far-field pattern by transforming the measured data.",
      "The compact antenna test range (CATR) makes a plane wave in a short distance, which is useful for large or high-frequency antennas.",
      "Over-the-air (OTA) testing is used for arrays and complete radios, where the antenna cannot be measured on its own connector.",
    ],
    formula: [
      "Far-field distance (Fraunhofer): R = 2 D^2 / lambda, where D is the largest antenna dimension",
    ],
    example: "At 10 GHz (lambda = 0.03 m), an antenna with D = 0.5 m needs R = 2 x 0.25 / 0.03 = 16.7 m for far-field measurement.",
  },
  "36.20": {
    summary: "Antenna optimization adjusts antenna geometry or parameters with an algorithm until the design meets its targets, such as gain, bandwidth, and match.",
    points: [
      "A cost function combines the design targets into one number, with weights that set their relative importance.",
      "Gradient methods converge quickly from a good start. Genetic algorithms and particle swarm methods search more widely but need more EM simulations.",
      "The optimized design should be checked for manufacturing tolerance, because the best nominal design can be sensitive to small changes.",
    ],
    formula: [
      "Cost = sum over targets of weight_i x penalty_i, where each penalty is zero when that target is met",
    ],
  },
  "37.1": {
    summary: "A front-end module (FEM) combines the power amplifier, low-noise amplifier, switches, and filters in one package between the transceiver and the antenna.",
    points: [
      "Transmit path: power amplifier, filter, switch, antenna. Receive path: antenna, switch, filter, low-noise amplifier, transceiver.",
      "Integration reduces board area and tuning effort, but each block must be matched to the others inside the module.",
      "The module is controlled by a digital interface, such as MIPI RFFE, which sets band selection and power levels.",
    ],
  },
  "37.2": {
    summary: "A duplexer is a three-port filter pair that lets transmit and receive share one antenna at the same time. It is used in frequency-division duplex (FDD) systems.",
    points: [
      "The transmit filter passes the transmit band and rejects the receive band. The receive filter does the opposite.",
      "The insertion loss of the duplexer adds directly to the receiver noise figure. A 1 dB loss ahead of the LNA adds about 1 dB of noise figure.",
      "Isolation between the transmit and receive ports protects the receiver from the strong transmitter output.",
    ],
    example: "Band 1 FDD uses 1920 to 1980 MHz for uplink and 2110 to 2170 MHz for downlink. The duplex spacing is 2110 - 1920 = 190 MHz, which the duplexer must separate.",
  },
  "37.3": {
    summary: "A diplexer is a three-port passive filter network that splits or combines two frequency bands on one antenna. Unlike a duplexer, its two bands are usually unrelated, not a transmit and receive pair.",
    points: [
      "Each port passes one band and blocks the other, so both bands can be used at the same time.",
      "Diplexers are used to combine a low band and a high band, for example 700 MHz and 2.4 GHz, on one antenna feed.",
      "Filter skirts must be steep enough that the two bands do not load each other.",
    ],
  },
  "37.4": {
    summary: "A multiplexer is a set of filters that combines several bands or channels onto one antenna port. It generalizes the diplexer to more than two bands.",
    points: [
      "A quadplexer combines four filters, usually two duplexers sharing one antenna.",
      "Each filter must present a good match at the common node. Otherwise the filters interact and the passband ripple increases.",
      "Multiplexers add insertion loss, so each one is a design trade-off between band count and loss.",
    ],
  },
  "37.5": {
    summary: "An RF switch routes the signal between paths, such as between antennas, bands, or the transmit and receive chains.",
    points: [
      "Key specifications are insertion loss, isolation between off paths, linearity (P1dB or IIP3), and switching time.",
      "GaAs pHEMT, SOI CMOS, PIN diode, and MEMS switches trade off loss, power handling, and cost.",
      "Insertion loss in the on path adds to the noise figure when the switch is in the receive path.",
    ],
  },
  "37.6": {
    summary: "A low-noise amplifier (LNA) is the first active stage of a receiver. It amplifies a weak signal while adding as little noise as possible.",
    points: [
      "Key specifications are noise figure, gain, linearity (IIP3 or P1dB), and input match.",
      "The noise of the first stage dominates the total noise figure, so the LNA is placed right after the antenna filter.",
      "The optimum noise match and the power-gain match are usually different, so the LNA input is a trade-off.",
    ],
    formula: [
      "Friis formula: F_total = F1 + (F2 - 1) / G1, using linear noise factor F and gain G",
    ],
    example: "An LNA with NF = 1 dB (F = 1.26) and gain 15 dB (G = 31.6), followed by a stage with NF = 10 dB (F = 10): F_total = 1.26 + (10 - 1) / 31.6 = 1.54, which is an NF of 1.9 dB.",
  },
  "37.7": {
    summary: "A power amplifier (PA) raises the transmit signal to the power needed at the antenna. Its main trade-off is efficiency against linearity.",
    points: [
      "Efficiency is high near saturation, but linearity drops there. Modulated signals with high peak-to-average power ratio need back-off from saturation.",
      "Doherty and envelope-tracking architectures improve efficiency at back-off.",
      "Power-added efficiency (PAE) includes the input drive power, so it is lower than drain efficiency at low gain. The gap shrinks toward zero as gain rises.",
    ],
    formula: [
      "Drain efficiency = P_out / P_DC",
      "Power-added efficiency = (P_out - P_in) / P_DC",
    ],
    example: "A PA with P_out = 1 W and P_DC = 4 W has a drain efficiency of 25%.",
  },
  "37.8": {
    summary: "Antenna tuning adjusts the matching network so the antenna stays matched when its impedance changes. The changes come from the user's hand, the case, or the environment.",
    points: [
      "Tunable components include varactors, RF MEMS, and switched capacitor banks.",
      "Mismatch reflects part of the power back to the PA, which lowers the power delivered to the antenna and can damage the PA.",
      "Tuners need a sensor or a lookup table to know when to adjust.",
    ],
    formula: [
      "Fraction of power delivered = 1 - |Gamma|^2",
      "Mismatch loss (dB) = -10 log10(1 - |Gamma|^2)",
    ],
    example: "With |Gamma| = 0.5 (VSWR 3), 25% of the power is reflected and 75% is delivered. Mismatch loss = -10 log10(0.75) = +1.25 dB.",
  },
  "37.9": {
    summary: "Diversity switching selects between two or more antennas or RF paths to pick the one with the best signal. It reduces the effect of fading.",
    points: [
      "Selection diversity uses the strongest path. Maximal-ratio combining (MRC) adds the signals in proportion to their quality for a higher gain.",
      "The antennas must be separated or differently polarized so their fading is largely uncorrelated.",
      "Switching must be fast enough for the link's fading rate, and switch loss adds to the receiver noise figure.",
    ],
  },
  "37.10": {
    summary: "Carrier aggregation combines several carriers, often in different bands, into one wider logical channel. It raises the data rate without a new spectrum allocation.",
    points: [
      "The aggregated bandwidth is the sum of the component carrier bandwidths.",
      "The front end needs more filters and PA paths, and intermodulation between carriers can fall in the receive band.",
      "Carriers may be contiguous or non-contiguous, and non-contiguous aggregation is harder to filter.",
    ],
    example: "Three contiguous 20 MHz component carriers give 60 MHz of aggregated bandwidth.",
  },
  "37.11": {
    summary: "Multi-band operation lets one front end work on several frequency bands. It is needed for cellular devices, which must support dozens of LTE and 5G bands.",
    points: [
      "Each band needs its own filter path or a wideband match, plus switches to select it.",
      "Multiband PAs and LNAs trade off performance across bands, so each band often needs its own matching network.",
      "Antenna tuning and diversity add to the number of paths the front end must manage.",
    ],
  },
  "37.12": {
    summary: "Front-end filters suppress out-of-band blockers, harmonics, and interference before the LNA and after the PA.",
    points: [
      "SAW and BAW filters are common in phone front ends. They are small and give steep skirts at their band.",
      "A sharp filter adds insertion loss in its passband. The filter choice is a trade-off between loss and rejection.",
      "Blocking filters in the receive path protect the LNA from strong transmitter leakage.",
    ],
  },
  "37.13": {
    summary: "RF shielding encloses noisy or sensitive circuits in metal to limit coupling between them and to the outside.",
    points: [
      "Shields are usually metal cans or compartments on the board, grounded through many vias.",
      "Gaps, seams, and vias spaced too far apart leak energy at high frequency, because the shield acts as a waveguide.",
      "Shielding adds cost, height, and heat resistance issues, so it is used only where isolation is needed.",
    ],
  },
  "37.14": {
    summary: "Thermal integration removes the heat from the front end, mainly from the PA, so the junction temperature stays within limits.",
    points: [
      "Thermal vias, copper pours, and heat spreaders carry heat away from the die to the board or case.",
      "High temperature reduces gain, shifts bias, and shortens device life.",
      "Thermal design must be done with the RF layout, because the same copper often serves as ground and heat path.",
    ],
    formula: [
      "Junction temperature: T_j = T_a + R_th x P_diss",
    ],
    example: "With T_a = 85 degrees C, R_th = 20 degrees C/W, and P_diss = 2 W, T_j = 85 + 20 x 2 = 125 degrees C.",
  },
  "37.15": {
    summary: "Package parasitics are the unwanted inductance and capacitance of bond wires, leads, and pads. They change the match, isolation, and gain of the front end at high frequency.",
    points: [
      "Bond wires add about 1 nH per mm of length as a common rule of thumb. Its reactance, X_L = 2 pi f L, grows with frequency.",
      "Parasitics are included in the matching network design, or the package is modeled as part of the circuit.",
      "Flip-chip and short bonding reduce these effects compared with long wire bonds.",
    ],
    formula: [
      "Inductive reactance: X_L = 2 pi f L",
    ],
    example: "A 1 nH bond wire at 2.4 GHz has X_L = 2 pi x 2.4e9 x 1e-9 = 15 ohms, which is large compared with a 50 ohm system.",
  },
  "37.16": {
    summary: "Front-end calibration adjusts gain, phase, matching, or power levels so the front end meets its specifications across parts, temperature, and voltage.",
    points: [
      "Calibration is done at the factory and sometimes in the field, using stored correction values.",
      "Power detectors and closed-loop power control compensate for PA gain variation over temperature and load.",
      "Digital predistortion corrects PA nonlinearity, which improves the adjacent-channel leakage.",
    ],
  },
  "38.1": {
    summary: "Millimeter-wave propagation describes how waves at roughly 30 to 300 GHz travel through air and obstacles. Path loss, atmospheric absorption, rain, and blockage limit the range.",
    points: [
      "Free-space path loss grows with frequency, so a 28 GHz link loses about 20 dB more than a 2.8 GHz link at the same distance.",
      "Oxygen absorbs strongly near 60 GHz, about 15 dB per km. Water vapor and rain add loss in other bands.",
      "Buildings, hands, and people block mmWave signals, so links depend on line of sight or reflections.",
    ],
    formula: [
      "Free-space path loss (dB) = 20 log10(d in km) + 20 log10(f in MHz) + 32.44",
    ],
    example: "At 28 GHz and 100 m (0.1 km): 20 log10(0.1) + 20 log10(28000) + 32.44 = -20 + 88.9 + 32.4 = 101.4 dB.",
  },
  "38.2": {
    summary: "Semiconductor device limits set the maximum gain, noise, and output power of active devices at millimeter-wave frequencies. The unity current-gain frequency fT and the unity power-gain frequency fmax mark the limits of useful device gain.",
    points: [
      "Above fmax, a device gives no power gain. Above the transition frequencies, gain falls by about 20 dB per decade of frequency, while gain is roughly flat well below them.",
      "Noise figure rises as the frequency approaches fT.",
      "Technology choices include SiGe, GaAs, GaN, and advanced CMOS, each with different fT, fmax, and output power.",
    ],
  },
  "38.3": {
    summary: "A millimeter-wave amplifier provides gain or output power at 30 GHz and above. Gain per stage is limited, so designs use several stages and careful matching.",
    points: [
      "Each stage gives only a few dB of gain at mmWave, so low-noise and power amplifiers need several stages.",
      "Transmission-line and transformer matching networks are built on chip or in the package, because lumped components lose accuracy at these frequencies.",
      "GaN and SiGe devices are used for higher output power, and the PA efficiency falls as frequency rises.",
    ],
  },
  "38.4": {
    summary: "A millimeter-wave mixer converts a signal between frequencies by multiplying it with a local oscillator. Its performance is set by conversion loss, LO drive, and linearity.",
    points: [
      "Passive mixers (diode or ring types) have no gain but are linear and need high LO drive.",
      "Active mixers (such as the Gilbert cell) have conversion gain and need less LO power, but they add noise and consume power.",
      "Image rejection matters in mixers used for upconversion and downconversion in receivers.",
    ],
  },
  "38.5": {
    summary: "A millimeter-wave oscillator generates the carrier or LO signal. Phase noise is the key performance measure because it sets the signal quality after frequency conversion.",
    points: [
      "Leeson's model gives the phase noise at offset frequency. It depends on the loaded Q, the carrier power, and the noise factor.",
      "Frequency multiplication by N raises phase noise by 20 log10(N) dB, so multipliers are used with low-noise sources.",
      "Oscillators at mmWave use LC or transmission-line resonators, with varactor tuning.",
    ],
    formula: [
      "Leeson phase noise: L(df) = 10 log10{ (2 F k T / P_s) x [1 + (f0 / (2 Q_L df))^2] x (1 + f_c / df) }",
    ],
    example: "A x4 multiplier raises phase noise by 20 log10(4) = 12 dB compared with its input source.",
  },
  "38.6": {
    summary: "A millimeter-wave phase-locked loop (PLL) locks the output oscillator to a stable reference. It provides the frequency synthesis for mmWave transmitters and receivers.",
    points: [
      "The loop divides the output by N and compares it with the reference. The output frequency is N times the reference.",
      "Fractional-N dividers allow finer frequency steps than integer-N dividers, but add spurs and noise.",
      "Loop bandwidth sets how well the loop suppresses reference noise and VCO noise.",
    ],
    formula: [
      "Integer-N PLL output: f_out = N x f_ref",
    ],
    example: "With f_ref = 100 MHz and f_out = 28 GHz, N = 280.",
  },
  "38.7": {
    summary: "A millimeter-wave phase shifter sets the phase of each element signal in a beamformer. The phase resolution determines how finely the beam can be steered.",
    points: [
      "Common implementations are vector modulators (I/Q), switched-line phase shifters, and loaded-line phase shifters.",
      "An n-bit phase shifter has a least significant bit of 360 / 2^n degrees.",
      "Phase and amplitude error for each state adds to beam pointing error and sidelobe level.",
    ],
    example: "A 6-bit phase shifter has an LSB of 360 / 64 = 5.625 degrees.",
  },
  "38.8": {
    summary: "A beamforming IC integrates several RF channels on one chip. Each channel has a phase shifter, attenuator, and LNA or PA, and a digital interface sets the beam.",
    points: [
      "Chips often include four or eight channels, so one chip can drive a small subarray.",
      "Gain and phase must be matched across channels, because mismatches raise the sidelobes.",
      "Serial control is used to load beam states and calibration values.",
    ],
  },
  "38.9": {
    summary: "Millimeter-wave antennas include patch arrays, horns, slots, and dielectric lenses. They provide high gain in a small area, which offsets the high path loss.",
    points: [
      "Patch arrays on PCBs or in packages are the common choice for phones and small devices.",
      "Horns and lens antennas give high gain and low loss but are larger.",
      "Surface tolerance and feed-network loss limit the gain that can be realized.",
    ],
    example: "An 8 x 8 array of 5 dBi elements has an ideal gain of about 5 + 10 log10(64) = 23 dBi before feed losses.",
  },
  "38.10": {
    summary: "At millimeter-wave frequencies, antenna-in-package integrates the array into the package substrate, which removes the lossy chip-to-antenna interconnect.",
    points: [
      "The package dielectric and its thickness set the antenna bandwidth and efficiency.",
      "Substrate losses and surface waves reduce efficiency, so designs use low-loss materials and thick substrates where possible.",
      "AiP is used in 5G mmWave and automotive radar modules.",
    ],
  },
  "38.11": {
    summary: "Millimeter-wave interconnects carry signals between the chip, package, and board. Their loss and mismatch grow with frequency, so transitions need careful design.",
    points: [
      "Common transitions are wire bonds, flip-chip bumps, and vias. Each adds inductance and capacitance.",
      "Transmission lines should be short, controlled-impedance, and low-loss.",
      "Transition loss and return loss are measured to verify the interconnect before system tests.",
    ],
  },
  "38.12": {
    summary: "Millimeter-wave packaging encloses the chip and provides the signal, ground, and thermal paths. The package must have low loss and controlled electrical behavior.",
    points: [
      "Common package types include LTCC, organic laminate, and molded packages. Each has a different loss and cost.",
      "Cavities, lids, and grounding affect isolation and resonances inside the package.",
      "Thermal paths must remove heat from high-power PAs without changing the RF performance.",
    ],
  },
  "38.13": {
    summary: "Millimeter-wave measurement uses a vector network analyzer with frequency extenders or on-wafer probes to characterize devices and modules above about 40 GHz.",
    points: [
      "Waveguide extenders cover bands such as WR-28 (26.5 to 40 GHz) and WR-10 (75 to 110 GHz).",
      "On-wafer probing measures devices before packaging, but probe contact and cable effects must be removed by calibration.",
      "Measurements must be referenced to the calibration plane, or the results include fixture errors.",
    ],
  },
  "38.14": {
    summary: "Millimeter-wave calibration removes the errors of cables, probes, and fixtures, so measured results refer to the device plane.",
    points: [
      "Thru-reflect-line (TRL) calibration is common at mmWave. It uses a thru, a reflect standard, and a line of known length.",
      "On-chip calibration structures allow the probes to be de-embedded from device data.",
      "The calibration must be repeated when the setup or frequency range changes.",
    ],
  },
  "38.15": {
    summary: "System integration combines the antenna, chips, package, power, cooling, and control into a working millimeter-wave product, then verifies it.",
    points: [
      "Integration checks include link budget, phase-array calibration, and thermal behavior under full power.",
      "Interference between digital and RF circuits can limit sensitivity, so shielding and grounding are part of the integration.",
      "Final testing uses over-the-air measurements of the complete module, because the antenna and package are part of the result.",
    ],
  },
  "39.1": {
    summary: "SPICE is a general-purpose circuit simulator. It solves nonlinear circuit equations in DC, AC, and transient analyses, and it is the base for most circuit simulators.",
    points: [
      "SPICE models lumped components and transistors. It does not simulate distributed structures such as transmission lines without extra models.",
      "Standard RF analyses in SPICE include AC (small signal), transient, and noise. Harmonic balance is added for periodic RF circuits.",
      "Open-source versions such as ngspice and proprietary versions use the same netlist approach.",
    ],
  },
  "39.2": {
    summary: "Harmonic balance is a frequency-domain method that finds the steady-state response of a nonlinear circuit driven by periodic or quasi-periodic signals.",
    points: [
      "It gives harmonics, intermodulation products, and compression directly, which transient analysis finds only after long runs.",
      "Accuracy depends on how many harmonics are kept, and very strong nonlinearity needs more harmonics.",
      "Harmonic balance is the standard tool for PAs, mixers, and oscillators.",
    ],
    example: "With two tones at 1000 MHz and 1010 MHz, the third-order intermodulation product at 2 x 1000 - 1010 = 990 MHz is one of the products harmonic balance reports, along with 2 x 1010 - 1000 = 1020 MHz.",
  },
  "39.3": {
    summary: "Periodic steady-state (PSS) analysis finds the steady response of a circuit driven by a periodic signal, such as an LO. It is the starting point for periodic AC and periodic noise.",
    points: [
      "PSS can be found by time-domain shooting or by harmonic balance.",
      "Shooting methods suit circuits with sharp switching. Harmonic balance suits circuits with smooth nonlinearity.",
      "A correct PSS solution is required before any periodic noise or periodic transfer analysis.",
    ],
  },
  "39.4": {
    summary: "Periodic noise analysis (PNOISE) computes the noise of a circuit driven by a periodic signal. It captures noise folding that a plain small-signal noise analysis misses.",
    points: [
      "In a mixer, noise near the LO harmonics folds into the IF band, which raises the noise figure.",
      "PNOISE output at an IF includes contributions from the noise at f_LO + f and f_LO - f.",
      "PNOISE is needed for accurate noise figure in mixers, samplers, and oscillators.",
    ],
  },
  "39.5": {
    summary: "Load-pull simulation finds the load impedance that gives the best power, efficiency, or linearity of an amplifier. Results are shown as contours on a Smith chart.",
    points: [
      "Contours of constant output power and constant efficiency show how the optimum load moves with performance trade-offs.",
      "The optimum load for maximum power is usually different from the optimum for efficiency or linearity.",
      "Load-pull is also measured on hardware with a tuner, so simulated and measured results can be compared.",
    ],
    formula: [
      "Reflection coefficient: Gamma = (Z - Z0) / (Z + Z0)",
    ],
    example: "A load of Z = 100 ohms in a 50 ohm system gives Gamma = (100 - 50) / (100 + 50) = 0.33.",
  },
  "39.6": {
    summary: "Source-pull simulation varies the source impedance seen by a device to find the best noise, gain, or stability. It is the input-side counterpart of load-pull.",
    points: [
      "The optimum source impedance for minimum noise figure is usually different from the source that gives maximum gain.",
      "Source-pull results guide the input matching network of an LNA.",
      "The trade-off between noise match and power match is set by the design goals.",
    ],
  },
  "39.7": {
    summary: "S-parameter simulation computes the small-signal, linear behavior of a network as a set of reflection and transmission coefficients. It gives gain, return loss, and stability.",
    points: [
      "S11 and S22 are reflection coefficients, and S21 and S12 are forward and reverse transmission.",
      "Stability is checked with the Rollett factor k. The device is unconditionally stable when k > 1 and |Delta| < 1.",
      "S-parameters from EM simulation or measurement can be imported into a circuit simulator.",
    ],
    formula: [
      "Return loss (dB) = -20 log10|S11|",
      "Delta = S11 x S22 - S12 x S21",
      "Rollett factor: k = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 x S21|)",
    ],
    example: "|S11| = 0.1 gives a return loss of -20 log10(0.1) = 20 dB.",
  },
  "39.8": {
    summary: "EM simulation solves Maxwell's equations numerically for a 3D structure. It gives S-parameters, currents, and fields for structures that lumped models cannot describe.",
    points: [
      "Common methods are finite element (FEM), method of moments (MoM), and finite-difference time-domain (FDTD).",
      "Accuracy depends on the mesh size, boundary conditions, and port definitions.",
      "EM results should be checked against a measured prototype before a design is released.",
    ],
  },
  "39.9": {
    summary: "Finite-element analysis (FEA) divides a structure into small elements and solves the field equations over them. It is used for full-wave EM, thermal, and mechanical analysis.",
    points: [
      "Tetrahedral meshes fit complex shapes, and the mesh is refined where the fields change fast.",
      "The method needs an absorbing or radiation boundary around open structures, which adds to the mesh size.",
      "Frequency-domain FEM is used for resonators, filters, and packages.",
    ],
  },
  "39.10": {
    summary: "The method of moments (MoM) solves integral equations for the currents on metal surfaces. It is well suited to antennas and other open radiating structures.",
    points: [
      "Only the metal surfaces need meshing, which keeps the problem smaller than volume methods for open structures.",
      "MoM creates a dense matrix, so memory and solve time grow fast with the number of unknowns.",
      "Fast multipole and related methods reduce the cost of large problems.",
    ],
  },
  "39.11": {
    summary: "FDTD (finite-difference time-domain) solves Maxwell's curl equations on a grid in the time domain. One run gives broadband results after a Fourier transform.",
    points: [
      "Cell size should be about 1/10 of a wavelength or smaller at the highest frequency of interest.",
      "The time step is limited by the Courant stability condition, so fine grids need more time steps.",
      "FDTD handles nonlinear and complex materials easily, but curved surfaces need a fine staircase or conformal treatment.",
    ],
    formula: [
      "Courant limit for cubic cells in 3D: dt <= dx / (c x sqrt(3))",
    ],
    example: "For dx = 1 mm, dt must be at most 1e-3 / (3e8 x 1.732) = 1.9 ps.",
  },
  "39.12": {
    summary: "Circuit-EM co-simulation runs a circuit simulator and an EM solver together. It lets an EM-modeled structure interact with a nonlinear circuit.",
    points: [
      "The EM structure is often exported as an S-parameter block and then simulated with the circuit.",
      "Full co-simulation iterates between the two solvers, which can take longer to converge.",
      "Co-simulation catches coupling between the circuit and the layout that a separate analysis misses.",
    ],
  },
  "39.13": {
    summary: "Parametric optimization automatically adjusts design variables, such as component values or line dimensions, to meet performance goals.",
    points: [
      "Gradient methods converge quickly but can stop at a local minimum. Genetic algorithms and simulated annealing search more widely.",
      "Goals are written as weighted targets, and conflicting goals need a clear priority.",
      "An optimized design can be very sensitive to tolerances, so it should be checked with Monte Carlo analysis.",
    ],
  },
  "39.14": {
    summary: "Monte Carlo analysis runs a simulation many times with random component values drawn from their tolerance distributions. It shows how design performance varies between parts.",
    points: [
      "The output is a distribution of performance, not a single value, so the spread and worst cases are visible.",
      "The estimate's standard error falls as 1 / sqrt(N), so more trials give a more precise answer.",
      "The sampling distribution must match the real process, which is often not uniform or independent.",
    ],
    formula: [
      "Standard error of yield estimate: sqrt(p (1 - p) / N), where p is the yield and N the number of trials",
    ],
    example: "With p = 0.9 and N = 100, the standard error is sqrt(0.9 x 0.1 / 100) = 0.03, so the yield estimate is 90% plus or minus 3%.",
  },
  "39.15": {
    summary: "Statistical yield analysis estimates the fraction of manufactured units that meet all specifications. It combines the performance distribution with the specification limits.",
    points: [
      "Yield is the number of passing units divided by the total number of units.",
      "Correlated variations, such as the same process shift on all devices, affect yield more than independent variations.",
      "Yield results guide tolerance budgets and which components to tighten.",
    ],
    formula: [
      "Yield = number of passing units / total number of units",
    ],
    example: "If 920 of 1000 simulated units pass, the estimated yield is 92%.",
  },
  "39.16": {
    summary: "PVT analysis simulates a design at the corners of process, voltage, and temperature. It checks that the design works across the expected manufacturing and operating range.",
    points: [
      "Process corners (slow, typical, fast) represent device speed variation from the foundry.",
      "Voltage is usually swept about plus or minus 10% of nominal, and temperature across the operating range.",
      "Worst-case corners are the simplest check, but they can be too pessimistic compared with statistical analysis.",
    ],
    example: "A 1.2 V supply with plus or minus 10% tolerance gives a supply range of 1.08 V to 1.32 V for the corner simulations.",
  },
  "40.1": {
    summary: "Cellular RF systems cover base station and handset radios for 2G through 5G. They must meet strict limits on linearity, emissions, and frequency accuracy.",
    points: [
      "Duplexing is FDD (separate bands for uplink and downlink) or TDD (one band, time-shared).",
      "Key RF measures are error vector magnitude (EVM) for modulation quality and adjacent-channel leakage ratio (ACLR) for spectral leakage.",
      "A handset front end has many bands, so multi-band filtering and PA design dominate the RF cost.",
    ],
  },
  "40.2": {
    summary: "Wi-Fi radio design covers the 802.11 radios that work in the 2.4, 5, and 6 GHz bands. The design must meet OFDM modulation limits and the regulatory transmit masks.",
    points: [
      "The 2.4 GHz band has three non-overlapping 20 MHz channels in most regions: 1, 6, and 11.",
      "OFDM signals have a high peak-to-average power ratio, so PA back-off and linearity limit the output power and EVM.",
      "Receiver sensitivity and adjacent-channel rejection set the usable range in a crowded band.",
    ],
    example: "Channel 6 in the 2.4 GHz band is centered at 2412 + 5 x (6 - 1) = 2437 MHz.",
  },
  "40.3": {
    summary: "Bluetooth RF design covers the 2.4 GHz radio used for short-range, low-power links. Classic Bluetooth uses frequency hopping, and Bluetooth Low Energy (BLE) uses a separate channel plan.",
    points: [
      "Classic Bluetooth (BR/EDR) uses 79 channels spaced 1 MHz apart with frequency hopping.",
      "BLE uses 40 channels spaced 2 MHz apart, of which 3 are advertising channels.",
      "The transmitter and receiver must be low power and low cost, so the design trades output power against battery life.",
    ],
    example: "Classic Bluetooth channel k (0 to 78) is centered at 2402 + k MHz, so channel 78 is at 2480 MHz.",
  },
  "40.4": {
    summary: "Satellite RF systems link ground stations and satellites over large distances. The link budget and Doppler shift set the design.",
    points: [
      "The link budget combines transmit power, antenna gains, path loss, and receiver noise.",
      "Low Earth orbit satellites move fast, so the Doppler shift can be hundreds of kHz at Ku or Ka band.",
      "Antenna pointing and polarization alignment both affect the received power.",
    ],
    formula: [
      "C/N0 (dBHz) = EIRP (dBW) - path loss (dB) + G/T (dB/K) + 228.6",
      "Doppler shift: f_d = (v / c) x f",
    ],
    example: "With EIRP = 50 dBW, path loss = 200 dB, and G/T = 10 dB/K, C/N0 = 50 - 200 + 10 + 228.6 = 88.6 dBHz. A satellite moving at 7.5 km/s at 12 GHz gives f_d = (7.5e3 / 3e8) x 12e9 = 300 kHz.",
  },
  "40.5": {
    summary: "A GNSS receiver (for GPS, Galileo, GLONASS, and BeiDou) detects satellite signals that arrive far below the thermal noise floor, then computes position and time from them.",
    points: [
      "GPS signals are spread-spectrum and arrive near -130 dBm, which is below the noise in a 2 MHz band.",
      "Correlation with the known spreading code recovers the signal, a process called processing gain.",
      "Common GPS frequencies are L1 at 1575.42 MHz, L2 at 1227.60 MHz, and L5 at 1176.45 MHz.",
    ],
    example: "Thermal noise in 2 MHz at 290 K is -174 + 10 log10(2e6) = -111 dBm, so a -130 dBm GPS signal sits 19 dB below the noise.",
  },
  "40.6": {
    summary: "A radar transmits a signal and detects the echo from a target. Range, speed, and angle are measured from the echo's delay, Doppler shift, and direction.",
    points: [
      "Range is found from the round-trip delay: R = c t / 2.",
      "Range resolution depends on pulse width. Shorter pulses or wider bandwidth give finer resolution.",
      "Doppler shift from target motion gives radial speed, and the pulse repetition frequency sets the unambiguous range and velocity.",
    ],
    formula: [
      "Range: R = c t / 2",
      "Range resolution: dR = c tau / 2",
      "Radar equation: Pr = Pt G^2 lambda^2 sigma / ((4 pi)^3 R^4)",
    ],
    example: "A 1 microsecond pulse gives a range resolution of 3e8 x 1e-6 / 2 = 150 m.",
  },
  "40.7": {
    summary: "A software-defined radio (SDR) performs radio functions such as filtering, modulation, and demodulation in software on general hardware, such as an FPGA, DSP, or CPU. The radio is reconfigured by changing software.",
    points: [
      "An ADC or DAC converts the signal close to the antenna, so most of the processing is digital.",
      "ADC resolution sets the dynamic range. Ideal SQNR is about 6.02 N + 1.76 dB for N bits.",
      "Power consumption and the converter sampling rate limit the frequency range and the battery life.",
    ],
    formula: [
      "Ideal ADC SQNR (dB) = 6.02 N + 1.76",
    ],
    example: "A 12-bit ADC has an ideal SQNR of 6.02 x 12 + 1.76 = 74 dB.",
  },
  "40.8": {
    summary: "A cognitive radio senses the radio spectrum and changes its transmit parameters to avoid interference. It can use licensed spectrum when the primary user is absent.",
    points: [
      "Spectrum sensing detects whether a band is occupied. Detection is hard when the signal is weak or the channel is fading.",
      "The secondary user must vacate the band quickly when the primary user returns.",
      "Databases of occupied channels are an alternative to sensing and are used in TV white space.",
    ],
  },
  "40.9": {
    summary: "A full-duplex radio transmits and receives on the same frequency at the same time. Its main problem is cancelling its own strong transmit signal at the receiver.",
    points: [
      "The transmit leakage into the receiver can be 100 dB or more above the desired signal, so the cancellation must be very large.",
      "Cancellation uses a combination of antenna isolation, analog cancellation, and digital cancellation.",
      "Full duplex can double the spectral efficiency in theory, but the residual interference limits the practical gain.",
    ],
    example: "With 23 dBm transmit power, a 20 MHz channel, and a 5 dB noise figure, the noise floor is -174 + 73 + 5 = -96 dBm. Cancelling the self-interference to the noise floor needs about 23 + 96 = 119 dB.",
  },
  "40.10": {
    summary: "At the system level, massive MIMO uses a large base station array to serve many users at once. Its performance depends on channel estimation, precoding, and pilot quality.",
    points: [
      "Pilot contamination occurs when users in different cells reuse the same pilot sequences, which corrupts the channel estimates.",
      "Zero-forcing precoding nulls inter-user interference. MMSE precoding reduces it and approaches zero-forcing at high SNR. Both need accurate channel state information.",
      "The gain comes from many users served in the same time-frequency resource, not from a single fast link.",
    ],
  },
  "40.11": {
    summary: "A distributed antenna system (DAS) connects many remote antenna units to a central unit to provide cellular or public-safety coverage in buildings, stadiums, and tunnels.",
    points: [
      "The central unit connects to the network. Remote units are linked by fiber or coaxial cable.",
      "The system can serve several operators and bands through the same antennas.",
      "Uplink noise adds from every remote unit, so the number of units and their gain setting must be planned.",
    ],
  },
  "40.12": {
    summary: "RF sensing uses radio signals reflected from people and objects, or changes in the radio channel, to detect motion, presence, or vital signs.",
    points: [
      "Radar at 24 GHz or 60 GHz detects small motion, such as breathing, by measuring the phase of the reflection.",
      "Wi-Fi and cellular signals can sense presence by measuring channel changes, without extra hardware.",
      "Multipath and interference limit the accuracy, so sensing systems need careful signal processing.",
    ],
  },
  "40.13": {
    summary: "RF localization estimates the position of a device from its radio signals. Common methods use signal strength, time of arrival, time difference, or angle of arrival.",
    points: [
      "Received signal strength (RSSI) is simple but affected by multipath, so its accuracy is limited.",
      "Time-based methods (TOA, TDOA) need wide bandwidth and synchronized clocks to resolve small delays.",
      "Angle-of-arrival methods use antenna arrays to find the direction of each signal.",
    ],
    formula: [
      "Log-distance path loss: PL(d) = PL(d0) + 10 n log10(d / d0), where n is the path loss exponent",
    ],
    example: "With n = 2, doubling the distance adds 10 x 2 x log10(2) = 6 dB of path loss.",
  },
  "40.14": {
    summary: "High-reliability wireless links keep a link available for the required fraction of time. They use margins, diversity, and redundancy to reduce outages.",
    points: [
      "Link margin is the extra received power above the minimum needed. A fade margin covers the expected fading depth.",
      "Diversity from separate antennas, frequencies, or paths reduces the outage probability.",
      "Redundant links only help when their failures are independent, so the paths must be physically and electrically separated.",
    ],
    example: "Three independent links, each with 1% outage probability, fail together only when all three fail: 0.01^3 = 1e-6, or 99.9999% availability.",
  },
  "40.15": {
    summary: "RF interference mitigation reduces or removes unwanted signals that degrade a receiver. It starts with finding the source, then applies filtering, shielding, or frequency planning.",
    points: [
      "A spectrum analyzer identifies the interferer's frequency, level, and time pattern before any fix is chosen.",
      "Filters, notch filters, and shielding remove interference at the source or in the receiver path.",
      "Frequency planning avoids placing carriers at harmonics or intermodulation products of strong signals.",
    ],
  },
  "41.1": {
    summary: "Maxwell's equations in differential form state how the electric and magnetic fields change in space and time at each point. They consist of two divergence laws, Faraday's law, and the Ampere-Maxwell law.",
    points: [
      "Gauss's law gives the divergence of D from the charge density. Gauss's law for magnetism says B has no divergence, so magnetic flux lines have no ends.",
      "Faraday's law says a changing magnetic field produces a curl in the electric field.",
      "The Ampere-Maxwell law adds the displacement current dD/dt to the conduction current J. This term lets waves propagate in vacuum.",
      "Constitutive relations D = eps E and B = mu H link the fields to the material.",
    ],
    formula: [
      "div D = rho_v",
      "div B = 0",
      "curl E = -dB/dt",
      "curl H = J + dD/dt",
      "D = eps E, B = mu H",
    ],
  },
  "41.2": {
    summary: "The integral form applies Maxwell's equations to a finite surface or closed loop. It relates the flux and circulation of the fields to the enclosed charge and current, which is often the easier form for problems with symmetry.",
    points: [
      "Gauss's law: the closed-surface integral of D dot dS equals the enclosed charge Q.",
      "For magnetism, the closed-surface integral of B dot dS is zero.",
      "Faraday's law: the loop integral of E dot dl equals the negative time rate of change of the magnetic flux through the loop.",
      "Ampere-Maxwell law: the loop integral of H dot dl equals the enclosed conduction current plus the time rate of change of the electric flux.",
    ],
    formula: [
      "closed integral of D . dS = Q_enc",
      "closed integral of E . dl = -(d/dt) integral of B . dS",
      "closed integral of H . dl = I_enc + (d/dt) integral of D . dS",
    ],
    example: "A long straight wire carries 1 A. Ampere's law around a circle of radius 0.1 m gives H x 2 x pi x 0.1 = 1 A, so H = 1 / (2 x pi x 0.1) = 1.59 A/m.",
  },
  "41.3": {
    summary: "Boundary conditions are the rules that the field components must obey at an interface between two media. They follow from Maxwell's equations applied to a thin pillbox or thin loop that straddles the boundary.",
    points: [
      "Tangential E is continuous across the interface.",
      "Tangential H is continuous unless a surface current Js flows on the interface.",
      "Normal B is continuous. Normal D jumps by the surface charge density.",
      "On a perfect electric conductor (PEC), tangential E and normal B are both zero.",
    ],
    formula: [
      "E1t = E2t",
      "n x (H2 - H1) = Js, with n pointing from medium 1 into medium 2",
      "B1n = B2n",
      "n . (D2 - D1) = rho_s",
    ],
  },
  "41.4": {
    summary: "The magnetic vector potential A is a vector field whose curl gives the magnetic flux density B. Writing the fields with potentials simplifies solving Maxwell's equations for a given source.",
    points: [
      "B = curl A. Because the divergence of a curl is zero, this automatically satisfies div B = 0.",
      "E = -grad(phi) - dA/dt. This form satisfies Faraday's law automatically.",
      "A is not unique. A gauge condition, such as the Lorenz gauge, fixes it.",
      "In the Lorenz gauge, A obeys a wave equation driven by the current density J.",
    ],
    formula: [
      "B = curl A",
      "E = -grad(phi) - dA/dt",
      "Lorenz gauge: div A + mu eps (dphi/dt) = 0",
      "Wave equation: laplacian(A) - mu eps (d2A/dt2) = -mu J",
    ],
  },
  "41.5": {
    summary: "The scalar potential phi, together with A, describes the electric field. In static problems, E = -grad(phi) alone, and phi satisfies Poisson's equation.",
    points: [
      "In the static case, E = -grad(phi) and phi obeys Poisson's equation.",
      "The voltage between points a and b is the potential difference phi_a - phi_b, which equals the negative line integral of E from b to a.",
      "In the Lorenz gauge, phi obeys a wave equation driven by the charge density rho_v.",
      "Potentials are a calculation tool. Only E and B are measurable.",
    ],
    formula: [
      "E = -grad(phi) (static case)",
      "laplacian(phi) = -rho_v / eps (Poisson's equation)",
      "phi_a - phi_b = -integral from b to a of E . dl",
    ],
  },
  "41.6": {
    summary: "A Green's function is the response of a system to a point source. Any source distribution can be written as a sum of point sources, so the total field is an integral of the Green's function weighted by the source.",
    points: [
      "For the free-space scalar Helmholtz equation, G(r, r') = exp(-j k R) / (4 pi R), where R = |r - r'|.",
      "The field from a distributed source f is the volume integral of G times f.",
      "Boundary conditions for layered media or waveguides are built into G. Those Green's functions are harder to find.",
      "This note assumes the e^(j omega t) time convention, so outgoing waves carry the phase factor exp(-j k R), and their amplitude falls as 1/R.",
    ],
    formula: [
      "(laplacian + k^2) G = -delta(r - r')",
      "G = exp(-j k R) / (4 pi R)",
      "u(r) = integral of G(r, r') f(r') dV'",
    ],
  },
  "41.7": {
    summary: "A dyadic Green's function is a 3 by 3 tensor that maps a current source to the electric or magnetic field it produces. Vector problems need it because the field direction depends on the direction of the source.",
    points: [
      "The electric field is an integral over the source volume of the dyadic Green's function dotted with the current density J.",
      "In free space, the dyadic is (I + grad(grad)/k^2) times the scalar Green's function g, where I is the identity dyadic.",
      "Dyadic Green's functions are used in method-of-moments solvers and in layered-media analysis, such as microstrip and planar antennas.",
      "Unverified: the sign and prefactor conventions differ between textbooks. Check the convention before using the formula.",
    ],
    formula: [
      "E(r) = -j omega mu integral of [I + grad(grad) / k^2] g(r, r') J(r') dV'",
      "g = exp(-j k R) / (4 pi R)",
    ],
  },
  "41.8": {
    summary: "Electromagnetic reciprocity says that, in a linear, passive medium without nonreciprocal materials, the coupling between two ports or points is the same in both directions. For a reciprocal two-port network, S21 equals S12.",
    points: [
      "Lorentz reciprocity: for two source and field pairs in the same linear medium, the cross-coupling terms are equal.",
      "Reciprocal networks have symmetric Z and Y matrices. Their S matrix is also symmetric.",
      "A DC-biased ferrite or a magnetized plasma breaks reciprocity. Isolators and circulators rely on this.",
      "For a linear antenna, the transmit and receive patterns are identical.",
    ],
    formula: [
      "S21 = S12 (reciprocal two-port)",
      "Z12 = Z21 and Y12 = Y21 (reciprocal network)",
    ],
  },
  "41.9": {
    summary: "Electromagnetic duality is a symmetry of the source-free Maxwell equations. Swapping E with H, eps with mu, and electric with magnetic currents turns one valid solution into another valid solution.",
    points: [
      "The usual substitutions are E to H, H to -E, eps to mu, mu to eps, and electric current J to magnetic current M.",
      "A physical electric dipole has a magnetic dual, a magnetic dipole, with the fields exchanged.",
      "Magnetic currents do not exist as physical sources. They are used in image theory and the equivalence principle because they simplify some problems.",
      "Under duality, impedance maps to admittance in the dual circuit, so a short circuit corresponds to an open circuit.",
    ],
  },
  "41.10": {
    summary: "The allowed modes of a waveguide are the solutions of an eigenvalue problem set by the cross-section shape and the boundary conditions. Each eigenvalue is a cutoff wavenumber kc, and each eigenfunction is a mode field pattern.",
    points: [
      "For propagation along z, the transverse field satisfies (laplacian_t + kc^2) psi = 0, with psi the mode function.",
      "Perfect-conductor walls fix the eigenvalues. A rectangular guide gives TE_mn and TM_mn modes.",
      "The propagation constant is beta = sqrt(k^2 - kc^2). A mode with k below kc is cut off and does not propagate.",
      "Cutoff frequency: fc = kc / (2 pi sqrt(mu eps)).",
    ],
    formula: [
      "laplacian_t(psi) + kc^2 psi = 0",
      "beta = sqrt(k^2 - kc^2)",
      "fc = kc / (2 pi sqrt(mu eps))",
    ],
    example: "A WR-90 rectangular guide has a = 22.86 mm. The TE10 cutoff is fc = c / (2a) = 3e8 / (2 x 0.02286) = 6.56 GHz.",
  },
  "41.11": {
    summary: "Waveguide modes are orthogonal over the guide cross-section. The z-component of the cross product of two different mode fields, e_m x h_n*, integrates to zero over the cross-section when m is not equal to n, so any field in the guide can be written as a sum of modes.",
    points: [
      "Orthogonality lets designers find the mode amplitudes at a step, junction, or discontinuity. Mode-matching methods rely on it.",
      "Each mode propagates independently with its own beta, so the modes can be treated separately in a sum.",
      "The normalization of each mode sets the power it carries. Mode amplitudes are often given in power-normalized form.",
      "Orthogonality holds for modes of the same guide under the same boundary conditions.",
    ],
    formula: [
      "integral over cross-section of (e_m x h_n*) . z_hat dA = 0 for m not equal to n",
      "integral over cross-section of (e_m x h_m*) . z_hat dA = 2 P_m",
      "P_m = (1/2) Re integral over cross-section of (e_m x h_m*) . z_hat dA (power of mode m)",
    ],
  },
  "41.12": {
    summary: "A field singularity is a point or edge where the ideal model predicts an infinite field. Real structures have rounded edges and finite conductivity, so the field there is large but finite.",
    points: [
      "Near a perfectly conducting edge or wedge with field-region angle alpha, the field varies as r^(pi/alpha - 1), where r is the distance from the edge.",
      "A sharp edge with alpha greater than pi gives a field that grows without limit at the edge in the ideal model.",
      "A point source, such as a point charge or current filament, gives a field that diverges at the source point.",
      "Meshes for numerical solvers are refined near sharp edges so that the singularity does not corrupt the solution.",
    ],
    formula: [
      "Edge field proportional to r^(pi/alpha - 1)",
    ],
  },
  "41.13": {
    summary: "A complex propagation constant gamma = alpha + j beta describes a wave in a lossy medium or guide. The real part alpha is the attenuation per unit length, and the imaginary part beta is the phase constant.",
    points: [
      "For a transmission line, gamma = sqrt((R + j omega L)(G + j omega C)).",
      "For a lossy dielectric, gamma = j omega sqrt(mu eps_c), where eps_c = eps' - j eps'' is the complex permittivity.",
      "Attenuation is given in nepers per meter. One neper equals 8.686 dB, so alpha in dB/m equals 8.686 times alpha in Np/m.",
    ],
    formula: [
      "gamma = alpha + j beta",
      "gamma = sqrt((R + j omega L)(G + j omega C))",
      "alpha (dB/m) = 8.686 x alpha (Np/m)",
    ],
    example: "A line with alpha = 0.1 Np/m attenuates by 0.1 x 8.686 = 0.869 dB/m. Over 10 m, the loss is 8.69 dB.",
  },
  "41.14": {
    summary: "Dispersion means the phase velocity or group velocity of a guided wave depends on frequency. In a waveguide, the cutoff of each mode makes beta a nonlinear function of frequency, so pulses spread as they travel.",
    points: [
      "Phase velocity is vp = omega / beta. Group velocity is vg = d(omega)/d(beta).",
      "For an empty waveguide mode, vp is greater than c and vg is less than c. Their product equals c^2.",
      "Dispersion broadens pulses. Dispersion compensation designs use controlled group delay to correct this.",
      "Microstrip is dispersive because its field spans air and substrate, so its effective permittivity changes with frequency.",
    ],
    formula: [
      "vp = omega / beta",
      "vg = d(omega)/d(beta)",
      "vp x vg = c^2 (empty waveguide TE or TM mode)",
      "beta = sqrt(k^2 - kc^2)",
    ],
    example: "A WR-90 guide (fc = 6.56 GHz) at 10 GHz has k = 209.4 rad/m, kc = 137.4 rad/m, and beta = 158 rad/m. Then vp = omega / beta is about 3.98 x 10^8 m/s, and vg = c^2 / vp is about 2.26 x 10^8 m/s.",
  },
  "41.15": {
    summary: "An anisotropic medium has properties that depend on direction. Permittivity or permeability becomes a tensor, so the field direction and wave velocity depend on polarization and propagation direction.",
    points: [
      "D = [eps] E, where [eps] is a 3 by 3 tensor. A uniaxial crystal has one special axis.",
      "A gyrotropic medium, such as a DC-biased ferrite, has a permeability tensor with off-diagonal terms. This gives nonreciprocal effects such as Faraday rotation.",
      "Waves in an anisotropic medium can split into modes with different propagation constants. This is called birefringence.",
    ],
    formula: [
      "D = [eps] E",
      "B = [mu] H",
      "Gyrotropic medium (Polder tensor): [mu] = [[mu, -j kappa, 0], [j kappa, mu, 0], [0, 0, mu0]]",
    ],
  },
  "41.16": {
    summary: "In a nonlinear medium, polarization is not proportional to the field. Frequency mixing and harmonic generation occur, so the output contains frequencies that were not in the input.",
    points: [
      "The polarization series is P = eps0 (chi1 E + chi2 E^2 + chi3 E^3 + ...). Even-order terms vanish in centrosymmetric materials.",
      "Two tones at f1 and f2 create products at 2f1, 2f2, f1 + f2, f1 - f2, and other mixed frequencies.",
      "The Kerr effect is a refractive-index change proportional to intensity. It is important in optical fibers.",
      "Superposition does not hold, so frequency-domain analysis needs harmonic balance or time-domain methods.",
    ],
    formula: [
      "P = eps0 (chi1 E + chi2 E^2 + chi3 E^3)",
    ],
    example: "Tones at 1.00 GHz and 1.01 GHz produce third-order mixing products at 2 x 1.00 - 1.01 = 0.99 GHz and 2 x 1.01 - 1.00 = 1.02 GHz.",
  },
  "41.17": {
    summary: "A time-varying medium has properties, such as permittivity or permeability, that change with time, often through an external pump. The wave equation then has time-dependent coefficients, and a wave can gain new frequency components.",
    points: [
      "Frequency is not conserved in the way it is in static media. A wave can acquire sidebands at omega0 plus or minus n times the modulation frequency.",
      "Standard eigenmode analysis does not apply, because the coefficients change with time.",
      "Time-modulated transmission lines and parametric systems are used in research to produce frequency conversion and gain.",
    ],
    formula: [
      "eps(t) = eps0 (1 + m cos(omega_m t))",
      "Sideband frequencies: omega0 +/- n omega_m",
    ],
  },
  "41.18": {
    summary: "An electromagnetic inverse problem finds the source, scatterer, or material properties from measured field data. The forward problem predicts the field from a known source; the inverse problem reverses that direction and is usually ill-posed.",
    points: [
      "Ill-posed problems amplify measurement noise. Regularization, such as Tikhonov regularization, is needed for a stable solution.",
      "Examples include microwave imaging, near-field antenna measurement reconstruction, and ground-penetrating radar.",
      "Iterative optimization (for example, Gauss-Newton) and Bayesian methods are common solution approaches.",
      "Different sources can produce the same far field, so prior information is often needed to pick a unique answer.",
    ],
    formula: [
      "Tikhonov regularization: minimize ||A x - b||^2 + lambda ||x||^2",
    ],
  },
  "41.19": {
    summary: "Computational electromagnetics (CEM) solves Maxwell's equations numerically when no closed-form solution exists. The main methods are FDTD, FEM, MoM, and high-frequency asymptotic methods.",
    points: [
      "FDTD (finite-difference time-domain) steps the fields in time on a Yee grid. It is simple to code but needs a fine mesh.",
      "FEM (finite element method) handles complex geometry and materials. It suits waveguide and cavity problems.",
      "MoM (method of moments) solves an integral equation for surface currents. It is efficient for open radiators and thin conductors.",
      "High-frequency methods, such as physical optics and the geometrical theory of diffraction, approximate very large structures.",
      "For cubic cells in 3D, the FDTD time step must satisfy the Courant limit dt <= dx / (c sqrt(3)).",
    ],
    formula: [
      "FDTD Courant limit (3D, cubic cells): dt <= dx / (c sqrt(3))",
    ],
    example: "With dx = 1 mm, dt <= 1e-3 / (3e8 x 1.732) = 1.92 ps.",
  },
  "41.20": {
    summary: "Electromagnetic optimization adjusts design variables, such as geometry and dimensions, to meet performance targets. Each step runs an EM solver, which is slow, so surrogate models and adjoint gradients reduce the number of solver runs.",
    points: [
      "Objectives can be S-parameter targets, bandwidth, efficiency, or radiation pattern. Constraints can include size and manufacturability.",
      "Gradient-based methods need sensitivities. Adjoint methods compute all sensitivities with about one extra solver run.",
      "Surrogate-based methods, such as space mapping and kriging models, replace most solver calls.",
      "Global methods, such as genetic algorithms and particle swarm optimization, search more widely but need many more evaluations.",
    ],
  },
  "42.1": {
    summary: "Carrier transport describes how electrons and holes move in a semiconductor under an electric field and concentration gradients. Current has a drift part and a diffusion part, and mobility sets how fast carriers move at low field.",
    points: [
      "At low field, drift velocity is v = mu E, where mu is the mobility.",
      "Diffusion current is q D dn/dx. The Einstein relation links the diffusion coefficient to mobility: D = mu kT / q.",
      "Mobility falls with higher doping and higher temperature because of impurity and lattice scattering.",
      "Electrons have higher mobility than holes in silicon and GaAs, which favors NMOS and n-type devices.",
    ],
    formula: [
      "v_d = mu E",
      "J_n = q n mu_n E + q D_n dn/dx",
      "D = mu kT / q",
    ],
    example: "Electrons in lightly doped silicon have a mobility of about 1400 cm^2/(V s). At E = 1 kV/cm, the drift velocity is 1400 x 1000 = 1.4 x 10^6 cm/s.",
  },
  "42.2": {
    summary: "At high electric fields, carrier velocity stops rising in proportion to the field. Carriers gain energy faster than the lattice removes it, so the field-velocity relation becomes nonlinear.",
    points: [
      "Carriers gain energy from the field faster than they lose it to phonons, so their effective temperature rises above the lattice temperature.",
      "In GaAs and InP, the velocity-field curve peaks and then falls. This is negative differential mobility.",
      "In GaAs, electrons transfer to heavier, slower valleys at high field, which causes the negative differential mobility.",
      "Device simulators use field-dependent mobility models, such as the Caughey-Thomas model, to capture this behavior.",
    ],
    formula: [
      "Caughey-Thomas: mu(E) = mu0 / [1 + (mu0 E / v_sat)^beta]^(1/beta)",
    ],
  },
  "42.3": {
    summary: "Velocity saturation is the limit where carrier drift velocity stops increasing with field, at about 1 x 10^7 cm/s in silicon. It limits current in short MOSFETs and sets their transit frequency.",
    points: [
      "In silicon, electrons saturate near 1 x 10^7 cm/s. Holes saturate at a lower velocity.",
      "In a short-channel MOSFET, saturation current is set by v_sat rather than mobility: I = W Cox v_sat (Vgs - Vt).",
      "For short channels, the transit frequency is limited to roughly v_sat / (2 pi L).",
      "Velocity saturation reduces the gain from shrinking gate length below a certain point.",
    ],
    formula: [
      "I_D(sat) = W Cox v_sat (Vgs - Vt)",
      "fT ~ v_sat / (2 pi L) (short-channel approximation)",
    ],
    example: "For L = 100 nm and v_sat = 1 x 10^5 m/s, fT is about 1e5 / (2 pi x 1e-7) = 1.6 x 10^11 Hz, or about 160 GHz. This uses the approximation above.",
  },
  "42.4": {
    summary: "Hot carriers have energies well above thermal energy because of high electric fields. Some carriers gain enough energy to enter the gate oxide or create interface traps, which shifts device parameters over time.",
    points: [
      "Impact ionization creates electron-hole pairs when carriers gain roughly 1.5 times the bandgap energy, about 1.7 eV in silicon, because momentum conservation raises the threshold above Eg.",
      "Hot-carrier injection into the gate oxide shifts the threshold voltage over time.",
      "For NMOS, substrate current and hot-carrier damage peak at high drain voltage and moderate gate voltage.",
      "Lightly doped drain (LDD) structures reduce the peak lateral field near the drain.",
    ],
  },
  "42.5": {
    summary: "Short-channel effects appear when the channel length is comparable to the depletion widths of the source and drain. They change MOSFET behavior away from long-channel theory.",
    points: [
      "Threshold roll-off: the threshold voltage falls as channel length decreases.",
      "Drain-induced barrier lowering (DIBL): drain voltage lowers the source barrier, which raises leakage and makes Vt depend on Vds.",
      "Channel-length modulation raises output conductance, which lowers the intrinsic gain.",
      "Subthreshold slope degrades, so leakage current rises at a given gate voltage.",
    ],
    formula: [
      "Id = (1/2) k (Vgs - Vt)^2 (1 + lambda Vds) (channel-length modulation)",
    ],
  },
  "42.6": {
    summary: "Quantum confinement occurs when carriers are restricted in one or more dimensions to a size comparable to their de Broglie wavelength. Energy levels become discrete, and the density of states changes.",
    points: [
      "In a quantum well, electrons form discrete subbands along the confinement direction and move freely in the plane.",
      "Confinement raises the lowest energy level above the band edge and changes the density of states.",
      "A heterojunction creates a triangular well that confines the 2DEG in HEMTs.",
      "Layers in quantum wells are typically a few nanometers thick, which sets the energy spacing.",
    ],
    formula: [
      "Infinite well energy: E_n = n^2 h^2 / (8 m* L^2)",
    ],
    example: "For the ground state of a 10 nm GaAs well (m* = 0.067 m0), E1 = h^2 / (8 m* L^2). With the free-electron mass, h^2 / (8 m0 L^2) = 3.76 meV, so E1 = 3.76 / 0.067 = 56 meV.",
  },
  "42.7": {
    summary: "A heterojunction joins two semiconductors with different bandgaps. The band offsets at the interface create barriers or wells that control carrier flow in HBTs and HEMTs.",
    points: [
      "Band alignments are classified as Type I (straddling), Type II (staggered), and Type III (broken gap).",
      "A wide-bandgap emitter in an HBT blocks hole injection back into the emitter, which raises current gain.",
      "AlGaAs/GaAs and AlGaN/GaN are common RF heterojunctions.",
      "Lattice mismatch strains the layers and creates defects, so growth must be lattice-matched or strain-managed.",
    ],
  },
  "42.8": {
    summary: "A two-dimensional electron gas (2DEG) is a sheet of electrons confined at a heterojunction interface. The electrons have high mobility in the plane because they are separated from the dopants that created them.",
    points: [
      "In AlGaAs/GaAs, modulation doping places electrons in the GaAs, away from the donor atoms, so mobility stays high.",
      "In AlGaN/GaN, spontaneous and piezoelectric polarization create a sheet density of about 1 x 10^13 cm^-2 without intentional doping.",
      "Sheet resistance follows from the sheet density and mobility.",
      "The gate controls the 2DEG density, so 2DEG devices are field-effect devices.",
    ],
    formula: [
      "Rsh = 1 / (q n_s mu)",
      "n_s in m^-2 and mu in m^2/(V s)",
    ],
    example: "With n_s = 1 x 10^13 cm^-2 (1 x 10^17 m^-2) and mu = 2000 cm^2/(V s) (0.2 m^2/(V s)), Rsh = 1 / (1.602e-19 x 1e17 x 0.2) = 312 ohms per square.",
  },
  "42.9": {
    summary: "A high-electron-mobility transistor (HEMT) uses a 2DEG as its channel. Electrons avoid ionized-impurity scattering, so the device gets high transconductance and high frequency response.",
    points: [
      "The gate sits on a thin barrier layer, such as AlGaAs or AlGaN, above the 2DEG.",
      "Barrier thickness and doping set the threshold voltage. Recessed or p-GaN gates give enhancement-mode devices.",
      "The transit frequency is approximately gm / (2 pi Cgs), and it rises as gate length shrinks.",
      "Gate leakage, current collapse from surface traps, and self-heating limit performance.",
    ],
    formula: [
      "fT ~ gm / (2 pi Cgs)",
    ],
  },
  "42.10": {
    summary: "GaN devices use a wide bandgap, about 3.4 eV, and a high breakdown field, which gives high power density and high voltage operation at RF. Polarization in AlGaN/GaN creates a high-density 2DEG without doping.",
    points: [
      "The breakdown field of GaN is roughly 3 to 3.5 MV/cm, compared with about 0.3 MV/cm for silicon.",
      "High electron velocity and high 2DEG density support high power density at GHz frequencies.",
      "Traps at the surface and in the buffer cause dispersion and current collapse. Passivation and field plates reduce them.",
      "Substrate choice trades thermal performance against cost. SiC has high thermal conductivity, while Si and sapphire are lower cost.",
    ],
  },
  "42.11": {
    summary: "SiGe is a silicon-germanium alloy whose bandgap narrows as the germanium fraction rises. In SiGe HBTs, a graded germanium profile in the base creates a built-in field that speeds up electrons.",
    points: [
      "Grading the germanium profile across the base creates a built-in drift field that shortens the base transit time.",
      "Strain from the lattice mismatch with silicon changes the band structure and carrier mobility.",
      "Unverified: advanced SiGe HBT processes report fT and fmax above 300 GHz. Exact values depend on the process and vendor.",
      "SiGe is compatible with silicon CMOS processing, so BiCMOS integration is practical.",
    ],
  },
  "42.12": {
    summary: "RF CMOS scaling reduces gate length to raise fT and fmax. Lower supply voltage, short-channel effects, and noise change the design trade-offs, so analog RF performance does not scale in the same way as digital logic.",
    points: [
      "A shorter gate raises fT, but the intrinsic gain (gm times ro) falls, which lowers analog gain per stage.",
      "A lower supply voltage reduces headroom, which limits stacked (cascode) stages and linearity.",
      "A thinner gate oxide raises gate leakage and its noise.",
      "Gate resistance and interconnect parasitics limit fmax, which is often below fT in scaled nodes.",
    ],
    formula: [
      "fT ~ gm / (2 pi Cgg)",
      "Intrinsic gain A0 = gm ro",
    ],
  },
  "42.13": {
    summary: "Transistor noise comes from thermal noise in resistive regions, shot noise from current crossing a barrier, and flicker (1/f) noise at low frequency. These mechanisms set the minimum noise figure of an LNA.",
    points: [
      "Thermal noise (Johnson noise) has a voltage spectral density 4 k T R, in V^2/Hz.",
      "Shot noise has a current spectral density 2 q I, in A^2/Hz. It appears in junction devices and gate leakage.",
      "MOSFET channel noise has a current spectral density 4 k T gamma gm. The factor gamma is about 2/3 for long channels and higher for short channels.",
      "Flicker noise dominates at low offset frequencies and affects oscillators and mixers.",
    ],
    formula: [
      "Thermal: v_n^2 = 4 k T R (V^2/Hz)",
      "Shot: i_n^2 = 2 q I (A^2/Hz)",
      "MOSFET channel: i_n^2 = 4 k T gamma gm",
    ],
    example: "A 50 ohm resistor at 290 K has v_n = sqrt(4 x 1.38e-23 x 290 x 50) = 0.9 nV/sqrt(Hz).",
  },
  "42.14": {
    summary: "Nonlinear device models describe how a transistor's current and charge depend on voltage at large signal. They predict compression, harmonics, and intermodulation, which are needed for PA and mixer design.",
    points: [
      "The static I-V model gives Id as a fitted nonlinear function of Vgs and Vds. Angelov and Curtice-type forms are common.",
      "Charge functions give Qg and Qd, so the voltage-dependent capacitances Cgs and Cgd follow from them.",
      "Derivatives of the I-V and charge functions give the small-signal parameters at each bias point.",
      "Models are checked against DC, S-parameter, and large-signal load-pull measurements.",
    ],
  },
  "42.15": {
    summary: "Charge-based models describe a transistor using the charge stored at each terminal, not only the current. Because they conserve charge, the capacitance matrix is consistent, and transient and harmonic simulations agree.",
    points: [
      "Terminal charges Qg, Qd, Qs, and Qb are the main state variables in the model.",
      "Capacitances are derivatives of charge: Cij = dQi/dVj. This makes the capacitance matrix consistent.",
      "For a four-terminal device, the four terminal charges sum to zero.",
      "MOSFET compact models such as BSIM-CMG and PSP are charge-based.",
    ],
    formula: [
      "Cij = dQi / dVj",
      "Qg + Qd + Qs + Qb = 0 (four-terminal device)",
    ],
  },
  "42.16": {
    summary: "Compact models are simplified device equations, physics-based or empirical, with a set of fitted parameters. Circuit simulators use them to design ICs without solving device physics in every simulation.",
    points: [
      "MOSFET compact models include BSIM (BSIM3, BSIM4, BSIM-CMG) and PSP.",
      "Bipolar and HBT models include VBIC and HICUM. HEMT and GaN models include Angelov-type models.",
      "Parameter extraction from measured DC, S-parameter, noise, and load-pull data sets the model accuracy.",
      "A model must scale correctly across device sizes and bias ranges.",
    ],
  },
  "42.17": {
    summary: "Self-heating is the temperature rise of a device caused by its own power dissipation. Channel temperature rises with power and thermal resistance, which lowers mobility and gain and affects reliability.",
    points: [
      "Channel temperature is the ambient temperature plus thermal resistance times dissipated power.",
      "Thermal resistance depends on the substrate and layout. GaN on SiC has lower thermal resistance than GaN on Si.",
      "Higher temperature lowers mobility and transconductance and raises leakage.",
      "In multi-finger devices, thermal feedback can make current unevenly distributed and can cause thermal runaway.",
    ],
    formula: [
      "Tch = Ta + Rth x Pdiss",
    ],
    example: "With Ta = 85 C, Rth = 10 K/W, and Pdiss = 5 W, Tch = 85 + 10 x 5 = 135 C.",
  },
  "42.18": {
    summary: "Breakdown is the voltage or field at which a device conducts a large current, usually through avalanche multiplication at a junction. Breakdown voltage limits the operating voltage and therefore the output power of a PA.",
    points: [
      "Junction breakdown occurs by avalanche multiplication in the high-field depletion region.",
      "BVdss (drain-source breakdown with the gate shorted) and BVgd (gate-drain breakdown) are common transistor ratings.",
      "The maximum RF voltage swing is set by breakdown, which limits the output power.",
      "GaN has a high breakdown field, so it supports a larger RF voltage swing than Si or GaAs at the same size.",
    ],
    formula: [
      "Pout = (Vmax - Vknee)^2 / (2 Ropt), with Ropt = (Vmax - Vknee) / Imax",
    ],
    example: "A device with a 20 V peak voltage swing and 2 A peak current delivers P = 0.5 x 20 x 2 = 20 W.",
  },
  "42.19": {
    summary: "Reliability mechanisms are the physical processes that degrade RF transistors slowly under bias, temperature, and RF stress. The main ones are hot-carrier degradation, bias temperature instability (BTI), electromigration, and charge trapping in GaN.",
    points: [
      "Hot-carrier injection and BTI shift the threshold voltage and reduce transconductance over time.",
      "Electromigration in metal lines forms voids and opens. Black's equation models its lifetime as a function of current density and temperature.",
      "GaN current collapse occurs when trapped electrons reduce the drain current after high-voltage stress.",
      "Lifetime is commonly modeled with an Arrhenius term for temperature and a power law for current density.",
    ],
    formula: [
      "Black's equation: MTTF = A J^(-n) exp(Ea / (k T))",
    ],
  },
  "42.20": {
    summary: "Process variation is the spread of device parameters across wafers, lots, and die, caused by fabrication tolerances. It shifts threshold voltage, doping, oxide thickness, and dimensions, which changes RF gain, noise, and yield.",
    points: [
      "Main sources include lithography (critical dimension), implant dose, oxide thickness, and stress.",
      "Local mismatch between nearby devices depends on device area. The Pelgrom model gives sigma(Vt) = A_Vt / sqrt(W L).",
      "Global variation shifts all devices on a wafer or die together. Corner analysis and Monte Carlo simulation cover it.",
      "Small mismatch changes gain, phase, and offset in RF circuits, so designs use statistical analysis and calibration.",
    ],
    formula: [
      "Pelgrom model: sigma(Vt) = A_Vt / sqrt(W L)",
    ],
    example: "With A_Vt = 3 mV x um (an assumed value for this example), W = 1 um, and L = 0.1 um, sigma(Vt) = 3 / sqrt(0.1) = 9.5 mV.",
  },
  "43.1": {
    summary: "A complete RF transceiver chip combines the transmit and receive chains, the local oscillator, the frequency synthesizer, and often the data converters and digital control on one die or package. The architecture sets how the chip is split between analog and digital.",
    points: [
      "The receive path has LNA, mixer, baseband filters, variable-gain amplifier, and ADC. The transmit path has DAC, filter, upconverter, driver, and PA.",
      "A frequency synthesizer (a PLL with a VCO) generates the LO for both paths.",
      "Power management, calibration, and digital control interfaces such as SPI and MIPI RFFE are also integrated.",
      "The PA, SAW or BAW filters, and the antenna switch often remain off-chip.",
    ],
  },
  "43.2": {
    summary: "A multi-band RFIC covers several frequency bands on one chip. It needs switchable matching networks, multi-band or tunable LNAs, and an LO generator that tunes across all bands.",
    points: [
      "Band selection uses switched inductors or capacitors, or banks of varactors, in the matching networks.",
      "A multi-band LNA uses either a wideband input or several parallel paths selected by switches.",
      "The LO generator needs several VCO sub-bands or a wide tuning range to cover all bands.",
      "Switches add loss and parasitics, and each added band adds calibration work.",
    ],
  },
  "43.3": {
    summary: "A wideband RFIC covers a large fractional bandwidth with one signal path, as in software-defined radios and spectrum monitors. It uses broadband matching, distributed amplifiers, and wideband mixers, and it trades off noise and linearity.",
    points: [
      "Distributed amplifiers get wide bandwidth by spreading gain stages along artificial transmission lines.",
      "Wideband LNAs use resistive-feedback or common-gate input matching.",
      "Wideband mixers and sampling front ends trade conversion gain for bandwidth.",
      "Strong out-of-band signals can compress or desensitize the front end, so wideband receivers need high dynamic range.",
    ],
  },
  "43.4": {
    summary: "A highly integrated radio places most of the RF, analog, and digital functions on one chip with few external parts. This reduces size, cost, and power, but makes isolation and calibration harder.",
    points: [
      "Typical on-chip items are the LNA, low-power PA, synthesizer, ADC and DAC, and digital baseband.",
      "High-Q filters (SAW or BAW), the crystal reference, and a high-power PA often stay off-chip.",
      "Transmit and receive paths can couple through the substrate and supply, so isolation is a central design problem.",
      "Bluetooth, Wi-Fi, and low-power IoT transceivers are typical examples.",
    ],
  },
  "43.5": {
    summary: "Mixed-signal co-design develops the RF, digital, and data-converter sections together, so that noise, timing, and power interactions are controlled. Teams that design the sections separately often miss these coupling effects.",
    points: [
      "Digital switching injects noise into the substrate and supply, which can degrade the LNA and PLL.",
      "Clock jitter sets the SNR of ADCs and DACs, so clock generation and distribution are part of the co-design.",
      "Co-simulation of analog and digital blocks, with planned shared supplies and grounds, finds problems early.",
      "Partitioning decides which functions are analog and which are digital. This choice sets power and area.",
    ],
    formula: [
      "SNR limit from clock jitter = -20 log10(2 pi f_in sigma_t)",
    ],
    example: "For a 1 GHz input with 100 fs rms jitter, SNR = -20 log10(2 pi x 1e9 x 1e-13) = 64 dB.",
  },
  "43.6": {
    summary: "Noise-cancellation LNAs use an auxiliary path so that the noise of the input device is canceled at the output. The total noise figure ends up lower than that of a simple common-source or common-gate stage.",
    points: [
      "A noise-cancelling LNA combines a main amplifier with an auxiliary path. The noise contributions from the two paths cancel at the output.",
      "This technique is common in wideband LNAs, where simple matching would add more noise.",
      "Cancellation depends on matching between the two paths. Mismatch limits how much noise is canceled.",
      "The cost is extra power and area, and the auxiliary path adds some noise of its own.",
    ],
  },
  "43.7": {
    summary: "Feedforward linearization subtracts the distortion of a main amplifier from its output. An auxiliary path carries only the distortion, so the method avoids the stability problems of feedback, but it needs precise gain and phase matching.",
    points: [
      "Two loops are used. A carrier-cancellation loop isolates the distortion, and an error-cancellation loop subtracts it from the main output.",
      "The delay and amplitude of the two paths must match closely, usually to a fraction of a dB and a few degrees.",
      "Efficiency is low because the error amplifier and delay line consume power.",
      "The method has been used in base-station amplifiers.",
    ],
  },
  "43.8": {
    summary: "Feedback linearization uses negative feedback to reduce the distortion and gain variation of an amplifier. Loop gain reduces the nonlinear error, but stability and bandwidth limit how much feedback can be used.",
    points: [
      "Distortion is reduced by roughly the factor 1 + T, where T is the loop gain at the frequency of interest.",
      "Feedback lowers the gain by the same factor, so it trades gain for linearity.",
      "At RF, loop delay limits the usable bandwidth. Local feedback around a single stage works better than a long loop.",
      "Stability must be checked with phase margin and gain margin.",
    ],
    formula: [
      "Closed-loop gain = A / (1 + A beta)",
      "Distortion with feedback ~ open-loop distortion / (1 + T)",
    ],
    example: "A loop gain T = 10 (20 dB) reduces distortion by a factor of 11 and lowers the gain by the same factor of 11, about 21 dB (20.8 dB exactly, since 20 log10(11) = 20.8).",
  },
  "43.9": {
    summary: "Calibration-aware architectures include sensors, injection points, and control logic so that the chip can measure and correct its own errors, such as offset, gain, phase, and LO leakage. This relaxes analog tolerances and raises yield.",
    points: [
      "Typical calibration targets are DC offset, IQ gain and phase mismatch, LO leakage, PA gain and phase, and filter center frequency.",
      "The architecture needs test access points and a digital engine that applies corrections, often stored in a lookup table.",
      "Calibration takes time and power, so it usually runs at startup or in idle periods.",
      "Calibration corrects static errors and slow drift. Fast effects need other techniques.",
    ],
  },
  "43.10": {
    summary: "Digitally assisted RF circuits use digital control and correction loops to tune analog circuits, such as filters, oscillators, and amplifiers. The analog section processes the signal, and the digital section handles tuning and compensation.",
    points: [
      "Digital tuning words set the capacitor banks in LC oscillators and filters in place of manual trimming.",
      "Background calibration runs continuously to track temperature changes and aging.",
      "Digital IQ correction and digital predistortion are common examples.",
      "The circuits are less sensitive to process and temperature, and each analog block needs less design effort.",
    ],
  },
  "43.11": {
    summary: "A self-calibrating transceiver measures its own performance in the field and corrects it without external test equipment. It uses on-chip loopback paths, built-in sensors, and digital correction algorithms.",
    points: [
      "Loopback paths connect the transmitter to the receiver so the chip can measure gain, phase, and linearity.",
      "Algorithms adjust bias, gain, and IQ correction until the measured error is below a set threshold.",
      "Calibration runs at startup and periodically, often triggered by temperature changes or elapsed time.",
      "Loopback covers only part of the signal chain, so errors in the antenna path and switches are not corrected.",
    ],
  },
  "43.12": {
    summary: "A reconfigurable RFIC changes its standard, band, bandwidth, or power mode under software control. It uses switched or tunable building blocks, so one chip can serve several radio standards.",
    points: [
      "Reconfigurable blocks include switched capacitor banks, programmable filters, variable-gain amplifiers, and LO dividers set by digital control.",
      "Software-defined radio is the main use case, where the mode changes with a firmware update.",
      "Switches and control logic add parasitics, which can reduce performance compared with a fixed design.",
      "Switching time and the calibration needed after a mode change must be considered in the design.",
    ],
  },
  "43.13": {
    summary: "Ultra-low-power RFICs minimize power for short-range links, such as sensors and wearables. They trade range, data rate, or sensitivity for lower current, and they usually rely on duty cycling and wake-up receivers.",
    points: [
      "Receiver power is dominated by the LNA, mixer, LO, and baseband. Each block is scaled to the minimum performance the link needs.",
      "Duty cycling keeps the radio off most of the time and wakes it for short bursts, which lowers the average power.",
      "A wake-up receiver listens at very low power and turns on the main radio only when needed.",
    ],
    formula: [
      "Average power = P_active x D + P_sleep x (1 - D), where D is the duty cycle",
    ],
    example: "A radio drawing 10 mW when active, at a 1% duty cycle, with 1 uW sleep power, averages 10 x 0.01 + 0.001 x 0.99 = 0.101 mW, or about 101 uW.",
  },
  "43.14": {
    summary: "RFIC floorplanning places blocks on the die to control coupling, supply drop, and wire length. Sensitive blocks such as LNAs and VCOs are kept away from digital and power blocks, and signal and supply routes are planned early.",
    points: [
      "Keep the LNA input away from the PA output and from digital clock lines.",
      "Place the VCO and LO distribution away from switching circuits, and keep LO wires short.",
      "Use separate supply domains and decoupling for the PA, the LNA, and the digital blocks.",
      "Guard rings and substrate contacts around sensitive blocks reduce coupling.",
    ],
  },
  "43.15": {
    summary: "Substrate isolation reduces coupling through the silicon substrate between blocks. Noise and signals spread through the conductive substrate, so guard rings, deep trenches, and high-resistivity substrates limit this path.",
    points: [
      "Guard rings are grounded p+ or n+ diffusion rings around a sensitive block. They collect injected carriers.",
      "Deep trench isolation and buried layers block the substrate path more strongly than surface guard rings.",
      "High-resistivity substrates reduce substrate loss and coupling at RF.",
      "Isolation in dB is the aggressor-to-victim power ratio, so a larger number means less coupling from the aggressor into the victim.",
    ],
  },
  "43.16": {
    summary: "On-chip electromagnetic coupling is the mutual inductance and capacitance between nearby on-chip inductors, transmission lines, and interconnect. It shifts resonances and causes unwanted feedthrough between blocks.",
    points: [
      "Two nearby inductors couple through mutual inductance M. This shifts their tuning and changes their Q.",
      "The coupling coefficient is k = M / sqrt(L1 L2). Spiral inductors are separated or shielded to reduce it.",
      "Patterned ground shields and orthogonal layout reduce magnetic coupling.",
      "Simple lumped models miss this coupling, so EM simulation is used to capture it.",
    ],
    formula: [
      "k = M / sqrt(L1 L2)",
    ],
    example: "Two 1 nH spirals with M = 0.2 nH have k = 0.2 / sqrt(1 x 1) = 0.2.",
  },
  "43.17": {
    summary: "Design for manufacturability (DFM) chooses layouts, rules, and tolerances so that the design yields well in fabrication. For RF, the focus is on metal density, device matching, and layout rules that keep passive values within the process spread.",
    points: [
      "Follow the foundry design rules and recommended layouts, including minimum widths, spacing, and via counts.",
      "Metal fill and its density affect inductor values and substrate loss, so fill rules matter for passives.",
      "Matched pairs use multi-finger, common-centroid layouts to reduce gradient-induced mismatch.",
      "Post-layout EM and parasitic extraction confirm that the design still meets its targets.",
    ],
  },
  "43.18": {
    summary: "Yield modeling predicts the fraction of die that meet all specifications, using statistical models of process variation. It guides decisions on design margin, redundancy, and calibration.",
    points: [
      "Yield is the fraction of die where all specifications pass. Monte Carlo simulation estimates it.",
      "Parametric yield depends on how far each specification limit sits from the mean relative to the spread.",
      "A one-sided limit at 3 sigma passes about 99.87% of parts.",
      "Calibration raises effective yield by correcting parameters that would otherwise fail.",
    ],
    formula: [
      "One-sided yield at n sigma = Phi(n), where Phi is the standard normal CDF",
      "Phi(3) = 0.99865",
    ],
  },
  "43.19": {
    summary: "Reliability-aware design sets bias, current density, temperature, and layout so that the chip meets its lifetime target. It uses stress models for hot carriers, electromigration, and thermal effects during design, not only after failures appear.",
    points: [
      "Check interconnect current density against electromigration limits for the target lifetime.",
      "Keep transistor bias inside the safe operating area, and limit hot-carrier stress at peak voltage and current.",
      "Place power devices away from sensitive circuits and provide heat-spreading paths.",
      "Use lifetime models, such as Black's equation and the Arrhenius law, to estimate MTTF at the operating temperature.",
    ],
  },
  "43.20": {
    summary: "Architectural optimization chooses the overall structure, such as receiver topology, IF plan, and analog and digital partitioning, to meet system specifications at the lowest power and area. It works through budgeting and trade-off analysis across the chain.",
    points: [
      "The link budget and system budget (noise, linearity, gain) set the targets for each block.",
      "Topologies such as superheterodyne, direct-conversion, and low-IF are compared on image rejection, DC offset, power, and complexity.",
      "Cascade formulas for gain, noise figure, and IIP3 guide how the budget is split between blocks.",
      "Simulation-based optimization explores the trade-offs between power, noise figure, and linearity.",
    ],
    formula: [
      "Friis: F_total = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 G2) + ...",
    ],
    example: "An LNA with NF = 2 dB (F = 1.585) and gain 15 dB (G = 31.6), followed by a mixer with NF = 10 dB (F = 10): F_total = 1.585 + 9 / 31.6 = 1.87, or 2.72 dB.",
  },
  "44.1": {
    summary: "At large signal, a transistor's current and charge do not follow a straight line. This nonlinearity causes gain compression, harmonics, and intermodulation, which set the linearity and efficiency limits of a PA.",
    points: [
      "Gain compression: output power levels off as input rises. The 1 dB compression point (P1dB) is the standard measure.",
      "Harmonics appear at 2f, 3f, and higher. Harmonic terminations control the shape of the voltage and current waveforms.",
      "Two tones produce third-order intermodulation products at 2f1 - f2 and 2f2 - f1.",
      "The output swing is limited by the knee voltage and by breakdown at the drain.",
    ],
    formula: [
      "IM3 products at 2f1 - f2 and 2f2 - f1",
    ],
  },
  "44.2": {
    summary: "Large-signal device models predict transistor behavior over the full voltage and current range of a PA, including compression, harmonics, and thermal effects. They are used in harmonic balance simulation.",
    points: [
      "The model includes nonlinear current and charge functions, plus parasitic elements such as gate and drain resistance.",
      "Model extraction uses pulsed I-V, load-pull, and multi-harmonic measurements.",
      "The model is reliable only within the bias and frequency range where it was measured. Extrapolation is unreliable.",
      "GaN devices can need extra model terms for traps and thermal effects.",
    ],
  },
  "44.3": {
    summary: "Harmonic balance (HB) is a frequency-domain method for simulating nonlinear circuits. It enforces Kirchhoff's current law at each harmonic and is standard for PA and mixer simulation.",
    points: [
      "The circuit is split into linear and nonlinear parts. The linear part is solved in the frequency domain, and the nonlinear part is evaluated in the time domain and transformed.",
      "The unknowns are the harmonic voltages. The equations are the current balances at each harmonic.",
      "The number of harmonics kept sets both accuracy and simulation cost.",
      "HB handles multi-tone inputs directly and gives intermodulation products as outputs.",
    ],
    formula: [
      "F(V) = I_linear(V) + I_nonlinear(V) = 0, at each harmonic",
    ],
  },
  "44.4": {
    summary: "The load line is the locus of voltage and current that the device sees, set by the load resistance and the supply. Nonlinear load-line analysis uses the device's actual I-V curves rather than a straight line to find the output swing.",
    points: [
      "For a class A or AB stage, the optimum load is Ropt = (Vmax - Vknee) / Imax.",
      "The output power is maximized when the load matches Ropt.",
      "A load below Ropt lets the current reach Imax first, so the current swing is capped and the voltage swing falls. Output power falls as well.",
      "The knee voltage and the dynamic I-V curves shape the real load line.",
    ],
    formula: [
      "Ropt = (Vmax - Vknee) / Imax",
      "Pout = (Vmax - Vknee) x Imax / 2",
    ],
    example: "With Vmax = 28 V, Vknee = 2 V, and Imax = 4 A, Ropt = 26 / 4 = 6.5 ohms and Pout = 26 x 4 / 2 = 52 W.",
  },
  "44.5": {
    summary: "Harmonic impedance engineering sets the impedance the transistor sees at 2f, 3f, and higher, which shapes the voltage and current waveforms and raises efficiency. Class F and inverse class F depend on this approach.",
    points: [
      "Ideal class F: a short at 2f and an open at 3f. The current becomes half-sine-like, and the voltage approaches a square wave.",
      "Inverse class F reverses this harmonic pattern.",
      "Harmonic terminations are defined at the device reference plane, so package parasitics change them.",
      "Output capacitance shifts the harmonic impedances in real devices, so large-signal models are needed.",
    ],
    formula: [
      "Ideal class F: Z(2f) = 0 and Z(3f) = infinity",
    ],
  },
  "44.6": {
    summary: "Continuous-mode PAs (classes A, AB, B, and C) keep the device conducting for part of each RF cycle. The conduction angle, which is the fraction of the cycle over which the device conducts, sets the class and its efficiency-linearity trade-off.",
    points: [
      "Class A conducts over the full 360 degrees. It is the most linear, with a maximum efficiency of 50% with an ideal choke load.",
      "Class B conducts over 180 degrees and has a maximum efficiency of pi/4, or 78.5%.",
      "Class AB conducts between 180 and 360 degrees and sits between A and B in both efficiency and linearity.",
      "Class C conducts for less than 180 degrees. Its efficiency is higher, but gain and linearity are lower.",
    ],
    formula: [
      "Class A maximum efficiency = 50% (ideal, choke-fed)",
      "Class B maximum efficiency = pi/4 = 78.5%",
    ],
    example: "A class B stage delivering 10 W at its maximum efficiency draws 10 / 0.785 = 12.7 W from the supply and dissipates 2.7 W.",
  },
  "44.7": {
    summary: "A Doherty amplifier pairs a carrier amplifier with a peaking amplifier and uses load modulation to keep high efficiency at back-off power. The peaking amplifier turns on at higher drive, which keeps the carrier amplifier near saturation.",
    points: [
      "The carrier amplifier is class AB, and the peaking amplifier is class C. Their outputs combine through a quarter-wave line.",
      "Ideal Doherty efficiency is 78.5% at peak power and also at 6 dB back-off. A class B stage at 6 dB back-off reaches only about 39%.",
      "Bandwidth is limited by the quarter-wave combiner. Wideband designs use lumped or multi-section networks.",
      "An asymmetric Doherty uses different device sizes for the carrier and the peaking amplifier to extend the back-off range.",
    ],
    formula: [
      "Ideal Doherty efficiency at 6 dB back-off = pi/4 = 78.5%",
    ],
  },
  "44.8": {
    summary: "A multi-way Doherty amplifier uses one carrier amplifier and two or more peaking amplifiers. The peaking amplifiers turn on in sequence as the input rises, which extends high efficiency to deeper back-off.",
    points: [
      "In an ideal three-way Doherty, efficiency peaks at 6 dB and 9.5 dB back-off.",
      "Each peaking amplifier turns on at a different input level, and the combining network needs an impedance transformation for each branch.",
      "Practical efficiency is below the ideal value because of device parasitics and combiner loss.",
      "Multi-way Doherty designs are used in high-PAPR base-station and mmWave amplifiers.",
    ],
    formula: [
      "Last ideal peak back-off for N-way Doherty = 20 log10(N) dB (N = 3 gives 9.5 dB)",
    ],
  },
  "44.9": {
    summary: "A load-modulated balanced amplifier (LMBA) combines two identical amplifiers through 90-degree hybrids. Load modulation through the combiner keeps efficiency high at back-off, as in a Doherty, but both devices are the same size.",
    points: [
      "Two identical PAs are fed by a 90-degree input hybrid and combined by an output hybrid.",
      "At low drive, one PA carries the signal. At high drive, both PAs are active, and the load they see is modulated.",
      "The balanced topology is more tolerant of load mismatch than a Doherty, because the reflected power is directed to an isolated port.",
    ],
  },
  "44.10": {
    summary: "A broadband PA delivers power and efficiency over a wide frequency range, often one octave or more. Matching, device output impedance, and harmonic control are all harder over a wide band.",
    points: [
      "A PA that covers one octave (for example, 1 to 2 GHz) has a fractional bandwidth of about 67%, and such designs are called broadband.",
      "Broadband matching uses multi-section or resistive networks. The Bode-Fano limit sets the best achievable match for a given device load.",
      "Gain flatness and efficiency vary across the band, so designers trade one against the other.",
      "Harmonic terminations must hold across the band, which needs wideband harmonic control.",
    ],
    formula: [
      "Bode-Fano limit for a parallel RC load: integral of ln(1 / |Gamma|) d(omega) <= pi / (R C)",
    ],
  },
  "44.11": {
    summary: "Envelope tracking (ET) modulates the PA supply voltage so that it follows the signal envelope. The transistor then stays near saturation at every instant, which raises efficiency at back-off power, at the cost of a supply modulator.",
    points: [
      "A modulator, usually a fast DC-DC converter with a linear assist stage, tracks the envelope and sets the drain supply.",
      "The RF PA is biased near saturation, so efficiency stays high across the envelope range.",
      "Modulator efficiency and bandwidth limit the overall efficiency. The tracking bandwidth must exceed the envelope bandwidth of the signal.",
      "ET is used in 4G and 5G handsets, where the signals have high peak-to-average power ratio (PAPR).",
    ],
  },
  "44.12": {
    summary: "Digital predistortion (DPD) applies the inverse of the PA's nonlinearity to the baseband signal, so the combined chain is more linear. An adaptive algorithm updates the DPD coefficients from measurements of the PA output.",
    points: [
      "The DPD function is designed to cancel the PA's compression and memory distortion.",
      "The indirect learning architecture estimates the inverse PA model from the PA input and output samples.",
      "Coefficients are updated with least squares, LMS, or recursive least squares (RLS).",
      "The feedback receiver must be linear enough and sample the PA output at a bandwidth wide enough for the signal.",
    ],
  },
  "44.13": {
    summary: "The Volterra series is a general nonlinear model whose output is a sum of convolutions of the input with kernels of increasing order. It captures memory effects, but the number of coefficients grows quickly with order and memory depth.",
    points: [
      "The output is a sum over orders n of integrals of kernel h_n times the product of delayed input samples x(t - tau_i).",
      "A full Volterra model has many kernel coefficients, so practical models truncate the order and memory depth.",
      "Pruned Volterra models keep only the significant terms, which reduces computation.",
      "The memory polynomial and generalized memory polynomial are reduced forms of the Volterra series.",
    ],
    formula: [
      "y(t) = sum over n of integral of h_n(tau_1, ..., tau_n) x(t - tau_1) ... x(t - tau_n) d(tau_1) ... d(tau_n)",
    ],
  },
  "44.14": {
    summary: "The memory polynomial is a reduced Volterra model that describes the PA output as a sum of delayed input terms, each multiplied by a polynomial in the input envelope, and it is widely used for DPD.",
    points: [
      "The model works on the complex baseband envelope x(n). Each term is x(n - m) |x(n - m)|^(k - 1).",
      "The nonlinearity order K and the memory depth M set the number of complex coefficients, K (M + 1).",
      "The coefficients are estimated by least squares from measured input and output data.",
      "The model works well for mild memory effects. Strong memory from wide bandwidth or thermal effects may need extra terms.",
    ],
    formula: [
      "y(n) = sum over k = 1..K and m = 0..M of a_km x(n - m) |x(n - m)|^(k - 1)",
      "Number of coefficients = K (M + 1)",
    ],
    example: "A model with K = 5 and M = 3 has 5 x 4 = 20 complex coefficients.",
  },
  "44.15": {
    summary: "Thermal memory effects occur when the PA's junction temperature follows the signal envelope. Gain and phase then depend on past power, through a thermal time constant that is much slower than the electrical response.",
    points: [
      "Junction temperature follows the average dissipation. Thermal time constants range from microseconds to milliseconds, depending on packaging.",
      "Gain and phase drift with junction temperature, which causes errors in the DPD model.",
      "A thermal memory term in the model, or a temperature sensor with compensation, reduces these errors.",
      "The effect is strongest for signals with long bursts of high envelope power.",
    ],
  },
  "44.16": {
    summary: "Electrical memory effects come from bias networks, traps, and reactive elements that respond on time scales comparable to the signal envelope. They make the PA output depend on past input samples, which distorts wideband signals.",
    points: [
      "Sources include the bias network impedance at envelope frequencies, trap-related dispersion in GaN, and reactances in the matching networks.",
      "Memory at the envelope frequency appears as asymmetry between the two IM3 products.",
      "Better bias-line decoupling and electrical memory terms in the DPD model reduce the effect.",
      "Electrical memory generally grows as the signal bandwidth grows.",
    ],
  },
  "44.17": {
    summary: "A nonlinear PA can oscillate or show spurious behavior that small-signal analysis does not predict. Stability must be checked under large-signal drive, across temperature, and with mismatched loads.",
    points: [
      "Small-signal stability factors, such as K and mu, are necessary but not sufficient for a PA.",
      "Common problems are low-frequency oscillation from the bias network and parasitic oscillation at sub-harmonics or high frequencies.",
      "Checks include large-signal power sweeps, load-pull across a range of VSWR, and time-domain tests.",
      "Stabilizing resistors, gate or drain RC networks, and damped bias lines are standard remedies.",
    ],
    formula: [
      "Rollett K factor: K = (1 - |S11|^2 - |S22|^2 + |Delta|^2) / (2 |S12 S21|), with Delta = S11 S22 - S12 S21. Unconditional stability needs K > 1 and |Delta| < 1.",
    ],
  },
  "44.18": {
    summary: "PA design trades efficiency against linearity. High efficiency requires operation near saturation, where compression and distortion increase, and backing off from saturation improves linearity at a cost in efficiency.",
    points: [
      "Class A is linear with low efficiency. Class AB is a moderate compromise. Class B and C are more efficient but more distorting.",
      "Output back-off (OBO) of 6 dB or more improves linearity, but at a large efficiency cost.",
      "Digital predistortion lets a PA run closer to saturation while still meeting ACLR and EVM limits.",
      "A practical comparison uses the efficiency achieved at a given ACLR or EVM, not peak efficiency alone.",
    ],
    formula: [
      "Output back-off OBO (dB) = P_sat - P_out",
    ],
  },
  "44.19": {
    summary: "Wideband PA optimization adjusts matching, bias, and harmonic terminations to maximize efficiency and output power over a broad band. It uses EM and nonlinear simulation together with numerical optimizers.",
    points: [
      "Cost functions combine output power, efficiency, gain flatness, and stability across the band.",
      "Design variables include matching element values, bias points, and harmonic terminations.",
      "Multi-objective optimizers, such as genetic algorithms or gradient methods, explore the trade-off surface.",
      "Results must be checked against load-pull measurements, because simulation models may not match the device at every frequency.",
    ],
  },
  "44.20": {
    summary: "PA co-design with digital baseband develops the PA, its predistortion, and the baseband processing as one system. The DPD model, PA bias, and signal crest factor are chosen together to meet efficiency and linearity specifications.",
    points: [
      "The baseband sets the signal's crest factor (PAPR), which determines the back-off needed and the efficiency achieved.",
      "Crest factor reduction (CFR) lowers the PAPR before the PA, at a cost in EVM.",
      "The DPD and PA parameters are chosen jointly, and the feedback path is part of the design.",
      "Co-design also covers supply modulation (envelope tracking) control and sample-rate planning.",
    ],
  },
  "45.1": {
    summary: "Oscillator phase noise is the random fluctuation of an oscillator's phase. It appears as sidebands around the carrier and is reported as L(f), the noise power in a 1 Hz bandwidth at offset f, relative to the carrier, in dBc/Hz.",
    points: [
      "Phase noise and timing jitter describe the same random phase fluctuation, in different units.",
      "Near the carrier, phase noise in many oscillators falls steeply with offset (about 1/f^3). Farther out it flattens to a noise floor.",
      "Integrating L(f) over a band gives the total rms phase error, which converts to rms jitter.",
    ],
    formula: [
      "L(f) = 10 log10( noise power in 1 Hz at offset f / carrier power ) dBc/Hz",
      "sigma_phi = sqrt( 2 x integral of L(f) df ) rad, for small rms phase error",
      "sigma_t = sigma_phi / (2 pi f0)",
    ],
    example: "Assume a flat L = -120 dBc/Hz from 1 kHz to 1 MHz on a 1 GHz carrier. The integral is 1e-12 x 999000 = 9.99e-7 rad^2, so sigma_phi = sqrt(2 x 9.99e-7) = 1.41 mrad. Jitter = 1.41e-3 / (2 pi x 1e9) = 225 fs rms.",
  },
  "45.2": {
    summary: "Leeson's model gives a simple closed-form estimate of oscillator phase noise. It shows how noise factor, signal power, tank Q, and the flicker corner frequency set L(f).",
    points: [
      "The model has three regions: a 1/f^3 region below the flicker corner fc, a 1/f^2 region between fc and f0/(2Q), and a flat floor beyond f0/(2Q).",
      "Higher loaded Q and higher signal power both reduce L(f). Higher noise factor F increases it.",
      "Unverified: the overall constant (1/2 in front, or 2 in some texts) differs between textbooks. Check the convention in the source before using absolute dBc/Hz values.",
    ],
    formula: [
      "L(f) = 10 log10{ (F k T / (2 Ps)) x [1 + (f0 / (2 Q f))^2] x (1 + fc / f) }",
      "k = 1.38e-23 J/K, T in kelvin, Ps = signal power in watts",
    ],
    example: "F = 2, T = 300 K, Ps = 1 mW, f0 = 1 GHz, Q = 10, offset 1 MHz, flicker term ignored. The bracket is 1 + (1e9 / (2 x 10 x 1e6))^2 = 1 + 2500 = 2501. The prefactor is 2 x 4.14e-21 / (2 x 1e-3) = 4.14e-18. The product is 1.04e-14, or about -139.8 dBc/Hz.",
  },
  "45.3": {
    summary: "Noise upconversion is the process that moves low-frequency device noise, mainly flicker (1/f) noise, to offsets near the carrier. It is one of the main reasons oscillators have close-in phase noise.",
    points: [
      "The oscillator's periodic switching action mixes low-frequency noise from transistors and bias circuits up to the carrier.",
      "Upconversion sets the 1/f^3 region of phase noise, so the flicker corner frequency is a key design number.",
      "Symmetric circuit topologies and large oscillation swing reduce how much 1/f noise is converted.",
    ],
  },
  "45.4": {
    summary: "Flicker noise conversion is the step where a device's 1/f noise becomes oscillator phase noise. In an oscillator, the converted noise has a 1/f^3 slope near the carrier.",
    points: [
      "Flicker noise has a power spectrum that falls as 1/f. After conversion to phase, the close-in slope is steeper, around 1/f^3.",
      "The flicker corner is where the 1/f^3 region meets the 1/f^2 region on a phase-noise plot. Designers read it from measured plots.",
      "Lower flicker noise in the active devices and a larger, more symmetric oscillation waveform lower the close-in phase noise.",
    ],
  },
  "45.5": {
    summary: "AM-to-PM conversion is the change in output phase caused by a change in input amplitude. It is common in amplifiers near compression and in oscillators with amplitude variation.",
    points: [
      "AM-to-PM turns amplitude noise into phase noise, which adds to the oscillator or amplifier's phase error.",
      "In modulated signals, AM-to-PM causes phase errors that appear as EVM (error vector magnitude) degradation.",
      "Operating a power amplifier further below compression reduces AM-to-PM, at the cost of efficiency.",
    ],
    formula: [
      "AM-to-PM coefficient k = change in output phase (degrees) / change in input power (dB)",
    ],
    example: "A power amplifier's output phase shifts by 3 degrees when its input power changes by 6 dB. The AM-to-PM coefficient is 3 / 6 = 0.5 degrees per dB.",
  },
  "45.6": {
    summary: "The impulse sensitivity function (ISF) describes how strongly a current impulse at each point in an oscillator's cycle shifts its phase. It is the basis of the Hajimiri-Lee phase-noise theory.",
    points: [
      "The ISF, Gamma(x), is periodic over one oscillation cycle. An impulse has the largest phase effect where Gamma is large.",
      "The rms value of Gamma sets the white-noise contribution to phase noise, which gives the 1/f^2 region.",
      "The DC value of Gamma, combined with flicker noise, sets the 1/f^3 region.",
    ],
    formula: [
      "Phase shift from a current impulse: delta_phi = (1 / q_max) x integral of Gamma(omega0 x tau) i(tau) d tau",
      "q_max = maximum charge swing on the node capacitance",
    ],
  },
  "45.7": {
    summary: "In an LC oscillator, phase noise depends mainly on the tank Q, the oscillation power, and the noise of the active devices. The Leeson model is the usual starting point for estimating it.",
    points: [
      "Doubling the loaded Q lowers the 1/f^2 region of phase noise by about 6 dB (because the Q term is squared).",
      "Larger oscillation amplitude lowers phase noise, but supply voltage and device breakdown limit the amplitude.",
      "Unverified: typical on-chip spiral inductor Q values are often cited around 5 to 20. Confirm with the process design kit for the actual technology and frequency.",
    ],
  },
  "45.8": {
    summary: "Ring oscillators are made of an odd number of delay stages connected in a loop. They have no high-Q resonator, so their phase noise is usually higher than that of LC oscillators at the same power.",
    points: [
      "Each delay stage adds noise. Phase noise generally rises with more stages and falls with more power per stage.",
      "Ring oscillators give wide tuning range and small area, which suit clocks and synthesizers with relaxed phase-noise targets.",
      "Their phase noise is set by the stage design, not by a resonator Q, so an LC oscillator is usually preferred when phase noise is critical.",
    ],
  },
  "45.9": {
    summary: "In a PLL, each noise source reaches the output through its own transfer function. Reference and divider noise pass through a low-pass response, and VCO noise passes through a high-pass response.",
    points: [
      "Reference and divider noise are low-pass filtered by the closed loop, so they appear inside the loop bandwidth.",
      "VCO noise is suppressed inside the loop bandwidth and passes outside it.",
      "The loop bandwidth sets the crossover between these two regions, so choosing it is a trade-off between reference noise and VCO noise.",
    ],
    formula: [
      "Open-loop gain G(s); closed-loop reference-to-output transfer H(s) = G(s) / (1 + G(s))",
      "VCO-to-output transfer = 1 / (1 + G(s)) = 1 - H(s)",
    ],
  },
  "45.10": {
    summary: "Charge-pump noise is the current noise from switching and mismatch in the charge pump. It is injected into the loop filter, so it reaches the PLL output after the loop filter and the VCO gain.",
    points: [
      "Charge-pump current noise produces in-band phase noise that rises with the divider ratio N.",
      "A larger charge-pump current lowers its effect on phase noise, but it can increase reference spurs and power.",
      "Mismatch between the up and down currents also causes reference spurs, so matching is part of the noise design.",
    ],
  },
  "45.11": {
    summary: "Divider noise is the phase noise added by the frequency divider in the PLL feedback path. Because the divider sits inside the loop, its noise appears in-band at the output.",
    points: [
      "In a simplified model, divider noise at the output rises by 20 log10(N) relative to the noise at the divider input.",
      "A low-noise prescaler or a divider with a lower division ratio reduces this contribution.",
      "Divider noise is in-band, so it cannot be removed by the loop filter.",
    ],
    example: "A divider with -150 dBc/Hz noise at its input, used at N = 1000, adds about 20 log10(1000) = 60 dB. The in-band output noise is about -150 + 60 = -90 dBc/Hz.",
  },
  "45.12": {
    summary: "Reference noise is the phase noise of the PLL's reference oscillator. Inside the loop bandwidth, it reaches the output multiplied by the divider ratio N.",
    points: [
      "In-band output noise from the reference rises by 20 log10(N) above the reference noise.",
      "A low-noise crystal reference, or a higher reference frequency with a lower N, reduces the output noise.",
      "Outside the loop bandwidth, reference noise is attenuated by the loop filter.",
    ],
    example: "A reference with -160 dBc/Hz noise and N = 100 gives in-band output noise of about -160 + 40 = -120 dBc/Hz.",
  },
  "45.13": {
    summary: "Fractional-N quantization noise comes from switching the divide ratio between integer values to reach a fractional average ratio. The rounding error in that switching becomes phase noise at the output.",
    points: [
      "Output frequency is fref x (N + F/M), where F/M is the fractional part of the divide ratio.",
      "Without shaping, the rounding error repeats and creates noise and spurs. A sigma-delta modulator spreads and shapes this error.",
      "A larger modulus M gives finer frequency steps but needs a more complex modulator.",
    ],
    formula: [
      "fout = fref x (N + F/M)",
    ],
    example: "fref = 26 MHz, N = 100, F/M = 0.25. fout = 26 MHz x 100.25 = 2606.5 MHz.",
  },
  "45.14": {
    summary: "A sigma-delta modulator controls the divider's fractional ratio. It pushes its quantization noise to high offset frequencies, where the PLL loop filter can attenuate it.",
    points: [
      "The noise transfer function of an order-L modulator is (1 - z^-1)^L. This is a high-pass shape.",
      "Higher order gives more noise suppression near the carrier, but more noise at high offsets that the loop must filter.",
      "Higher-order modulators can become unstable, so the order is a design trade-off.",
    ],
    formula: [
      "Quantization noise shaping at frequency f: |NTF|^2 = (2 sin(pi f / fs))^(2L), where fs is the modulator clock rate and L is the order",
    ],
    example: "For L = 2 at f = fs / 100, |NTF|^2 = (2 sin(pi / 100))^4 = (0.0628)^4 = 1.56e-5, or about -48.1 dB.",
  },
  "45.15": {
    summary: "Fractional spurs are discrete tones at the output that appear when the fractional error repeats in a pattern. They appear at offsets tied to the fractional step and are a main limit in fractional-N synthesizers.",
    points: [
      "A repeating fractional pattern puts energy into discrete spurs instead of spreading it as noise.",
      "Common causes include charge-pump and DAC mismatch, nonlinear effects in the phase detector, and reference feedthrough.",
      "Dithering, higher-order modulation, charge-pump linearization, and calibration reduce spurs.",
    ],
  },
  "45.16": {
    summary: "Deterministic jitter is timing jitter from repeatable, bounded sources. It has a fixed peak-to-peak value and can often be predicted or reduced by finding and removing the cause.",
    points: [
      "Common sources are periodic supply noise from switching regulators, crosstalk from nearby clocks, data-dependent effects, and duty-cycle distortion.",
      "It appears in the spectrum as discrete spurs, not as broadband noise.",
      "It is measured as a peak-to-peak value, and it adds directly to random jitter in a total jitter budget.",
    ],
  },
  "45.17": {
    summary: "Random jitter comes from random noise, mainly thermal and flicker noise in devices. It is usually modeled as Gaussian, so its peak-to-peak value grows as the number of samples grows.",
    points: [
      "Random jitter is described by its rms value. Its peak-to-peak value depends on the bit error rate (BER) target.",
      "Random jitter from white noise sets the 1/f^2 region of oscillator phase noise.",
      "Total jitter combines the deterministic part and the random part, with the random part scaled by the Q factor for the BER.",
    ],
    formula: [
      "TJ(BER) = DJ + 2 x Q(BER) x RJ",
      "For BER = 1e-12, Q is about 7.03",
    ],
    example: "With DJ = 10 ps and RJ = 1 ps rms, TJ at BER 1e-12 = 10 + 2 x 7.03 x 1 = 24.1 ps.",
  },
  "45.18": {
    summary: "Integrated phase noise is the total rms phase error over a chosen offset band. It converts L(f) into a single number that can be compared with system requirements such as jitter limits.",
    points: [
      "The result depends on the integration band. Always report the band, for example 1 kHz to 40 MHz.",
      "The conversion to rms phase and jitter assumes the rms phase error is small, well below 1 rad.",
      "Integrating over too narrow a band misses far-offset noise, and too wide a band can include spurs that are not noise.",
    ],
    formula: [
      "sigma_phi = sqrt( 2 x integral of L(f) df ) rad",
      "Jitter = sigma_phi / (2 pi f0)",
    ],
    example: "Assume a flat L = -110 dBc/Hz from 1 kHz to 10 MHz on a 2 GHz carrier. The integral is 1e-11 x 9.999e6 = 9.999e-5 rad^2, so sigma_phi = sqrt(2 x 9.999e-5) = 14.1 mrad. Jitter = 0.0141 / (2 pi x 2e9) = 1.13 ps rms.",
  },
  "45.19": {
    summary: "Low-jitter clocks are clock sources and distribution networks designed to keep timing error small. Clock jitter limits the signal-to-noise ratio of data converters and the error rate of high-speed links.",
    points: [
      "Crystal and SAW/BAW oscillators, with a clean PLL reference, give the lowest jitter.",
      "For a sampled input at frequency fin, the jitter-limited SNR is -20 log10(2 pi fin sigma_t).",
      "Supply noise, layout coupling, and clock-buffer noise add jitter after the source, so distribution design matters.",
    ],
    formula: [
      "SNR_jitter = -20 log10(2 pi x fin x sigma_t)",
    ],
    example: "A 1 GHz input sampled with 100 fs rms clock jitter has SNR_jitter = -20 log10(2 pi x 1e9 x 1e-13) = 64.0 dB.",
  },
  "45.20": {
    summary: "Frequency synthesis optimization is the process of choosing loop bandwidth, reference frequency, divider ratio, VCO, and filter values to meet phase-noise, spur, lock-time, and power targets together.",
    points: [
      "A wider loop bandwidth suppresses VCO noise but passes more reference and charge-pump noise. A narrower loop does the reverse.",
      "Lower spurs need more filtering, which usually slows lock time.",
      "Lock time is roughly inversely proportional to loop bandwidth, so the bandwidth choice links phase noise, spurs, and settling time.",
    ],
  },
  "46.1": {
    summary: "Aperture theory treats an antenna as a finite opening with a known electric field distribution. The far-field pattern is the Fourier transform of that aperture field.",
    points: [
      "A uniform aperture gives a sinc-shaped pattern. The first sidelobe of a uniform line aperture is about -13.3 dB.",
      "Tapering the aperture field lowers the sidelobes and widens the main beam.",
      "Directivity follows from the effective area, so a larger aperture gives higher gain.",
    ],
    formula: [
      "D = 4 pi A_eff / lambda^2",
      "A_eff = aperture efficiency x physical aperture area",
    ],
    example: "A 0.5 m^2 aperture with 100 percent efficiency at 10 GHz (lambda = 0.03 m) has D = 4 pi x 0.5 / 0.03^2 = 6981, or about 38.4 dBi.",
  },
  "46.2": {
    summary: "Integral-equation methods solve for the currents on a surface or wire by enforcing boundary conditions with an integral over the Green's function. Only the surfaces are discretized, not the whole volume.",
    points: [
      "The electric field integral equation (EFIE) and magnetic field integral equation (MFIE) are the standard forms.",
      "Unknowns exist only on conductors and surfaces, which reduces the problem size compared with volume methods.",
      "The resulting matrices are dense, so memory and solve time grow fast with the number of unknowns.",
    ],
  },
  "46.3": {
    summary: "Array synthesis chooses the amplitude and phase of each element so the array pattern meets a target. Common targets are a fixed sidelobe level, a beamwidth, or a shaped beam.",
    points: [
      "Dolph-Chebyshev weights give equal sidelobes at a chosen level, with the narrowest main beam for that level.",
      "Taylor weights give a controlled set of close-in sidelobes and lower far-out sidelobes.",
      "Weights can be found from a desired pattern by Fourier-type methods or by numerical optimization.",
    ],
    formula: [
      "Uniform linear array factor: AF = sin(N psi / 2) / sin(psi / 2), with psi = k d cos(theta) + beta",
    ],
  },
  "46.4": {
    summary: "Nonuniform arrays use element spacing, sizes, or excitations that vary across the aperture. This shapes the pattern beyond what a uniform array can do.",
    points: [
      "Changing the spacing can lower sidelobes, but unequal spacing also changes the grating-lobe behavior.",
      "Element patterns and mutual coupling differ between elements in a nonuniform array, so the simple array-factor model is less accurate.",
      "Designs are usually checked with full-wave simulation or measurement.",
    ],
  },
  "46.5": {
    summary: "Sparse arrays use fewer active elements than a filled array of the same aperture. Element positions are chosen to reduce cost, weight, or grating lobes, at the cost of higher sidelobes.",
    points: [
      "Thinned arrays switch off some elements from a filled layout. Overall sidelobes rise as elements are removed.",
      "Minimum-redundancy layouts place elements so that all spacings are different, which spreads the sidelobe energy.",
      "The trade-off is fewer elements and lower cost against higher sidelobes and lower total array gain and directivity.",
    ],
  },
  "46.6": {
    summary: "Conformal arrays place elements on a curved surface, such as an aircraft fuselage or a radome. Their pattern depends on the local surface orientation of each element.",
    points: [
      "Each element has its own pattern, set by the local surface normal, so the array factor alone is not enough.",
      "Mutual coupling and curvature change the impedance and pattern, so the design needs element patterns from simulation or measurement.",
      "Conformal arrays avoid protruding antennas, which lowers drag and radar cross section.",
    ],
  },
  "46.7": {
    summary: "Mutual coupling is the electromagnetic interaction between array elements. Mutual coupling compensation corrects the excitations or matching so the array performs as designed.",
    points: [
      "The impedance matrix Z relates element voltages to currents by V = Z I.",
      "Compensation applies the inverse coupling matrix to the excitations, or uses a decoupling network.",
      "Coupling is strongest when elements are closely spaced, typically below about half a wavelength.",
    ],
    formula: [
      "V = Z I, so the compensated currents are I = Z^-1 V",
    ],
  },
  "46.8": {
    summary: "Active impedance is the impedance an array element presents when every element is driven. It differs from the isolated element impedance because of mutual coupling.",
    points: [
      "It depends on the excitation of all elements and on the scan angle.",
      "A mismatch in active impedance causes scan loss and reduces the power accepted at that angle.",
      "Active impedance is used to predict scan blindness and to design the matching network.",
    ],
    formula: [
      "Z_active,n = V_n / I_n, measured or computed with all elements excited",
    ],
  },
  "46.9": {
    summary: "An embedded element pattern is the radiation pattern of one element when all the other elements are present and excited. It includes the effects of mutual coupling and the surrounding structure.",
    points: [
      "It differs from the isolated element pattern, especially at wide scan angles.",
      "The array pattern is the weighted sum of the embedded element patterns with their phase terms.",
      "It is found from full-wave simulation or from an active element pattern measurement.",
    ],
  },
  "46.10": {
    summary: "Array scan blindness is a condition where, at certain scan angles, the array reflects almost all incident power and radiates very little. The active reflection coefficient approaches unit magnitude at those angles.",
    points: [
      "It usually occurs when a Floquet mode couples to a surface wave or when the element pattern has a null in the scan direction.",
      "It is more likely in wide-scan arrays with tight spacing or thick dielectric layers.",
      "It is checked by plotting the active reflection coefficient against scan angle.",
    ],
    formula: [
      "Active reflection coefficient: Gamma_a = (Z_active - Z0) / (Z_active + Z0)",
    ],
  },
  "46.11": {
    summary: "Grating lobes are extra radiation peaks with the same strength as the main beam. They appear when the element spacing is too large for the scan angle, because the array phase repeats at other angles.",
    points: [
      "The grating lobe at angle theta_g satisfies sin(theta_g) = sin(theta0) - m lambda / d, for integer m not equal to zero.",
      "To scan to theta0 without grating lobes, the spacing must satisfy d < lambda / (1 + |sin(theta0)|).",
      "At broadside (theta0 = 0), the limit is d < lambda.",
    ],
    formula: [
      "d_max = lambda / (1 + |sin(theta0)|)",
    ],
    example: "For scan to 40 degrees, d_max = lambda / (1 + sin 40) = lambda / 1.643 = 0.609 lambda. A spacing of 0.6 lambda is just inside the limit.",
  },
  "46.12": {
    summary: "Wideband beamforming must keep the beam pointed correctly across a wide band. Phase-shifter beamforming works at one frequency but causes beam squint, where the beam angle changes with frequency.",
    points: [
      "A phase shift is fixed in degrees, so the time delay it implies changes with frequency. This moves the beam.",
      "Beam squint limits the usable fractional bandwidth of phase-shifted arrays.",
      "True-time-delay beamforming, covered in 46.13, removes the squint.",
    ],
    formula: [
      "Phase-shifted array steered to theta0 at f0: sin(theta(f)) = (f0 / f) x sin(theta0)",
    ],
    example: "An array steered to 30 degrees at 10 GHz points at sin(theta) = (10 / 11) x 0.5 = 0.455, or 27.0 degrees, at 11 GHz.",
  },
  "46.13": {
    summary: "True-time-delay arrays steer the beam with time delays instead of phase shifts. Because delay is independent of frequency, the beam direction stays fixed across the band.",
    points: [
      "Each element or subarray gets a delay that is proportional to its position in the array.",
      "Delay lines can be switched or distributed. They add loss, size, and cost compared with phase shifters.",
      "This approach is used where the required fractional bandwidth is too large for phase shifting.",
    ],
    formula: [
      "Delay per element step: tau = d sin(theta0) / c",
    ],
    example: "With element spacing d = 15 mm and scan angle 30 degrees, the delay step is 0.015 x 0.5 / 3e8 = 25 ps per element.",
  },
  "46.14": {
    summary: "Hybrid beamforming combines analog beamforming on subarrays with digital beamforming across subarray outputs. It reduces the number of RF chains and converters compared with full digital beamforming.",
    points: [
      "Analog phase shifters set the beam within each subarray. Digital weights combine the subarray signals.",
      "The number of simultaneous beams is limited by the number of RF chains.",
      "Hybrid beamforming is common in millimeter-wave 5G and massive MIMO systems, where full digital arrays would be too costly in power.",
    ],
  },
  "46.15": {
    summary: "Digital beamforming gives each element its own ADC and DAC. Weights are applied in the digital domain, which allows multiple simultaneous beams and adaptive nulls.",
    points: [
      "Full flexibility: several beams can be formed at once, and each can be reshaped in software.",
      "Power, cost, and data rate grow with the number of elements.",
      "Every channel must be calibrated, since channel errors appear directly in the beam pattern.",
    ],
  },
  "46.16": {
    summary: "Adaptive beamforming sets array weights from the received data so that the output signal-to-interference-plus-noise ratio (SINR) is maximized or interferers are nulled.",
    points: [
      "The minimum variance distortionless response (MVDR) weights keep the desired direction gain fixed and minimize output power.",
      "The covariance matrix must be estimated from snapshots. A common rule of thumb is about 2N snapshots for N elements to keep average SINR loss near 3 dB (Reed-Mallett-Brennan rule).",
      "Errors in the steering vector or calibration reduce the nulls and can cause the desired signal to be cancelled.",
    ],
    formula: [
      "MVDR weights: w = R^-1 a / (a^H R^-1 a)",
      "R = covariance matrix of the received snapshots, a = steering vector of the desired direction",
    ],
  },
  "46.17": {
    summary: "Array calibration measures the amplitude and phase error of each channel and corrects them. It is needed because channel errors and mutual coupling change the pattern from the design.",
    points: [
      "Errors include element gain and phase differences, cable and component mismatch, and drift with temperature and age.",
      "Calibration methods include far-field measurement, near-field scanning, built-in couplers, and noise injection.",
      "Calibration must be repeated when temperature or aging changes the channel response.",
    ],
  },
  "46.18": {
    summary: "Antenna-array optimization chooses element count, spacing, weights, and geometry to meet targets for gain, sidelobe level, beamwidth, and cost, within limits on size and power.",
    points: [
      "The objective is a weighted combination of the performance targets, and the constraints set the limits.",
      "Common methods include gradient search, genetic algorithms, particle swarm optimization, and convex optimization for the weights.",
      "Optimized designs must be checked with full-wave simulation, because the array-factor model ignores coupling.",
    ],
  },
  "46.19": {
    summary: "Antenna-in-package co-design designs the antenna and the RF circuit together inside the package. The package substrate and the interconnect become part of the antenna and the matching network.",
    points: [
      "The package substrate affects antenna efficiency, bandwidth, and surface-wave excitation.",
      "The antenna impedance and the chip's input or output impedance are matched as one design.",
      "Dielectric loss in the package stack-up reduces efficiency, so material choice matters.",
    ],
  },
  "46.20": {
    summary: "Large-scale array architectures are designs for arrays with hundreds to thousands of elements. They split the array into subarrays and distribute beamforming, power, and calibration across the structure.",
    points: [
      "Subarray tiling reduces design and test complexity, because one tile is repeated across the aperture.",
      "Thermal management, power distribution, and interconnect often limit the design more than the RF performance does.",
      "Calibration and data bandwidth must scale with the number of elements.",
    ],
  },
  "47.1": {
    summary: "The method of moments (MoM) converts an integral equation into a matrix equation. It expands the unknown current in basis functions and tests the equation to get a linear system.",
    points: [
      "MoM works well for wire antennas, open structures, and metal surfaces, because only the surfaces are discretized.",
      "The impedance matrix is dense, so memory grows with the square of the number of unknowns.",
      "Solution is done by direct or iterative linear solvers.",
    ],
    formula: [
      "[Z][I] = [V], where Z is the impedance matrix, I the unknown current coefficients, and V the excitation",
    ],
    example: "With N = 1000 unknowns, a dense complex double-precision matrix needs 1000 x 1000 x 16 bytes = 16 MB.",
  },
  "47.2": {
    summary: "The finite-element method (FEM) divides a volume into small elements and solves for the fields in each element. It handles complex geometry and inhomogeneous materials well.",
    points: [
      "Each element uses a local basis function, and the global system is sparse.",
      "Open problems need an absorbing boundary, such as a perfectly matched layer, around the mesh.",
      "FEM is often used in the frequency domain for resonators, filters, and waveguide structures.",
    ],
  },
  "47.3": {
    summary: "The finite-difference time-domain (FDTD) method discretizes Maxwell's curl equations on a staggered grid (the Yee grid) and steps the electric and magnetic fields forward in time.",
    points: [
      "E and H are updated in a leapfrog pattern, offset by half a time step.",
      "The time step must satisfy the Courant limit. In 3D with cubic cells, dt <= dx / (c sqrt(3)).",
      "A common rule of thumb is about 10 to 20 cells per wavelength in the material, which controls numerical dispersion.",
    ],
    formula: [
      "Courant limit (cubic cells, 3D): dt <= dx / (c x sqrt(3))",
    ],
    example: "With 1 mm cubic cells, dt <= 1e-3 / (3e8 x 1.732) = 1.92 ps.",
  },
  "47.4": {
    summary: "The finite integration technique (FIT) applies the integral form of Maxwell's equations to a grid. It is similar to FDTD but uses integrals over grid cells, which handles complex geometry and material boundaries well.",
    points: [
      "The grid preserves the integral form of the field equations, which helps at material interfaces.",
      "It can be run in the time or frequency domain.",
      "Commercial tools such as CST Studio Suite are based on this method.",
    ],
  },
  "47.5": {
    summary: "Boundary-element methods (BEM) discretize only the boundaries between homogeneous regions. They are efficient for problems made of a few homogeneous materials.",
    points: [
      "Unknowns sit on the boundaries, so the problem is smaller than a volume method.",
      "The resulting matrices are dense, but fast multipole or other fast methods reduce the cost.",
      "BEM is poorly suited to strongly inhomogeneous volumes.",
    ],
  },
  "47.6": {
    summary: "Integral-equation solvers solve the EFIE, MFIE, or combined forms (CFIE) for surface currents. The method of moments is the most common numerical implementation.",
    points: [
      "The EFIE is used for conductors and open surfaces. The MFIE can fail at internal resonances of closed surfaces.",
      "The combined field integral equation (CFIE) combines the two to avoid the internal-resonance problem.",
      "Multilevel fast multipole methods (MLFMA) speed up the dense matrix products in large problems.",
    ],
  },
  "47.7": {
    summary: "Eigenmode solvers find the resonant frequencies and field patterns of a structure by solving an eigenvalue problem. They are used for cavities, resonators, and filter design.",
    points: [
      "The output includes resonant frequencies, field patterns, and Q values for each mode.",
      "Eigenmode results do not directly give a driven response, so port excitation needs a separate driven solution.",
      "Lossless cavity modes satisfy curl(curl(E)) = (omega / c)^2 eps_r E.",
    ],
    formula: [
      "curl(curl(E)) = (omega / c)^2 x eps_r x E, for a source-free lossless region",
    ],
  },
  "47.8": {
    summary: "Frequency-domain solvers solve Maxwell's equations at one frequency or at each point in a frequency sweep. They give S-parameters directly at each frequency.",
    points: [
      "They are well suited to narrowband and high-Q structures.",
      "A broad sweep needs a separate solve at each frequency, so run time grows with the number of frequency points.",
      "They give exact responses at the solved frequencies, with no FFT step.",
    ],
  },
  "47.9": {
    summary: "Time-domain solvers excite a structure with a broadband pulse and convert the recorded response to the frequency domain with a Fourier transform. One run gives a broadband response.",
    points: [
      "One simulation covers a wide band, which is efficient for broadband components.",
      "High-Q resonances ring for a long time, so the simulation must run long enough to capture them.",
      "The amplitude of a resonance decays with time constant Q / (pi f0).",
    ],
    example: "A resonance with Q = 1000 at 10 GHz has an amplitude time constant of 1000 / (pi x 10e9) = 31.8 ns.",
  },
  "47.10": {
    summary: "Mesh generation divides the geometry into cells or elements for a numerical solver. Mesh size and quality control both accuracy and run time.",
    points: [
      "The mesh must resolve the smallest features, and it should give about 10 or more cells per wavelength in each material.",
      "The wavelength in a dielectric is lambda0 / sqrt(eps_r), so the mesh must be finer in high-permittivity materials.",
      "Skewed or high aspect-ratio cells reduce accuracy and can slow or destabilize the solver.",
    ],
    example: "At 10 GHz in a material with eps_r = 4, lambda0 = 30 mm and the material wavelength is 15 mm. At 10 cells per wavelength, the maximum cell size is 1.5 mm.",
  },
  "47.11": {
    summary: "Adaptive mesh refinement (AMR) refines the mesh only where an error estimate is large, then solves again. This gives accurate results without a uniformly fine mesh everywhere.",
    points: [
      "The solver computes an error indicator for each cell or element and refines the worst ones.",
      "The loop repeats until the change in the result is below a set tolerance.",
      "Refinement is useful near feeds, sharp edges, and corners, where fields change quickly.",
    ],
  },
  "47.12": {
    summary: "Numerical dispersion is the error where a discrete grid makes waves travel at a speed that depends on frequency and direction. It distorts pulses and phase over long distances.",
    points: [
      "For a second-order scheme, the phase error scales roughly with (k dx)^2, so it grows as the cells get coarse compared with the wavelength.",
      "The error grows with propagation distance, so long electrical paths need finer grids or higher-order schemes.",
      "Choosing a Courant number close to the stability limit can reduce some dispersion error in FDTD.",
    ],
  },
  "47.13": {
    summary: "A perfectly matched layer (PML) is an absorbing boundary that absorbs outgoing waves with very little reflection. It is used to truncate open problems in finite-element and FDTD solvers.",
    points: [
      "The PML is a lossy layer designed so its impedance matches the interior domain for waves at any angle, in theory.",
      "Unverified: typical PML thickness and target reflection level vary by solver. Check the solver guide for the recommended settings.",
      "The PML must be placed far enough from the radiator, and small reflections come from discretization and from grazing waves.",
    ],
  },
  "47.14": {
    summary: "Open-boundary modeling simulates radiation into unbounded space without enclosing the domain in metal walls. It uses an absorbing boundary, an integral-equation method, or a near-to-far transform.",
    points: [
      "Options include absorbing boundary conditions, PML, and exact integral-equation methods.",
      "The boundary must be far enough from the structure, and the result should be checked by enlarging the box.",
      "Far-field patterns are computed from the fields on a closed surface using a near-to-far transform.",
    ],
  },
  "47.15": {
    summary: "Port excitation modeling defines how energy enters and leaves the structure. The port sets the field mode, the reference impedance, and the reference plane for S-parameters.",
    points: [
      "A wave port solves the modal field of the guide and matches to the mode. A lumped port is used for small gaps and short feeds.",
      "The reference impedance, often 50 ohms, sets the S-parameter values.",
      "If the port is not at the device edge, the results need de-embedding to the reference plane.",
    ],
    formula: [
      "S11 = (Z_in - Z0) / (Z_in + Z0)",
    ],
  },
  "47.16": {
    summary: "Multiphysics simulation couples electromagnetic solutions with other physics, such as heat flow, mechanical deformation, or fluid cooling. It is needed when these effects change the electromagnetic result.",
    points: [
      "EM losses heat the material, and temperature changes the permittivity and conductivity, which changes the EM response.",
      "Coupling can be one-way (the EM result feeds the other solver) or two-way (the solvers iterate until they agree).",
      "High-power amplifiers and waveguide filters are common cases where multiphysics analysis is needed.",
    ],
  },
  "47.17": {
    summary: "EM-thermal co-simulation solves for the heat generated by EM losses and the resulting temperature, then updates the EM model with the new temperatures.",
    points: [
      "Dissipated power can be taken from the S-parameters as P_in - P_out - P_reflected, or from the integral of the loss density.",
      "The temperature rise is found from the thermal resistance of the path to ambient.",
      "The loop between the EM and thermal solvers is repeated until the temperatures change little.",
    ],
    formula: [
      "Temperature rise: delta_T = P_dissipated x R_th",
    ],
    example: "A device dissipating 2 W with R_th = 15 K/W has delta_T = 2 x 15 = 30 K above ambient.",
  },
  "47.18": {
    summary: "EM-circuit co-simulation combines an EM-solved network, usually given as S-parameters, with a circuit simulator. The circuit simulator handles the nonlinear and bias parts.",
    points: [
      "The EM block is exported as S-parameters, for example in a Touchstone file, and placed in the circuit schematic.",
      "The EM model is linear, so nonlinear devices and bias networks must be modeled in the circuit simulator.",
      "The port reference impedances and frequency range of the EM data must match the circuit setup.",
    ],
  },
  "47.19": {
    summary: "Model-order reduction creates a small, fast model that matches a large EM model over a frequency band or parameter range. It makes sweeps and circuit simulation much faster.",
    points: [
      "Common methods include vector fitting, which fits a rational function to S-parameters, and Krylov-based methods such as PRIMA.",
      "The reduced model must be checked against the full model across the whole band and parameter range.",
      "Reduced models are useful for parameter sweeps, optimization, and time-domain circuit simulation.",
    ],
  },
  "47.20": {
    summary: "High-performance computational EM uses parallel hardware and fast algorithms to solve large EM problems. The main approaches are parallel computing, GPUs, domain decomposition, and fast multipole methods.",
    points: [
      "Domain decomposition splits the geometry across processors, so each processor handles a part of the problem.",
      "Memory is often the limit for large problems, so iterative or out-of-core solvers are used.",
      "Multilevel fast multipole methods reduce the cost of dense integral-equation products to roughly N log N, instead of N squared.",
    ],
  },
  "48.1": {
    summary: "Scattering-parameter metrology is the science of measuring S-parameters with known accuracy and traceability. It depends on the VNA, the calibration, and the reference impedance.",
    points: [
      "An S-parameter is the ratio of a wave leaving one port to a wave entering another port, with all other ports terminated in the reference impedance.",
      "Accuracy depends on calibration quality, port match, cable stability, and connector care.",
      "Measurements are traced to national standards, for example at NIST in the United States.",
    ],
    formula: [
      "S_ij = b_i / a_j, with all other ports terminated in Z0",
    ],
  },
  "48.2": {
    summary: "Vector error correction removes the known systematic errors of a VNA, using measurements of standards with known values. It corrects systematic errors, but not random noise or drift.",
    points: [
      "A full two-port calibration uses a 12-term error model. The terms include directivity, source match, load match, reflection and transmission tracking, and isolation.",
      "The error terms are solved from measurements of known standards.",
      "Random noise and drift after calibration are not removed by error correction.",
    ],
    formula: [
      "Measured reflection: Gamma_m = e00 + (e01 x e10 x Gamma_a) / (1 - e11 x Gamma_a)",
      "Gamma_a = actual reflection, e00 = directivity, e11 = source match",
    ],
  },
  "48.3": {
    summary: "Calibration standards are reference devices with known impedance or S-parameters, used to determine the VNA error terms. Common standards are open, short, load, and thru.",
    points: [
      "The standards define the reference plane and the impedance of the calibration.",
      "Open and short standards have fringing capacitance and inductance, described by a polynomial model supplied with the kit.",
      "The match of the load standard sets the directivity of the calibration, so load quality matters.",
    ],
    example: "A 55 ohm load in a 50 ohm system has Gamma = (55 - 50) / (55 + 50) = 0.0476, or about -26.4 dB return loss.",
  },
  "48.4": {
    summary: "Thru-Reflect-Line (TRL) calibration uses a zero-length thru, a reflect standard, and one or more transmission lines of known length. It defines the reference impedance by the line, so it works without a precise load standard.",
    points: [
      "The reflect standard needs only to be the same at both ports and to have a known reflection phase relationship. Its exact value is not needed.",
      "Unverified: a commonly cited guideline is that the line phase should span about 20 to 160 degrees across the band. Check the VNA vendor's TRL application note before relying on this range.",
      "TRL is often used for on-wafer and fixture calibration, where precise standards are hard to build.",
    ],
  },
  "48.5": {
    summary: "Multiline TRL uses several transmission lines of different lengths in one calibration. It extends the usable frequency range beyond what a single line allows.",
    points: [
      "Each line covers a different band, so the combined calibration is accurate over a wider range.",
      "The error terms are solved by least squares over all lines, which reduces the effect of measurement noise.",
      "Line lengths must be chosen so the bands overlap, and the lines must be low loss.",
    ],
  },
  "48.6": {
    summary: "Calibration uncertainty is the estimate of how much errors in the calibration affect a measured result. It is stated as a standard uncertainty and an expanded uncertainty with a coverage factor.",
    points: [
      "Contributions include standard definitions, connector repeatability, drift, noise, and cable flex.",
      "The uncertainty of each input is propagated through the error model to the final result.",
      "The expanded uncertainty is U = k x u_c, where k = 2 gives about 95 percent coverage for a normal distribution.",
    ],
    formula: [
      "U = k x u_c, with k = 2 for about 95 percent coverage",
    ],
    example: "A combined standard uncertainty of 0.02 dB gives an expanded uncertainty of 2 x 0.02 = 0.04 dB at about 95 percent coverage.",
  },
  "48.7": {
    summary: "Measurement traceability is an unbroken chain of calibrations from the measurement back to a national standard. Each link has a stated uncertainty and a calibration record.",
    points: [
      "A typical chain runs from the working standard to a transfer standard, then to the lab reference standard, then to the national metrology institute such as NIST.",
      "Calibration certificates record the value, the uncertainty, and the date.",
      "Accredited testing and calibration labs often follow ISO/IEC 17025 for traceability.",
    ],
  },
  "48.8": {
    summary: "On-wafer RF probing measures devices on a wafer using RF probes, usually ground-signal-ground (GSG) probes. Calibration is done on the wafer with on-wafer standards.",
    points: [
      "Probe pitch must match the device pads. Common pitches include 100 micrometer and 150 micrometer.",
      "On-wafer calibrations such as LRM, LRRM, or SOLT use standards on a calibration substrate.",
      "Probe contact resistance and pad damage reduce repeatability, so probe maintenance matters.",
    ],
  },
  "48.9": {
    summary: "Probe-pad de-embedding removes the effect of the pads and access lines between the probe tips and the device under test (DUT). It is done with test structures that model these parasitics.",
    points: [
      "Dummy structures such as open pads and thru lines are measured to characterize the parasitics.",
      "An open-pad structure is commonly used to remove shunt pad capacitance by subtracting its admittance.",
      "Verify the de-embedding by checking that the result is consistent with a known device or simulation.",
    ],
    formula: [
      "Y_DUT = Y_measured - Y_pad (from the open-pad structure, in simplified form)",
    ],
  },
  "48.10": {
    summary: "Fixture de-embedding removes the effects of the test fixture, such as adapters, board traces, and connectors, between the VNA and the DUT. It moves the measurement reference plane to the DUT.",
    points: [
      "Fixture-only standards, such as a thru and a reflect, characterize the fixture on each side.",
      "The fixture is removed mathematically using cascade (transfer) parameters.",
      "De-embedding accuracy falls as the fixture gets longer or lossier, because the fixture model errors grow.",
    ],
    formula: [
      "T_DUT = inverse(T_left) x T_measured x inverse(T_right), using cascade transfer matrices",
    ],
  },
  "48.11": {
    summary: "Nonlinear vector network analysis (NVNA) extends vector network measurements to large-signal conditions. It measures the amplitude and phase of the fundamental and harmonic components at each port.",
    points: [
      "The measurement needs a phase reference, typically a phase-locked tone, so that phases are comparable between ports.",
      "NVNAs are used to characterize power amplifiers and to build nonlinear device models.",
      "Results include harmonic behavior that a linear VNA cannot show.",
    ],
  },
  "48.12": {
    summary: "X-parameters are a behavioral nonlinear model extracted from large-signal measurements. They extend S-parameters to large signals and include harmonic and phase relationships.",
    points: [
      "They are measured with an NVNA over a range of drive levels and load conditions, then fitted into a model.",
      "The model is valid only within the measured range of drive, bias, and frequency.",
      "X-parameter models can predict harmonic behavior in circuit simulation without a full device model.",
    ],
  },
  "48.13": {
    summary: "Load-pull characterization measures a device's performance while its load impedance is controlled. It finds the load that gives the best power, efficiency, or linearity.",
    points: [
      "Passive load-pull uses a mechanical or electronic tuner. Active load-pull uses an amplifier to present the load impedance.",
      "The result is a set of contours of output power and efficiency plotted on a Smith chart.",
      "Source-pull works the same way on the input side, to optimize the match and noise.",
    ],
    formula: [
      "Load reflection: Gamma_L = (Z_L - Z0) / (Z_L + Z0)",
    ],
    example: "A tuner presenting a 25 ohm load to a 50 ohm system has Gamma_L = (25 - 50) / (25 + 50) = -1/3. The fraction of power reflected is |Gamma_L|^2 = 1/9, or 11.1 percent.",
  },
  "48.14": {
    summary: "Noise parameter extraction finds the four noise parameters of a two-port: the minimum noise figure Fmin, the optimum source reflection coefficient Gamma_opt, and the noise resistance Rn. It uses noise-figure measurements at several source impedances.",
    points: [
      "Four unknowns need at least four different source impedances. More source states improve the fit.",
      "Measurements use a tuner, a noise source, and a noise figure meter, and they depend on the accuracy of the source-impedance calibration.",
      "Unverified: the exact normalization of the noise formula differs between texts. Confirm the form against the source before using the parameters.",
    ],
    formula: [
      "F = Fmin + 4 Rn |Gamma_s - Gamma_opt|^2 / ((1 - |Gamma_s|^2) |1 + Gamma_opt|^2)",
    ],
  },
  "48.15": {
    summary: "Phase-noise characterization measures the phase noise of an oscillator or synthesizer as L(f) versus offset. Measurement methods include a reference-based phase detector and cross-correlation.",
    points: [
      "Cross-correlation of two measurement channels reduces the analyzer's own noise floor, so lower phase noise can be measured.",
      "The measurement floor must be well below the device noise at every offset of interest.",
      "Results are reported as L(f) in dBc/Hz with the integrated jitter over a stated band.",
    ],
  },
  "48.16": {
    summary: "Large-signal device characterization measures how a device behaves under strong RF drive. The key results are gain compression, AM-to-AM and AM-to-PM response, harmonic content, and efficiency.",
    points: [
      "The 1 dB compression point is the output power where the gain has dropped 1 dB below its small-signal value.",
      "Measurements are made at a stated bias, frequency, and drive. Results change with each of these.",
      "Pulsed measurements reduce self-heating during the test, so the data reflect the device rather than its temperature rise.",
    ],
  },
  "48.17": {
    summary: "Pulsed RF measurements test a device with short RF pulses at a low duty cycle. The low duty cycle reduces self-heating and charge trapping, so the data reflect the device under test rather than thermal effects.",
    points: [
      "The duty cycle D = pulse width x pulse repetition frequency (PRF). Lower D means less average heating.",
      "Pulsed sources and receivers must be synchronized, and transients after each pulse must settle before sampling.",
      "Pulse timing is set to suit the thermal time constants of the device.",
    ],
    formula: [
      "Duty cycle D = pulse width x PRF",
    ],
    example: "A 10 microsecond pulse at a PRF of 1 kHz has D = 10e-6 x 1000 = 0.01, or 1 percent.",
  },
  "48.18": {
    summary: "Time-domain waveform reconstruction rebuilds the voltage and current waveforms at a device port from measured harmonics and phases. It shows the actual shape of the signal, including clipping and distortion.",
    points: [
      "The measurement needs both amplitude and phase at each harmonic, which requires a phase reference.",
      "The complex spectrum is converted to a time-domain waveform with an inverse FFT.",
      "The measurement bandwidth must cover the highest harmonic of interest, and the sampling rate must exceed twice that frequency (the Nyquist limit).",
    ],
    example: "To reconstruct harmonics up to 10 GHz, the sampling rate must exceed 2 x 10 GSa/s, so at least 20 GSa/s.",
  },
  "48.19": {
    summary: "Measurement repeatability is how closely repeated measurements of the same item agree when the conditions and operator stay the same. It limits how small a change can be detected.",
    points: [
      "Repeatability is tested by disconnecting and reconnecting the same device and measuring it several times.",
      "Connector wear, cable flex, torque, and temperature drift are common sources of poor repeatability.",
      "It is reported as a standard deviation or as the range of repeated readings.",
    ],
    formula: [
      "Sample standard deviation: s = sqrt( sum of (x_i - mean)^2 / (n - 1) )",
    ],
    example: "Three readings of -10.1, -10.2, and -10.0 dB have a mean of -10.1 dB and s = sqrt(0.02 / 2) = 0.1 dB.",
  },
  "48.20": {
    summary: "Automated RF characterization runs test sequences by script. The script controls the instruments, collects the data, applies the calibration, and logs the results.",
    points: [
      "Instruments are controlled through standard interfaces such as VISA with SCPI commands.",
      "Automation reduces operator error and makes large data sets practical.",
      "Scripts should check calibration status, log the instrument settings with each result, and stop on instrument errors.",
    ],
  },
  "49.1": {
    summary: "Transceiver budgeting divides the gain, noise, linearity, power, and cost of a complete radio among its stages so that the whole chain meets the link requirements.",
    points: [
      "Start from the link requirement (sensitivity, maximum input level, and required SNR at the demodulator) and work backward to stage specifications.",
      "Track two cascaded totals: noise figure and input-referred linearity (IIP3).",
      "Budget power, area, and cost alongside the RF metrics, because a stage that meets its noise target may not fit the power budget.",
    ],
    formula: [
      "F_total = F1 + (F2 - 1) / G1 + (F3 - 1) / (G1 x G2) + ...  (linear values, not dB)",
    ],
    example: "An LNA with F1 = 2 (3.0 dB) and G1 = 10 (10 dB) followed by a mixer with F2 = 10 (10 dB). F_total = 2 + (10 - 1) / 10 = 2.9, which is 10 log10(2.9) = 4.6 dB. The mixer adds little because the LNA gain divides its noise.",
  },
  "49.2": {
    summary: "Gain distribution places the total required gain across the stages so that noise, linearity, and stability are balanced.",
    points: [
      "Enough gain early in the chain reduces the noise contribution of later stages.",
      "Too much gain early drives the first stages into compression when strong signals arrive.",
      "A high-gain stage late in the chain sees large signals, so it needs high output linearity.",
    ],
    formula: [
      "Total gain (dB) = sum of the stage gains (dB)",
    ],
    example: "A 60 dB chain built as LNA 20 dB, IF amplifier 25 dB, and baseband amplifier 15 dB. The sum is 20 + 25 + 15 = 60 dB.",
  },
  "49.3": {
    summary: "Noise and linearity usually trade against each other. Low noise favors a noise-optimized match and bias current up to its noise optimum, and high linearity also favors more current and headroom, but low DC power favors less current.",
    points: [
      "More bias current generally improves IIP3 and P1dB, but it also raises DC power.",
      "The impedance that gives the lowest noise figure is often not the impedance that gives the best linearity, so the match is a compromise.",
      "A filter ahead of the LNA reduces blocker levels and relaxes the linearity requirement.",
    ],
    formula: [
      "OIP3 = Pout + (Pout - Pim3) / 2  (dBm, output-referred)",
      "IIP3 = OIP3 - Gain (dB)",
    ],
    example: "A 10 dB gain stage has a fundamental output of -20 dBm and a third-order product of -50 dBm. OIP3 = -20 + (-20 - (-50)) / 2 = -5 dBm, so IIP3 = -5 - 10 = -15 dBm.",
  },
  "49.4": {
    summary: "Receiver sensitivity is the weakest input power that still gives the required output SNR. It depends on the noise floor of the receiver, its noise figure, its bandwidth, and the SNR the modulation needs.",
    points: [
      "A lower noise figure and a narrower bandwidth both improve sensitivity.",
      "The required SNR depends on the modulation and coding scheme, so a higher-order modulation needs a stronger signal.",
      "Sensitivity is set by the noise floor, not the gain. Adding gain alone does not improve it.",
    ],
    formula: [
      "Sensitivity (dBm) = -174 + 10 log10(B in Hz) + NF (dB) + SNRmin (dB)",
    ],
    example: "For B = 1 MHz, NF = 5 dB, and SNRmin = 10 dB: -174 + 60 + 5 + 10 = -99 dBm.",
  },
  "49.5": {
    summary: "Blocking analysis checks whether strong out-of-band signals (blockers) compress the LNA or mixer and reduce the gain for the wanted signal.",
    points: [
      "A blocker close to the wanted channel can compress the front end even after later filtering removes it.",
      "The margin is the distance between the blocker level and the input 1 dB compression point (P1dB).",
      "Preselect filtering and LNA P1dB are the main levers against blocking.",
    ],
    formula: [
      "Margin (dB) = P1dB_in (dBm) - blocker level (dBm)",
    ],
    example: "An LNA with input P1dB of -10 dBm and a blocker at -20 dBm has a margin of -10 - (-20) = 10 dB. The blocker is 10 dB below compression.",
  },
  "49.6": {
    summary: "Intermodulation budgeting allocates the third-order (and higher) intermodulation products so that they stay below the noise floor or the spec limit.",
    points: [
      "Two tones at f1 and f2 create third-order products at 2f1 - f2 and 2f2 - f1, close to the wanted signal when the tones are close together.",
      "The third-order product rises 3 dB for every 1 dB of input power increase.",
      "Cascade IIP3 is dominated by the stage that has the lowest IIP3 after gain has been applied ahead of it.",
    ],
    formula: [
      "1 / IIP3_total = 1 / IIP3_1 + G1 / IIP3_2  (linear mW values)",
    ],
    example: "IIP3_1 = 1 mW (0 dBm), G1 = 10, and IIP3_2 = 10 mW (10 dBm). 1 / IIP3_total = 1 + 10 / 10 = 2, so IIP3_total = 0.5 mW, which is -3.0 dBm.",
  },
  "49.7": {
    summary: "Spur planning chooses the LO, reference, and IF frequencies so that spurious tones from mixing, PLL reference leakage, and harmonics fall outside the band or below their limits.",
    points: [
      "Mixer spurs appear at |m x f_LO - n x f_RF| for integers m and n. Low-order products (m and n of 1 or 2) are the most important.",
      "PLL reference and fractional-N modulation create spurs at offsets from the carrier.",
      "A spur table listing each product and its frequency is the usual planning tool.",
    ],
    formula: [
      "Spur frequency = |m x f_LO - n x f_RF|, for integers m and n",
    ],
    example: "With f_LO = 1000 MHz and f_RF = 1950 MHz, the product 2 x f_LO - f_RF = 2000 - 1950 = 50 MHz. This second-harmonic LO spur lands at 50 MHz.",
  },
  "49.8": {
    summary: "Frequency planning selects the LO and IF frequencies so that the image response, harmonics, and spurs avoid the wanted channels or can be filtered.",
    points: [
      "A low-side LO places the image at f_RF - 2 x f_IF. A larger IF moves the image further away, which makes it easier to filter.",
      "The IF is chosen so that the image and the LO harmonics fall outside the band of interest.",
      "Channel plans for multi-band radios often need a different LO and IF per band.",
    ],
    formula: [
      "Low-side LO: f_LO = f_RF - f_IF",
      "Image frequency = f_RF - 2 x f_IF",
    ],
    example: "For f_RF = 2400 MHz and f_IF = 200 MHz, f_LO = 2200 MHz and the image is at 2400 - 400 = 2000 MHz.",
  },
  "49.9": {
    summary: "ADC dynamic range is the span between the largest signal the converter can digitize and its noise and spur floor. It is usually reported as SNR, SINAD, or SFDR.",
    points: [
      "The ideal SNR of an N-bit converter with a full-scale sine input is 6.02 N + 1.76 dB.",
      "Real converters lose bits to noise and distortion. Effective number of bits (ENOB) states this loss.",
      "SFDR (spur-free dynamic range) can be lower than the SNR suggests, so both values matter for RF receivers.",
    ],
    formula: [
      "SNR_ideal (dB) = 6.02 x N + 1.76",
      "ENOB = (SINAD - 1.76) / 6.02",
    ],
    example: "An ideal 12-bit ADC has SNR = 6.02 x 12 + 1.76 = 74.0 dB. If the measured SINAD is 68 dB, ENOB = (68 - 1.76) / 6.02 = 11.0 bits.",
  },
  "49.10": {
    summary: "DAC dynamic range is the ratio between the full-scale output and the smallest distinguishable level. Quantization, spurs, and noise limit it.",
    points: [
      "The ideal quantization limit follows the same 6.02 N + 1.76 dB rule as an ADC.",
      "Spurs from images of the sampling clock and from interpolation filters often limit RF transmitters more than the quantization noise does.",
      "Output filtering and the DAC sampling rate decide where those images fall.",
    ],
    formula: [
      "Ideal dynamic range (dB) = 6.02 x N + 1.76",
    ],
    example: "An ideal 14-bit DAC has a dynamic range of 6.02 x 14 + 1.76 = 86.0 dB.",
  },
  "49.11": {
    summary: "Clock jitter is timing noise on sampling or LO clocks. It limits the SNR of a sampled signal, and the limit gets worse as the input frequency rises.",
    points: [
      "Jitter creates an error in the sampling instant, and that error grows with the input signal's slope.",
      "Required jitter becomes tighter as the input frequency rises, because the signal slope rises with frequency.",
      "LO phase noise affects receiver noise and blocker performance in a similar way.",
    ],
    formula: [
      "SNR_jitter (dB) = -20 x log10(2 x pi x f_in x t_jitter_rms)",
    ],
    example: "For f_in = 1 GHz and t_jitter_rms = 100 fs: 2 x pi x 1e9 x 100e-15 = 6.28e-4, so SNR_jitter = -20 x log10(6.28e-4) = 64 dB.",
  },
  "49.12": {
    summary: "RF/baseband co-design sets the RF and baseband specifications together, so that the analog front end, converters, and digital filters share the work and meet one system target.",
    points: [
      "Decide how much selectivity comes from RF or IF filters and how much from digital filters.",
      "The converter sampling rate and bandwidth limit the choice of IF.",
      "Shared specifications include I/Q imbalance, DC offset, and gain step size, because the RF and baseband blocks both affect them.",
    ],
  },
  "49.13": {
    summary: "Calibration algorithms measure and correct gain, offset, phase, and I/Q errors so the hardware meets its specs despite manufacturing spread, temperature drift, and aging.",
    points: [
      "Factory calibration runs once during production test. Field calibration repeats the measurement periodically.",
      "Common targets are I/Q gain and phase mismatch, DC offset, LO leakage, and gain step accuracy.",
      "Calibration needs a known reference, such as an internal test tone or a loopback path.",
    ],
  },
  "49.14": {
    summary: "Digital impairment compensation uses DSP to remove errors that the analog hardware adds, such as I/Q imbalance, DC offset, and nonlinearity.",
    points: [
      "I/Q imbalance creates an image of each signal at the mirror frequency. DSP estimates the gain and phase error and removes the image.",
      "DC offset is removed by a high-pass filter or by subtracting a measured average.",
      "Digital predistortion pre-distorts the transmit signal to cancel power amplifier nonlinearity.",
    ],
  },
  "49.15": {
    summary: "System simulation models the whole transceiver, including RF, mixed-signal, and digital blocks, so that performance can be checked before hardware is built.",
    points: [
      "Behavioral models (for example polynomial or table-based nonlinear models) run much faster than transistor-level simulation.",
      "Mixed-level flows connect a transistor-level block to a behavioral model for the rest of the chain.",
      "Simulation results are only as good as the model inputs, so they must be checked against measured data.",
    ],
  },
  "49.16": {
    summary: "Statistical performance modeling predicts how performance spreads across process, voltage, temperature, and random device mismatch, and gives an estimated yield.",
    points: [
      "Monte Carlo runs draw each component value from its distribution and record whether each unit passes.",
      "The result is a distribution and a yield, not a single number.",
      "Worst-case corner analysis is a simpler and more conservative check that does not give yield.",
    ],
    formula: [
      "Yield = passing units / total units",
    ],
    example: "If 9,700 of 10,000 Monte Carlo runs meet the spec, the predicted yield is 9,700 / 10,000 = 97%.",
  },
  "49.17": {
    summary: "RF power optimization sets transmit power, bias, and amplifier operating point so that the link meets its output power and emission limits with the least DC power.",
    points: [
      "Efficiency falls quickly when a power amplifier is backed off from saturation, so output backoff costs DC power.",
      "Linearity requirements set how far the amplifier must back off.",
      "Power added efficiency (PAE) counts only the RF power that the amplifier adds to the input signal.",
    ],
    formula: [
      "PAE = (Pout - Pin) / Pdc",
    ],
    example: "Pout = 1 W, Pin = 0.1 W, and Pdc = 4 W give PAE = (1 - 0.1) / 4 = 22.5%.",
  },
  "49.18": {
    summary: "Thermal constraints limit power density and junction temperature so that devices stay within their rated operating range.",
    points: [
      "Junction temperature equals ambient temperature plus dissipated power times the thermal resistance from junction to ambient.",
      "Power amplifier hot spots set the layout, heat-sinking, and spacing of devices.",
      "Thermal resistance values come from the datasheet or from a thermal model of the package and board.",
    ],
    formula: [
      "Tj = Tamb + Pdiss x theta_JA",
    ],
    example: "Tamb = 85 C, Pdiss = 2 W, and theta_JA = 40 C/W give Tj = 85 + 2 x 40 = 165 C. Compare this with the rated maximum junction temperature of the part.",
  },
  "49.19": {
    summary: "Reliability constraints set limits on voltage, current density, temperature, and stress so that the design reaches its required lifetime.",
    points: [
      "Derating keeps each part below its rated stress.",
      "Failure rate rises with temperature and stress, so thermal design and reliability design are linked.",
      "The lifetime target comes from the product requirement, for example a fixed number of years of field operation.",
    ],
  },
  "49.20": {
    summary: "Multi-objective optimization finds design points that balance competing goals, such as noise, power, linearity, and cost, instead of maximizing one goal alone.",
    points: [
      "Specification limits are hard constraints. Designs that break them are removed first.",
      "The remaining designs form a Pareto front: improving one goal makes another goal worse.",
      "Weighted-sum and constraint-based methods are two common ways to choose a point on the front.",
    ],
  },
  "50.1": {
    summary: "Semiconductor aging is the slow change in device parameters, such as threshold voltage, gain, and leakage, that happens during operation because of physical degradation mechanisms.",
    points: [
      "Aging shifts the bias point and gain, which lowers output power and efficiency over time.",
      "The main mechanisms are hot-carrier degradation, bias temperature instability, electromigration, and dielectric breakdown.",
      "Temperature, voltage, and current density all accelerate aging.",
    ],
  },
  "50.2": {
    summary: "Hot-carrier degradation happens when carriers gain enough energy in high electric fields to damage the gate oxide or the channel interface, shifting threshold voltage and transconductance.",
    points: [
      "It is strongest in short-channel devices with high drain voltage and significant channel current.",
      "In RF power amplifiers, the damage depends on the drain bias and the RF voltage swing.",
      "Degradation grows with the time the device spends in high-field conditions.",
    ],
  },
  "50.3": {
    summary: "Bias temperature instability (BTI) is a shift in threshold voltage caused by charge trapping at the gate oxide interface under gate bias, mostly at elevated temperature.",
    points: [
      "NBTI affects PMOS devices and PBTI affects NMOS devices.",
      "Part of the shift recovers when the bias is removed, so measured shifts depend on the stress and recovery timing.",
      "BTI matters most for DC-biased transistors, such as bias-stage and active-load devices.",
    ],
  },
  "50.4": {
    summary: "Electromigration is the movement of metal atoms in interconnects caused by high current density, which eventually opens or shorts a conductor.",
    points: [
      "Failure time depends on current density, temperature, and the metal's grain structure.",
      "Black's equation gives the median time to failure (MTTF) as a function of current density and temperature.",
      "Wider traces and lower current density are the standard design fixes.",
    ],
    formula: [
      "MTTF = A x J^(-n) x exp(Ea / (k x T))",
      "J = current density, n = current exponent (often about 2), Ea = activation energy (eV), k = 8.617e-5 eV/K, T = temperature (K)",
    ],
    example: "Doubling J with n = 2 reduces MTTF by a factor of 2^2 = 4, if the temperature is unchanged.",
  },
  "50.5": {
    summary: "Dielectric breakdown is the failure of an insulating layer, such as a gate oxide, MIM capacitor, or passivation, under a sustained electric field.",
    points: [
      "Time-dependent dielectric breakdown (TDDB) grows with electric field and temperature.",
      "Thin oxides in advanced CMOS are the most sensitive.",
      "RF capacitors and bias networks must be checked against the peak RF voltage swing, not only the DC rating.",
    ],
  },
  "50.6": {
    summary: "Thermal cycling repeats temperature swings that cause fatigue in solder joints, die attach, and bond wires, because the materials expand at different rates.",
    points: [
      "Failure depends on the temperature swing, dwell time at each extreme, and the number of cycles.",
      "The Coffin-Manson relation predicts fewer cycles to failure as the temperature swing grows.",
      "Mismatch in thermal expansion coefficients (CTE) between materials drives the strain.",
    ],
    formula: [
      "Cycles to failure is proportional to (delta T)^(-n), where n is an empirical material constant",
    ],
  },
  "50.7": {
    summary: "RF power cycling is repeated switching between on and off RF drive, which heats and cools the transistor and causes fatigue in die attach and bond wires.",
    points: [
      "Burst or pulsed traffic creates a cycling profile in the field.",
      "The junction temperature swing matters more than the average temperature for this failure mode.",
      "Tests should use a cycling profile that matches the expected field use.",
    ],
  },
  "50.8": {
    summary: "Packaging stress is the mechanical strain in the die and package that comes from mismatched materials in the molding compound, solder, and substrate.",
    points: [
      "Stress can shift transistor parameters and the frequency of resonant structures.",
      "It can also crack the die or delaminate interfaces.",
      "Underfill, die-attach choice, and substrate material are the main controls.",
    ],
  },
  "50.9": {
    summary: "Moisture absorbed by plastic packages can cause corrosion, delamination, and cracking during reflow soldering.",
    points: [
      "The moisture sensitivity level (MSL) from J-STD-020 classifies how long a part can stay exposed to factory air before reflow.",
      "Baking removes absorbed moisture before reflow.",
      "Moisture can also change the dielectric loss of organic substrates, which affects RF performance.",
    ],
  },
  "50.10": {
    summary: "High-power breakdown is the failure of a device when its RF voltage or current exceeds the safe limit, often because the load is badly mismatched or the amplifier is overdriven.",
    points: [
      "A high VSWR at the amplifier output can push the peak drain voltage above the device rating.",
      "The breakdown voltage and the safe operating area (SOA) set the maximum output power.",
      "Isolators, protection circuits, and power limiting reduce the risk.",
    ],
  },
  "50.11": {
    summary: "ESD robustness is the ability of a device to survive electrostatic discharge events without damage. It is tested with standard models such as the human body model (HBM) and the charged device model (CDM).",
    points: [
      "HBM, CDM, and the machine model are the standard ESD test methods.",
      "RF pins are sensitive because ESD protection adds capacitance that loads the signal path.",
      "ESD protection must be designed together with the RF matching network.",
    ],
  },
  "50.12": {
    summary: "Latch-up is a low-impedance path between supply and ground in CMOS circuits. It is triggered when a parasitic thyristor turns on, usually from an overvoltage or injected current.",
    points: [
      "High-power RF pins can inject enough current to trigger latch-up.",
      "Guard rings and well contacts reduce the risk.",
      "A device in latch-up needs its supply removed to recover, so the risk must be designed out.",
    ],
  },
  "50.13": {
    summary: "Component derating runs parts below their rated voltage, current, power, and temperature to extend their life.",
    points: [
      "Unverified: this note does not give a single standard derating ratio. Ratios depend on the organization's standard and the part type.",
      "Derating applies to every rated quantity, including peak RF voltage on capacitors and peak current in inductors.",
      "Derating costs size and cost, so it is applied to the stresses that drive failure.",
    ],
    example: "At 80% derating, a 50 V capacitor is limited to 0.8 x 50 = 40 V in service.",
  },
  "50.14": {
    summary: "Acceleration models relate high-stress test conditions to failure time at normal use conditions, so that short tests can predict field life.",
    points: [
      "The Arrhenius model describes temperature acceleration. Temperatures must be in kelvin.",
      "Voltage and current stress use power-law or exponential models.",
      "The activation energy (Ea) must be known for the failure mechanism, and a wrong Ea gives a wrong prediction.",
    ],
    formula: [
      "AF = exp[(Ea / k) x (1 / T_use - 1 / T_stress)]",
      "k = 8.617e-5 eV/K, T in kelvin",
    ],
    example: "Ea = 0.7 eV, T_use = 328 K (55 C), T_stress = 398 K (125 C). Ea / k = 8123, and 1/328 - 1/398 = 0.0005362. AF = exp(8123 x 0.0005362) = exp(4.356), which is about 78.",
  },
  "50.15": {
    summary: "Failure analysis finds the physical cause of a failed part using electrical tests, imaging, and materials analysis.",
    points: [
      "Start with non-destructive checks: electrical curve tracing, X-ray, and acoustic microscopy.",
      "Then open the package and use SEM or FIB cross-sections to confirm the mechanism.",
      "The root cause must be traced back to design, process, or use conditions, so that the same failure does not return.",
    ],
  },
  "50.16": {
    summary: "Design margin is the gap between the expected operating condition and the limit at which a part fails or misses its spec.",
    points: [
      "Margin covers process spread, temperature, aging drift, and load mismatch.",
      "It is set from the worst-case corner combined with the expected aging shift.",
      "Excess margin costs power, area, and cost, so margin should match the real uncertainty.",
    ],
    formula: [
      "Margin (dB) = predicted worst-case value - spec limit (for a minimum spec)",
    ],
    example: "A minimum output power spec of 27 dBm and a predicted worst case of 28.2 dBm give a margin of 28.2 - 27 = 1.2 dB.",
  },
  "50.17": {
    summary: "Lifetime estimation predicts the time to failure from accelerated test data and an acceleration model.",
    points: [
      "Multiply the test duration by the acceleration factor to get the equivalent field time.",
      "Failure times are usually fitted to a distribution, such as the Weibull distribution.",
      "Report confidence bounds with the estimate, not only the median.",
    ],
    example: "A 1000 hour test at a stress with AF = 78 equals 1000 x 78 = 78,000 hours at use conditions, or about 8.9 years (78,000 / 8,760).",
  },
  "50.18": {
    summary: "Statistical reliability describes failure across a population using distributions such as the Weibull distribution, along with failure rate, MTBF, and confidence intervals.",
    points: [
      "A Weibull shape parameter beta below 1 means early failures, beta equal to 1 is a constant failure rate, and beta above 1 means wear-out.",
      "For a constant failure rate, MTBF is the reciprocal of the failure rate.",
      "Sample size controls the width of the confidence interval.",
    ],
    formula: [
      "R(t) = exp(-(t / eta)^beta)",
      "MTBF = 1 / lambda (constant failure rate)",
    ],
    example: "A failure rate of lambda = 1e-6 per hour gives MTBF = 1 / 1e-6 = 1,000,000 hours.",
  },
  "50.19": {
    summary: "Reliability verification confirms that a design meets its life target through qualification tests such as high-temperature operating life (HTOL), temperature cycling, and humidity testing.",
    points: [
      "HTOL runs the part at high temperature and rated bias to accelerate wear-out.",
      "Temperature cycling and humidity tests cover packaging and moisture failure modes.",
      "The test plan follows the applicable JEDEC or customer qualification standard.",
    ],
  },
  "50.20": {
    summary: "Field failure diagnostics traces failures returned from customers to a root cause using usage data, returned units, and test results.",
    points: [
      "Compare failed units with good units from the same lot.",
      "Record operating history, such as temperature, power level, and duty cycle.",
      "Feed the root cause back into the design, process, and test plan.",
    ],
  },
  "51.1": {
    summary: "Terahertz (THz) theory describes electromagnetic waves in roughly 0.1 to 10 THz, where the wavelength runs from about 3 mm down to 30 micrometers. Definitions of the band vary between sources.",
    points: [
      "Maxwell's equations still apply. Full-wave simulation and quasi-optical methods are common tools.",
      "Skin depth in metals is very small at THz frequencies, so conductor loss is high.",
      "Small misalignments and surface roughness become a larger fraction of a wavelength, so they affect performance more.",
    ],
    formula: [
      "lambda = c / f, with c = 3 x 10^8 m/s",
    ],
    example: "At 1 THz, lambda = 3e8 / 1e12 = 0.3 mm.",
  },
  "51.2": {
    summary: "THz waves in air suffer strong absorption from water vapor and other gases, so link range is short except in certain frequency windows.",
    points: [
      "Water vapor has strong absorption lines across the THz band. Some frequency windows have lower loss.",
      "Free-space path loss rises with frequency for a fixed distance and fixed antenna gain.",
      "Atmospheric absorption is added on top of the free-space loss.",
    ],
    formula: [
      "FSPL (dB) = 20 x log10(4 x pi x d / lambda)",
    ],
    example: "At 300 GHz (lambda = 1 mm) over 10 m, FSPL = 20 x log10(4 x pi x 10 / 0.001) = 20 x log10(125,664) = 102 dB, before water absorption.",
  },
  "51.3": {
    summary: "THz material properties differ from their RF behavior. Dielectric loss, conductivity, and dispersion change strongly with frequency.",
    points: [
      "Many polymers are fairly transparent at THz frequencies and are used for lenses and windows.",
      "Water and other polar materials absorb THz waves strongly.",
      "Metals behave as good conductors, with a skin depth of tens of nanometers at 1 THz.",
    ],
    formula: [
      "Skin depth delta = sqrt(2 / (omega x mu x sigma)), with omega = 2 x pi x f",
    ],
    example: "Copper (sigma = 5.8e7 S/m, mu = 4 x pi x 1e-7 H/m) at 1 THz: omega x mu x sigma = 6.28e12 x 1.257e-6 x 5.8e7 = 4.58e14, so delta = sqrt(2 / 4.58e14) = 66 nm.",
  },
  "51.4": {
    summary: "THz semiconductor devices, such as Schottky diodes, HEMTs, HBTs, and resonant tunneling diodes (RTDs), are the active elements in THz sources, mixers, and detectors.",
    points: [
      "Device cutoff frequency (fT) and maximum oscillation frequency (fmax) set the practical limits of each stage.",
      "Schottky diodes are the standard choice for frequency multipliers and mixers.",
      "III-V transistors (such as InP HEMTs) reach the highest gain at THz frequencies, at higher cost.",
    ],
  },
  "51.5": {
    summary: "THz oscillators generate signals above about 100 GHz using active devices, multiplied sources, or photonic methods.",
    points: [
      "Direct oscillators (for example RTD oscillators) are limited by the device fmax.",
      "Photomixers, such as uni-traveling-carrier photodiodes (UTC-PDs), mix two laser tones to create a THz tone.",
      "Output power generally falls as the frequency rises.",
    ],
  },
  "51.6": {
    summary: "Frequency multipliers raise a lower-frequency signal to a harmonic (for example x2 or x3) using a nonlinear device such as a Schottky diode.",
    points: [
      "A stable low-frequency source feeds the multiplier, which makes it easy to lock the THz output.",
      "Conversion efficiency falls as the harmonic number rises.",
      "Filtering after the multiplier removes the unwanted harmonics.",
    ],
    formula: [
      "f_out = N x f_in, where N is the harmonic number",
    ],
    example: "A 100 GHz input through a x3 multiplier gives 3 x 100 = 300 GHz.",
  },
  "51.7": {
    summary: "THz mixers convert a THz signal to a lower IF by mixing it with a local oscillator. They use Schottky diodes or, in the most sensitive receivers, superconducting SIS junctions.",
    points: [
      "Subharmonic mixers use an LO at a fraction of the signal frequency, which relaxes the LO source requirement.",
      "Conversion loss and noise temperature are the key specifications.",
      "SIS mixers have very low noise but need cryogenic cooling.",
    ],
  },
  "51.8": {
    summary: "THz detectors convert incoming THz power into a measurable DC or low-frequency voltage. Common types are Schottky diodes, bolometers, and pyroelectric detectors.",
    points: [
      "Responsivity (V/W) and noise-equivalent power (NEP) are the main specifications.",
      "Bolometers respond to heating. They are sensitive but generally slower than diodes.",
      "Detector choice depends on the required response time, sensitivity, and whether it must operate at room temperature.",
    ],
  },
  "51.9": {
    summary: "THz antennas are small enough to be built on chips or used with lenses. Lens coupling is common because it raises the directivity.",
    points: [
      "Antenna size scales with wavelength. A half-wave dipole is about 0.5 mm long at 300 GHz.",
      "Silicon lenses increase gain and direct the beam, which is common in THz receivers.",
      "Fabrication tolerances become critical because a small error is a large fraction of a wavelength.",
    ],
    example: "At 300 GHz, lambda = 1 mm, so a half-wave dipole is 0.5 mm long.",
  },
  "51.10": {
    summary: "THz waveguides guide signals with low loss. Metal rectangular waveguides are used at the lower end of the band, and dielectric, plastic, or hollow-core structures are used at higher frequencies.",
    points: [
      "Metal waveguide loss rises sharply with frequency because of skin-effect loss.",
      "WR-3 waveguide covers roughly 220 to 330 GHz and is a common band for THz modules.",
      "Dielectric waveguides and parallel-plate lines are used where lower loss is needed.",
    ],
  },
  "51.11": {
    summary: "THz packaging holds chips, antennas, and interconnects in structures small enough to avoid losses and unwanted resonances at millimeter scale.",
    points: [
      "Bond wires become significant inductors at THz frequencies, so flip-chip or on-chip interconnects are often used.",
      "Package cavity modes must be placed outside the operating band.",
      "Heat removal paths matter for high-power THz sources.",
    ],
  },
  "51.12": {
    summary: "THz measurement characterizes devices and modules with vector network analyzers (VNAs) with frequency extenders, time-domain spectroscopy, and power meters.",
    points: [
      "Frequency extenders multiply the VNA source and mixer frequency up into the THz band.",
      "Calibration standards and de-embedding remove the fixture and probe effects.",
      "Power measurements use calibrated detectors and must account for waveguide loss.",
    ],
  },
  "51.13": {
    summary: "THz imaging builds images from transmitted or reflected THz waves. THz waves pass through clothing, paper, and many plastics, are reflected by metal, and are absorbed by water.",
    points: [
      "Resolution is limited by diffraction, roughly lambda / 2 for a focused system.",
      "Active imaging uses a THz source, while passive imaging detects the natural THz emission of a scene.",
      "Water absorption limits penetration in biological tissue.",
    ],
    example: "At 1 THz, lambda = 0.3 mm, so the diffraction limit is about 0.3 / 2 = 0.15 mm.",
  },
  "51.14": {
    summary: "THz spectroscopy measures how a material absorbs or refracts THz waves across frequency. The result shows molecular vibrations and rotational lines.",
    points: [
      "Time-domain spectroscopy (TDS) gives amplitude and phase from a single measurement over a broad band.",
      "Many explosives and pharmaceutical compounds have distinctive THz absorption features.",
      "Water vapor absorbs strongly, so measurements are often made in a dry purge.",
    ],
  },
  "51.15": {
    summary: "THz communication uses the wide bandwidth above 100 GHz for very high data rates over short distances.",
    points: [
      "Path loss and atmospheric absorption limit the range.",
      "High-gain, steerable antennas are needed to close the link.",
      "Unverified: this note does not confirm any specific data-rate or range demonstration.",
    ],
  },
  "51.16": {
    summary: "THz integrated circuits combine amplifiers, multipliers, mixers, and oscillators on one chip, usually in III-V or advanced SiGe or CMOS processes.",
    points: [
      "Transistor fmax limits the gain available per stage.",
      "Passive structures are small and their loss is high at THz frequencies.",
      "Packaging and interconnect often limit performance more than the active devices do.",
    ],
  },
  "51.17": {
    summary: "THz system architecture chooses between direct, multiplied, and photonic source and receiver chains, based on the required power, bandwidth, and level of integration.",
    points: [
      "Heterodyne receivers give high spectral resolution and noise performance. Direct detection is simpler.",
      "Multiplied sources are common when a stable low-frequency reference is available.",
      "Architecture sets the trade between output power, noise, and cost.",
    ],
  },
  "51.18": {
    summary: "THz calibration uses known standards to correct the measured frequency, power, and phase so that readings are accurate.",
    points: [
      "Calibration standards (such as thru, reflect, and line) are used at waveguide frequencies.",
      "Power calibration uses a calibrated detector traceable to a reference.",
      "Recalibrate after changes in frequency range, temperature, or fixture setup.",
    ],
  },
  "51.19": {
    summary: "Computational modeling simulates THz structures with full-wave electromagnetic solvers such as FEM, FDTD, or method of moments, because lumped models are not accurate at these frequencies.",
    points: [
      "The mesh must resolve the skin depth and the smallest features, which drives run time.",
      "Material dispersion must be included at THz frequencies.",
      "Models must be validated against measured data before they are trusted for design.",
    ],
  },
  "51.20": {
    summary: "Open research problems in THz engineering include generating useful output power above 1 THz, building sensitive detectors at room temperature, and packaging at volume.",
    points: [
      "Output power of most THz sources falls as frequency rises.",
      "Atmospheric absorption limits range for outdoor and communication links.",
      "Micrometer-scale fabrication tolerances limit yield.",
    ],
  },
  "52.1": {
    summary: "A reconfigurable intelligent surface (RIS) is a flat array of elements whose reflection phase can be set electronically, so it redirects incoming signals toward a receiver.",
    points: [
      "Each element applies a programmed phase shift to the reflected wave.",
      "Most RIS elements are passive, so the RIS adds no amplification and its gain comes from the aperture size.",
      "An RIS is used to cover areas blocked from the base station.",
    ],
  },
  "52.2": {
    summary: "Metamaterials are engineered structures whose effective permittivity and permeability come from the geometry of sub-wavelength unit cells, not from the base material.",
    points: [
      "Effective permittivity and permeability can be negative within a band.",
      "Applications include lenses, absorbers, and beam shaping.",
      "Losses in the resonant unit cells are a main design limit.",
    ],
  },
  "52.3": {
    summary: "Metasurfaces are two-dimensional metamaterials, one or a few layers thick, that control the amplitude, phase, and polarization of a wave at a surface.",
    points: [
      "They are thinner and easier to fabricate than three-dimensional metamaterials.",
      "Phase is set by the geometry of each element.",
      "Common uses are flat lenses, beam shaping, and reconfigurable surfaces.",
    ],
  },
  "52.4": {
    summary: "RF photonics uses light to generate, transport, process, or detect RF signals, combining lasers, modulators, and photodiodes with microwave systems.",
    points: [
      "Optical fiber carries RF signals with low loss and wide bandwidth.",
      "A photodiode converts the modulated optical power back into an RF current.",
      "Noise and link gain are the main performance limits.",
    ],
  },
  "52.5": {
    summary: "Microwave photonics applies photonic techniques to microwave functions such as filtering, true-time delay, and signal generation. The term overlaps heavily with RF photonics and is often used the same way.",
    points: [
      "Photonic true-time delay supports phased arrays without beam squint across a wide band.",
      "Optical links are used to remote antennas from their processing equipment.",
      "Optical components add noise and loss that must be budgeted.",
    ],
  },
  "52.6": {
    summary: "Photonic RF filters use optical components, such as delay lines, ring resonators, and Bragg gratings, to build microwave filters that tune over a wide frequency range.",
    points: [
      "They tune across a wide range, which is hard to reach with electronic filters.",
      "Optical loss and noise limit the dynamic range.",
      "Filter shape depends on the optical component design.",
    ],
  },
  "52.7": {
    summary: "Optical beamforming steers an antenna array beam by applying phase or true time delay with optical components, instead of electronic phase shifters.",
    points: [
      "True time delay is wideband, so the beam does not squint across a wide band.",
      "Fiber delay lines and tunable lasers set the delays.",
      "The optical hardware adds cost, size, and loss.",
    ],
  },
  "52.8": {
    summary: "Integrated sensing and communications (ISAC) uses the same waveform and hardware to communicate with users and sense targets, such as their position and speed.",
    points: [
      "Waveform design balances data rate against sensing resolution.",
      "Radar echoes from the environment are processed together with the communication signal.",
      "Unverified: this note does not confirm the standardization timeline for ISAC in 6G.",
    ],
  },
  "52.9": {
    summary: "Joint radar-communication (JRC) systems perform radar and communication on shared hardware, either with one common waveform or with separate waveforms that share time and frequency resources.",
    points: [
      "A common waveform saves spectrum but couples the radar and communication performance.",
      "Separate waveforms are easier to design but need more resource sharing.",
      "The trade-off is sensing performance against communication rate.",
    ],
  },
  "52.10": {
    summary: "Ultra-massive MIMO uses hundreds or more antenna elements at the base station, giving very narrow beams and many spatial data streams.",
    points: [
      "A large array gives high gain and fine spatial resolution.",
      "Large arrays create near-field effects inside the Rayleigh distance, so the far-field channel model holds only beyond it.",
      "Channel estimation and power consumption of many RF chains are the main practical difficulties.",
    ],
    formula: [
      "Rayleigh distance = 2 x D^2 / lambda, where D is the array aperture",
    ],
    example: "A 1 m aperture at 28 GHz has lambda = 3e8 / 28e9 = 0.0107 m. Rayleigh distance = 2 x 1^2 / 0.0107 = 187 m.",
  },
  "52.11": {
    summary: "Cell-free massive MIMO replaces fixed cell sites with many distributed access points that serve users jointly through a central or distributed processor.",
    points: [
      "No fixed cell boundary means fewer edge-of-cell interference problems.",
      "It needs high-capacity fronthaul links between access points and the processor.",
      "Accurate synchronization across the access points is required.",
    ],
  },
  "52.12": {
    summary: "AI-assisted RF design uses machine learning to speed up circuit and antenna design, for example with surrogate models that replace slow electromagnetic simulations.",
    points: [
      "Surrogate models such as neural networks or Gaussian processes are trained on simulated data.",
      "Accuracy drops outside the range of the training data.",
      "The optimized design must still be verified with full simulation and measurement.",
    ],
  },
  "52.13": {
    summary: "Machine-learning-based calibration learns the nonlinear and impairment behavior of an RF front end from measurements, then corrects it in operation.",
    points: [
      "Learned models can handle power amplifier nonlinearity and I/Q mismatch without hand-derived equations.",
      "Training data must cover the range of temperature, frequency, and power the device will see.",
      "Models can drift with aging, so they need periodic retraining or checks.",
    ],
  },
  "52.14": {
    summary: "An RF digital twin is a virtual model of a physical RF system, kept in sync with measured data, and used for testing, prediction, and monitoring.",
    points: [
      "Field data updates the model over time.",
      "The model can predict performance drift or failure before it affects the link.",
      "A digital twin needs an accurate baseline model to be useful.",
    ],
  },
  "52.15": {
    summary: "Self-healing RF systems detect degradation or faults and reconfigure around them, for example by switching to a redundant path or retuning a matching network.",
    points: [
      "Sensors monitor power, temperature, and gain to detect faults.",
      "Switches and tunable matching networks provide the reconfiguration.",
      "Self-healing can recover from some faults, but it cannot repair physically damaged silicon.",
    ],
  },
  "52.16": {
    summary: "Quantum microwave devices use superconducting circuits and quantum-limited components, such as Josephson parametric amplifiers and qubits, that operate at microwave frequencies and millikelvin temperatures.",
    points: [
      "Superconducting qubits are typically operated at a few GHz.",
      "Josephson parametric amplifiers approach the quantum noise limit.",
      "Operation requires dilution refrigerators, which set the cost and size of the system.",
    ],
  },
  "52.17": {
    summary: "Superconducting microwave circuits carry current with almost no resistance below a critical temperature, which gives very low-loss resonators and filters.",
    points: [
      "Niobium (Tc about 9.2 K) and aluminum (Tc about 1.2 K) are common superconductors for microwave circuits.",
      "Loss is far lower than in normal metals, but the circuits need cryogenic operation.",
      "Superconducting gap energy sets the frequency limit for low-loss operation.",
    ],
  },
  "52.18": {
    summary: "Cryogenic RF electronics operate at temperatures from about 4 K down to millikelvin to reduce thermal noise. They are used mainly in radio astronomy, quantum systems, and deep-space links.",
    points: [
      "Noise temperature falls with the physical temperature of the amplifier.",
      "Cryogenic LNAs based on HEMT or SiGe devices reach very low noise temperatures.",
      "Cabling and heat load into the cold stage limit the design.",
    ],
    formula: [
      "NF (dB) = 10 x log10(1 + Te / 290), where Te is the noise temperature in kelvin",
    ],
    example: "A cryogenic LNA with Te = 4 K has NF = 10 x log10(1 + 4 / 290) = 0.06 dB.",
  },
  "52.19": {
    summary: "Space-qualified RF systems must survive launch vibration, vacuum, thermal cycling, and radiation, and must meet the reliability tests needed for the mission life.",
    points: [
      "Radiation, including total ionizing dose and single-event effects, can degrade or upset electronics.",
      "Parts are often radiation-hardened or screened for the mission.",
      "Outgassing and multipaction are the main risks in high-power vacuum RF designs.",
    ],
  },
  "52.20": {
    summary: "Next-generation wireless architectures combine very wide bandwidth, large arrays, integrated sensing, and AI-based control. Research for 6G is the main driver.",
    points: [
      "Research proposals extend the operating frequencies into the sub-THz range.",
      "Architecture trends include open RAN, distributed MIMO, and reconfigurable surfaces.",
      "Unverified: this note does not confirm the final 6G performance targets.",
    ],
  },
  "53.1": {
    summary: "Research problem formulation turns a vague goal into a precise question that a measurement or simulation can answer. It also fixes the constraints and the metric that decides success.",
    points: [
      "Write the question so the answer is a number, for example: does the LNA reach a noise figure below 2 dB from 2.4 to 2.5 GHz at 10 mW input power?",
      "List the constraints first: frequency range, power, size, cost, and any regulatory limit.",
      "Separate known inputs from unknowns, and give each unknown a planned way to resolve it.",
    ],
  },
  "53.2": {
    summary: "An analytical model is a set of equations that describes how an RF circuit or structure behaves. Its assumptions are stated explicitly so the model's limits are known.",
    points: [
      "Start with the simplest model that captures the dominant effect, such as a lumped RLC resonator, before moving to a full electromagnetic model.",
      "State each assumption (lossless, matched, small signal, far field) and the range over which it holds.",
      "Unverified: a lumped-element model is usually accepted when the element is well below a wavelength, often quoted as lambda/10. Check the limit for the specific structure.",
    ],
    formula: [
      "Series RLC resonance: f0 = 1 / (2 pi sqrt(L C))",
    ],
    example: "For L = 10 nH and C = 1 pF: f0 = 1 / (2 pi sqrt(1e-8 x 1e-12)) = 1 / (2 pi x 1e-10) = 1.59 GHz.",
  },
  "53.3": {
    summary: "Mathematical derivation builds a result step by step from physical laws, such as Maxwell's equations or the telegrapher's equations. The result is checked against known limiting cases.",
    points: [
      "Begin from the governing law and state every step, so another engineer can follow the derivation.",
      "Check limiting cases: zero loss, very low frequency, or a matched load. The result must reduce to a known answer in each case.",
      "Track units through every step. Unit errors often appear only in the final check.",
    ],
    formula: [
      "Lossless transmission line, per unit length: dV/dz = -L dI/dt and dI/dz = -C dV/dt",
      "Characteristic impedance: Z0 = sqrt(L / C)",
    ],
  },
  "53.4": {
    summary: "Hypothesis testing compares a measured result with a prediction that could turn out false. The pass criterion is set before the test runs.",
    points: [
      "Write the hypothesis as a testable claim, for example: adding a 22 ohm series resistor reduces the ringing peak by at least 3 dB.",
      "Set the pass criterion and the number of repeated measurements before taking data.",
      "A failed test is a valid result. Do not change the criterion after seeing the data.",
    ],
  },
  "53.5": {
    summary: "Experimental design plans measurements so that only the variable under study changes. It uses controls, repeats, and a run order that avoids bias.",
    points: [
      "Change one factor at a time, or use a factorial design when factors interact.",
      "Include a control, such as a known reference device or a thru standard, to show the setup works.",
      "Randomize the run order when temperature or supply drift could bias the results. Repeats show the measurement spread.",
    ],
  },
  "53.6": {
    summary: "Circuit simulation predicts circuit behavior from a netlist and device models, using SPICE-type or harmonic-balance solvers. The result is only as good as the device models and the layout model.",
    points: [
      "Harmonic balance solves nonlinear RF circuits in the steady state. Transient SPICE on an RF carrier is much slower.",
      "Use vendor or measured S-parameter models, and check their valid frequency range.",
      "Simulation usually omits package and PCB parasitics. Add them before trusting results above a few GHz.",
    ],
  },
  "53.7": {
    summary: "Electromagnetic simulation solves Maxwell's equations numerically for a given geometry. It gives S-parameters, field maps, and radiation patterns.",
    points: [
      "Common methods are finite element (FEM), finite-difference time-domain (FDTD), and method of moments (MoM). Each suits a different class of structure.",
      "The mesh must resolve the smallest feature and the wavelength in the material. Refine the mesh until the result stops changing.",
      "Results depend on material data (permittivity, loss tangent) and boundary conditions. Check both before comparing to measurement.",
    ],
  },
  "53.8": {
    summary: "Multiphysics simulation couples RF electromagnetics with other physics, such as heat, mechanical stress, or fluid flow. It captures effects that a single-physics model misses.",
    points: [
      "A common coupling is RF loss heating the material, which then changes permittivity and resonant frequency.",
      "Run the electromagnetic and thermal solvers in sequence, and iterate until the temperatures converge.",
      "Multiphysics runs are slow, so include only the coupling that changes the answer.",
    ],
  },
  "53.9": {
    summary: "Prototype development builds a physical version of a design early enough to find problems that simulation misses. The prototype tests the assumptions the simulation made.",
    points: [
      "A prototype exposes layout, connector, grounding, and assembly effects that the simulation did not model.",
      "When a full design is costly, build a simple test structure first, such as a line or one filter section.",
      "Record the build details (component values, board revision, assembly notes), because they change the measured result.",
    ],
  },
  "53.10": {
    summary: "Measurement uncertainty is the range around a measured value that reflects errors from instruments, calibration, connections, and noise. It is reported with every result so the result can be judged.",
    points: [
      "Typical sources: VNA calibration residuals, cable and connector repeatability, mismatch, and the noise floor.",
      "Report an expanded uncertainty with a coverage factor. k = 2 gives about 95 percent confidence for a normal distribution.",
      "Independent (uncorrelated) sources combine as a root sum of squares.",
    ],
    formula: [
      "Combined uncertainty for uncorrelated sources: u_c = sqrt(u1^2 + u2^2 + ... + un^2)",
      "Expanded uncertainty: U = k x u_c, with k = 2",
    ],
    example: "Two uncorrelated contributions of 0.2 dB and 0.3 dB give u_c = sqrt(0.04 + 0.09) = 0.36 dB, so U = 2 x 0.36 = 0.72 dB.",
  },
  "53.11": {
    summary: "Model validation checks that a model predicts measured behavior within an agreed tolerance over the range where the model will be used. It uses data the model was not fitted to.",
    points: [
      "Validate against data that was not used to fit the model. Otherwise the test only measures the fit.",
      "Set the tolerance before the comparison, for example 0.5 dB insertion loss up to 6 GHz.",
      "A model that holds at one bias or temperature may fail at another, so test across the full operating range.",
    ],
  },
  "53.12": {
    summary: "Simulation-to-measurement correlation compares simulated and measured results to find where they disagree and why. The goal is to explain the gap, not to force the curves to overlap.",
    points: [
      "Compare the same quantities on the same axes, with the same reference impedance and de-embedded reference planes.",
      "Common causes of disagreement: fixture or connector parasitics, unmodelled loss, wrong substrate permittivity, and component tolerance.",
      "Change one model parameter at a time and record which change closes the gap.",
    ],
  },
  "53.13": {
    summary: "Statistical analysis describes measurement spread, tests whether two results truly differ, and estimates production yield across component variation.",
    points: [
      "Report the mean, the standard deviation, and the sample size together.",
      "Monte Carlo analysis samples component tolerances to estimate the fraction of units that meet the specification (yield).",
      "A difference between two results is real only when it exceeds the combined noise. A t-test or confidence interval checks this.",
    ],
    formula: [
      "Mean: x_bar = (1/N) sum x_i",
      "Sample standard deviation: s = sqrt( sum (x_i - x_bar)^2 / (N - 1) )",
    ],
    example: "Gain readings of 18.2, 18.5, 18.1, and 18.4 dB give a mean of 18.3 dB and a standard deviation of sqrt(0.10 / 3) = 0.18 dB.",
  },
  "53.14": {
    summary: "Parameter sensitivity measures how much an output changes when one input changes. It shows which tolerances matter most in the design.",
    points: [
      "Estimate sensitivity by changing one parameter by a small amount, such as 1 percent, around the nominal design.",
      "A parameter with high sensitivity needs a tight tolerance or a tuning step.",
      "Sensitivity is local. Recheck it when the design moves far from the nominal point.",
    ],
    formula: [
      "Normalized sensitivity: S = (dy / y) / (dx / x)",
    ],
    example: "Filter center frequency f0 is proportional to 1/sqrt(C), so its sensitivity to C is -0.5. A 2 percent increase in C lowers f0 by about 1 percent.",
  },
  "53.15": {
    summary: "Design-space exploration sweeps the allowed design variables to find which combinations meet all specifications. It makes the trade-offs between specifications visible.",
    points: [
      "Define the variables, their ranges, and the constraints before the sweep starts.",
      "A full grid grows quickly. Five variables with 10 levels each need 10^5 = 100,000 runs, so use sampling or screening first.",
      "Plot the feasible region and key trade-offs, such as noise figure versus power, to support the design choice.",
    ],
  },
  "53.16": {
    summary: "Optimization algorithms adjust design variables automatically to minimize a cost function built from the specifications.",
    points: [
      "Gradient methods are fast when the cost is smooth. Genetic algorithms and particle swarm methods handle rough, multi-minimum cost functions.",
      "The cost function weights each target. The weights decide the answer, so state them.",
      "Optimizers can stop at a local minimum. Rerun from several starting points and check the result against physical limits.",
    ],
  },
  "53.17": {
    summary: "A reproducible experiment records enough detail that another engineer can repeat the test and obtain the same result.",
    points: [
      "Record the instrument model and firmware, calibration date, cable and connector IDs, and settings such as IF bandwidth, averaging, and power level.",
      "Store raw data together with the scripts that process it, so every result can be recomputed.",
      "Keep design files and test scripts under version control.",
    ],
  },
  "53.18": {
    summary: "Research documentation records the method, data, and conclusions so that others can review and reuse the work.",
    points: [
      "Document the assumptions, the test setup, and the revision of the device under test.",
      "Keep failed runs and their causes, so the same mistake is not repeated.",
      "Keep measured facts separate from interpretation in the report.",
    ],
  },
  "53.19": {
    summary: "Technical paper analysis is a critical reading of an RF paper to judge whether its claims follow from its data.",
    points: [
      "Check the reported result against the measurement setup: calibration, reference plane, and measurement bandwidth.",
      "Compare reported figures of merit only under the same frequency, power, and bandwidth.",
      "Look for missing error bars, unclear test conditions, or a result shown at only one operating point.",
    ],
  },
  "53.20": {
    summary: "Research contribution evaluation judges how much a piece of work adds beyond existing work.",
    points: [
      "Identify what is new: a method, a device, a measured result, or a dataset.",
      "Compare against the best prior results under equal conditions, and state the remaining gap.",
      "Judge whether the result is reproducible and whether its limits are stated.",
    ],
  },
  "54.1": {
    summary: "RF exposure is the electromagnetic energy absorbed by people, or the field and power density they are in, from RF sources. Exposure limits are set to prevent harmful tissue heating.",
    points: [
      "Exposure depends on the field strength and the time spent in it.",
      "Limits are given as SAR for energy absorbed in tissue, and as power density or field strength for exposure from outside the body.",
      "Limits for occupational workers are higher than limits for the general public.",
    ],
  },
  "54.2": {
    summary: "Specific absorption rate (SAR) is the rate at which RF energy is absorbed per kilogram of tissue, in W/kg. It is the main metric for exposure from handheld and body-worn devices.",
    points: [
      "SAR is averaged over a fixed tissue mass, usually 1 g or 10 g, so local hotspots are captured.",
      "The FCC limit for the general public is 1.6 W/kg averaged over 1 g of tissue. The ICNIRP localized limit for the general public is 2 W/kg averaged over 10 g.",
      "SAR is measured with a probe in a tissue-simulating phantom.",
    ],
    formula: [
      "SAR = sigma x E_rms^2 / rho",
      "sigma = tissue conductivity (S/m), rho = tissue density (kg/m^3), E_rms = rms internal electric field (V/m)",
    ],
    example: "Tissue with sigma = 1 S/m, density 1000 kg/m^3, and internal E_rms = 10 V/m gives SAR = 1 x 10^2 / 1000 = 0.1 W/kg.",
  },
  "54.3": {
    summary: "The maximum permissible exposure (MPE) is the highest exposure level a regulator or standard allows for a given frequency, population, and exposure time.",
    points: [
      "Limits are set separately for occupational and general-public exposure.",
      "Limits depend on frequency. Power density is usually the metric at higher frequencies, and SAR at lower frequencies.",
      "Compliance is shown by calculation or measurement at the closest accessible point where people can be.",
    ],
  },
  "54.4": {
    summary: "RF power density is the power per unit area carried by an electromagnetic wave, in W/m^2 or mW/cm^2. In the far field it is compared directly with the MPE limit.",
    points: [
      "In the far field, power density from a point source falls with the square of the distance.",
      "Antenna gain raises the power density within the main beam.",
      "Unit conversion: 1 W/m^2 = 0.1 mW/cm^2.",
    ],
    formula: [
      "Power density: S = EIRP / (4 pi r^2)",
      "EIRP = transmitter power (W) x antenna gain (linear)",
    ],
    example: "A 10 W transmitter with a 10 dBi antenna (linear gain 10) has EIRP = 100 W. At r = 5 m, S = 100 / (4 pi x 25) = 0.318 W/m^2, which is 0.0318 mW/cm^2.",
  },
  "54.5": {
    summary: "An electromagnetic environment assessment surveys the RF fields at a site to identify the sources, measure their levels, and check them against exposure limits and interference risks.",
    points: [
      "List every source: transmitters, radar, Wi-Fi, and industrial equipment. Record the frequency, power, and location of each.",
      "Measure with a calibrated field probe or an antenna and spectrum analyzer, at the points where people or equipment will be.",
      "Repeat the survey after any change in nearby transmitters or building layout.",
    ],
  },
  "54.6": {
    summary: "Spectrum allocation is the assignment of frequency bands to services such as mobile, broadcast, or radar, together with the conditions of use.",
    points: [
      "The ITU Radio Regulations set the international allocation table, which the ITU divides into three regions. National regulators adopt and refine it.",
      "In the US, the FCC allocates non-federal spectrum and the NTIA manages federal use.",
      "An allocation sets the service, the power limits, and whether a band is licensed or license-exempt.",
    ],
  },
  "54.7": {
    summary: "Spectrum coexistence is the operation of different radio systems in the same area or band without unacceptable interference.",
    points: [
      "Coexistence methods include frequency separation, time sharing, listen-before-talk, power control, and spatial separation.",
      "Unlicensed bands such as 2.4 GHz use listen-before-talk and adaptive frequency hopping (Bluetooth uses AFH).",
      "Test coexistence with the actual neighboring systems, because models rarely capture every interaction.",
    ],
  },
  "54.8": {
    summary: "An emission mask is a graphical limit that sets the maximum allowed power spectral density versus frequency offset from the carrier.",
    points: [
      "The mask sets the in-channel power limit and the limit in adjacent bands, often with steps at set offsets.",
      "Mask limits are usually stated relative to the carrier, for example in dBc, or as absolute power.",
      "Measure with the resolution bandwidth specified by the standard, because the result depends on it.",
    ],
  },
  "54.9": {
    summary: "Spurious emission limits set the maximum power allowed outside the wanted channel, including harmonics and spurs.",
    points: [
      "Spurious emissions are measured over a wide frequency range. The lower and upper measurement frequencies are defined by each standard.",
      "Unverified: the exact upper measurement frequency rule for a given regulator. Check the current rule text before testing.",
      "Limits are usually given as absolute power in a stated measurement bandwidth.",
    ],
  },
  "54.10": {
    summary: "Adjacent-channel interference is interference from a signal in a neighboring channel. It comes from filter skirts, transmitter spectral regrowth, or limited receiver selectivity.",
    points: [
      "Receiver adjacent-channel selectivity shows how strong an adjacent signal can be before the wanted signal degrades.",
      "Transmitter leakage into the adjacent channel is measured as ACLR or ACPR.",
      "Linear power amplifiers and steep filters reduce this interference.",
    ],
    formula: [
      "ACLR (dB) = P_channel (dBm) - P_adjacent (dBm)",
    ],
    example: "A channel power of 0 dBm and an adjacent-channel power of -45 dBm give ACLR = 45 dB.",
  },
  "54.11": {
    summary: "EMC standards limit the electromagnetic emissions from equipment and define how well the equipment resists interference from other equipment.",
    points: [
      "Emission (radiated and conducted) and immunity are separate test sets.",
      "CISPR 32 covers emissions from multimedia equipment, and CISPR 35 covers its immunity.",
      "EN 301 489 is the ETSI EMC standard family for radio equipment in Europe. FCC Part 15 Subpart B covers unintentional radiators such as digital devices in the US.",
    ],
  },
  "54.12": {
    summary: "Equipment authorization is the formal approval that lets a radio product be sold or used. It rests on test results and a filing with the regulator.",
    points: [
      "In the US, the FCC grants equipment authorization under 47 CFR Part 2, with service rules such as Part 15 for unlicensed devices.",
      "Testing is done by an accredited lab, then the results are submitted for the approval.",
      "Authorization covers the tested design. A hardware or RF firmware change may require new testing.",
    ],
  },
  "54.13": {
    summary: "Regional certification is the radio and EMC approval each country or region requires. Approval in one region does not carry over to another.",
    points: [
      "Europe: CE marking under the Radio Equipment Directive, 2014/53/EU.",
      "US: FCC equipment authorization. Canada: ISED certification.",
      "Check each market's band list, power limits, and labeling rules before shipping.",
    ],
  },
  "54.14": {
    summary: "Antenna compliance shows that an antenna's gain, the radiated power, and its placement meet the regulatory limits.",
    points: [
      "The allowed EIRP depends on the band and the use. A higher-gain antenna usually requires lower conducted power to stay within the same EIRP limit.",
      "Exposure compliance can depend on the distance from the antenna to people, so check the separation distance.",
      "Confirm the antenna gain value used in the test matches the antenna that is shipped.",
    ],
    formula: [
      "Conducted power limit (dBm) = EIRP limit (dBm) - antenna gain (dBi)",
    ],
    example: "An EIRP limit of 36 dBm with a 6 dBi antenna gives a conducted limit of 30 dBm, which is 1 W.",
  },
  "54.15": {
    summary: "Safety interlocks are automatic cutoffs that stop RF power when a door opens, a cover is removed, or a fault is detected.",
    points: [
      "Interlocks must fail safe. Opening the interlock circuit must remove RF power.",
      "High-power equipment should use redundant sensing, such as two independent switches or a power-level monitor.",
      "Test interlocks on a schedule and record each result.",
    ],
  },
  "54.16": {
    summary: "Laboratory RF safety is the set of practices that protect people in an RF lab from high power, RF exposure, and electrical hazards.",
    points: [
      "Mark controlled zones where power density can exceed the limit, and post signs at their entrances.",
      "Use shielded enclosures and matched terminations. Never run a high-power test into an open port.",
      "Measure the field before working near an operating antenna or high-power source.",
    ],
  },
  "54.17": {
    summary: "Product compliance planning schedules the tests, filings, and labeling a product needs before launch, and identifies the design choices that affect them.",
    points: [
      "List the target markets early, because each one sets its own standards, tests, and fees.",
      "Pre-compliance testing finds problems before the formal lab visit, when fixes are cheaper.",
      "Unverified: typical lab booking lead times. Confirm with the test lab before planning the schedule.",
    ],
  },
  "54.18": {
    summary: "Regulatory test documentation is the record that shows a product was tested to the specified standard under known conditions.",
    points: [
      "Include the test plan, the setup photos, the instruments with calibration dates, the measurement uncertainty, and the results.",
      "Record the firmware version and the operating modes tested, such as maximum power and each channel.",
      "Unverified: how long the regulator requires these records to be kept. Check the rule for each market.",
    ],
  },
  "55.1": {
    summary: "A complex baseband representation describes a bandpass signal as a complex signal centered at 0 Hz. Removing the carrier lets the signal be sampled at its bandwidth instead of the carrier frequency.",
    points: [
      "A real bandpass signal is s(t) = Re{ x(t) exp(j 2 pi fc t) }, where x(t) is the complex baseband signal.",
      "x(t) = I(t) + j Q(t) holds the amplitude and phase of the signal relative to the carrier.",
      "Processing x(t) is much cheaper than processing s(t) at the carrier frequency.",
    ],
    formula: [
      "s(t) = Re{ x(t) exp(j 2 pi fc t) }",
      "x(t) = I(t) + j Q(t)",
    ],
    example: "A 20 MHz wide signal at 2.4 GHz needs about 20 MSa/s of complex samples. Sampling the carrier directly needs more than 4.8 GSa/s.",
  },
  "55.2": {
    summary: "IQ signal processing works on the in-phase (I) and quadrature (Q) components of a signal, which together carry its amplitude and phase.",
    points: [
      "I is the real part and Q is the imaginary part of the complex baseband signal.",
      "Amplitude and phase follow from I and Q.",
      "Frequency shifts, filters, and most DSP blocks operate on both components together.",
    ],
    formula: [
      "Amplitude = sqrt(I^2 + Q^2)",
      "Phase = atan2(Q, I)",
    ],
    example: "For I = 3 and Q = 4, the amplitude is 5 and the phase is atan(4/3) = 53.13 degrees.",
  },
  "55.3": {
    summary: "An analytic signal has only positive-frequency content. The Hilbert transform produces its imaginary part from a real signal.",
    points: [
      "For a real signal x(t), the analytic signal is z(t) = x(t) + j H{x(t)}, where H is the Hilbert transform.",
      "The spectrum of z(t) is zero for negative frequencies and twice the original for positive frequencies.",
      "A Hilbert filter on a real sampled signal produces I and Q components for downstream processing.",
    ],
    formula: [
      "z(t) = x(t) + j H{x(t)}",
    ],
  },
  "55.4": {
    summary: "Digital filtering removes or shapes frequency content in sampled data using multiply-and-add operations on the samples.",
    points: [
      "A filter is specified by its passband, stopband, ripple, and transition width.",
      "A narrower transition band needs more taps in an FIR filter, or a higher order in an IIR filter.",
      "A linear time-invariant filter produces its output by convolving the input with its impulse response.",
    ],
    formula: [
      "y[n] = sum over k of h[k] x[n-k]",
      "Kaiser estimate of FIR length: N = (A - 7.95) / (14.36 x df / fs), with A = stopband attenuation in dB and df = transition width in Hz",
    ],
    example: "For A = 60 dB, a 1 kHz transition width, and fs = 48 kHz: N = (60 - 7.95) / (14.36 x 1000 / 48000) = 52.05 / 0.2992 = 174 taps.",
  },
  "55.5": {
    summary: "FIR filters use only feed-forward taps and are always stable. IIR filters add feedback, which gives sharper response with fewer coefficients but introduces stability limits.",
    points: [
      "FIR filters can have exactly linear phase when their taps are symmetric.",
      "IIR filters need all poles inside the unit circle for stability. Their phase is not linear.",
      "Fixed-point IIR filters can show limit cycles, which are small persistent oscillations.",
    ],
    formula: [
      "FIR: y[n] = sum over k of b[k] x[n-k]",
      "IIR: y[n] = sum over k of b[k] x[n-k] - sum over k >= 1 of a[k] y[n-k]",
    ],
  },
  "55.6": {
    summary: "A polyphase filter bank splits a signal into several frequency channels. It computes each channel at a lower rate and avoids calculating outputs that a filter-then-decimate design would discard.",
    points: [
      "A filter bank divides the band into M channels, each sampled at a lower rate.",
      "Polyphase decomposition splits the prototype filter into M sub-filters that run at the lower rate.",
      "Channelizers in wideband receivers and multi-channel SDR use this structure.",
    ],
  },
  "55.7": {
    summary: "Digital upconversion shifts a baseband signal to a higher center frequency in the digital domain, before the DAC.",
    points: [
      "Multiply the complex baseband signal by a complex exponential at the target offset frequency.",
      "Interpolate (raise the sample rate) first, so the shifted spectrum fits within the Nyquist range.",
      "The real output is I cos - Q sin at the offset frequency.",
    ],
    formula: [
      "y[n] = Re{ x[n] exp(j 2 pi f_offset n / fs) }",
    ],
    example: "A 70 MHz shift at fs = 280 MSa/s is 0.25 cycles per sample. The complex exponential then cycles through 1, j, -1, -j, so the shift takes 4 samples per cycle.",
  },
  "55.8": {
    summary: "Digital downconversion shifts a digitized IF signal to baseband, then filters and decimates it to a lower sample rate.",
    points: [
      "Multiply the real input by cosine and by sine at the IF to produce I and Q.",
      "A low-pass filter removes the sum term and the unwanted image after mixing.",
      "Decimate after filtering to reduce the sample rate. For a real input, mixing halves the amplitude, so a gain of 2 corrects it.",
    ],
    formula: [
      "I[n] = x[n] cos(2 pi f_if n / fs)",
      "Q[n] = -x[n] sin(2 pi f_if n / fs)",
    ],
  },
  "55.9": {
    summary: "A numerically controlled oscillator (NCO) generates sine and cosine samples digitally from a phase accumulator and a lookup table.",
    points: [
      "Each sample, the phase accumulator adds a tuning word. The tuning word sets the output frequency.",
      "The frequency resolution is fs / 2^N, where N is the accumulator width in bits.",
      "Spurs and phase noise depend on the lookup table resolution and the phase truncation.",
    ],
    formula: [
      "f_out = FTW x fs / 2^N",
      "Frequency resolution = fs / 2^N",
    ],
    example: "A 32-bit accumulator at fs = 1 GSa/s has a resolution of 1e9 / 2^32 = 0.233 Hz.",
  },
  "55.10": {
    summary: "Direct digital synthesis (DDS) builds a waveform from an NCO, a sine lookup table, and a DAC. It gives fast frequency switching and fine frequency steps.",
    points: [
      "The chain is an NCO, a sine lookup table, a DAC, and an analog reconstruction filter.",
      "Unverified: the practical output limit of about 40 percent of the DAC update rate. Confirm the limit against the device datasheet.",
      "Phase truncation and DAC nonlinearity create spurs, and they usually set the spur-free dynamic range.",
    ],
    formula: [
      "f_out = FTW x f_clk / 2^N",
    ],
  },
  "55.11": {
    summary: "Multirate signal processing changes the sample rate within a signal chain, using decimation and interpolation.",
    points: [
      "Decimation by M keeps every M-th sample after low-pass filtering. Interpolation by L inserts L - 1 zeros between samples, then filters.",
      "Changing the rate in stages lowers the processing load.",
      "Place each rate change where the filter cost is lowest.",
    ],
  },
  "55.12": {
    summary: "Decimation and interpolation change the sample rate by integer factors. A filter is required with each change to prevent aliasing or imaging.",
    points: [
      "Decimation by M needs a low-pass filter with cutoff below fs_out / 2, or the signal aliases.",
      "Interpolation by L raises the rate to L x fs_in, and a low-pass filter removes the images.",
      "CIC filters need no multipliers and suit large rate changes. They are followed by a compensation filter to correct the passband droop.",
    ],
    formula: [
      "Decimation: fs_out = fs_in / M",
      "Interpolation: fs_out = L x fs_in",
    ],
    example: "A 245.76 MSa/s stream decimated by 8 gives 30.72 MSa/s. The filter cutoff must lie below 15.36 MHz, which is half the output rate.",
  },
  "55.13": {
    summary: "Carrier frequency offset correction removes the frequency error between the transmitter and receiver oscillators.",
    points: [
      "Offsets come from oscillator tolerance. Their size in hertz scales with the carrier frequency.",
      "Estimate the offset from a known preamble or pilot, or from the correlation between repeated symbols.",
      "Correct by multiplying the samples by a complex exponential at the negative of the estimated offset.",
    ],
    formula: [
      "Offset (Hz) = ppm x 1e-6 x f_carrier",
    ],
    example: "A 2.5 ppm oscillator error at 5.8 GHz gives an offset of 2.5e-6 x 5.8e9 = 14.5 kHz.",
  },
  "55.14": {
    summary: "Carrier phase recovery estimates and removes the phase offset between the received carrier and the local reference, so symbols land on the correct constellation points.",
    points: [
      "A phase error rotates the whole constellation. Estimation uses known pilot symbols or decisions from the symbol detector.",
      "A Costas loop or a decision-directed phase-locked loop tracks the phase over time.",
      "Dense constellations such as 16-QAM and above need a more precise phase estimate, because their points are closer together.",
    ],
  },
  "55.15": {
    summary: "Timing recovery estimates the correct sampling instant so that samples are taken at the symbol centers.",
    points: [
      "A timing error moves the samples away from the symbol peak. This closes the eye opening and increases errors.",
      "Timing error detectors such as Gardner and Mueller-Muller drive a loop that adjusts the sampling instant.",
      "An interpolator, such as a Farrow filter, produces the sample at the estimated instant between the ADC samples.",
    ],
  },
  "55.16": {
    summary: "Adaptive equalization adjusts filter taps over time to undo the distortion a channel adds, using a training sequence or the symbol decisions.",
    points: [
      "An LMS equalizer updates its taps with the error, using a step size that sets the trade-off between speed and stability.",
      "A linear equalizer is simple. A decision feedback equalizer handles longer delay spreads.",
      "The equalizer must be long enough to cover the channel's delay spread.",
    ],
    formula: [
      "Error: e[n] = d[n] - w^H[n] x[n]",
      "LMS update: w[n+1] = w[n] + mu e*[n] x[n]",
    ],
  },
  "55.17": {
    summary: "Digital predistortion (DPD) applies the inverse of a power amplifier's nonlinearity to the transmit signal, so the amplifier output is linear.",
    points: [
      "Power amplifier compression creates spectral regrowth in adjacent channels and distorts the constellation.",
      "A polynomial or memory polynomial model describes the amplifier. The predistorter is set to its inverse.",
      "A feedback path from the amplifier output lets the DPD adapt to temperature and aging.",
    ],
    formula: [
      "Memory polynomial: y[n] = sum over k and m of a[k,m] x[n-m] |x[n-m]|^(k-1)",
    ],
  },
  "55.18": {
    summary: "Crest factor reduction (CFR) lowers the peak-to-average power ratio of a signal, so the power amplifier can operate closer to saturation.",
    points: [
      "Crest factor is the ratio of peak power to average power, usually expressed in dB.",
      "Methods include clipping with filtering, peak cancellation, and tone reservation.",
      "Peak reduction adds distortion. It must be checked against the EVM and the spectral mask.",
    ],
    formula: [
      "PAPR (dB) = 10 log10( P_peak / P_average )",
    ],
    example: "A sine wave has a peak power twice its average power, so its PAPR is 10 log10(2) = 3.01 dB.",
  },
  "55.19": {
    summary: "IQ imbalance compensation corrects the gain and phase mismatch between the I and Q paths. The mismatch creates an image of the signal at the mirror frequency.",
    points: [
      "A gain error and a phase error together set the image rejection ratio (IRR).",
      "The errors are estimated with a single tone or a training signal, then corrected with a 2 x 2 matrix or a set of coefficients.",
      "The formula below is an approximation for small errors.",
    ],
    formula: [
      "IRR (linear) approximately equals 4 / (eps^2 + phi^2), with eps = fractional gain error and phi = phase error in radians",
    ],
    example: "A 1 percent gain error (0.01) and a 1 degree phase error (0.01745 rad) give IRR = 4 / (0.0001 + 0.000305) = 9,886, which is about 40 dB.",
  },
  "55.20": {
    summary: "Fixed-point implementation converts a DSP algorithm from floating-point to integer arithmetic, with chosen word lengths and scaling.",
    points: [
      "Each bit of word length adds about 6.02 dB of signal-to-quantization-noise ratio (SQNR) for a full-scale sine.",
      "Choose the integer and fraction bits (Q-format) so values do not overflow. Saturating arithmetic prevents wrap-around errors.",
      "Compare the fixed-point model with the floating-point reference and measure the error.",
    ],
    formula: [
      "Ideal SQNR (dB) = 6.02 N + 1.76, where N = number of bits",
    ],
    example: "A 12-bit converter gives 6.02 x 12 + 1.76 = 74.0 dB SQNR for a full-scale sine.",
  },
  "55.21": {
    summary: "FPGA-based DSP implements the signal processing in FPGA logic for parallel, deterministic, high-rate operation.",
    points: [
      "An FPGA runs many multiply-accumulate operations in parallel using its DSP slices.",
      "Pipelining raises the clock rate, but each pipeline stage adds latency, which matters inside feedback loops.",
      "The design is limited by DSP slices, block RAM, logic, and timing closure.",
    ],
  },
  "55.22": {
    summary: "Real-time DSP optimization reduces computation and memory use so the algorithm meets its per-sample time budget at the required rate.",
    points: [
      "The cycle budget per sample is the clock rate divided by the sample rate.",
      "Use filter symmetry, polyphase structures, and multirate processing to cut multiplies.",
      "Profile first, and optimize the largest cost rather than the code assumed to be slow.",
    ],
    formula: [
      "Cycles per sample = f_clock / f_sample",
    ],
    example: "A 500 MHz clock processing a 10 MSa/s stream has 500e6 / 10e6 = 50 clock cycles per sample.",
  },
  "56.1": {
    summary: "A software-defined radio (SDR) performs most of its signal processing, such as modulation, filtering, and demodulation, in software on a general-purpose or DSP platform. Its RF front end is the only fixed analog hardware.",
    points: [
      "An ADC or DAC converts the signal near the antenna or at an intermediate frequency. The rest of the chain is software.",
      "Changing the waveform means changing software, not hardware.",
      "Performance is limited by the RF front end's dynamic range, the converter, and the processor throughput.",
    ],
  },
  "56.2": {
    summary: "The RF front end is the analog path between the antenna and the converter. It sets the noise figure, selectivity, dynamic range, and tuning range of the radio.",
    points: [
      "A typical chain is antenna, bandpass or preselect filter, LNA, tunable filters, attenuator, mixer or direct connection, anti-alias filter, and ADC.",
      "The front end sets the noise figure and the strongest signal the radio can handle without distortion.",
      "Preselection filters protect against strong out-of-band signals, which can desensitize the receiver.",
    ],
  },
  "56.3": {
    summary: "A direct-sampling receiver digitizes the RF signal without a mixer. It needs a converter fast enough for the frequencies of interest, or it uses bandpass sampling.",
    points: [
      "Nyquist zone k covers (k - 1) x fs/2 to k x fs/2. A signal in zone k aliases to a frequency that depends on the zone.",
      "Bandpass sampling places a band into a Nyquist zone. The band must fit in one zone without overlap.",
      "Converter dynamic range and clock jitter limit performance at high input frequencies.",
    ],
    formula: [
      "Nyquist zone k: (k - 1) fs/2 < f < k fs/2",
    ],
    example: "A 900 MHz signal sampled at 250 MSa/s lies in zone 8 (875 to 1000 MHz). Its alias is 250 - (900 mod 250) = 250 - 150 = 100 MHz.",
  },
  "56.4": {
    summary: "A superheterodyne SDR mixes the RF signal to a fixed intermediate frequency (IF) and digitizes the IF. It uses the classic superheterodyne architecture.",
    points: [
      "The local oscillator (LO) mixes the input down to a fixed IF.",
      "The image frequency lies 2 x IF from the wanted signal, on the other side of the LO. An image filter before the mixer rejects it.",
      "The architecture gives good selectivity and dynamic range, at the cost of an LO and image filter.",
    ],
    formula: [
      "IF = |f_RF - f_LO|",
      "Image frequency (high-side LO) = f_RF + 2 x IF",
    ],
    example: "A 100 MHz signal with a 10.7 MHz IF and a high-side LO at 110.7 MHz has its image at 110.7 + 10.7 = 121.4 MHz.",
  },
  "56.5": {
    summary: "A zero-IF SDR mixes the RF signal directly to baseband, producing I and Q signals at 0 Hz IF.",
    points: [
      "There is no image problem, because the image falls on the wanted signal itself and the IQ processing separates them.",
      "DC offset, LO leakage, and IQ imbalance must be corrected or filtered out.",
      "Flicker noise in the baseband amplifiers affects low-frequency signals.",
    ],
  },
  "56.6": {
    summary: "Digital intermediate frequency means digitizing a signal at an IF and doing the downconversion, filtering, and decimation in digital hardware.",
    points: [
      "The analog stage is simpler, because the mixing and channel filtering move into software or the FPGA.",
      "The IF sets the ADC sample rate and the anti-alias filter requirement.",
      "Digital mixing avoids analog LO leakage and analog IQ mismatch, though NCO spurs remain.",
    ],
  },
  "56.7": {
    summary: "IQ sample streaming sends the I and Q sample streams from the radio to a host or FPGA as a continuous, time-stamped data flow.",
    points: [
      "Common formats are 8-bit, 12-bit in 16-bit words, or 16-bit integers for each of I and Q.",
      "The host link (such as USB 3 or PCIe) must carry the full data rate without drops.",
      "Unverified: the sustained throughput of any specific host interface depends on the driver and the host system. Measure it on the target hardware.",
    ],
    formula: [
      "Data rate (bit/s) = fs x 2 x bits per sample",
    ],
    example: "A 20 MSa/s stream with 16-bit I and Q carries 20e6 x 2 x 16 = 640 Mbit/s.",
  },
  "56.8": {
    summary: "Software-based modulation generates a modulated waveform in software and sends it to the DAC or upconverter.",
    points: [
      "The modulator maps bits to symbols, applies pulse shaping, and produces the IQ samples.",
      "A new waveform needs only a software change, not a hardware change.",
      "Sample rate and processing latency limit which waveforms can run in real time.",
    ],
  },
  "56.9": {
    summary: "Software-based demodulation recovers bits from IQ samples by synchronizing, equalizing, and decoding in software.",
    points: [
      "The usual steps are frequency correction, timing recovery, carrier phase recovery, equalization, symbol decision, and decoding.",
      "Each step runs a loop or estimator, so the software must keep pace with the sample rate.",
      "Quality is reported as error vector magnitude (EVM) and bit error rate (BER).",
    ],
  },
  "56.10": {
    summary: "GNU Radio is an open-source framework in which signal processing blocks are connected into a flowgraph and run in Python or C++.",
    points: [
      "Blocks pass streams of samples or messages to one another. Flowgraphs can be built in GNU Radio Companion (graphical) or written in Python.",
      "The scheduler runs blocks in threads. Buffers between blocks add latency.",
      "Hardware is accessed through source and sink blocks, including UHD blocks for USRP devices.",
    ],
  },
  "56.11": {
    summary: "An FPGA-based SDR runs the high-rate processing, such as mixing, filtering, and decimation, in FPGA logic, while the host handles control and lower-rate tasks.",
    points: [
      "The FPGA handles streams of tens to hundreds of MSa/s with fixed, predictable latency.",
      "Host software controls the radio through registers or a network interface.",
      "FPGA development costs more time and expertise than software processing.",
    ],
  },
  "56.12": {
    summary: "The FPGA-to-processor interface is the link that carries samples and control registers between FPGA logic and a host CPU or embedded processor.",
    points: [
      "Common links are PCIe, USB, 10 Gigabit Ethernet, and on-chip AXI for SoC FPGAs.",
      "The link throughput and DMA setup determine whether the sample rate can be sustained.",
      "Buffered DMA transfers avoid an interrupt for every sample.",
    ],
  },
  "56.13": {
    summary: "A real-time data pipeline moves samples from the ADC through the processing stages to the output, meeting a deadline for each block of samples.",
    points: [
      "Stages pass buffers to the next stage. The pipeline throughput is set by the slowest stage.",
      "A late block causes dropped input samples (overflow) or output gaps (underrun).",
      "Monitor buffer fill levels and dropped-sample counters during operation.",
    ],
  },
  "56.14": {
    summary: "Buffers absorb timing differences between processing stages. Latency is the delay from input to output.",
    points: [
      "A larger buffer tolerates more scheduling jitter but adds delay.",
      "Overflow occurs when input outruns processing. Underrun occurs when processing outruns input.",
      "Total latency also includes the processing delay of each stage.",
    ],
    formula: [
      "Buffer latency (s) = N / fs, where N is the buffer size in samples",
    ],
    example: "A 4096-sample buffer at 2 MSa/s adds 4096 / 2e6 = 2.05 ms of latency.",
  },
  "56.15": {
    summary: "Synchronization aligns sample clocks, local oscillators, and time stamps across hardware, so that data from different devices or channels lines up.",
    points: [
      "A shared 10 MHz reference and a 1 pulse-per-second (PPS) signal keep several radios aligned in time.",
      "Phase-coherent multi-channel radios need a common LO and clock, or a calibrated fixed phase offset.",
      "Hardware time stamps tie each sample to a real-time clock.",
    ],
  },
  "56.16": {
    summary: "A multi-channel SDR receives or transmits on several channels at once. Its channels share or synchronize clocks and LOs.",
    points: [
      "Shared clocks and LOs make the channels phase-coherent, which direction finding and beamforming need.",
      "Data rate and processing load scale with the channel count.",
      "Gain and phase differences between channels drift with temperature, so calibrate them.",
    ],
    example: "Four channels at 10 MSa/s with 16-bit I and Q carry 4 x 10e6 x 2 x 16 = 1.28 Gbit/s.",
  },
  "56.17": {
    summary: "A remote radio architecture places the RF hardware at a remote site and runs the processing at a central site or in the cloud, connected by a network.",
    points: [
      "Digitized IQ or processed data crosses the network, so link bandwidth limits the sample rate and channel count.",
      "Network latency and jitter affect any loop that must run in real time.",
      "Used for remote labs and distributed sensing.",
    ],
  },
  "56.18": {
    summary: "SDR calibration measures and corrects the errors in the analog and digital paths, including gain, DC offset, IQ imbalance, and frequency response.",
    points: [
      "Remove DC offset by subtracting the mean, and correct IQ imbalance using a known tone.",
      "Measure gain and frequency response across the band with a calibrated reference source.",
      "Calibration values change with temperature and LO frequency, so store them in tables and repeat the calibration for critical use.",
    ],
  },
  "56.19": {
    summary: "SDR performance benchmarking measures throughput, latency, dynamic range, and noise figure in a repeatable way, so different setups can be compared.",
    points: [
      "Measure the metrics the application needs: the sample rate sustained without drops, latency, spurious-free dynamic range, and noise figure.",
      "Use fixed test signals and record the setup, because software versions and host hardware change the results.",
      "Report each result with its test conditions and the number of runs.",
    ],
  },
  "56.20": {
    summary: "SDR security and isolation protects SDR hardware and software from unauthorized control and data access, and separates the RF functions from the host network.",
    points: [
      "Authenticate control links and restrict who can change frequency and power. An unrestricted SDR can transmit on any band it supports.",
      "Isolate the RF processing from general networks, and use signed firmware where the device supports it.",
      "Transmit only on bands and power levels the operator is authorized to use.",
    ],
  },
  "57.1": {
    summary: "The sampling theorem states that a band-limited signal can be recovered exactly from its samples if the sampling rate is at least twice the highest frequency in the signal. That minimum rate, 2 x f_max, is the Nyquist rate.",
    points: [
      "Sampling below the Nyquist rate folds spectral content into the band of interest, and the original signal can no longer be recovered.",
      "Real converters only approximate the ideal case, so an anti-alias filter must reject content above fs/2 before the sampler.",
      "For a lowpass signal whose highest frequency is f_max, the Nyquist rate is 2 x f_max.",
    ],
    formula: [
      "fs >= 2 x f_max",
      "Nyquist frequency = fs / 2",
    ],
    example: "A signal with content up to 20 MHz needs a sample rate of at least 40 MSPS (mega-samples per second). A 40 MSPS converter has a Nyquist frequency of 20 MHz.",
  },
  "57.2": {
    summary: "Aliasing is the false appearance of a high-frequency input at a lower frequency after sampling. Anti-aliasing is a low-pass filter placed before the sampler that removes input content above fs/2 so it cannot fold into the band of interest.",
    points: [
      "An input at frequency f appears at the alias |f - k x fs|, where k is the integer that brings the result into the range 0 to fs/2.",
      "Aliasing cannot be removed after sampling. Digital filtering cannot tell a true tone from its alias.",
      "The anti-alias filter must attenuate interference above fs/2 below the converter noise floor.",
    ],
    formula: [
      "alias frequency = |f - k x fs|, with k chosen so the result lies between 0 and fs/2",
    ],
    example: "A 7 MHz tone sampled at 10 MSPS (fs/2 = 5 MHz) appears at |7 - 10| = 3 MHz.",
  },
  "57.3": {
    summary: "Undersampling deliberately samples a signal below twice its highest frequency. This works when the signal occupies a band that lies inside one Nyquist zone, so the aliased copy keeps all of the information.",
    points: [
      "Nyquist zone k spans (k - 1) x fs/2 to k x fs/2. A signal that lies inside one zone can be recovered from the samples.",
      "The sample rate must be at least twice the signal bandwidth, not twice its highest frequency.",
      "Even-numbered zones fold with spectral inversion, so the low and high edges of the signal swap positions in the baseband image.",
    ],
    formula: [
      "Nyquist zone k: (k - 1) x fs/2 <= f <= k x fs/2",
      "Minimum rate: fs >= 2 x B, where B is the signal bandwidth",
    ],
    example: "A 10 MHz wide signal at 105 to 115 MHz, sampled at 40 MSPS, lies in zone 6 (100 to 120 MHz). Because 6 is even, it folds to 5 to 15 MHz with its edges swapped. A 110 MHz tone appears at |110 - 120| = 10 MHz.",
  },
  "57.4": {
    summary: "Bandpass sampling is undersampling applied to a band that does not start at DC. It chooses a sample rate and a Nyquist zone so that the whole band fits between the zone edges.",
    points: [
      "For a band from fL to fH, the allowed sample rate for zone m is 2 x fH / m <= fs <= 2 x fL / (m - 1), for integer m >= 2.",
      "Lower zone numbers allow higher sample rates. The lowest practical rate approaches 2 x B, where B is the band width.",
      "A narrow band far from DC can be sampled at a rate much lower than its carrier frequency.",
    ],
    formula: [
      "2 x fH / m <= fs <= 2 x fL / (m - 1), for integer m >= 2",
      "m is the Nyquist zone index that contains the band",
    ],
    example: "For a band from 100 to 110 MHz with m = 10, the allowed range is 2 x 110 / 10 = 22 MSPS to 2 x 100 / 9 = 22.2 MSPS. A rate of 22.1 MSPS puts the band in zone 10, which spans 99.45 to 110.5 MHz.",
  },
  "57.5": {
    summary: "ADC architectures trade speed, resolution, and power against each other. The main types are flash, pipeline, successive approximation (SAR), and sigma-delta, and time-interleaving is used to raise the rate of any of them.",
    points: [
      "Flash converters are the fastest and have the lowest resolution.",
      "Pipeline converters give high speed and medium-to-high resolution, with a latency of several clock cycles.",
      "SAR converters are power-efficient at medium speed and medium resolution.",
      "Sigma-delta converters reach high resolution at low bandwidth by using oversampling.",
    ],
  },
  "57.6": {
    summary: "A flash ADC compares the input against all quantization levels at once, using a bank of parallel comparators, and then encodes the result. It converts in one clock step, so it is the fastest ADC type.",
    points: [
      "An N-bit flash ADC needs 2^N - 1 comparators.",
      "Comparator count, input capacitance, and power grow quickly with resolution, so flash ADCs stay at low resolution.",
      "Reference ladder accuracy and comparator offsets set the linearity.",
    ],
    example: "An 8-bit flash ADC needs 2^8 - 1 = 255 comparators.",
  },
  "57.7": {
    summary: "A pipeline ADC resolves the input over a chain of stages. Each stage resolves a few bits, subtracts its result with a DAC, amplifies the remainder, and passes the remainder to the next stage.",
    points: [
      "Each stage works on a different sample at the same time, so throughput is high while each sample has a latency of several clock cycles.",
      "Redundancy in each stage allows digital error correction of comparator offsets.",
      "Pipeline designs suit high-rate converters with resolution in the 10 to 14 bit range.",
    ],
  },
  "57.8": {
    summary: "A SAR ADC finds the output code one bit at a time, from most significant to least significant, using a comparator and an internal DAC. The binary search takes one comparison per bit.",
    points: [
      "An N-bit conversion needs N comparison steps, so the internal clock must run at least N times the sample rate.",
      "Power use is low because only one comparator and a capacitive DAC are active, which makes SAR ADCs common in low-power designs.",
      "Capacitor mismatch in the DAC sets the linearity.",
    ],
    example: "A 12-bit SAR ADC running at 1 MSPS needs 12 comparison steps per sample, so its internal clock must run at 12 MHz or faster, before any settling overhead.",
  },
  "57.9": {
    summary: "A sigma-delta ADC oversamples the input at a rate much higher than the signal bandwidth. A feedback loop shapes the quantization noise out of the signal band, and a digital decimation filter then reduces the sample rate.",
    points: [
      "Resolution comes from oversampling and noise shaping rather than from precise comparators. A 1-bit quantizer is common.",
      "Each doubling of the oversampling ratio (OSR) gives about 9 dB (1.5 bits) more SQNR for a first-order loop.",
      "Sigma-delta converters suit audio and low-bandwidth measurement. High-bandwidth RF sampling usually uses other architectures.",
    ],
    formula: [
      "SQNR (dB) = 6.02 x N + 1.76 - 5.17 + 30 x log10(OSR), first-order loop, N-bit quantizer",
    ],
    example: "A first-order loop with a 1-bit quantizer and OSR = 64 gives SQNR = 6.02 + 1.76 - 5.17 + 30 x log10(64) = 56.8 dB, or about 9.1 effective bits.",
  },
  "57.10": {
    summary: "RF-sampling ADCs have an input bandwidth of several GHz. They sample the carrier directly, so no intermediate-frequency mixer stage is needed.",
    points: [
      "Because the carrier is sampled directly, the converter's input bandwidth and aperture jitter set the usable RF frequency.",
      "The designer chooses the Nyquist zone that contains the signal and filters out the other zones.",
      "Sample clock quality matters most at high input frequencies, because clock jitter turns into noise in proportion to input frequency.",
    ],
    example: "A 2.4 GHz carrier sampled at 1.0 GSPS aliases to |2400 - 2 x 1000| = 400 MHz.",
  },
  "57.11": {
    summary: "A DAC converts digital codes to an analog output level. The architecture sets the speed, linearity, and output drive of the converter.",
    points: [
      "Resistor-string and binary-weighted DACs suit low speed and low resolution.",
      "R-2R ladder DACs are simple and accurate but limited in speed.",
      "Current-steering DACs are the usual choice for high-speed and RF output because they switch quickly and drive a load directly.",
      "Segmented current-steering combines thermometer and binary segments to improve linearity.",
    ],
  },
  "57.12": {
    summary: "An RF DAC generates its output at a radio frequency directly, using a high sample rate. Its output contains images of the signal at multiples of the sample rate, so a filter is needed to select one image.",
    points: [
      "Output images appear at k x fs plus or minus f_out, for integer k >= 1.",
      "The zero-order hold gives a sinc roll-off that reduces the output level at high frequency, and the design must account for it.",
      "A bandpass filter after the DAC chooses the wanted image and rejects the others.",
    ],
    example: "A 2 GSPS DAC producing a 300 MHz tone has images at 2000 - 300 = 1700 MHz and 2000 + 300 = 2300 MHz. A filter must reject both.",
  },
  "57.13": {
    summary: "Quantization noise is the error from rounding a continuous input to one of 2^N levels. For an ideal N-bit converter, this error sets a full-scale sine SNR of about 6.02 x N + 1.76 dB.",
    points: [
      "The error is treated as uniformly distributed between minus and plus half an LSB, which gives an rms value of LSB / sqrt(12).",
      "The 6.02 dB per bit rule holds for an ideal converter. Real converters have more noise and distortion.",
      "Oversampling spreads this noise over a wider band, so the noise inside the signal band falls.",
    ],
    formula: [
      "LSB = V_FS / 2^N, where V_FS is the full-scale range (peak to peak)",
      "RMS quantization noise = LSB / sqrt(12)",
      "Ideal full-scale sine SNR = 6.02 x N + 1.76 dB",
    ],
    example: "A 12-bit ADC with a 2 V peak-to-peak full-scale range has LSB = 2 / 4096 = 0.488 mV, rms quantization noise of about 0.14 mV, and an ideal SNR of 74.0 dB.",
  },
  "57.14": {
    summary: "Effective number of bits (ENOB) expresses the real performance of a converter as the resolution of an ideal converter with the same measured SINAD. SINAD is the signal-to-noise-and-distortion ratio in dB.",
    points: [
      "ENOB is always lower than the nominal bit count because of noise, distortion, and jitter.",
      "Measure ENOB with a sine-wave FFT test at the input frequency of interest, because performance usually falls as input frequency rises.",
    ],
    formula: [
      "ENOB = (SINAD - 1.76) / 6.02",
    ],
    example: "A converter with a measured SINAD of 62 dB has ENOB = (62 - 1.76) / 6.02 = 10.0 bits, even if it is sold as a 12-bit part.",
  },
  "57.15": {
    summary: "Spurious-free dynamic range (SFDR) is the ratio, in dBc, of the fundamental tone power to the power of the largest spur in the output spectrum. It shows how strong the largest distortion product or spur is relative to the signal.",
    points: [
      "SFDR is set mainly by harmonic distortion and spurs, while SNR is set mainly by noise.",
      "SFDR depends on the input level, so the test input level must be stated with the result.",
    ],
    example: "A tone at -1 dBFS with a largest spur at -78 dBFS has SFDR = -1 - (-78) = 77 dBc.",
  },
  "57.16": {
    summary: "Aperture jitter is the random variation in the instant when the ADC samples. It adds an error that grows with input frequency and limits the SNR at high frequency.",
    points: [
      "Jitter-limited SNR = -20 x log10(2 x pi x f_in x t_j), where t_j is the rms jitter.",
      "Halving the input frequency or the jitter raises the limit by about 6 dB.",
      "Jitter comes from the sample clock and from the sampling circuit.",
    ],
    formula: [
      "SNR_jitter (dB) = -20 x log10(2 x pi x f_in x t_j)",
    ],
    example: "With rms jitter of 100 fs (1e-13 s) and f_in = 1 GHz, the SNR is limited to about 64 dB. At f_in = 2 GHz the limit is about 58 dB.",
  },
  "57.17": {
    summary: "Clock phase noise is random phase variation on the sampling clock. It turns into timing jitter at each sampling instant, so it causes the same kind of error as aperture jitter.",
    points: [
      "The rms jitter comes from the integrated phase noise over the offset band that affects the converter, not from a single spot value.",
      "Clock dividers and buffer chains can add phase noise, so the clock path to the ADC must be kept clean.",
    ],
    formula: [
      "t_j = phi_rms / (2 x pi x f_clk)",
      "phi_rms = integrated clock phase noise in radians, f_clk = clock frequency",
    ],
    example: "A 1 GHz clock with 1 mrad (0.001 rad) of integrated phase noise has t_j = 0.001 / (2 x pi x 1e9) = 159 fs. This jitter then limits the SNR as shown in 57.16.",
  },
  "57.18": {
    summary: "A time-interleaved ADC uses M converters in parallel, each sampling in turn, to reach a total rate of M x fs_c, where fs_c is the rate of each channel. Mismatch between the channels creates spurs, and calibration removes them.",
    points: [
      "Offset mismatch creates spurs at multiples of fs_c, including DC.",
      "Gain mismatch and timing skew create spurs at f_in plus or minus multiples of fs_c.",
      "Calibration measures and corrects each channel's offset, gain, and timing, often in the background.",
    ],
    formula: [
      "Offset spurs at k x fs_c, k = 0, 1, 2, ...",
      "Gain and timing spurs at f_in +/- k x fs_c",
    ],
    example: "Four channels at 1 GSPS each give a total of 4 GSPS. Offset mismatch creates spurs at multiples of 1 GHz. A 300 MHz input creates gain and timing spurs at 300 MHz plus or minus 1 GHz, which are 700 MHz and 1.3 GHz.",
  },
  "57.19": {
    summary: "Linearity describes how closely a converter's transfer curve follows an ideal straight line. Differential nonlinearity (DNL) and integral nonlinearity (INL) are the standard measures.",
    points: [
      "DNL is the deviation of each code width from 1 LSB. A DNL of -1 LSB or lower leaves the code with no width, so the code is missing.",
      "INL is the deviation of the transfer curve from a straight line, measured in LSB. INL is a major source of harmonic distortion.",
      "Both are measured with a slow ramp input or a histogram test.",
    ],
    formula: [
      "DNL(k) = (actual width of code k / 1 LSB) - 1",
      "INL(k) = deviation of transition k from the ideal straight line, in LSB",
    ],
    example: "A code that is 1.3 LSB wide has DNL = 1.3 - 1 = +0.3 LSB.",
  },
  "57.20": {
    summary: "The ADC or DAC RF interface is the circuitry between the antenna or RF chain and the converter. It sets the signal level, impedance matching, filtering, and clock quality that the converter needs.",
    points: [
      "A balun, transformer, or differential driver converts the single-ended 50 ohm RF path to the converter's input.",
      "An anti-alias filter goes before the ADC, and the signal level must use the full-scale range without clipping.",
      "Keep the sample clock short and clean, because clock jitter sets the high-frequency SNR limit (see 57.16).",
      "Decouple the supplies and keep the converter's ground and layout balanced.",
    ],
    example: "A full-scale sine of 1 V peak-to-peak into 50 ohms has a peak of 0.5 V and a power of 0.5^2 / (2 x 50) = 2.5 mW, or about +4 dBm.",
  },
  "58.1": {
    summary: "The radar range equation gives the power received from a target at range R. It sets the maximum range at which the echo still exceeds the receiver's minimum detectable signal.",
    points: [
      "Received power falls with the fourth power of range, so doubling the range cuts the echo power by 16 times, or about 12 dB.",
      "The antenna gain G appears squared because it applies on both transmit and receive. Wavelength squared sets the effective area.",
      "The maximum range is the fourth root of the expression, so 16 times more transmit power only doubles the maximum range.",
    ],
    formula: [
      "Pr = Pt x G^2 x lambda^2 x sigma / ((4 x pi)^3 x R^4)",
      "Rmax = [Pt x G^2 x lambda^2 x sigma / ((4 x pi)^3 x Smin)]^(1/4)",
    ],
    example: "Pt = 1 kW, G = 30 dB (1000), lambda = 0.03 m (10 GHz), sigma = 1 m^2, Smin = 1e-13 W. The numerator is 1000 x 1000^2 x 0.03^2 x 1 = 9 x 10^5. The denominator is (4 x pi)^3 x 1e-13 = 1.98 x 10^-10. The ratio is 4.54 x 10^15, and its fourth root gives Rmax of about 8.2 km.",
  },
  "58.2": {
    summary: "Radar cross section (RCS, sigma) is the area that would reflect the same power as an isotropic scatterer, measured in square meters or dBsm. It depends on target size, shape, material, aspect angle, and frequency.",
    points: [
      "A sphere much bigger than the wavelength (the optical region) has sigma = pi x r^2, which equals its projected area. Flat plates and other shapes do not follow this rule: their RCS depends strongly on aspect angle and can greatly exceed the projected area at specular angles. A flat plate at normal incidence has sigma = 4 pi A^2 / lambda^2.",
      "Edges, corners, and flat plates can give large, narrow peaks. Trihedral corner reflectors are used as calibration targets.",
      "The RCS changes with aspect angle, so the same target can give a very different echo from a different direction.",
    ],
    formula: [
      "Sphere in the optical region: sigma = pi x r^2",
      "dBsm = 10 x log10(sigma in m^2)",
    ],
    example: "A sphere of radius 0.5 m has sigma = pi x 0.5^2 = 0.785 m^2, which is -1.05 dBsm.",
  },
  "58.3": {
    summary: "Pulsed radar sends short RF pulses and times each echo to find range. The pulse width sets range resolution, and the pulse repetition frequency (PRF) sets the maximum unambiguous range.",
    points: [
      "Range comes from the round-trip echo delay: R = c x t / 2.",
      "Range resolution for a pulse of width tau is c x tau / 2. Shorter pulses give finer resolution.",
      "The unambiguous range is R_u = c / (2 x PRF). Echoes from beyond R_u fold into a later pulse interval.",
    ],
    formula: [
      "R = c x t / 2",
      "Range resolution = c x tau / 2",
      "R_u = c / (2 x PRF)",
    ],
    example: "A 1 us pulse gives a range resolution of 3e8 x 1e-6 / 2 = 150 m. A PRF of 1 kHz gives R_u = 3e8 / (2 x 1000) = 150 km.",
  },
  "58.4": {
    summary: "Continuous-wave (CW) radar transmits a constant tone and receives echoes at the same time. It measures Doppler shift, which gives radial velocity, but without modulation it does not measure range.",
    points: [
      "Transmit and receive run at the same time, so the transmitter leaks into the receiver. Isolation and transmitter phase noise are the main design issues.",
      "A pure CW radar gives no range. Adding frequency modulation, as in FMCW (58.5), gives range.",
      "The Doppler shift is f_d = 2 x v x f0 / c, where v is the radial velocity.",
    ],
    formula: [
      "f_d = 2 x v x f0 / c",
    ],
    example: "A target moving at 30 m/s toward a 10 GHz radar shifts the echo by f_d = 2 x 30 x 10e9 / 3e8 = 2 kHz.",
  },
  "58.5": {
    summary: "FMCW (frequency-modulated continuous-wave) radar sweeps the transmit frequency linearly and mixes each echo with the transmitted signal. The resulting beat frequency is proportional to target range.",
    points: [
      "The beat frequency is f_b = 2 x R x S / c, where S = B / T is the chirp slope.",
      "Range resolution is c / (2 x B), which depends on the sweep bandwidth only.",
      "A moving target adds a Doppler term, so up and down chirps are used to separate range from velocity.",
    ],
    formula: [
      "f_b = 2 x R x S / c",
      "S = B / T",
      "Range resolution = c / (2 x B)",
    ],
    example: "A chirp with B = 150 MHz over T = 1 ms has S = 1.5 x 10^11 Hz/s. A target at 100 m gives f_b = 2 x 100 x 1.5e11 / 3e8 = 100 kHz. The range resolution is 3e8 / (2 x 150e6) = 1 m.",
  },
  "58.6": {
    summary: "Pulse compression transmits a long, frequency-coded or phase-coded pulse and compresses the echo with a matched filter into a short pulse. It gives the energy of a long pulse with the range resolution of a short one.",
    points: [
      "The compression ratio equals B x tau, the time-bandwidth product.",
      "Range resolution follows the bandwidth B, not the pulse length.",
      "Linear FM (chirp) and phase codes are the common waveforms.",
    ],
    formula: [
      "Compression ratio = B x tau",
      "Range resolution = c / (2 x B)",
    ],
    example: "A 10 us chirp with B = 10 MHz has a compression ratio of 100. Its range resolution is 3e8 / (2 x 10e6) = 15 m, compared with 1500 m for an uncompressed 10 us pulse.",
  },
  "58.7": {
    summary: "A matched filter has an impulse response equal to the time-reversed transmitted waveform. For a known signal in white noise, it gives the maximum output SNR.",
    points: [
      "The maximum output SNR depends only on the signal energy E and the noise density N0, not on the waveform shape.",
      "A Doppler mismatch reduces the matched-filter output, so a filter bank or Doppler-tolerant waveform is used when target speed is unknown.",
    ],
    formula: [
      "Maximum output SNR = 2 x E / N0",
    ],
    example: "With E / N0 = 5 (linear), the maximum output SNR is 2 x 5 = 10, which is 10 dB.",
  },
  "58.8": {
    summary: "Range-Doppler processing arranges the echoes from successive pulses into a two-dimensional map. A fast-time FFT gives range, and a slow-time FFT across pulses gives Doppler, and so radial velocity, for each range bin.",
    points: [
      "The unambiguous velocity for a monostatic radar is v_max = lambda x PRF / 4. This corresponds to a Doppler range of plus or minus PRF / 2.",
      "Range-Doppler maps feed detection, clutter filtering, and tracking.",
    ],
    formula: [
      "v_max = lambda x PRF / 4",
    ],
    example: "At lambda = 0.03 m and PRF = 1 kHz, v_max = 0.03 x 1000 / 4 = 7.5 m/s.",
  },
  "58.9": {
    summary: "Doppler estimation measures a target's Doppler shift, from which the radial velocity follows. Velocity resolution depends on how long the echo is observed.",
    points: [
      "For a monostatic radar, the radial velocity is v = f_d x lambda / 2.",
      "Velocity resolution is lambda / (2 x T_CPI), where T_CPI is the coherent processing interval.",
      "Windowing reduces Doppler sidelobes at the cost of a wider main lobe.",
    ],
    formula: [
      "f_d = 2 x v / lambda",
      "Velocity resolution = lambda / (2 x T_CPI)",
    ],
    example: "At lambda = 0.03 m and a 10 ms coherent processing interval, the velocity resolution is 0.03 / (2 x 0.01) = 1.5 m/s.",
  },
  "58.10": {
    summary: "Clutter suppression removes unwanted echoes from the ground, sea, or rain. Most clutter is stationary or slow, so it sits near zero Doppler and can be filtered out.",
    points: [
      "A moving target indicator (MTI) subtracts successive pulses, so returns from stationary objects cancel.",
      "Blind speeds are speeds where a target's Doppler shift equals a multiple of the PRF. Those targets are cancelled too.",
      "Moving clutter, such as trees in wind or sea waves, needs wider notches or adaptive methods such as space-time adaptive processing (STAP).",
    ],
    formula: [
      "Blind speed: v_n = n x lambda x PRF / 2, for n = 1, 2, 3",
    ],
    example: "At lambda = 0.03 m and PRF = 1 kHz, the first blind speed is 0.03 x 1000 / 2 = 15 m/s.",
  },
  "58.11": {
    summary: "Constant false-alarm rate (CFAR) detection sets the detection threshold from the noise level measured around each cell under test. The false-alarm probability therefore stays roughly constant as clutter and noise change.",
    points: [
      "Cell-averaging CFAR (CA-CFAR) averages N reference cells in total, N/2 on each side of the test cell. The greatest-of (GO) variant handles clutter edges. The smallest-of (SO) variant handles closely spaced or multiple targets.",
      "Threshold = alpha x noise estimate. The scale factor alpha sets the false-alarm probability.",
      "A strong target inside the reference cells raises the threshold and can mask weaker targets.",
    ],
    formula: [
      "CA-CFAR threshold T = alpha x (sum of the N reference cell powers) / N",
      "For square-law detection in Gaussian noise: alpha = N x (Pfa^(-1/N) - 1)",
    ],
    example: "For N = 16 and Pfa = 1e-6, alpha = 16 x (10^(6/16) - 1) = 16 x 1.371 = 21.9.",
  },
  "58.12": {
    summary: "Radar tracking estimates a target's position and velocity over time from repeated measurements. A filter predicts the next state and then updates it with each new detection.",
    points: [
      "Alpha-beta filters suit simple, fixed-rate tracking. Kalman filters are used when the noise and motion models are known.",
      "Gating limits which detections can update a track, which reduces wrong associations.",
      "Tracks are started, confirmed after enough hits, and deleted after a run of missed scans.",
    ],
  },
  "58.13": {
    summary: "Multiple-target detection separates several targets that fall in the same cell or close to each other, and assigns each detection to the correct track. Resolution in range, Doppler, and angle sets how close two targets can be and still be separated.",
    points: [
      "Two targets closer together than the range resolution appear as a single echo.",
      "Nearest-neighbour and global nearest-neighbour methods match detections to tracks. Joint probabilistic data association (JPDA) handles ambiguous cases.",
      "Multi-target systems need track management to avoid creating false tracks from clutter.",
    ],
    example: "With 10 MHz of bandwidth, the range resolution is 3e8 / (2 x 10e6) = 15 m. Two targets 10 m apart can fall in the same 15 m range cell, depending on their position. When they do, range alone cannot separate them.",
  },
  "58.14": {
    summary: "MIMO radar uses several transmitters and receivers. Orthogonal waveforms let each receiver separate the echoes from each transmitter, which forms a larger virtual array.",
    points: [
      "With N_t transmitters and N_r receivers, the virtual array has N_t x N_r elements.",
      "The virtual array gives a larger effective aperture, which improves angular resolution.",
      "The waveforms must stay orthogonal, through time, frequency, or code division, or the transmitters cross-talk.",
    ],
    example: "Three transmitters and four receivers form 3 x 4 = 12 virtual elements.",
  },
  "58.15": {
    summary: "A phased-array radar steers its beam electronically by setting the phase of each element. The beam direction can change within microseconds, without moving the antenna.",
    points: [
      "For a steering angle theta, the phase step between adjacent elements is delta_phi = 2 x pi x d x sin(theta) / lambda.",
      "An element spacing of lambda / 2 or less keeps grating lobes out of the visible range.",
      "Each element usually has its own transmit/receive module (T/R module).",
    ],
    formula: [
      "delta_phi = 2 x pi x d x sin(theta) / lambda",
    ],
    example: "With d = lambda / 2 and theta = 30 degrees, the phase step is 2 x pi x 0.5 x 0.5 = pi / 2, which is 90 degrees per element.",
  },
  "58.16": {
    summary: "Synthetic aperture radar (SAR) uses the motion of a platform to build a long synthetic antenna. Coherent processing of the echoes gives fine cross-range (azimuth) resolution from a small physical antenna.",
    points: [
      "For a strip-map SAR, the azimuth resolution is about D / 2, where D is the physical antenna length along the track. It does not depend on range.",
      "Range resolution comes from the transmitted bandwidth, as in other pulsed or chirped radars.",
      "SAR needs precise knowledge of the platform position and motion, usually from an inertial unit and GNSS.",
    ],
    formula: [
      "Azimuth resolution (strip-map) = D / 2",
      "Real-beam azimuth resolution = lambda x R / D",
    ],
    example: "A 2 m antenna gives about 1 m azimuth resolution at any range. A real-beam radar at X band (lambda = 0.03 m) with the same antenna at 10 km resolves only 0.03 x 10000 / 2 = 150 m.",
  },
  "58.17": {
    summary: "Automotive radar detects vehicles and other objects around a car. The main band is 76 to 81 GHz, and 24 GHz was used for short-range sensors.",
    points: [
      "Most automotive radars use FMCW waveforms to measure range and relative velocity.",
      "Applications include adaptive cruise control (long range), automatic emergency braking, and blind-spot and rear cross-traffic detection.",
      "Unverified: the regional phase-out dates for 24 GHz short-range radar should be checked against current regulator notices before design.",
    ],
    example: "At 77 GHz, lambda = 3e8 / 77e9 = 3.9 mm, so antenna arrays fit in small housings.",
  },
  "58.18": {
    summary: "Weather radar measures the reflectivity of precipitation, usually as the radar reflectivity factor Z in dBZ, to estimate rainfall rate. It scans the atmosphere to map storms and precipitation type.",
    points: [
      "The Marshall-Palmer relation Z = 200 x R^1.6 (Z in mm^6/m^3, R in mm/h) is a common approximation for rain. Other Z-R relations apply to snow and other conditions.",
      "Dual-polarization radar compares horizontal and vertical returns to infer particle shape and type.",
      "Attenuation at high frequency, such as X or C band, can weaken echoes behind heavy rain.",
    ],
    formula: [
      "Z = 200 x R^1.6 (Marshall-Palmer, R in mm/h)",
      "dBZ = 10 x log10(Z), with Z in mm^6/m^3",
    ],
    example: "Rain at R = 10 mm/h gives Z = 200 x 10^1.6 = 7962 mm^6/m^3, which is 39 dBZ.",
  },
  "58.19": {
    summary: "Radar calibration establishes the relation between measured returns and true target properties, such as range offset, angle boresight, and the RCS scale. It uses reference targets with known properties.",
    points: [
      "Trihedral corner reflectors and standard spheres are common reference targets with a known RCS.",
      "Range calibration removes fixed delays in the electronics and cables.",
      "Antenna boresight and gain are checked by measuring known targets at known angles.",
    ],
  },
  "58.20": {
    summary: "Radar signal processing turns raw ADC samples into target detections. The usual chain is pulse compression or matched filtering, Doppler processing, clutter suppression, CFAR detection, and then plots for tracking.",
    points: [
      "Each stage improves SNR or removes interference before the next stage.",
      "Ideal coherent integration of N pulses gives a processing gain of 10 x log10(N) dB.",
    ],
    example: "Coherent integration of 64 pulses gives an ideal processing gain of 10 x log10(64) = 18 dB.",
  },
  "59.1": {
    summary: "Insertion-loss synthesis designs a filter from a specified insertion-loss response, usually a polynomial prototype with an equal-ripple or maximally flat passband. The result is a lowpass prototype ladder of inductors and capacitors.",
    points: [
      "Choose the response type (Butterworth, Chebyshev, or elliptic) and the order that meets the stopband requirement.",
      "The element values come from the prototype polynomial, which is then scaled to the target frequency and impedance.",
      "The ripple constant k sets the passband ripple level.",
    ],
    formula: [
      "Insertion loss LA(w) = 1 + k^2 x |F(w)|^2, where F is the prototype polynomial",
    ],
  },
  "59.2": {
    summary: "Image-parameter methods design a ladder filter by cascading sections, each defined by its image impedance and propagation constant. This is an older design route that has mostly been replaced by insertion-loss synthesis.",
    points: [
      "Adjacent sections must have matching image impedances, so the cascade is designed section by section.",
      "Image-parameter designs are approximate in the passband and usually need optimization afterward.",
    ],
  },
  "59.3": {
    summary: "A prototype lowpass filter is a normalized design with its cutoff at 1 rad/s, a 1 ohm source, and a load of g(n+1) ohm. Its element values g1 to gn are the starting point for other filter types.",
    points: [
      "The filter order n equals the number of reactive elements in the ladder.",
      "Butterworth prototypes are maximally flat. Chebyshev values depend on the ripple level and are computed from the ripple specification.",
      "g0 is the source value (1 ohm). The load value g(n+1) equals 1 ohm only for some responses, such as Butterworth. For even-order Chebyshev prototypes it does not.",
    ],
    formula: [
      "Butterworth: g_k = 2 x sin((2k - 1) x pi / (2n)), for k = 1 to n",
    ],
    example: "For n = 3, g1 = 2 x sin(pi/6) = 1.0, g2 = 2 x sin(pi/2) = 2.0, and g3 = 2 x sin(5pi/6) = 1.0.",
  },
  "59.4": {
    summary: "Frequency transformations convert a normalized lowpass prototype into lowpass, highpass, bandpass, or bandstop filters at the target frequency. Each prototype element becomes a reactive element or a resonator at the real frequency.",
    points: [
      "The lowpass-to-highpass transformation inverts the frequency variable. Series inductors become series capacitors, and shunt capacitors become shunt inductors.",
      "The lowpass-to-bandpass transformation maps each prototype element to a resonator at the center frequency. The bandwidth is set by the fractional bandwidth (FBW).",
      "Impedance and frequency scaling then give the final element values.",
    ],
    formula: [
      "Lowpass-to-bandpass: w' = (1 / FBW) x (w / w0 - w0 / w)",
      "FBW = (f2 - f1) / f0, where f0 is the center frequency",
    ],
  },
  "59.5": {
    summary: "Coupling-matrix synthesis describes a filter as resonators linked by a matrix of couplings and detunings. Eigen-analysis of this matrix gives the poles, and the S-parameters follow from the matrix.",
    points: [
      "The matrix holds the resonator detunings on its diagonal and the couplings off the diagonal. The source and load couple to the first and last resonators.",
      "Matrix synthesis handles cross-couplings that create transmission zeros, which a simple ladder cannot always produce.",
      "The coupling values are extracted from the target response and then mapped to physical dimensions.",
    ],
  },
  "59.6": {
    summary: "Cross-coupled filters add coupling between non-adjacent resonators. The extra signal path cancels the transmission at specific frequencies, which creates transmission zeros next to the passband.",
    points: [
      "The sign and size of each cross-coupling set whether its zero falls above or below the passband.",
      "Zeros steepen the skirts, so fewer resonators meet a given stopband rejection.",
      "Cross-coupling needs extra layout and tuning effort in the physical filter.",
    ],
  },
  "59.7": {
    summary: "A transmission zero is a frequency where the transmission S21 is zero, which gives very high rejection at that frequency. Zeros are placed in the stopband to improve selectivity.",
    points: [
      "Zeros come from cross-coupling, parallel signal paths, or an elliptic-type response.",
      "A zero placed close to the band edge gives a sharper cutoff, but it costs group-delay flatness and more tuning effort.",
      "All-pole filters have no finite transmission zeros.",
    ],
  },
  "59.8": {
    summary: "Generalized Chebyshev responses have equal-ripple passbands and transmission zeros placed at chosen frequencies. They are usually realized with coupling-matrix synthesis.",
    points: [
      "The zeros are chosen in the stopband, so the designer trades rejection at those frequencies against passband return loss.",
      "Unverified: the maximum number of finite transmission zeros for a given resonator count depends on the coupling topology. Check this against the chosen topology before design.",
    ],
  },
  "59.9": {
    summary: "Quasi-elliptic filters place transmission zeros on one or both sides of the passband. They give steep skirts with a Chebyshev-like passband, and they are a practical form of elliptic-function response for microwave hardware.",
    points: [
      "Zeros on both sides give symmetric steep skirts. Zeros on one side give an asymmetric response.",
      "Cross-coupled resonator networks realize the zeros in physical hardware.",
    ],
  },
  "59.10": {
    summary: "A dual-mode resonator supports two orthogonal modes in one physical cavity or resonator. Each mode acts as a separate resonator, so the filter needs half as many cavities for the same order.",
    points: [
      "The coupling between the two modes is set by a tuning element or a perturbation in the cavity, such as a screw or a corner cut.",
      "Spurious modes and coupling between the two modes must be controlled in the design.",
      "Dual-mode filters are compact and are used in base-station and satellite hardware.",
    ],
    example: "A four-cavity dual-mode filter behaves like an 8-pole filter, with two poles per cavity.",
  },
  "59.11": {
    summary: "Multimode resonators support three or more useful modes in one resonator. They raise the number of poles per unit volume, which reduces filter size.",
    points: [
      "A triple-mode cavity filter is a common example.",
      "Each extra mode needs its own coupling path, which adds design complexity.",
    ],
    example: "A triple-mode cavity provides three poles in a single cavity.",
  },
  "59.12": {
    summary: "Combline filters use parallel rods or lines that are shorted at one end and loaded with a capacitance or tuning screw at the other. Their electrical length is less than a quarter wavelength, which makes them compact.",
    points: [
      "Tuning screws set the capacitance at the open end and tune the resonance.",
      "Combline filters are compact and tunable, which suits base-station and mobile hardware.",
    ],
  },
  "59.13": {
    summary: "Interdigital filters use parallel lines that are about a quarter wavelength long at the center frequency, with alternate ends shorted. Coupling between adjacent lines sets the bandwidth.",
    points: [
      "Interdigital filters are compact and suited to moderate-bandwidth bandpass designs.",
      "The spacing between adjacent lines sets the coupling strength.",
    ],
  },
  "59.14": {
    summary: "Hairpin filters are planar microstrip or stripline filters built from half-wavelength resonators folded into a U shape. The folding saves area.",
    points: [
      "Each hairpin resonator is about half a wavelength long at the center frequency, with the fold keeping the total electrical length the same.",
      "Parallel-coupled arms provide the coupling between neighboring resonators.",
      "Planar construction is low cost, but the substrate loss limits the achievable Q.",
    ],
  },
  "59.15": {
    summary: "Cavity filters use metal resonant cavities coupled through irises or probes. The high unloaded Q gives low insertion loss, and cavities handle high power well.",
    points: [
      "Cavities are usually bulky, which is a drawback in small equipment.",
      "The coupling is set by iris size and by probe or screw geometry.",
      "Cavity filters are common in base stations and satellite payloads.",
    ],
  },
  "59.16": {
    summary: "Waveguide filters are built from rectangular or ridge waveguide sections, with irises, posts, or screws as the coupling elements. The waveguide cutoff sets the lowest usable frequency.",
    points: [
      "The TE10 mode of a rectangular waveguide has cutoff f_c = c / (2 x a), where a is the wide dimension.",
      "Waveguide filters have very low loss and high power handling.",
    ],
    formula: [
      "f_c (TE10) = c / (2 x a)",
    ],
    example: "WR-90 has a = 22.86 mm, so f_c = 3e8 / (2 x 0.02286) = 6.56 GHz.",
  },
  "59.17": {
    summary: "Dielectric resonator filters use ceramic blocks with a high relative permittivity to confine the field. Their high Q and small size make them useful for mid-band filters.",
    points: [
      "The resonant size scales with the inverse square root of the permittivity, so higher permittivity gives a smaller resonator.",
      "Dielectric resonators drift with temperature, which must be compensated through the ceramic composition or the structure.",
      "Tuning uses screws or posts in a metal enclosure.",
    ],
  },
  "59.18": {
    summary: "A diplexer combines two bandpass or bandstop filters at a common port, separating two frequency bands. Each filter must present a suitable impedance at the junction for the other filter.",
    points: [
      "Each channel filter must look like an open or a matched load to the other channel's band.",
      "Channel separation and isolation depend on the stopband rejection of each filter.",
      "The junction is matched with reactive elements or a shared resonator.",
    ],
  },
  "59.19": {
    summary: "A triplexer is a combining network with three channel filters on a common port. It extends diplexer design to three frequency bands.",
    points: [
      "Each channel must present a suitable impedance to the other two, which is harder with more channels.",
      "The three bands must be separated enough to fit the transition regions between channels.",
      "Triplexers are used where a single antenna serves three bands.",
    ],
  },
  "59.20": {
    summary: "A multiplexer combines or splits several channel filters on a common port. Diplexers and triplexers are the two-channel and three-channel cases.",
    points: [
      "Each channel filter is designed with the other channels present, and the common-port impedance must stay matched across all bands.",
      "Manifold or star junction topologies are used, with the connecting line lengths tuned for each junction.",
      "Multiplexer performance is judged by isolation between channels and insertion loss in each passband.",
    ],
  },
  "59.21": {
    summary: "Reconfigurable filters change their center frequency, bandwidth, or both under electronic control. They let one filter cover several bands.",
    points: [
      "Tuning elements include varactor diodes, MEMS switches, PIN diodes, and motor-driven tuning screws.",
      "Varactor tuning adds loss and reduces power handling compared with a fixed filter.",
      "The response must stay within the specification at every tuning state.",
    ],
  },
  "59.22": {
    summary: "Filter tuning sets each resonance to its target after manufacture. Sensitivity analysis shows how much the response changes when a dimension or material property moves, which affects yield and cost.",
    points: [
      "Tuning uses screws, posts, or alignment steps guided by the measured response.",
      "Sensitivity analysis estimates how much each resonance and coupling shifts for a given dimensional error, so tolerances can be set.",
      "Automated tuning uses the measured response in an optimization loop.",
    ],
  },
  "59.23": {
    summary: "Multipaction is a resonant electron avalanche between metal surfaces in vacuum or at low pressure. It causes loss, detuning, and damage at high RF power levels.",
    points: [
      "Multipaction occurs in vacuum or at low gas pressure, so it is a main risk for space hardware.",
      "Its onset depends on frequency, gap size, power level, and the surface material and condition.",
      "Designers avoid it through gap sizing, surface treatment, and power margin. Qualification testing is standard practice for flight hardware.",
    ],
  },
  "60.1": {
    summary: "Piezoelectric materials generate an electric charge under mechanical stress, and they deform under an applied electric field. This two-way coupling is the basis for acoustic-wave RF devices.",
    points: [
      "Common materials include quartz, lithium niobate (LiNbO3), lithium tantalate (LiTaO3), and aluminum nitride (AlN).",
      "The coupling strength is set by the piezoelectric coefficients and the electromechanical coupling coefficient.",
      "The crystal cut and wave direction determine which coefficients apply, so orientation matters.",
    ],
    formula: [
      "S = s x T + d x E (strain from stress T and field E)",
      "D = d x T + eps x E (electric displacement D from stress and field)",
    ],
  },
  "60.2": {
    summary: "Surface acoustic waves (SAW) travel along the surface of a piezoelectric substrate. An interdigital transducer (IDT) launches them from an electrical signal.",
    points: [
      "The SAW velocity is roughly 3000 to 4000 m/s on common substrates, far slower than the electromagnetic wave, so SAW devices are small.",
      "The acoustic wavelength is twice the center-to-center spacing of adjacent IDT fingers, so the finger pitch sets the center frequency.",
    ],
    formula: [
      "f0 = v / lambda",
      "lambda = 2 x p, where p is the center-to-center spacing of adjacent fingers",
    ],
    example: "With a SAW velocity of 3500 m/s and a wavelength of 4 um, f0 = 3500 / 4e-6 = 875 MHz.",
  },
  "60.3": {
    summary: "Bulk acoustic waves (BAW) travel through the thickness of a piezoelectric film between two electrodes. The film thickness sets the resonance, so BAW devices work at higher frequencies than SAW devices.",
    points: [
      "The half-wave thickness resonance is f = v / (2 x t), where v is the longitudinal acoustic velocity in the film.",
      "Unverified: the AlN longitudinal velocity used in design is roughly 10,000 to 11,000 m/s. Confirm it against a material datasheet before design.",
      "Film thickness sets the frequency directly, so thickness tolerance matters.",
    ],
    formula: [
      "f = v / (2 x t)",
    ],
    example: "A 2.5 um AlN film with v = 10,000 m/s resonates near f = 10,000 / (2 x 2.5e-6) = 2 GHz.",
  },
  "60.4": {
    summary: "A SAW resonator is an IDT placed between two reflector gratings. The reflectors trap the acoustic wave, which gives a sharp resonance.",
    points: [
      "Reflections from the gratings add up at the resonant wavelength and form a standing wave in the cavity.",
      "The Q is high, and the resonant frequency is set by the IDT pitch.",
      "One-port SAW resonators are the building blocks of ladder filters (see 60.5).",
    ],
  },
  "60.5": {
    summary: "SAW filters combine resonators in ladder, lattice, or double-mode SAW (DMS) structures. They are widely used for bandpass filtering in mobile RF front ends.",
    points: [
      "In a ladder filter, series resonators pass the signal near their resonance and shunt resonators shunt it to ground near theirs. The offset between the two frequencies sets the bandwidth.",
      "Unverified: the frequency above which SAW filters lose their advantage over other technologies varies by process. Do not rely on a fixed number.",
      "Temperature drift and power handling limit SAW filters (see 60.11 and 60.15).",
    ],
  },
  "60.6": {
    summary: "BAW resonators use thin piezoelectric films and vertical bulk waves to reach higher frequencies than SAW devices.",
    points: [
      "BAW devices usually handle more RF power than SAW devices at the same frequency.",
      "The frequency is set by the film thickness, so the process must control thickness closely.",
      "BAW resonators are modeled with the Butterworth-van Dyke model (see 60.9).",
    ],
  },
  "60.7": {
    summary: "An FBAR (film bulk acoustic resonator) has an air gap or cavity under its bottom electrode. The gap isolates the resonator from the substrate, and the air traps the acoustic wave.",
    points: [
      "The air interface reflects nearly all of the acoustic energy, which gives a high Q.",
      "The air gap is formed with a sacrificial layer that is removed during fabrication.",
      "The FBAR is a membrane, so it is more fragile than solidly mounted designs.",
    ],
  },
  "60.8": {
    summary: "A solidly mounted resonator (SMR) sits on an acoustic Bragg reflector, which is a stack of alternating high and low acoustic-impedance layers. The reflector confines the wave without an air gap.",
    points: [
      "Each reflector layer is about a quarter wavelength thick at the resonant frequency.",
      "Bragg reflectors often use tungsten or molybdenum for the high-impedance layers and silicon dioxide for the low-impedance layers.",
      "The solid structure is mechanically robust and suits wafer-level packaging.",
    ],
  },
  "60.9": {
    summary: "Acoustic filter synthesis designs ladder filters from resonators modeled as an electrical equivalent circuit, usually the Butterworth-van Dyke (BVD) model. Series and shunt resonators are chosen to meet the passband and rejection targets.",
    points: [
      "The BVD model is a motional branch (Lm, Cm, Rm) in parallel with a static capacitance C0. Its series resonance f_s and parallel resonance f_p set the device response.",
      "The offset between f_s and f_p in each resonator sets the bandwidth of the ladder.",
    ],
    formula: [
      "f_s = 1 / (2 x pi x sqrt(Lm x Cm))",
      "f_p = f_s x sqrt(1 + Cm / C0)",
    ],
    example: "With Cm = 0.2 pF, C0 = 1 pF, and f_s = 2 GHz, f_p = 2 x sqrt(1.2) = 2.19 GHz.",
  },
  "60.10": {
    summary: "The electromechanical coupling coefficient k^2 measures how much stored electrical energy the device converts into acoustic energy. It limits the bandwidth a resonator or filter can achieve.",
    points: [
      "A larger k^2 gives a wider usable bandwidth, because the spacing between f_s and f_p increases.",
      "k^2 depends on the material and the mode. Lithium niobate gives a much higher coupling than quartz for SAW.",
      "Unverified: texts define k^2 in different ways. Use the definition from the simulator or design kit in use.",
    ],
  },
  "60.11": {
    summary: "Temperature compensation reduces the change of resonant frequency with temperature. Acoustic velocity changes with temperature, so many uncompensated devices drift by tens of ppm per kelvin.",
    points: [
      "A silicon dioxide overlay has a positive temperature coefficient that offsets the negative drift of the piezoelectric substrate.",
      "The choice of substrate and cut can also reduce the drift.",
    ],
    example: "Illustrative only: a device at 2 GHz with a temperature coefficient of -40 ppm/K drifts by 40e-6 x 60 x 2e9 = 4.8 MHz over a 60 K change.",
  },
  "60.12": {
    summary: "Acoustic loss mechanisms reduce the Q and increase the insertion loss of resonators and filters. Losses come from the material, the electrodes, and energy that leaks into the substrate.",
    points: [
      "Material loss comes from internal friction and scattering, and it grows with frequency.",
      "Electrode loss is the resistance of the thin metal fingers or electrodes.",
      "Leakage happens when bulk waves radiate into the substrate or lateral modes escape the active area.",
    ],
  },
  "60.13": {
    summary: "Parasitic modes are unwanted acoustic modes, such as transverse or plate modes, that create spurious responses near the passband. They are usually weaker than the main mode, but they can degrade filter rejection.",
    points: [
      "Transverse modes come from the finite width of the resonator and appear as ripples near resonance.",
      "Apodization, which varies the electrode overlap or width, and frame or electrode shaping suppress transverse modes.",
      "Parasitic modes are checked in the measured frequency response and in simulation.",
    ],
  },
  "60.14": {
    summary: "Acoustic impedance is Z = rho x v, where rho is density and v is the acoustic velocity. The impedance mismatch between two layers sets how much of a wave is reflected at their boundary.",
    points: [
      "The amplitude reflection coefficient at a boundary is R = (Z2 - Z1) / (Z2 + Z1).",
      "A high-contrast pair of layers reflects strongly, so a Bragg reflector needs fewer layers.",
      "Acoustic impedance is given in rayls (Pa x s/m), and practical materials are often quoted in MRayl.",
    ],
    formula: [
      "Z = rho x v",
      "R = (Z2 - Z1) / (Z2 + Z1)",
    ],
    example: "Z1 = 10 MRayl and Z2 = 30 MRayl give R = (30 - 10) / (30 + 10) = 0.5, so half of the wave amplitude is reflected.",
  },
  "60.15": {
    summary: "RF power handling is the maximum RF power a resonator or filter can carry without failing or drifting out of specification. Acoustic devices are limited by mechanical stress, heating, and electrode damage.",
    points: [
      "Electromigration in thin metal electrodes is a main failure mechanism at high current density.",
      "Nonlinear acoustic effects and heating shift the frequency and increase distortion at high power.",
      "Power handling is specified with the device in its package and at a stated temperature.",
    ],
  },
  "60.16": {
    summary: "Device reliability describes how long an acoustic device keeps its specified performance under temperature, humidity, and power stress. Accelerated life tests are used to estimate it.",
    points: [
      "Failure modes include electromigration, cracking of thin films, and stress from packaging.",
      "Accelerated tests at high temperature and high power are extrapolated to operating conditions with models such as Arrhenius.",
      "Hermetic packaging keeps moisture away from the device surfaces.",
    ],
  },
  "60.17": {
    summary: "Acoustic multiphysics simulation solves the coupled electrical, mechanical, piezoelectric, and thermal equations of an acoustic device. It predicts resonance, coupling, loss, and spurious modes before fabrication.",
    points: [
      "Finite element (FEM) solvers handle the full device, and a modal analysis gives the resonance frequencies.",
      "Perfectly matched layers (PML) absorb outgoing waves and model radiation into the substrate.",
      "Results depend on material constants, and thin-film properties often differ from bulk values, so they should be measured.",
    ],
  },
  "60.18": {
    summary: "Manufacturing variation is the spread in device performance caused by process steps such as film deposition, lithography, and etching. It shifts the frequency and bandwidth across a wafer and between lots.",
    points: [
      "For a BAW device, f = v / (2 x t), so a 1% thickness error gives about a 1% frequency error.",
      "Monte Carlo analysis using measured process spreads predicts yield.",
      "Frequency trimming, such as mass removal, corrects offsets after processing.",
    ],
    example: "A BAW resonator at 2 GHz with a 1% thickness error shifts by about 2e9 x 0.01 = 20 MHz.",
  },
  "60.19": {
    summary: "Filter packaging encloses an acoustic device so that its active surface stays free and protected, and it connects the device to the outside. Wafer-level and flip-chip packaging are common for acoustic devices.",
    points: [
      "The active surface needs a cavity or hermetic cap, so standard molding that presses on the surface cannot be used.",
      "Wafer-level packaging seals each device under a cap wafer, which reduces size and cost.",
      "The package adds parasitic inductance and capacitance, which must be included in the filter model.",
    ],
  },
  "60.20": {
    summary: "Acoustic-device characterization measures the electrical response of a device and fits a model, such as the BVD model, to extract resonance, coupling, and loss. It checks the design against the simulation.",
    points: [
      "Measure S-parameters with a vector network analyzer (VNA), then remove the fixture effects with de-embedding using open, short, and through standards.",
      "Extract f_s, f_p, Q, and k^2 from the measured response and compare them with the simulation.",
      "Measure the temperature and power dependence, because drift and power effects are part of the specification.",
    ],
  },
  "61.1": {
    summary: "Electrostatic actuation moves a MEMS part by applying a voltage between two electrodes. The attraction between opposite charges pulls the movable electrode toward the fixed one.",
    points: [
      "Force grows with the square of voltage and rises sharply as the gap gets smaller.",
      "Actuation needs very little current, so the drive power is small.",
      "The same force that moves the part also limits travel and causes pull-in (see 61.5).",
    ],
    formula: [
      "F = 0.5 x eps0 x A x V^2 / g^2 (parallel plates, A = plate area, g = gap, eps0 = 8.854e-12 F/m)",
    ],
    example: "A plate of 100 µm x 100 µm (A = 1e-8 m^2) with a 2 µm gap and 10 V gives F = 0.5 x 8.854e-12 x 1e-8 x 100 / (2e-6)^2 = 1.1e-6 N, about 1.1 µN.",
  },
  "61.2": {
    summary: "MEMS switches use a small movable metal beam or bridge to open or close an RF path. Series switches make an ohmic contact, and shunt switches add a capacitance to ground.",
    points: [
      "Ohmic series switches give low insertion loss at low frequency but need a reliable metal contact.",
      "Shunt capacitive switches work well at higher frequency. With the bridge down, the large down-state capacitance is a low-impedance path to ground, while the bridge-up capacitance is small.",
      "Switching time is in the microsecond range, far slower than FET or PIN-diode switches (see 65.7).",
      "Unverified: exact switching times vary widely across published designs, so use datasheet values for a specific device.",
    ],
  },
  "61.3": {
    summary: "A MEMS tunable capacitor changes its capacitance by moving one plate or changing the overlap area. It is used in tunable filters, matching networks, and phase shifters.",
    points: [
      "Tuning ratio is Cmax / Cmin. A higher ratio gives a wider tuning range.",
      "Pull-in limits the usable travel, so the tuning range is set by the gap and the restoring spring.",
      "Losses are low because the air gap has little loss, but the bias network must block RF.",
    ],
    formula: [
      "C = eps0 x A / g (parallel plate, A = overlap area, g = gap)",
    ],
    example: "Halving the gap from 2 µm to 1 µm doubles the capacitance for the same plate area, giving a tuning ratio of 2:1.",
  },
  "61.4": {
    summary: "A MEMS resonator is a small mechanical structure, such as a beam or disk, that vibrates at a set resonant frequency. It can replace quartz or SAW resonators in RF filters and oscillators.",
    points: [
      "Resonant frequency depends on the stiffness and mass of the structure, and it can be scaled from kHz to GHz by changing its size.",
      "Quality factor Q is high when the device operates in vacuum, because air damping is removed.",
      "Frequency drifts with temperature, so compensation or temperature-stable materials are needed.",
    ],
    formula: [
      "f0 = (1 / (2 x pi)) x sqrt(k / m) (k = stiffness in N/m, m = effective mass in kg)",
    ],
    example: "With k = 1000 N/m and m = 1e-12 kg, f0 = (1 / (2 x pi)) x sqrt(1e15) = 5.03 MHz.",
  },
  "61.5": {
    summary: "Pull-in voltage is the voltage at which the electrostatic force overcomes the spring restoring force, and the movable electrode snaps onto the fixed one. It sets the maximum safe actuation voltage.",
    points: [
      "Pull-in happens when the plate has moved one third of the original gap, because the electrostatic force grows faster than the spring force after that point.",
      "Stiffer springs, larger gaps, and smaller electrode areas all raise the pull-in voltage.",
      "Designers usually operate below pull-in to avoid sudden collapse and contact damage.",
    ],
    formula: [
      "Vpi = sqrt( 8 x k x g^3 / (27 x eps0 x A) ) (k = spring stiffness, g = initial gap, A = electrode area)",
    ],
    example: "With k = 10 N/m, g = 2 µm, and A = 1e-8 m^2, Vpi = sqrt(8 x 10 x (2e-6)^3 / (27 x 8.854e-12 x 1e-8)) = sqrt(267.7) = 16.4 V.",
  },
  "61.6": {
    summary: "Contact reliability describes how well the metal contact of an ohmic MEMS switch keeps low resistance over many cycles. Contact resistance can rise from wear, contamination, or oxide growth.",
    points: [
      "Contact force, contact material, and hot switching (switching with RF power applied) all affect wear.",
      "Rising contact resistance increases insertion loss and can cause the switch to fail.",
      "Unverified: published cycle-life figures for MEMS switches vary widely, so use the test data for a specific design.",
    ],
  },
  "61.7": {
    summary: "Stiction is the sticking of a MEMS part to the surface it touches, after the actuation force is removed. It is a common failure mode in MEMS switches and resonators.",
    points: [
      "Adhesion forces such as van der Waals, capillary, and charging forces hold the part down.",
      "Common fixes include dimples or bumps on the contact surfaces, anti-stiction coatings, and dry release or vacuum processing.",
      "Dielectric charging can also cause stiction and drift in capacitive switches.",
    ],
  },
  "61.8": {
    summary: "MEMS packaging seals a MEMS device from dust, moisture, and contamination, and it sets the vacuum or gas environment inside. The package also carries the RF signal in and out.",
    points: [
      "Wafer-level caps are common, because they seal the device before dicing.",
      "Hermetic sealing and controlled gas or vacuum are needed for stable Q and reliable contacts.",
      "The RF interconnect through the cap adds parasitics, so the package must be designed as part of the RF circuit.",
    ],
  },
  "62.1": {
    summary: "Flip-chip mounts a die face down on a substrate, with solder bumps or copper pillars connecting each pad directly to the substrate. The short connections reduce parasitic inductance.",
    points: [
      "Connections are short and spread over the die area, which gives low inductance and more I/O pads than wire bonding.",
      "Underfill epoxy is often added to protect the bumps from thermal stress.",
      "The bump layout and the substrate wiring must be modeled together at RF.",
    ],
  },
  "62.2": {
    summary: "Wire bonds connect a die pad to a package lead or substrate with a thin gold or aluminum wire. It is the oldest and lowest-cost interconnect method.",
    points: [
      "A bond wire adds series inductance, roughly 1 nH per mm of length as a rule of thumb.",
      "Longer and higher loops add more inductance, which limits bandwidth and matching at high frequency.",
      "Bond wires can be used as matching elements, but their values must be modeled accurately.",
    ],
    formula: [
      "X_L = 2 x pi x f x L (reactance of a bond wire of inductance L at frequency f)",
    ],
    example: "A 1 mm bond wire (about 1 nH) at 10 GHz has X_L = 2 x pi x 10e9 x 1e-9 = 62.8 ohms.",
  },
  "62.3": {
    summary: "Wafer-level packaging builds the package on the wafer before the dies are cut apart. Chip-scale packages are the usual result.",
    points: [
      "Processing the whole wafer at once lowers cost per die.",
      "The package is nearly the size of the die, which keeps parasitics low.",
      "Thermal and mechanical stress from the wafer-level layers must be controlled.",
    ],
  },
  "62.4": {
    summary: "Fan-out packaging embeds dies in a molded reconfigured wafer and builds redistribution layers that spread the I/O out past the die edges. It gives more I/O room than a fixed-size package.",
    points: [
      "The redistribution layers route fine signal lines from the die pads to a larger pad pitch.",
      "Fan-out packages can hold several dies and passives in one module.",
      "Warpage and reliability of the molded area need careful control.",
    ],
  },
  "62.5": {
    summary: "A system-in-package (SiP) combines several dies, passives, and sometimes antennas in one package. The dies connect through wire bonds, flip-chip, or an interposer.",
    points: [
      "Short internal connections make the system smaller and reduce parasitics compared with a board-level design.",
      "Each die can use the process best suited to its function, such as CMOS for logic and GaAs or SOI for RF switches.",
      "Shielding between dies is needed to limit crosstalk.",
    ],
  },
  "62.6": {
    summary: "Chiplets are small dies with one function, such as logic, memory, or RF, that are combined in a single package. Die-to-die links carry the signals between them.",
    points: [
      "Each chiplet can be made in the most suitable process, which lowers cost and speeds up design reuse.",
      "The die-to-die interface sets the bandwidth and energy per bit. The UCIe standard is one open interface for this purpose.",
      "Testing each chiplet before assembly is needed to keep yield high.",
    ],
  },
  "62.7": {
    summary: "Antenna-in-package (AiP) builds the antenna into the package substrate, so no separate antenna part is needed. It is common at millimeter-wave frequencies such as 60 GHz and 77 GHz.",
    points: [
      "Short feed lines reduce loss between the chip and the antenna.",
      "Substrate loss and surface waves can reduce gain and efficiency.",
      "Antenna size scales with wavelength, so a package antenna is small only at mmWave frequencies.",
    ],
  },
  "62.8": {
    summary: "An interposer is a thin substrate, usually silicon, glass, or organic material, placed between dies and the package. It carries fine-pitch wiring and sometimes through-vias.",
    points: [
      "Fine-pitch wiring allows high-density connections between dies.",
      "Silicon interposers can contain through-silicon vias (TSVs) to pass signals through the substrate.",
      "Interposer loss and crosstalk must be checked at the operating frequency.",
    ],
  },
  "62.9": {
    summary: "A thermal interface carries heat from the die to a heat sink or spreader. The thermal interface material (TIM) between them sets how well the heat flows.",
    points: [
      "Thermal resistance of a layer is theta = L / (k x A), where L is thickness, k is thermal conductivity, and A is area.",
      "A thin, high-conductivity TIM lowers the die temperature and keeps RF performance stable.",
      "Power amplifiers and mmWave ICs often need a dedicated heat path.",
    ],
    formula: [
      "theta = L / (k x A) (thermal resistance in K/W, L in m, k in W/(m K), A in m^2)",
      "Temperature rise = P x theta",
    ],
    example: "A TIM 50 µm thick with k = 3 W/(m K) over 25 mm^2 (25e-6 m^2) has theta = 50e-6 / (3 x 25e-6) = 0.67 K/W. At 5 W, the temperature rise across it is 3.3 K.",
  },
  "63.1": {
    summary: "Complex permittivity describes how a material stores and loses electric energy at RF. The real part stores energy and the imaginary part gives loss.",
    points: [
      "Relative permittivity eps_r is the real part. It sets the wave speed and the impedance of transmission lines.",
      "The loss tangent is the ratio of the loss term to the stored term.",
      "Permittivity values quoted in datasheets are often measured at one frequency, and they can change with frequency.",
    ],
    formula: [
      "eps = eps' - j x eps''",
      "tan(delta) = eps'' / eps'",
    ],
    example: "A substrate with eps_r = 4.3 and tan(delta) = 0.02 has an imaginary part eps'' = 4.3 x 0.02 = 0.086.",
  },
  "63.2": {
    summary: "Permeability describes how a material responds to a magnetic field. Most RF dielectrics have a relative permeability of about 1, but magnetic materials differ.",
    points: [
      "Permeability is mu = mu0 x mu_r, where mu0 is the permeability of free space.",
      "Magnetic materials such as ferrites have mu_r well above 1 and can also have magnetic loss.",
      "Permeability affects inductors, transformers, and the operation of ferrite devices.",
    ],
    formula: [
      "mu = mu0 x mu_r, with mu0 = 4 x pi x 1e-7 H/m",
    ],
  },
  "63.3": {
    summary: "The loss tangent measures how much of a material's stored energy is lost as heat. It sets the dielectric attenuation of a transmission line.",
    points: [
      "A higher loss tangent gives higher dielectric loss, which grows with frequency.",
      "Dielectric loss is usually a large part of the total loss in printed circuit boards at microwave frequencies.",
      "The loss tangent is often given at a single frequency, so check the value at the operating frequency.",
    ],
    formula: [
      "alpha_d = pi x sqrt(eps_r) x tan(delta) / lambda0 (Np/m, lambda0 = free-space wavelength)",
    ],
    example: "At 10 GHz (lambda0 = 0.03 m) with eps_r = 4.3 and tan(delta) = 0.02, alpha_d = pi x 2.07 x 0.02 / 0.03 = 4.3 Np/m, which is about 37.7 dB/m.",
  },
  "63.4": {
    summary: "Dielectric dispersion is the change of permittivity and loss with frequency. It happens because molecular and polarization effects respond differently at each frequency.",
    points: [
      "Permittivity measured at DC or low frequency can differ from the value at RF.",
      "Dispersion causes impedance and phase errors if the design uses the wrong value.",
      "Characterizing the material over the full operating band avoids these errors.",
    ],
  },
  "63.5": {
    summary: "Conductor roughness increases RF loss on a metal surface, because current flows in a thin layer near the surface called the skin depth.",
    points: [
      "Skin depth is delta = 1 / sqrt(pi x f x mu x sigma), so it shrinks as frequency rises.",
      "Surface roughness on the order of the skin depth lengthens the current path and raises conductor loss.",
      "Copper foil roughness is a major loss factor on PCB transmission lines above a few GHz.",
    ],
    formula: [
      "delta = 1 / sqrt(pi x f x mu0 x sigma) (skin depth in m, sigma in S/m)",
    ],
    example: "Copper (sigma = 5.8e7 S/m) at 10 GHz has delta = 1 / sqrt(pi x 1e10 x 4 x pi x 1e-7 x 5.8e7) = 0.66 µm.",
  },
  "63.6": {
    summary: "Substrate characterization measures a board material's permittivity, loss tangent, and thickness, and the conductor roughness, so the values can be used in circuit and EM models.",
    points: [
      "Ring resonators and split-post dielectric resonators are common methods for measuring permittivity and loss.",
      "Transmission-line measurements with de-embedding give the loss per unit length.",
      "Measured values should be checked against the model at several frequencies.",
    ],
  },
  "63.7": {
    summary: "Magnetic materials such as ferrites, garnets, and magnetic metals are used in RF devices where a magnetic response is needed. Ferrites are the most common type at RF.",
    points: [
      "Ferrites are used in isolators and circulators, where a DC bias field makes the material nonreciprocal.",
      "Magnetic cores raise inductance in compact inductors and transformers.",
      "Magnetic losses and frequency limits must be checked for each material.",
    ],
  },
  "64.1": {
    summary: "A nonlinear contact is a metal junction that rectifies or mixes RF signals, creating new frequencies. These products are a source of passive intermodulation (PIM).",
    points: [
      "Loose or oxidized contacts behave like diodes, so they mix two input tones into new frequencies.",
      "Third-order products (2f1 - f2 and 2f2 - f1) fall near the original tones and are the most harmful.",
      "PIM is a problem when a high-power transmitter shares an antenna with a sensitive receiver.",
    ],
    formula: [
      "Third-order products: 2 x f1 - f2 and 2 x f2 - f1",
    ],
    example: "Tones at 1930 MHz and 1950 MHz produce third-order products at 2 x 1930 - 1950 = 1910 MHz and 2 x 1950 - 1930 = 1970 MHz.",
  },
  "64.2": {
    summary: "Material interfaces are the joints between dissimilar metals or between metal and magnetic material. These joints can create PIM.",
    points: [
      "Joints between dissimilar metals, such as steel and aluminum, form oxide layers that act as nonlinear junctions.",
      "Ferromagnetic materials such as steel and nickel have a nonlinear magnetic response that generates PIM.",
      "Plating of the same metal on both sides of a joint reduces this effect.",
    ],
  },
  "64.3": {
    summary: "Connector defects are faults such as loose torque, contamination, worn plating, or damaged mating surfaces. Each one can cause PIM.",
    points: [
      "Connector torque must follow the manufacturer's specification. Under-torque causes loose contacts, and over-torque can damage the parts.",
      "Dirt, dust, and moisture on the mating surfaces add nonlinear contacts.",
      "Scratches and worn plating on the inner conductor or outer shell are common PIM sources.",
    ],
  },
  "64.4": {
    summary: "PIM measurement applies two high-power carrier tones to a device and measures the intermodulation product that falls in a receive band. The result is an absolute intermodulation power in dBm, or a level relative to the carrier in dBc.",
    points: [
      "Two carriers at +43 dBm (about 20 W each) are a commonly used test level.",
      "Unverified: the exact test standard, carrier levels, and reporting format depend on the specification being followed.",
      "The test needs a clean setup, because the test equipment and cables can add PIM of their own.",
    ],
    example: "+43 dBm is 10^(43/10) mW = 19,950 mW, about 20 W per carrier.",
  },
  "64.5": {
    summary: "PIM mitigation reduces intermodulation in a system through good assembly, clean interfaces, correct materials, and replacement of faulty parts.",
    points: [
      "Torque connectors to specification and clean and inspect the mating surfaces before assembly.",
      "Replace damaged cables, connectors, and feed-line sections instead of trying to repair them.",
      "Use same-metal or well-plated joints and avoid ferromagnetic parts in the RF path.",
    ],
  },
  "64.6": {
    summary: "Environmental sensitivity describes how PIM changes with temperature, humidity, vibration, and mechanical load. A joint that passes when installed can fail later as conditions change.",
    points: [
      "Wind and tower sway move antenna joints, which can cause PIM to vary over time.",
      "Corrosion and moisture ingress raise the nonlinearity of joints.",
      "Long-term PIM monitoring can show whether a site is drifting out of specification.",
    ],
  },
  "65.1": {
    summary: "A PIN-diode switch uses a PIN diode as a controlled resistor. Forward bias gives low resistance (ON), and reverse bias gives high isolation (OFF).",
    points: [
      "PIN switches handle high RF power, which makes them common in transmit/receive switching.",
      "They need DC bias current in the ON state, which adds drive power.",
      "Switching speed is limited by the carrier lifetime in the diode (see 65.7).",
    ],
  },
  "65.2": {
    summary: "A FET switch uses a field-effect transistor as the switching element. It is fast and low power, and it is common in CMOS and GaAs RF integrated circuits.",
    points: [
      "On-resistance (Ron) and off-capacitance (Coff) set the loss and isolation, and their product is a common figure of merit.",
      "FET switches draw almost no DC current and switch in nanoseconds.",
      "Power handling is limited by the transistor voltage rating, so high-power designs stack several FETs in series.",
    ],
    formula: [
      "Figure of merit = Ron x Coff (a smaller product is better)",
    ],
    example: "A switch with Ron = 2 ohms and Coff = 0.1 pF has Ron x Coff = 2 x 1e-13 s = 200 fs.",
  },
  "65.3": {
    summary: "An SOI switch is a FET switch built on silicon-on-insulator wafers, where a buried oxide layer isolates the transistor from the silicon substrate.",
    points: [
      "The buried oxide reduces substrate loss and parasitic capacitance, which improves isolation and loss at RF.",
      "Stacked transistors in SOI raise power handling.",
      "SOI switches are common in cellular front-end modules.",
    ],
  },
  "65.4": {
    summary: "Insertion loss is the power lost when a signal passes through a switch in the ON state. It is given in dB as the difference between input and output power.",
    points: [
      "Insertion loss rises with frequency, and it is the main limit on switch performance in the receive path.",
      "Lower Ron and lower parasitic capacitance give lower insertion loss.",
      "Insertion loss in dB is -20 x log10(|S21|) in the ON state, a positive value for a lossy path.",
    ],
    example: "If 10 dBm enters a switch and 9.4 dBm comes out, the insertion loss is 0.6 dB. That means 10^(-0.06) = 87% of the power gets through.",
  },
  "65.5": {
    summary: "Isolation is the attenuation between the input and output of a switch in the OFF state. It is given in dB.",
    points: [
      "Isolation limits how much signal leaks through an OFF path, which matters when a strong transmitter is near a receiver.",
      "Off-capacitance and substrate coupling are the main leakage paths.",
      "Isolation falls as frequency rises, so the value must be checked over the full band.",
    ],
    example: "A 20 dBm input with -30 dBm at the OFF output gives an isolation of 50 dB.",
  },
  "65.6": {
    summary: "Power handling is the highest RF power a switch can pass without compression, heating damage, or breakdown. It is set by the switch technology and the voltage rating of its elements.",
    points: [
      "PIN diodes handle the highest power. FET and MEMS switches handle less.",
      "The 1 dB compression point (P1dB) marks the power where the switch starts to distort.",
      "Stacking transistors or using a higher-voltage process raises the power limit.",
    ],
    example: "A signal of 1 W (30 dBm) across 50 ohms has an RMS voltage of sqrt(1 x 50) = 7.07 V.",
  },
  "65.7": {
    summary: "Switching speed is the time a switch takes to change from one state to the other. It is usually measured between the 10% and 90% points of the RF envelope.",
    points: [
      "FET switches switch in nanoseconds, the fastest of the common types.",
      "PIN-diode switches are limited by the carrier lifetime, so they switch in tens of nanoseconds to microseconds.",
      "MEMS switches are the slowest, at microseconds or longer (see 61.2).",
    ],
  },
  "66.1": {
    summary: "An envelope detector is a diode followed by a resistor and capacitor. Its output follows the amplitude envelope of the RF signal.",
    points: [
      "The RC time constant must be long enough to remove the RF carrier and short enough to follow the envelope.",
      "The diode's nonlinearity limits accuracy at low input power.",
      "Envelope detectors are simple and fast, and they are common in AM demodulation and power sensing.",
    ],
    formula: [
      "Detector bandwidth f_c = 1 / (2 x pi x R x C)",
    ],
    example: "With R = 10 kohm and C = 10 pF, f_c = 1 / (2 x pi x 1e4 x 1e-11) = 1.59 MHz.",
  },
  "66.2": {
    summary: "A logarithmic detector uses a chain of amplifier stages and detectors so that its output voltage is proportional to the logarithm of the input power. It covers a wide input power range in one device.",
    points: [
      "The output is linear in dB, so the slope is given in volts per dB, for example mV/dB.",
      "The dynamic range is set by the number of stages and their gain and offset.",
      "Log detectors are used for power measurement, received signal strength (RSSI), and gain control.",
    ],
    example: "A detector with a slope of 25 mV/dB over 60 dB of input range gives an output span of 25 x 60 = 1.5 V.",
  },
  "66.3": {
    summary: "An RMS detector gives an output equal to the RMS value of the input signal. It works for any waveform shape, not just sine waves.",
    points: [
      "The output tracks the mean-square value of the input, so the reading is correct for non-sinusoidal signals.",
      "Most true RMS detectors use a squaring cell, such as a translinear circuit, followed by averaging.",
      "A simple peak detector reads the correct value only for sine waves.",
    ],
    example: "A 1 V peak sine wave reads 0.707 V RMS. A 1 V peak square wave reads 1 V RMS.",
  },
  "66.4": {
    summary: "A power detector converts RF power into a DC voltage, which lets the system measure transmit or received power.",
    points: [
      "Output can be linear in power (square-law region) or logarithmic in power, depending on the detector type.",
      "Calibration against a known source is needed to convert the voltage into a power reading.",
      "Detector accuracy depends on temperature, frequency, and input match.",
    ],
    formula: [
      "P (W) = V_rms^2 / R, for a load R in ohms",
    ],
    example: "0 dBm is 1 mW. Into 50 ohms, V_rms = sqrt(0.001 x 50) = 0.224 V.",
  },
  "66.5": {
    summary: "An RF rectifier converts RF power into DC power, usually with a diode or a transistor. It is the core of energy harvesting and rectenna designs.",
    points: [
      "Conversion efficiency depends on input power, load resistance, and impedance match.",
      "At low input power the diode's turn-on voltage limits efficiency. Schottky diodes are often used to reduce this limit.",
      "Rectifier output voltage is set by the input power and the load.",
    ],
  },
  "66.6": {
    summary: "Detector calibration maps the detector's output voltage to the input power level, so readings are accurate across the operating range.",
    points: [
      "A reference source of known power is used to measure the output at several power levels.",
      "The calibration curve is applied as a lookup table or a fitted equation.",
      "Temperature and frequency drift must be measured, because both change the calibration.",
    ],
  },
  "67.1": {
    summary: "Inductive coupling transfers power between two coils through a shared magnetic field. It works best at short distance, where the coils are in each other's near field.",
    points: [
      "The coupling coefficient k measures how much of one coil's flux links the other coil.",
      "Efficiency depends on k, the coil quality factors, and the load.",
      "Misalignment or spacing changes between coils lowers k and reduces efficiency quickly.",
    ],
    formula: [
      "k = M / sqrt(L1 x L2) (M = mutual inductance)",
    ],
    example: "With M = 1 µH and L1 = L2 = 4 µH, k = 1 / 4 = 0.25.",
  },
  "67.2": {
    summary: "Resonant coupling tunes both coils to the same frequency, so energy transfers efficiently even when the coupling is weak. It gives more range than plain inductive coupling.",
    points: [
      "Both coils are tuned with capacitors to a common resonant frequency.",
      "Higher coil Q improves the transfer efficiency and the distance over which it works.",
      "Detuning from the resonant frequency, for example by a changing load, lowers the efficiency.",
    ],
    formula: [
      "f0 = 1 / (2 x pi x sqrt(L x C))",
    ],
    example: "With L = 10 µH and C = 100 pF, f0 = 1 / (2 x pi x sqrt(1e-5 x 1e-10)) = 5.03 MHz.",
  },
  "67.3": {
    summary: "A rectenna is a rectifying antenna. It combines an antenna with a rectifier to convert received RF power directly to DC.",
    points: [
      "Rectennas are used for microwave power transmission and for RF energy harvesting.",
      "The antenna impedance must match the rectifier input for efficient power transfer.",
      "The overall efficiency combines the antenna, matching, and rectifier efficiencies (see 67.6).",
    ],
  },
  "67.4": {
    summary: "RF energy harvesting collects ambient RF power from sources such as cellular, TV, and Wi-Fi transmissions and converts it to DC for low-power devices.",
    points: [
      "Ambient RF power is usually very low, often in the microwatt range or below.",
      "Harvesting works best near strong sources, or with a dedicated transmitter.",
      "Energy storage is needed because the harvested power is intermittent.",
    ],
    example: "An ambient signal of -30 dBm is 10^(-3) mW = 1 µW, which is about the power a low-power sensor can use with a very low duty cycle.",
  },
  "67.5": {
    summary: "Impedance optimization sets the rectifier input impedance to match the antenna, so the maximum RF power reaches the rectifier.",
    points: [
      "The rectifier input impedance changes with input power, so the match is often optimized at one power level.",
      "A matching network between antenna and rectifier transfers the power.",
      "Mismatch loss is the reflected fraction of the power.",
    ],
    formula: [
      "Power delivered fraction = 1 - |Gamma|^2, with Gamma = (ZL - Z0) / (ZL + Z0) for a load ZL on a line of impedance Z0",
    ],
    example: "A 2:1 VSWR gives |Gamma| = 1/3, so 1 - (1/3)^2 = 0.889, or 88.9% of the power is delivered.",
  },
  "67.6": {
    summary: "Conversion efficiency is the ratio of DC output power to RF input power at the rectifier. It is the main measure of an energy harvester's performance.",
    points: [
      "Overall efficiency is the product of the matching efficiency and the rectifier efficiency.",
      "Efficiency is low at low input power, because the diode turn-on voltage limits the output.",
      "Efficiency is given at a stated input power and load, so compare values only under the same conditions.",
    ],
    formula: [
      "eta = P_DC / P_RF_in",
      "eta_total = eta_match x eta_rectifier",
    ],
    example: "A rectifier with 100 µW of RF input and 30 µW of DC output has eta = 30 / 100 = 30%.",
  },
  "68.1": {
    summary: "RFID tags come in three types. Passive tags have no battery, active tags have a battery and transmitter, and semi-passive tags have a battery for the logic only.",
    points: [
      "Passive tags take their power from the reader's field, which gives the longest life and the smallest size but the shortest range.",
      "Semi-passive tags use a battery to power the chip, which improves sensitivity, while the reader's field still powers the backscatter.",
      "Active tags transmit their own signal, which gives the longest range at the cost of battery life and size.",
    ],
  },
  "68.2": {
    summary: "Load modulation is the method a tag uses to send data back to the reader. The tag switches a load across its antenna, which changes the impedance the reader sees.",
    points: [
      "In inductive (NFC and low-frequency RFID) systems, the change shows up as a small change in the reader's coil current or voltage.",
      "In UHF backscatter systems, the tag changes its antenna reflection coefficient to modulate the reflected wave.",
      "The modulation depth sets how easily the reader can detect the tag's data.",
    ],
  },
  "68.3": {
    summary: "A backscatter link budget tracks power from the reader to the tag and back. The return signal suffers the path loss twice, so the round trip loss is roughly double the one-way loss in dB.",
    points: [
      "Free-space path loss (FSPL) grows with distance and frequency.",
      "The tag must receive enough power to operate, and the reader must detect the weak return signal.",
      "Tag reflection and modulation losses must be added to the link budget.",
    ],
    formula: [
      "FSPL (dB) = 20 x log10(d_km) + 20 x log10(f_MHz) + 32.44",
      "Round trip loss (dB) is about 2 x FSPL (dB)",
    ],
    example: "At 915 MHz and 10 m, one-way FSPL = 20 x log10(0.01) + 20 x log10(915) + 32.44 = 51.7 dB. The round trip loss is about 103 dB before tag losses.",
  },
  "68.4": {
    summary: "An RFID reader sends the carrier and power to the tags, then receives and decodes the weak backscattered replies. Reader design is set by the frequency band and the regulatory power limit.",
    points: [
      "The reader's transmit power and antenna gain are limited by regional rules, such as FCC Part 15 in the US for UHF RFID.",
      "Reader receive sensitivity is one limit on read range, because the return signal is very weak. For passive tags, the tag's power-up threshold on the forward link is usually the first limit.",
      "Circular polarization on the reader antenna helps the read rate when the tag orientation is random.",
    ],
  },
  "68.5": {
    summary: "Anti-collision protocols let a reader identify many tags in the same field without the replies colliding. Slotted ALOHA and binary-tree methods are the common approaches.",
    points: [
      "In a slotted ALOHA scheme, each tag replies in a random time slot, and the reader repeats the round until all tags are read.",
      "The EPC Gen2 UHF standard uses a Q algorithm to set the number of slots from the number of tags.",
      "Binary-tree protocols split the tag population by ID bits until each collision is resolved.",
    ],
  },
  "68.6": {
    summary: "Passive sensors are tags with a sensing element, such as a temperature, strain, or humidity sensor. The reader gets the sensor value from the tag's backscattered signal, without a battery in the tag.",
    points: [
      "The sensor changes the tag's impedance or resonance, which changes the backscattered signal.",
      "Read range is limited by the power the tag harvests from the reader's field.",
      "Calibration is needed, because the backscatter signal also depends on distance and orientation.",
    ],
  },
  "69.1": {
    summary: "Statistical propagation models describe the channel with equations fitted to measurements, such as path loss with a distance exponent and random shadowing and fading.",
    points: [
      "The log-distance path loss model gives loss that grows with a path loss exponent n.",
      "Log-normal shadowing adds a random dB variation around the mean path loss.",
      "Rayleigh (no line of sight) and Rician (strong line of sight) distributions describe small-scale fading.",
    ],
    formula: [
      "PL(d) = PL(d0) + 10 x n x log10(d / d0) (dB, with reference distance d0)",
    ],
    example: "With PL(d0) = 40 dB at d0 = 1 m and n = 3.5, the loss at 100 m is 40 + 10 x 3.5 x log10(100) = 110 dB.",
  },
  "69.2": {
    summary: "Geometry-based channel models build the channel from the positions of scatterers, clusters, and paths, instead of fitting statistics to measurements alone.",
    points: [
      "Each cluster of paths has its own delay, angle, and power, set by the geometry.",
      "3GPP spatial channel models are an example of this approach used for cellular systems.",
      "These models are more complex, but they capture the spatial correlation needed for MIMO and beamforming.",
    ],
  },
  "69.3": {
    summary: "Ray tracing is a deterministic method that follows radio waves from the transmitter to the receiver through a 3D map, using reflection, diffraction, and transmission rules.",
    points: [
      "The image method and ray launching are two common ray-tracing techniques.",
      "The accuracy depends on the building and terrain model and on the material properties.",
      "Ray tracing takes more computing time than statistical models, especially with many reflections.",
    ],
    example: "A specular reflection from a wall leaves at the same angle it arrives. A ray hitting the wall at 30 degrees from the normal reflects at 30 degrees on the other side.",
  },
  "69.4": {
    summary: "The channel impulse response h(t, tau) gives the channel output at time t for an impulse at delay tau. It describes how each path adds a delayed and scaled copy of the signal.",
    points: [
      "For a discrete set of paths, h(tau) = sum of a_k x delta(tau - tau_k), where a_k is the complex gain of path k and tau_k its delay.",
      "The impulse response is the basis for delay spread, coherence bandwidth, and Doppler analysis.",
      "Measured impulse responses are the usual input for channel model validation (see 69.16).",
    ],
    example: "Two paths with gains 1 and 0.5 at delays 0 ns and 100 ns give an impulse response with two taps, at 0 ns and 100 ns.",
  },
  "69.5": {
    summary: "The RMS delay spread is the spread of path delays weighted by power. It measures how far the arriving paths stretch in time.",
    points: [
      "Mean delay is tau_bar = sum of P_k x tau_k / sum of P_k.",
      "Delay spread sets the coherence bandwidth and the amount of intersymbol interference.",
      "Indoor and urban delay spreads differ widely, so use measured values for a given environment.",
    ],
    formula: [
      "tau_bar = sum(P_k x tau_k) / sum(P_k)",
      "RMS delay spread = sqrt( sum(P_k x (tau_k - tau_bar)^2) / sum(P_k) )",
    ],
    example: "Two equal-power paths at 0 µs and 1 µs have tau_bar = 0.5 µs and RMS delay spread = sqrt(0.5 x 0.5^2 + 0.5 x 0.5^2) = 0.5 µs.",
  },
  "69.6": {
    summary: "Coherence bandwidth is the frequency range over which the channel response stays roughly the same. Signals narrower than this range see flat fading.",
    points: [
      "For 90% correlation, Bc is about 1 / (50 x RMS delay spread).",
      "For 50% correlation, Bc is about 1 / (5 x RMS delay spread), a wider bandwidth.",
      "Signals wider than the coherence bandwidth see frequency-selective fading, which needs equalization or OFDM.",
    ],
    formula: [
      "Bc (90% correlation) = 1 / (50 x tau_rms)",
      "Bc (50% correlation) = 1 / (5 x tau_rms)",
    ],
    example: "With an RMS delay spread of 0.5 us, Bc = 1 / (50 x 0.5e-6) = 40 kHz for 90% correlation.",
  },
  "69.7": {
    summary: "Coherence time is the time span over which the channel response stays roughly the same. It depends on how fast the channel changes because of motion.",
    points: [
      "Coherence time is inversely proportional to the maximum Doppler shift.",
      "A common rule is Tc = 0.423 / f_d for 50% correlation, where f_d is the maximum Doppler shift.",
      "A fast-moving receiver or fast-changing environment gives a short coherence time.",
    ],
    formula: [
      "Tc = 0.423 / f_d (50% correlation)",
    ],
    example: "At 30 m/s and 2 GHz, f_d = 30 x 2e9 / 3e8 = 200 Hz, so Tc = 0.423 / 200 = 2.1 ms.",
  },
  "69.8": {
    summary: "The Doppler spectrum describes how motion spreads the signal frequency around the carrier. A moving receiver or moving scatterers shift the frequency of each path.",
    points: [
      "The maximum Doppler shift is f_d = v x f / c, where v is speed, f is carrier frequency, and c is the speed of light.",
      "The Jakes spectrum is a common model for isotropic scattering. It has a U shape with peaks at plus and minus f_d.",
      "The Doppler spread sets the coherence time (see 69.7).",
    ],
    formula: [
      "f_d = v x f / c",
    ],
    example: "At 30 m/s and 2 GHz, f_d = 30 x 2e9 / 3e8 = 200 Hz.",
  },
  "69.9": {
    summary: "Spatial correlation measures how similar the signals are at two antennas or two positions. It depends on the spacing between them and the spread of arrival angles.",
    points: [
      "In rich scattering, antennas spaced about half a wavelength apart see low correlation.",
      "Low spatial correlation is needed for MIMO gain and for diversity.",
      "Correlation rises when the arrival angles are narrow, for example in line-of-sight paths.",
    ],
    example: "At 2.4 GHz, the wavelength is 0.125 m, so half-wavelength spacing is 62.5 mm.",
  },
  "69.10": {
    summary: "Directional channel models describe the channel with the angle of departure and angle of arrival of each path, which is needed for beamforming and MIMO.",
    points: [
      "Each path has its own delay, power, and direction at the transmitter and receiver.",
      "The antenna pattern is included in the model, so the result depends on the array geometry.",
      "Directional models are needed to evaluate beam steering and spatial multiplexing.",
    ],
  },
  "69.11": {
    summary: "Millimeter-wave propagation models describe the high path loss, blockage, and atmospheric absorption that affect radio links above about 24 GHz.",
    points: [
      "Free-space path loss rises by 20 dB for every 10x increase in frequency at a fixed distance.",
      "Oxygen absorption near 60 GHz adds about 15 dB/km of loss.",
      "Blockage by people, walls, and foliage is a main factor in mmWave link availability.",
    ],
    example: "At the same distance, a 28 GHz link has 20 x log10(28 / 2.8) = 20 dB more free-space loss than a 2.8 GHz link.",
  },
  "69.12": {
    summary: "Material penetration loss is the attenuation of a radio wave as it passes through a wall, window, or other material. It is given in dB.",
    points: [
      "Penetration loss depends on the material, its thickness, and the frequency. Many materials lose more at higher frequency.",
      "Indoor-to-outdoor links depend strongly on wall and window losses.",
      "Penetration loss should be measured or taken from a verified material database for each design.",
    ],
    example: "A 10 dB wall loss passes only 10^(-1) = 10% of the power.",
  },
  "69.13": {
    summary: "Human-body blockage is the attenuation that occurs when a person stands in the path between transmitter and receiver. It is a major issue at mmWave frequencies.",
    points: [
      "The body blocks the direct path, which can reduce the signal by a large number of dB.",
      "Unverified: the typical attenuation (often quoted as about 20 to 30 dB at mmWave) depends on the frequency, body part, and measurement setup.",
      "Blockage models use a knife-edge or cylinder shape for the body.",
    ],
  },
  "69.14": {
    summary: "Dynamic obstruction modeling describes how moving objects, such as people and vehicles, block radio paths over time. It adds time-varying shadowing to the channel.",
    points: [
      "Blockage events are often modeled as random on and off periods with set durations.",
      "Obstruction changes the channel quickly, which affects link reliability and handover.",
      "Measurements in the target environment are needed to tune the model.",
    ],
  },
  "69.15": {
    summary: "Channel sounding measures the channel impulse response with a known probe signal. The measurement gives the delays, powers, and angles of the paths.",
    points: [
      "Sliding correlator, chirp, and vector network analyzer (VNA) methods are common sounding techniques.",
      "The time resolution of the measurement sets the smallest path delay that can be separated.",
      "Sounding can be repeated over time to capture the channel's variation.",
    ],
  },
  "69.16": {
    summary: "Channel model validation checks how well a channel model predicts real measurements. It uses metrics such as path loss error and delay spread error on data the model did not use to fit.",
    points: [
      "Validation data should be separate from the data used to fit the model.",
      "Common metrics are the RMS error in path loss and the error in delay spread, coherence bandwidth, and Doppler spread.",
      "A model should be validated at each frequency and environment it is used for.",
    ],
  },
  "70.1": {
    summary: "A MIMO channel matrix H holds the complex gain from each transmit antenna to each receive antenna. It describes how the whole multi-antenna link maps transmitted symbols to received samples.",
    points: [
      "H has one row per receive antenna and one column per transmit antenna, so an Nr x Nt system has an Nr x Nt matrix.",
      "The entry h_ij is the gain from transmit antenna j to receive antenna i.",
      "The rank of H limits how many independent data streams the link can carry.",
    ],
    formula: [
      "y = H x + n",
      "H is Nr x Nt; h_ij is the gain from transmit antenna j to receive antenna i",
    ],
  },
  "70.2": {
    summary: "Spatial multiplexing sends independent data streams from several transmit antennas at the same time and frequency. The receiver separates the streams using the spatial signature of each one.",
    points: [
      "The number of streams is at most min(Nt, Nr).",
      "At high SNR, capacity grows roughly with min(Nt, Nr) times log2 of SNR, so each added stream adds throughput.",
      "Streams need a channel with low spatial correlation, such as rich scattering, to be separable.",
    ],
    formula: [
      "Streams = min(Nt, Nr)",
      "Ideal sum rate = N x log2(1 + SNR) bits/s/Hz for N separable streams at the same SNR",
    ],
    example: "Four independent streams each at SNR 100 (20 dB) give 4 x log2(101) = 4 x 6.66 = 26.6 bits/s/Hz, compared with 6.66 bits/s/Hz for one stream. This ignores fading and assumes perfect separation.",
  },
  "70.3": {
    summary: "Spatial diversity sends or receives the same information over several independent propagation paths. Independent fading across paths makes deep fades less likely.",
    points: [
      "Diversity order is the number of independent paths that carry the same information.",
      "Alamouti space-time coding gives transmit diversity of 2 with two transmit antennas and no bandwidth penalty.",
      "Receive diversity with maximal-ratio combining adds the branches weighted by their channel gains.",
    ],
    formula: [
      "Ideal diversity order = Nt x Nr for independent Rayleigh fading",
    ],
  },
  "70.4": {
    summary: "Beamforming weights each antenna's signal with a complex value so the array sends or receives most strongly in a chosen direction. The weights set the phase and amplitude of each element.",
    points: [
      "For a uniform linear array, the array factor is a sum of weighted phase terms that depend on the steering angle.",
      "A matched weight vector gives an array gain of N (about 10 log10 N dB) toward the target direction.",
      "Element spacing of half a wavelength or less avoids grating lobes.",
    ],
    formula: [
      "AF(theta) = sum over n of w_n x exp(j x 2 x pi x n x d x sin(theta) / lambda)",
      "Array gain for N elements = 10 x log10(N) dB",
    ],
    example: "An 8-element array with matched weights has gain 10 x log10(8) = 9.03 dB over a single element in the steered direction.",
  },
  "70.5": {
    summary: "Singular value decomposition (SVD) factors the channel matrix H into two unitary matrices and a diagonal matrix of singular values. It shows the independent spatial modes of the channel.",
    points: [
      "H = U x Sigma x V^H, where Sigma holds the singular values sigma_i in descending order.",
      "Precoding with V at the transmitter and combining with U^H at the receiver turns the channel into parallel, non-interfering subchannels with gains sigma_i.",
      "The number of nonzero singular values is the rank of H. The ratio of largest to smallest singular value is the condition number.",
    ],
    formula: [
      "H = U x Sigma x V^H",
      "Subchannel power gains = sigma_i^2",
    ],
    example: "For H = diag(3, 1), the singular values are 3 and 1. The subchannel power gains are 9 and 1, and the condition number is 3.",
  },
  "70.6": {
    summary: "Channel-state information (CSI) is the receiver's or transmitter's knowledge of the channel matrix. Precoding and detection both depend on how accurate this knowledge is.",
    points: [
      "CSI at the receiver (CSIR) is usually estimated from pilot symbols.",
      "CSI at the transmitter (CSIT) comes from feedback in FDD systems or from channel reciprocity in TDD systems.",
      "Outdated CSI, caused by movement or Doppler, reduces the gain of precoding, and more feedback costs uplink overhead.",
    ],
  },
  "70.7": {
    summary: "Channel estimation finds the channel matrix H from received pilot symbols that are known to the receiver. The estimate is then used for detection and precoding.",
    points: [
      "With known pilots X and received samples Y = H X + N, a least-squares estimate is H = Y X^H (X X^H)^-1.",
      "Estimation error falls as pilot energy and pilot count grow, but pilot overhead reduces data throughput.",
      "Estimates are often interpolated across time and frequency, and MMSE estimators use the channel statistics to reduce error.",
    ],
    formula: [
      "H_ls = Y x X^H x (X x X^H)^-1",
    ],
  },
  "70.8": {
    summary: "Pilot design sets which time-frequency resources carry known symbols and how each transmit antenna's pilots are arranged. Good pilots let the receiver separate the channels of all antennas.",
    points: [
      "Pilots from different transmit antennas should be orthogonal, so the receiver can estimate each column of H separately.",
      "Pilot density must match how fast the channel changes, set by Doppler and coherence time, and how wide the frequency selectivity is.",
      "In multi-cell massive MIMO, reused pilots from neighboring cells cause pilot contamination, which limits estimate accuracy.",
    ],
  },
  "70.9": {
    summary: "A zero-forcing (ZF) receiver applies the pseudo-inverse of the channel to cancel the interference between streams completely. It needs at least as many receive antennas as streams.",
    points: [
      "The estimate is x_hat = (H^H H)^-1 H^H y, which removes inter-stream interference exactly in the noise-free case.",
      "Noise is amplified when H is ill-conditioned, which hurts performance at low SNR.",
      "ZF requires Nr >= Nt for the inverse to exist.",
    ],
    formula: [
      "x_hat = (H^H H)^-1 H^H y",
    ],
    example: "For H = diag(2, 1) and y = [4, 3] with no noise, H^H H = diag(4, 1), H^H y = [8, 3], and x_hat = [2, 3]. This matches the transmitted symbols.",
  },
  "70.10": {
    summary: "A minimum mean-square error (MMSE) receiver balances interference suppression against noise enhancement. It adds a term based on the noise power to the ZF inverse.",
    points: [
      "The estimate is x_hat = (H^H H + sigma^2 I)^-1 H^H y, where sigma^2 is the noise power per receive antenna.",
      "At high SNR MMSE approaches ZF, and at low SNR it approaches a matched filter.",
      "MMSE output is biased toward zero, so it needs a scaling step before symbol decisions.",
    ],
    formula: [
      "x_hat = (H^H H + sigma^2 I)^-1 H^H y",
    ],
    example: "For a scalar channel H = 2 with noise power sigma^2 = 1, the MMSE effective gain on the symbol is 4 / (4 + 1) = 0.8. The ZF gain is 1, but ZF also amplifies noise more.",
  },
  "70.11": {
    summary: "Maximum-likelihood (ML) detection picks the transmitted symbol vector that is closest to the received signal after passing through the known channel. It gives the lowest error rate for a given channel, but its search cost is high.",
    points: [
      "The detector minimizes the distance between y and every candidate H x.",
      "The search size is M^Nt for an M-ary constellation on Nt transmit antennas, so cost rises quickly with antenna count.",
      "Sphere decoding and other tree searches reduce the number of candidates that must be checked.",
    ],
    formula: [
      "x_ml = argmin over x in S^Nt of ||y - H x||^2, where S is the symbol alphabet",
    ],
    example: "Two transmit antennas with QPSK (4 symbols each) give 4^2 = 16 candidate vectors to check.",
  },
  "70.12": {
    summary: "Hybrid beamforming splits the beamforming between analog phase shifters and digital baseband precoding. It uses fewer RF chains than the antenna count, which lowers cost and power in large arrays.",
    points: [
      "The analog stage uses phase-only weights, and the digital stage handles precoding across the RF chains.",
      "The number of RF chains limits the number of simultaneous data streams.",
      "Compared with fully digital arrays, hybrid designs trade some spatial flexibility for lower hardware cost.",
    ],
    example: "A 64-element array with 4 RF chains needs 4 DAC and ADC pairs, compared with 64 pairs for a fully digital array.",
  },
  "70.13": {
    summary: "Multiuser MIMO lets one base station serve several users at the same time and frequency. It separates the users spatially instead of in time or frequency.",
    points: [
      "On the downlink, the base station precodes data so each user receives its own stream with little interference, which needs CSI at the transmitter.",
      "On the uplink, the base station separates the users with receive combining or successive interference cancellation.",
      "Scheduling users with well-separated channel directions improves separation and throughput.",
    ],
  },
  "70.14": {
    summary: "Massive MIMO calibration corrects the amplitude and phase differences between the many RF chains in a base station array. Without it, the array cannot apply the beamforming weights it computes.",
    points: [
      "Each transceiver chain has its own gain and phase that drift with temperature and age.",
      "Calibration measures these differences and stores correction values that are applied to the transmit or receive path.",
      "Calibration errors appear as beam pointing and null-depth errors, which reduce multiuser separation.",
    ],
  },
  "70.15": {
    summary: "Channel reciprocity means the propagation channel is the same in both directions in a TDD system, because uplink and downlink share one frequency. The base station can then estimate the downlink channel from uplink pilots.",
    points: [
      "Propagation is reciprocal, but the RF hardware on each side is not, so the measured channel differs by the transceiver responses.",
      "Reciprocity lets the transmitter get CSI without feedback, which saves uplink overhead.",
      "Reciprocity holds only when the channel is stable during the time between uplink and downlink slots.",
    ],
  },
  "70.16": {
    summary: "Reciprocity calibration corrects the hardware differences between transmit and receive chains so that the uplink channel estimate can be used for downlink precoding. It is the step that makes the reciprocity assumption usable in practice.",
    points: [
      "A common method uses a reference antenna or a calibration network to measure each chain's response.",
      "The measured correction is usually a diagonal matrix applied to the estimated channel.",
      "After calibration, the residual error should be checked, because it limits the precoding gain.",
    ],
  },
  "70.17": {
    summary: "RF impairments are hardware errors that distort the signals in a MIMO system. They degrade the channel estimate, the precoding, and the detection.",
    points: [
      "Phase noise from oscillators adds a common phase error and widens the constellation.",
      "IQ imbalance and carrier frequency offset create image interference and rotation between the I and Q branches.",
      "Power-amplifier nonlinearity causes spectral regrowth and higher error vector magnitude (EVM), and mutual coupling between closely spaced antennas changes the channel matrix.",
    ],
  },
  "70.18": {
    summary: "Distributed MIMO spreads antennas across several sites that cooperate through a backhaul network. Each user is served by several nearby access points at once.",
    points: [
      "Nearby access points reduce path loss, which improves coverage at the cell edge.",
      "The sites must share channel information and stay synchronized in time and frequency.",
      "Backhaul capacity and latency limit how much cooperation is practical.",
    ],
  },
  "70.19": {
    summary: "MIMO performance evaluation measures how well a MIMO link delivers data over a range of channels and SNR values. It uses both link-level and system-level metrics.",
    points: [
      "Common metrics are spectral efficiency (bits/s/Hz), bit or block error rate versus SNR, and throughput.",
      "Ergodic capacity averages over fading, while outage capacity sets a rate that is met with a chosen probability on a quasi-static channel.",
      "Simulations use standardized channel models, such as the 3GPP models, and should report the antenna layout and the channel model used.",
    ],
  },
  "70.20": {
    summary: "MIMO hardware architecture describes how antennas connect to RF chains. The choice sets the cost, power, and beamforming flexibility of the system.",
    points: [
      "A fully digital array has one RF chain per antenna, giving the most flexibility but the highest cost and power.",
      "Analog beamforming uses one RF chain with phase shifters, which is cheap but supports one beam at a time.",
      "Hybrid architectures sit between these two options, with the number of RF chains set by the number of streams needed.",
    ],
  },
  "71.1": {
    summary: "A satellite link budget adds up the gains and losses from the transmitter to the receiver. It gives the carrier-to-noise ratio that determines whether the link works.",
    points: [
      "EIRP is the transmitter power times the antenna gain, and G/T is the receiver's gain-to-noise-temperature figure.",
      "Free-space path loss (FSPL) grows with distance and frequency, and it is usually the largest term.",
      "Other losses include atmospheric attenuation, pointing loss, polarization mismatch, and implementation margin.",
    ],
    formula: [
      "FSPL (dB) = 20 x log10(d_km) + 20 x log10(f_GHz) + 92.45",
      "C/N0 (dB-Hz) = EIRP (dBW) - FSPL (dB) - other losses (dB) + G/T (dB/K) + 228.6",
    ],
    example: "A geostationary link at 36,000 km and 12 GHz has FSPL = 91.13 + 21.58 + 92.45 = 205.2 dB. With EIRP 50 dBW, G/T 10 dB/K, and 2 dB of other losses, C/N0 = 50 - 205.2 - 2 + 10 + 228.6 = 81.4 dB-Hz.",
  },
  "71.2": {
    summary: "A ground-station RF architecture is the chain of antenna, low-noise receive path, frequency converters, and high-power transmit path that connects a station to a satellite. Receive sensitivity depends mainly on the antenna and the first amplifier.",
    points: [
      "The low-noise amplifier sits close to the feed to keep the system noise temperature low.",
      "G/T, the antenna gain divided by the system noise temperature, is the main figure of merit for the receive side.",
      "The transmit chain uses a high-power amplifier, and station redundancy is common for critical links.",
    ],
  },
  "71.3": {
    summary: "A satellite transponder receives a signal, translates it to the downlink frequency, amplifies it, and retransmits it. It sets the bandwidth and power available for each channel.",
    points: [
      "A transparent (bent-pipe) transponder only translates and amplifies the signal, without demodulating it.",
      "A regenerative transponder demodulates and re-modulates the signal onboard, which removes uplink noise but adds processing complexity.",
      "Output amplifiers run with backoff from saturation to limit intermodulation between carriers.",
    ],
  },
  "71.4": {
    summary: "Frequency conversion on a satellite moves the received uplink band to the downlink band using a local oscillator. The frequency plan avoids spurs and intermodulation products that fall in the wanted band.",
    points: [
      "The downlink frequency is the uplink frequency minus the local oscillator frequency when the conversion is downward.",
      "The local oscillator must be stable, because its error appears directly as a frequency error at the output.",
      "The frequency plan checks harmonics and intermodulation products so none fall inside the wanted channel.",
    ],
    formula: [
      "f_down = f_up - f_LO",
    ],
    example: "An uplink at 14.0 GHz with a 3.0 GHz local oscillator gives a downlink at 11.0 GHz.",
  },
  "71.5": {
    summary: "Doppler compensation corrects the frequency shift caused by the relative motion between a satellite and a ground station. Without it, the carrier can move outside the receiver's tracking range.",
    points: [
      "The Doppler shift is the carrier frequency times the radial velocity divided by the speed of light.",
      "Low Earth orbit satellites show large shifts that change quickly, so the ground station must pre-correct the uplink.",
      "Geostationary satellites have almost no Doppler, because they stay fixed relative to the ground.",
    ],
    formula: [
      "f_d = f x v_r / c",
      "v_r is the radial velocity, c = 3 x 10^8 m/s",
    ],
    example: "A LEO satellite with a 7.5 km/s radial velocity at 2 GHz gives f_d = 2e9 x 7500 / 3e8 = 50 kHz.",
  },
  "71.6": {
    summary: "Antenna pointing keeps the beam of a satellite or ground antenna aimed at the other end of the link. Pointing error reduces gain, and the loss grows with the square of the error.",
    points: [
      "Open-loop pointing uses orbit data, while closed-loop pointing uses a received signal to correct the beam direction.",
      "Pointing error comes from ephemeris error, mechanical deflection, wind, and thermal effects.",
      "Pointing loss is set by the error relative to the antenna's 3 dB beamwidth, so narrow beams need tighter control.",
    ],
    formula: [
      "Pointing loss (dB) = 12 x (theta / theta_3dB)^2",
      "theta is the pointing error, theta_3dB is the 3 dB beamwidth",
    ],
    example: "A 0.1 degree error on a 1 degree beam gives 12 x 0.1^2 = 0.12 dB of loss.",
  },
  "71.7": {
    summary: "Tracking systems keep a ground antenna pointed at a moving satellite by measuring the angle error and correcting the antenna position. Common methods differ in speed and in the signal they need.",
    points: [
      "Monopulse tracking uses four feed quadrants to measure the angle error from a single received pulse.",
      "Conical scan tracking moves the beam in a small circle and finds the error from the amplitude variation, so it is slower.",
      "Program track follows the predicted orbit, and step track adjusts the beam in small steps to maximize signal strength.",
    ],
  },
  "71.8": {
    summary: "Propagation impairments are the atmospheric and ionospheric effects that reduce or distort a satellite signal. Their size depends on frequency, elevation angle, and weather.",
    points: [
      "Rain attenuation becomes significant above about 10 GHz, and it is often the main fade in Ku and Ka bands.",
      "Gas absorption from oxygen and water vapor adds loss, with peaks near 22 GHz (water vapor) and 60 GHz (oxygen).",
      "Ionospheric effects, including Faraday rotation and scintillation, matter most at lower frequencies.",
    ],
  },
  "71.9": {
    summary: "High-reliability RF hardware is designed to keep working for a long mission with little or no repair. It uses redundancy, derating, and strict screening of parts.",
    points: [
      "Derating runs parts below their rated voltage, current, and temperature to extend life.",
      "Failure mode and effects analysis (FMEA) finds single points of failure that redundancy or design changes must address.",
      "Hermetic packaging and parts screening reduce failures from moisture and manufacturing defects.",
    ],
  },
  "71.10": {
    summary: "Radiation effects are changes to electronics caused by space radiation. They include long-term damage and sudden single-event upsets, and they change RF device performance.",
    points: [
      "Total ionizing dose (TID) builds up over time and shifts threshold voltages and gain, measured in rad(Si).",
      "Single-event effects (SEE), such as single-event upsets (SEU) and single-event latch-up (SEL), come from a single particle strike.",
      "Displacement damage from protons and neutrons reduces carrier lifetime, which affects bipolar and optical devices.",
    ],
  },
  "71.11": {
    summary: "Thermal design removes heat from RF hardware in vacuum, where convection does not work. Designers use conduction and radiation paths to keep temperatures within limits.",
    points: [
      "Heat leaves a spacecraft by conduction through mounts and by radiation from surfaces.",
      "Radiated power follows the Stefan-Boltzmann law, so surface emissivity and temperature set the heat rejection.",
      "Temperature cycling causes thermal stress and solder fatigue, and temperature changes shift oscillator frequency.",
    ],
    formula: [
      "P_rad = eps x sigma x A x (T^4 - T_sink^4)",
      "sigma = 5.67 x 10^-8 W/(m^2 K^4)",
    ],
    example: "A surface with emissivity 0.8, area 0.1 m^2, at 350 K, facing a 250 K sink: P_rad = 0.8 x 5.67e-8 x 0.1 x (350^4 - 250^4) = 50 W.",
  },
  "71.12": {
    summary: "Space-qualified components are parts that have been tested and screened to work in the space environment. They are chosen over commercial parts for missions where replacement is not possible.",
    points: [
      "Space-grade parts go through extra screening, lot traceability, and radiation testing beyond commercial grade.",
      "Flight heritage, meaning proven use on earlier missions, lowers the qualification effort needed.",
      "Long lead times and limited suppliers are common constraints on space-grade RF parts.",
    ],
  },
  "71.13": {
    summary: "RF redundancy adds backup paths so a satellite or ground system keeps working after a failure. Designers choose between hot, cold, and switched standby based on power, cost, and switching loss.",
    points: [
      "Hot standby keeps the spare powered and active, so it switches fast but uses more power and can age faster.",
      "Cold standby keeps the spare off until needed, which saves power but needs a switch-over step.",
      "Redundancy switches add insertion loss, which must be included in the link budget.",
    ],
    formula: [
      "Two units in parallel: R = 1 - (1 - R1) x (1 - R2)",
    ],
    example: "Two independent units with reliability 0.9 each, operating in parallel, give R = 1 - 0.1 x 0.1 = 0.99.",
  },
  "71.14": {
    summary: "Satellite RF testing checks the RF hardware against the mission requirements before flight. It covers performance, environment, and interference tests.",
    points: [
      "Thermal vacuum (TVAC) testing checks performance over temperature in vacuum.",
      "High-power RF in vacuum risks multipaction, an electron avalanche that can detune or damage components, so it must be checked.",
      "Passive intermodulation (PIM) and electromagnetic compatibility (EMC) tests find interference problems that link tests can miss.",
    ],
  },
  "72.1": {
    summary: "RF-over-fiber sends an RF signal over an optical fiber by modulating a laser with it and detecting the light at the far end. It carries signals with low loss and wide bandwidth over long distances.",
    points: [
      "Standard single-mode fiber at 1550 nm has low loss, about 0.2 dB/km.",
      "The modulator and photodiode add loss, so the analog link gain is usually negative.",
      "Remote antennas are a common use, because the RF electronics can stay at a central site.",
    ],
    example: "A 10 km fiber at 0.2 dB/km adds 2 dB of loss, before modulator and photodiode losses.",
  },
  "72.2": {
    summary: "Electro-optic modulation changes the amplitude or phase of light using an applied voltage. Mach-Zehnder modulators (MZM) are the common way to convert an RF signal into intensity modulation.",
    points: [
      "The half-wave voltage V_pi is the voltage that shifts the MZM output between its minimum and maximum.",
      "The bias point sets the operating point on the transfer curve, and the MZM is most linear near quadrature.",
      "Some modulator designs add chirp, which changes the optical spectrum and interacts with fiber dispersion.",
    ],
    formula: [
      "P_out = (P_in / 2) x (1 + cos(pi x V / V_pi))",
      "Assumes zero bias phase",
    ],
    example: "With V_pi = 5 V and V = 2.5 V, cos(pi x 0.5) = 0, so P_out = P_in / 2.",
  },
  "72.3": {
    summary: "Photonic frequency conversion moves an RF signal to a different frequency by mixing it with light. The conversion uses the difference frequency between two optical signals detected by a photodiode.",
    points: [
      "Two optical tones with frequencies f1 and f2 produce a photocurrent at |f1 - f2| when detected.",
      "The optical frequencies are far above electronic limits, so the conversion can reach frequencies that electronic mixers cannot.",
      "The stability of both lasers sets the stability of the converted frequency.",
    ],
    formula: [
      "f_beat = |f1 - f2|",
    ],
    example: "Two laser tones at 193.1 THz and 193.1 THz + 10 GHz produce a 10 GHz beat at the photodiode.",
  },
  "72.4": {
    summary: "A microwave photonic filter uses light paths with different delays to build an RF filter response. It can be tuned by changing the optical tap weights or delays.",
    points: [
      "Tapped delay lines in light give a finite impulse response (FIR) filter with reconfigurable taps.",
      "Chromatic dispersion in the fiber causes power fading that depends on the RF frequency and must be managed.",
      "High selectivity and narrow passbands are possible because of long optical delays.",
    ],
    formula: [
      "H(f) = sum over n of a_n x exp(-j x 2 x pi x f x n x T)",
      "a_n is the tap weight and T is the tap delay",
    ],
  },
  "72.5": {
    summary: "Optical true-time delay gives each antenna element a delay proportional to its position, which steers the beam without the frequency-dependent error of phase shifters. Optical delay lines provide the delays.",
    points: [
      "Phase shifters steer the beam only at one frequency, so wideband signals suffer beam squint.",
      "True-time delay gives the same time delay at all frequencies, so the beam direction holds across the band.",
      "Delays can come from switched fiber lengths or from wavelength-dependent dispersive elements.",
    ],
    formula: [
      "Delay for element n: tau_n = n x d x sin(theta) / c",
      "d is the element spacing, theta the steering angle, c the speed of light",
    ],
    example: "With d = 1.5 cm and theta = 30 degrees, the delay per element is 0.015 x 0.5 / 3e8 = 25 ps.",
  },
  "72.6": {
    summary: "Photonic beamforming applies the delays or weights for an antenna array in the optical domain. It removes the electronic beamforming network and its bandwidth limits.",
    points: [
      "Optical true-time delay or wavelength-dependent delays generate the beam weights.",
      "Optical beamformers can feed many elements from one laser and one fiber network.",
      "The optical-to-RF conversion at each element must keep loss and noise low.",
    ],
  },
  "72.7": {
    summary: "Optical heterodyning mixes two optical signals on a photodiode to produce a beat signal at the frequency difference. It is the basis of coherent optical detection.",
    points: [
      "The photodiode responds to optical power, so the beat appears as a current at the difference frequency.",
      "A strong local oscillator laser improves the mixing and the detected signal.",
      "The laser linewidths set the phase noise of the detected signal, so narrow-linewidth lasers are used.",
    ],
  },
  "72.8": {
    summary: "Photonic oscillators generate a microwave signal from light. The opto-electronic oscillator (OEO) uses a long fiber delay loop to produce a high-Q resonance and low phase noise.",
    points: [
      "The fiber delay loop sets the spacing of the oscillation modes, which must be filtered to get a single tone.",
      "A longer fiber gives a higher Q and lower phase noise, but it also adds loss and size.",
      "Beating two optical tones from a locked pair of lasers is another way to produce a microwave tone.",
    ],
    formula: [
      "Mode spacing = 1 / tau",
      "tau = n x L / c, where L is the fiber length and n is the group index",
    ],
    example: "A 1 km fiber with group index about 1.47 has tau = 1.47 x 1000 / 3e8 = 4.9 us, giving mode spacing of about 204 kHz.",
  },
  "72.9": {
    summary: "Integrated photonics builds optical components such as waveguides, modulators, and detectors on a chip. It shrinks photonic RF systems and lowers cost in volume.",
    points: [
      "Common platforms include silicon photonics, indium phosphide (InP), and silicon nitride (SiN).",
      "Coupling light between the fiber and the chip is a major source of loss and assembly cost.",
      "Ring resonators and Mach-Zehnder structures are common building blocks.",
    ],
  },
  "72.10": {
    summary: "RF-photonic system noise is the noise that a photonic link adds to the RF signal. It comes from the laser, the modulator, the photodiode, and the electronics after the photodiode.",
    points: [
      "Laser relative intensity noise (RIN) is often the dominant noise source at high optical power.",
      "Receiver thermal noise does not scale with optical power, so higher photocurrent makes it a smaller share of the total noise and the noise floor improves, until RIN dominates. Shot noise in the photodiode grows with photocurrent too.",
      "Link loss before the photodiode increases the link noise figure.",
    ],
  },
  "72.11": {
    summary: "Link gain is the ratio of the RF output power to the RF input power of a photonic link. It sets how much of the RF signal survives the optical conversion.",
    points: [
      "Modulator insertion loss, photodiode responsivity, and electrical mismatch all reduce the link gain.",
      "Most analog photonic links have negative gain, so the link needs an RF amplifier to restore the signal level.",
      "Higher optical power and better matching raise the gain.",
    ],
  },
  "72.12": {
    summary: "Link dynamic range is the range of input powers over which a photonic link carries the RF signal without distortion. Spurious-free dynamic range (SFDR) is the usual measure.",
    points: [
      "The noise floor sets the lower limit, and compression or spurious products set the upper limit.",
      "Modulator transfer-curve nonlinearity produces harmonics and intermodulation products that limit SFDR.",
      "Higher optical power raises the upper limit, but it also increases RIN and the chance of photodiode saturation.",
    ],
  },
  "72.13": {
    summary: "Photonic signal processing uses optical components to filter, correlate, convolve, or sample RF signals. It can run at bandwidths beyond electronic processing.",
    points: [
      "Optical time-stretch slows the signal in time so an electronic converter can sample it.",
      "Mode-locked laser pulses can sample an RF signal at a high rate for photonic analog-to-digital conversion.",
      "Optical processing trades some flexibility and loss for very wide bandwidth.",
    ],
  },
  "72.14": {
    summary: "RF-photonic integration combines photonic chips and RF electronics in one module or package. The packaging must handle optical coupling, RF interconnects, and heat.",
    points: [
      "Heterogeneous integration puts different materials, such as silicon and InP, in the same package.",
      "Optical fiber attachment and alignment are often the largest cost and yield limits.",
      "Electrical interconnects must keep impedance and loss controlled up to the operating frequency.",
    ],
  },
  "73.1": {
    summary: "RF design for testability (DFT) builds test access into an RF circuit so it can be tested quickly and at low cost. Typical features are test points, loopbacks, and on-chip test signals.",
    points: [
      "Internal nodes need access, either by direct test points or through switches to test ports.",
      "Good DFT reduces test time, which is often a large part of production cost.",
      "DFT features take area and can add parasitics, so the design must balance them against test benefits.",
    ],
  },
  "73.2": {
    summary: "Built-in self-test (BIST) is on-chip circuitry that tests the chip without external signal sources or analyzers. It checks the circuit and reports a pass or fail result.",
    points: [
      "BIST can include an on-chip signal source, a detector, and a loopback path.",
      "PLL lock detection and amplitude detectors are common BIST checks.",
      "BIST can test the system after it has been installed in the field, not only in production.",
    ],
  },
  "73.3": {
    summary: "On-chip RF sensors measure power, temperature, or envelope of a signal inside the chip. They give data for calibration and monitoring without external probes.",
    points: [
      "Power detectors and envelope detectors report the RF level at a node.",
      "Temperature sensors track the die temperature, which affects gain and frequency.",
      "Sensor accuracy and linear range limit how well the data can correct the circuit.",
    ],
  },
  "73.4": {
    summary: "Loopback testing feeds the transmit signal back into the receive path, either inside the chip or through an external cable. It tests the full signal chain without needing an external RF source and analyzer.",
    points: [
      "Internal loopback uses a switch to connect the transmitter output to the receiver input.",
      "Loopback checks gain, frequency response, and basic functionality, but it does not test the antenna or the external path.",
      "Loopback is a fast production check, while full characterization still uses external equipment.",
    ],
  },
  "73.5": {
    summary: "Production RF calibration sets trim values for each device so it meets its performance target. The trim values are stored on the chip after test.",
    points: [
      "Typical calibrated quantities are output power, LO leakage, IQ balance, and gain.",
      "Trim codes are stored in one-time programmable (OTP) memory or eFuses.",
      "Calibration adds test time, so the number of calibration points is a trade-off between accuracy and cost.",
    ],
  },
  "73.6": {
    summary: "Semiconductor automatic test equipment (ATE) is the automated tester that applies test signals and measures results on packaged or wafer-level devices. RF ATE includes sources, analyzers, and pin electronics.",
    points: [
      "Parallel test runs several devices at once to lower the cost per device.",
      "A load board or probe card connects the tester to the device with a controlled impedance.",
      "Tester calibration and measurement uncertainty limit the test limits that can be applied.",
    ],
  },
  "73.7": {
    summary: "Wafer-level testing probes each die on a wafer before dicing. It finds defective dies early, which saves packaging cost.",
    points: [
      "Ground-signal-ground (GSG) RF probes make controlled-impedance contact with the die pads.",
      "Probe pad parasitics and probe calibration must be known to measure RF performance accurately.",
      "Wafer probing cannot test features that depend on the package, such as bond wires.",
    ],
  },
  "73.8": {
    summary: "Known-good-die (KGD) means a bare die has been tested to the same quality level as a packaged part. It is used when dies are assembled into multi-chip modules.",
    points: [
      "A module fails if any die fails, so the yield of the module is the product of the die yields.",
      "KGD testing needs full RF test at the die level, which can cost more than wafer probing alone.",
      "Burn-in and extra screening raise the confidence in KGD.",
    ],
    formula: [
      "Module yield = Y1 x Y2 x ... x Yn, for n dies with individual yields Yi",
    ],
    example: "Two dies each with 95% known-good-die yield give a module yield of 0.95 x 0.95 = 90.25%.",
  },
  "73.9": {
    summary: "Package-level testing tests the device after it is packaged. It checks the complete part, including the package parasitics and the bond wires.",
    points: [
      "Package parasitics shift the frequency response, so the test limits must match the package.",
      "Final test at the package level is usually the last screen before shipment.",
      "Failures found at this stage are more costly than failures found at wafer level.",
    ],
  },
  "73.10": {
    summary: "RF test fixtures connect the tester to the device under test (DUT) while keeping the signal path controlled and repeatable. Their loss and reflections must be removed from the measurement.",
    points: [
      "Fixtures use controlled-impedance lines, usually 50 ohm, and low-loss connectors.",
      "Fixture effects are removed by de-embedding, using calibration standards such as thru-reflect-line (TRL) or short-open-load-thru (SOLT).",
      "Fixture repeatability affects measurement correlation between test stations.",
    ],
  },
  "73.11": {
    summary: "Test coverage is the fraction of possible faults that a test set can detect. It shows how well the tests cover the defects that matter.",
    points: [
      "Coverage can be measured from fault simulation or from defect models.",
      "Higher coverage raises the cost and time of test, so it is balanced against the defect escape rate.",
      "Coverage applies to faults in the model, so it does not prove that all real defects are found.",
    ],
    formula: [
      "Test coverage = faults detected / total faults",
    ],
    example: "A test set that detects 9,800 of 10,000 modeled faults has 98% coverage.",
  },
  "73.12": {
    summary: "Test time reduction lowers the time each device spends on the tester. Test time is a large part of production cost, so shorter tests lower cost per unit.",
    points: [
      "Parallel testing of several devices and fewer frequency or power points cut test time.",
      "Adaptive tests skip later steps when early results already show a pass or fail.",
      "Any reduction must keep the test coverage and limits that protect quality.",
    ],
    example: "Cutting test time from 2.0 s to 1.2 s per device saves 0.8 s per unit. For 1,000,000 units on a tester costing $0.02 per second, that is 800,000 s, or $16,000.",
  },
  "73.13": {
    summary: "Statistical process control (SPC) uses control charts and process capability to track whether a production process stays stable and within limits. Cpk is the common capability index.",
    points: [
      "Control charts show drift and out-of-control patterns over time.",
      "Cpk compares the spread of the measured parameter with the specification limits, and a higher value means fewer parts out of spec.",
      "SPC works on the process mean and standard deviation, so the data must be collected consistently.",
    ],
    formula: [
      "Cpk = min(USL - mean, mean - LSL) / (3 x sigma)",
    ],
    example: "With USL = 10, LSL = 6, mean = 8.2, and sigma = 0.4, Cpk = min(1.8, 2.2) / 1.2 = 1.5.",
  },
  "73.14": {
    summary: "Production yield analysis finds the fraction of devices that pass test and the causes of the failures that do not. It guides process and test improvements.",
    points: [
      "Yield is the number of good devices divided by the number tested.",
      "A Pareto chart ranks failure causes, so the largest causes are addressed first.",
      "Yield should be split by wafer, lot, and tester site to find local problems.",
    ],
    formula: [
      "Yield = good devices / devices tested",
    ],
    example: "920 good devices out of 1,000 tested gives a yield of 92%.",
  },
  "73.15": {
    summary: "RF binning sorts devices into performance bins, such as by output power or frequency band. Each bin can be sold for a different price or product grade.",
    points: [
      "Bin limits are set from the performance distribution and the customer requirements.",
      "Binning needs more measurement points than a pass-fail test, which adds test time.",
      "Good binning sells parts that miss the top grade at a lower price instead of scrapping them.",
    ],
  },
  "73.16": {
    summary: "Test correlation checks that two test setups, such as a bench and a production tester, give the same result for the same device. Without correlation, limits set on one setup do not hold on the other.",
    points: [
      "Golden units, with known and stable performance, are measured on each setup to compare results.",
      "Differences are reduced by matching fixtures, calibration, and test sequence.",
      "Guardbands can be added to limits where correlation is not perfect.",
    ],
  },
  "73.17": {
    summary: "Failure analysis finds the physical or electrical cause of a device failure. It turns a field or test failure into a design or process fix.",
    points: [
      "Electrical analysis isolates the failing block, and physical methods such as scanning electron microscopy (SEM) or cross-sectioning show the defect.",
      "Emission microscopy can locate hot spots from current leakage or shorts.",
      "Failure analysis results should feed back into design, test coverage, or screening.",
    ],
  },
  "73.18": {
    summary: "Reliability screening applies stress to devices to remove the weak ones before shipment. It catches early failures that would otherwise reach the customer.",
    points: [
      "Burn-in runs devices at elevated temperature and voltage to speed up early failures.",
      "Temperature cycling and highly accelerated stress test (HAST) add thermal and moisture stress.",
      "Screening costs time and money, so its conditions are chosen from the failure data and the required reliability.",
    ],
  },
  "74.1": {
    summary: "An anechoic chamber is a shielded room lined with RF absorbers. It measures antennas and devices without reflections from walls or the floor.",
    points: [
      "The quiet zone is the region inside the chamber where the field is clean enough for accurate measurement.",
      "Absorber performance falls at lower frequencies, so the chamber size and absorber type are chosen together.",
      "Anechoic chambers are used for far-field pattern, gain, and total radiated power measurements.",
    ],
  },
  "74.2": {
    summary: "A reverberation chamber is a shielded metal room with a mode stirrer that creates a statistically uniform random field. It is used for total radiated power and efficiency measurements.",
    points: [
      "The stirrer changes the boundary conditions, so the field averages over many random states.",
      "Reverberation chambers need fewer absorbers than anechoic chambers, and they are usually cheaper per unit volume.",
      "They do not resolve direction, so they cannot measure beam patterns.",
    ],
  },
  "74.3": {
    summary: "A compact antenna test range (CATR) uses a reflector to turn the spherical wave from a feed into a plane wave over a short distance. It gives a far-field-like test environment in a much smaller room.",
    points: [
      "The reflector is usually shaped to collimate the feed signal into a plane wave over the quiet zone.",
      "The quiet zone size is limited by the reflector size, and edge diffraction from the reflector can add ripple.",
      "The room length is set by the reflector geometry rather than by the Fraunhofer distance of the antenna under test.",
    ],
  },
  "74.4": {
    summary: "Near-field antenna scanning measures the field close to the antenna on a planar, cylindrical, or spherical surface. The measured data is later transformed to the far field.",
    points: [
      "Scanning uses a probe on a positioner, and the measurement surface must be sampled finely enough to avoid aliasing.",
      "Near-field measurements fit in a smaller chamber than far-field measurements.",
      "Probe correction removes the effect of the probe's own pattern from the result.",
    ],
  },
  "74.5": {
    summary: "Far-field measurements measure the antenna pattern at a distance where the wave is a plane wave across the antenna. The distance needed grows with antenna size and frequency.",
    points: [
      "The Fraunhofer distance is the usual minimum far-field distance.",
      "Measurements inside this distance have phase errors that distort the pattern and gain.",
      "Compact ranges and near-field scanning avoid the long distance needed for direct far-field measurement.",
    ],
    formula: [
      "Fraunhofer distance R = 2 x D^2 / lambda",
      "D is the largest antenna dimension, lambda the wavelength",
    ],
    example: "A 1 m antenna at 10 GHz (lambda = 0.03 m) needs R = 2 x 1^2 / 0.03 = 66.7 m.",
  },
  "74.6": {
    summary: "Near-field-to-far-field (NF-FF) transformation calculates the far-field pattern from near-field samples, using equivalence principles or modal expansions. It lets a small chamber give the far-field result.",
    points: [
      "Planar scanning needs samples spaced at about half a wavelength to meet the sampling requirement.",
      "The transform must account for probe pattern and for the truncation of the scan area.",
      "Accuracy depends on how well the scan covers the antenna's radiating region.",
    ],
  },
  "74.7": {
    summary: "Total radiated power (TRP) is the total power an antenna radiates, found by integrating the EIRP over all directions. It is a standard OTA metric for wireless devices.",
    points: [
      "TRP is the average EIRP over the sphere, so it combines gain and efficiency in one number.",
      "It is measured by sampling the radiated field over the sphere and integrating.",
      "The sampling grid and the test distance must be set so the integral converges.",
    ],
    formula: [
      "TRP = (1 / 4pi) x integral over the sphere of EIRP(theta, phi) dOmega",
    ],
    example: "An isotropic radiator with 1 W input has EIRP of 1 W in every direction, so its TRP is 1 W.",
  },
  "74.8": {
    summary: "Total isotropic sensitivity (TIS) is a receiver sensitivity metric measured over the full sphere in an OTA chamber. It includes the effect of the antenna and the receiver together.",
    points: [
      "TIS is the power an isotropic source must radiate for the device to meet its throughput or error threshold, averaged over the sphere.",
      "Lower TIS means better receive performance.",
      "Unverified: the exact averaging rule for TIS, including whether it uses a harmonic mean of the per-direction sensitivity, should be checked against the test plan before use.",
    ],
  },
  "74.9": {
    summary: "Beam pattern measurements record the antenna gain as a function of angle. They show the main beam direction, beamwidth, and sidelobe levels.",
    points: [
      "The 3 dB beamwidth is the angle between the directions where the gain is 3 dB below the peak.",
      "Sidelobe level is the highest secondary peak relative to the main beam.",
      "Pattern cuts in the principal planes are the usual first check.",
    ],
  },
  "74.10": {
    summary: "Beam steering accuracy measures how close the actual beam direction is to the commanded direction. Errors in steering reduce the gain on the intended link.",
    points: [
      "The error is the difference between the commanded angle and the angle of the measured peak, in degrees.",
      "Errors come from phase calibration, element mismatch, and mutual coupling.",
      "Accuracy is checked at several steering angles, because errors often grow away from broadside.",
    ],
  },
  "74.11": {
    summary: "Radiation efficiency is the fraction of the power delivered to an antenna that is actually radiated. The rest is lost as heat in the conductors and dielectrics.",
    points: [
      "Efficiency is the ratio of gain to directivity.",
      "Losses in the feed, matching network, and materials all reduce efficiency.",
      "Efficiency is often measured in a reverberation chamber or from the gain and directivity patterns.",
    ],
    formula: [
      "Efficiency = P_rad / P_in = gain / directivity",
    ],
    example: "An antenna with directivity 10 dBi (10 linear) and gain 8 dBi (6.31 linear) has efficiency 6.31 / 10 = 63%.",
  },
  "74.12": {
    summary: "Antenna diversity performance measures how well a multi-antenna terminal gains from diversity in the real environment. The main OTA metrics are the envelope correlation coefficient (ECC) and the diversity gain.",
    points: [
      "Low ECC means the antennas see independent fading, which gives diversity gain.",
      "ECC can be computed from the S-parameters or from the far-field patterns.",
      "Diversity gain is measured as the SNR or power improvement at a given error rate.",
    ],
    formula: [
      "ECC = |S11* x S12 + S21* x S22|^2 / ((1 - |S11|^2 - |S21|^2) x (1 - |S22|^2 - |S12|^2))",
    ],
  },
  "74.13": {
    summary: "MIMO OTA testing measures a MIMO device's throughput in an emulated multipath environment. A multi-probe anechoic chamber (MPAC) is the common setup.",
    points: [
      "Probes around the device are driven by a channel emulator that produces the required spatial fading.",
      "Throughput and spatial correlation are the main results.",
      "Test plans define the channel models and the measurement procedure, so results are comparable between labs.",
    ],
  },
  "74.14": {
    summary: "Active antenna testing measures antennas that have integrated transceivers, so no conducted RF port is available. The test must be done over the air.",
    points: [
      "Active antenna systems (AAS) combine the antenna and transceiver in one unit, so the antenna cannot be measured by conducted tests.",
      "The measurement uses the device's own control interface to set the beam and output power.",
      "Calibration of the test chamber and the reference antennas is critical, because the link path is not separated from the device.",
    ],
  },
  "74.15": {
    summary: "Chamber calibration verifies that the test chamber and its measurement chain give correct results. It checks the quiet zone, the path loss, and the probes.",
    points: [
      "A standard gain horn or reference antenna of known gain is measured to check the path loss.",
      "The quiet zone is checked with field probes or by measuring a known pattern.",
      "Calibration is repeated on a schedule and after any change to the chamber or instruments.",
    ],
  },
  "74.16": {
    summary: "Measurement uncertainty is the range within which the true value of a measured quantity is expected to lie. OTA results carry uncertainty from positioning, cables, probes, and the environment.",
    points: [
      "Uncertainty sources are combined using the root sum of squares when they are independent.",
      "The uncertainty budget must be stated with each result, so the result can be compared with the limit.",
      "Reducing the largest contributor usually gives the biggest improvement.",
    ],
    formula: [
      "u_c = sqrt(u1^2 + u2^2 + ... + un^2)",
    ],
    example: "Two independent contributors of 0.3 dB and 0.4 dB combine to sqrt(0.09 + 0.16) = 0.5 dB.",
  },
  "74.17": {
    summary: "Radiated spurious emissions are unwanted signals that a device radiates outside its intended channel. The test measures them over frequency and angle and compares them with the regulatory limits.",
    points: [
      "A spectrum analyzer with a calibrated antenna scans the frequency range of interest.",
      "Limits are set for each frequency band and are applied to the measured levels in the test configuration.",
      "The device is rotated or the antenna is moved to find the worst-case direction.",
    ],
  },
  "74.18": {
    summary: "Automated OTA testing runs the chamber positioners, instruments, and device controls from software. It makes OTA tests repeatable and cuts operator time.",
    points: [
      "Scripts set the positioner angles, the instrument settings, and the device state, and log all results.",
      "Automation makes the test sequence repeatable, which is needed for correlation between runs.",
      "Errors in the scripts or the instrument timing can produce wrong data, so the setup is checked with a known device.",
    ],
  },
  "75.1": {
    summary: "Measurement traceability links a measurement result to national or international standards through an unbroken chain of calibrations. Each link states its uncertainty.",
    points: [
      "Each calibration step is performed against a higher-level reference, and the chain ends at a national metrology institute such as NIST in the US.",
      "A calibration certificate should state the reference used and the measurement uncertainty.",
      "Traceability is a documented chain of calibrations, not a label on the instrument.",
    ],
  },
  "75.2": {
    summary: "A calibration reference plane is the electrical location where error-corrected S-parameters are defined. It is usually set at the connector or probe tip of the device under test.",
    points: [
      "Calibration moves the reference plane from the instrument port to the calibration standard plane, removing cable and fixture effects up to that plane.",
      "De-embedding can later move the reference plane to the device terminals.",
      "A reference plane that is set in the wrong place causes phase errors that grow with frequency.",
    ],
  },
  "75.3": {
    summary: "A vector error model describes the systematic errors of a vector network analyzer (VNA). Calibration measures known standards to solve for the error terms.",
    points: [
      "A one-port model has three error terms: directivity, source match, and reflection tracking.",
      "A full two-port model has 12 error terms. The 8-term model drops the leakage (isolation) terms.",
      "Once the error terms are known, the measured reflection is corrected by inverting the error model.",
    ],
    formula: [
      "One-port model: S11_measured = e00 + e01 x e10 x S11 / (1 - e11 x S11)",
    ],
  },
  "75.4": {
    summary: "Multiline TRL (Thru-Reflect-Line) calibration uses several transmission lines of different lengths. The multiple lines cover a wider frequency range than a single line can.",
    points: [
      "The reflect standard is an unknown but repeatable short or open. The reference impedance comes from the line standards.",
      "One line is usable only over a limited phase range, often quoted as about 20 to 160 degrees. Lines of different lengths cover the band between them.",
      "Multiline TRL is common for on-wafer and fixture calibrations, where no coaxial standards are available.",
    ],
  },
  "75.5": {
    summary: "On-wafer calibration sets the measurement reference at the probe tips, using standards on a calibration substrate. It removes the effects of the probes and the cabling.",
    points: [
      "Common methods are LRM, LRRM, and TRL. The calibration substrate must match the wafer material and layout.",
      "Probe pitch, ground-signal-ground layout, and contact repeatability limit accuracy.",
      "Probe tip wear and touchdown position change the results, so the calibration should be checked regularly.",
    ],
  },
  "75.6": {
    summary: "Waveguide calibration sets up a VNA with waveguide ports, using waveguide standards in the band of interest. Waveguide bands are named by their WR number.",
    points: [
      "Coaxial SOLT standards do not fit waveguide ports, so waveguide calibrations use waveguide standards or TRL.",
      "WR-90 covers 8.2 to 12.4 GHz (X-band).",
      "Each waveguide has a cutoff frequency below which it does not propagate. For WR-90, the TE10 cutoff is about 6.56 GHz. The 8.2 GHz lower band edge is a standard limit set well above that cutoff, which keeps the guide clear of cutoff losses and dispersion. The 12.4 GHz upper edge sits below the TE20 cutoff of about 13.12 GHz, so only the TE10 mode propagates across the band.",
    ],
    formula: [
      "Cutoff frequency of the dominant TE10 mode: fc = c / (2 x a), where a is the broad wall width",
    ],
    example: "For WR-90, a = 22.86 mm. fc = 3e8 / (2 x 0.02286) = 6.56 GHz.",
  },
  "75.7": {
    summary: "Probe characterization measures the electrical behavior of an RF probe, including loss, match, and pad-to-tip parasitics. The results are removed from or modeled in the device measurement.",
    points: [
      "Probe models are often extracted from open and short pad structures on a test wafer.",
      "Contact resistance and tip wear change the results between touchdowns.",
      "The probe model is used for de-embedding the device data.",
    ],
  },
  "75.8": {
    summary: "A measurement uncertainty budget is a table that lists each error source, its size, and its contribution to the total uncertainty. It is the basis for stating a measurement result with confidence limits.",
    points: [
      "Typical sources are connector repeatability, calibration standard uncertainty, cable stability, mismatch, temperature, and drift.",
      "Uncorrelated contributions are combined by the root sum of squares (RSS).",
      "The expanded uncertainty is reported with a coverage factor, commonly k = 2, which gives about 95% confidence for a normal distribution.",
    ],
    formula: [
      "Combined uncertainty: u_c = sqrt(u1^2 + u2^2 + ... + un^2), for uncorrelated sources",
      "Expanded uncertainty: U = k x u_c, with k = 2",
    ],
    example: "Three uncorrelated contributions of 0.2 dB, 0.3 dB, and 0.4 dB give u_c = sqrt(0.04 + 0.09 + 0.16) = sqrt(0.29) = 0.54 dB. The expanded uncertainty is U = 2 x 0.54 = 1.08 dB.",
  },
  "75.9": {
    summary: "Noise parameter extraction finds the four noise parameters of a device from noise figure measurements taken at several source impedances. The four parameters are Fmin, Rn, and the optimum source reflection coefficient, which has a magnitude and an angle.",
    points: [
      "The noise figure is measured with a source tuner or several source states, then fitted to the noise equation.",
      "Fmin is the lowest possible noise figure, reached when the source reflection coefficient equals Gamma_opt.",
      "Rn sets how fast the noise figure rises when the source moves away from Gamma_opt.",
    ],
    formula: [
      "F = Fmin + 4 x (Rn / Z0) x |Gamma_s - Gamma_opt|^2 / ((1 - |Gamma_s|^2) x |1 + Gamma_opt|^2)",
    ],
  },
  "75.10": {
    summary: "High-power RF measurements characterize devices at output levels high enough that compression, harmonics, and damage risk matter. The test setup must bring the level within the rated range of each instrument.",
    points: [
      "Power sensors and attenuators have maximum input ratings. Exceeding them can damage the instrument.",
      "Attenuators and directional couplers reduce the level into the linear range of the sensor.",
      "The attenuator loss and its uncertainty must be included in the power calculation.",
    ],
    example: "A 40 dBm (10 W) output measured through a 30 dB attenuator reads 40 - 30 = 10 dBm (10 mW) at the power sensor.",
  },
  "75.11": {
    summary: "Pulsed RF characterization measures devices with short RF pulses. It captures pulse shape, timing, and the difference between peak and average power.",
    points: [
      "Self-heating changes CW results, so pulsed measurements are used to separate the electrical behavior from thermal effects.",
      "Short pulses at low duty cycle keep the device close to its starting temperature during each pulse.",
      "Pulse timing must be controlled, because the measured peak power depends on how the pulse edges settle.",
    ],
    formula: [
      "Average power = Peak power x Duty cycle",
    ],
  },
  "75.12": {
    summary: "Large-signal network analysis characterizes a device under large (nonlinear) drive. It uses measured waveforms and models instead of small-signal S-parameters, which assume linear behavior.",
    points: [
      "Large-signal behavior includes gain compression, harmonic generation, and intermodulation.",
      "X-parameters extend the S-parameter idea to nonlinear operation, with the phase reference set by a large-signal tone.",
      "Large-signal network analyzers measure harmonic amplitude and phase directly, which is needed for accurate nonlinear models.",
    ],
  },
  "75.13": {
    summary: "Differential S-parameter measurement characterizes a balanced device with mixed-mode S-parameters. These separate the differential response from the common-mode response.",
    points: [
      "A four-port single-ended measurement is converted to mixed-mode S-parameters: Sdd, Scc, Sdc, and Scd.",
      "Scd is differential-to-common-mode conversion (differential input, common-mode output). Sdc is common-mode-to-differential conversion (common-mode input, differential output). Both show unwanted mode conversion.",
      "Calibration for differential measurements needs balanced standards or a mixed-mode correction.",
    ],
  },
  "75.14": {
    summary: "De-embedding uncertainty is the error in a measurement that comes from removing a fixture or probe using a model. The fixture model has its own uncertainty, and that uncertainty passes into the result.",
    points: [
      "Any error in the fixture model is carried into the de-embedded device data.",
      "The error grows when the fixture is electrically long or poorly matched.",
      "De-embedding uncertainty should be reported separately from the VNA calibration uncertainty.",
    ],
  },
  "75.15": {
    summary: "Instrument drift is the slow change in an instrument's response over time and temperature. Drift shifts the calibration after it is done, so it must be tracked or bounded.",
    points: [
      "Measured drift sets the recalibration interval. A stable instrument can be calibrated less often.",
      "Warm-up time and a stable room temperature reduce drift.",
      "A check standard measured at regular intervals shows the drift directly.",
    ],
  },
  "75.16": {
    summary: "Calibration verification checks a calibrated system against traceable verification standards with known values. It confirms that the system still meets its specification.",
    points: [
      "Verification kits, such as a precision attenuator or airline, have known values with stated uncertainty.",
      "A pass means that each measured value falls within the stated uncertainty limits.",
      "Verification confirms the system but does not replace calibration.",
    ],
  },
  "75.17": {
    summary: "An interlaboratory comparison is a set of measurements of the same artifact by several laboratories. The results show whether each lab agrees with the others and with a reference value.",
    points: [
      "A coordinating laboratory circulates a transfer artifact, then compares the reported results.",
      "Agreement is judged with the expanded uncertainties of both labs. An En value with magnitude at or below 1 means the results agree.",
      "A lab with an En value above 1 must review its uncertainty budget and procedure.",
    ],
    formula: [
      "En = (X1 - X2) / sqrt(U1^2 + U2^2), where Ui is the expanded uncertainty of lab i",
    ],
  },
  "75.18": {
    summary: "Automated calibration uses software and electronic calibration modules (ECal) to run calibration steps and apply corrections without manual connection changes.",
    points: [
      "ECal modules switch internal standards under software control, which reduces connector wear and operator error.",
      "Automation speeds up repeated calibrations and makes them more consistent.",
      "An ECal module must be verified against traceable mechanical standards at set intervals.",
    ],
  },
  "76.1": {
    summary: "Co-channel interference is an unwanted signal on the same frequency and time as the desired signal. Frequency filtering cannot separate the two.",
    points: [
      "Co-channel interference is a concern in cellular frequency reuse and in unlicensed bands with many devices.",
      "Protection uses spatial separation, power control, or different coding and time slots.",
      "The useful measure is the signal-to-interference ratio (SIR).",
    ],
    formula: [
      "SIR (dB) = desired signal power (dBm) - interference power (dBm)",
    ],
  },
  "76.2": {
    summary: "Adjacent-channel interference comes from a signal on a nearby channel that leaks into the desired channel. The leak comes from transmitter spectral spreading and from the limited selectivity of the receiver filter.",
    points: [
      "Transmitter spectral regrowth and receiver filter selectivity are the two main causes.",
      "Receivers are specified by adjacent channel selectivity (ACS), which states how much an adjacent signal can exceed the wanted signal.",
      "A strong adjacent signal can also desensitize the receiver, even when the two spectra do not overlap.",
    ],
  },
  "76.3": {
    summary: "Receiver blocking is a strong out-of-band signal that drives the receiver front end into compression. The wanted signal is degraded even though the blocker is outside the channel.",
    points: [
      "Blocking is measured as the blocker level at which the wanted signal's performance falls by a defined amount, set by the standard being tested.",
      "Blocking performance depends mainly on the linearity of the low-noise amplifier (LNA), such as its input 1 dB compression point, and on the front-end filtering.",
    ],
  },
  "76.4": {
    summary: "Intermodulation interference comes from the mixing products that form when two or more strong signals pass through a nonlinear device. The products appear at new frequencies, and some of them fall inside the wanted channel.",
    points: [
      "Third-order products at 2f1 - f2 and 2f2 - f1 fall closest to the wanted channel and are the most important.",
      "The third-order intercept point (IIP3) sets how strong the products are for a given input level.",
      "When both equal-level tones rise together by 1 dB, third-order product power rises by 3 dB. Raising only one tone changes the two products by different amounts.",
    ],
    formula: [
      "IIP3 (dBm) = Pin (dBm) + (P_fundamental (dBm) - P_IM3 (dBm)) / 2",
    ],
    example: "Two tones at 100.0 MHz and 100.2 MHz produce third-order products at 2 x 100.0 - 100.2 = 99.8 MHz and 2 x 100.2 - 100.0 = 100.4 MHz.",
  },
  "76.5": {
    summary: "Transmitter leakage is transmit energy that enters the receive path inside the same device. It passes through duplexers, circulators, or board coupling.",
    points: [
      "Leakage depends on duplexer isolation and on the antenna match.",
      "A strong leak can desensitize the receiver or damage its input stage.",
      "The leakage level at the receiver is the transmit power minus the isolation.",
    ],
    formula: [
      "Leakage at receiver (dBm) = transmit power (dBm) - isolation (dB)",
    ],
    example: "A transmitter at +23 dBm with 40 dB of isolation leaks -17 dBm into the receiver input.",
  },
  "76.6": {
    summary: "Harmonic interference comes from the harmonics of a transmitter or a local oscillator. These harmonics fall in other bands or channels.",
    points: [
      "Power amplifiers generate harmonics at 2f, 3f, and higher. The output filter must suppress them.",
      "Harmonic levels are specified relative to the carrier, in dBc.",
      "Harmonics of a clock or local oscillator can fall into a receive band.",
    ],
  },
  "76.7": {
    summary: "Self-interference is a device's own transmit signal disturbing its own receiver. It is the central problem for full-duplex and co-located radios.",
    points: [
      "Self-interference is often far stronger than the wanted received signal.",
      "Mitigation combines antenna isolation, analog cancellation, digital cancellation, and filtering.",
      "Full-duplex operation depends on cancelling self-interference down to the receiver noise floor.",
    ],
    example: "A +23 dBm transmit signal and a -90 dBm received signal differ by 113 dB. Cancellation must remove at least 113 dB to bring the self-interference to the received signal level.",
  },
  "76.8": {
    summary: "Antenna isolation is the attenuation between two antennas on the same platform. It sets how much transmit energy reaches the other antenna's receiver.",
    points: [
      "Isolation depends on antenna spacing, orientation, polarization, and shielding.",
      "Isolation improves with spacing measured in wavelengths, and with cross-polarization.",
      "Where isolation is low, filtering or cancellation is needed to protect the receiver.",
    ],
    formula: [
      "Free-space path loss (dB) = 20 x log10(4 x pi x d / lambda), where d is the distance between antennas",
    ],
    example: "At 2.4 GHz, lambda = 0.125 m. For antennas 1 m apart, the free-space loss is 20 x log10(4 x pi x 1 / 0.125) = 40 dB.",
  },
  "76.9": {
    summary: "Multi-radio coexistence is the interference between several radios in one device, such as Wi-Fi, Bluetooth, LTE, and GNSS. The radios interfere because they use nearby frequencies or harmonics.",
    points: [
      "A common case is an LTE uplink or its harmonics falling into the Wi-Fi or GNSS band.",
      "Mitigation uses time-domain scheduling, frequency selection, and power limits.",
      "Coexistence is managed at system level, with signaling between the radios.",
    ],
  },
  "76.10": {
    summary: "Desensitization is the loss of receiver sensitivity caused by a strong nearby signal. The minimum detectable signal rises, so the receiver needs a stronger wanted signal to decode.",
    points: [
      "Strong nearby signals reduce LNA gain and add noise, which raises the effective noise floor.",
      "Causes include blocking, reciprocal mixing, and the phase noise of the local oscillator.",
      "Desensitization is measured as the increase in the minimum detectable signal level.",
    ],
  },
  "76.11": {
    summary: "RF front-end coexistence is the design of filters, LNAs, switches, and duplexers so that several bands or radios can operate together without degrading each other.",
    points: [
      "Filters and duplexers must reject the transmit power of the other radio in its own band.",
      "Switches and multiplexers add insertion loss and limit linearity.",
      "Shared antennas need diplexers or multiplexers that combine the bands with low cross-coupling.",
    ],
  },
  "76.12": {
    summary: "Interference cancellation removes a known or estimated interfering signal from the received signal. A replica of the interference is subtracted.",
    points: [
      "The replica is built from a reference, such as the transmit signal, and is subtracted from the received signal.",
      "Analog cancellation acts before the analog-to-digital converter (ADC). Digital cancellation acts after it.",
      "The achievable cancellation depth depends on how accurately the channel is estimated.",
    ],
  },
  "76.13": {
    summary: "Adaptive filtering uses a filter whose coefficients update in real time to minimize an error signal. It tracks and removes interference that changes over time.",
    points: [
      "The least-mean-squares (LMS) algorithm is simple but converges slowly. Recursive least squares (RLS) converges faster but needs more computation.",
      "Adaptive filters are used in digital self-interference cancellation.",
      "Convergence speed and steady-state error trade against each other.",
    ],
    formula: [
      "LMS update: w(n+1) = w(n) + mu x e(n) x x(n), where e(n) is the error and mu is the step size",
    ],
  },
  "76.14": {
    summary: "Spectrum monitoring measures RF occupancy across a frequency range, continuously or at intervals. It detects interference, unused spectrum, and rule violations.",
    points: [
      "Monitoring uses a spectrum analyzer or software-defined radio (SDR) receivers.",
      "Results show occupancy, power levels, and time patterns. They are used for coexistence studies and regulatory checks.",
      "Sensitivity and sweep rate limit which short bursts can be captured.",
    ],
  },
  "76.15": {
    summary: "Interference budgeting adds up the interference sources at a receiver and compares the total with the noise floor and the wanted signal. It checks that the link keeps its required margin.",
    points: [
      "Interference powers must be added in linear units (mW), not in dB.",
      "The signal-to-interference-plus-noise ratio (SINR) is the wanted signal divided by the sum of interference and noise.",
      "The budget should include the worst-case combination of sources, not only the typical case.",
    ],
    formula: [
      "Total power (mW) = sum of 10^(P_dBm / 10) over all sources",
      "SINR = S / (I + N), in linear units",
    ],
    example: "Two interferers at -80 dBm each add to 2 x 10^-8 mW, which is -77 dBm. They do not add to -160 dBm.",
  },
  "76.16": {
    summary: "Coexistence validation tests a device with its interfering radios active, under defined conditions. It confirms that the device meets the coexistence requirements.",
    points: [
      "Tests use the actual co-located radios, traffic, and power levels, not isolated bench conditions.",
      "Pass criteria, such as packet error rate or throughput, are set before testing.",
      "Tests cover the worst-case combinations of channels and power levels.",
    ],
  },
  "77.1": {
    summary: "Electrothermal simulation solves the electrical and thermal behavior together. Device power changes the temperature, and the temperature changes the electrical performance.",
    points: [
      "The electrical solver gives the dissipated power. The thermal solver gives the temperature. The two are iterated until they agree.",
      "It is used for transistors, power amplifiers, and integrated circuits.",
      "The thermal model needs accurate material properties, such as thermal conductivity.",
    ],
  },
  "77.2": {
    summary: "Semiconductor self-heating is the temperature rise of a transistor caused by its own dissipated power. The rise lowers gain and changes output power and linearity.",
    points: [
      "The size of the rise depends on the dissipated power and the thermal resistance from junction to reference point.",
      "Pulsed tests show less self-heating than CW tests at the same peak power, because the device cools between pulses.",
      "Self-heating must be included in the design to predict the performance at operating temperature.",
    ],
    formula: [
      "Temperature rise: delta_T = P_diss x R_th",
    ],
    example: "A transistor dissipating 5 W with a thermal resistance of 10 C/W rises 5 x 10 = 50 C above its reference point.",
  },
  "77.3": {
    summary: "A thermal resistance network models heat flow as an electrical circuit. Thermal resistances combine in series and in parallel, with dissipated power acting as current.",
    points: [
      "Heat flow is analogous to current, temperature to voltage, and thermal resistance to electrical resistance.",
      "Series resistances add. For example, the junction-to-case, case-to-heatsink, and heatsink-to-ambient resistances add together.",
      "Parallel heat paths lower the total thermal resistance.",
    ],
    formula: [
      "Junction temperature: Tj = Ta + P x (R_jc + R_cs + R_sa)",
    ],
    example: "With P = 20 W, R_jc = 1.0 C/W, R_cs = 0.3 C/W, R_sa = 2.0 C/W, and Ta = 40 C, the junction temperature is 40 + 20 x 3.3 = 106 C.",
  },
  "77.4": {
    summary: "Thermal impedance Zth(t) describes the time-dependent temperature response to a power step. It shows how temperature rises during pulses, not only in steady state.",
    points: [
      "Steady-state thermal resistance is the long-time limit of the thermal impedance.",
      "Short pulses produce a smaller temperature rise than the DC value at the same power, because the device does not reach steady state.",
      "Thermal impedance is measured with transient methods, such as the cooling curve method.",
    ],
    formula: [
      "Junction temperature rise: delta_Tj(t) = P x Zth(t)",
    ],
  },
  "77.5": {
    summary: "Junction temperature estimation finds the active junction temperature of a device. It uses thermal models, a temperature-sensitive electrical parameter, or infrared measurement.",
    points: [
      "The maximum junction temperature is set by the device datasheet and must not be exceeded.",
      "A thermal model uses the measured power and the thermal resistance to estimate the junction temperature.",
      "Infrared imaging sees only the surface of the package, so it estimates the junction temperature indirectly.",
    ],
    formula: [
      "Tj = Ta + R_th x P",
    ],
    example: "With Ta = 85 C, R_th = 3 C/W, and P = 10 W, Tj = 85 + 3 x 10 = 115 C.",
  },
  "77.6": {
    summary: "Temperature-dependent RF parameters are the gain, output power, noise, and matching values that change with temperature. Designs must be checked over the full operating temperature range.",
    points: [
      "Gain and output power of transistors typically fall as temperature rises.",
      "Noise figure and device threshold voltage also shift with temperature.",
      "Temperature coefficients, in dB/C or percent/C, are taken from measurements and used in the design.",
    ],
  },
  "77.7": {
    summary: "Thermal runaway is a positive feedback loop. A device heats up, its current rises, and the extra dissipation heats it further until it fails.",
    points: [
      "Runaway occurs when the rise in dissipated power with temperature exceeds the cooling capacity.",
      "Bipolar transistors are prone to thermal runaway because collector current rises with temperature.",
      "Prevention uses emitter ballasting, heat sinking, and bias stabilization.",
    ],
  },
  "77.8": {
    summary: "Heat spreading is the way heat moves from a hot spot into the surrounding material. It depends on thermal conductivity and on the geometry of the heat source and substrate.",
    points: [
      "Spreading resistance is high for a small heat source on a thick substrate.",
      "Copper and metal carriers spread heat better than FR-4 laminate.",
      "Thermal vias under a hot spot conduct heat to a ground plane or heatsink.",
    ],
  },
  "77.9": {
    summary: "Packaging thermal design selects the package, die attach, lid, and heatsink so that heat leaves the die at low thermal resistance.",
    points: [
      "The die attach material (solder, epoxy, or sintered silver) sets much of the junction-to-case thermal path.",
      "Datasheets give the package thermal resistance as junction-to-case or junction-to-ambient.",
      "Backside metal, exposed pads, and heat spreaders reduce the thermal resistance.",
    ],
  },
  "77.10": {
    summary: "Temperature-dependent matching describes how impedance matching networks shift with temperature. Component values and device impedances both change, which moves the operating point.",
    points: [
      "Capacitors, inductors, and substrate permittivity drift with temperature.",
      "Device input and output impedances change with junction temperature.",
      "Designs use temperature-stable components, such as C0G/NP0 capacitors, or add tuning.",
    ],
  },
  "77.11": {
    summary: "Thermal effects on phase noise cover the shifts in oscillator frequency and noise caused by temperature changes. Thermal noise also sets a floor on the receiver noise.",
    points: [
      "Oscillator frequency drifts with temperature through the resonator and the active device.",
      "Temperature-compensated crystal oscillators (TCXO) reduce this drift.",
      "Thermal noise power is set by the absolute temperature and the bandwidth.",
    ],
    formula: [
      "Thermal noise power: N = k x T x B, with k = 1.38e-23 J/K, T in kelvin, and B in hertz",
    ],
    example: "At T = 300 K and B = 1 MHz, N = 1.38e-23 x 300 x 1e6 = 4.14e-15 W, which is about -114 dBm.",
  },
  "77.12": {
    summary: "Thermomechanical stress is the mechanical strain caused by different thermal expansion rates of bonded materials. The strain can crack solder joints and break bond wires.",
    points: [
      "A mismatch in the coefficient of thermal expansion (CTE) between the die, substrate, and solder creates shear strain.",
      "Typical failures are cracked solder joints, lifted pads, and broken wire bonds.",
      "Mechanical strain can also shift the frequency of filters and resonators.",
    ],
  },
  "77.13": {
    summary: "Thermal cycling repeatedly heats and cools a device between set temperature limits. It is used to test and predict fatigue in solder joints, bonds, and packages.",
    points: [
      "The test profile sets the temperature range, dwell time, and ramp rate, often following a published standard such as a JEDEC method.",
      "Failure is judged by an electrical or resistance change after a number of cycles.",
      "Larger temperature swings cause faster fatigue failure.",
    ],
  },
  "77.14": {
    summary: "RF power derating caps the power a device may dissipate at high temperature or high duty cycle, so the junction stays below its maximum temperature. The allowed RF output power follows from that cap.",
    points: [
      "Datasheets give a derating curve. Above a set case temperature, the maximum power falls in a straight line.",
      "The derated power is computed from the maximum junction temperature, the thermal resistance, and the ambient temperature.",
      "Mismatch raises the dissipated power, so derating must also cover high VSWR conditions.",
      "For an amplifier, dissipated power is DC input minus RF output. With drain efficiency eta, the RF output limit is P_out_max = P_diss_max x eta / (1 - eta).",
    ],
    formula: [
      "P_diss_max = (Tj_max - Ta) / R_th",
    ],
    example: "A device with Tj_max = 200 C, Ta = 85 C, and R_th = 5 C/W has P_diss_max = (200 - 85) / 5 = 23 W.",
  },
  "77.15": {
    summary: "Coupled EM-thermal simulation solves electromagnetic fields and heat flow together. The EM loss becomes the heat source, and the temperature feeds back into the material properties.",
    points: [
      "The EM solver gives the loss in each volume, which becomes the heat source in the thermal solver.",
      "Temperature changes the conductivity of metals and the loss tangent of substrates, which changes the EM results.",
      "The coupled solution is iterated until the results converge.",
    ],
  },
  "77.16": {
    summary: "Thermal reliability testing predicts device lifetime by running devices at elevated temperature and power. Accelerated tests, such as high-temperature operating life (HTOL), shorten the test time.",
    points: [
      "Test results are extrapolated to use conditions with an Arrhenius model.",
      "The activation energy Ea is found from test data taken at several temperatures.",
      "Extrapolating far beyond the tested temperature range adds risk.",
    ],
    formula: [
      "Acceleration factor: AF = exp((Ea / k) x (1 / T_use - 1 / T_stress)), with k = 8.617e-5 eV/K and temperatures in kelvin",
    ],
    example: "With Ea = 0.7 eV, T_use = 328 K (55 C), and T_stress = 398 K (125 C), AF = exp(8123 x (0.0030488 - 0.0025126)) = exp(4.36), which is about 78. One hour at stress equals about 78 hours at use.",
  },
  "78.1": {
    summary: "RF fingerprints are device-specific characteristics in a transmitted RF signal. Manufacturing variation in oscillators, amplifiers, and filters causes them.",
    points: [
      "Fingerprints come from imperfections such as carrier frequency offset, I/Q imbalance, and amplifier nonlinearity.",
      "They identify a device by its hardware, not by its software identity.",
      "Fingerprints change with temperature and aging, so the models must be updated.",
    ],
  },
  "78.2": {
    summary: "Device identification finds which physical device sent a signal. It uses RF fingerprints or other hardware features instead of software identifiers, such as addresses.",
    points: [
      "Software identifiers such as MAC addresses can be copied. Hardware features are harder to copy.",
      "Identification is usually a classification problem, trained on labeled captures.",
      "Accuracy depends on signal-to-noise ratio, channel conditions, and the training data.",
    ],
  },
  "78.3": {
    summary: "Physical-layer authentication checks a device's identity using its RF characteristics. The RF characteristics act as a credential, alongside or instead of cryptographic keys.",
    points: [
      "The verifier compares the received signal with a stored hardware profile.",
      "Physical-layer methods complement cryptography. They do not replace it.",
      "Cloning and spoofing are threats, because hardware can be built to mimic a profile.",
    ],
  },
  "78.4": {
    summary: "RF impairment signatures are measurable imperfections, such as I/Q imbalance, phase noise, DC offset, and frequency offset. Each imperfection acts as a signature of a particular transmitter.",
    points: [
      "I/Q imbalance shows as unequal gain and phase error between the I and Q paths.",
      "Carrier frequency offset and phase noise vary from one oscillator to another.",
      "Signatures are extracted from known sequences, such as preambles.",
    ],
  },
  "78.5": {
    summary: "Transmitter identification determines which transmitter is active in a shared band. It compares the signal's RF signature with a set of known signatures.",
    points: [
      "It is used in spectrum enforcement, emergency response, and network monitoring.",
      "It needs a reference database of signatures for the known transmitters.",
      "Two transmitters in the same band reduce accuracy unless they can be separated.",
    ],
  },
  "78.6": {
    summary: "Signal anomaly detection finds signals that deviate from normal behavior, such as unexpected frequency, power, or modulation. It compares the measurements to a baseline.",
    points: [
      "A baseline is built from normal operation, and new signals are scored against it.",
      "Anomalies can indicate faults, interference, or unauthorized transmissions.",
      "False alarms rise when the baseline does not capture normal variation, such as changes in traffic or temperature.",
    ],
  },
  "78.7": {
    summary: "RF side-channel analysis studies the unintended RF emissions of a device, such as leakage from clocks and processing. In a security context, it is used defensively to measure and reduce those emissions.",
    points: [
      "Emissions are measured with antennas or near-field probes and compared with device activity.",
      "Defensive use measures emissions, then reduces them with shielding, filtering, and layout changes.",
      "Regulators limit unintentional emissions. In the US, FCC Part 15 applies to unintentional radiators.",
    ],
  },
  "78.8": {
    summary: "Defensive interference detection finds intentional or unintentional RF interference against a system, such as jamming. The system then responds or alerts an operator.",
    points: [
      "Detection uses power measurements, signal quality metrics, and spectrum monitoring.",
      "Responses include frequency hopping, antenna nulling, and alerting the operator.",
      "Detection must separate jamming from natural interference and equipment faults.",
    ],
  },
  "78.9": {
    summary: "Secure RF hardware architecture limits what an attacker or a fault can change or read. It uses isolated secure elements, protected clocks, and locked configuration.",
    points: [
      "Secure elements store keys and run authentication separately from the main processor.",
      "Protected configuration registers and signed firmware limit tampering.",
      "Monitoring of voltage, clock, and temperature detects abnormal conditions.",
    ],
  },
  "78.10": {
    summary: "RF tamper detection senses physical attempts to access or modify RF hardware, such as opening a shield, probing traces, or changing components, and reports them.",
    points: [
      "Detection uses shield or enclosure switches, and RF measurements such as changes in return loss or reflected power.",
      "A probe on a transmission line changes its impedance, which can be detected by monitoring the return loss.",
      "The response can include erasing keys and disabling operation.",
    ],
  },
  "78.11": {
    summary: "Security-oriented signal processing detects, classifies, or protects RF signals against spoofing, jamming, and impairment. It uses methods such as matched filtering, feature extraction, and classifiers.",
    points: [
      "Matched filters detect known preambles, and classifiers flag signals with unexpected features.",
      "Processing must meet the timing limits set by the protocol.",
      "Performance is judged by probability of detection and false alarm rate.",
    ],
  },
  "78.12": {
    summary: "Hardware trust assessment evaluates whether the hardware supply chain and design can be trusted. It covers component origin, counterfeit risk, and hidden functionality.",
    points: [
      "The assessment covers component origin, supplier controls, and design reviews.",
      "Counterfeit parts can have lower performance or hidden behavior.",
      "Inspection and electrical verification, such as X-ray imaging and parametric testing, confirm that parts match their specifications.",
    ],
  },
  "79.1": {
    summary: "The RF tissue properties are the relative permittivity and conductivity of biological tissue at RF and microwave frequencies. They set how much energy tissue absorbs and reflects.",
    points: [
      "Tissues differ widely. Fat has low permittivity and conductivity. Muscle and skin contain more water and have higher values.",
      "Properties change with frequency, hydration, and temperature.",
      "Published tissue dielectric databases, such as the Gabriel dataset, are used in modeling.",
    ],
  },
  "79.2": {
    summary: "Biological dielectric characterization measures the permittivity and conductivity of tissue or other biological samples. A dispersion model, such as Cole-Cole, is fitted to the measured data.",
    points: [
      "An open-ended coaxial probe measures tissue with a VNA. Results depend on probe contact pressure and any air gap.",
      "The Cole-Cole model describes how permittivity and conductivity change with frequency.",
      "Samples must be measured at a controlled temperature, soon after excision, or in vivo.",
    ],
  },
  "79.3": {
    summary: "RF exposure modeling computes how RF fields deposit energy in a body or tissue. It uses anatomical models and full-wave electromagnetic solvers.",
    points: [
      "Models use anatomical phantoms, such as human voxel models, and full-wave EM solvers.",
      "Outputs include local field strength, specific absorption rate (SAR), and temperature rise.",
      "Results depend on model resolution, tissue properties, and exposure geometry.",
    ],
  },
  "79.4": {
    summary: "Specific absorption rate (SAR) is the rate at which RF energy is absorbed per unit mass of tissue, in watts per kilogram (W/kg). Exposure limits are set in SAR.",
    points: [
      "SAR is averaged over a fixed mass of tissue, typically 10 g or 1 g.",
      "The ICNIRP general-public limit for the head and trunk is 2 W/kg averaged over 10 g. The FCC limit is 1.6 W/kg averaged over 1 g.",
      "SAR depends on tissue conductivity and on the local electric field strength.",
    ],
    formula: [
      "SAR = sigma x E_rms^2 / rho, with sigma in S/m, E_rms in V/m, rho in kg/m^3, and SAR in W/kg",
    ],
    example: "For sigma = 1 S/m, E_rms = 20 V/m, and rho = 1000 kg/m^3, SAR = 1 x 400 / 1000 = 0.4 W/kg.",
  },
  "79.5": {
    summary: "Microwave imaging forms images of tissue from microwave signals. It reconstructs the permittivity and conductivity contrast between tissues, for example between healthy tissue and a tumor.",
    points: [
      "Contrast comes from differences in permittivity and conductivity between tissue types.",
      "Methods include radar-based imaging, such as delay-and-sum, and inverse scattering.",
      "Resolution is limited by the wavelength in tissue, which is shorter than in air because tissue has a high permittivity.",
    ],
    formula: [
      "Wavelength in tissue: lambda_tissue = lambda_0 / sqrt(eps_r)",
    ],
  },
  "79.6": {
    summary: "Biomedical radar sensing uses radar signals to detect body motion without contact, such as breathing and heartbeat. The radar sees small chest wall movements.",
    points: [
      "Doppler and FMCW radars detect small chest wall displacements.",
      "Resting adult breathing is typically 12 to 20 breaths per minute.",
      "Body motion and clutter make the vital signs harder to extract, so signal processing removes them.",
    ],
  },
  "79.7": {
    summary: "RF implant telemetry is a wireless data link from an implanted device to an external reader. It carries sensor data and status within power and safety limits.",
    points: [
      "Links often use the Medical Implant Communication Service (MICS) band at 402 to 405 MHz, or ISM bands.",
      "Tissue absorption and small antennas limit the range and data rate.",
      "The power budget is tight, because the implant runs on a battery or harvests energy.",
    ],
  },
  "79.8": {
    summary: "Wireless powering of implants transfers power to an implant by RF or inductive coupling. The power recharges a battery or runs the device without one.",
    points: [
      "Inductive links near 13.56 MHz are common for near-field power transfer.",
      "Power transfer efficiency falls as the distance grows or the alignment worsens.",
      "SAR and tissue heating limit the transmitted power.",
    ],
  },
  "79.9": {
    summary: "Wearable RF sensors are sensors worn on the body that measure physiological or activity parameters. They use antennas or resonators that respond to body contact or to the tissue beneath them.",
    points: [
      "Body proximity detunes the antenna, so the design must account for body loading.",
      "Wearable designs must meet SAR and comfort limits.",
      "Sensor output depends on skin contact and on movement of the sensor.",
    ],
  },
  "79.10": {
    summary: "Microwave biosensors detect biological material from changes in the microwave resonance or impedance of a sensing structure. The changes come from the sample's dielectric properties.",
    points: [
      "Resonators such as split-ring or interdigitated structures shift frequency when a sample is placed near them.",
      "Sensitivity depends on the overlap between the resonator field and the sample, and on the resonator Q factor.",
      "Sensors can measure concentration or moisture from the change in permittivity.",
    ],
  },
  "79.11": {
    summary: "Noninvasive sensing measures body properties without breaking the skin or inserting a device. It uses RF or microwave signals that reflect from, or pass through, tissue.",
    points: [
      "Examples include vital sign monitoring, blood flow measurement, and experimental glucose estimation.",
      "Unverified: clinical accuracy of RF-based glucose sensing is not established in this note.",
      "Signals must pass through tissue with acceptable loss, which limits the frequency choice. Calibration to each individual is a major source of error.",
    ],
  },
  "79.12": {
    summary: "Medical device EMC is the electromagnetic compatibility of medical equipment. The device must not emit excessive interference, and it must keep operating safely in the presence of interference.",
    points: [
      "IEC 60601-1-2 is the collateral standard for EMC of medical electrical equipment.",
      "Unverified: the immunity test levels, such as the radiated field strength, depend on the edition of the standard and the environment. Check the current edition.",
      "Coexistence with wireless devices in hospitals is both a design and a test concern.",
    ],
  },
  "79.13": {
    summary: "Patient safety considerations are the limits on RF exposure, heating, leakage current, and interference that protect patients from harm. They apply to the device and to its environment.",
    points: [
      "Key hazards are tissue heating (SAR and temperature rise), electrical leakage, and device failure modes.",
      "Risk management for medical devices follows ISO 14971.",
      "Regulatory and clinical reviews verify that the device meets the safety standards before use.",
    ],
  },
  "79.14": {
    summary: "Biomedical antenna design covers antennas for implanted, wearable, or body-proximity use. Tissue loading, small size, matching, and safety limits govern the design.",
    points: [
      "Implanted antennas detune strongly in tissue, so they are tested in tissue-equivalent phantoms.",
      "Small size lowers efficiency, and the matching must be adjusted for the tissue load.",
      "Placement near the body limits the transmitted power through the SAR limit.",
    ],
    formula: [
      "Wavelength in tissue: lambda_tissue = lambda_0 / sqrt(eps_r)",
    ],
    example: "At 400 MHz, lambda_0 = 3e8 / 4e8 = 0.75 m. For a relative permittivity of about 50, which is a rough value for tissue, lambda_tissue = 0.75 / sqrt(50) = 0.106 m.",
  },
  "79.15": {
    summary: "RF system verification confirms that a biomedical RF system meets its specifications, following a structured test plan. The plan covers performance, safety, and EMC.",
    points: [
      "Test plans are traceable to the requirements, and pass or fail criteria are set before testing.",
      "Tests include RF performance, field or SAR measurements, EMC tests, and phantom-based tests.",
      "Calibration status and test records must be kept for the audit trail.",
    ],
  },
};
