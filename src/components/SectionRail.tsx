import { useEffect, useState } from 'react';
import { useLang } from '../hooks/useLang';

export default function SectionRail() {
  const { t } = useLang();
  const [active, setActive] = useState('home');

  const items = [
    { id: 'home', index: '00', label: t.nav.home },
    { id: 'about', index: '01', label: t.nav.about },
    { id: 'experience', index: '02', label: t.nav.experience },
    { id: 'skills', index: '03', label: t.nav.skills },
    { id: 'github', index: '04', label: t.nav.github },
    { id: 'portfolio', index: '05', label: t.nav.portfolio },
    { id: 'contact', index: '06', label: t.nav.contact },
  ];

  useEffect(() => {
    const ids = [
      'home',
      'about',
      'experience',
      'skills',
      'github',
      'portfolio',
      'contact',
    ];
    const onScroll = () => {
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 160) {
          setActive(id);
          break;
        }
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <aside
      aria-label="Section navigation"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
    >
      {items.map((item) => {
        const isActive = active === item.id;
        return (
          <a
            key={item.id}
            href={`#${item.id}`}
            aria-label={item.label}
            className="group flex items-center gap-2.5 py-0.5"
          >
            <span
              className={`font-mono text-[10px] tracking-widest transition-all duration-200 ${
                isActive
                  ? 'opacity-100 text-gold translate-x-0'
                  : 'opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 text-muted'
              }`}
            >
              {item.index} {item.label}
            </span>
            <span
              className={`block transition-all duration-300 ${
                isActive
                  ? 'w-5 h-1.5 bg-gold shadow-[0_0_8px_rgba(201,168,76,0.6)]'
                  : 'w-2 h-1.5 bg-border group-hover:w-4 group-hover:bg-gold/70'
              }`}
            />
          </a>
        );
      })}
    </aside>
  );
}
