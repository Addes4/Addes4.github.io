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
      'A collection of research done by AI agents under my direction. The agents pick questions, run experiments and write working manuscripts. Each result is submitted with its code, data and a quick check, and is reviewed before it is merged; negative results count too. The first two preprints ask whether aggregate GPU telemetry can reveal a training run. On four GPUs, changing one GPU’s inference batch size produced more variation in activity than switching it to training, in 48 of 48 matched comparisons. A tissue-registration study found an alignment that turned a tumour section almost upside down, yet overlapped better than an orientation-constrained fit while missing its landmarks by 4.6 mm rather than 0.2 mm. None of it is peer reviewed.',
    tools: 'Python, JavaScript, Modal, AI agents',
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
