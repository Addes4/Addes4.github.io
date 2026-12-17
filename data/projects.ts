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
    title: 'Conjecture Lab: mathematics by AI agents',
    description:
      'Mathematics done by AI agents under my direction. The agents pick open questions, search for counterexamples and write working papers, and the main results are proved in Lean. Each result is submitted with its code and a quick check, and is reviewed before it is merged. So far there are two papers. The first answers a question by Robert Israel on the OEIS: 1,824,795 is the smallest odd abundant number whose distinct proper divisors cannot add up to the number just below it, although they can add up to the number itself. It is the first of an infinite family, 945p for every prime p above 1921. The second refutes a recent conjecture on graph colourings with a 13-vertex graph, on which a quota allows four or six positive vertices but not five. Lean also proves that no smaller graph of maximum degree at most five works. Neither paper is peer reviewed.',
    tools: 'Lean, Python, C++, Modal, AI agents',
    code: 'https://github.com/Addes4/conjecture-lab',
  },
]
