import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { SectionHeader } from "./About";
import { useThemeContext } from "../hooks/useThemeContext";
import { useLang } from "../hooks/useLang";

export default function GithubActivity() {
  const { theme } = useThemeContext();
  const { t } = useLang();
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="github" className="py-24 bg-surface/50 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader label={t.github.title} index="04" inView={inView} />

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <div className="bg-card border border-border overflow-hidden">
            {/* Title bar */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-border bg-surface">
              <div className="flex items-center gap-2">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/70" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
                  <div className="w-3 h-3 rounded-full bg-green-500/70" />
                </div>
                <span className="font-mono text-xs text-muted ml-2">
                  github_activity.sh
                </span>
              </div>
              <a
                href="https://github.com/fahmihfdz"
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-xs text-muted hover:text-gold transition-colors"
              >
                @fahmihfdz ↗
              </a>
            </div>

            {/* Content */}
            <div className="p-6">
              <p className="font-mono text-xs text-green-400 mb-6">
                {"$ git log --all --oneline | wc -l"}
              </p>

              {/* Contribution graph dari GitHub */}
              <div className="overflow-x-auto">
                <img
                  src="https://ghchart.rshah.org/c9a84c/fahmihfdz"
                  alt="GitHub Contribution Chart"
                  loading="lazy"
                  className="w-full min-w-[600px] opacity-80 hover:opacity-100 transition-opacity"
                  style={{
                    filter:
                      theme === "light"
                        ? "invert(1) hue-rotate(180deg)"
                        : "brightness(1.1)",
                  }}
                />
              </div>

              {/* Stats */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <img
                  key={`streak-${theme}`}
                  src={
                    theme === "dark"
                      ? "https://streak-stats.demolab.com?user=fahmihfdz&theme=dark&background=161616&border=2a2a2a&stroke=c9a84c&ring=c9a84c&fire=c9a84c&currStreakLabel=c9a84c&sideLabels=888888&currStreakNum=e8e8e8&sideNums=e8e8e8&dates=888888"
                      : "https://streak-stats.demolab.com?user=fahmihfdz&theme=default&background=ffffff&border=d4d4d4&stroke=c9a84c&ring=c9a84c&fire=c9a84c&currStreakLabel=c9a84c&sideLabels=666666&currStreakNum=1a1a1a&sideNums=1a1a1a&dates=666666"
                  }
                  alt="GitHub Streak"
                  loading="lazy"
                  className="w-full"
                />
                <img
                  key={`langs-${theme}`}
                  src={`https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=fahmihfdz&theme=${theme === "dark" ? "dark" : "default"}`}
                  alt="Top Languages"
                  loading="lazy"
                  className="w-full"
                />
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 pb-6 flex flex-wrap gap-6">
              {[
                { label: "PLATFORM", value: "GitHub" },
                { label: "USERNAME", value: "@fahmihfdz" },
                { label: "STATUS", value: t.github.active },
              ].map((item) => (
                <div key={item.label} className="font-mono text-xs">
                  <span className="text-muted/50">{item.label}: </span>
                  <span
                    className={
                      item.label === "STATUS" ? "text-green-400" : "text-gold"
                    }
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
