import React, { useState } from 'react';
import { NavSectionId } from '../types';
import {
  Search,
  Menu,
  Activity,
  ShieldCheck,
  Home,
  Network,
  Cpu,
  AlertTriangle,
  RotateCcw,
  Code2,
  Server,
  Info,
  Printer,
  Moon,
  Sun,
  Sparkles,
} from 'lucide-react';

interface NavbarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  onOpenSearch: () => void;
  onToggleMobileSidebar: () => void;
}

const NAV_ITEMS: {
  id: NavSectionId;
  label: string;
  shortLabel: string;
  icon: React.FC<{ className?: string }>;
  badge?: string;
}[] = [
  { id: 'home', label: 'System Overview', shortLabel: 'Overview', icon: Home },
  { id: 'architecture', label: 'Architecture Document', shortLabel: 'Architecture', icon: Network },
  { id: 'tech-decisions', label: 'Tech Decisions (TDR)', shortLabel: 'TDR Records', icon: Cpu, badge: '12 TDRs' },
  { id: 'failure-analysis', label: 'Failure Analysis', shortLabel: 'Failures', icon: AlertTriangle, badge: 'Chaos' },
  { id: 'observability', label: 'Observability & Metrics', shortLabel: 'Observability', icon: Activity },
  { id: 'rollback', label: 'Rollback Protocol', shortLabel: 'Rollback', icon: RotateCcw },
  { id: 'api-overview', label: 'API Specification', shortLabel: 'API Spec', icon: Code2 },
  { id: 'deployment', label: 'Deployment & IaC', shortLabel: 'Deployment', icon: Server },
  { id: 'about', label: 'About Page Pulse', shortLabel: 'About', icon: Info },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  onNavigate,
  onOpenSearch,
  onToggleMobileSidebar,
}) => {
  const [theme, setTheme] = useState<'midnight' | 'slate'>('midnight');

  const toggleTheme = () => {
    const nextTheme = theme === 'midnight' ? 'slate' : 'midnight';
    setTheme(nextTheme);
    if (nextTheme === 'slate') {
      document.documentElement.classList.add('slate-theme');
    } else {
      document.documentElement.classList.remove('slate-theme');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#070a11]/90 backdrop-blur-md border-b border-slate-800/90 shadow-xl no-print">
      {/* Top Primary Header Bar */}
      <div className="flex h-16 items-center justify-between px-4 sm:px-6 max-w-7xl mx-auto gap-3">
        {/* Left: Mobile Trigger + Brand Logo */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={onToggleMobileSidebar}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 lg:hidden transition-colors"
            aria-label="Toggle Navigation Drawer"
          >
            <Menu className="w-5 h-5" />
          </button>

          <button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2.5 text-left group"
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-emerald-500 p-0.5 shadow-lg shadow-sky-500/20 group-hover:scale-105 transition-transform">
              <div className="w-full h-full bg-[#090d16] rounded-[9px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-sky-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold tracking-tight text-white text-base font-sans">
                  Page Pulse
                </span>
                <span className="hidden sm:inline-block px-2 py-0.5 text-[10px] font-mono font-bold rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20">
                  v2.4.0-prod
                </span>
              </div>
              <p className="text-[10px] text-slate-400 hidden sm:block font-mono">
                Production URL Audit Architecture
              </p>
            </div>
          </button>
        </div>

        {/* Center SLA Badge */}
        <div className="hidden xl:flex items-center gap-3 px-3.5 py-1.5 rounded-full bg-slate-900/90 border border-slate-800/80 text-xs shadow-inner">
          <span className="flex items-center gap-1.5 text-emerald-400 font-bold font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            SLA 99.99% Operational
          </span>
          <span className="text-slate-700">|</span>
          <span className="text-slate-400 font-mono text-[11px]">10k Audits/Day</span>
          <span className="text-slate-700">|</span>
          <span className="text-slate-400 font-mono text-[11px]">Burst 500 RPS</span>
        </div>

        {/* Right Action Tools: Search, Theme, Print, Digital Heroes */}
        <div className="flex items-center gap-2 shrink-0">
          {/* Quick Search trigger */}
          <button
            onClick={onOpenSearch}
            className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-slate-800 text-slate-400 hover:text-slate-200 border border-slate-800 transition-all text-xs w-32 sm:w-48 shadow-sm"
          >
            <Search className="w-3.5 h-3.5 text-sky-400 shrink-0" />
            <span className="flex-1 text-left truncate">Search docs...</span>
            <kbd className="hidden sm:inline-flex items-center gap-0.5 px-1.5 py-0.5 text-[9px] font-mono bg-slate-800 text-slate-400 rounded border border-slate-700">
              ⌘K
            </kbd>
          </button>

          {/* Print Button */}
          <button
            onClick={handlePrint}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800 transition-colors hidden sm:flex items-center justify-center"
            title="Print or Export Documentation as PDF"
          >
            <Printer className="w-4 h-4" />
          </button>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-slate-400 hover:text-slate-100 hover:bg-slate-800/80 border border-slate-800 transition-colors"
            title="Toggle Visual Mode"
          >
            {theme === 'midnight' ? (
              <Moon className="w-4 h-4 text-sky-400" />
            ) : (
              <Sun className="w-4 h-4 text-amber-400" />
            )}
          </button>

          {/* Digital Heroes Credit Link */}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 border border-sky-500/30 text-xs font-bold transition-all shadow-sm"
          >
            <ShieldCheck className="w-3.5 h-3.5" />
            <span>Digital Heroes</span>
          </a>
        </div>
      </div>

      {/* Top Secondary Sub-Navbar (Horizontal Navigation Bar) */}
      <div className="border-t border-slate-800/80 bg-[#080c15]/90 backdrop-blur-md overflow-x-auto no-scrollbar py-2 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex items-center gap-1.5 min-w-max">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-xs font-medium font-sans transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/40 shadow-md shadow-sky-500/10'
                    : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-400' : 'text-slate-400'}`} />
                <span>{item.label}</span>
                {item.badge && (
                  <span
                    className={`text-[9px] font-mono px-1.5 py-0.2 rounded font-bold ${
                      item.badge === 'Chaos'
                        ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                        : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>
    </header>
  );
};
