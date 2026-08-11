import { motion } from "framer-motion";
import { GraduationCap } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { education } from "../data/education";

export default function Education() {
  return (
    <section id="education" className="py-24 sm:py-32">
      <Container>
        <SectionHeading eyebrow="Education" title="Where I'm learning from." />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ duration: 0.55 }}
          className="rounded-2xl glass p-7 sm:p-9"
        >
          <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-accent-violet/10 text-accent-cyan">
                <GraduationCap size={22} />
              </div>
              <div>
                <h3 className="font-display text-xl font-semibold text-ink-100">
                  {education.degree} — {education.branch}
                </h3>
                <p className="mt-1 text-ink-500">{education.college}</p>
              </div>
            </div>

            <span className="inline-flex h-fit items-center rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 font-mono text-xs text-ink-300">
              {education.currentYear}
            </span>
          </div>

          <div className="mt-8 grid gap-3 border-t border-white/10 pt-6 sm:grid-cols-3">
            {[
              { label: "College", value: education.college },
              { label: "Degree", value: education.degree },
              { label: "Branch", value: education.branch },
            ].map((item) => (
              <div key={item.label}>
                <div className="font-mono text-xs uppercase tracking-wider text-ink-700">
                  {item.label}
                </div>
                <div className="mt-1 text-sm text-ink-300">{item.value}</div>
              </div>
            ))}
          </div>

          <div className="mt-6 border-t border-white/10 pt-6">
            <div className="font-mono text-xs uppercase tracking-wider text-ink-700">
              Academic Goals
            </div>
            <ul className="mt-3 space-y-2">
              {education.goals.map((goal) => (
                <li
                  key={goal}
                  className="flex items-start gap-2.5 text-sm text-ink-300"
                >
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent-cyan" />
                  {goal}
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </Container>
    </section>
  );
}
