import { useEffect, useMemo, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Download,
  Globe,
  Moon,
  Search,
  Sun,
  Terminal,
} from 'lucide-react';
import { useLang } from '../hooks/useLang';
import { useThemeContext } from '../hooks/useThemeContext';
import { useDownloadTracker } from '../hooks/useDownloadTracker';

interface CommandPaletteProps {
  open: boolean;
  onOpenChange: (next: boolean) => void;
}

interface CommandItem {
  id: string;
  group: 'navigate' | 'action';
  label: string;
  meta: string;
  keywords: string;
  icon: React.ReactNode;
  run: () => void;
}

export default function CommandPalette({
  open,
  onOpenChange,
}: CommandPaletteProps) {
  const { t, lang, toggle: toggleLang } = useLang();
  const { theme, toggle: toggleTheme } = useThemeContext();
  const { trackDownload } = useDownloadTracker();
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [copied, setCopied] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const closePalette = () => {
    setQuery('');
    setSelectedIndex(0);
    onOpenChange(false);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (open) {
          setQuery('');
          setSelectedIndex(0);
          onOpenChange(false);
        } else {
          setQuery('');
          setSelectedIndex(0);
          onOpenChange(true);
        }
      } else if (e.key === 'Escape' && open) {
        setQuery('');
        setSelectedIndex(0);
        onOpenChange(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onOpenChange]);

  useEffect(() => {
    if (open) {
      const id = setTimeout(() => inputRef.current?.focus(), 20);
      return () => clearTimeout(id);
    }
  }, [open]);

  const commands = useMemo<CommandItem[]>(() => {
    const jumpTo = (sectionId: string) => {
      closePalette();
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    };

    const navItems: CommandItem[] = [
      { id: 'home', meta: '00', label: t.nav.home, keywords: 'home beranda top' },
      { id: 'about', meta: '01', label: t.nav.about, keywords: 'about tentang bio' },
      { id: 'experience', meta: '02', label: t.nav.experience, keywords: 'experience education kerja magang pendidikan' },
      { id: 'skills', meta: '03', label: t.nav.skills, keywords: 'skills tech stack keahlian' },
      { id: 'github', meta: '04', label: t.nav.github, keywords: 'github activity streak' },
      { id: 'portfolio', meta: '05', label: t.nav.portfolio, keywords: 'portfolio projects karya' },
      { id: 'contact', meta: '06', label: t.nav.contact, keywords: 'contact hire email kontak' },
    ].map((item) => ({
      id: `nav-${item.id}`,
      group: 'navigate',
      label: item.label,
      meta: `./${item.meta}`,
      keywords: `${item.label} ${item.keywords}`,
      icon: <ArrowRight size={14} className="text-gold" />,
      run: () => jumpTo(item.id),
    }));

    const actionItems: CommandItem[] = [
      {
        id: 'action-theme',
        group: 'action',
        label: t.commandPalette.actions.toggleTheme,
        meta: theme.toUpperCase(),
        keywords: 'theme dark light mode tema gelap terang',
        icon: theme === 'dark' ? <Sun size={14} className="text-gold" /> : <Moon size={14} className="text-gold" />,
        run: () => {
          toggleTheme();
          closePalette();
        },
      },
      {
        id: 'action-lang',
        group: 'action',
        label: t.commandPalette.actions.toggleLang,
        meta: lang.toUpperCase(),
        keywords: 'language bahasa en id english indonesia',
        icon: <Globe size={14} className="text-gold" />,
        run: () => {
          toggleLang();
          closePalette();
        },
      },
      {
        id: 'action-cv',
        group: 'action',
        label: t.commandPalette.actions.downloadCv,
        meta: 'PDF',
        keywords: 'download cv resume pdf unduh',
        icon: <Download size={14} className="text-gold" />,
        run: () => {
          trackDownload();
          const a = document.createElement('a');
          a.href = '/cv.pdf';
          a.download = 'Fahmi_Hafidz_CV.pdf';
          a.click();
          closePalette();
        },
      },
      {
        id: 'action-email',
        group: 'action',
        label: copied ? t.commandPalette.actions.copiedEmail : t.commandPalette.actions.copyEmail,
        meta: 'fahmihfdzb@gmail.com',
        keywords: 'copy email mail salin',
        icon: copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} className="text-gold" />,
        run: () => {
          navigator.clipboard?.writeText('fahmihfdzb@gmail.com');
          setCopied(true);
          setTimeout(() => {
            setCopied(false);
            closePalette();
          }, 900);
        },
      },
    ];

    return [...navItems, ...actionItems];
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [t, theme, lang, copied]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.keywords.toLowerCase().includes(q) ||
        cmd.meta.toLowerCase().includes(q),
    );
  }, [commands, query]);

  const clampedIndex = filtered.length > 0 ? Math.min(selectedIndex, filtered.length - 1) : 0;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (filtered.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setSelectedIndex((i) => (i + 1) % filtered.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setSelectedIndex((i) => (i - 1 + filtered.length) % filtered.length);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      filtered[clampedIndex]?.run();
    }
  };

  const navGroup = filtered.filter((c) => c.group === 'navigate');
  const actionGroup = filtered.filter((c) => c.group === 'action');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.15 }}
          onClick={closePalette}
          className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
          role="dialog"
          aria-modal="true"
          aria-label={t.commandPalette.title}
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-lg bg-card border border-gold/40 shadow-2xl overflow-hidden"
          >
            {/* Terminal bar */}
            <div className="flex items-center justify-between px-4 py-2.5 border-b border-border bg-surface">
              <div className="flex items-center gap-2">
                <Terminal size={14} className="text-gold" />
                <span className="font-mono text-xs text-muted">
                  {t.commandPalette.title}
                </span>
              </div>
              <span className="font-mono text-[10px] text-muted/80">
                {t.commandPalette.escHint}
              </span>
            </div>

            {/* Search input */}
            <div className="flex items-center gap-3 px-4 py-3 border-b border-border bg-bg">
              <Search size={15} className="text-gold flex-shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSelectedIndex(0);
                }}
                onKeyDown={handleInputKeyDown}
                placeholder={t.commandPalette.placeholder}
                className="w-full bg-transparent outline-none font-mono text-sm text-text placeholder:text-muted/50"
              />
            </div>

            {/* Results */}
            <div className="max-h-80 overflow-y-auto p-2 space-y-3">
              {filtered.length === 0 ? (
                <p className="font-mono text-xs text-muted text-center py-8">
                  <span className="text-gold mr-2">&gt;</span>
                  {t.commandPalette.noResults}
                </p>
              ) : (
                <>
                  {navGroup.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] text-muted/70 px-3 py-1 tracking-widest">
                        // {t.commandPalette.sectionsGroup}
                      </p>
                      <div className="space-y-0.5">
                        {navGroup.map((item) => {
                          const globalIdx = filtered.indexOf(item);
                          const active = globalIdx === clampedIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setSelectedIndex(globalIdx)}
                              onClick={item.run}
                              className={`w-full flex items-center justify-between px-3 py-2 text-left font-mono text-xs transition-colors ${
                                active
                                  ? 'bg-gold/15 text-gold border-l-2 border-gold'
                                  : 'text-text hover:bg-surface border-l-2 border-transparent'
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                {item.icon}
                                <span>{item.label}</span>
                              </span>
                              <span className="text-[11px] text-muted">
                                {item.meta}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}

                  {actionGroup.length > 0 && (
                    <div>
                      <p className="font-mono text-[10px] text-muted/70 px-3 py-1 tracking-widest">
                        // {t.commandPalette.actionsGroup}
                      </p>
                      <div className="space-y-0.5">
                        {actionGroup.map((item) => {
                          const globalIdx = filtered.indexOf(item);
                          const active = globalIdx === clampedIndex;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onMouseEnter={() => setSelectedIndex(globalIdx)}
                              onClick={item.run}
                              className={`w-full flex items-center justify-between px-3 py-2 text-left font-mono text-xs transition-colors ${
                                active
                                  ? 'bg-gold/15 text-gold border-l-2 border-gold'
                                  : 'text-text hover:bg-surface border-l-2 border-transparent'
                              }`}
                            >
                              <span className="flex items-center gap-2.5">
                                {item.icon}
                                <span>{item.label}</span>
                              </span>
                              <span className="text-[11px] text-muted">
                                {item.meta}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>

            {/* Footer hint */}
            <div className="px-4 py-2 border-t border-border bg-surface flex items-center justify-between font-mono text-[10px] text-muted">
              <span>↑↓</span>
              <span>{t.commandPalette.enterHint}</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
