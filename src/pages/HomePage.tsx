import React from 'react';
import { NavSectionId } from '../types';
import { MermaidDiagram } from '../components/MermaidDiagram';
import { InteractiveSimulator } from '../components/InteractiveSimulator';
import { ARCHITECTURE_MERMAID } from '../data/docContent';
import {
  Activity,
  Server,
  Zap,
  Shield,
  Layers,
  ArrowRight,
  CheckCircle2,
  Clock,
  Cpu,
  Database,
  Lock,
} from 'lucide-react';

interface HomePageProps {
  onNavigate: (sectionId: NavSectionId) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ onNavigate }) => {
  return (
    <div className="space-y-10 text-slate-200 font-sans">
      {/* Hero Banner */}
      <div id="overview-hero" className="relative overflow-hidden rounded-2xl border border-slate-800 bg-gradient-to-br from-[#0c1322] via-[#090d16] to-[#0f172a] p-6 sm:p-10 shadow-2xl">
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-mono font-semibold">
            <Zap className="w-3.5 h-3.5" />
            ENTERPRISE ARCHITECTURE SPECIFICATION
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-tight">
            Page Pulse Production URL Audit Service
          </h1>

          <p className="text-base sm:text-lg text-slate-300 leading-relaxed font-sans">
            A high-throughput, fault-tolerant asynchronous microservice platform engineered to process over{' '}
            <strong className="text-sky-400 font-semibold">10,000 URL audits daily</strong> with real-time burst absorbing capacity up to{' '}
            <strong className="text-sky-400 font-semibold">500 concurrent requests</strong> under strict customer SLAs.
          </p>

          {/* SLA Quick Grid */}
          <div id="sla-metrics" className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 font-mono">
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Daily Throughput</span>
              <span className="text-lg font-bold text-white">10,000+ <span className="text-xs text-slate-500 font-sans">audits</span></span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Burst RPS Capacity</span>
              <span className="text-lg font-bold text-sky-400">500 <span className="text-xs text-slate-500 font-sans">concurrent</span></span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">ACK Latency SLA</span>
              <span className="text-lg font-bold text-emerald-400">&lt; 500ms <span className="text-xs text-slate-500 font-sans">(p95)</span></span>
            </div>
            <div className="p-3 rounded-xl bg-slate-900/80 border border-slate-800">
              <span className="text-[10px] text-slate-400 uppercase block font-semibold">Availability Target</span>
              <span className="text-lg font-bold text-emerald-400">99.99% <span className="text-xs text-slate-500 font-sans">Uptime</span></span>
            </div>
          </div>

          <div className="pt-2 flex flex-wrap gap-3 font-sans">
            <button
              onClick={() => onNavigate('architecture')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs shadow-lg shadow-sky-500/20 transition-all"
            >
              Explore Architecture Topology
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              onClick={() => onNavigate('api-overview')}
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all"
            >
              API Console &amp; OpenAPI Spec
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Architecture Simulator */}
      <div id="audit-simulator">
        <InteractiveSimulator />
      </div>

      {/* Core Engineering Design Principles */}
      <div id="capabilities" className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Layers className="w-5 h-5 text-sky-400" />
          Core Architectural Principles
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-sans">
          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="p-2 w-max rounded-xl bg-sky-500/10 text-sky-400 border border-sky-500/20">
              <Clock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Decoupled Ingestion &amp; Execution</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              HTTP endpoints perform instant validation, generate signed audit IDs, and immediately return 202 Accepted. Heavy browser engine execution is deferred to background worker pools via AWS SQS FIFO queues.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="p-2 w-max rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Hypervisor Worker Isolation</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Headless Chrome runs inside ephemeral Firecracker MicroVM containers with hard cgroup memory constraints and Smokescreen DNS proxy filters to completely mitigate SSRF, RCE, and cross-tenant memory leakage.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="p-2 w-max rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
              <Lock className="w-5 h-5" />
            </div>
            <h3 className="text-sm font-bold text-white">Idempotency &amp; Backpressure</h3>
            <p className="text-xs text-slate-400 leading-relaxed">
              Redis-backed distributed locks enforce unique `X-Idempotency-Key` headers. Envoy token-bucket rate limiters reject client retry storms gracefully without exhausting backend queues.
            </p>
          </div>
        </div>
      </div>

      {/* System Topology Diagram Overview */}
      <div id="home-topology" className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Server className="w-5 h-5 text-indigo-400" />
            System Architecture at a Glance
          </h2>
          <button
            onClick={() => onNavigate('architecture')}
            className="text-xs font-mono text-sky-400 hover:underline flex items-center gap-1"
          >
            View Full Topology Details &rarr;
          </button>
        </div>

        <MermaidDiagram chart={ARCHITECTURE_MERMAID} title="Page Pulse Production Microservice Topology" id="home-topology" />
      </div>

      {/* Key Documentation Section Cards */}
      <div id="doc-modules" className="space-y-4 font-sans">
        <h2 className="text-xl font-bold text-white">Documentation Modules</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          <button
            onClick={() => onNavigate('tech-decisions')}
            className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 text-left transition-all group hover:border-sky-500/30 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Cpu className="w-5 h-5 text-sky-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-sky-300 font-bold">12 TDRs</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-sky-300">Technology Decisions (ADRs)</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Rigorous Architectural Decision Records justifying Go/Node microservices, SQS FIFO queues, TimescaleDB, and SSRF Egress proxies.
            </p>
          </button>

          <button
            onClick={() => onNavigate('failure-analysis')}
            className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 text-left transition-all group hover:border-rose-500/30 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Shield className="w-5 h-5 text-rose-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-rose-500/10 text-rose-300 border border-rose-500/20 font-bold">Chaos Mode</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-rose-300">Failure Analysis &amp; Chaos</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Chaos scenarios addressing 500 RPS bursts, browser tarpits, memory leaks, DB connection pool exhaustion, and SSRF attacks.
            </p>
          </button>

          <button
            onClick={() => onNavigate('observability')}
            className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 text-left transition-all group hover:border-emerald-500/30 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Activity className="w-5 h-5 text-emerald-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 font-bold">Grafana</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-emerald-300">Observability &amp; Metrics</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              OpenTelemetry collectors, Prometheus RED/USE metrics, distributed tracing, and PagerDuty escalation policies.
            </p>
          </button>

          <button
            onClick={() => onNavigate('rollback')}
            className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 text-left transition-all group hover:border-indigo-500/30 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Zap className="w-5 h-5 text-indigo-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-300 font-bold">RTO &lt; 45s</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-indigo-300">Rollback Protocol</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Canary deployment pipeline, Blue/Green ALB routing, Expand-Contract database schema migrations, and manual rollback runbooks.
            </p>
          </button>

          <button
            onClick={() => onNavigate('api-overview')}
            className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 text-left transition-all group hover:border-sky-500/30 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Database className="w-5 h-5 text-sky-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-sky-500/10 text-sky-300 font-bold">OpenAPI 3.1</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-sky-300">API Reference &amp; Console</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Interactive API playground for POST /v1/audits, bearer token authentication, rate limits, and cURL / Node / Go code samples.
            </p>
          </button>

          <button
            onClick={() => onNavigate('deployment')}
            className="p-5 rounded-2xl bg-slate-900/50 hover:bg-slate-800/80 border border-slate-800 text-left transition-all group hover:border-amber-500/30 shadow-lg"
          >
            <div className="flex items-center justify-between mb-2">
              <Server className="w-5 h-5 text-amber-400" />
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 font-bold">Vercel &amp; IaC</span>
            </div>
            <h3 className="text-sm font-bold text-slate-100 group-hover:text-amber-300">Deployment &amp; IaC</h3>
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Vercel edge deployment configuration, Kubernetes Helm manifests, Terraform modules, and secret management guidelines.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
};
