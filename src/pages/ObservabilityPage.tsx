import React, { useState } from 'react';
import { GrafanaDashboardMock } from '../components/GrafanaDashboardMock';
import {
  Activity,
  Clock,
  ShieldAlert,
  Cpu,
  BarChart2,
  Bell,
  Eye,
  CheckCircle2,
  Network,
  Terminal,
  Server,
  Layers,
  Heart,
  FileCode,
  Users,
  TrendingUp,
  AlertOctagon,
  ShieldCheck,
  Search,
  Filter,
  Check,
  RefreshCw,
  Code2,
} from 'lucide-react';

export const ObservabilityPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'DASHBOARD' | 'SLO' | 'TRACING' | 'HEALTH' | 'LOGGING' | 'ONCALL' | 'CAPACITY'
  >('DASHBOARD');

  return (
    <div className="space-y-8 text-slate-200 font-sans">
      {/* Title Header */}
      <div id="obs-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold mb-2">
          <Activity className="w-3.5 h-3.5" />
          OBSERVABILITY &amp; TELEMETRY ENGINE
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Complete Observability Plan &amp; SLA Framework
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Production-grade telemetry architecture for Page Pulse utilizing OpenTelemetry distributed tracing, Prometheus metrics, Grafana dashboards, structured JSON logging, Kubernetes probes, and PagerDuty incident response escalation.
        </p>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-slate-800 pb-2 gap-2 text-xs font-mono">
        {[
          { id: 'DASHBOARD', label: '1. Dashboards & RED/USE', icon: BarChart2 },
          { id: 'SLO', label: '2. SLIs / SLOs & Error Budgets', icon: ShieldCheck },
          { id: 'TRACING', label: '3. OTel Tracing Architecture', icon: Network },
          { id: 'HEALTH', label: '4. Health Probes (/healthz)', icon: Heart },
          { id: 'LOGGING', label: '5. Structured JSON Logging', icon: Terminal },
          { id: 'ONCALL', label: '6. On-Call Escalation & Runbooks', icon: Bell },
          { id: 'CAPACITY', label: '7. Capacity Planning (500 Users)', icon: TrendingUp },
        ].map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`flex items-center gap-2 px-3.5 py-2 rounded-lg transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-sky-500/20 text-sky-300 font-bold border border-sky-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-900 border border-transparent'
              }`}
            >
              <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-sky-400' : 'text-slate-500'}`} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: DASHBOARDS & PROMETHEUS METRICS */}
      {activeTab === 'DASHBOARD' && (
        <div className="space-y-8">
          {/* Live Grafana Mock */}
          <div id="grafana-dashboard">
            <GrafanaDashboardMock />
          </div>

          {/* Golden Signals / RED / USE Matrix Explanation */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-sky-400 font-mono font-bold text-xs uppercase">
                <Activity className="w-4 h-4" />
                The 4 Golden Signals
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                <li><strong className="text-white">1. Latency:</strong> Time taken to process audit requests (Target: p95 &lt; 500ms).</li>
                <li><strong className="text-white">2. Traffic:</strong> Demand placed on system (RPS, concurrent active MicroVMs).</li>
                <li><strong className="text-white">3. Errors:</strong> Rate of failing HTTP requests (4xx user error vs 5xx server fault).</li>
                <li><strong className="text-white">4. Saturation:</strong> Memory/CPU cgroup bounds and DB connection limits.</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400 font-mono font-bold text-xs uppercase">
                <BarChart2 className="w-4 h-4" />
                RED Method (Application Focus)
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                <li><strong className="text-white">Rate:</strong> Requests processed per second (`http_requests_total`).</li>
                <li><strong className="text-white">Errors:</strong> Count of failed executions (`http_requests_5xx_total`).</li>
                <li><strong className="text-white">Duration:</strong> Histogram of request durations (`http_request_duration_seconds`).</li>
              </ul>
            </div>

            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center gap-2 text-amber-400 font-mono font-bold text-xs uppercase">
                <Cpu className="w-4 h-4" />
                USE Method (Infrastructure Focus)
              </div>
              <ul className="space-y-2 text-xs text-slate-300 font-sans">
                <li><strong className="text-white">Utilization:</strong> % time resources are busy (CPU %, Memory working set).</li>
                <li><strong className="text-white">Saturation:</strong> Queue depth, waiting worker threads, SQS visible messages.</li>
                <li><strong className="text-white">Errors:</strong> TCP retransmits, OOMKilled events, DB socket errors.</li>
              </ul>
            </div>
          </div>

          {/* Prometheus Metrics Specification Table */}
          <div id="alert-rules" className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Code2 className="w-5 h-5 text-sky-400" />
              Prometheus Metrics Catalog &amp; Exact PromQL Queries
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3.5">Metric Name</th>
                    <th className="p-3.5">Type</th>
                    <th className="p-3.5">Labels</th>
                    <th className="p-3.5">PromQL Query</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300 font-sans font-mono text-[11px]">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`http_requests_total`</td>
                    <td className="p-3.5 text-amber-400">Counter</td>
                    <td className="p-3.5 text-slate-400">`method, route, status`</td>
                    <td className="p-3.5 text-emerald-300">`sum(rate(http_requests_total[5m])) by (status)`</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`http_request_duration_seconds`</td>
                    <td className="p-3.5 text-indigo-400">Histogram</td>
                    <td className="p-3.5 text-slate-400">`route, status, le`</td>
                    <td className="p-3.5 text-emerald-300">`histogram_quantile(0.95, sum(rate(http_request_duration_seconds_bucket[5m])) by (le))`</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`worker_active_browser_contexts`</td>
                    <td className="p-3.5 text-rose-400">Gauge</td>
                    <td className="p-3.5 text-slate-400">`pod_name, node_id`</td>
                    <td className="p-3.5 text-emerald-300">`sum(worker_active_browser_contexts)`</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`sqs_queue_depth_messages`</td>
                    <td className="p-3.5 text-rose-400">Gauge</td>
                    <td className="p-3.5 text-slate-400">`queue_name`</td>
                    <td className="p-3.5 text-emerald-300">{'sqs_queue_depth_messages{queue_name="audit-jobs"}'}</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`db_connection_pool_active`</td>
                    <td className="p-3.5 text-rose-400">Gauge</td>
                    <td className="p-3.5 text-slate-400">`pool_name`</td>
                    <td className="p-3.5 text-emerald-300">`db_connection_pool_active / db_connection_pool_max * 100`</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: SLO / SLI / SLA & ERROR BUDGETS */}
      {activeTab === 'SLO' && (
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-emerald-400" />
              Service Level Indicators (SLIs), Objectives (SLOs) &amp; SLAs
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3.5">SLI Metric</th>
                    <th className="p-3.5">SLO Target</th>
                    <th className="p-3.5">SLA Contract</th>
                    <th className="p-3.5">Measurement Method</th>
                    <th className="p-3.5">Error Budget Policy</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300 font-sans">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold font-mono text-sky-300">API Gateway Availability</td>
                    <td className="p-3.5 font-mono text-emerald-400 font-bold">99.99% (4 9s)</td>
                    <td className="p-3.5 font-mono text-amber-300 font-bold">99.90%</td>
                    <td className="p-3.5 text-slate-300">Percentage of non-5xx HTTP responses at ingress.</td>
                    <td className="p-3.5 text-slate-400 font-mono">Max 4.38 minutes downtime / month before deployment freeze.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold font-mono text-sky-300">API Ingestion Latency (p95)</td>
                    <td className="p-3.5 font-mono text-emerald-400 font-bold">&lt; 500ms</td>
                    <td className="p-3.5 font-mono text-amber-300 font-bold">&lt; 1,000ms</td>
                    <td className="p-3.5 text-slate-300">Envoy Gateway HTTP response histogram.</td>
                    <td className="p-3.5 text-slate-400 font-mono">Alert if &gt; 0.1% requests exceed 500ms over 5m window.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold font-mono text-sky-300">Audit Processing SLA (p99)</td>
                    <td className="p-3.5 font-mono text-emerald-400 font-bold">&lt; 10.0s</td>
                    <td className="p-3.5 font-mono text-amber-300 font-bold">&lt; 20.0s</td>
                    <td className="p-3.5 text-slate-300">Worker span duration in OpenTelemetry trace.</td>
                    <td className="p-3.5 text-slate-400 font-mono">Triggers automatic MicroVM worker pool auto-scaling.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold font-mono text-sky-300">SSRF Detection Accuracy</td>
                    <td className="p-3.5 font-mono text-emerald-400 font-bold">100.0% Block</td>
                    <td className="p-3.5 font-mono text-amber-300 font-bold">100.0% Block</td>
                    <td className="p-3.5 text-slate-300">Smokescreen TCP egress proxy connection logs.</td>
                    <td className="p-3.5 text-slate-400 font-mono">Immediate P1 security page if internal IP connect allowed.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          {/* Error Budget Burn Rate Policy */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <AlertOctagon className="w-4 h-4 text-rose-400" />
              Error Budget Burn Rate Multipliers &amp; PagerDuty Triggers
            </h3>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">
              Page Pulse enforces Google SRE Multi-Window Multi-Burn-Rate alerting. When error budget burns rapidly, automated alerts trigger based on burn rate multipliers:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-rose-400 font-bold block">14.4x Burn Rate (1-Hour)</span>
                <span className="text-slate-400 text-[11px] block">Consumes 2% budget in 1 hour</span>
                <span className="text-rose-300 text-[10px] font-bold">Action: Immediate P1 Page to On-Call</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-amber-400 font-bold block">6x Burn Rate (6-Hour)</span>
                <span className="text-slate-400 text-[11px] block">Consumes 5% budget in 6 hours</span>
                <span className="text-amber-300 text-[10px] font-bold">Action: P2 Ticket to On-Duty Engineer</span>
              </div>
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-sky-400 font-bold block">1x Burn Rate (30-Day)</span>
                <span className="text-slate-400 text-[11px] block">Consumes 100% budget over 30 days</span>
                <span className="text-sky-300 text-[10px] font-bold">Action: Feature deployment freeze policy</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: OPENTELEMETRY TRACING ARCHITECTURE */}
      {activeTab === 'TRACING' && (
        <div id="opentelemetry" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Network className="w-5 h-5 text-indigo-400" />
              Distributed Tracing &amp; W3C Context Propagation Flow
            </h2>

            {/* Architecture Flow Diagram */}
            <div className="p-4 rounded-xl bg-[#070a13] border border-slate-800 font-mono text-xs text-slate-300 space-y-3 overflow-x-auto">
              <div className="text-[11px] text-indigo-400 font-bold uppercase tracking-wider mb-2">
                OpenTelemetry End-to-End Trace Propagation Path:
              </div>
              <div className="flex items-center gap-2 min-w-max">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 text-center">
                  <div className="text-sky-400 font-bold">1. Client / Browser</div>
                  <div className="text-[10px] text-slate-500">Injects `traceparent`</div>
                </div>
                <div className="text-slate-500 font-bold">→</div>
                <div className="p-3 rounded-lg bg-slate-900 border border-sky-500/40 text-center">
                  <div className="text-sky-300 font-bold">2. Envoy / FastAPI Gateway</div>
                  <div className="text-[10px] text-slate-500">Extracts context span</div>
                </div>
                <div className="text-slate-500 font-bold">→</div>
                <div className="p-3 rounded-lg bg-slate-900 border border-amber-500/40 text-center">
                  <div className="text-amber-300 font-bold">3. AWS SQS Message</div>
                  <div className="text-[10px] text-slate-500">Headers: `W3CTraceContext`</div>
                </div>
                <div className="text-slate-500 font-bold">→</div>
                <div className="p-3 rounded-lg bg-slate-900 border border-emerald-500/40 text-center">
                  <div className="text-emerald-300 font-bold">4. Playwright Worker</div>
                  <div className="text-[10px] text-slate-500">Parent Span: worker_exec</div>
                </div>
                <div className="text-slate-500 font-bold">→</div>
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-700 text-center">
                  <div className="text-indigo-400 font-bold">5. OTel Collector / Jaeger</div>
                  <div className="text-[10px] text-slate-500">Exports to Grafana Tempo</div>
                </div>
              </div>
            </div>

            {/* Trace Parent Format Code Snippet */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
              <span className="text-slate-400 font-bold block">W3C Trace Parent Header Specification:</span>
              <div className="p-3 rounded bg-slate-950 text-emerald-300">
                <code>traceparent: 00-4bf92f3577b34da6a3ce929d0e0e4736-00f067aa0ba902b7-01</code>
              </div>
              <p className="text-[11px] text-slate-400 font-sans">
                Components: Version (`00`) - TraceID (128-bit) - ParentSpanID (64-bit) - TraceFlags (`01` sampled).
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HEALTH PROBES (/healthz, /readyz, /startupz) */}
      {activeTab === 'HEALTH' && (
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Heart className="w-5 h-5 text-rose-400" />
              Kubernetes Pod Health Probes Specification
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-sky-400 font-bold text-sm">GET /livez</span>
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px]">Liveness Probe</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  Checks if event loop is unblocked and Python process is alive.
                </p>
                <div className="p-2 rounded bg-slate-900 text-emerald-400 text-[10px]">
                  HTTP 200 {"{ \"status\": \"alive\" }"}
                </div>
                <p className="text-slate-500 text-[10px]">
                  Failure threshold: 3 checks (10s period) -&gt; K8s kills pod.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-emerald-400 font-bold text-sm">GET /readyz</span>
                  <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px]">Readiness Probe</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  Verifies active Redis connection pool and PostgreSQL readiness.
                </p>
                <div className="p-2 rounded bg-slate-900 text-emerald-400 text-[10px]">
                  HTTP 200 {"{ \"redis\": \"ok\", \"db\": \"ok\" }"}
                </div>
                <p className="text-slate-500 text-[10px]">
                  Failure threshold: 2 checks -&gt; Removes pod from Service Endpoints.
                </p>
              </div>

              <div className="p-5 rounded-xl bg-slate-950 border border-slate-800 space-y-3">
                <div className="flex justify-between items-center border-b border-slate-800 pb-2">
                  <span className="text-amber-400 font-bold text-sm">GET /startupz</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">Startup Probe</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  Allows 30s initial boot time for Playwright Chromium binaries loading.
                </p>
                <div className="p-2 rounded bg-slate-900 text-emerald-400 text-[10px]">
                  HTTP 200 {"{ \"chromium\": \"ready\" }"}
                </div>
                <p className="text-slate-500 text-[10px]">
                  Failure threshold: 30 checks (1s period) before declaring boot failure.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: STRUCTURED LOGGING */}
      {activeTab === 'LOGGING' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-sky-400" />
              Structured JSON Log Schema &amp; Correlation ID Format
            </h2>

            <div className="p-4 rounded-xl bg-[#070a13] border border-slate-800 font-mono text-xs text-slate-200 overflow-x-auto space-y-2">
              <div className="text-[10px] text-slate-500 font-bold uppercase">Standard Production JSON Log Payload:</div>
              <pre className="text-emerald-300 leading-snug">
{`{
  "timestamp": "2026-07-25T00:01:22.412Z",
  "level": "INFO",
  "service": "page-pulse-audit-worker",
  "trace_id": "4bf92f3577b34da6a3ce929d0e0e4736",
  "span_id": "00f067aa0ba902b7",
  "correlation_id": "req-99a1f2-882b",
  "event_type": "AUDIT_COMPLETED",
  "target_url": "https://example.com",
  "http_status": 200,
  "duration_ms": 3420,
  "metrics": {
    "tti_ms": 1200,
    "cls_score": 0.02,
    "dom_nodes": 1420
  }
}`}
              </pre>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: ON-CALL ESCALATION */}
      {activeTab === 'ONCALL' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Bell className="w-5 h-5 text-amber-400" />
              On-Call Incident Escalation &amp; PagerDuty Matrix
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-rose-400 font-bold">TIER 1: PRIMARY ON-CALL</span>
                  <span className="px-2 py-0.5 rounded bg-rose-500/20 text-rose-300 text-[10px]">Response &lt; 5m</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  SRE / DevOps Engineer on weekly shift rotation via PagerDuty mobile app &amp; phone call.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-amber-400 font-bold">TIER 2: SECONDARY TECH LEAD</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">Response &lt; 15m</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  Staff Infrastructure Engineer auto-notified if Tier 1 does not acknowledge incident in 15 mins.
                </p>
              </div>

              <div className="p-4 rounded-lg bg-slate-900 border border-slate-800 space-y-2">
                <div className="flex justify-between items-center">
                  <span className="text-sky-400 font-bold">TIER 3: VP OF ENGINEERING</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-sky-300 text-[10px]">Response &lt; 30m</span>
                </div>
                <p className="text-slate-300 font-sans text-xs">
                  Executive escalation for P1 incidents exceeding 30 minutes downtime affecting enterprise SLAs.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: CAPACITY PLANNING */}
      {activeTab === 'CAPACITY' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-emerald-400" />
              Capacity Planning Calculations (10,000 req/day &amp; 500 Concurrent Users)
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono">
                <span className="text-sky-400 font-bold block">10,000 Audits / Day Sizing:</span>
                <p className="text-slate-300 font-sans">
                  Average throughput: ~0.115 requests / second.<br />
                  Peak burst multiplier (5x): ~0.6 requests / second.<br />
                  Daily storage requirement: ~1.2 GB / day in TimescaleDB (with compression enabled).
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono">
                <span className="text-amber-400 font-bold block">500 Concurrent Users Sizing:</span>
                <p className="text-slate-300 font-sans">
                  Target active Playwright browser contexts: ~50 concurrent MicroVM instances.<br />
                  RAM Allocation: 50 pods * 1.5 GB RAM = 75 GB cluster memory limit.<br />
                  Network Egress Bandwidth: 500 concurrent audits * 1.2 MB / page = ~600 MB/s burst.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
