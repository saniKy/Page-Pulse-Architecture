import React, { useState } from 'react';
import { ApiPlayground } from '../components/ApiPlayground';
import { CodeBlock } from '../components/CodeBlock';
import { API_ENDPOINTS } from '../data/docContent';
import {
  Code2,
  Terminal,
  Shield,
  Key,
  ArrowRight,
  CheckCircle2,
  Lock,
  Zap,
  Activity,
  Layers,
  FileCode,
  Clock,
  Server,
  AlertTriangle,
  Database,
  Check,
  Copy,
  Search,
  Filter,
  ShieldCheck,
  RotateCcw,
  RefreshCw,
  Cpu,
} from 'lucide-react';

export const ApiOverviewPage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<
    'PLAYGROUND' | 'ENDPOINTS' | 'AUTH' | 'HEADERS_CACHING' | 'STATUS_ERRORS' | 'RATE_LIMITS' | 'OPENAPI_SCHEMAS' | 'CURL'
  >('PLAYGROUND');

  const [activeCodeTab, setActiveCodeTab] = useState<'node' | 'go' | 'python'>('node');

  const openApiYamlSample = `openapi: 3.1.0
info:
  title: Page Pulse URL Audit API
  version: 1.0.0
  description: High-throughput async URL audit & performance engine API.
servers:
  - url: https://api.pagepulse.net/v1
    description: Production Global Anycast Ingress
paths:
  /audit:
    post:
      summary: Submit URL Audit Job (POST /audit)
      operationId: submitAudit
      security:
        - BearerAuth: []
      parameters:
        - in: header
          name: X-Idempotency-Key
          required: true
          schema:
            type: string
            format: uuid
        - in: header
          name: X-Request-ID
          required: false
          schema:
            type: string
      requestBody:
        required: true
        content:
          application/json:
            schema:
              $ref: '#/components/schemas/AuditRequest'
      responses:
        '202':
          description: Audit successfully queued
          content:
            application/json:
              schema:
                $ref: '#/components/schemas/AuditQueuedResponse'
        '429':
          description: Rate limit exceeded
  /health:
    get:
      summary: Service Health Probes
      responses:
        '200':
          description: System healthy
  /metrics:
    get:
      summary: Prometheus Metrics
      security:
        - MetricsTokenAuth: []
      responses:
        '200':
          description: Prometheus text exposition format
components:
  securitySchemes:
    BearerAuth:
      type: http
      scheme: bearer
      bearerFormat: APIKey
  schemas:
    AuditRequest:
      type: object
      required:
        - url
      properties:
        url:
          type: string
          format: uri
        webhook_url:
          type: string
          format: uri
        options:
          type: object
          properties:
            capture_screenshot:
              type: boolean
              default: true
            lighthouse_metrics:
              type: boolean
              default: true
            emulate_device:
              type: string
              enum: [desktop, mobile]
              default: desktop`;

  const jsonSchemaAuditRequest = `{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "AuditRequest",
  "type": "object",
  "required": ["url"],
  "properties": {
    "url": {
      "type": "string",
      "format": "uri",
      "description": "Fully qualified target URL to analyze (must start with http:// or https://)"
    },
    "webhook_url": {
      "type": "string",
      "format": "uri",
      "description": "HTTPS callback endpoint invoked upon audit completion"
    },
    "options": {
      "type": "object",
      "properties": {
        "viewport": {
          "type": "object",
          "properties": {
            "width": { "type": "integer", "minimum": 320, "maximum": 3840, "default": 1440 },
            "height": { "type": "integer", "minimum": 240, "maximum": 2160, "default": 900 }
          }
        },
        "emulate_device": {
          "type": "string",
          "enum": ["desktop", "mobile"],
          "default": "desktop"
        },
        "capture_screenshot": { "type": "boolean", "default": true },
        "lighthouse_metrics": { "type": "boolean", "default": true },
        "timeout_ms": { "type": "integer", "minimum": 1000, "maximum": 30000, "default": 10000 }
      }
    }
  }
}`;

  const jsonSchemaAuditResponse = `{
  "$schema": "http://json-schema.org/draft-07/schema#",
  "title": "AuditResponse",
  "type": "object",
  "required": ["status", "code", "request_id", "data"],
  "properties": {
    "status": { "type": "string", "enum": ["success", "error"] },
    "code": { "type": "integer", "example": 202 },
    "request_id": { "type": "string", "example": "req_99a1f2882b" },
    "data": {
      "type": "object",
      "required": ["audit_id", "url", "state"],
      "properties": {
        "audit_id": { "type": "string", "example": "aud_01J8X9A2K4M7P1Q8R3S2T9V0W1" },
        "url": { "type": "string", "format": "uri" },
        "state": { "type": "string", "enum": ["QUEUED", "PROCESSING", "COMPLETED", "FAILED"] },
        "idempotent_replay": { "type": "boolean" },
        "estimated_start_in_seconds": { "type": "number" },
        "created_at": { "type": "string", "format": "date-time" }
      }
    }
  }
}`;

  const nodeSample = `import { PagePulseClient } from '@pagepulse/sdk';

const client = new PagePulseClient({
  apiKey: process.env.PAGE_PULSE_API_KEY || 'pp_live_sec_key_xyz994',
});

async function runAudit() {
  const response = await client.audits.create({
    url: 'https://example.com/landing',
    idempotencyKey: '550e8400-e29b-41d4-a716-446655440000',
    requestId: 'req_client_trace_001',
    options: {
      captureScreenshot: true,
      lighthouseMetrics: true,
      emulateDevice: 'desktop',
    },
  });

  console.log(\`Audit queued successfully with ID: \${response.audit_id}\`);
}

runAudit();`;

  const goSample = `package main

import (
    "context"
    "fmt"
    "log"
    "os"

    "github.com/pagepulse/sdk-go/pagepulse"
)

func main() {
    client := pagepulse.NewClient(os.Getenv("PAGE_PULSE_API_KEY"))

    audit, err := client.Audits.Create(context.Background(), &pagepulse.AuditParams{
        URL:            "https://example.com/landing",
        IdempotencyKey: "550e8400-e29b-41d4-a716-446655440000",
        RequestID:      "req_client_trace_001",
        CaptureScreenshot: true,
    })
    if err != nil {
        log.Fatalf("Failed to queue URL audit: %v", err)
    }

    fmt.Printf("Audit Queued: %s\\n", audit.AuditID)
}`;

  const pythonSample = `import os
from pagepulse import PagePulseClient

client = PagePulseClient(api_key=os.getenv("PAGE_PULSE_API_KEY", "pp_live_sec_key_xyz994"))

audit = client.audits.create(
    url="https://example.com/landing",
    idempotency_key="550e8400-e29b-41d4-a716-446655440000",
    request_id="req_client_trace_001",
    options={
        "capture_screenshot": True,
        "lighthouse_metrics": True,
        "emulate_device": "desktop"
    }
)

print(f"Audit Queued with ID: {audit.audit_id}")`;

  return (
    <div className="space-y-8 text-slate-200 font-sans">
      {/* Title Header */}
      <div id="api-overview" className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-mono font-semibold mb-2">
          <Code2 className="w-3.5 h-3.5" />
          OPENAPI 3.1 REST SPECIFICATION
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Page Pulse REST API Reference &amp; Developer Portal
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Production REST API specification for Page Pulse url audit engine. Includes <code className="text-emerald-400 font-mono">POST /audit</code>, <code className="text-sky-400 font-mono">GET /health</code>, <code className="text-amber-400 font-mono">GET /metrics</code>, idempotency headers, request tracing IDs, rate limit policies, caching mechanisms, status codes, OpenAPI schemas, and cURL commands.
        </p>
      </div>

      {/* Global Base URL & Authentication Banner */}
      <div className="p-4 rounded-xl bg-[#090d16] border border-slate-800 flex flex-wrap items-center justify-between gap-4 font-mono text-xs">
        <div className="flex items-center gap-3">
          <span className="text-slate-400">Base URL:</span>
          <span className="px-3 py-1 rounded bg-slate-900 text-sky-300 font-bold border border-slate-800">
            https://api.pagepulse.net/v1
          </span>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <Lock className="w-3.5 h-3.5 text-emerald-400" />
            <span className="text-slate-300">Auth:</span>
            <span className="text-emerald-400 font-bold">Bearer API Key</span>
          </div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
            <span className="text-slate-300">Format:</span>
            <span className="text-indigo-300 font-bold">JSON (UTF-8)</span>
          </div>
        </div>
      </div>

      {/* Navigation Sub-Tabs */}
      <div className="flex overflow-x-auto no-scrollbar border-b border-slate-800 pb-2 gap-2 text-xs font-mono">
        {[
          { id: 'PLAYGROUND', label: '1. Test Console & Playground', icon: Terminal },
          { id: 'ENDPOINTS', label: '2. Core API Endpoints Catalog', icon: Code2 },
          { id: 'AUTH', label: '3. Authentication & Request ID', icon: Key },
          { id: 'HEADERS_CACHING', label: '4. Headers & Caching Policy', icon: Layers },
          { id: 'STATUS_ERRORS', label: '5. Status Codes & Error Handling', icon: AlertTriangle },
          { id: 'RATE_LIMITS', label: '6. Rate Limits & Tiers', icon: Zap },
          { id: 'OPENAPI_SCHEMAS', label: '7. OpenAPI 3.1 & JSON Schemas', icon: FileCode },
          { id: 'CURL', label: '8. Ready-to-Run cURL Commands', icon: Terminal },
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

      {/* TAB 1: INTERACTIVE PLAYGROUND */}
      {activeTab === 'PLAYGROUND' && (
        <div className="space-y-6">
          <ApiPlayground />
        </div>
      )}

      {/* TAB 2: ENDPOINTS CATALOG */}
      {activeTab === 'ENDPOINTS' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-sky-400" />
              Production REST Endpoints
            </h2>
            <span className="text-xs font-mono text-slate-400">4 Core Service Endpoints</span>
          </div>

          <div className="space-y-6">
            {API_ENDPOINTS.map((endpoint, i) => {
              let endpointId = '';
              if (endpoint.path.includes('/audit') && endpoint.method === 'POST') endpointId = 'api-post-audit';
              else if (endpoint.path.includes('/health')) endpointId = 'api-health';
              else if (endpoint.path.includes('/metrics')) endpointId = 'api-metrics';

              return (
                <div key={i} id={endpointId || undefined} className="rounded-xl border border-slate-800 bg-[#090d16] p-6 shadow-xl space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-800 font-mono">
                    <div className="flex items-center gap-3">
                      <span
                        className={`px-2.5 py-1 rounded text-xs font-bold ${
                          endpoint.method === 'POST' ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' : 'bg-sky-500/20 text-sky-300 border border-sky-500/30'
                        }`}
                      >
                        {endpoint.method}
                      </span>
                      <span className="text-sm font-bold text-white">{endpoint.path}</span>
                      <span className="text-xs text-slate-400 font-sans hidden sm:inline">({endpoint.summary})</span>
                    </div>
                    <span className="text-xs text-slate-400 font-sans">{endpoint.rateLimit}</span>
                  </div>

                  <p className="text-xs text-slate-300 font-sans leading-relaxed">{endpoint.description}</p>

                  {/* Request Headers Table */}
                  {endpoint.headers.length > 0 && (
                    <div>
                      <h4 className="text-[11px] font-mono text-slate-400 font-semibold uppercase mb-2">Headers</h4>
                      <div className="overflow-x-auto rounded-lg border border-slate-800 bg-slate-950">
                        <table className="w-full text-left text-xs font-mono">
                          <thead className="bg-[#0f172a] text-slate-400 border-b border-slate-800 text-[10px]">
                            <tr>
                              <th className="p-2.5">Header Name</th>
                              <th className="p-2.5">Required</th>
                              <th className="p-2.5">Description</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-slate-800/80 text-slate-300">
                            {endpoint.headers.map((h, hIdx) => (
                              <tr key={hIdx}>
                                <td className="p-2.5 text-sky-300 font-bold">{h.name}</td>
                                <td className="p-2.5">
                                  {h.required ? (
                                    <span className="text-emerald-400 font-bold">Required</span>
                                  ) : (
                                    <span className="text-slate-500">Optional</span>
                                  )}
                                </td>
                                <td className="p-2.5 text-slate-400 font-sans">{h.description}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  )}

                  {/* Request Body if present */}
                  {endpoint.requestBody && (
                    <div>
                      <h4 className="text-[11px] font-mono text-slate-400 font-semibold uppercase mb-1">
                        JSON Request Body Example
                      </h4>
                      <CodeBlock code={endpoint.requestBody} language="json" filename="request_body.json" />
                    </div>
                  )}

                  {/* Code Examples */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h4 className="text-[11px] font-mono text-emerald-400 font-semibold uppercase mb-1">
                        Response Success Payload
                      </h4>
                      <CodeBlock code={endpoint.responseSuccess} language={endpoint.method === 'GET' && endpoint.path === '/v1/metrics' ? 'text' : 'json'} filename="success_response.json" />
                    </div>
                    <div>
                      <h4 className="text-[11px] font-mono text-rose-400 font-semibold uppercase mb-1">
                        Response Error Payload
                      </h4>
                      <CodeBlock code={endpoint.responseError} language="json" filename="error_response.json" />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 3: AUTHENTICATION & REQUEST ID */}
      {activeTab === 'AUTH' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Key className="w-5 h-5 text-emerald-400" />
              Authentication &amp; Security Scheme
            </h2>

            <div className="space-y-4 font-sans text-xs">
              <p className="text-slate-300 leading-relaxed">
                All requests to the Page Pulse API must include a valid API key passed as an HTTP Bearer Token in the <code className="text-sky-300 font-mono">Authorization</code> header. API keys are generated in the customer developer portal and begin with a secret prefix (<code className="text-emerald-400 font-mono">pp_live_sec_key_...</code>).
              </p>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2 font-mono">
                <span className="text-amber-400 font-bold block">HTTP Header Authentication Placeholder Format:</span>
                <div className="p-3 rounded bg-slate-950 text-emerald-300">
                  <code>Authorization: Bearer pp_live_sec_key_xyz994</code>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <span className="text-sky-400 font-mono font-bold block">Key Generation &amp; Revocation:</span>
                  <ul className="space-y-1 text-slate-300">
                    <li>• Keys can be scoped to specific environments (Sandbox vs Production).</li>
                    <li>• Instant revocation via developer portal without service restart.</li>
                    <li>• Never commit API keys to public source code or git repos.</li>
                  </ul>
                </div>

                <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                  <span className="text-indigo-400 font-mono font-bold block">X-Request-ID Tracing Identifier:</span>
                  <p className="text-slate-300 leading-relaxed">
                    Clients may pass a unique <code className="text-sky-300 font-mono">X-Request-ID: req_8f1a9c3d4e</code> header on every request. If omitted, Envoy API Gateway auto-generates a UUID v4 tracing ID and attaches it to response headers and log traces.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 4: HEADERS & CACHING POLICY */}
      {activeTab === 'HEADERS_CACHING' && (
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Layers className="w-5 h-5 text-indigo-400" />
              Complete HTTP Request / Response Headers Specification
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3.5">Header Name</th>
                    <th className="p-3.5">Type</th>
                    <th className="p-3.5">Direction</th>
                    <th className="p-3.5">Description &amp; Behavior</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300 font-mono text-[11px]">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`Authorization`</td>
                    <td className="p-3.5 text-amber-400">String</td>
                    <td className="p-3.5 text-slate-400">Request</td>
                    <td className="p-3.5 font-sans">`Bearer pp_live_sec_key_xyz994` API Key authentication.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`X-Idempotency-Key`</td>
                    <td className="p-3.5 text-amber-400">UUID v4</td>
                    <td className="p-3.5 text-slate-400">Request</td>
                    <td className="p-3.5 font-sans">Prevents duplicate execution on `POST /audit`. Redis TTL = 300s.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`X-Request-ID`</td>
                    <td className="p-3.5 text-amber-400">String</td>
                    <td className="p-3.5 text-slate-400">Both</td>
                    <td className="p-3.5 font-sans">Unique correlation ID propagated through distributed tracing.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`X-RateLimit-Limit`</td>
                    <td className="p-3.5 text-emerald-400">Integer</td>
                    <td className="p-3.5 text-slate-400">Response</td>
                    <td className="p-3.5 font-sans">Maximum request limit allocated per 60-second window.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`X-RateLimit-Remaining`</td>
                    <td className="p-3.5 text-emerald-400">Integer</td>
                    <td className="p-3.5 text-slate-400">Response</td>
                    <td className="p-3.5 font-sans">Remaining requests allowed in current window before 429 error.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`X-RateLimit-Reset`</td>
                    <td className="p-3.5 text-emerald-400">Unix Timestamp</td>
                    <td className="p-3.5 text-slate-400">Response</td>
                    <td className="p-3.5 font-sans">Epoch timestamp when current rate limit window resets.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`Cache-Control`</td>
                    <td className="p-3.5 text-indigo-400">String</td>
                    <td className="p-3.5 text-slate-400">Response</td>
                    <td className="p-3.5 font-sans">`private, max-age=300` for completed audit lookups. `no-store` for queue endpoints.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`ETag`</td>
                    <td className="p-3.5 text-indigo-400">String</td>
                    <td className="p-3.5 text-slate-400">Response</td>
                    <td className="p-3.5 font-sans">SHA256 hash digest of audit metric payload (`"w/33a64df010b"`). Supports HTTP 304 Not Modified.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-sky-300">`X-Cache-Status`</td>
                    <td className="p-3.5 text-indigo-400">String</td>
                    <td className="p-3.5 text-slate-400">Response</td>
                    <td className="p-3.5 font-sans">`HIT` (Redis hot cache), `MISS` (TimescaleDB fetch), or `BYPASS`.</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* TAB 5: STATUS CODES & ERRORS */}
      {activeTab === 'STATUS_ERRORS' && (
        <div className="space-y-6">
          <div className="space-y-4">
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-400" />
              HTTP Status Codes &amp; Structured RFC 7807 Error Responses
            </h2>

            <div className="overflow-x-auto rounded-xl border border-slate-800 bg-[#090d16] shadow-xl">
              <table className="w-full text-left text-xs font-sans">
                <thead className="bg-[#0f172a] text-slate-300 font-mono border-b border-slate-800 uppercase tracking-wider text-[11px]">
                  <tr>
                    <th className="p-3.5">Code</th>
                    <th className="p-3.5">Status Name</th>
                    <th className="p-3.5">Description &amp; Common Cause</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/80 text-slate-300 font-mono text-[11px]">
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-emerald-400">200 OK</td>
                    <td className="p-3.5 text-slate-200">Success</td>
                    <td className="p-3.5 font-sans">Audit results or health check returned successfully.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-emerald-300">202 Accepted</td>
                    <td className="p-3.5 text-slate-200">Queued</td>
                    <td className="p-3.5 font-sans">Audit job accepted and pushed to SQS FIFO queue for worker execution.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-amber-400">400 Bad Request</td>
                    <td className="p-3.5 text-slate-200">Validation Error</td>
                    <td className="p-3.5 font-sans">Malformed JSON body or invalid URL scheme (e.g. non-HTTP protocol).</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-amber-400">401 Unauthorized</td>
                    <td className="p-3.5 text-slate-200">Auth Missing</td>
                    <td className="p-3.5 font-sans">Missing or invalid Bearer API Key in Authorization header.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-amber-400">403 Forbidden</td>
                    <td className="p-3.5 text-slate-200">SSRF Blocked</td>
                    <td className="p-3.5 font-sans">Target URL maps to forbidden RFC 1918 internal IP range (10.0.0.0/8, 169.254.169.254).</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-amber-400">404 Not Found</td>
                    <td className="p-3.5 text-slate-200">Resource Missing</td>
                    <td className="p-3.5 font-sans">Audit ID does not exist or expired from retention storage.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-amber-400">422 Unprocessable</td>
                    <td className="p-3.5 text-slate-200">Schema Error</td>
                    <td className="p-3.5 font-sans">JSON schema field type mismatch (e.g. timeout_ms out of range 1000..30000).</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-rose-400">429 Rate Limited</td>
                    <td className="p-3.5 text-slate-200">Too Many Requests</td>
                    <td className="p-3.5 font-sans">Exceeded request quota for API Key. Retry after `retry_after_seconds`.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-rose-500">500 Server Error</td>
                    <td className="p-3.5 text-slate-200">Internal Failure</td>
                    <td className="p-3.5 font-sans">Unexpected worker crash or database cluster connection exception.</td>
                  </tr>
                  <tr className="hover:bg-slate-900/50">
                    <td className="p-3.5 font-bold text-rose-500">503 Unavailable</td>
                    <td className="p-3.5 text-slate-200">Unhealthy Probe</td>
                    <td className="p-3.5 font-sans">Ingestion queue or database dependency probe failed during `/health`.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h3 className="text-xs font-mono font-bold uppercase text-sky-400">
                Standard Structured JSON Error Format (RFC 7807 Compliant)
              </h3>
              <CodeBlock
                filename="error_response_400.json"
                language="json"
                code={`{
  "status": "error",
  "code": 400,
  "request_id": "req_8f1a9c3d4e",
  "timestamp": "2026-07-25T00:00:00.000Z",
  "error": {
    "type": "INVALID_URL_SCHEME",
    "message": "The provided target URL 'ftp://example.com' is invalid. Only http:// and https:// schemes are supported.",
    "details": [
      { "field": "url", "issue": "Scheme 'ftp' is not permitted" }
    ],
    "doc_url": "https://docs.pagepulse.net/errors/INVALID_URL_SCHEME"
  }
}`}
              />
            </div>
          </div>
        </div>
      )}

      {/* TAB 6: RATE LIMITS & TIERS */}
      {activeTab === 'RATE_LIMITS' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-amber-400" />
              Token Bucket Rate Limiting Architecture &amp; Account Tiers
            </h2>

            <p className="text-xs text-slate-300 font-sans leading-relaxed">
              Page Pulse utilizes a distributed Redis sliding-window token bucket algorithm enforced at the Envoy API Gateway layer.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 font-mono text-xs">
              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-sky-400 font-bold block">FREE DEVELOPER TIER</span>
                <span className="text-xl font-extrabold text-white block">100 req / min</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Default rate limit for evaluation keys. Maximum burst capacity = 10 concurrent requests.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-indigo-400 font-bold block">PRO PRODUCTION TIER</span>
                <span className="text-xl font-extrabold text-white block">5,000 req / min</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Standard production plan. Priority queue routing with SQS FIFO message group isolation.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <span className="text-emerald-400 font-bold block">ENTERPRISE DEDICATED</span>
                <span className="text-xl font-extrabold text-white block">50,000+ req / min</span>
                <p className="text-slate-400 text-[11px] font-sans">
                  Dedicated MicroVM worker pool allocation with custom SLA guarantees &amp; unthrottled burst.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 7: OPENAPI 3.1 & JSON SCHEMAS */}
      {activeTab === 'OPENAPI_SCHEMAS' && (
        <div id="openapi-schema" className="space-y-6">
          <div className="space-y-6">
            <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <FileCode className="w-4 h-4 text-sky-400" />
                OpenAPI 3.1 YAML Specification
              </h3>
              <CodeBlock code={openApiYamlSample} language="yaml" filename="openapi_3.1_spec.yaml" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase text-emerald-400">
                  Audit Request JSON Schema (Draft-07)
                </h3>
                <CodeBlock code={jsonSchemaAuditRequest} language="json" filename="audit_request_schema.json" />
              </div>

              <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-3">
                <h3 className="text-xs font-mono font-bold uppercase text-indigo-400">
                  Audit Response JSON Schema (Draft-07)
                </h3>
                <CodeBlock code={jsonSchemaAuditResponse} language="json" filename="audit_response_schema.json" />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 8: READY-TO-RUN CURL COMMANDS */}
      {activeTab === 'CURL' && (
        <div className="space-y-6">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Terminal className="w-5 h-5 text-emerald-400" />
              Ready-to-Run cURL Shell Commands Catalog
            </h2>

            <div className="space-y-6">
              {/* 1. POST /audit */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-sky-300">
                  1. Submit URL Audit (POST /v1/audit)
                </h3>
                <CodeBlock
                  filename="submit_audit.sh"
                  language="bash"
                  code={`curl -X POST https://api.pagepulse.net/v1/audit \\
  -H "Authorization: Bearer pp_live_sec_key_xyz994" \\
  -H "X-Idempotency-Key: 550e8400-e29b-41d4-a716-446655440000" \\
  -H "X-Request-ID: req_8f1a9c3d4e" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "https://example.com/landing",
    "webhook_url": "https://api.customer.com/hooks/page-pulse",
    "options": {
      "capture_screenshot": true,
      "lighthouse_metrics": true,
      "emulate_device": "desktop"
    }
  }'`}
                />
              </div>

              {/* 2. GET /health */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-emerald-300">
                  2. Service Health Probe (GET /v1/health)
                </h3>
                <CodeBlock
                  filename="health_check.sh"
                  language="bash"
                  code={`curl -X GET https://api.pagepulse.net/v1/health \\
  -H "X-Request-ID: req_8f1a9c3d4e"`}
                />
              </div>

              {/* 3. GET /metrics */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-amber-300">
                  3. Prometheus Metrics Scrape (GET /v1/metrics)
                </h3>
                <CodeBlock
                  filename="scrape_metrics.sh"
                  language="bash"
                  code={`curl -X GET https://api.pagepulse.net/v1/metrics \\
  -H "Authorization: Bearer pp_metrics_token_scrape_001" \\
  -H "Accept: text/plain; version=0.0.4"`}
                />
              </div>

              {/* 4. GET /audits/{id} */}
              <div className="space-y-2">
                <h3 className="text-xs font-mono font-bold text-indigo-300">
                  4. Fetch Audit Results (GET /v1/audits/aud_01J8X9A2K4M7P1Q8R3S2T9V0W1)
                </h3>
                <CodeBlock
                  filename="fetch_results.sh"
                  language="bash"
                  code={`curl -X GET https://api.pagepulse.net/v1/audits/aud_01J8X9A2K4M7P1Q8R3S2T9V0W1 \\
  -H "Authorization: Bearer pp_live_sec_key_xyz994" \\
  -H "X-Request-ID: req_8f1a9c3d4e"`}
                />
              </div>
            </div>
          </div>

          {/* SDK Snippets Tabs */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-bold text-white flex items-center gap-2">
                <Code2 className="w-5 h-5 text-indigo-400" />
                Multi-Language SDK Implementation Snippets
              </h2>

              <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-0.5 font-mono text-xs">
                <button
                  onClick={() => setActiveCodeTab('node')}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    activeCodeTab === 'node' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  Node.js
                </button>
                <button
                  onClick={() => setActiveCodeTab('go')}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    activeCodeTab === 'go' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  Go SDK
                </button>
                <button
                  onClick={() => setActiveCodeTab('python')}
                  className={`px-3 py-1 rounded text-xs transition-colors ${
                    activeCodeTab === 'python' ? 'bg-sky-500/20 text-sky-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  Python
                </button>
              </div>
            </div>

            {activeCodeTab === 'node' && <CodeBlock code={nodeSample} language="typescript" filename="audit.ts" />}
            {activeCodeTab === 'go' && <CodeBlock code={goSample} language="go" filename="main.go" />}
            {activeCodeTab === 'python' && <CodeBlock code={pythonSample} language="python" filename="audit.py" />}
          </div>
        </div>
      )}
    </div>
  );
};
