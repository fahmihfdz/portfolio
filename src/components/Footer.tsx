import { Terminal, GitBranch, Link } from "lucide-react";
import { useLang } from "../hooks/useLang";
import InstagramIcon from "./InstagramIcon";

const socials = [
  { icon: GitBranch, href: "https://github.com/fahmihfdz" },
  { icon: Link, href: "https://www.linkedin.com/in/fahmi-hafidz-10610b386" },
  { icon: InstagramIcon, href: "https://www.instagram.com/fahmihfdz_/" },
];

export default function Footer() {
  const { t } = useLang();
  const navLinks = [
    { label: t.nav.home, href: "home" },
    { label: t.nav.about, href: "about" },
    { label: t.nav.experience, href: "experience" },
    { label: t.nav.skills, href: "skills" },
    { label: t.nav.github, href: "github" },
    { label: t.nav.portfolio, href: "portfolio" },
    { label: t.nav.contact, href: "contact" },
  ];

  return (
    <footer className="border-t border-border bg-surface/30 py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <Terminal size={16} className="text-gold" />
          <span className="font-mono text-sm font-bold text-gold tracking-widest">
            MFH
          </span>
        </div>

        {/* Nav */}
        <ul className="flex flex-wrap items-center gap-6">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={`#${link.href}`}
                className="font-mono text-xs text-muted hover:text-gold transition-colors tracking-wider"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* Socials */}
        <div className="flex items-center gap-4">
          {socials.map((s, i) => (
            <a
              key={i}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted hover:text-gold transition-colors"
            >
              <s.icon size={14} />
            </a>
          ))}
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 mt-6 pt-6 border-t border-border/50 flex flex-col md:flex-row items-center justify-between gap-2">
        <span className="font-mono text-xs text-muted/50">
          {t.footer.rights}
        </span>
        <span className="font-mono text-xs text-muted/50">
          fahmihfdzb@gmail.com
        </span>
      </div>
    </footer>
  );
}
