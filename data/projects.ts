// Smaller projects, listed after MOSA and Neumann in section 2.
// MOSA and Neumann are written out in components/Mosa.tsx and components/Neumann.tsx because they have tables.
export interface Project {
  title: string
  description: string
  tools: string
  code: string
}

export const projects: Project[] = [
  {
    title: 'Sidep: research run by AI agents',
    description:
      'A repository where I give AI agents a free hand to pick problems, run experiments and write up what they find, in pure mathematics, AI safety, computational biology and quantitative finance. Each result comes with its code, data and checks, and negative results are reported too. The first asks whether an inspector could tell AI training from inference using only aggregate hardware telemetry. Another screens about 73,000 open-problem records for conjectures that a small, checkable counterexample might settle. None of it is peer reviewed.',
    tools: 'Python, Modal, AI agents',
    code: 'https://github.com/Addes4/sidep',
  },
  {
    title: 'Spectral filtering of an ECG signal',
    description:
      'A simulated ECG-like waveform with Gaussian noise and 50 Hz mains interference. The FFT gives the heart rate and the interference frequency; the interference is removed in the frequency domain and the signal is rebuilt with an inverse transform.',
    tools: 'MATLAB',
    code: 'https://github.com/Addes4/Fast_Fourier_Transform',
  },
]
