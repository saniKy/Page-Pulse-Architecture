import React, { useState } from 'react';
import { Activity, Clock, ShieldAlert, Cpu, Database, RefreshCw, BarChart2 } from 'lucide-react';

export const GrafanaDashboardMock: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'15m' | '1h' | '24h'>('1h');
  const [refreshing, setRefreshing] = useState<boolean>(false);

  const triggerRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 800);
  };

  return (
    <div className="my-6 rounded-xl border border-slate-800 bg-[#070a13] p-4 sm:p-6 shadow-2xl">
      {/* Dashboard Top Toolbar */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <div className="p-1.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400">
            <BarChart2 className="w-4 h-4" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-slate-100 flex items-center gap-2">
              Grafana Observability Dashboard
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-emerald-400 border border-slate-700">
                LIVE METRICS
              </span>
            </h3>
            <p className="text-[11px] text-slate-400 font-mono">
              Prometheus &amp; OpenTelemetry Collector | Service: page-pulse-audit-ingestion
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs">
          <div className="flex items-center rounded-lg bg-slate-900 border border-slate-800 p-0.5">
            {(['15m', '1h', '24h'] as const).map((range) => (
              <button
                key={range}
                onClick={() => setTimeRange(range)}
                className={`px-2.5 py-1 rounded text-[11px] font-medium transition-colors ${
                  timeRange === range
                    ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/30'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {range}
              </button>
            ))}
          </div>

          <button
            onClick={triggerRefresh}
            className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 border border-slate-800 text-slate-300 transition-colors"
            title="Refresh Metrics"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-sky-400' : ''}`} />
          </button>
        </div>
      </div>

      {/* RED Metrics Cards (Rate, Errors, Duration) */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 my-4">
        <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800/80">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
            <span>Rate (RPS)</span>
            <Activity className="w-3.5 h-3.5 text-sky-400" />
          </div>
          <div className="flex items-baseline gap-2 font-mono">
            <span className="text-2xl font-bold text-white">118.4</span>
            <span className="text-xs text-emerald-400 font-semibold">↑ +12.4% vs prev</span>
          </div>
          <div className="mt-2 h-8 w-full flex items-end gap-1">
            {[40, 45, 60, 52, 70, 85, 95, 110, 118, 105, 120, 118].map((h, i) => (
              <div
                key={i}
                style={{ height: `${(h / 120) * 100}%` }}
                className="flex-1 bg-sky-500/40 rounded-t hover:bg-sky-400 transition-colors"
              />
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800/80">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
            <span>Errors (HTTP 5xx / 429)</span>
            <ShieldAlert className="w-3.5 h-3.5 text-emerald-400" />
          </div>
          <div className="flex items-baseline gap-2 font-mono">
            <span className="text-2xl font-bold text-emerald-400">0.008%</span>
            <span className="text-[10px] text-slate-400">SLO &lt; 0.1%</span>
          </div>
          <div className="mt-2 h-8 w-full flex items-end gap-1">
            {[2, 1, 0, 1, 0, 0, 2, 0, 1, 0, 0, 1].map((h, i) => (
              <div
                key={i}
                style={{ height: `${Math.max(10, (h / 2) * 100)}%` }}
                className="flex-1 bg-emerald-500/40 rounded-t"
              />
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-900/80 border border-slate-800/80">
          <div className="flex justify-between items-center text-xs font-mono text-slate-400 mb-1">
            <span>Duration (p95 ACK)</span>
            <Clock className="w-3.5 h-3.5 text-indigo-400" />
          </div>
          <div className="flex items-baseline gap-2 font-mono">
            <span className="text-2xl font-bold text-sky-300">42ms</span>
            <span className="text-[10px] text-slate-400">SLA &lt; 500ms</span>
          </div>
          <div className="mt-2 h-8 w-full flex items-end gap-1">
            {[38, 40, 42, 45, 41, 39, 44, 42, 41, 43, 40, 42].map((h, i) => (
              <div
                key={i}
                style={{ height: `${(h / 50) * 100}%` }}
                className="flex-1 bg-indigo-500/40 rounded-t"
              />
            ))}
          </div>
        </div>
      </div>

      {/* USE Metrics Row (Utilization, Saturation, Errors) */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
        <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
          <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-3">
            <span className="flex items-center gap-1.5">
              <Cpu className="w-4 h-4 text-sky-400" />
              Worker MicroVM Pool Utilization
            </span>
            <span className="text-sky-400 font-bold">42 Active / 60 Max</span>
          </div>
          <div className="space-y-2 text-xs font-mono">
            <div>
              <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                <span>CPU Saturation (Aggregate)</span>
                <span className="text-slate-200">62.4%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-sky-400 h-full w-[62.4%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                <span>RAM Allocation (1.5GB cgroup/pod)</span>
                <span className="text-slate-200">74.1%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-indigo-400 h-full w-[74.1%]" />
              </div>
            </div>
          </div>
        </div>

        <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
          <div className="flex items-center justify-between text-xs font-mono text-slate-300 mb-3">
            <span className="flex items-center gap-1.5">
              <Database className="w-4 h-4 text-emerald-400" />
              Database PgBouncer Pool Saturation
            </span>
            <span className="text-emerald-400 font-bold">28 / 100 Connections</span>
          </div>
          <div className="space-y-2 text-xs font-mono">
            <div>
              <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                <span>Active Transactions</span>
                <span className="text-slate-200">28.0%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-emerald-400 h-full w-[28%]" />
              </div>
            </div>
            <div>
              <div className="flex justify-between text-slate-400 text-[11px] mb-1">
                <span>Redis Cluster Memory Utilization</span>
                <span className="text-slate-200">38.2%</span>
              </div>
              <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                <div className="bg-amber-400 h-full w-[38.2%]" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
