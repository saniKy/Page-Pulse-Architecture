import React from 'react';
import {
  CheckCircle2,
  Clock,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  GitCommit,
  ShieldCheck,
  Server,
} from 'lucide-react';

export interface TimelineEvent {
  id: string;
  time: string;
  title: string;
  description: string;
  status: 'completed' | 'in-progress' | 'failed' | 'scheduled';
  badge?: string;
  codeSnippet?: string;
}

interface TimelineProps {
  events: TimelineEvent[];
  title?: string;
}

export const Timeline: React.FC<TimelineProps> = ({
  events,
  title = 'System Execution & Deployment Timeline',
}) => {
  const getStatusIcon = (status: TimelineEvent['status']) => {
    switch (status) {
      case 'completed':
        return <CheckCircle2 className="w-4 h-4 text-emerald-400" />;
      case 'in-progress':
        return <Clock className="w-4 h-4 text-sky-400 animate-spin" />;
      case 'failed':
        return <AlertTriangle className="w-4 h-4 text-rose-400" />;
      default:
        return <GitCommit className="w-4 h-4 text-slate-500" />;
    }
  };

  const getStatusBadgeClass = (status: TimelineEvent['status']) => {
    switch (status) {
      case 'completed':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30';
      case 'in-progress':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/30';
      case 'failed':
        return 'bg-rose-500/20 text-rose-300 border-rose-500/30';
      default:
        return 'bg-slate-800 text-slate-400 border-slate-700';
    }
  };

  return (
    <div className="p-6 rounded-2xl bg-[#090d16] border border-slate-800 shadow-xl space-y-6 font-sans">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2 font-mono">
          <Clock className="w-5 h-5 text-sky-400" />
          {title}
        </h3>
        <span className="text-xs font-mono text-emerald-400 font-bold flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5" /> Chronological Log
        </span>
      </div>

      <div className="relative pl-6 space-y-6 before:absolute before:left-2.5 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
        {events.map((evt, idx) => (
          <div key={evt.id || idx} className="relative group">
            {/* Timeline Dot Node */}
            <div className="absolute -left-6 top-0.5 w-5 h-5 rounded-full bg-slate-900 border border-slate-700 flex items-center justify-center shadow-md group-hover:scale-110 transition-transform">
              {getStatusIcon(evt.status)}
            </div>

            {/* Content Box */}
            <div className="p-4 rounded-xl bg-slate-900/80 border border-slate-800/80 group-hover:border-slate-700 transition-all space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                <div className="flex items-center gap-2">
                  <span className="font-bold text-white text-sm">{evt.title}</span>
                  {evt.badge && (
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] border font-bold ${getStatusBadgeClass(
                        evt.status
                      )}`}
                    >
                      {evt.badge}
                    </span>
                  )}
                </div>
                <span className="text-slate-400 text-[11px]">{evt.time}</span>
              </div>

              <p className="text-xs text-slate-300 leading-relaxed font-sans">{evt.description}</p>

              {evt.codeSnippet && (
                <div className="p-2.5 rounded bg-slate-950 font-mono text-[11px] text-sky-300 border border-slate-800/90 overflow-x-auto">
                  <code>{evt.codeSnippet}</code>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
