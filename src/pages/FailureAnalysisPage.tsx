import React, { useState } from 'react';
import { FAILURE_MODES, FailureMode } from '../data/failureData';
import {
  AlertTriangle,
  ShieldAlert,
  Flame,
  Clock,
  Play,
  CheckCircle2,
  TrendingUp,
  Terminal,
  Activity,
  Layers,
  Search,
  Filter,
  Check,
  Zap,
  Info,
  Server,
  AlertOctagon,
  Eye,
  RefreshCw,
  ShieldCheck,
  XCircle,
} from 'lucide-react';

export const FailureAnalysisPage: React.FC = () => {
  const [activeTabId, setActiveTabId] = useState<string>('FAIL-001');
  const [filterMode, setFilterMode] = useState<'ALL' | 'TOP_3'>('ALL');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const filteredScenarios = FAILURE_MODES.filter((item) => {
    const matchesFilterMode =
      filterMode === 'ALL' || (filterMode === 'TOP_3' && item.isTopLikelyAtScale);
    const matchesSearch =
      item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.id.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesFilterMode && matchesSearch;
  });

  const selectedScenario: FailureMode =
    FAILURE_MODES.find((f) => f.id === activeTabId) || FAILURE_MODES[0];

  return (
    <div className="space-y-10 text-slate-200 font-sans">
      {/* Title Header */}
      <div id="chaos-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-rose-500/10 text-rose-400 border border-rose-500/20 text-xs font-mono font-semibold mb-2">
          <AlertTriangle className="w-3.5 h-3.5" />
          CHAOS ENGINEERING &amp; FAILURE MODE ANALYSIS
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Engineering Failure Mode Analysis (FMEA &amp; Runbooks)
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Rigorous incident response specifications for Page Pulse operating at 10,000 requests/day and 500 concurrent users. Includes root cause, business impact, detection signatures, mitigations, recoveries, preventions, and on-call runbooks.
        </p>
      </div>

      {/* Top 3 Likely Failures Banner */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-amber-500/10 via-slate-900 to-rose-500/10 border border-amber-500/30 shadow-xl space-y-3">
        <div className="flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400 animate-pulse" />
          <h2 className="text-base font-extrabold text-white">
            Top 3 Most Likely Failures at 10,000 req/day &amp; 500 Concurrent Users
          </h2>
        </div>
        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          Under high concurrent burst loads (500 users hitting audit endpoints simultaneously), statistical profiling indicates these 3 failure vectors carry the highest probability of occurrence:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-1 font-mono text-xs">
          {FAILURE_MODES.filter((f) => f.isTopLikelyAtScale).map((top) => (
            <button
              key={top.id}
              onClick={() => setActiveTabId(top.id)}
              className={`p-3 rounded-xl border text-left transition-all ${
                activeTabId === top.id
                  ? 'bg-amber-500/20 text-amber-200 border-amber-500/50 shadow-md'
                  : 'bg-slate-950/80 hover:bg-slate-900 text-slate-300 border-slate-800'
              }`}
            >
              <div className="flex items-center justify-between mb-1">
                <span className="text-[10px] font-mono font-bold text-amber-400">
                  {top.id} • {top.category}
                </span>
                <span className="text-[9px] font-mono px-1.5 py-0.2 rounded bg-rose-500/20 text-rose-300 border border-rose-500/30 font-bold">
                  {top.likelihood} LIKELIHOOD
                </span>
              </div>
              <div className="text-xs font-bold text-white truncate font-sans">{top.title}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Scenario Selector & Search Filter Controls */}
      <div id="failure-scenarios" className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Mode Toggle Buttons */}
          <div className="flex items-center gap-2 p-1 rounded-xl bg-slate-900 border border-slate-800 w-fit">
            <button
              onClick={() => setFilterMode('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                filterMode === 'ALL'
                  ? 'bg-sky-500/20 text-sky-300 border border-sky-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All 7 Failures ({FAILURE_MODES.length})
            </button>
            <button
              onClick={() => setFilterMode('TOP_3')}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold transition-all ${
                filterMode === 'TOP_3'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Top 3 Most Likely (Scale)
            </button>
          </div>

          {/* Quick Search */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter scenarios..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-rose-500 font-mono"
            />
          </div>
        </div>

        {/* Tab Buttons Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-2">
          {filteredScenarios.map((fail) => {
            const isSelected = activeTabId === fail.id;
            return (
              <button
                key={fail.id}
                onClick={() => setActiveTabId(fail.id)}
                className={`p-2.5 rounded-xl text-left transition-all border font-sans ${
                  isSelected
                    ? 'bg-rose-500/20 text-rose-200 border-rose-500/50 shadow-lg shadow-rose-500/10'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-rose-400">
                    {fail.id}
                  </span>
                  {fail.isTopLikelyAtScale && (
                    <span className="text-[9px] font-mono text-amber-400 font-bold">
                      ★ TOP
                    </span>
                  )}
                </div>
                <div className="text-xs font-bold text-white truncate">{fail.title}</div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Scenario Detailed Incident Record */}
      <div className="rounded-2xl border border-slate-800 bg-[#090d16] p-6 sm:p-8 shadow-2xl space-y-8">
        {/* Header Metadata */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xl font-mono font-extrabold text-rose-400">
                {selectedScenario.id}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                  selectedScenario.severity === 'CRITICAL'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                    : 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                }`}
              >
                SEVERITY: {selectedScenario.severity}
              </span>
              <span
                className={`px-3 py-1 rounded-full text-xs font-mono font-bold ${
                  selectedScenario.likelihood === 'HIGH'
                    ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                    : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                }`}
              >
                LIKELIHOOD: {selectedScenario.likelihood}
              </span>
              {selectedScenario.isTopLikelyAtScale && (
                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40">
                  ★ TOP 3 AT 500 CONCURRENT USERS
                </span>
              )}
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              {selectedScenario.title}
            </h2>
          </div>
        </div>

        {/* 1. Description & Root Cause */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-slate-400 flex items-center gap-1.5">
              <Info className="w-4 h-4 text-sky-400" />
              1. Incident Description
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedScenario.description}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-amber-400 flex items-center gap-1.5">
              <Flame className="w-4 h-4" />
              2. Technical Root Cause
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedScenario.rootCause}
            </p>
          </div>
        </div>

        {/* 3. Business Impact */}
        <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
          <span className="text-xs font-mono font-bold uppercase text-rose-400 flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4" />
            3. Business &amp; Customer SLA Impact
          </span>
          <p className="text-xs text-slate-200 leading-relaxed font-sans">
            {selectedScenario.businessImpact}
          </p>
        </div>

        {/* 4. Automated & Telemetry Detection */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Eye className="w-4 h-4 text-indigo-400" />
            4. Automated Detection &amp; Telemetry Signatures
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-indigo-300 uppercase font-bold block">
                Prometheus Metrics:
              </span>
              <ul className="space-y-1 font-mono text-[11px] text-slate-300">
                {selectedScenario.detection.metrics.map((m, i) => (
                  <li key={i} className="truncate" title={m}>
                    • {m}
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-amber-300 uppercase font-bold block">
                Log Signature:
              </span>
              <p className="font-mono text-[11px] text-amber-200/90 break-all leading-snug">
                {selectedScenario.detection.logSignature}
              </p>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
              <span className="text-[10px] font-mono text-rose-300 uppercase font-bold block">
                PagerDuty Alert Trigger:
              </span>
              <p className="text-xs text-rose-200 font-sans font-medium">
                {selectedScenario.detection.alertTrigger}
              </p>
            </div>
          </div>
        </div>

        {/* 5 & 6. Mitigation & Recovery */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-emerald-400 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              5. Immediate Platform Mitigation
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {selectedScenario.mitigation}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-sky-950/20 border border-sky-500/30 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-sky-400 flex items-center gap-1.5">
              <RefreshCw className="w-4 h-4" />
              6. System Recovery &amp; Restoration
            </span>
            <p className="text-xs text-slate-200 leading-relaxed font-sans">
              {selectedScenario.recovery}
            </p>
          </div>
        </div>

        {/* 7 & 8. Prevention & Monitoring */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-indigo-400 flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4" />
              7. Long-Term Prevention Strategy
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedScenario.prevention}
            </p>
          </div>

          <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-2">
            <span className="text-xs font-mono font-bold uppercase text-amber-400 flex items-center gap-1.5">
              <Activity className="w-4 h-4" />
              8. Monitoring &amp; Alerting Setup
            </span>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              {selectedScenario.monitoring}
            </p>
          </div>
        </div>

        {/* 9. On-Call Engineer Emergency Runbook */}
        <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <span className="text-xs font-mono font-bold uppercase text-sky-400 flex items-center gap-2">
              <Terminal className="w-4 h-4" />
              9. On-Call Incident Emergency Runbook (Step-by-Step Playbook)
            </span>
            <span className="text-[10px] font-mono text-slate-500">Target MTTR &lt; 5m</span>
          </div>

          <div className="space-y-2 font-mono text-xs">
            {selectedScenario.runbook.map((step, idx) => (
              <div
                key={idx}
                className="p-3 rounded-lg bg-slate-900 border border-slate-800/80 text-sky-300 leading-relaxed overflow-x-auto"
              >
                <code>{step}</code>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Summary Matrix Table */}
      <div id="resilience-checklist" className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <ShieldAlert className="w-5 h-5 text-rose-400" />
          Complete Chaos Engineering Failure Mode Summary Matrix
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3.5">ID</th>
                <th className="p-3.5">Failure Mode</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Likelihood</th>
                <th className="p-3.5">Severity</th>
                <th className="p-3.5">Top Likely at Scale</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300 font-sans">
              {FAILURE_MODES.map((f) => (
                <tr
                  key={f.id}
                  onClick={() => setActiveTabId(f.id)}
                  className="hover:bg-slate-900/60 cursor-pointer transition-colors"
                >
                  <td className="p-3.5 font-bold font-mono text-rose-400">{f.id}</td>
                  <td className="p-3.5 font-bold text-white">{f.title}</td>
                  <td className="p-3.5 font-mono text-slate-400">{f.category}</td>
                  <td className="p-3.5 font-mono">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        f.likelihood === 'HIGH'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-indigo-500/20 text-indigo-300 border border-indigo-500/30'
                      }`}
                    >
                      {f.likelihood}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        f.severity === 'CRITICAL'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                          : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      }`}
                    >
                      {f.severity}
                    </span>
                  </td>
                  <td className="p-3.5 font-mono">
                    {f.isTopLikelyAtScale ? (
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Zap className="w-3.5 h-3.5" /> YES
                      </span>
                    ) : (
                      <span className="text-slate-500">NO</span>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
