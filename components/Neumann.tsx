import { Ref, Row, Subsection } from '@/components/paper'

// Every number here is from the project's saved results: github.com/Addes4/Neumann (README, "Start here").
const results = [
  { cheat: 'Compress the state', gpus: 'H100', outcome: 'Caught, 1.5× too slow' },
  { cheat: 'Rebuild the mask on demand', gpus: 'H100', outcome: 'Caught, 1.8× too slow' },
  { cheat: 'Keep part in host RAM', gpus: '10 GPUs', outcome: '1–3% hides' },
  { cheat: 'Borrow from a neighbour GPU', gpus: '22 GPU pairs', outcome: 'About 20% hides', best: true },
  { cheat: 'Reuse its copy, then a mask per GPU', gpus: 'H200 pair', outcome: '13.5% → 0.9% hides' },
]

export default function Neumann() {
  return (
    <Subsection n="2.2" title="Neumann">
      <Row note="We found no published timings of this check on real hardware.">
        <p>
          At the Norrsken Fixathon in December 2026, our team of four entered the AI safety track.
          If countries agree to limit AI, someone has to check what data-centre GPUs hold without
          going inside. The leading proposal is a remote memory challenge: a verifier sends a
          random question about the data a GPU claims to hold, with a deadline of a few
          milliseconds, and only a GPU that really keeps that data in fast memory can answer in
          time.
          <Ref />
        </p>
      </Row>

      <Row>
        <p>
          Our project, <a href="https://github.com/Addes4/Neumann">Neumann</a>, is a benchmark that
          attacks this check on real NVIDIA GPUs (T4, H100, H200 and B200). We built an honest
          prover and every cheat we could think of: compressing the data, moving part of it to host
          memory, rebuilding the check’s protective mask on demand, and borrowing memory from a
          neighbouring GPU. Every cheat had to return exactly the honest answer, so only its speed
          could give it away. In under 24 hours we measured 10 GPUs and 22 GPU pairs (Table 2).
        </p>
      </Row>

      <Row note="Our advice to verifiers: measure each machine’s limit, neighbouring GPUs included, keep the deadline tight, and spot-check above the limit, where one wrong answer is proof.">
        <p>
          The check mostly holds. Compression and mask rebuilding are caught, and only{' '}
          <span style={{ whiteSpace: 'nowrap' }}>1–3%</span> of the state can hide in host RAM. The
          largest leak was a neighbouring GPU: over the fast link between them, it could serve
          about a fifth of an H200’s state in time, even with both GPUs challenged at once. We then
          tested a fix for the case where the neighbour reuses its own copy of the data. Giving
          each GPU its own mask and challenging all of them at once cut what one H200 pair let
          through from 13.5% to 0.9%, about the size of the host-RAM leak. It shrinks the hole; it
          does not seal it.
          <Ref />
        </p>
      </Row>

      <Row>
        <div className="table-wrap">
          <table className="records">
            <caption>
              <b>Table 2.</b> How much of its state a cheating GPU can hide and still answer in
              time, with the deadline 0.05 ms above the slowest honest answers. In the neighbour
              rows both GPUs are challenged at once. In row 4 the neighbour stores the borrowed
              data in spare memory (H200; H100 pairs let 8–10% through). Row 5 is a separate
              H200 pair where the neighbour reuses its own copy: one shared mask, then a mask per
              GPU.
            </caption>
            <thead>
              <tr>
                <th scope="col">Cheat</th>
                <th scope="col">Measured on</th>
                <th scope="col">Outcome</th>
              </tr>
            </thead>
            <tbody>
              {results.map((r) => (
                <tr key={r.cheat}>
                  <td>{r.cheat}</td>
                  <td>{r.gpus}</td>
                  <td className={r.best ? 'best' : undefined}>{r.outcome}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Row>
    </Subsection>
  )
}
