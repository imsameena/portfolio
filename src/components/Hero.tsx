import { lazy, Suspense } from "react";
import { motion } from "framer-motion";
import { ArrowDown, Mail, User } from "lucide-react";
import Button from "./ui/Button";
import Container from "./ui/Container";

// Three.js is heavy — keep it out of the main bundle until the hero mounts.
const HeroScene = lazy(() => import("./three/HeroScene"));

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-20"
    >
      <div className="absolute inset-0 bg-grid-glow" />
      <div className="absolute inset-0 -z-10 opacity-90">
        <Suspense fallback={null}>
          <HeroScene />
        </Suspense>
      </div>

      <Container className="relative grid items-center gap-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl"
        >
          <span className="inline-flex items-center gap-2 rounded-full glass px-4 py-1.5 font-mono text-xs text-ink-300">
            <span className="h-1.5 w-1.5 rounded-full bg-accent-emerald animate-pulse" />
            Open to opportunities
          </span>

          <h1 className="mt-6 font-display text-4xl sm:text-6xl font-bold leading-[1.08] text-ink-100 text-balance">
            Hi, I'm <span className="text-gradient">Shaik Sameena</span>
          </h1>

          <p className="mt-6 max-w-xl text-lg text-ink-500 leading-relaxed">
            B.Tech EEE student building real-world projects with C++, JavaScript,
            and React — while sharpening my Data Structures &amp; Algorithms and
            preparing for GATE CSE on the side.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Button as="a" href="#contact" variant="primary">
              <Mail size={16} /> Contact Me
            </Button>
            <Button as="a" href="#about" variant="secondary">
              <User size={16} /> About Me
            </Button>
          </div>
        </motion.div>
      </Container>

      <a
        href="#about"
        aria-label="Scroll to About section"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-ink-700 hover:text-ink-300 transition-colors animate-float"
      >
        <ArrowDown size={22} />
      </a>
    </section>
  );
}
