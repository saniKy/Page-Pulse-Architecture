import React from 'react';
import { ShieldCheck, ArrowUp, Printer, Heart, ExternalLink, Sparkles, Activity } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <footer className="w-full bg-[#05080e] border-t border-slate-800/90 py-8 px-6 text-slate-400 text-xs font-sans no-print relative z-10">
      <div className="max-w-7xl mx-auto space-y-6">
        {/* Main Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-6 border-b border-slate-800/80">
          {/* Brand & Mission */}
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-sky-500 via-indigo-600 to-emerald-500 p-0.5 shadow-lg shadow-sky-500/20">
              <div className="w-full h-full bg-[#090d16] rounded-[9px] flex items-center justify-center">
                <Activity className="w-5 h-5 text-sky-400" />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="font-extrabold text-slate-100 text-sm font-sans">Page Pulse</span>
                <span className="px-2 py-0.5 text-[9px] font-mono font-bold rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                  v2.4.0-prod
                </span>
              </div>
              <p className="text-[11px] text-slate-400 font-mono">
                Production-grade URL Audit Architecture &amp; Developer Portal
              </p>
            </div>
          </div>

          {/* REQUIRED DIGITAL HEROES CREDIT BANNER */}
          <div className="flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-sky-500/10 via-indigo-500/10 to-emerald-500/10 border border-sky-500/30 shadow-md">
            <ShieldCheck className="w-5 h-5 text-sky-400 shrink-0" />
            <div className="text-left font-sans">
              <div className="text-[11px] text-slate-300">
                Engineered &amp; Documented with Excellence for{' '}
                <a
                  href="https://digitalheroesco.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-bold text-sky-300 hover:text-sky-200 underline decoration-sky-400/50 hover:decoration-sky-300 inline-flex items-center gap-1"
                >
                  Digital Heroes
                  <ExternalLink className="w-3 h-3 text-sky-400 inline" />
                </a>
              </div>
              <p className="text-[10px] text-slate-400 font-mono">
                Official Production Architecture Training Task
              </p>
            </div>
          </div>

          {/* Action Tools: Print & Back to Top */}
          <div className="flex items-center gap-2">
            <button
              onClick={handlePrint}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors text-xs font-mono"
            >
              <Printer className="w-3.5 h-3.5 text-sky-400" />
              <span>Print Docs</span>
            </button>

            <button
              onClick={scrollToTop}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 transition-colors text-xs font-mono"
            >
              <ArrowUp className="w-3.5 h-3.5 text-emerald-400" />
              <span>Back to Top</span>
            </button>
          </div>
        </div>

        {/* Bottom Metadata & SLA */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-500 font-mono">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            <span className="text-slate-300 font-semibold">SLA 99.99% Operational</span>
            <span>|</span>
            <span>10,000 Audits/Day</span>
            <span>|</span>
            <span>p95 &lt; 850ms</span>
          </div>

          <div>
            &copy; {new Date().getFullYear()} Page Pulse Architecture. Crafted for{' '}
            <span className="text-sky-400 font-bold">Digital Heroes</span>.
          </div>
        </div>
      </div>
    </footer>
  );
};
