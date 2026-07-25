import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { NavSectionId } from '../types';
import { NAVIGATION_CATEGORIES } from '../data/docContent';
import {
  Home,
  Network,
  Cpu,
  AlertTriangle,
  Activity,
  RotateCcw,
  Code2,
  Server,
  Info,
  ChevronRight,
  Sparkles,
  ChevronLeft,
  ShieldCheck,
  Zap,
} from 'lucide-react';

interface SidebarProps {
  activeSection: NavSectionId;
  onNavigate: (sectionId: NavSectionId) => void;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  isCollapsedDesktop?: boolean;
  onToggleCollapseDesktop?: () => void;
}

const ICON_MAP: Record<string, React.FC<{ className?: string }>> = {
  Home,
  Network,
  Cpu,
  AlertTriangle,
  Activity,
  RotateCcw,
  Code2,
  Server,
  Info,
};

export const Sidebar: React.FC<SidebarProps> = ({
  activeSection,
  onNavigate,
  isOpenMobile,
  onCloseMobile,
  isCollapsedDesktop = false,
  onToggleCollapseDesktop,
}) => {
  const [collapsed, setCollapsed] = useState(isCollapsedDesktop);

  const toggleDesktop = () => {
    setCollapsed(!collapsed);
    if (onToggleCollapseDesktop) onToggleCollapseDesktop();
  };

  const renderIcon = (iconName?: string) => {
    if (!iconName || !ICON_MAP[iconName]) return <Home className="w-4 h-4" />;
    const IconComponent = ICON_MAP[iconName];
    return <IconComponent className="w-4 h-4" />;
  };

  const renderContent = (isMini: boolean) => (
    <div className="flex flex-col h-full py-4 px-2.5 overflow-y-auto no-scrollbar font-sans select-none">
      {/* Top Banner Card (Expanded only) */}
      {!isMini ? (
        <div className="mb-5 p-3.5 rounded-xl bg-gradient-to-b from-slate-900 via-slate-900 to-[#0d1322] border border-slate-800 shadow-md">
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-sky-400" />
              <span className="text-[11px] font-bold text-slate-200 uppercase tracking-wider font-mono">
                Audit Standard
              </span>
            </div>
            <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 font-bold">
              Prod
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-relaxed font-sans">
            10k audits/day | 500 RPS Bursts | p95 &lt; 850ms ACK.
          </p>
        </div>
      ) : (
        <div className="mb-4 flex justify-center">
          <div className="w-8 h-8 rounded-lg bg-sky-500/10 border border-sky-500/30 flex items-center justify-center">
            <Zap className="w-4 h-4 text-sky-400" />
          </div>
        </div>
      )}

      {/* Navigation Sections */}
      <nav className="space-y-5 flex-1">
        {NAVIGATION_CATEGORIES.map((cat, catIdx) => (
          <div key={catIdx}>
            {!isMini && (
              <h3 className="px-2 mb-2 text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider">
                {cat.title}
              </h3>
            )}
            <ul className="space-y-1">
              {cat.items.map((item) => {
                const isActive = activeSection === item.sectionId;
                return (
                  <li key={item.id}>
                    <button
                      onClick={() => {
                        onNavigate(item.sectionId);
                        onCloseMobile();
                      }}
                      title={item.title}
                      className={`w-full flex items-center ${
                        isMini ? 'justify-center p-2.5' : 'justify-between px-2.5 py-2'
                      } rounded-xl text-left text-xs font-medium transition-all group relative ${
                        isActive
                          ? 'bg-sky-500/20 text-sky-300 font-semibold border border-sky-500/40 shadow-md shadow-sky-500/10'
                          : 'text-slate-400 hover:text-slate-100 hover:bg-slate-800/60 border border-transparent'
                      }`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`p-1.5 rounded-lg transition-colors ${
                            isActive
                              ? 'text-sky-400 bg-sky-500/20'
                              : 'text-slate-400 group-hover:text-slate-200 group-hover:bg-slate-800'
                          }`}
                        >
                          {renderIcon(item.iconName)}
                        </span>
                        {!isMini && (
                          <div className="truncate">
                            <div className="truncate text-slate-200 group-hover:text-white font-medium text-xs">
                              {item.title}
                            </div>
                            {item.subTitle && (
                              <p className="text-[10px] text-slate-400 truncate font-mono">
                                {item.subTitle}
                              </p>
                            )}
                          </div>
                        )}
                      </div>

                      {!isMini && (
                        <div className="flex items-center gap-1 shrink-0">
                          {item.badge && (
                            <span
                              className={`text-[9px] font-mono px-1.5 py-0.5 rounded font-bold ${
                                item.badge === 'Critical'
                                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                                  : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                              }`}
                            >
                              {item.badge}
                            </span>
                          )}
                          <ChevronRight
                            className={`w-3.5 h-3.5 transition-transform ${
                              isActive
                                ? 'text-sky-400 translate-x-0.5'
                                : 'text-slate-600 group-hover:text-slate-400'
                            }`}
                          />
                        </div>
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </nav>

      {/* Footer SLA Widget */}
      {!isMini ? (
        <div className="mt-4 p-3 rounded-xl bg-slate-950 border border-slate-800 text-[11px] font-mono text-slate-400 space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-slate-300 font-semibold text-[10px]">SLA Operational</span>
            <span className="text-emerald-400 font-bold">99.99%</span>
          </div>
          <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full w-[99.99%]" />
          </div>
          <div className="flex items-center justify-between pt-1 text-[10px] text-slate-400 border-t border-slate-900">
            <span>Digital Heroes</span>
            <span className="text-sky-400">Verified</span>
          </div>
        </div>
      ) : (
        <div className="mt-4 flex justify-center">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" title="SLA 99.99%" />
        </div>
      )}
    </div>
  );

  return (
    <>
      {/* Desktop Animated Sidebar Container */}
      <motion.aside
        animate={{ width: collapsed ? 68 : 260 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="hidden lg:flex flex-col sticky top-16 h-[calc(100vh-4rem)] bg-[#090d16] border-r border-slate-800/90 shrink-0 z-20 no-print"
      >
        {/* Toggle Collapse Button Header */}
        <div className="flex items-center justify-between px-3 py-2 border-b border-slate-800/80 bg-[#070a11]/60">
          {!collapsed && (
            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 px-1">
              Navigation
            </span>
          )}
          <button
            onClick={toggleDesktop}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors mx-auto"
            title={collapsed ? 'Expand Sidebar' : 'Collapse Sidebar'}
          >
            <ChevronLeft
              className={`w-4 h-4 transition-transform ${collapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {renderContent(collapsed)}
      </motion.aside>

      {/* Mobile Drawer Overlay */}
      <AnimatePresence>
        {isOpenMobile && (
          <div className="fixed inset-0 z-50 lg:hidden flex no-print">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-slate-950/80 backdrop-blur-md"
              onClick={onCloseMobile}
            />

            {/* Sliding Drawer */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              className="relative w-80 max-w-[85vw] bg-[#090d16] border-r border-slate-800 h-full z-10"
            >
              <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800 bg-slate-950">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-sky-400" />
                  <span className="font-bold text-white text-sm font-mono">Page Pulse Navigation</span>
                </div>
                <button
                  onClick={onCloseMobile}
                  className="p-1.5 rounded-lg text-slate-400 hover:text-white bg-slate-800"
                >
                  ✕
                </button>
              </div>
              {renderContent(false)}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
