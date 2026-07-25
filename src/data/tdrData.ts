export interface TDRItem {
  id: string;
  technology: string;
  category: string;
  status: 'ACCEPTED' | 'APPROVED' | 'IN-USE';
  date: string;
  problem: string;
  chosenTechnology: string;
  whySelected: string[];
  alternativeConsidered: string;
  whyAlternativeRejected: string[];
  tradeoffs: {
    gains: string[];
    penalties: string[];
  };
  risk: string;
  futureImprovements: string[];
}

export const TDR_RECORDS: TDRItem[] = [
  {
    id: 'TDR-001',
    technology: 'FastAPI',
    category: 'API Web Framework',
    status: 'ACCEPTED',
    date: '2026-03-01',
    problem: 'Need a high-performance Python web framework to ingest URL audit jobs with low latency (p95 < 50ms), native asynchronous event loop support, and automatic OpenAPI schema generation.',
    chosenTechnology: 'FastAPI (Python 3.12+ with Starlette & ASGI uvicorn/gunicorn server)',
    whySelected: [
      'Built natively on Starlette and asyncio, delivering high-throughput async request handling capable of 15,000+ RPS.',
      'Automatic Pydantic request validation and interactive OpenAPI 3.1 / Swagger documentation out-of-the-box.',
      'Extremely developer-friendly with Python type hints, reducing runtime bugs and accelerating API iteration.',
      'Seamless integration with async Redis, SQLModel/SQLAlchemy async, and background task processing.'
    ],
    alternativeConsidered: 'Flask / Django REST Framework (DRF)',
    whyAlternativeRejected: [
      'Flask and traditional Django are fundamentally synchronous (WSGI-based), requiring thread pools that exhaust memory under heavy concurrent burst traffic (500+ RPS).',
      'Flask requires multiple manual third-party plugins (Marshmallow, Flasgger, Webargs) for request validation and OpenAPI generation, leading to fragile glue code.',
      'Django DRF introduces significant ORM overhead and sluggish cold-start initialization unsuited for lightweight microservices.'
    ],
    tradeoffs: {
      gains: [
        'Native async/await syntax enables efficient non-blocking I/O during heavy Redis and SQS network calls.',
        'Zero manual OpenAPI schema sync—documentation is automatically updated on every codebase build.'
      ],
      penalties: [
        'Developers must rigorously avoid blocking synchronous Python functions inside route handlers to prevent freezing the asyncio event loop.',
        'Slightly smaller ecosystem of mature middleware compared to Django.'
      ]
    },
    risk: 'Blocking CPU-bound operations in route functions could starve the event loop. Mitigation: Offload heavy tasks to background workers via AWS SQS queues.',
    futureImprovements: [
      'Upgrade to Python 3.13 free-threaded build (PEP 703) to eliminate GIL bottlenecks on multi-threaded worker nodes.',
      'Implement Granian (Rust-based HTTP server for Python) as a replacement for Uvicorn for +25% raw throughput.'
    ]
  },
  {
    id: 'TDR-002',
    technology: 'Redis',
    category: 'In-Memory Cache & Distributed Lock Broker',
    status: 'ACCEPTED',
    date: '2026-03-05',
    problem: 'Sub-millisecond state management required for idempotency locking, token-bucket rate limiting, short-lived execution caching, and temporary job status polling.',
    chosenTechnology: 'Redis 7.2+ Cluster / AWS ElastiCache for Redis',
    whySelected: [
      'Ultra-fast sub-millisecond read/write latency (< 1ms) for high-frequency idempotency key checks.',
      'Rich atomic data structures (Hashes, Sorted Sets, Bitmaps) perfectly suit sliding-window rate limiters and Redlock distributed locks.',
      'Built-in TTL (Time-To-Live) expiration automatically purges stale audit statuses after 15 minutes without manual cron scripts.',
      'Pub/Sub capabilities support real-time Server-Sent Events (SSE) for audit job completion notifications.'
    ],
    alternativeConsidered: 'Memcached / Apache Kafka for caching',
    whyAlternativeRejected: [
      'Memcached only supports simple key-value strings without complex data structures (no hashes, sets, or atomic Lua scripts required for token buckets).',
      'Memcached lacks built-in replication and automatic failover mechanisms provided by Redis Sentinel / Cluster.',
      'Kafka is overly heavy for transient ephemeral caching and simple key-value locking.'
    ],
    tradeoffs: {
      gains: [
        'Prevents database connection pool starvation by serving 95%+ of active status check queries directly from RAM.',
        'Atomic Lua script execution prevents race conditions during concurrent idempotency checks.'
      ],
      penalties: [
        'All cached data must fit inside physical RAM, incurring higher memory costs at massive scale.',
        'Persistence (RDB/AOF) must be carefully configured to prevent disk write latency stalls.'
      ]
    },
    risk: 'Redis master node crash could result in brief cache misses or lost in-flight locks. Mitigation: Deploy Redis Cluster with multi-AZ Sentinel failover (< 3s failover time).',
    futureImprovements: [
      'Adopt Dragonfly or Redis 8 for multi-threaded core processing and reduced memory fragmentation under heavy key churn.',
      'Enable Redis TLS encryption in transit across all internal microservice connections.'
    ]
  },
  {
    id: 'TDR-003',
    technology: 'httpx',
    category: 'Async HTTP Client',
    status: 'ACCEPTED',
    date: '2026-03-10',
    problem: 'Worker microservices and API gateways need a modern, asynchronous HTTP client to dispatch webhooks, poll external endpoints, and perform health probes without blocking threads.',
    chosenTechnology: 'httpx (Python 3 Async HTTP Client with HTTP/2 support)',
    whySelected: [
      'Fully async-native client supporting Python `asyncio` and `trio` event loops with clean `async/await` syntax.',
      'First-class HTTP/2 and HTTP/1.1 protocol support for multiplexed connections and lower latency.',
      'Identical API design to `requests`, allowing instant adoption by Python engineers.',
      'Built-in connection pooling, custom transport adapters, and strict timeout enforcement per request.'
    ],
    alternativeConsidered: 'requests / aiohttp',
    whyAlternativeRejected: [
      'The legacy `requests` library is strictly synchronous/blocking, which freezes the FastAPI asyncio loop during outbound HTTP calls.',
      '`aiohttp` has a verbose, non-standard API structure, lacks out-of-the-box HTTP/2 support, and is prone to unclosed client session memory leaks if improperly managed.'
    ],
    tradeoffs: {
      gains: [
        'Enables concurrent asynchronous dispatch of hundreds of webhook payload notifications per second.',
        'Strict connection reuse via pooled `httpx.AsyncClient` cuts TCP/TLS handshake latency by ~60%.'
      ],
      penalties: [
        'Requires persistent client session lifecycle management in FastAPI startup/shutdown event handlers.'
      ]
    },
    risk: 'Uncapped connection pools could overwhelm external customer webhook receivers. Mitigation: Enforce strict connection limits (`max_connections=100`, `max_keepalive_connections=20`).',
    futureImprovements: [
      'Integrate automatic exponential backoff retry middleware using `tenacity` + `httpx.HTTPStatusError`.',
      'Enable HTTP/3 (QUIC) transport support when stabilized in upstream `httpx` releases.'
    ]
  },
  {
    id: 'TDR-004',
    technology: 'Docker',
    category: 'Containerization & Runtime Sandbox',
    status: 'ACCEPTED',
    date: '2026-03-12',
    problem: 'Ensure 100% deterministic software environments across local development, CI/CD automated test runners, and production worker nodes running headless Chromium browsers.',
    chosenTechnology: 'Docker (Multi-stage OCI Container Images with Alpine/Debian Slim base)',
    whySelected: [
      'Guarantees identical operating system libraries, Playwright browser dependencies, and Python runtime packages everywhere.',
      'Multi-stage Docker builds reduce final image footprint from 1.2 GB down to < 280 MB, enabling rapid container cold-starts.',
      'Industry-standard containerization compatible with Cloud Run, AWS EKS, Render, and local Docker Compose.',
      'Strict cgroup resource constraints (CPU/Memory limits) prevent browser processes from hijacking host nodes.'
    ],
    alternativeConsidered: 'Bare-Metal / Virtual Machines (EC2/GCE) or Podman',
    whyAlternativeRejected: [
      'Bare-metal and traditional VM provisioning suffers from configuration drift ("works on my machine"), slow deployment times (minutes vs seconds), and cumbersome patching.',
      'Podman lacks native cloud runtime support on major managed CaaS platforms like Render and AWS ECS compared to Docker engine.'
    ],
    tradeoffs: {
      gains: [
        'Immutable container artifacts tested in CI/CD are deployed directly to production with zero environment variation.',
        'Rapid container scaling in under 10 seconds during queue burst events.'
      ],
      penalties: [
        'Headless Chromium inside Docker requires specific `--disable-dev-shm-usage` flags or expanded `/dev/shm` shared memory volumes.'
      ]
    },
    risk: 'Container escape vulnerabilities in unprivileged Chromium processes. Mitigation: Combine Docker containers with Firecracker MicroVM hypervisor isolation on worker nodes.',
    futureImprovements: [
      'Adopt Distroless base images to eliminate shell utilities (`/bin/sh`) from production containers.',
      'Automate daily Trivy container vulnerability scanning in GitHub Actions.'
    ]
  },
  {
    id: 'TDR-005',
    technology: 'GitHub Actions',
    category: 'CI/CD Automation Pipeline',
    status: 'ACCEPTED',
    date: '2026-03-15',
    problem: 'Automate code quality linting, unit/integration testing, Docker image building, and multi-environment deployment upon every git push.',
    chosenTechnology: 'GitHub Actions (Automated Workflows with OIDC Cloud Authentication)',
    whySelected: [
      'Deep native integration with GitHub repositories, PR status checks, and security advisories.',
      'Matrix build strategies enable parallel test execution across multiple Python versions and operating systems.',
      'OIDC (OpenID Connect) trust relationships eliminate hardcoded cloud API keys/secrets inside repository settings.',
      'Reusable GitHub Action workflows accelerate setup across backend, documentation, and infra repositories.'
    ],
    alternativeConsidered: 'Jenkins / CircleCI / GitLab CI',
    whyAlternativeRejected: [
      'Jenkins requires self-hosted server maintenance, security patching, and complex Groovy pipeline scripts.',
      'CircleCI adds third-party billing complexity, separate user permission management, and webhook integration overhead.',
      'GitLab CI requires migrating off GitHub repository infrastructure.'
    ],
    tradeoffs: {
      gains: [
        'Zero pipeline server management; workflow files live directly in `.github/workflows/` with version control.',
        'Fast build execution using official cached action steps for `pip`, `docker-layer-cache`, and `npm`.'
      ],
      penalties: [
        'GitHub Actions runner minute quotas during high-frequency PR merging across large teams.'
      ]
    },
    risk: 'Compromised third-party GitHub Actions in market workflows. Mitigation: Pin action versions to full SHA commit hashes (e.g. `actions/checkout@a5ac7e51b...`).',
    futureImprovements: [
      'Provision self-hosted ephemeral Kubernetes runners for specialized GPU / bare-metal browser testing.',
      'Implement deployment freeze windows via GitHub Environment protection rules.'
    ]
  },
  {
    id: 'TDR-006',
    technology: 'Render',
    category: 'Cloud Hosting Platform',
    status: 'ACCEPTED',
    date: '2026-03-18',
    problem: 'Need an effortless, zero-maintenance cloud hosting environment for microservice web APIs, background workers, and PostgreSQL/Redis instances with automated TLS and branch previews.',
    chosenTechnology: 'Render (Cloud Application Platform with Native Docker Support)',
    whySelected: [
      'Zero-ops infrastructure management with automated git-push continuous deployment and instant rollback capabilities.',
      'Automatic wildcard SSL/TLS certificate issuance, managed DDoS mitigation, and custom domain routing.',
      'Native Docker runtime support allowing custom containerized FastAPI microservices and worker background tasks.',
      'Built-in health checks, zero-downtime blue/green deployments, and environment group variables.'
    ],
    alternativeConsidered: 'AWS EKS / Direct EC2 Bare Metal or Heroku',
    whyAlternativeRejected: [
      'AWS EKS requires immense DevOps maintenance overhead (Kubernetes ingress controllers, CNI plugins, node group upgrades, IAM roles) for early-to-mid scale.',
      'Heroku has significantly higher pricing tiers, rigid container limits, and lacks modern autoscaling flexibility.',
      'Direct EC2 requires manual Nginx configuration, Systemd daemon management, and SSL renewal scripts.'
    ],
    tradeoffs: {
      gains: [
        'Accelerates product launch by eliminating 80%+ of cloud infrastructure plumbing.',
        'Predictable pricing with transparent instance sizing and automatic preview environments for pull requests.'
      ],
      penalties: [
        'Less granular network control compared to AWS VPC security groups or custom eBPF networking.'
      ]
    },
    risk: 'Platform vendor lock-in or region outages. Mitigation: All microservices are packaged as standard OCI Docker containers deployable to AWS ECS / Cloud Run with zero code modification.',
    futureImprovements: [
      'Set up multi-region failover cluster on Render with geo-routed Cloudflare Traffic Manager.',
      'Automate Render API blueprint deployments using Infrastructure as Code.'
    ]
  },
  {
    id: 'TDR-007',
    technology: 'Pytest',
    category: 'Testing Framework',
    status: 'ACCEPTED',
    date: '2026-03-20',
    problem: 'Comprehensive unit, integration, and asynchronous end-to-end API testing required to prevent regressions across complex URL audit worker pipelines.',
    chosenTechnology: 'Pytest (with `pytest-asyncio`, `pytest-cov`, and `httpx` TestClient)',
    whySelected: [
      'De-facto standard Python testing framework featuring expressive `assert` statements and powerful fixture dependency injection.',
      '`pytest-asyncio` plugin allows testing async FastAPI routes and async worker functions natively.',
      'Rich plugin ecosystem (`pytest-xdist` for parallel multi-CPU test runs, `pytest-mock` for patching external calls).',
      'Generates detailed HTML and XML code coverage reports integrated directly into CI/CD pipeline checks.'
    ],
    alternativeConsidered: 'Standard `unittest` library or Robot Framework',
    whyAlternativeRejected: [
      '`unittest` relies on legacy class-based boilerplate (`self.assertEqual`), lacks native async test runner support, and has cumbersome setup/teardown mechanics compared to Pytest fixtures.',
      'Robot Framework is designed for high-level keyword testing rather than fast, developer-centric code unit tests.'
    ],
    tradeoffs: {
      gains: [
        'Fixtures simplify database transaction rollbacks and mock Redis clients across hundreds of test cases.',
        'Parallel test execution (`pytest -n auto`) cuts full test suite runtime from 4 minutes down to 35 seconds.'
      ],
      penalties: [
        'Complex nested fixture scopes require careful documentation to prevent shared state leaks between test runs.'
      ]
    },
    risk: 'Slow integration tests blocking PR builds. Mitigation: Separate unit tests (`@pytest.mark.unit`) from slow headless browser integration tests (`@pytest.mark.integration`).',
    futureImprovements: [
      'Enforce 90%+ strict coverage gate in GitHub Actions using `pytest-cov --cov-fail-under=90`.',
      'Implement property-based testing using `hypothesis` to catch edge-case URL parsing bugs.'
    ]
  },
  {
    id: 'TDR-008',
    technology: 'Structlog',
    category: 'Structured JSON Logging',
    status: 'ACCEPTED',
    date: '2026-03-22',
    problem: 'Unstructured plain-text logs make searching, filtering, and debugging distributed asynchronous audit runs across worker fleets impossible in Grafana/Datadog.',
    chosenTechnology: 'Structlog (Structured JSON Logging Library for Python)',
    whySelected: [
      'Outputs machine-readable, structured JSON logs containing timestamp, log level, trace_id, span_id, audit_id, and tenant_id.',
      'Contextual logging processors automatically bind request metadata across nested function calls without passing log objects manually.',
      'Extremely fast serialization with zero-overhead development mode rendering human-readable colored console output locally.',
      'Seamless integration with OpenTelemetry and Datadog/Grafana Loki log ingestion formatters.'
    ],
    alternativeConsidered: 'Standard Python `logging` module or Loguru',
    whyAlternativeRejected: [
      'Standard Python `logging` produces unstructured text strings requiring complex, brittle regex grok parsers in log aggregators.',
      'Loguru lacks native OpenTelemetry context propagation and processor pipeline customization needed for high-throughput enterprise telemetry.'
    ],
    tradeoffs: {
      gains: [
        'Instant log filtering in Grafana Loki by `audit_id` or `tenant_id` across millions of log entries in seconds.',
        'Consistent exception stack-trace formatting with full context variables.'
      ],
      penalties: [
        'JSON logging produces slightly larger raw log byte volumes compared to plain text strings.'
      ]
    },
    risk: 'Accidental logging of sensitive customer authorization tokens or PII. Mitigation: Add a custom Structlog processor filter that redacts `Authorization`, `cookie`, and `api_key` values.',
    futureImprovements: [
      'Enforce OpenTelemetry W3C Trace Context headers automatically in all log payload processors.',
      'Stream structlog events directly to AWS CloudWatch Logs Insights with low-latency sampling.'
    ]
  },
  {
    id: 'TDR-009',
    technology: 'SlowAPI',
    category: 'Rate Limiting Middleware',
    status: 'ACCEPTED',
    date: '2026-03-25',
    problem: 'Protect API endpoints against denial-of-service (DoS) attacks, tenant noisy-neighbor issues, and brute-force submission spam while enforcing SLA tier quotas.',
    chosenTechnology: 'SlowAPI (Limiter middleware for FastAPI powered by Redis)',
    whySelected: [
      'Lightweight port of `limits` / `Flask-Limiter` designed specifically for ASGI and FastAPI applications.',
      'Supports configurable rate limit strategies: fixed-window, moving-window, and token-bucket sliding windows.',
      'Redis-backed storage backend shares rate limit counters seamlessly across distributed API gateway instances.',
      'Automatically appends RFC-compliant HTTP headers (`X-RateLimit-Limit`, `X-RateLimit-Remaining`, `X-RateLimit-Reset`, `Retry-After`).'
    ],
    alternativeConsidered: 'Custom Rate Limiting Middleware or Nginx Limit Req',
    whyAlternativeRejected: [
      'Writing custom rate-limiting code introduces race conditions under high concurrency and requires managing Redis script locks manually.',
      'Nginx `limit_req` lacks tenant-specific API key granularity, custom JSON error payloads, and dynamic rate limit configuration per subscription tier.'
    ],
    tradeoffs: {
      gains: [
        'Instantly returns HTTP 429 Too Many Requests in < 2ms before hitting core route execution or worker queues.',
        'Supports per-route and per-tenant dynamic rate limit annotations (e.g. `@limiter.limit("100/minute")`).'
      ],
      penalties: [
        'Adds 1 extra Redis lookup call per incoming HTTP request.'
      ]
    },
    risk: 'Redis network outage blocking all incoming requests. Mitigation: Implement fallback to in-memory local memory cache when Redis connection times out.',
    futureImprovements: [
      'Combine SlowAPI with Envoy API Gateway token-bucket rate limiting at the edge layer.',
      'Implement tiered rate limits based on OAuth scope and enterprise customer tier.'
    ]
  },
  {
    id: 'TDR-010',
    technology: 'Pydantic',
    category: 'Data Validation & Settings Management',
    status: 'ACCEPTED',
    date: '2026-03-28',
    problem: 'Ensure strict schema validation, type coercion, and environment settings parsing across API requests, audit payloads, and worker responses.',
    chosenTechnology: 'Pydantic V2 (Rust-backed Data Validation for Python)',
    whySelected: [
      'Pydantic V2 core is rewritten in Rust (`pydantic-core`), delivering 5x–20x faster data parsing and validation performance compared to V1.',
      'Strict type safety and data serialization using standard Python type annotations.',
      'Pydantic BaseSettings parses `.env` files and environment variables with strict type checking and validation on startup.',
      'Direct integration with FastAPI for automatic JSON schema generation and error response formatting.'
    ],
    alternativeConsidered: 'Marshmallow / Dataclasses / Cerberus',
    whyAlternativeRejected: [
      'Marshmallow requires writing separate schema classes duplicated from Python types, leading to maintenance debt.',
      'Standard Python `dataclasses` lack built-in string validation, regex enforcement, JSON coercion, or automatic OpenAPI generation.',
      'Cerberus is significantly slower and lacks modern IDE type-hint autocomplete support.'
    ],
    tradeoffs: {
      gains: [
        'Invalid request bodies are rejected immediately at the gateway layer with detailed field-level error messages.',
        'Guaranteed type safety across all internal data models.'
      ],
      penalties: [
        'Pydantic V2 breaking changes from V1 required updating legacy custom validator syntax (`@field_validator`).'
      ]
    },
    risk: 'Overly complex custom validators slowing down JSON parsing. Mitigation: Keep custom validators lightweight and rely on Pydantic built-in types (`HttpUrl`, `EmailStr`, `PositiveInt`).',
    futureImprovements: [
      'Utilize Pydantic `computed_fields` for dynamic metric calculations on audit responses.',
      'Export Pydantic models directly to TypeScript interfaces using `pydantic2ts` for frontend alignment.'
    ]
  },
  {
    id: 'TDR-011',
    technology: 'Mermaid',
    category: 'Diagrams as Code',
    status: 'ACCEPTED',
    date: '2026-04-02',
    problem: 'Architecture documentation rapidly becomes outdated when diagrams are created using static image tools (Draw.io, Lucidchart, Figma) detached from code repositories.',
    chosenTechnology: 'Mermaid.js (Text-based Diagramming Language)',
    whySelected: [
      'Allows creating Flowcharts, Sequence Diagrams, Component Diagrams, Deployment Diagrams, and State Diagrams using simple plain-text code.',
      'Diagrams live directly alongside markdown documentation and codebase repositories, enabling PR review and git versioning.',
      'Native rendering support in GitHub, GitLab, VS Code, and modern web documentation engines.',
      'Eliminates broken image links, stale binary assets, and manual graphic re-exporting.'
    ],
    alternativeConsidered: 'PlantUML / Graphviz / Draw.io PNG exports',
    whyAlternativeRejected: [
      'PlantUML requires running a Java runtime server or external web service to compile `.puml` files to SVG.',
      'Draw.io binary/XML images cannot be easily diffed in GitHub pull requests, making architectural reviews difficult.',
      'Graphviz syntax is verbose and visually unpolished for modern web documentation rendering.'
    ],
    tradeoffs: {
      gains: [
        'Architectural diagrams are versioned, searchable, and diffable in git pull requests.',
        'Instant live rendering in documentation web interfaces with interactive zooming and dark theme styling.'
      ],
      penalties: [
        'Extremely complex layouts with custom node positioning can sometimes require manual layout tweaking in syntax.'
      ]
    },
    risk: 'Syntax changes across Mermaid.js versions breaking diagram rendering. Mitigation: Lock Mermaid.js runtime version in documentation dependencies.',
    futureImprovements: [
      'Automate Mermaid diagram compilation to SVG artifacts during CI/CD release builds.',
      'Integrate interactive pan-and-zoom controls for large microservice topology diagrams.'
    ]
  },
  {
    id: 'TDR-012',
    technology: 'Next.js documentation website',
    category: 'Documentation Platform & SPA Architecture',
    status: 'ACCEPTED',
    date: '2026-04-05',
    problem: 'Need a fast, responsive, and search-indexed documentation platform to showcase Page Pulse microservice architecture, API specs, failure scenarios, and technology decisions.',
    chosenTechnology: 'Next.js / React Documentation Engine with Client/Server Hybrid Rendering',
    whySelected: [
      'Blazing fast client-side navigation with route prefetching, zero full-page reloads, and instant page switches.',
      'Static Site Generation (SSG) / Server-Side Rendering (SSR) capabilities ensure optimal search engine indexing and social sharing cards.',
      'Rich interactive component ecosystem (code syntax highlight, interactive API playground, live Mermaid diagram viewer, search modal).',
      'Tailwind CSS integration for highly responsive, accessible dark-mode UI design following top enterprise standards.'
    ],
    alternativeConsidered: 'Docusaurus / MkDocs / GitBook',
    whyAlternativeRejected: [
      'Docusaurus and MkDocs provide rigid standard templates that make embedding complex custom interactive API test benches and dynamic TDR filters difficult.',
      'GitBook is a closed proprietary SaaS platform with monthly subscription fees and limited frontend UI customization.',
      'Static Markdown generators lack real-time interactive state managers for custom architectural trade-off calculators.'
    ],
    tradeoffs: {
      gains: [
        'Complete freedom to craft bespoke interactive architecture tools, live Mermaid diagram viewers, and API test benches.',
        'Delivers a top-tier developer experience with instant search indexing and responsive layout.'
      ],
      penalties: [
        'Requires standard React software development and maintenance compared to zero-code static site builders.'
      ]
    },
    risk: 'Large JS bundle size slowing down initial load time. Mitigation: Code-split non-critical pages and lazy-load heavy libraries like Mermaid.js and syntax highlighters.',
    futureImprovements: [
      'Add full offline PWA support and indexedDB documentation caching.',
      'Integrate an AI-powered documentation search assistant directly into the search modal (`⌘K`).'
    ]
  }
];
