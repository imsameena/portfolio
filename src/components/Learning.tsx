import { motion } from "framer-motion";
import { BookOpen } from "lucide-react";
import Container from "./ui/Container";
import SectionHeading from "./ui/SectionHeading";
import { currentlyLearning } from "../data/education";

export default function Learning() {
  return (
    <section id="learning" className="py-24 sm:py-32">
      <Container>
        <SectionHeading
          eyebrow="Currently Learning"
          title="What I'm focused on right now."
          description="Continuously improving in these areas, day by day."
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {currentlyLearning.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="flex items-start gap-4 rounded-2xl glass p-6 transition-all duration-300 hover:border-accent-cyan/40"
            >
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent-cyan/10 text-accent-cyan">
                <BookOpen size={18} />
              </div>
              <div>
                <h3 className="font-display font-semibold text-ink-100">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-ink-500">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </Container>
    </section>
  );
}
