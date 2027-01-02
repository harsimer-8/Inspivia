import Link from "next/link";
import PageShell from "@/components/layout/PageShell";
import Slider from "@/components/motion/Slider";

const ROWS = `Projects|2 guided minis|3 required + 1 optional|4 including capstone
Research framework|Topic and framework|Framework, review, methodology|Full development and testing of method
Research paper|Outline only|2–3 page proposal|Structured manuscript draft, 2 feedback rounds
Patent guidance|Basics, 1 search|Search log, prior-art comparison|Patentability exploration, disclosure note
LinkedIn|Full optimisation, 1 review|+ content plan, 2 reviews|+ thought-leadership series, 3 reviews
Resume|Screening, 1 review|Restructure, 2 reviews|3 reviews, role-specific version
Career roadmap|90-day outline|Skill-gap plan and applications|Detailed personalised 90-day plan
Expert webinars|1|2|3
Expert 1:1|1 × 30 min|2 × 30 min|2 × 30 min + 1 × 45 min
Founder 1:1|2 × 15 min|3 × 25 min|6 × 25 min
Assignments|4|8|12
Project reviews|2|4|6
Final presentation|5 min|10 min + mock interview|12 min demo + 8 min research + Q&A
Certificate|Foundation|Project & Career|Research & Innovation`.split("\n").map((r) => r.split("|"));
const PLANS = [
  ["Plan 01: 2 weeks", "Start with a clear foundation.", "A research topic, paper outline and 90-day outline."],
  ["Plan 02: 4 weeks", "Build projects and get career ready.", "A 2–3 page proposal and a skill-gap plan."],
  ["Plan 03: 6 weeks", "Go deeper into research and innovation.", "A manuscript draft, tested method and capstone."],
];

export default function Plans() {
  return (
    <PageShell title="Plans" intro="Choose a 2, 4 or 6 week learning plan.">
      <Slider stack items={PLANS.map(([name, text, outcome], p) => (
        <div key={name} className="space-y-4">
          <h2 className="text-3xl font-serif font-bold">{name}</h2>
          <p>{text}</p>
          <ul className="list-disc pl-5">{[0, 4, 5, 8, 9].map((r) => <li key={r}>{ROWS[r][0]}: {ROWS[r][p + 1]}</li>)}</ul>
          <p><b>You will leave with:</b> {outcome}</p>
          <Link href="/contact" className="inline-block px-6 py-3 rounded-full bg-beige text-forest-green font-bold text-sm hover:-translate-y-1 transition">Apply Now</Link>
        </div>
      ))} />
      <div className="overflow-x-auto mt-16">
        <table className="w-full min-w-[640px] text-sm text-left">
          <thead><tr>{["Feature", "2 weeks", "4 weeks", "6 weeks"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr></thead>
          <tbody>{ROWS.map((r) => <tr key={r[0]} className="border-t border-beige/15">{r.map((c, i) => <td key={i} className="p-3">{c}</td>)}</tr>)}</tbody>
        </table>
      </div>
    </PageShell>
  );
}
