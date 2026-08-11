import { Mail } from "lucide-react";
import Container from "./ui/Container";
import { GithubIcon, LinkedinIcon } from "./ui/icons";
import { profile } from "../data/links";

const socials = [
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail },
  { label: "LinkedIn", href: profile.linkedin, icon: LinkedinIcon },
  { label: "GitHub", href: profile.github, icon: GithubIcon },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 py-10">
      <Container className="flex flex-col items-center gap-6 sm:flex-row sm:justify-between">
        <span className="font-display text-base font-semibold text-ink-100">
          {profile.name}
        </span>

        <div className="flex items-center gap-3">
          {socials.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.href.startsWith("http") ? "_blank" : undefined}
              rel="noreferrer"
              aria-label={social.label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-ink-500 transition-colors duration-200 hover:border-accent-cyan/50 hover:text-ink-100"
            >
              <social.icon size={17} />
            </a>
          ))}
        </div>

        <p className="text-sm text-ink-700">
          © {year} {profile.name}. All rights reserved.
        </p>
      </Container>
    </footer>
  );
}
