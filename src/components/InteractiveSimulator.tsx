import React, { useState } from 'react';
import { Play, RotateCcw, Activity, Server, Cpu, Database, AlertCircle, ShieldAlert } from 'lucide-react';

export const InteractiveSimulator: React.FC = () => {
  const [loadRps, setLoadRps] = useState<number>(15);
  const [isBursting, setIsBursting] = useState<boolean>(false);
  const [circuitBreakerTripped, setCircuitBreakerTripped] = useState<boolean>(false);

  // Derived simulation metrics
  const calculatedWorkers = isBursting ? Math.min(60, Math.floor(loadRps / 8.5) + 8) : 12;
  const queueDepth = isBursting ? Math.min(4200, Math.floor(loadRps * 6.2)) : 14;
  const p95Latency = isBursting ? Math.min(1850, 420 + Math.floor(loadRps * 2.8)) : 380;
  const p99Latency = isBursting ? Math.min(3900, 890 + Math.floor(loadRps * 5.4)) : 920;
  const ackLatency = loadRps > 450 ? 120 : 38;
  const redisHitRate = isBursting ? 84.5 : 96.2;
  const errorRate = loadRps > 480 ? 0.42 : 0.01;

  const triggerBurst = () => {
    setIsBursting(true);
    setLoadRps(500);
  };

  const resetSimulation = () => {
    setIsBursting(false);
    setLoadRps(15);
    setCircuitBreakerTripped(false);
  };

  return (
    <div className="my-8 rounded-xl border border-slate-800 bg-[#090d16] p-5 sm:p-6 shadow-2xl">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-800/80">
        <div>
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-sky-400" />
            <h3 className="text-base font-bold text-slate-100">
              Interactive System Topology & Burst Traffic Simulator
            </h3>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Simulate peak load bursts (500 concurrent req/sec) to verify queue backpressure, auto-scaler triggers &amp; SLA thresholds.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={triggerBurst}
            disabled={isBursting}
            className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs font-semibold shadow-md transition-all ${
              isBursting
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                : 'bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white shadow-sky-500/20'
            }`}
          >
            <Play className="w-3.5 h-3.5" />
            {isBursting ? 'Burst Simulation Active (500 RPS)' : 'Trigger 500 RPS Burst'}
          </button>

          <button
            onClick={resetSimulation}
            className="flex items-center gap-1.5 px-3 py-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 text-xs font-medium transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Reset
          </button>
        </div>
      </div>

      {/* Simulator Controls & Sliders */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 my-5">
        <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <label className="flex justify-between text-xs font-mono font-semibold text-slate-300 mb-2">
            <span>HTTP Ingestion Load (RPS)</span>
            <span className="text-sky-400 font-bold">{loadRps} req/sec</span>
          </label>
          <input
            type="range"
            min="5"
            max="600"
            step="5"
            value={loadRps}
            onChange={(e) => {
              const val = Number(e.target.value);
              setLoadRps(val);
              if (val >= 400) setIsBursting(true);
            }}
            className="w-full accent-sky-400 h-1.5 bg-slate-800 rounded-lg cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
            <span>Normal (15 RPS)</span>
            <span>Scale Peak (250 RPS)</span>
            <span>Max Burst (600 RPS)</span>
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800">
          <div className="flex justify-between text-xs font-mono font-semibold text-slate-300 mb-2">
            <span>Circuit Breaker State</span>
            <span
              className={`px-1.5 py-0.5 rounded text-[10px] ${
                circuitBreakerTripped
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              {circuitBreakerTripped ? 'OPEN (FALLBACK ACTIVE)' : 'CLOSED (HEALTHY)'}
            </span>
          </div>
          <button
            onClick={() => setCircuitBreakerTripped(!circuitBreakerTripped)}
            className="w-full py-1.5 text-xs font-mono rounded bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700 transition-colors"
          >
            {circuitBreakerTripped ? 'Reset Database Circuit Breaker' : 'Simulate Database High Latency Trip'}
          </button>
        </div>

        <div className="p-3.5 rounded-lg bg-slate-900/60 border border-slate-800 flex flex-col justify-between">
          <span className="text-xs font-mono font-semibold text-slate-300">Customer SLA Compliance</span>
          <div className="flex items-center justify-between font-mono">
            <div>
              <span className="text-[10px] text-slate-400 block">ACK Latency SLA (&lt;500ms)</span>
              <span className="text-sm font-bold text-emerald-400">{ackLatency}ms</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Execution SLA p95 (&lt;10s)</span>
              <span className="text-sm font-bold text-sky-400">{(p95Latency / 1000).toFixed(2)}s</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 block">Availability</span>
              <span className="text-sm font-bold text-emerald-400">99.99%</span>
            </div>
          </div>
        </div>
      </div>

      {/* Live Metric Topology Indicators */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 my-4">
        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono mb-1">
            <Server className="w-3.5 h-3.5 text-sky-400" />
            <span>SQS Queue Depth</span>
          </div>
          <p className="text-xl font-mono font-bold text-white">{queueDepth.toLocaleString()} <span className="text-xs text-slate-500 font-normal">jobs</span></p>
          <p className="text-[10px] font-mono text-slate-400 mt-0.5">Auto-scale target &gt; 1,000</p>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono mb-1">
            <Cpu className="w-3.5 h-3.5 text-emerald-400" />
            <span>Active Worker Pods</span>
          </div>
          <p className="text-xl font-mono font-bold text-emerald-400">{calculatedWorkers} <span className="text-xs text-slate-500 font-normal">MicroVMs</span></p>
          <p className="text-[10px] font-mono text-slate-400 mt-0.5">Min: 10 | Max: 60</p>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono mb-1">
            <Database className="w-3.5 h-3.5 text-rose-400" />
            <span>Redis Cache Hit Rate</span>
          </div>
          <p className="text-xl font-mono font-bold text-sky-300">{redisHitRate}%</p>
          <p className="text-[10px] font-mono text-slate-400 mt-0.5">Hot status cache TTL: 15m</p>
        </div>

        <div className="p-3 rounded-lg bg-slate-950 border border-slate-800">
          <div className="flex items-center gap-1.5 text-slate-400 text-xs font-mono mb-1">
            <AlertCircle className="w-3.5 h-3.5 text-amber-400" />
            <span>HTTP Error Rate</span>
          </div>
          <p className="text-xl font-mono font-bold text-slate-200">{errorRate}%</p>
          <p className="text-[10px] font-mono text-slate-400 mt-0.5">SLO threshold: &lt; 0.1%</p>
        </div>
      </div>

      {/* Topology Pipeline Visualization */}
      <div className="mt-5 p-4 rounded-xl bg-slate-950 border border-slate-800 font-mono text-xs">
        <h4 className="text-xs font-semibold text-slate-300 uppercase tracking-wider mb-3 flex items-center gap-2">
          <ShieldAlert className="w-4 h-4 text-sky-400" />
          Real-Time Pipeline Pipeline Flow Behavior
        </h4>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-2 text-center">
          <div className="p-3 rounded bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">STEP 1: INGESTION</span>
            <span className="font-bold text-slate-200 block my-1">Envoy Gateway</span>
            <span className="text-[10px] text-sky-400">ACK in {ackLatency}ms</span>
          </div>
          <div className="p-3 rounded bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">STEP 2: QUEUEING</span>
            <span className="font-bold text-slate-200 block my-1">AWS SQS FIFO</span>
            <span className="text-[10px] text-amber-400">{queueDepth} Buffered</span>
          </div>
          <div className="p-3 rounded bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">STEP 3: EXECUTION</span>
            <span className="font-bold text-slate-200 block my-1">{calculatedWorkers} Firecracker VM</span>
            <span className="text-[10px] text-emerald-400">p95: {(p95Latency / 1000).toFixed(2)}s</span>
          </div>
          <div className="p-3 rounded bg-slate-900 border border-slate-800">
            <span className="text-[10px] text-slate-500 block">STEP 4: PERSISTENCE</span>
            <span className="font-bold text-slate-200 block my-1">
              {circuitBreakerTripped ? 'Redis Hot Fallback' : 'TimescaleDB + S3'}
            </span>
            <span className="text-[10px] text-indigo-400">
              {circuitBreakerTripped ? 'DB Tripped → Redis' : 'PgBouncer Pool: OK'}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
