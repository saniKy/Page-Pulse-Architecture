import React from 'react';
import { MermaidDiagram } from '../components/MermaidDiagram';
import { Timeline, TimelineEvent } from '../components/Timeline';
import { ARCHITECTURE_MERMAID, SEQUENCE_DIAGRAM_MERMAID } from '../data/docContent';
import { Network, Server, Cpu, Database, Shield, Lock, Zap, CheckCircle2 } from 'lucide-react';

const ARCHITECTURE_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 't-1',
    time: 'T + 0 ms',
    title: '1. Ingress Request & Idempotency Check',
    description: 'Cloudflare WAF terminates TLS, validates API Key, and checks Redis for duplicate X-Idempotency-Key.',
    status: 'completed',
    badge: '< 5ms',
    codeSnippet: 'GET /redis/idempotency:8f42e?1 -> NULL (Proceed)',
  },
  {
    id: 't-2',
    time: 'T + 12 ms',
    title: '2. Enqueue Job to SQS FIFO Buffer',
    description: 'Ingestion service assigns audit_id UUIDv4 and pushes job payload to AWS SQS FIFO queue with MessageGroupId=tenant_id.',
    status: 'completed',
    badge: 'ACK 202',
    codeSnippet: 'SQS Message ID: msg-9921-8812 (Queue Depth: 42)',
  },
  {
    id: 't-3',
    time: 'T + 80 ms',
    title: '3. Worker Allocation & Firecracker Launch',
    description: 'SQS consumer allocates isolated Firecracker MicroVM container with cgroup limits (1.5GB RAM, 2 vCPU).',
    status: 'completed',
    badge: 'Isolation',
    codeSnippet: 'Playwright headless chrome initialized via Smokescreen Proxy',
  },
  {
    id: 't-4',
    time: 'T + 380 ms',
    title: '4. Rendering & Core Web Vitals Capture',
    description: 'Headless Chrome loads target URL, captures LCP, FID, CLS, TTFB metrics, takes full page WebP screenshot, and logs HAR.',
    status: 'completed',
    badge: 'p95 < 450ms',
    codeSnippet: 'LCP: 1.2s | FID: 14ms | CLS: 0.02 | TTFB: 180ms',
  },
  {
    id: 't-5',
    time: 'T + 420 ms',
    title: '5. Storage Commit & Webhook Dispatch',
    description: 'Audit result persisted to TimescaleDB PostgreSQL, artifact assets uploaded to S3, and signed HMAC Webhook dispatched.',
    status: 'completed',
    badge: '200 OK Webhook',
    codeSnippet: 'POST /webhook/audit-complete (HMAC-SHA256 signature verified)',
  },
];

export const ArchitecturePage: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200 font-sans">
      {/* Title Header */}
      <div id="arch-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-mono font-semibold mb-2">
          <Network className="w-3.5 h-3.5" />
          SYSTEM TOPOLOGY &amp; DATA PIPELINE
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Page Pulse Architecture Topology
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Detailed technical breakdown of the Page Pulse asynchronous URL audit pipeline. Built for high availability, zero cross-tenant leakage, 500 RPS burst buffering, and guaranteed sub-500ms API acknowledgment.
        </p>
      </div>

      {/* Main End-to-End Diagram */}
      <div id="topology-diagram" className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Server className="w-5 h-5 text-sky-400" />
          1. Distributed System Architecture Diagram
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed font-sans">
          The topology decouples HTTP ingress from browser automation workers. Requests enter via Cloudflare Edge WAF and Envoy Gateway, validate idempotency against Redis, and buffer into AWS SQS FIFO queues before worker execution.
        </p>

        <MermaidDiagram chart={ARCHITECTURE_MERMAID} title="Page Pulse Production Microservice Topology Map" id="arch-topology-full" />
      </div>

      {/* Deep-Dive Component Table */}
      <div id="component-breakdown" className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Cpu className="w-5 h-5 text-emerald-400" />
          2. Architectural Component Breakdown
        </h2>

        <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
          <table className="w-full text-left text-xs font-sans">
            <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
              <tr>
                <th className="p-3.5">Component</th>
                <th className="p-3.5">Technology Stack</th>
                <th className="p-3.5">Primary Responsibility</th>
                <th className="p-3.5">Scale &amp; Resilience Specs</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/80 text-slate-300 font-sans">
              <tr className="hover:bg-slate-900/50">
                <td className="p-3.5 font-bold font-mono text-sky-300 flex items-center gap-2">
                  <Shield className="w-4 h-4 text-sky-400 shrink-0" />
                  Edge WAF &amp; Gateway
                </td>
                <td className="p-3.5 font-mono text-slate-400">Cloudflare Enterprise + Envoy Gateway</td>
                <td className="p-3.5 text-slate-300">
                  DDoS protection, mTLS termination, IP rate-limiting, token-bucket throttling per API key.
                </td>
                <td className="p-3.5 font-mono text-emerald-400">
                  Handles 500+ RPS burst spikes; drops DDoS in &lt; 5ms at edge.
                </td>
              </tr>

              <tr className="hover:bg-slate-900/50">
                <td className="p-3.5 font-bold font-mono text-sky-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-amber-400 shrink-0" />
                  Ingestion API Service
                </td>
                <td className="p-3.5 font-mono text-slate-400">Go 1.22 (Stateless Container Fleet)</td>
                <td className="p-3.5 text-slate-300">
                  URL syntax validation, `X-Idempotency-Key` check, payload signing, SQS message dispatch.
                </td>
                <td className="p-3.5 font-mono text-emerald-400">
                  p95 Latency &lt; 38ms; ACK SLA &lt; 500ms; Horizontal Pod Autoscaler (HPA) 3-15 pods.
                </td>
              </tr>

              <tr className="hover:bg-slate-900/50">
                <td className="p-3.5 font-bold font-mono text-sky-300 flex items-center gap-2">
                  <Server className="w-4 h-4 text-indigo-400 shrink-0" />
                  Buffer Message Queue
                </td>
                <td className="p-3.5 font-mono text-slate-400">AWS SQS FIFO Queue</td>
                <td className="p-3.5 text-slate-300">
                  Buffers peak request bursts, guarantees exactly-once processing, decouples ingestion from workers.
                </td>
                <td className="p-3.5 font-mono text-emerald-400">
                  Max queue capacity 100,000+ messages; Dead-Letter Queue (DLQ) after 3 retries.
                </td>
              </tr>

              <tr className="hover:bg-slate-900/50">
                <td className="p-3.5 font-bold font-mono text-sky-300 flex items-center gap-2">
                  <Cpu className="w-4 h-4 text-emerald-400 shrink-0" />
                  Headless Worker Fleet
                </td>
                <td className="p-3.5 font-mono text-slate-400">Playwright + Firecracker MicroVMs</td>
                <td className="p-3.5 text-slate-300">
                  Renders target URL, measures Core Web Vitals, runs Lighthouse, takes screenshots &amp; generates HAR.
                </td>
                <td className="p-3.5 font-mono text-emerald-400">
                  Hard cgroup limits (1.5GB RAM, 2 vCPU); Auto-scales 10 to 60 workers on queue depth.
                </td>
              </tr>

              <tr className="hover:bg-slate-900/50">
                <td className="p-3.5 font-bold font-mono text-sky-300 flex items-center gap-2">
                  <Lock className="w-4 h-4 text-rose-400 shrink-0" />
                  Outbound Egress Proxy
                </td>
                <td className="p-3.5 font-mono text-slate-400">Smokescreen Egress Proxy</td>
                <td className="p-3.5 text-slate-300">
                  Enforces DNS pinning at TCP connect time; blocks SSRF probes to internal IPs (10.0.0.0/8, 169.254.169.254).
                </td>
                <td className="p-3.5 font-mono text-emerald-400">
                  Instant connection termination; Zero private IP leak guarantee.
                </td>
              </tr>

              <tr className="hover:bg-slate-900/50">
                <td className="p-3.5 font-bold font-mono text-sky-300 flex items-center gap-2">
                  <Database className="w-4 h-4 text-amber-400 shrink-0" />
                  Dual-Layer Storage
                </td>
                <td className="p-3.5 font-mono text-slate-400">Redis Enterprise + TimescaleDB PostgreSQL</td>
                <td className="p-3.5 text-slate-300">
                  Redis holds short-lived execution state &amp; locks. TimescaleDB stores persistent time-series audit logs &amp; metrics.
                </td>
                <td className="p-3.5 font-mono text-emerald-400">
                  PgBouncer pooler (2,000 connections); Redis sub-millisecond status lookups.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Execution Timeline */}
      <div id="execution-timeline">
        <Timeline events={ARCHITECTURE_TIMELINE_EVENTS} title="Audit Job Asynchronous Lifecycle Timeline" />
      </div>

      {/* Sequence Diagram Section */}
      <div id="sequence-diagram" className="space-y-4">
        <h2 className="text-xl font-bold text-white flex items-center gap-2">
          <Zap className="w-5 h-5 text-amber-400" />
          3. End-to-End Sequence Diagram
        </h2>
        <p className="text-xs text-slate-400 leading-relaxed font-sans">
          This sequence illustrates the exact lifecycle of an audit request: from initial API POST submission through Redis idempotency checks, SQS queueing, headless browser execution, SSRF-filtered egress, and final webhook notification dispatch.
        </p>

        <MermaidDiagram chart={SEQUENCE_DIAGRAM_MERMAID} title="Page Pulse End-to-End Audit Sequence Flow" id="arch-sequence-flow" />
      </div>

      {/* Data Flow & Retention Policy */}
      <div id="data-retention" className="p-6 rounded-xl bg-slate-900/60 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <CheckCircle2 className="w-5 h-5 text-emerald-400" />
          Data Lifecycle &amp; Retention Matrix
        </h3>
        <p className="text-xs text-slate-300 leading-relaxed font-sans">
          To manage storage costs while preserving historical reporting, Page Pulse enforces strict automated data tiering:
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-sky-400 font-bold block mb-1">HOT CACHE TIER (REDIS)</span>
            <p className="text-slate-400 text-[11px] font-sans">
              Audit job status, idempotency locks, active progress %. TTL = 15 minutes. Automatically evicted post completion.
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-indigo-400 font-bold block mb-1">ANALYTICAL TIER (TIMESCALEDB)</span>
            <p className="text-slate-400 text-[11px] font-sans">
              Core Web Vitals scores, HTTP metrics, timing breakdowns. Retention = 90 days with TimescaleDB chunk compression (78% savings).
            </p>
          </div>

          <div className="p-4 rounded-lg bg-slate-950 border border-slate-800">
            <span className="text-emerald-400 font-bold block mb-1">ARTIFACT TIER (AWS S3 / GCS)</span>
            <p className="text-slate-400 text-[11px] font-sans">
              Full page WebP screenshots, HAR network recordings, DOM trees. S3 Lifecycle rule transitions to Glacier after 30 days.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
