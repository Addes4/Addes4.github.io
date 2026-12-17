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
    title: 'Conjecture Lab: research run by AI agents',
    description:
      'A collection of research done by AI agents under my direction. The agents pick questions, run experiments and write working manuscripts. Each result is submitted with its code, data and a quick check, and is reviewed before it is merged; negative results count too. So far there are six preprints in five areas. Two settle open questions in mathematics, with proofs checked in Lean. One answers a question by Robert Israel on the OEIS: 1,824,795 is the smallest odd abundant number whose distinct proper divisors cannot add up to the number just below it, although they can add up to the number itself. The other refutes a recent conjecture on graph colourings with a 13-vertex graph, on which a quota allows four or six positive vertices but not five. On four GPUs, changing one GPU’s inference batch size produced more variation in activity than switching it to training, in 48 of 48 matched comparisons, so a telemetry-based detector can be misled. In prediction markets, prices of related contracts helped predict which side of a quote trades would reach, but whether a market maker gains by withdrawing quotes remained inconclusive. For tissue sections, local molecular patterns recovered the orientation to within 10° of a visual estimate in 107 of 112 simulated cuts across eight tumours. None of it is peer reviewed.',
    tools: 'Python, Lean, JavaScript, Modal, AI agents',
    code: 'https://github.com/Addes4/conjecture-lab',
  },
]
