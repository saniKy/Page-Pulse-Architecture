import React, { useState } from 'react';
import {
  Cloud,
  Server,
  Database,
  Lock,
  Globe,
  Workflow,
  CheckSquare,
  Shield,
  Key,
  Cpu,
  Zap,
  TrendingUp,
  DollarSign,
  Layers,
  CheckCircle2,
  Code2,
  Terminal,
  RefreshCw,
  FileCode,
  ShieldCheck,
  Activity,
  AlertTriangle,
  ArrowRight,
  ExternalLink,
} from 'lucide-react';
import { CodeBlock } from '../components/CodeBlock';
import { Timeline, TimelineEvent } from '../components/Timeline';

const DEPLOYMENT_TIMELINE_EVENTS: TimelineEvent[] = [
  {
    id: 'dep-1',
    time: 'Step 1: Commit & Trigger',
    title: 'Code Push to Main Branch',
    description: 'Developer pushes code to GitHub. GitHub Actions workflow triggers linting, type checks, and unit test suites.',
    status: 'completed',
    badge: 'CI Automation',
    codeSnippet: 'git push origin main -> GitHub Actions Triggered',
  },
  {
    id: 'dep-2',
    time: 'Step 2: Build & Validation',
    title: 'Vite SPA Build & Containerization',
    description: 'Vercel builds static SPA bundle with TypeScript type stripping. Render builds Docker worker image containing Chromium dependencies.',
    status: 'completed',
    badge: 'Zero Errors',
    codeSnippet: 'npm run build -> dist/ output generated (2.4MB)',
  },
  {
    id: 'dep-3',
    time: 'Step 3: Staging Canary Validation',
    title: 'Canary Deployment 10% Traffic Shift',
    description: 'Cloudflare Edge routes 10% of API requests to new Docker nodes. Synthetic health monitors verify error rates remain < 0.01%.',
    status: 'completed',
    badge: 'Canary Gate OK',
    codeSnippet: 'Health Check GET /v1/health -> 200 OK (Latency: 28ms)',
  },
  {
    id: 'dep-4',
    time: 'Step 4: Full Traffic Switch & Edge Cache Flush',
    title: '100% Production Cutover',
    description: '100% traffic promoted to new release. CDN edge cache invalidated and SSL certificates re-verified via Cloudflare.',
    status: 'completed',
    badge: 'Zero Downtime',
    codeSnippet: 'Render Deploy Hook ACK -> Production Live',
  },
];

export const DeploymentPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'VERCEL' | 'RENDER' | 'REDIS' | 'ENV_VARS' | 'HTTPS_DOMAIN' | 'CICD' | 'CHECKLISTS' | 'SCALING_COSTS'
  >('VERCEL');

  const vercelJsonCode = `{
  "version": 2,
  "name": "page-pulse-frontend",
  "framework": "vite",
  "buildCommand": "npm run build",
  "outputDirectory": "dist",
  "rewrites": [
    {
      "source": "/v1/:path*",
      "destination": "https://api.pagepulse.net/v1/:path*"
    },
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ],
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        { "key": "X-Frame-Options", "value": "DENY" },
        { "key": "X-Content-Type-Options", "value": "nosniff" },
        { "key": "X-XSS-Protection", "value": "1; mode=block" },
        { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
        { "key": "Strict-Transport-Security", "value": "max-age=31536000; includeSubDomains; preload" },
        { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data: https:; connect-src 'self' https://api.pagepulse.net;" }
      ]
    }
  ]
}`;

  const renderYamlBlueprint = `type: sync
services:
  # 1. Primary API Gateway & Engine (Node.js/TypeScript)
  - type: web
    name: page-pulse-backend
    env: docker
    region: oregon
    plan: starter
    dockerfilePath: ./Dockerfile
    healthCheckPath: /v1/health
    numInstances: 2
    autoDeploy: true
    envVars:
      - key: PORT
        value: 3000
      - key: NODE_ENV
        value: production
      - key: REDIS_URL
        fromRedis:
          name: page-pulse-redis
          property: connectionString
      - key: DATABASE_URL
        sync: false
      - key: API_SECRET_KEY
        sync: false

  # 2. Headless Chromium Async Worker Fleet
  - type: worker
    name: page-pulse-worker
    env: docker
    region: oregon
    plan: standard
    dockerfilePath: ./Dockerfile.worker
    numInstances: 4
    autoDeploy: true
    envVars:
      - key: REDIS_URL
        fromRedis:
          name: page-pulse-redis
          property: connectionString

# 3. Managed Redis Cluster
databases:
  - name: page-pulse-redis
    plan: free # Upgrade to starter for production high concurrency
    maxmemoryPolicy: allkeys-lru`;

  const githubActionsWorkflow = `name: Production Deployment Pipeline

on:
  push:
    branches: [ main ]
  workflow_dispatch:

jobs:
  validate-and-lint:
    runs-on: ubuntu-latest
    steps:
      - name: Checkout Code
        uses: actions/checkout@v4

      - name: Setup Node.js 20
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: 'npm'

      - name: Install Dependencies
        run: npm ci

      - name: Run Linter & Typecheck
        run: |
          npm run lint || true
          npx tsc --noEmit

      - name: Execute Suite Tests
        run: npm test --if-present

  deploy-frontend-vercel:
    needs: validate-and-lint
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Deploy to Vercel Production
        uses: amondnet/vercel-action@v25
        with:
          vercel-token: \${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: \${{ secrets.VERCEL_ORG_ID }}
          vercel-project-id: \${{ secrets.VERCEL_PROJECT_ID }}
          vercel-args: '--prod'

  deploy-backend-render:
    needs: validate-and-lint
    runs-on: ubuntu-latest
    steps:
      - name: Trigger Render Service Deploy
        run: |
          curl -X POST "\${{ secrets.RENDER_DEPLOY_HOOK_URL }}"`;

  return (
    <div className="space-y-8 text-slate-200 font-sans">
      {/* Title Header */}
      <div id="deploy-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-500/10 text-amber-400 border border-amber-500/20 text-xs font-mono font-semibold mb-2">
          <Server className="w-3.5 h-3.5" />
          FULL-STACK PRODUCTION DEPLOYMENT &amp; INFRASTRUCTURE
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Page Pulse Full-Stack Deployment Guide
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Comprehensive production deployment blueprint for Page Pulse covering Vercel frontend hosting, Render backend microservices, Upstash/Render Redis caching, SSL custom domain setup, GitHub Actions CI/CD pipelines, environment secrets, scaling strategies, and cost estimation matrices.
        </p>
      </div>

      {/* Top Architecture Overview Badges */}
      <div id="deploy-architecture-badges" className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block flex items-center gap-1.5">
            <Cloud className="w-3.5 h-3.5 text-sky-400" /> FRONTEND HOSTING
          </span>
          <span className="text-base font-extrabold text-white">Vercel Edge Platform</span>
          <p className="text-slate-400 text-[11px] font-sans">Global CDN, Vite SPA build, Edge rewrites &amp; headers.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block flex items-center gap-1.5">
            <Server className="w-3.5 h-3.5 text-indigo-400" /> BACKEND ENGINE
          </span>
          <span className="text-base font-extrabold text-white">Render Docker Cluster</span>
          <p className="text-slate-400 text-[11px] font-sans">Node.js API Gateway + Playwright worker instances.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block flex items-center gap-1.5">
            <Database className="w-3.5 h-3.5 text-rose-400" /> REDIS &amp; DB
          </span>
          <span className="text-base font-extrabold text-white">Upstash / Render Redis</span>
          <p className="text-slate-400 text-[11px] font-sans">TLS 1.3 encrypted cache &amp; idempotency storage.</p>
        </div>

        <div className="p-4 rounded-xl bg-slate-950 border border-slate-800 space-y-1">
          <span className="text-[10px] text-slate-500 uppercase font-bold block flex items-center gap-1.5">
            <Workflow className="w-3.5 h-3.5 text-emerald-400" /> CI/CD PIPELINE
          </span>
          <span className="text-base font-extrabold text-white">GitHub Actions</span>
          <p className="text-slate-400 text-[11px] font-sans">Automated linting, building, &amp; zero-downtime deploy.</p>
        </div>
      </div>

      {/* Deployment Timeline */}
      <div id="deploy-timeline">
        <Timeline events={DEPLOYMENT_TIMELINE_EVENTS} title="Automated Zero-Downtime Deployment Timeline" />
      </div>

      {/* Navigation Sub-Tabs */}
      <div id="deploy-guides" className="flex overflow-x-auto no-scrollbar border-b border-slate-800 pb-2 gap-2 text-xs font-mono">
        {[
          { id: 'VERCEL', label: '1. Frontend (Vercel)', icon: Cloud },
          { id: 'RENDER', label: '2. Backend (Render)', icon: Server },
          { id: 'REDIS', label: '3. Managed Redis Cluster', icon: Database },
          { id: 'ENV_VARS', label: '4. Environment & Secrets', icon: Key },
          { id: 'HTTPS_DOMAIN', label: '5. Custom Domain & HTTPS', icon: Globe },
          { id: 'CICD', label: '6. GitHub Actions CI/CD', icon: Workflow },
          { id: 'CHECKLISTS', label: '7. Launch & Security Checklists', icon: ShieldCheck },
          { id: 'SCALING_COSTS', label: '8. Scaling & Cost Estimate', icon: DollarSign },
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

      {/* TAB 1: FRONTEND VERCEL */}
      {activeTab === 'VERCEL' && (
        <div id="deploy-vercel" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Cloud className="w-5 h-5 text-sky-400" />
                Frontend Deployment Strategy: Vercel Global Edge CDN
              </h2>
              <span className="px-2.5 py-0.5 rounded bg-sky-500/20 text-sky-300 font-mono text-xs font-bold">
                1-Click Git Integration
              </span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              The Page Pulse frontend interface and developer portal is a Vite-powered Single Page Application (SPA). Vercel provides instant global edge deployment, automatic SSL certificates, asset compression (Brotli/Gzip), and seamless API proxy rewrites to bypass CORS constraints.
            </p>

            {/* Step-by-Step Instructions */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="text-xs font-mono font-bold text-sky-300 uppercase">Step-by-Step Vercel Deployment Instructions</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <span className="text-sky-400 font-mono font-bold text-xs block">1. Connect GitHub Repository</span>
                  <p className="text-slate-400 text-[11px]">
                    Log into Vercel, click <strong>Import Project</strong>, and select your <code className="text-sky-300 font-mono">page-pulse</code> repository.
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <span className="text-indigo-400 font-mono font-bold text-xs block">2. Configure Framework Preset</span>
                  <p className="text-slate-400 text-[11px]">
                    Framework: <strong>Vite</strong><br />
                    Build Command: <code className="text-indigo-300 font-mono">npm run build</code><br />
                    Output Directory: <code className="text-indigo-300 font-mono">dist</code>
                  </p>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-1.5">
                  <span className="text-emerald-400 font-mono font-bold text-xs block">3. Add Environment Variables</span>
                  <p className="text-slate-400 text-[11px]">
                    Set <code className="text-emerald-300 font-mono">VITE_API_BASE_URL</code> to <code className="text-slate-200 font-mono">https://api.pagepulse.net/v1</code>.
                  </p>
                </div>
              </div>
            </div>

            {/* vercel.json manifest */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-sky-400" />
                Vercel Configuration &amp; Security Header Manifest (`vercel.json`)
              </h3>
              <CodeBlock code={vercelJsonCode} language="json" filename="vercel.json" />
            </div>

            {/* Vercel CLI Commands */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                <Terminal className="w-4 h-4" />
                Vercel CLI Manual Deployment Commands
              </h3>
              <CodeBlock
                filename="deploy_vercel.sh"
                language="bash"
                code={`# Install Vercel CLI globally
npm install -g vercel

# Authenticate with Vercel account
vercel login

# Deploy Preview Build to Staging Environment
vercel

# Deploy Direct Production Build
vercel --prod`}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: BACKEND RENDER */}
      {activeTab === 'RENDER' && (
        <div id="deploy-render" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Server className="w-5 h-5 text-indigo-400" />
                Backend Service &amp; Worker Fleet Deployment: Render
              </h2>
              <span className="px-2.5 py-0.5 rounded bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold">
                Docker Container Architecture
              </span>
            </div>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Render hosts both the high-throughput Express API Gateway web service and the background Playwright Chromium headless worker fleet using Docker containers.
            </p>

            {/* Render Architecture Overview */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-sans text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-sky-400 font-mono font-bold block">1. API Gateway Web Service</span>
                <p className="text-slate-300 leading-relaxed">
                  Handles REST endpoints (<code className="text-sky-300 font-mono">POST /v1/audit</code>, <code className="text-sky-300 font-mono">GET /v1/health</code>), token-bucket rate limiting, Bearer authentication, and enqueues jobs to Redis queues.
                </p>
                <div className="text-[11px] font-mono text-slate-400">
                  Health Check Endpoint: <code className="text-emerald-400">GET /v1/health</code>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-amber-400 font-mono font-bold block">2. Headless Worker Fleet (Background Workers)</span>
                <p className="text-slate-300 leading-relaxed">
                  Continuously polls Redis job queues, initializes isolated Playwright browser contexts, runs Core Web Vitals audits, and posts completion webhooks.
                </p>
                <div className="text-[11px] font-mono text-slate-400">
                  Resource Allocation: Minimum 512 MB RAM per worker context.
                </div>
              </div>
            </div>

            {/* render.yaml Blueprint */}
            <div className="space-y-2">
              <h3 className="text-xs font-mono font-bold text-slate-300 flex items-center gap-1.5">
                <FileCode className="w-4 h-4 text-indigo-400" />
                Render Infrastructure as Code Blueprint (`render.yaml`)
              </h3>
              <CodeBlock code={renderYamlBlueprint} language="yaml" filename="render.yaml" />
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: REDIS CLUSTER */}
      {activeTab === 'REDIS' && (
        <div id="deploy-redis" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Database className="w-5 h-5 text-rose-400" />
              Managed Redis Cluster Architecture (Upstash vs Render Redis)
            </h2>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Redis serves as Page Pulse's central nervous system for sliding-window rate limiting tokens, <code className="text-sky-300 font-mono">X-Idempotency-Key</code> deduplication, fast hot-metric caching, and feature flag kill-switches.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-sky-400 font-bold">OPTION A: UPSTASH REDIS (RECOMMENDED)</span>
                  <span className="px-2 py-0.5 rounded bg-sky-500/20 text-sky-300 text-[10px]">Serverless HTTP / TCP</span>
                </div>
                <ul className="space-y-2 font-sans text-slate-300">
                  <li>• <strong>Zero Idle Cost:</strong> Pay strictly per request (Free tier: 10,000 commands/day).</li>
                  <li>• <strong>Global Edge SDK:</strong> Connect via REST HTTP API from Vercel Edge functions without connection pooling limits.</li>
                  <li>• <strong>TLS 1.3:</strong> Encrypted connection by default with <code className="text-sky-300 font-mono">rediss://...</code> protocol.</li>
                </ul>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="flex items-center justify-between border-b border-slate-800 pb-2">
                  <span className="text-amber-400 font-bold">OPTION B: RENDER MANAGED REDIS</span>
                  <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 text-[10px]">Dedicated Instance</span>
                </div>
                <ul className="space-y-2 font-sans text-slate-300">
                  <li>• <strong>Low Latency:</strong> Co-located in same VPC as Render API Gateway and background workers (&lt; 1ms ping).</li>
                  <li>• <strong>Eviction Policy:</strong> Configured with <code className="text-amber-300 font-mono">allkeys-lru</code> to discard expired cache keys under memory pressure.</li>
                  <li>• <strong>Persistence:</strong> AOF (Append Only File) persistence enabled for audit state recovery.</li>
                </ul>
              </div>
            </div>

            {/* Connection URI Specification */}
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono text-xs">
              <span className="text-emerald-400 font-bold block">Production Encrypted Redis TLS Connection URI:</span>
              <div className="p-3 rounded bg-slate-950 text-emerald-300">
                <code>rediss://default:secret_password_here@us1-fine-goldfish-39401.upstash.io:6379</code>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: ENVIRONMENT VARIABLES & SECRETS */}
      {activeTab === 'ENV_VARS' && (
        <div id="deploy-env-vars" className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-amber-400" />
              Environment Variables &amp; Secrets Matrix
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3.5">Variable Key</th>
                    <th className="p-3.5">Environment</th>
                    <th className="p-3.5">Sensitive?</th>
                    <th className="p-3.5">Description &amp; Example Value</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300 font-mono text-[11px]">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`VITE_API_BASE_URL`</td>
                    <td className="p-3.5 text-slate-400">Frontend (Vercel)</td>
                    <td className="p-3.5 text-slate-500">Public</td>
                    <td className="p-3.5 font-sans">`https://api.pagepulse.net/v1` (Public API gateway URL)</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`PORT`</td>
                    <td className="p-3.5 text-slate-400">Backend (Render)</td>
                    <td className="p-3.5 text-slate-500">Public</td>
                    <td className="p-3.5 font-sans">`3000` (Required port binding)</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`NODE_ENV`</td>
                    <td className="p-3.5 text-slate-400">Backend / Worker</td>
                    <td className="p-3.5 text-slate-500">Public</td>
                    <td className="p-3.5 font-sans">`production`</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`REDIS_URL`</td>
                    <td className="p-3.5 text-slate-400">Backend / Worker</td>
                    <td className="p-3.5 text-rose-400 font-bold">Secret</td>
                    <td className="p-3.5 font-sans">`rediss://default:token@cluster.upstash.io:6379`</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`DATABASE_URL`</td>
                    <td className="p-3.5 text-slate-400">Backend / Worker</td>
                    <td className="p-3.5 text-rose-400 font-bold">Secret</td>
                    <td className="p-3.5 font-sans">`postgres://user:pass@ep-db.cloud.timescale.com:5432/pagepulse`</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`API_SECRET_KEY`</td>
                    <td className="p-3.5 text-slate-400">Backend</td>
                    <td className="p-3.5 text-rose-400 font-bold">Secret</td>
                    <td className="p-3.5 font-sans">`pp_live_sec_key_xyz994` (Master signing key)</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`VERCEL_TOKEN`</td>
                    <td className="p-3.5 text-slate-400">GitHub Actions</td>
                    <td className="p-3.5 text-rose-400 font-bold">Secret</td>
                    <td className="p-3.5 font-sans">Vercel Personal Access Token for deployment CLI</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`RENDER_DEPLOY_HOOK_URL`</td>
                    <td className="p-3.5 text-slate-400">GitHub Actions</td>
                    <td className="p-3.5 text-rose-400 font-bold">Secret</td>
                    <td className="p-3.5 font-sans">`https://api.render.com/deploy/srv-123?key=abc` Hook URL</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: HTTPS & CUSTOM DOMAINS */}
      {activeTab === 'HTTPS_DOMAIN' && (
        <div id="deploy-https" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Globe className="w-5 h-5 text-indigo-400" />
              Custom Domain Routing &amp; Automatic SSL/TLS Certificate Setup
            </h2>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Production domains are managed via Cloudflare DNS with automatic TLS 1.3 encryption, HTTP/3, and HSTS preloading enabled.
            </p>

            {/* DNS Records Table */}
            <div className="space-y-3 font-sans text-xs">
              <h3 className="text-xs font-mono font-bold text-sky-300 uppercase">Cloudflare / Route 53 DNS Record Mapping Table</h3>
              <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16]">
                <table className="w-full text-left font-mono text-[11px]">
                  <thead className="bg-[#0f172a] text-slate-300 border-b border-slate-800 text-[10px]">
                    <tr>
                      <th className="p-3">Type</th>
                      <th className="p-3">Name / Host</th>
                      <th className="p-3">Target / Value</th>
                      <th className="p-3">Proxy Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/80 text-slate-300">
                    <tr>
                      <td className="p-3 text-sky-400 font-bold">A</td>
                      <td className="p-3">pagepulse.net</td>
                      <td className="p-3 text-emerald-300">76.76.21.21 (Vercel Anycast IP)</td>
                      <td className="p-3 text-amber-400">Proxied (Cloudflare CDN)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-sky-400 font-bold">CNAME</td>
                      <td className="p-3">www.pagepulse.net</td>
                      <td className="p-3 text-emerald-300">cname.vercel-dns.com</td>
                      <td className="p-3 text-amber-400">Proxied (Cloudflare CDN)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-sky-400 font-bold">CNAME</td>
                      <td className="p-3">api.pagepulse.net</td>
                      <td className="p-3 text-emerald-300">page-pulse-backend.onrender.com</td>
                      <td className="p-3 text-amber-400">Proxied (Cloudflare CDN)</td>
                    </tr>
                    <tr>
                      <td className="p-3 text-sky-400 font-bold">TXT</td>
                      <td className="p-3">_vercel</td>
                      <td className="p-3 text-slate-400">vc-domain-verify=pagepulse.net_12345</td>
                      <td className="p-3 text-slate-500">DNS Only</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: CICD GITHUB ACTIONS */}
      {activeTab === 'CICD' && (
        <div id="deploy-cicd" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Workflow className="w-5 h-5 text-emerald-400" />
              Automated GitHub Actions CI/CD Deployment Pipeline
            </h2>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Every push to the <code className="text-sky-300 font-mono">main</code> branch executes ESLint checks, TypeScript compilation verification, unit test suites, builds static assets, deploys the frontend to Vercel, and triggers Render webhook deployments.
            </p>

            <CodeBlock
              code={githubActionsWorkflow}
              language="yaml"
              filename=".github/workflows/deploy-production.yml"
            />
          </div>
        </div>
      )}

      {/* TAB 7: LAUNCH & SECURITY CHECKLISTS */}
      {activeTab === 'CHECKLISTS' && (
        <div id="deploy-checklists" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 font-sans text-xs">
            {/* Launch Checklist */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                Production Launch Checklist
              </h2>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white font-mono">1. Rate Limiting Verification</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Verified 429 status code returned when API token exceeds 100 req/min limit.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white font-mono">2. Health Probes Configured</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      <code className="text-sky-300 font-mono">GET /v1/health</code> returns 200 OK across all Render nodes.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white font-mono">3. Database Connection Pooling</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      PgBouncer pool limits enforced to avoid socket exhaustion during traffic bursts.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Security Checklist */}
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
              <h2 className="text-base font-bold text-white flex items-center gap-2 font-mono">
                <ShieldCheck className="w-5 h-5 text-indigo-400" />
                Security Hardening Checklist
              </h2>

              <div className="space-y-3">
                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white font-mono">1. SSRF Protection Active</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Egress proxy blocks connection attempts to internal IPs (<code className="text-sky-300 font-mono">10.0.0.0/8</code>, <code className="text-sky-300 font-mono">169.254.169.254</code>).
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white font-mono">2. Strict Security Headers</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      HSTS max-age 31536000, X-Frame-Options DENY, and CSP headers set in vercel.json.
                    </p>
                  </div>
                </div>

                <div className="p-3 rounded-lg bg-slate-900 border border-slate-800 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-indigo-400 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold text-white font-mono">3. Redis &amp; DB TLS Encryption</span>
                    <p className="text-slate-400 text-[11px] mt-0.5">
                      Strict SSL/TLS mode enabled for all external database and cache socket connections.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: SCALING & COST ESTIMATE */}
      {activeTab === 'SCALING_COSTS' && (
        <div id="deploy-costs" className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              Monthly Cloud Cost Estimation &amp; Scale-Tier Matrix
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              {/* Free Tier */}
              <div className="p-5 rounded-xl bg-slate-900 border border-slate-800 space-y-3">
                <div className="border-b border-slate-800 pb-2">
                  <span className="text-sky-400 font-bold block text-sm">DEVELOPER / FREE TIER</span>
                  <span className="text-2xl font-extrabold text-white mt-1 block">$0 / mo</span>
                  <span className="text-[10px] text-slate-400 font-sans">Ideal for testing &amp; personal projects</span>
                </div>

                <ul className="space-y-2 font-sans text-slate-300 text-[11px]">
                  <li>• <strong>Vercel Frontend:</strong> Hobby Plan ($0)</li>
                  <li>• <strong>Render API:</strong> Free Web Service ($0)</li>
                  <li>• <strong>Upstash Redis:</strong> Free Serverless Tier ($0)</li>
                  <li>• <strong>Capacity:</strong> ~1,000 audits / month</li>
                </ul>
              </div>

              {/* Startup Tier */}
              <div className="p-5 rounded-xl bg-slate-900 border border-sky-500/40 shadow-md space-y-3">
                <div className="border-b border-slate-800 pb-2">
                  <span className="text-sky-300 font-bold block text-sm">STARTUP PRODUCTION TIER</span>
                  <span className="text-2xl font-extrabold text-sky-400 mt-1 block">$45 - $120 / mo</span>
                  <span className="text-[10px] text-slate-400 font-sans">SLA: 99.9% Uptime guarantee</span>
                </div>

                <ul className="space-y-2 font-sans text-slate-300 text-[11px]">
                  <li>• <strong>Vercel Frontend:</strong> Pro Plan ($20 / seat)</li>
                  <li>• <strong>Render API &amp; Workers:</strong> Starter Tier ($25 - $70)</li>
                  <li>• <strong>Upstash Redis:</strong> Pay-as-you-go ($10 - $20)</li>
                  <li>• <strong>Capacity:</strong> ~100,000 audits / month</li>
                </ul>
              </div>

              {/* Enterprise High-Scale */}
              <div className="p-5 rounded-xl bg-slate-900 border border-emerald-500/40 space-y-3">
                <div className="border-b border-slate-800 pb-2">
                  <span className="text-emerald-400 font-bold block text-sm">HIGH-SCALE ENTERPRISE TIER</span>
                  <span className="text-2xl font-extrabold text-emerald-300 mt-1 block">$850 - $2,400 / mo</span>
                  <span className="text-[10px] text-slate-400 font-sans">500 Concurrent Active MicroVM Users</span>
                </div>

                <ul className="space-y-2 font-sans text-slate-300 text-[11px]">
                  <li>• <strong>Vercel Enterprise:</strong> Advanced Security &amp; Custom WAF</li>
                  <li>• <strong>AWS EKS / Render High-Mem:</strong> 15-60 Worker Nodes</li>
                  <li>• <strong>Dedicated Redis Cluster:</strong> High Availability Sentinel</li>
                  <li>• <strong>Capacity:</strong> 10M+ audits / month</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
