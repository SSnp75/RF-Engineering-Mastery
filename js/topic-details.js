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
};
