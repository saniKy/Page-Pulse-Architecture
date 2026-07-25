import { ADRRecord, ApiEndpoint, FailureScenario, NavCategory } from '../types';

export const NAVIGATION_CATEGORIES: NavCategory[] = [
  {
    title: 'Overview',
    items: [
      { id: 'home', sectionId: 'home', title: 'System Overview', subTitle: 'Scale, SLAs & Core Principles', iconName: 'Home' },
      { id: 'architecture', sectionId: 'architecture', title: 'Architecture Topology', subTitle: 'Component Architecture & Flow', iconName: 'Network' },
      { id: 'about', sectionId: 'about', title: 'About Page Pulse', subTitle: 'Engineering Team & Standards', iconName: 'Info' },
    ],
  },
  {
    title: 'Engineering & Design',
    items: [
      { id: 'tech-decisions', sectionId: 'tech-decisions', title: 'Technology Decisions', subTitle: 'ADRs & Trade-off Analysis', badge: '5 ADRs', iconName: 'Cpu' },
      { id: 'failure-analysis', sectionId: 'failure-analysis', title: 'Failure Analysis', subTitle: 'Chaos Scenarios & Mitigations', badge: 'Critical', iconName: 'AlertTriangle' },
      { id: 'observability', sectionId: 'observability', title: 'Observability & Metrics', subTitle: 'SLIs/SLOs, RED/USE & Tracing', iconName: 'Activity' },
    ],
  },
  {
    title: 'Operations & API',
    items: [
      { id: 'rollback', sectionId: 'rollback', title: 'Rollback Protocol', subTitle: 'Zero-Downtime & Canary Pipeline', iconName: 'RotateCcw' },
      { id: 'api-overview', sectionId: 'api-overview', title: 'API Specification', subTitle: 'OpenAPI 3.1 & Playground', iconName: 'Code2' },
      { id: 'deployment', sectionId: 'deployment', title: 'Deployment Guide', subTitle: 'Vercel, Helm & Terraform IaC', iconName: 'Server' },
    ],
  },
];

export const ADR_LIST: ADRRecord[] = [
  {
    id: 'ADR-001',
    title: 'Asynchronous Event-Driven Queueing vs Synchronous Execution',
    status: 'ACCEPTED',
    date: '2026-03-12',
    context: 'Page Pulse must handle bursts of 500 concurrent audit requests without exhausting worker resources or breaching customer HTTP timeout limits. Headless browser URL audits require 2.5s - 8s per page.',
    decision: 'Adopt an asynchronous event-driven architecture using AWS SQS FIFO queues and Redis backing. Synchronous API endpoints immediately validate the URL, issue a cryptographically signed Audit ID (p95 < 50ms), and push audit payload to SQS. Headless workers pull asynchronously.',
    consequences: {
      positive: [
        'Decouples HTTP ingestion from headless worker resource consumption.',
        'Buffers burst spikes (500 concurrent reqs) in SQS without dropping requests or overloading target sites.',
        'Provides guaranteed customer acknowledgment SLA (< 100ms) with Webhook/SSE callbacks upon completion.',
      ],
      negative: [
        'Requires state polling or webhook receiver on the customer side.',
        'Adds distributed state management complexity across Redis and PostgreSQL.',
      ],
    },
    alternativesEvaluated: [
      {
        name: 'Synchronous Long-Polling Worker HTTP Handler',
        reasonRejected: 'Holding 500 HTTP connections open for 8+ seconds overwhelms edge gateway sockets and causes customer timeout drops during bursts.',
      },
      {
        name: 'RabbitMQ AMQP Cluster',
        reasonRejected: 'Higher operational overhead for self-managed cluster nodes compared to AWS SQS managed FIFO auto-scaling durability.',
      },
    ],
  },
  {
    id: 'ADR-002',
    title: 'Headless Chrome Worker Isolation via Firecracker MicroVMs vs Container Pods',
    status: 'ACCEPTED',
    date: '2026-03-28',
    context: 'Executing untrusted target URL JavaScript in headless Chrome poses severe SSRF, remote code execution (RCE), and cross-tenant memory leakage risks.',
    decision: 'Deploy Playwright worker instances inside ephemeral Firecracker MicroVMs with lightweight Linux micro-kernels. Every audit run spins up an isolated, sandboxed microVM with eBPF egress network rules blocking private IP ranges (10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16, 169.254.169.254).',
    consequences: {
      positive: [
        'Hardware-level hypervisor virtualization eliminates container escape vectors.',
        'MicroVM startup time is < 120ms, maintaining rapid scale-out capability.',
        'Strict kernel cgroups guarantee hard memory (1.5 GB) and CPU limits per audit.',
      ],
      negative: [
        'Requires bare-metal AWS i3en / GCP n2-standard metal instances for nested virtualization.',
      ],
    },
    alternativesEvaluated: [
      {
        name: 'Standard Kubernetes Pod with Docker Seccomp',
        reasonRejected: 'Shared Linux kernel vulnerability vector; browser zero-day escapes could compromise host node or access cloud instance metadata.',
      },
    ],
  },
  {
    id: 'ADR-003',
    title: 'Dual-Layer Storage: Redis Enterprise Cluster + TimescaleDB PostgreSQL',
    status: 'ACCEPTED',
    date: '2026-04-05',
    context: 'The system generates fast short-lived execution state (status updates, progress %) and persistent historical audit data with performance metrics.',
    decision: 'Utilize Redis Enterprise Cluster for ephemeral job status, idempotency locks, rate-limiting tokens, and hot cache (< 15-minute TTL). Persist finalized audit metrics, Lighthouse scores, and historical logs into PostgreSQL with TimescaleDB hyper-tables partition by day.',
    consequences: {
      positive: [
        'Sub-millisecond status lookups for polling clients via Redis.',
        'TimescaleDB chunk compression reduces disk footprint by 78% for historical analytical queries.',
        'Scales to millions of historical URL audit records seamlessly.',
      ],
      negative: [
        'Dual write complexity requires saga/transactional outbox pattern to prevent Redis-Postgres state drift.',
      ],
    },
    alternativesEvaluated: [
      {
        name: 'Single MongoDB Cluster',
        reasonRejected: 'Slower aggregation performance for time-series analytics and higher memory overhead under heavy concurrent reads.',
      },
    ],
  },
  {
    id: 'ADR-004',
    title: 'Outbound SSRF Mitigation & DNS Pinning Proxy',
    status: 'ACCEPTED',
    date: '2026-04-18',
    context: 'Workers audit customer URLs. Malicious URLs could attempt Server-Side Request Forgery against internal cloud control planes (AWS IMDS 169.254.169.254, Kubernetes API, internal RPCs).',
    decision: 'Enforce a custom DNS-resolving egress proxy (Smokescreen/Envoy) for all headless browser outbound HTTP traffic. Re-resolves target domain IP addresses at TCP connect time and rejects connection if destination maps to RFC 1918 or link-local address space.',
    consequences: {
      positive: [
        'Prevents DNS rebinding attacks where domain dynamically updates from public IP to internal private IP after validation.',
        'Complies with OWASP Top 10 API Security SSRF mitigation standard.',
      ],
      negative: [
        'Adds ~15ms DNS resolution overhead per unique HTTP host connection during audit runs.',
      ],
    },
    alternativesEvaluated: [
      {
        name: 'Simple RegEx URL String Filtering',
        reasonRejected: 'Vulnerable to DNS rebinding, HTTP 302 redirects to private IPs, and hexadecimal IPv4 bypass attempts (e.g. 0x7f000001).',
      },
    ],
  },
  {
    id: 'ADR-005',
    title: 'Idempotency Key Enforcement with Distributed Redis Locks',
    status: 'ACCEPTED',
    date: '2026-05-02',
    context: 'Customers sending automated batch requests or retry loops under high burst conditions can trigger duplicate audits for identical URLs within seconds.',
    decision: 'Mandate `X-Idempotency-Key` header on `POST /v1/audits`. Check Redis for active key. If duplicate found within 300 seconds, return HTTP 202 with existing `audit_id` without queuing duplicate headless execution.',
    consequences: {
      positive: [
        'Eliminates duplicate headless worker execution, saving up to 35% CPU/RAM costs during client retry storms.',
        'Provides deterministic response behavior for client retry logic.',
      ],
      negative: [
        'Clients must implement unique UUID v4 header generation.',
      ],
    },
    alternativesEvaluated: [
      {
        name: 'Database Unique Constraint on URL + Timestamp',
        reasonRejected: 'Causes unnecessary DB lock contention and higher latency compared to memory lock in Redis.',
      },
    ],
  },
];

export const FAILURE_SCENARIOS: FailureScenario[] = [
  {
    id: 'FAIL-001',
    title: 'Sudden 500+ Concurrent Request Burst (5x Normal Capacity)',
    severity: 'CRITICAL',
    triggerCondition: 'HTTP Ingestion RPS spikes from 15 req/sec to 500 req/sec within 10 seconds.',
    impact: 'Potential queue backing up to 10,000+ items, CPU saturation on API edge nodes.',
    automatedMitigation: 'Envoy Rate Limiter applies token-bucket throttling per API Key (429 Too Many Requests with Retry-After). SQS triggers AWS Auto Scaling Group on Headless Worker fleet based on SQS ApproximateNumberOfMessagesVisible metric (scales from 10 to 60 workers in 90 seconds).',
    manualRunbookStep: 'If SQS queue depth exceeds 2,500 for > 3 mins, trigger Emergency Spot Instance allocation script `scripts/scale-emergency-workers.sh --desired 100`.',
    mttrTarget: '< 2 minutes',
  },
  {
    id: 'FAIL-002',
    title: 'Target URL Tarpit / Slow Response / Memory Leaks in Browser Engine',
    severity: 'HIGH',
    triggerCondition: 'Target URL holds HTTP connection open or streams infinite chunked response / infinite loop JS script.',
    impact: 'Worker browser process hangs indefinitely, consuming 100% CPU and exhausting memory.',
    automatedMitigation: 'Playwright navigation context enforces strict 10.0s hard timeout. Linux cgroup memory limit enforces 1.5 GB limit per process; OS sends SIGKILL if exceeded. Worker process recycles browser instance after every 25 completed jobs to clear V8 heap fragmentation.',
    manualRunbookStep: 'Inspect stuck worker logs via Grafana Loki dashboard filtering `event=audit_timeout_exceeded`. Check if target host IP needs temporary circuit-breaker blacklist.',
    mttrTarget: 'Automated (< 10 seconds per worker job)',
  },
  {
    id: 'FAIL-003',
    title: 'PostgreSQL Database Connection Pool Exhaustion',
    severity: 'CRITICAL',
    triggerCondition: 'Active DB connections reach 100% capacity (max_connections = 500) during heavy concurrent audit status persistence.',
    impact: 'API gateway returns 500 Internal Server Errors; worker state updates fail.',
    automatedMitigation: 'PgBouncer connection pooler sits between application pods and PostgreSQL using transaction pooling mode (2,000 virtual connections to 100 physical connections). API service uses circuit breaker (Resilience4j) to fallback status writes to Redis when DB latency > 1,500ms.',
    manualRunbookStep: 'Execute `kubectl scale deployment pgbouncer --replicas=5` and inspect long-running queries in pg_stat_activity using `./scripts/pg-kill-idle.sql`.',
    mttrTarget: '< 3 minutes',
  },
  {
    id: 'FAIL-004',
    title: 'SSRF Attack Vector / Internal Network Probe Attempt',
    severity: 'HIGH',
    triggerCondition: 'Customer submits URL pointing to `http://169.254.169.254/latest/meta-data/` or internal DNS domain `http://vault.internal.net`.',
    impact: 'Exposed cloud secrets, IAM tokens, or internal microservice endpoints.',
    automatedMitigation: 'Smokescreen Egress Proxy inspects TCP DNS resolution at transport layer. Instantly blocks connection, terminates headless browser tab, and flags audit status as `REJECTED_SECURITY_SSRF`. Security event dispatched to CloudWatch Logs & PagerDuty alert.',
    manualRunbookStep: 'Review API Key originating the SSRF attempt in SIEM logs. Block tenant account if malicious pattern confirmed.',
    mttrTarget: 'Automated (Instant connection rejection)',
  },
  {
    id: 'FAIL-005',
    title: 'Redis Cluster Node Master Failure',
    severity: 'HIGH',
    triggerCondition: 'Hardware fault or network partition on Redis Primary Node 1.',
    impact: 'Transient 1-3 second cache miss spike and idempotency lock write failure.',
    automatedMitigation: 'Redis Sentinel / Sentinel Cluster automatically detects node loss in < 3s and promotes Replica Node to Primary. Application Redis SDK (ioredis) automatically re-routes commands to new Primary without container restart.',
    manualRunbookStep: 'Monitor cluster health via Redis Insight. Verify failover completes and new replica node provisions via AWS ElastiCache auto-healing.',
    mttrTarget: '< 5 seconds (Automated failover)',
  },
];

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    method: 'POST',
    path: '/v1/audit',
    summary: 'Submit URL Audit Job (POST /audit)',
    description: 'Enqueues a target URL for asynchronous Page Pulse diagnostic auditing. Accepts performance options, viewport emulation, idempotency keys, and webhook callbacks.',
    rateLimit: '100 requests/minute (Free) | 5,000 requests/minute (Pro)',
    headers: [
      { name: 'Authorization', required: true, description: 'Bearer API Key (`Bearer pp_live_sec_key_xyz994`)' },
      { name: 'X-Idempotency-Key', required: true, description: 'Unique UUID v4 string (e.g. `550e8400-e29b-41d4-a716-446655440000`) to prevent duplicate execution.' },
      { name: 'X-Request-ID', required: false, description: 'Unique request tracing identifier for log correlation (e.g. `req_99a1f2882b`). Auto-generated if omitted.' },
      { name: 'Content-Type', required: true, description: '`application/json`' },
    ],
    requestBody: `{
  "url": "https://example.com/landing",
  "webhook_url": "https://api.customer.com/hooks/page-pulse",
  "options": {
    "viewport": { "width": 1440, "height": 900 },
    "emulate_device": "desktop",
    "capture_screenshot": true,
    "lighthouse_metrics": true,
    "timeout_ms": 10000
  }
}`,
    responseSuccess: `{
  "status": "success",
  "code": 202,
  "request_id": "req_99a1f2882b",
  "data": {
    "audit_id": "aud_01J8X9A2K4M7P1Q8R3S2T9V0W1",
    "url": "https://example.com/landing",
    "state": "QUEUED",
    "idempotent_replay": false,
    "estimated_start_in_seconds": 1.2,
    "created_at": "2026-07-25T00:00:00.000Z"
  }
}`,
    responseError: `{
  "status": "error",
  "code": 429,
  "request_id": "req_99a1f2882b",
  "error": {
    "type": "RATE_LIMIT_EXCEEDED",
    "message": "Rate limit of 100 requests/min exceeded for API Key. Retry after 2.5 seconds.",
    "retry_after_seconds": 2.5,
    "doc_url": "https://docs.pagepulse.net/errors/RATE_LIMIT_EXCEEDED"
  }
}`,
  },
  {
    method: 'GET',
    path: '/v1/audits/{audit_id}',
    summary: 'Fetch Audit Diagnostic Results',
    description: 'Retrieves current execution state or finalized URL performance metrics, Core Web Vitals, Lighthouse scores, console logs, and artifact URLs.',
    rateLimit: '500 requests/minute per API key',
    headers: [
      { name: 'Authorization', required: true, description: 'Bearer API Key (`Bearer pp_live_sec_key_xyz994`)' },
      { name: 'X-Request-ID', required: false, description: 'Optional request tracing ID.' },
    ],
    responseSuccess: `{
  "status": "success",
  "code": 200,
  "request_id": "req_01a2b3c4d5",
  "data": {
    "audit_id": "aud_01J8X9A2K4M7P1Q8R3S2T9V0W1",
    "url": "https://example.com/landing",
    "state": "COMPLETED",
    "metrics": {
      "first_contentful_paint_ms": 420,
      "largest_contentful_paint_ms": 1150,
      "cumulative_layout_shift": 0.02,
      "total_blocking_time_ms": 45,
      "http_status": 200,
      "dom_elements_count": 842,
      "page_size_bytes": 1420800
    },
    "lighthouse": {
      "performance": 98,
      "accessibility": 100,
      "best_practices": 96,
      "seo": 100
    },
    "artifacts": {
      "screenshot_url": "https://cdn.pagepulse.net/artifacts/aud_01J8/screenshot.webp",
      "dom_har_url": "https://cdn.pagepulse.net/artifacts/aud_01J8/network.har"
    },
    "duration_ms": 3240,
    "completed_at": "2026-07-25T00:00:03.240Z"
  }
}`,
    responseError: `{
  "status": "error",
  "code": 404,
  "request_id": "req_01a2b3c4d5",
  "error": {
    "type": "RESOURCE_NOT_FOUND",
    "message": "Audit ID 'aud_invalid' does not exist or has expired from retention storage.",
    "doc_url": "https://docs.pagepulse.net/errors/RESOURCE_NOT_FOUND"
  }
}`,
  },
  {
    method: 'GET',
    path: '/v1/health',
    summary: 'Service Health Probes (GET /health)',
    description: 'Returns health status of API Gateway, Redis Sentinel cluster, AWS SQS queues, and TimescaleDB PostgreSQL database for load balancers and Kubernetes liveness/readiness checks.',
    rateLimit: 'Unlimited (Internal / ALB check)',
    headers: [
      { name: 'X-Request-ID', required: false, description: 'Optional request tracing ID.' },
    ],
    responseSuccess: `{
  "status": "HEALTHY",
  "timestamp": "2026-07-25T00:00:00.000Z",
  "checks": {
    "redis_cluster": "UP",
    "sqs_ingestion_queue": "UP",
    "timescale_db": "UP",
    "worker_pool_available": 42,
    "current_queue_depth": 14
  }
}`,
    responseError: `{
  "status": "UNHEALTHY",
  "code": 503,
  "timestamp": "2026-07-25T00:00:00.000Z",
  "checks": {
    "redis_cluster": "UP",
    "sqs_ingestion_queue": "DOWN",
    "timescale_db": "UP"
  }
}`,
  },
  {
    method: 'GET',
    path: '/v1/metrics',
    summary: 'Prometheus Metrics Exposition (GET /metrics)',
    description: 'Exposes real-time Prometheus system metrics in standard text format (`text/plain; version=0.0.4`) for scraping by Prometheus or OpenTelemetry Collector.',
    rateLimit: '60 requests/minute per IP (Internal scrape endpoint)',
    headers: [
      { name: 'Accept', required: false, description: '`text/plain; version=0.0.4` or `text/plain`' },
      { name: 'Authorization', required: true, description: 'Bearer Monitoring Scrape Token (`Bearer pp_metrics_token_...`)' },
    ],
    responseSuccess: `# HELP http_requests_total Total number of HTTP requests processed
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
active_microvm_workers 48`,
    responseError: `{
  "status": "error",
  "code": 401,
  "error": {
    "type": "UNAUTHORIZED",
    "message": "Invalid or missing Prometheus metrics scrape token."
  }
}`,
  },
];

export const ARCHITECTURE_MERMAID = `graph TD
    Client[Client App / API Consumers] -->|HTTP POST /v1/audits| CloudflareEdge[Cloudflare Edge / WAF]
    CloudflareEdge -->|Rate Limit & Mutual TLS| EnvoyGateway[Envoy Edge API Gateway]
    
    subgraph Ingestion Tier
        EnvoyGateway -->|Idempotency Check| RedisCluster[(Redis Enterprise Cluster)]
        EnvoyGateway -->|Push Audit Event| SQSQueue[AWS SQS FIFO Queue]
        EnvoyGateway -->|Fast HTTP 202 Ack| Client
    end

    subgraph Worker Execution Pool
        WorkerScaler[Worker Auto-Scaler] -->|Monitor Queue Depth| SQSQueue
        WorkerScaler -->|Spin up Pods| WorkerPool[Firecracker MicroVM Worker Fleet]
        SQSQueue -->|Poll Jobs| WorkerPool
        WorkerPool -->|Sandboxed Outbound HTTP| SmokescreenProxy[Smokescreen DNS Egress Proxy]
        SmokescreenProxy -->|Validated Traffic| TargetURL[Target Customer Web Server]
    end

    subgraph Data & Storage Tier
        WorkerPool -->|Persist Hot Status| RedisCluster
        WorkerPool -->|Persist Audits & Metrics| PgBouncer[PgBouncer Pooler]
        PgBouncer -->|TimescaleDB Hypertable| PostgresDB[(PostgreSQL Database)]
        WorkerPool -->|Upload Screenshots & HAR| S3Bucket[S3 Artifact Storage]
    end

    subgraph Outbound Notification & Observability
        WorkerPool -->|Trigger Webhooks| WebhookService[Webhook Dispatcher]
        WebhookService -->|HMAC Signed POST| CustomerWebhook[Customer Webhook Endpoint]
        WorkerPool -->|Tracing & Metrics| OTelCollector[OpenTelemetry Collector]
        OTelCollector --> Prometheus[(Prometheus / Grafana)]
    end

    style CloudflareEdge fill:#1e293b,stroke:#38bdf8,stroke-width:2px,color:#fff
    style EnvoyGateway fill:#0f172a,stroke:#3b82f6,stroke-width:2px,color:#fff
    style SQSQueue fill:#1e1b4b,stroke:#818cf8,stroke-width:2px,color:#fff
    style WorkerPool fill:#064e3b,stroke:#34d399,stroke-width:2px,color:#fff
    style SmokescreenProxy fill:#701a75,stroke:#f0abfc,stroke-width:2px,color:#fff
    style RedisCluster fill:#881337,stroke:#fb7185,stroke-width:2px,color:#fff
    style PostgresDB fill:#1e293b,stroke:#0ea5e9,stroke-width:2px,color:#fff
`;

export const SEQUENCE_DIAGRAM_MERMAID = `sequenceDiagram
    autonumber
    actor Client
    participant Gateway as Envoy API Gateway
    participant Redis as Redis Cluster
    participant SQS as SQS FIFO Queue
    participant Worker as Headless MicroVM Worker
    participant Target as Target URL Server
    participant DB as TimescaleDB / S3
    actor CustomerHook as Customer Webhook

    Client->>Gateway: POST /v1/audits (X-Idempotency-Key, Bearer Token)
    Gateway->>Redis: Check Idempotency Key & Rate Limit
    alt Duplicate Key within 300s
        Redis-->>Gateway: Return existing audit_id
        Gateway-->>Client: HTTP 202 Accepted (Replay Existing Job)
    else New Request
        Gateway->>SQS: Send Audit Job Message
        Gateway->>Redis: Set Key Lock (TTL = 300s)
        Gateway-->>Client: HTTP 202 Accepted (audit_id: aud_01J8, p95 < 45ms)
    end

    SQS->>Worker: Consume Audit Job Message
    Worker->>Worker: Initialize Headless Chromium Context
    Worker->>Target: HTTP GET / Target URL (via Smokescreen SSRF Proxy)
    Target-->>Worker: HTML, Assets, Web Vitals, HAR Streams
    Worker->>Worker: Run Lighthouse Calculation & Page Performance Analysis
    Worker->>DB: Persist Audits, Web Vitals, HAR & Upload Screenshots
    Worker->>Redis: Update Job Status = COMPLETED
    Worker->>CustomerHook: Dispatch Webhook (HMAC-SHA256 Signature)
`;
