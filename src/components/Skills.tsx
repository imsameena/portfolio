import { motion } from "framer-motion";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import Badge from "./ui/Badge";
import { skillCategories } from "../data/skills";

export default function Skills() {
  return (
    <section id="skills" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Skills"
          title="What I work with."
          description="A growing toolkit, organized by where I use it."
        />

        <div className="grid gap-5 lg:grid-cols-2">
          {skillCategories.map((cat, i) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="rounded-2xl glass p-6 sm:p-7"
            >
              <div className="flex items-baseline justify-between gap-3">
                <h3 className="font-display text-lg font-semibold text-ink-100">
                  {cat.category}
                </h3>
                <span className="font-mono text-xs text-ink-700">
                  {cat.skills.length} skills
                </span>
              </div>
              <p className="mt-1 text-sm text-ink-500">{cat.blurb}</p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {cat.skills.map((skill) => (
                  <Badge key={skill}>{skill}</Badge>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
