import React, { useState } from 'react';
import { TDR_RECORDS, TDRItem } from '../data/tdrData';
import {
  Cpu,
  Check,
  X,
  FileText,
  Layers,
  Scale,
  AlertOctagon,
  TrendingUp,
  Search,
  CheckCircle2,
  ListFilter,
} from 'lucide-react';

export const TechDecisionsPage: React.FC = () => {
  const [selectedTdrId, setSelectedTdrId] = useState<string>('TDR-001');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const currentTdr: TDRItem =
    TDR_RECORDS.find((t) => t.id === selectedTdrId) || TDR_RECORDS[0];

  const filteredRecords = TDR_RECORDS.filter(
    (item) =>
      item.technology.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.category.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.problem.toLowerCase().includes(searchFilter.toLowerCase()) ||
      item.id.toLowerCase().includes(searchFilter.toLowerCase())
  );

  return (
    <div className="space-y-10 text-slate-200 font-sans">
      {/* Page Title Header */}
      <div id="tdr-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono font-semibold mb-2">
          <Cpu className="w-3.5 h-3.5" />
          TECHNOLOGY DECISION RECORDS (TDR / ADR)
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Technology Decision Records (12 Architectural Decisions)
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Comprehensive, standardized Technology Decision Records for every core component in Page Pulse, outlining the Problem, Chosen Technology, Rationale, Evaluated Alternatives, Rejected Reasons, Trade-offs, Risk Mitigation, and Future Roadmap.
        </p>
      </div>

      {/* TDR Selection Bar & Filter */}
      <div id="tdr-records" className="space-y-3">
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400">
            <ListFilter className="w-4 h-4 text-sky-400" />
            <span>Select Technology Record ({filteredRecords.length} of {TDR_RECORDS.length}):</span>
          </div>

          {/* Quick Filter Input */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Filter technologies..."
              value={searchFilter}
              onChange={(e) => setSearchFilter(e.target.value)}
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-sky-500 font-mono"
            />
          </div>
        </div>

        {/* TDR Selector Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2">
          {filteredRecords.map((tdr) => {
            const isSelected = selectedTdrId === tdr.id;
            return (
              <button
                key={tdr.id}
                onClick={() => setSelectedTdrId(tdr.id)}
                className={`p-2.5 rounded-xl text-left transition-all border font-sans ${
                  isSelected
                    ? 'bg-sky-500/20 text-sky-200 border-sky-500/50 shadow-lg shadow-sky-500/10'
                    : 'bg-slate-900/80 hover:bg-slate-800 text-slate-400 border-slate-800'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="text-[10px] font-mono font-bold text-sky-400">
                    {tdr.id}
                  </span>
                  <span className="text-[9px] font-mono px-1 rounded bg-slate-800 text-slate-400">
                    {tdr.status}
                  </span>
                </div>
                <div className="text-xs font-bold text-white truncate">
                  {tdr.technology}
                </div>
                <div className="text-[10px] text-slate-400 truncate mt-0.5">
                  {tdr.category}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected TDR Detail View Card */}
      <div className="rounded-2xl border border-slate-800 bg-[#090d16] p-6 sm:p-8 shadow-2xl space-y-8">
        {/* TDR Header */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
          <div>
            <div className="flex flex-wrap items-center gap-3 mb-2">
              <span className="text-xl font-mono font-extrabold text-sky-400">
                {currentTdr.id}
              </span>
              <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                STATUS: {currentTdr.status}
              </span>
              <span className="text-xs font-mono text-slate-500">
                ADR Date: {currentTdr.date}
              </span>
              <span className="px-2.5 py-0.5 rounded text-[11px] font-mono bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
                {currentTdr.category}
              </span>
            </div>
            <h2 className="text-2xl font-extrabold text-white tracking-tight">
              Technology Decision Record: {currentTdr.technology}
            </h2>
          </div>
        </div>

        {/* 1. Problem Statement */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <FileText className="w-4 h-4 text-indigo-400" />
            1. Problem Statement &amp; Requirements
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed font-sans bg-slate-950 p-4 rounded-xl border border-slate-800">
            {currentTdr.problem}
          </p>
        </div>

        {/* 2. Chosen Technology */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            2. Chosen Technology
          </h3>
          <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 font-mono text-xs text-emerald-300 font-bold">
            {currentTdr.chosenTechnology}
          </div>
        </div>

        {/* 3. Why it was Selected */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Cpu className="w-4 h-4 text-sky-400" />
            3. Why it was Selected
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {currentTdr.whySelected.map((reason, i) => (
              <div
                key={i}
                className="p-3.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 flex items-start gap-2.5 font-sans"
              >
                <Check className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>{reason}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 4 & 5. Alternative Considered & Why Rejected */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Layers className="w-4 h-4 text-amber-400" />
            4. Alternative Considered &amp; 5. Why Alternative Rejected
          </h3>

          <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
            <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-2">
              <span>Alternative Evaluated:</span>
              <span className="px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/30 text-amber-200">
                {currentTdr.alternativeConsidered}
              </span>
            </div>

            <div className="space-y-2">
              <span className="text-[11px] font-mono text-slate-400 uppercase font-semibold block">
                Technical Rationale for Rejection:
              </span>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                {currentTdr.whyAlternativeRejected.map((rej, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <X className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                    <span>{rej}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 6. Tradeoffs (Gains vs Penalties) */}
        <div className="space-y-3">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <Scale className="w-4 h-4 text-sky-400" />
            6. Architectural Trade-offs
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Gains */}
            <div className="p-4 rounded-xl bg-emerald-950/20 border border-emerald-500/30 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase text-emerald-400 flex items-center gap-1.5">
                <Check className="w-4 h-4" />
                Primary Architectural Gains
              </h4>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                {currentTdr.tradeoffs.gains.map((gain, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-emerald-400 font-bold">•</span>
                    <span>{gain}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Penalties */}
            <div className="p-4 rounded-xl bg-rose-950/20 border border-rose-500/30 space-y-2">
              <h4 className="text-xs font-mono font-bold uppercase text-rose-400 flex items-center gap-1.5">
                <X className="w-4 h-4" />
                Accepted Cost / Complexity Penalties
              </h4>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                {currentTdr.tradeoffs.penalties.map((pen, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="text-rose-400 font-bold">•</span>
                    <span>{pen}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* 7. Risk & Mitigation */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <AlertOctagon className="w-4 h-4 text-rose-400" />
            7. Identified Risks &amp; Mitigation Strategy
          </h3>
          <p className="text-xs text-slate-200 leading-relaxed font-sans bg-rose-950/20 p-4 rounded-xl border border-rose-500/30">
            {currentTdr.risk}
          </p>
        </div>

        {/* 8. Future Improvements */}
        <div className="space-y-2">
          <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-indigo-400" />
            8. Future Roadmap &amp; Planned Improvements
          </h3>
          <ul className="space-y-2 text-xs text-slate-300 font-sans bg-slate-950 p-4 rounded-xl border border-slate-800">
            {currentTdr.futureImprovements.map((imp, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-sky-400 font-bold">→</span>
                <span>{imp}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Summary Decision Matrix Table */}
      <div id="tech-stack" className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Scale className="w-5 h-5 text-sky-400" />
          Complete Technology Stack Decision Summary
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3.5">ID</th>
                <th className="p-3.5">Technology</th>
                <th className="p-3.5">Category</th>
                <th className="p-3.5">Evaluated Alternative</th>
                <th className="p-3.5">Primary Selection Reason</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300 font-sans">
              {TDR_RECORDS.map((rec) => (
                <tr
                  key={rec.id}
                  onClick={() => setSelectedTdrId(rec.id)}
                  className="hover:bg-slate-900/60 cursor-pointer transition-colors"
                >
                  <td className="p-3.5 font-mono font-bold text-sky-400">
                    {rec.id}
                  </td>
                  <td className="p-3.5 font-bold text-white">{rec.technology}</td>
                  <td className="p-3.5 text-slate-400 font-mono">{rec.category}</td>
                  <td className="p-3.5 text-amber-300/90 font-mono text-[11px]">
                    {rec.alternativeConsidered}
                  </td>
                  <td className="p-3.5 text-slate-300 text-[11px] max-w-xs truncate">
                    {rec.whySelected[0]}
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
