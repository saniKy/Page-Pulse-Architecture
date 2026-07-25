import React, { useState } from 'react';
import { Play, Check, Copy, Code2, Terminal, ArrowRight, ShieldCheck } from 'lucide-react';
import { API_ENDPOINTS } from '../data/docContent';
import { CodeBlock } from './CodeBlock';

export const ApiPlayground: React.FC = () => {
  const [selectedEndpoint, setSelectedEndpoint] = useState<string>('/v1/audit');
  const [targetUrl, setTargetUrl] = useState<string>('https://example.com/landing');
  const [idempotencyKey, setIdempotencyKey] = useState<string>(
    '550e8400-e29b-41d4-a716-446655440000'
  );
  const [loading, setLoading] = useState<boolean>(false);
  const [responseJson, setResponseJson] = useState<string | null>(null);
  const [copiedCurl, setCopiedCurl] = useState<boolean>(false);

  const endpointData = API_ENDPOINTS.find((e) => e.path === selectedEndpoint) || API_ENDPOINTS[0];

  const handleSendRequest = () => {
    setLoading(true);
    setResponseJson(null);

    setTimeout(() => {
      setLoading(false);
      if (selectedEndpoint === '/v1/audit' || selectedEndpoint === '/v1/audits') {
        const auditId = `aud_${Math.random().toString(36).substring(2, 12).toUpperCase()}`;
        setResponseJson(
          JSON.stringify(
            {
              status: 'success',
              code: 202,
              request_id: `req_${Math.random().toString(36).substring(2, 10)}`,
              data: {
                audit_id: auditId,
                url: targetUrl,
                state: 'QUEUED',
                idempotent_key: idempotencyKey,
                idempotent_replay: false,
                estimated_start_in_seconds: 1.1,
                created_at: new Date().toISOString(),
              },
            },
            null,
            2
          )
        );
      } else if (selectedEndpoint === '/v1/audits/{audit_id}') {
        setResponseJson(
          JSON.stringify(
            {
              status: 'success',
              code: 200,
              request_id: `req_${Math.random().toString(36).substring(2, 10)}`,
              data: {
                audit_id: 'aud_01J8X9A2K4M7P1Q8R3S2T9V0W1',
                url: targetUrl,
                state: 'COMPLETED',
                metrics: {
                  first_contentful_paint_ms: 420,
                  largest_contentful_paint_ms: 1150,
                  cumulative_layout_shift: 0.02,
                  total_blocking_time_ms: 45,
                  http_status: 200,
                  dom_elements_count: 842,
                  page_size_bytes: 1420800,
                },
                lighthouse: {
                  performance: 98,
                  accessibility: 100,
                  best_practices: 96,
                  seo: 100,
                },
                artifacts: {
                  screenshot_url: 'https://cdn.pagepulse.net/artifacts/aud_01J8/screenshot.webp',
                  dom_har_url: 'https://cdn.pagepulse.net/artifacts/aud_01J8/network.har',
                },
                duration_ms: 3240,
                completed_at: new Date().toISOString(),
              },
            },
            null,
            2
          )
        );
      } else if (selectedEndpoint === '/v1/metrics') {
        setResponseJson(
          `# HELP http_requests_total Total number of HTTP requests processed
# TYPE http_requests_total counter
http_requests_total{method="POST",route="/v1/audit",status="202"} 148209
http_requests_total{method="GET",route="/v1/audits",status="200"} 893410

# HELP http_request_duration_seconds HTTP request duration histogram
# TYPE http_request_duration_seconds histogram
http_request_duration_seconds_bucket{le="0.05"} 120480
http_request_duration_seconds_bucket{le="0.1"} 145020
http_request_duration_seconds_bucket{le="+Inf"} 148209
http_request_duration_seconds_sum 4821.42
http_request_duration_seconds_count 148209

# HELP active_microvm_workers Number of active Firecracker MicroVM workers
# TYPE active_microvm_workers gauge
active_microvm_workers 48`
        );
      } else {
        setResponseJson(
          JSON.stringify(
            {
              status: 'HEALTHY',
              timestamp: new Date().toISOString(),
              checks: {
                redis_cluster: 'UP',
                sqs_ingestion_queue: 'UP',
                timescale_db: 'UP',
                worker_pool_available: 42,
                current_queue_depth: 14,
              },
            },
            null,
            2
          )
        );
      }
    }, 400);
  };

  const generateCurl = () => {
    if (selectedEndpoint === '/v1/audit' || selectedEndpoint === '/v1/audits') {
      return `curl -X POST https://api.pagepulse.net/v1/audit \\
  -H "Authorization: Bearer pp_live_sec_key_xyz994" \\
  -H "X-Idempotency-Key: ${idempotencyKey}" \\
  -H "X-Request-ID: req_8f1a9c3d4e" \\
  -H "Content-Type: application/json" \\
  -d '{
    "url": "${targetUrl}",
    "webhook_url": "https://api.customer.com/hooks/page-pulse",
    "options": {
      "capture_screenshot": true,
      "lighthouse_metrics": true,
      "emulate_device": "desktop"
    }
  }'`;
    } else if (selectedEndpoint === '/v1/health') {
      return `curl -X GET https://api.pagepulse.net/v1/health \\
  -H "X-Request-ID: req_8f1a9c3d4e"`;
    } else if (selectedEndpoint === '/v1/metrics') {
      return `curl -X GET https://api.pagepulse.net/v1/metrics \\
  -H "Authorization: Bearer pp_metrics_token_scrape_001" \\
  -H "Accept: text/plain; version=0.0.4"`;
    }
    return `curl -X GET https://api.pagepulse.net/v1/audits/aud_01J8X9A2K4M7P1Q8R3S2T9V0W1 \\
  -H "Authorization: Bearer pp_live_sec_key_xyz994" \\
  -H "X-Request-ID: req_8f1a9c3d4e"`;
  };

  const copyCurl = () => {
    navigator.clipboard.writeText(generateCurl());
    setCopiedCurl(true);
    setTimeout(() => setCopiedCurl(false), 2000);
  };

  return (
    <div className="my-8 rounded-xl border border-slate-800 bg-[#090d16] p-5 sm:p-6 shadow-2xl">
      <div className="flex items-center justify-between pb-4 border-b border-slate-800">
        <div className="flex items-center gap-2">
          <Code2 className="w-5 h-5 text-emerald-400" />
          <h3 className="text-base font-bold text-slate-100">
            Interactive OpenAPI 3.1 Console &amp; Test Playground
          </h3>
        </div>
        <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-slate-800 text-emerald-400 border border-slate-700">
          PRODUCTION ENDPOINTS
        </span>
      </div>

      {/* Endpoint Selector Tabs */}
      <div className="flex flex-wrap gap-2 my-4">
        {API_ENDPOINTS.map((api) => (
          <button
            key={api.path}
            onClick={() => {
              setSelectedEndpoint(api.path);
              setResponseJson(null);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-mono font-medium transition-all flex items-center gap-2 ${
              selectedEndpoint === api.path
                ? 'bg-sky-500/20 text-sky-300 border border-sky-500/40 shadow-sm'
                : 'bg-slate-900 hover:bg-slate-800 text-slate-400 border border-slate-800'
            }`}
          >
            <span
              className={`px-1.5 py-0.5 rounded text-[9px] font-bold ${
                api.method === 'POST' ? 'bg-emerald-500/20 text-emerald-300' : 'bg-sky-500/20 text-sky-300'
              }`}
            >
              {api.method}
            </span>
            <span>{api.path}</span>
          </button>
        ))}
      </div>

      {/* Request Form */}
      <div className="p-4 rounded-lg bg-slate-950 border border-slate-800 space-y-4">
        <div>
          <label className="block text-xs font-mono text-slate-400 mb-1">
            Target URL to Audit
          </label>
          <input
            type="text"
            value={targetUrl}
            onChange={(e) => setTargetUrl(e.target.value)}
            className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 focus:outline-none focus:border-sky-500/50"
          />
        </div>

        {selectedEndpoint === '/v1/audits' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                X-Idempotency-Key
              </label>
              <input
                type="text"
                value={idempotencyKey}
                onChange={(e) => setIdempotencyKey(e.target.value)}
                className="w-full px-3 py-2 bg-slate-900 border border-slate-800 rounded-lg text-xs font-mono text-slate-100 focus:outline-none focus:border-sky-500/50"
              />
            </div>
            <div>
              <label className="block text-xs font-mono text-slate-400 mb-1">
                Authorization Header
              </label>
              <input
                type="text"
                value="Bearer pp_live_sample_key_994"
                disabled
                className="w-full px-3 py-2 bg-slate-900/50 border border-slate-800/80 rounded-lg text-xs font-mono text-slate-500"
              />
            </div>
          </div>
        )}

        <div className="flex items-center justify-between pt-2">
          <button
            onClick={copyCurl}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded bg-slate-900 hover:bg-slate-800 text-slate-300 border border-slate-800 text-xs font-mono transition-colors"
          >
            {copiedCurl ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Terminal className="w-3.5 h-3.5 text-slate-400" />}
            {copiedCurl ? 'Copied cURL' : 'Copy cURL Command'}
          </button>

          <button
            onClick={handleSendRequest}
            disabled={loading}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-all shadow-md shadow-emerald-600/20"
          >
            {loading ? (
              <span className="animate-spin text-white">⚙</span>
            ) : (
              <Play className="w-3.5 h-3.5 fill-current" />
            )}
            Execute Test Request
          </button>
        </div>
      </div>

      {/* Response Preview */}
      {responseJson && (
        <div className="mt-4">
          <div className="flex items-center justify-between text-xs font-mono text-slate-400 mb-2">
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              API Gateway Response
            </span>
            <span className="text-emerald-400 font-bold">HTTP 202 ACCEPTED (Latency: 38ms)</span>
          </div>
          <CodeBlock code={responseJson} language="json" filename="response.json" />
        </div>
      )}
    </div>
  );
};
