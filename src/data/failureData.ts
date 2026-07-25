export interface FailureMode {
  id: string;
  title: string;
  isTopLikelyAtScale: boolean; // Highlights top 3 at 10k req/day & 500 concurrent users
  category: 'DEPENDENCY' | 'CONCURRENCY' | 'CACHE' | 'DATABASE' | 'WORKER' | 'DEPLOYMENT' | 'NETWORK';
  description: string;
  rootCause: string;
  businessImpact: string;
  likelihood: 'HIGH' | 'MEDIUM' | 'LOW';
  severity: 'CRITICAL' | 'HIGH' | 'MEDIUM';
  detection: {
    metrics: string[];
    logSignature: string;
    alertTrigger: string;
  };
  mitigation: string;
  recovery: string;
  prevention: string;
  monitoring: string;
  runbook: string[];
}

export const FAILURE_MODES: FailureMode[] = [
  {
    id: 'FAIL-001',
    title: 'External Target Website Timeout & Slow Response',
    isTopLikelyAtScale: true,
    category: 'DEPENDENCY',
    description: 'Target websites being audited respond slowly (> 30s), hang connection handshakes, or employ strict anti-bot rate limiting/cloudflare challenges.',
    rootCause: 'External web servers experience heavy traffic, CDN anti-scraping blockades, DNS latency spikes, or intentionally stall HTTP GET requests for automated Playwright browsers.',
    businessImpact: 'Worker thread slot holding, increasing queue latency for subsequent legitimate audit requests. Slight degradation in audit completion SLA.',
    likelihood: 'HIGH',
    severity: 'MEDIUM',
    detection: {
      metrics: [
        'audit_worker_job_duration_seconds > 30s',
        'http_client_timeout_count_total increasing',
        'playwright_navigation_timeout_errors_total > 5%'
      ],
      logSignature: '["ERROR"] PlaywrightTimeoutError: Navigation timeout of 30000ms exceeded for target URL',
      alertTrigger: 'PagerDuty Warning: Outbound HTTP timeout rate > 8% over 5m window'
    },
    mitigation: 'Enforce strict 15-second Playwright page load deadlines. Force socket hangup and mark job status as TARGET_TIMEOUT with retry penalty.',
    recovery: 'Job automatically transitions to DLQ if retry attempts (3x with exponential backoff) fail. Worker slot is freed instantly upon socket termination.',
    prevention: 'Deploy Smokescreen egress proxy with per-domain rate limiting and fallback headless rendering profile (disabling images/stylesheets for fast DOM analysis).',
    monitoring: 'Grafana panel monitoring target domain response time percentiles (p50, p95, p99) and socket cancellation counts.',
    runbook: [
      '1. Check Grafana dashboard for target domain timeout clusters: `sum(rate(target_timeout_total[5m])) by (domain)`.',
      '2. If a single domain is stalling worker threads, inject an emergency egress domain block in Redis: `SET domain_block:<domain> 1 EX 3600`.',
      '3. Verify worker thread pool utilization drops back below 70%: `kubectl exec -it worker-0 -- status-check`.',
      '4. Flush stalled job queue items with status TARGET_TIMEOUT.'
    ]
  },
  {
    id: 'FAIL-002',
    title: 'Burst Traffic Exceeding Concurrency & Worker Saturation',
    isTopLikelyAtScale: true,
    category: 'CONCURRENCY',
    description: 'Instant burst of 500+ concurrent user audit requests saturates the available worker pool slots, causing SQS queue backlog accumulation.',
    rootCause: 'Marketing campaigns, client batch API scripts, or automated DDoS attempts submitting 500+ requests per second simultaneously.',
    businessImpact: 'P99 audit queue wait times spike from 2.5 seconds up to 45 seconds. SLA breach for non-enterprise free-tier users.',
    likelihood: 'HIGH',
    severity: 'HIGH',
    detection: {
      metrics: [
        'sqs_approximate_number_of_messages_visible > 200',
        'worker_active_chromium_instances == worker_max_capacity',
        'api_response_time_p99 > 3000ms'
      ],
      logSignature: '["WARN"] Worker pool saturated (100/100 active browser contexts). Queueing incoming SQS payload.',
      alertTrigger: 'PagerDuty High: SQS Audit Queue depth exceeded 250 messages for > 2 minutes'
    },
    mitigation: 'Automatic HPA (Horizontal Pod Autoscaler) triggers scaling EKS MicroVM worker nodes from 10 to 60 replicas based on SQS queue depth.',
    recovery: 'Once worker fleet scales up, queue depth drains at ~120 jobs/sec, restoring normal p95 queue wait times (< 3 seconds).',
    prevention: 'Enforce tenant-based token bucket rate limiting at SlowAPI / Envoy gateway (Max 60 req/min for standard tiers, 1000 req/min for Enterprise).',
    monitoring: 'Kubernetes HPA queue metrics, SQS ApproximateNumberOfMessagesVisible metric alarms, and active browser context gauges.',
    runbook: [
      '1. Check SQS queue depth: `aws sqs get-queue-attributes --queue-url $SQS_URL --attribute-names ApproximateNumberOfMessagesVisible`.',
      '2. Manually trigger emergency Kubernetes deployment scale-up: `kubectl scale deployment/audit-worker --replicas=50`.',
      '3. Verify cluster node capacity and AWS Auto Scaling Group instance provision: `kubectl get nodes -l role=headless-worker`.',
      '4. Observe queue depth draining rate in Grafana SQS Dashboard.'
    ]
  },
  {
    id: 'FAIL-003',
    title: 'Redis Outage & Connection Pool Exhaustion',
    isTopLikelyAtScale: true,
    category: 'CACHE',
    description: 'Redis Master primary node failure, cluster split-brain, or max connection limit reached (10,000 active clients) due to unclosed socket connections.',
    rootCause: 'Memory exhaustion (OOM) on Redis instance, failover delay during AWS ElastiCache failover, or FastAPI gateway connection leaks.',
    businessImpact: 'Idempotency key checks fail, rate limit enforcement bypass, status polling endpoint returns 500 Internal Server Error.',
    likelihood: 'HIGH',
    severity: 'CRITICAL',
    detection: {
      metrics: [
        'redis_connected_clients >= 9500',
        'redis_used_memory_bytes >= maxmemory',
        'fastapi_redis_connection_error_total > 10'
      ],
      logSignature: '["CRITICAL"] redis.exceptions.ConnectionError: Too many connections / Connection refused at 10.0.1.45:6379',
      alertTrigger: 'PagerDuty Critical: Redis Master Unreachable or Connected Clients > 95%'
    },
    mitigation: 'FastAPI gateway catches Redis ConnectionError and falls back to Local Memory In-Memory Cache (LRU) for transient idempotency checks.',
    recovery: 'AWS ElastiCache Sentinel triggers automatic failover to Replica node within 3 seconds. Connection pools auto-reconnect with backoff.',
    prevention: 'Configure strict Redis client connection pooling (`max_connections=500` per pod) with connection timeout and maxmemory-lru eviction policy.',
    monitoring: 'Redis Engine CPU Utilization, FreeableMemory, CurrConnections, and CacheHitRate in CloudWatch.',
    runbook: [
      '1. Inspect Redis cluster health status: `redis-cli -h $REDIS_HOST -p 6379 cluster info` or `info clients`.',
      '2. If connection pool leak suspected, kill idle client connections: `redis-cli CLIENT KILL TYPE normal`.',
      '3. If primary node failed, verify Sentinel failover state: `aws elasticache describe-replication-groups`.',
      '4. Restart FastAPI gateway pods to re-initialize clean connection pools: `kubectl rollout restart deployment/api-gateway`.'
    ]
  },
  {
    id: 'FAIL-004',
    title: 'Database Pool Starvation & Hypertable Lock Contention',
    isTopLikelyAtScale: true,
    category: 'DATABASE',
    description: 'PostgreSQL connection pool reaches max capacity (200 connections) during heavy concurrent audit status inserts and historical queries.',
    rootCause: 'Long-running analytic queries without index scans locking TimescaleDB hypertable partitions during high-frequency worker batch inserts.',
    businessImpact: 'API gateway requests experience connection timeout (504 Gateway Timeout). Delayed persistence of completed audit reports.',
    likelihood: 'MEDIUM',
    severity: 'CRITICAL',
    detection: {
      metrics: [
        'pg_stat_activity_count{state="active"} >= 195',
        'db_connection_wait_time_seconds > 5s',
        'postgresql_deadlocks_total > 0'
      ],
      logSignature: '["ERROR"] asyncpg.exceptions.TooManyConnectionsError: sorry, too many clients already',
      alertTrigger: 'PagerDuty Critical: PostgreSQL active connections > 90% capacity for > 1 minute'
    },
    mitigation: 'PgBouncer connection pooler sitting in front of PostgreSQL queues incoming connections and drops idle transactions.',
    recovery: 'Cancel long-running analytical queries (`pg_cancel_backend()`). PgBouncer instantly frees 150+ connection slots for worker writes.',
    prevention: 'Offload analytical reporting queries to PostgreSQL Read Replicas and enforce strict 5-second query statement timeouts (`statement_timeout = 5000`).',
    monitoring: 'PgBouncer active pool size, PostgreSQL slow query log duration, and TimescaleDB chunk compression status.',
    runbook: [
      '1. Connect to PgBouncer admin console: `psql -h $PGBOUNCER_HOST -p 6432 -U pgbouncer pgbouncer` -> `SHOW POOLS;`.',
      '2. Identify stuck analytical query backends: `SELECT pid, age(clock_timestamp(), query_start), query FROM pg_stat_activity WHERE state != \'idle\' ORDER BY age DESC;`.',
      '3. Terminate runaway blocking queries: `SELECT pg_terminate_backend(pid);`.',
      '4. Verify database CPU and active connection pool drop below 40%.'
    ]
  },
  {
    id: 'FAIL-005',
    title: 'Headless Chromium Worker Crash & OOM Killer',
    isTopLikelyAtScale: false,
    category: 'WORKER',
    description: 'Playwright worker node running headless Chromium consumes excessive V8 memory (> 2.5 GB RAM), triggering the Linux kernel Out-Of-Memory (OOM) killer.',
    rootCause: 'Heavy JavaScript single-page web pages memory leaking inside Chromium browser tabs, unclosed browser contexts, or unbounded media downloading.',
    businessImpact: 'In-flight audit job fails abruptly without returning a status response. Job is re-queued via SQS visibility timeout after 60s.',
    likelihood: 'MEDIUM',
    severity: 'HIGH',
    detection: {
      metrics: [
        'container_memory_working_set_bytes > 90% limit',
        'kube_pod_container_status_last_terminated_reason{reason="OOMKilled"} > 0',
        'worker_process_crash_total > 0'
      ],
      logSignature: '["FATAL"] Container audit-worker-7d9f8 was terminated (OOMKilled exit code 137)',
      alertTrigger: 'PagerDuty High: Worker pod OOMKilled event detected in production'
    },
    mitigation: 'Worker process automatically recycles browser instances after every 50 audits (`MAX_AUDITS_PER_BROWSER=50`) to flush V8 heap memory.',
    recovery: 'Kubernetes instantly restarts the container pod (`RestartPolicy=Always`). SQS visibility timeout re-delivers the interrupted job to a clean worker.',
    prevention: 'Configure strict cgroup memory limits (3 GB RAM per pod), disable webgl/images in Chromium flags, and close browser pages in `finally:` blocks.',
    monitoring: 'Kubernetes Pod Memory Working Set Bytes, Pod Restart Count, and Chromium V8 Heap Size gauges.',
    runbook: [
      '1. List recently terminated worker pods: `kubectl get pods -l role=headless-worker --field-selector=status.phase=Failed`.',
      '2. Inspect kernel dmesg OOM logs: `kubectl logs pod/audit-worker-xyz --previous | grep -i "oom"`.',
      '3. Reduce max concurrent browser pages per worker from 8 to 5 via ConfigMap: `kubectl edit cm/worker-config`.',
      '4. Monitor worker memory consumption stabilization.'
    ]
  },
  {
    id: 'FAIL-006',
    title: 'Deployment Bug / Zero-Downtime Rollback Failure',
    isTopLikelyAtScale: false,
    category: 'DEPLOYMENT',
    description: 'New code release introduced a breaking schema incompatibility or unhandled exception in API request body parsing.',
    rootCause: 'Pydantic model validation field mismatch or missing environment variable in production ConfigMap during deployment.',
    businessImpact: 'Newly deployed pods fail HTTP `/healthz` readiness probes or crash on request ingress. HTTP 500 rate spikes to 100%.',
    likelihood: 'LOW',
    severity: 'CRITICAL',
    detection: {
      metrics: [
        'http_requests_total{status=~"5.."} > 15%',
        'kubernetes_pod_readiness_status == 0',
        'deployment_rollout_status == "Failed"'
      ],
      logSignature: '["ERROR"] pydantic.errors.ValidationError: 1 validation error for AuditPayloadRequest -> Field required [type=missing]',
      alertTrigger: 'PagerDuty Critical: API Gateway 5xx Error Rate > 15% immediately following deployment'
    },
    mitigation: 'Kubernetes Blue/Green / Canary deployment halts rollout automatically. Previous stable ReplicaSet continues serving 100% of live traffic.',
    recovery: 'Automated 1-click CI/CD rollback command via GitHub Actions or `kubectl rollout undo deployment/api-gateway`.',
    prevention: 'Enforce strict schema migration compatibility checks in CI/CD, run automated E2E Pytest integration suite before traffic cutover.',
    monitoring: 'Deployment status metrics, Canary HTTP 5xx error rate comparison, and health probe check status.',
    runbook: [
      '1. Trigger immediate emergency rollback: `kubectl rollout undo deployment/api-gateway`.',
      '2. Verify previous pod ReplicaSet scales up and receives healthy status: `kubectl rollout status deployment/api-gateway`.',
      '3. Confirm HTTP 5xx error rate drops to 0%: `sum(rate(http_requests_total{status=~"5.."}[1m]))`.',
      '4. Create post-mortem ticket and review breaking schema changes in git diff.'
    ]
  },
  {
    id: 'FAIL-007',
    title: 'Network Partition Between Gateway & Worker Fleet',
    isTopLikelyAtScale: false,
    category: 'NETWORK',
    description: 'VPC CNI plugin failure, AWS availability zone network partition, or CoreDNS pod crash prevents gateway from communicating with Redis/SQS/Workers.',
    rootCause: 'Cross-AZ network link degradation, DNS resolution failure for internal service discovery hostnames (`sqs.us-east-1.amazonaws.com`).',
    businessImpact: 'API gateway cannot dispatch jobs to SQS or fetch status from Redis. API requests fail with 503 Service Unavailable.',
    likelihood: 'LOW',
    severity: 'CRITICAL',
    detection: {
      metrics: [
        'coredns_dns_request_duration_seconds > 2s',
        'sqs_connection_error_total > 50',
        'vpc_cni_network_drops_total > 100'
      ],
      logSignature: '["CRITICAL"] socket.gaierror: [Errno -3] Temporary failure in name resolution',
      alertTrigger: 'PagerDuty Critical: Network partition / DNS resolution failure across microservices'
    },
    mitigation: 'FastAPI gateway returns structured 503 Service Unavailable response with `Retry-After: 30` headers.',
    recovery: 'CoreDNS autoscalers repair failed DNS pods; multi-AZ AWS routing re-routes traffic around degraded Availability Zone.',
    prevention: 'Deploy CoreDNS NodeLocal DNSCache on all Kubernetes nodes and configure multi-AZ worker pod topology spread constraints.',
    monitoring: 'CoreDNS latency and error metrics, AWS VPC Flow Logs packet drops, and cross-AZ latency metrics.',
    runbook: [
      '1. Check CoreDNS pod health across cluster: `kubectl get pods -n kube-system -l k8s-app=kube-dns`.',
      '2. Verify internal DNS resolution from a test container: `kubectl exec -it debug-pod -- nslookup sqs.us-east-1.amazonaws.com`.',
      '3. Restart CoreDNS deployment if stuck: `kubectl rollout restart deployment/coredns -n kube-system`.',
      '4. Confirm inter-pod connectivity across all Availability Zones.'
    ]
  }
];
