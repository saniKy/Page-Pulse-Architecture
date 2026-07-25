import React, { useEffect, useState } from 'react';
import { AlignLeft, ChevronRight, Hash, Sparkles } from 'lucide-react';

export interface TocItem {
  id: string;
  label: string;
  level?: number;
}

interface TableOfContentsProps {
  items: TocItem[];
  title?: string;
}

export const TableOfContents: React.FC<TableOfContentsProps> = ({
  items,
  title = 'On This Page',
}) => {
  const [activeId, setActiveId] = useState<string>(items[0]?.id || '');

  // Scroll Spy logic with IntersectionObserver
  useEffect(() => {
    if (!items || items.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-80px 0px -60% 0px',
        threshold: 0.1,
      }
    );

    items.forEach((item) => {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [items]);

  const scrollToSection = (id: string) => {
    setActiveId(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90; // account for sticky header offset
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  if (!items || items.length === 0) return null;

  return (
    <aside className="hidden xl:block w-64 shrink-0 sticky top-24 self-start space-y-4 no-print pl-4">
      <div className="p-4 rounded-xl bg-[#090d16] border border-slate-800 shadow-xl space-y-3">
        <div className="flex items-center gap-2 pb-2.5 border-b border-slate-800/80">
          <AlignLeft className="w-4 h-4 text-sky-400" />
          <span className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200">
            {title}
          </span>
        </div>

        <nav className="space-y-1 font-sans text-xs">
          {items.map((item) => {
            const isActive = activeId === item.id;
            return (
              <button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`w-full text-left py-1.5 px-2.5 rounded-lg transition-all flex items-center gap-2 ${
                  item.level === 2 ? 'pl-5' : ''
                } ${
                  isActive
                    ? 'bg-sky-500/15 text-sky-300 font-semibold border-l-2 border-sky-400 shadow-sm'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/50'
                }`}
              >
                <Hash className={`w-3 h-3 shrink-0 ${isActive ? 'text-sky-400' : 'text-slate-600'}`} />
                <span className="truncate">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Quick Digital Heroes Badge */}
        <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-[10px] font-mono text-slate-500">
          <span className="flex items-center gap-1 text-slate-400">
            <Sparkles className="w-3 h-3 text-emerald-400" /> Scroll Spy Active
          </span>
          <span className="text-sky-400 font-bold">Page Pulse</span>
        </div>
      </div>
    </aside>
  );
};
