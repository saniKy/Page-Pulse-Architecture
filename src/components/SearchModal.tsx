import React, { useEffect, useState } from 'react';
import { NavSectionId, SearchResult } from '../types';
import { ADR_LIST, FAILURE_SCENARIOS, API_ENDPOINTS } from '../data/docContent';
import { Search, X, ChevronRight, FileText, Cpu, AlertTriangle, Code2 } from 'lucide-react';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: NavSectionId) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onNavigate,
}) => {
  const [query, setQuery] = useState('');

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        if (isOpen) {
          onClose();
        } else {
          // Open triggered by parent state or keyboard event
        }
      } else if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  // Compile searchable database
  const allSearchables: SearchResult[] = [
    {
      id: 's-home',
      sectionId: 'home',
      title: 'Page Pulse Executive Overview & Scale SLAs',
      category: 'Overview',
      excerpt: '10,000 audits/day capacity, burst handling of 500 concurrent requests, 99.99% availability SLA.',
    },
    {
      id: 's-architecture',
      sectionId: 'architecture',
      title: 'End-to-End System Topology & Queueing',
      category: 'Architecture',
      excerpt: 'Envoy API Gateway, SQS FIFO Queues, Firecracker MicroVM workers, Redis Cluster, TimescaleDB.',
    },
    {
      id: 's-observability',
      sectionId: 'observability',
      title: 'Observability, RED/USE Metrics & SLO Alerts',
      category: 'Observability',
      excerpt: 'OpenTelemetry traces, Prometheus metrics, Grafana dashboards, PagerDuty alert routing.',
    },
    {
      id: 's-rollback',
      sectionId: 'rollback',
      title: 'Rollback & Zero-Downtime Deployment Strategy',
      category: 'Operations',
      excerpt: 'Canary pipeline 1%-10%-100%, Blue/Green ALB, DB Expand/Contract schema migrations, RTO < 45s.',
    },
    {
      id: 's-deployment',
      sectionId: 'deployment',
      title: 'Deployment Guide, Vercel & Terraform IaC',
      category: 'Operations',
      excerpt: 'Deploying Page Pulse to Vercel and AWS EKS via Helm charts and Terraform modules.',
    },
    ...ADR_LIST.map((adr) => ({
      id: `adr-${adr.id}`,
      sectionId: 'tech-decisions' as NavSectionId,
      title: `${adr.id}: ${adr.title}`,
      category: 'Architecture Decision Record',
      excerpt: adr.context + ' ' + adr.decision,
    })),
    ...FAILURE_SCENARIOS.map((fail) => ({
      id: `fail-${fail.id}`,
      sectionId: 'failure-analysis' as NavSectionId,
      title: `${fail.id}: ${fail.title}`,
      category: 'Failure Analysis & Chaos Mode',
      excerpt: fail.impact + ' Automated Mitigation: ' + fail.automatedMitigation,
    })),
    ...API_ENDPOINTS.map((api) => ({
      id: `api-${api.path}`,
      sectionId: 'api-overview' as NavSectionId,
      title: `${api.method} ${api.path} - ${api.summary}`,
      category: 'API Reference',
      excerpt: api.description + ' Rate limit: ' + api.rateLimit,
    })),
  ];

  const results = query.trim()
    ? allSearchables.filter(
        (item) =>
          item.title.toLowerCase().includes(query.toLowerCase()) ||
          item.excerpt.toLowerCase().includes(query.toLowerCase()) ||
          item.category.toLowerCase().includes(query.toLowerCase())
      )
    : allSearchables.slice(0, 6);

  const getCategoryIcon = (category: string) => {
    if (category.includes('Decision')) return <Cpu className="w-4 h-4 text-indigo-400" />;
    if (category.includes('Failure')) return <AlertTriangle className="w-4 h-4 text-rose-400" />;
    if (category.includes('API')) return <Code2 className="w-4 h-4 text-emerald-400" />;
    return <FileText className="w-4 h-4 text-sky-400" />;
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 px-4 bg-slate-950/80 backdrop-blur-md animate-fadeIn">
      <div className="w-full max-w-2xl bg-[#0b0f17] border border-slate-800 rounded-xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]">
        {/* Search Header Input */}
        <div className="flex items-center px-4 py-3 border-b border-slate-800 bg-[#0f172a]/80">
          <Search className="w-5 h-5 text-sky-400 mr-3" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search architecture, ADRs, failure modes, APIs, SLAs..."
            className="w-full bg-transparent text-slate-100 placeholder-slate-500 text-sm focus:outline-none font-sans"
            autoFocus
          />
          {query && (
            <button onClick={() => setQuery('')} className="p-1 text-slate-500 hover:text-slate-300">
              <X className="w-4 h-4" />
            </button>
          )}
          <kbd className="ml-2 px-2 py-0.5 text-[10px] font-mono text-slate-400 bg-slate-800 rounded border border-slate-700">
            ESC
          </kbd>
        </div>

        {/* Search Results List */}
        <div className="overflow-y-auto p-3 space-y-2 flex-1">
          {results.length === 0 ? (
            <div className="p-8 text-center text-slate-500 font-mono text-xs">
              No architectural records found matching &quot;{query}&quot;
            </div>
          ) : (
            results.map((res) => (
              <button
                key={res.id}
                onClick={() => {
                  onNavigate(res.sectionId);
                  onClose();
                }}
                className="w-full text-left p-3 rounded-lg bg-slate-900/40 hover:bg-slate-800/80 border border-slate-800/60 hover:border-sky-500/30 transition-all group flex items-start justify-between gap-3"
              >
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    {getCategoryIcon(res.category)}
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-semibold">
                      {res.category}
                    </span>
                  </div>
                  <h4 className="text-xs font-semibold text-slate-100 group-hover:text-sky-300 truncate">
                    {res.title}
                  </h4>
                  <p className="text-[11px] text-slate-400 line-clamp-2 leading-relaxed font-sans">
                    {res.excerpt}
                  </p>
                </div>
                <ChevronRight className="w-4 h-4 text-slate-600 group-hover:text-sky-400 shrink-0 self-center transition-transform group-hover:translate-x-1" />
              </button>
            ))
          )}
        </div>

        {/* Search Footer */}
        <div className="px-4 py-2 bg-slate-950 border-t border-slate-800 text-[10px] font-mono text-slate-500 flex items-center justify-between">
          <span>Navigate with ↑ ↓ and Enter</span>
          <span>Digital Heroes Architecture Task</span>
        </div>
      </div>
    </div>
  );
};
