import { motion } from "framer-motion";
import { GraduationCap, Compass, Sparkles, Target } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { education } from "../data/education";

const cards = [
  {
    icon: GraduationCap,
    title: "Education",
    body: `${education.degree} in ${education.branch} at ${education.college}.`,
  },
  {
    icon: Compass,
    title: "Interests",
    body: "Problem solving, web development, and figuring out how things work under the hood.",
  },
  {
    icon: Sparkles,
    title: "Currently Learning",
    body: "DSA, React, React Native, full-stack development, and GATE CSE fundamentals.",
  },
  {
    icon: Target,
    title: "Career Goal",
    body: "[YOUR CAREER GOAL — e.g. becoming a full-stack software engineer.]",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="About Me"
          title="A student developer, learning in public."
          description="Still early in the journey — currently balancing an EEE degree with a growing focus on software development, problem solving, and building things that work."
        />

        <div className="grid gap-5 sm:grid-cols-2">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="group rounded-2xl glass p-6 transition-all duration-300 hover:border-accent-violet/40 hover:-translate-y-1"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent-violet/10 text-accent-cyan">
                <card.icon size={20} />
              </div>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink-100">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-500">
                {card.body}
              </p>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
