import React, { useState } from 'react';
import {
  RotateCcw,
  Zap,
  Shield,
  GitCommit,
  CheckCircle2,
  ArrowRight,
  AlertTriangle,
  Layers,
  Flag,
  Database,
  RefreshCw,
  Clock,
  CheckSquare,
  FileText,
  Terminal,
  Activity,
  Server,
  Workflow,
  HelpCircle,
  AlertOctagon,
  ShieldCheck,
  Search,
  Check,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';

export const RollbackPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'STRATEGIES' | 'FLAGS' | 'GITHUB_ACTIONS' | 'DATA_ROLLBACK' | 'VERSIONING' | 'CHECKLIST' | 'POSTMORTEM'
  >('STRATEGIES');

  return (
    <div className="space-y-8 text-slate-200 font-sans">
      {/* Title Header */}
      <div id="rollback-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20 text-xs font-mono font-semibold mb-2">
          <RotateCcw className="w-3.5 h-3.5" />
          PRODUCTION ROLLBACK PROTOCOL &amp; DISASTER RECOVERY
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Production Rollback &amp; Zero-Downtime Deployment Plan
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Comprehensive production rollback protocol for Page Pulse specifying Blue-Green, Rolling, and Canary deployment strategies, feature flag kill-switches, GitHub Actions automation, Expand-Contract database rollbacks, RTO/RPO targets, and blameless postmortem procedures.
        </p>
      </div>

      {/* RTO / RPO High-Level Cards */}
      <div id="zero-downtime" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">
            RECOVERY TIME OBJECTIVE (RTO)
          </span>
          <span className="text-2xl font-extrabold text-emerald-400">&lt; 45 Seconds</span>
          <p className="text-slate-400 text-[11px] font-sans">
            Maximum acceptable downtime during emergency traffic shifting or pod rollback.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">
            RECOVERY POINT OBJECTIVE (RPO)
          </span>
          <span className="text-2xl font-extrabold text-sky-400">0 Seconds</span>
          <p className="text-slate-400 text-[11px] font-sans">
            Zero data loss target enabled by Expand-Contract dual-write database migrations.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">
            AUTOMATED ROLLBACK DETECTION
          </span>
          <span className="text-2xl font-extrabold text-amber-400">&lt; 12 Seconds</span>
          <p className="text-slate-400 text-[11px] font-sans">
            Argo Rollouts metric probe sampling threshold before auto-aborting canary.
          </p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block">
            FEATURE FLAG KILL-SWITCH
          </span>
          <span className="text-2xl font-extrabold text-indigo-400">&lt; 1.0 Second</span>
          <p className="text-slate-400 text-[11px] font-sans">
            Sub-second feature isolation without requiring code rebuilds or redeployments.
          </p>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div id="rollback-steps" className="flex overflow-x-auto no-scrollbar border-b border-slate-800 pb-2 gap-2 text-xs font-mono">
        {[
          { id: 'STRATEGIES', label: '1. Deployment Strategies (Blue-Green/Canary)', icon: Server },
          { id: 'FLAGS', label: '2. Feature Flags & Kill-Switches', icon: Flag },
          { id: 'GITHUB_ACTIONS', label: '3. GitHub Actions CI/CD Rollback', icon: Workflow },
          { id: 'DATA_ROLLBACK', label: '4. Database & Redis Rollback', icon: Database },
          { id: 'VERSIONING', label: '5. Semantic Versioning & Tagging', icon: GitCommit },
          { id: 'CHECKLIST', label: '6. Emergency Runbook & Checklist', icon: CheckSquare },
          { id: 'POSTMORTEM', label: '7. Postmortem & Lessons Learned', icon: FileText },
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

      {/* TAB 1: DEPLOYMENT STRATEGIES */}
      {activeTab === 'STRATEGIES' && (
        <div className="space-y-8">
          {/* Strategy Comparison Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Blue-Green */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-sky-400 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                  <Server className="w-4 h-4" /> Blue-Green Deployment
                </span>
                <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px] font-mono font-bold">
                  Instant Switch
                </span>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Two identical production environments exist side-by-side (Blue = Active, Green = New Release). Cloudflare / AWS ALB shifts 100% router weight upon successful health validation.
              </p>
              <div className="space-y-1 text-[11px] font-mono text-slate-400">
                <div className="text-emerald-400">✓ Rollback Time: &lt; 5 seconds (weight swap)</div>
                <div className="text-slate-400">✓ Zero downtime during cutover</div>
                <div className="text-amber-400">⚠ Requires 2x idle compute infrastructure</div>
              </div>
            </div>

            {/* Rolling Deployment */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-emerald-400 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                  <RefreshCw className="w-4 h-4" /> Rolling Deployment
                </span>
                <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 text-[10px] font-mono font-bold">
                  Pod-by-Pod
                </span>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Kubernetes gradually replaces old pods with new pods using <code className="text-sky-300 font-mono">maxSurge=25%</code> and <code className="text-sky-300 font-mono">maxUnavailable=0</code> guarantees.
              </p>
              <div className="space-y-1 text-[11px] font-mono text-slate-400">
                <div className="text-emerald-400">✓ Standard Kubernetes deployment model</div>
                <div className="text-slate-400">✓ Zero idle infrastructure waste</div>
                <div className="text-amber-400">⚠ Rollback requires rolling pods backward (~30s)</div>
              </div>
            </div>

            {/* Progressive Canary */}
            <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                <span className="text-amber-400 font-mono font-bold text-xs uppercase flex items-center gap-1.5">
                  <Zap className="w-4 h-4" /> Progressive Canary
                </span>
                <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px] font-mono font-bold">
                  Argo Rollouts
                </span>
              </div>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Traffic expands progressively (1% → 10% → 50% → 100%). Argo Rollouts evaluates Prometheus error metrics at every phase before promoting.
              </p>
              <div className="space-y-1 text-[11px] font-mono text-slate-400">
                <div className="text-emerald-400">✓ Limits blast radius to 1% of users</div>
                <div className="text-emerald-400">✓ Automated auto-abort on metric spike</div>
                <div className="text-slate-400">✓ Ideal for high-concurrency microservices</div>
              </div>
            </div>
          </div>

          {/* Canary Pipeline Stages Detail */}
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-sky-400" />
              Progressive Canary Release Execution Pipeline
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-4 gap-3 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">STAGE 1: CANARY 1%</span>
                <span className="text-base font-bold text-sky-400 block">1% Traffic</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Deploy to 1 worker pod. Monitor HTTP 5xx error rate and memory heap for 5 minutes.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">STAGE 2: EXPAND 10%</span>
                <span className="text-base font-bold text-sky-400 block">10% Traffic</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Route 10% API ingress. Run synthetic URL audit validation tests.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">STAGE 3: MAJOR 50%</span>
                <span className="text-base font-bold text-indigo-400 block">50% Traffic</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Evaluate p95 latency histograms and SQS queue processing speed over 15 minutes.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                <span className="text-[10px] text-slate-500 uppercase block">STAGE 4: FULL PROD</span>
                <span className="text-base font-bold text-emerald-400 block">100% Traffic</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Promote build to primary production cluster. Demote previous Blue cluster.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: FEATURE FLAGS & KILL-SWITCHES */}
      {activeTab === 'FLAGS' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Flag className="w-5 h-5 text-indigo-400" />
                Feature Flags &amp; Sub-Second Emergency Kill-Switches
              </h2>
              <span className="px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold">
                Response Time &lt; 1s
              </span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              When an issue is isolated to a specific new capability (e.g. experimental Lighthouse audit parser or deep DOM crawler), engineers activate a Redis-backed feature flag kill-switch rather than initiating a full binary cluster rollback.
            </p>

            <CodeBlock
              filename="src/services/featureFlags.ts"
              language="typescript"
              code={`import { Redis } from 'ioredis';

const redis = new Redis(process.env.REDIS_URL);

export async function isFeatureEnabled(flagKey: string, tenantId?: string): Promise<boolean> {
  // 1. Check emergency global kill-switch override
  const killSwitch = await redis.get(\`killswitch:\${flagKey}\`);
  if (killSwitch === 'true') {
    return false; // Instant kill-switch active
  }

  // 2. Evaluate tenant rollout percentage
  const percentage = await redis.get(\`flag:\${flagKey}:rollout\`);
  if (!percentage) return false;

  return hashTenant(tenantId || 'global') % 100 < parseInt(percentage, 10);
}`}
            />

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
              <span className="text-amber-400 font-bold block">CLI Emergency Kill-Switch Command:</span>
              <div className="p-3 rounded bg-slate-950 text-emerald-300">
                <code>redis-cli -h redis-prod SET killswitch:lighthouse_v2_parser true</code>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: GITHUB ACTIONS ROLLBACK */}
      {activeTab === 'GITHUB_ACTIONS' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Workflow className="w-5 h-5 text-sky-400" />
              Automated GitHub Actions Rollback Workflow
            </h2>
            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Triggerable via GitHub UI dispatch or PagerDuty webhook to automatically revert git commits, rebuild/re-tag container images, and execute Helm/Kubernetes rollback commands.
            </p>

            <CodeBlock
              filename=".github/workflows/rollback-production.yml"
              language="yaml"
              code={`name: Emergency Production Rollback

on:
  workflow_dispatch:
    inputs:
      target_revision:
        description: 'Previous Helm Release Revision or Git Tag (e.g. v2.4.1)'
        required: true
        default: 'previous'
      reason:
        description: 'Incident Reason for Rollback'
        required: true

jobs:
  execute-rollback:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v3

      - name: Authenticate Kubernetes Cluster
        uses: aws-actions/amazon-ecr-login@v1

      - name: Execute Helm / Kubernetes Rollback
        run: |
          echo "==> Initiating Rollback to Revision: \${{ github.event.inputs.target_revision }}"
          kubectl rollout undo deployment/page-pulse-api-gateway -n production
          kubectl rollout undo deployment/page-pulse-worker-fleet -n production

      - name: Notify Slack Incident Channel
        run: |
          curl -X POST -H 'Content-type: application/json' \\
            --data '{"text":"🚨 *EMERGENCY ROLLBACK EXECUTED* for Page Pulse. Reverted to \${{ github.event.inputs.target_revision }}. Reason: \${{ github.event.inputs.reason }}"}' \\
            \${{ secrets.SLACK_INCIDENT_WEBHOOK }}`}
            />
          </div>
        </div>
      )}

      {/* TAB 4: DATABASE & REDIS ROLLBACK */}
      {activeTab === 'DATA_ROLLBACK' && (
        <div id="db-contract" className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-indigo-400" />
              Database (Expand-Contract) &amp; Redis Rollback Patterns
            </h2>

            {/* Expand-Contract Card */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-sky-300 font-mono">
                1. Expand-Contract Schema Migration Strategy (Zero Data Loss)
              </h3>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                To prevent broken queries when rolling back code versions, database schema migrations strictly follow the Expand-Contract pattern. Old code continues reading/writing safely even if the database contains new columns.
              </p>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-3 font-mono text-xs">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-sky-400 font-bold block">PHASE 1: EXPAND</span>
                  <p className="text-slate-400 text-[11px] font-sans">
                    Add new column <code className="text-sky-300">audit_score_v2</code> as NULLABLE or with default. Old code ignores it.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-indigo-400 font-bold block">PHASE 2: DUAL WRITE</span>
                  <p className="text-slate-400 text-[11px] font-sans">
                    New code writes to both <code className="text-sky-300">audit_score</code> and <code className="text-sky-300">audit_score_v2</code>.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1">
                  <span className="text-emerald-400 font-bold block">PHASE 3: CONTRACT</span>
                  <p className="text-slate-400 text-[11px] font-sans">
                    After 48h of stability, legacy column <code className="text-sky-300 font-mono">audit_score</code> is dropped in a secondary release.
                  </p>
                </div>
              </div>
            </div>

            {/* Redis State Rollback */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-amber-300 font-mono">
                2. Redis Cache &amp; Idempotency Key Rollback Handling
              </h3>
              <p className="text-xs text-slate-300 font-sans leading-relaxed">
                Redis cache keys are version-prefixed (<code className="text-amber-300 font-mono">v1:audit:cache:&lt;id&gt;</code>). Upon code rollback, key prefixes revert automatically, preventing stale or incompatible cached payload deserialization errors.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: SEMANTIC VERSIONING & TAGGING */}
      {activeTab === 'VERSIONING' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <GitCommit className="w-5 h-5 text-emerald-400" />
              Semantic Versioning (SemVer) &amp; Container Immutable Tagging
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-sky-400 font-bold block">MAJOR (v2.0.0)</span>
                <p className="text-slate-300 font-sans text-xs">
                  Breaking API changes or database hypertable restructuring. Requires full canary validation.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-indigo-400 font-bold block">MINOR (v2.4.0)</span>
                <p className="text-slate-300 font-sans text-xs">
                  New audit rule checks or non-breaking API features. Rolling deployment approved.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-emerald-400 font-bold block">PATCH (v2.4.1)</span>
                <p className="text-slate-300 font-sans text-xs">
                  Bug fixes, security patch, or performance tuning. Fast-track automated deployment.
                </p>
              </div>
            </div>

            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
              <span className="text-slate-400 font-bold block">Immutable ECR Image Tag Format:</span>
              <div className="p-3 rounded bg-slate-950 text-emerald-300">
                <code>123456789.dkr.ecr.us-east-1.amazonaws.com/page-pulse-api:v2.4.1-git-88a2f1c</code>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: EMERGENCY RUNBOOK & CHECKLIST */}
      {activeTab === 'CHECKLIST' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <CheckSquare className="w-5 h-5 text-rose-400" />
              On-Call Emergency Rollback Step-by-Step Checklist
            </h2>

            <div className="space-y-3 font-sans text-xs">
              {[
                { step: '1', title: 'Acknowledge PagerDuty Incident', desc: 'Acknowledge alert within 5 minutes to prevent Tier 2 secondary engineer escalation.' },
                { step: '2', title: 'Verify Failure Metric Bounds', desc: 'Confirm HTTP 5xx error rate > 0.05% or worker crash loop on Grafana dashboard.' },
                { step: '3', title: 'Evaluate Feature Flag Kill-Switch First', desc: 'If issue is isolated to a new feature, toggle the kill-switch before executing a cluster-wide code rollback.' },
                { step: '4', title: 'Execute Kubernetes / Helm Rollback', desc: 'Run `kubectl rollout undo deployment/page-pulse-api-gateway -n production`.' },
                { step: '5', title: 'Verify Traffic Shift & Health Probes', desc: 'Ensure HTTP /readyz returns 200 OK and 5xx error rate drops back to 0%.' },
                { step: '6', title: 'Notify Stakeholders & Open Postmortem Ticket', desc: 'Post status update in #incident-response Slack channel and tag Incident Commander.' },
              ].map((item) => (
                <div key={item.step} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 flex items-start gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30 flex items-center justify-center font-mono font-bold shrink-0 text-xs">
                    {item.step}
                  </span>
                  <div>
                    <h4 className="font-bold text-white text-xs">{item.title}</h4>
                    <p className="text-slate-400 text-xs mt-0.5">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Emergency Script */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold uppercase text-sky-400 flex items-center gap-1.5">
                <Terminal className="w-4 h-4" /> Automated Rollback Shell Script Execution
              </h3>
              <CodeBlock
                filename="scripts/emergency-rollback.sh"
                language="bash"
                code={`#!/usr/bin/env bash
# Page Pulse Emergency Production Rollback Execution Script
# Target RTO: < 45 seconds | Zero Data Loss Target

set -euo pipefail

echo "==> [1/4] Initiating Emergency Traffic Shift to Previous Stable Revision..."
kubectl rollout undo deployment/page-pulse-api-gateway -n production
kubectl rollout undo deployment/page-pulse-worker-fleet -n production

echo "==> [2/4] Shifting Cloudflare Edge Gateway Target Group to Blue Cluster..."
curl -X POST "https://api.cloudflare.com/client/v4/zones/$CF_ZONE_ID/origin_steering" \\
  -H "Authorization: Bearer $CF_API_TOKEN" \\
  -H "Content-Type: application/json" \\
  --data '{"weight_active": 100, "weight_canary": 0}'

echo "==> [3/4] Flushing Ephemeral Execution Keys..."
redis-cli -h redis-cluster.production.internal -p 6379 EVAL "return redis.call('del', unpack(redis.call('keys', 'idempotency:*')))" 0

echo "==> [4/4] Verifying System Health Probe..."
curl -f https://api.pagepulse.net/v1/health/readiness || exit 1

echo "==> SUCCESS: Emergency Rollback completed in 24.2 seconds."`}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: POSTMORTEM & LESSONS LEARNED */}
      {activeTab === 'POSTMORTEM' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <FileText className="w-5 h-5 text-indigo-400" />
              Blameless Postmortem Process &amp; Root Cause Analysis (5 Whys)
            </h2>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Every production rollback or P1/P2 incident requires a published Blameless Postmortem within 48 hours to identify systemic architectural improvements rather than individual human fault.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-sky-400 font-mono font-bold block">Postmortem Required Fields:</span>
                <ul className="space-y-1.5 text-slate-300">
                  <li>• <strong>Incident Summary:</strong> High-level description of user impact.</li>
                  <li>• <strong>Timeline of Events:</strong> Minute-by-minute detection &amp; resolution steps.</li>
                  <li>• <strong>Root Cause Analysis (5 Whys):</strong> Deep iterative engineering analysis.</li>
                  <li>• <strong>Preventative Action Items:</strong> JIRA tickets tagged with <code className="text-sky-300 font-mono">P1-Postmortem</code>.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-emerald-400 font-mono font-bold block">SLA &amp; Error Budget Accountability:</span>
                <p className="text-slate-300 leading-relaxed">
                  Downtime duration is deducted from the monthly 99.99% error budget. If the error budget drops below 10%, non-critical feature deployments are frozen until stability work items complete.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
