import { motion } from "framer-motion";
import { Trophy } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { achievements } from "../data/education";

export default function Achievements() {
  return (
    <section id="achievements" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Achievements & Coding"
          title="Progress on the practice side."
          description="Numbers below are placeholders — drop in your real LeetCode stats and milestones as you hit them."
        />

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((item, i) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl glass p-6 text-center"
            >
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-accent-violet/10 text-accent-cyan">
                <Trophy size={18} />
              </div>
              <div className="mt-4 font-display text-lg font-bold text-gradient break-words">
                {item.value}
              </div>
              <div className="mt-1 text-xs uppercase tracking-wider text-ink-700">
                {item.label}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
