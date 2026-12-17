import { useRef, useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { Award, Briefcase, ExternalLink, GraduationCap } from 'lucide-react';
import { SectionHeader } from './About';
import { useLang } from '../hooks/useLang';
import {
  certificationEntries,
  educationEntries,
  experienceEntries,
  type ExperienceType,
} from '../data/resume';

type ExperienceFilter = 'all' | ExperienceType;

const filterOptions: ExperienceFilter[] = [
  'all',
  ...Array.from(new Set(experienceEntries.map((item) => item.type))),
];

function TerminalTitleBar({
  filename,
  badge,
}: {
  filename: string;
  badge?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-2 px-4 py-3 border-b border-border bg-surface">
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <div className="w-3 h-3 rounded-full bg-red-500/70" />
          <div className="w-3 h-3 rounded-full bg-yellow-500/70" />
          <div className="w-3 h-3 rounded-full bg-green/70" />
        </div>
        <span className="font-mono text-xs text-muted ml-2">{filename}</span>
      </div>
      {badge && (
        <span className="font-mono text-[10px] px-2 py-0.5 border border-gold/30 text-gold bg-gold/10 tracking-wider">
          {badge}
        </span>
      )}
    </div>
  );
}

export default function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '-100px' });
  const [filter, setFilter] = useState<ExperienceFilter>('all');
  const { t } = useLang();

  const filteredExperiences =
    filter === 'all'
      ? experienceEntries
      : experienceEntries.filter((entry) => entry.type === filter);

  return (
    <section id="experience" className="py-24 bg-surface/50 relative" ref={ref}>
      <div className="max-w-6xl mx-auto px-6">
        <SectionHeader label={t.experience.title} index="02" inView={inView} />

        <div className="mt-16 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Experience Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 bg-card border border-border overflow-hidden"
          >
            <TerminalTitleBar
              filename="experience.log"
              badge={`${filteredExperiences.length}`}
            />

            <div className="p-6">
              {/* Filter & Heading */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                <div className="flex items-center gap-2">
                  <Briefcase size={16} className="text-gold" />
                  <h3 className="font-mono text-sm font-bold text-text tracking-wider">
                    {t.experience.sections.experience}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2">
                  {filterOptions.map((opt) => (
                    <button
                      key={opt}
                      onClick={() => setFilter(opt)}
                      className={`font-mono text-xs px-2.5 py-1 border transition-colors tracking-wider ${
                        filter === opt
                          ? 'border-gold bg-gold/10 text-gold'
                          : 'border-border text-muted hover:border-gold/50 hover:text-text'
                      }`}
                    >
                      {t.experience.filters[opt]}
                    </button>
                  ))}
                </div>
              </div>

              {/* Timeline */}
              {filteredExperiences.length > 0 ? (
                <div className="relative border-l border-gold/30 ml-2 pl-6 space-y-8">
                  <AnimatePresence mode="popLayout">
                    {filteredExperiences.map((entry, idx) => {
                      const localized = t.experience.items[entry.id];
                      return (
                        <motion.article
                          key={entry.id}
                          layout
                          initial={{ opacity: 0, y: 16 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -10 }}
                          transition={{ duration: 0.35, delay: idx * 0.04 }}
                          className="relative group"
                        >
                          {/* Timeline node */}
                          <span
                            className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 border-card ${
                              entry.isCurrent
                                ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                                : 'bg-gold'
                            }`}
                          />

                          {/* Meta badges */}
                          <div className="flex flex-wrap items-center gap-2 mb-1.5">
                            <span className="font-mono text-[10px] px-2 py-0.5 border border-gold/40 text-gold bg-gold/10 uppercase tracking-wider">
                              {t.experience.filters[entry.type]}
                            </span>

                            {entry.isRemote && (
                              <span className="font-mono text-[10px] px-2 py-0.5 border border-sky-600/30 dark:border-cyan/30 text-sky-700 dark:text-cyan bg-sky-500/10 tracking-wider">
                                {t.experience.badges.remote}
                              </span>
                            )}

                            {entry.isCurrent && (
                              <span className="font-mono text-[10px] px-2 py-0.5 border border-emerald-600/30 dark:border-green/30 text-emerald-700 dark:text-green bg-emerald-500/10 tracking-wider">
                                ● {t.experience.badges.current}
                              </span>
                            )}

                            {entry.hasPeriod && localized.period && (
                              <span className="font-mono text-xs text-muted sm:ml-auto">
                                {localized.period}
                              </span>
                            )}
                          </div>

                          <h4 className="font-mono font-bold text-sm text-text group-hover:text-gold transition-colors">
                            {localized.role}
                          </h4>
                          <p className="font-mono text-xs text-gold mt-0.5 mb-2">
                            {entry.organization}
                          </p>
                          <p className="font-mono text-xs text-muted leading-relaxed mb-3">
                            {localized.description}
                          </p>

                          <div className="flex flex-wrap gap-1.5">
                            {entry.tags.map((tag) => (
                              <span
                                key={tag}
                                className="font-mono text-[10px] px-2 py-0.5 border border-border bg-bg/60 text-muted"
                              >
                                {tag}
                              </span>
                            ))}
                          </div>
                        </motion.article>
                      );
                    })}
                  </AnimatePresence>
                </div>
              ) : (
                <p className="font-mono text-xs text-muted py-6 text-center">
                  <span className="text-gold mr-2">&gt;</span>
                  {t.experience.emptyExperience}
                </p>
              )}
            </div>
          </motion.div>

          {/* Right: Education + Certifications */}
          <div className="lg:col-span-5 space-y-8">
            {/* Education */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card border border-border overflow-hidden"
            >
              <TerminalTitleBar
                filename="education.log"
                badge={`${educationEntries.length}`}
              />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <GraduationCap size={16} className="text-gold" />
                  <h3 className="font-mono text-sm font-bold text-text tracking-wider">
                    {t.experience.sections.education}
                  </h3>
                </div>

                <div className="relative border-l border-gold/30 ml-2 pl-6 space-y-6">
                  {educationEntries.map((edu) => {
                    const localized = t.experience.education[edu.id];
                    return (
                      <div key={edu.id} className="relative">
                        <span
                          className={`absolute -left-[31px] top-1.5 w-3 h-3 rounded-full border-2 border-card ${
                            edu.isCurrent
                              ? 'bg-emerald-500 ring-4 ring-emerald-500/20'
                              : 'bg-gold'
                          }`}
                        />

                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                          <span className="font-mono text-xs text-muted">
                            {localized.period}
                          </span>
                          {edu.isCurrent && (
                            <span className="font-mono text-[10px] px-2 py-0.5 border border-emerald-600/30 dark:border-green/30 text-emerald-700 dark:text-green bg-emerald-500/10 tracking-wider">
                              ● {t.experience.badges.current}
                            </span>
                          )}
                        </div>

                        <h4 className="font-mono font-bold text-sm text-text">
                          {edu.institution}
                        </h4>
                        <p className="font-mono text-xs text-gold mt-1">
                          {localized.degree}
                        </p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>

            {/* Certifications */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={inView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
              className="bg-card border border-border overflow-hidden"
            >
              <TerminalTitleBar
                filename="certifications.log"
                badge={`${certificationEntries.length}`}
              />

              <div className="p-6">
                <div className="flex items-center gap-2 mb-6">
                  <Award size={16} className="text-gold" />
                  <h3 className="font-mono text-sm font-bold text-text tracking-wider">
                    {t.experience.sections.certifications}
                  </h3>
                </div>

                {certificationEntries.length > 0 ? (
                  <div className="space-y-4">
                    {certificationEntries.map((cert) => (
                      <div
                        key={cert.id}
                        className="p-4 bg-bg border border-border hover:border-gold/40 transition-colors"
                      >
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <h4 className="font-mono font-bold text-xs text-text">
                              {cert.title}
                            </h4>
                            <p className="font-mono text-xs text-gold mt-1">
                              {cert.issuer}
                            </p>
                            <p className="font-mono text-[11px] text-muted mt-1">
                              {cert.date}
                            </p>
                          </div>
                          {cert.credentialUrl && (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono text-[11px] text-gold hover:underline flex items-center gap-1 flex-shrink-0"
                            >
                              {t.experience.viewCredential}
                              <ExternalLink size={12} />
                            </a>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="p-4 bg-bg border border-dashed border-border font-mono text-xs text-muted leading-relaxed">
                    <span className="text-gold mr-2">$</span>
                    {t.experience.emptyCerts}
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
