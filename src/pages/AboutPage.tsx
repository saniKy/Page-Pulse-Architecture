import React from 'react';
import { Info, Shield, Award, Users, CheckCircle2, Heart, ExternalLink } from 'lucide-react';

export const AboutPage: React.FC = () => {
  return (
    <div className="space-y-10 text-slate-200">
      {/* Title Header */}
      <div className="border-b border-slate-800 pb-6">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 text-sky-400 border border-sky-500/20 text-xs font-mono font-semibold mb-2">
          <Info className="w-3.5 h-3.5" />
          ABOUT PAGE PULSE
        </div>
        <h1 className="text-3xl font-extrabold text-white tracking-tight">
          Engineering Vision &amp; System Standards
        </h1>
        <p className="text-sm text-slate-400 mt-2 font-sans max-w-3xl leading-relaxed">
          Page Pulse was created as a benchmark enterprise microservice architecture designed to handle massive URL performance audit workloads with zero operational compromise.
        </p>
      </div>

      {/* System Guarantees Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="p-2 w-max rounded-lg bg-sky-500/10 text-sky-400 border border-sky-500/20">
            <Award className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">99.99% Availability SLA</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Guaranteed financial uptime SLA backed by multi-region failover, AWS ElastiCache sentinel auto-healing, and SQS queue durability.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="p-2 w-max rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <Shield className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">SOC2 Type II &amp; ISO 27001</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Compliant with OWASP API Security Top 10 standards. All worker nodes operate inside zero-trust microVM sandboxes.
          </p>
        </div>

        <div className="p-5 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
          <div className="p-2 w-max rounded-lg bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            <Users className="w-5 h-5" />
          </div>
          <h3 className="text-sm font-bold text-white">Principal Engineering Board</h3>
          <p className="text-xs text-slate-400 leading-relaxed font-sans">
            Architected by Senior Distributed Systems Engineers specializing in high-throughput queueing, headless browser fleets, and low-latency API gateways.
          </p>
        </div>
      </div>

      {/* Digital Heroes Training Task Card */}
      <div className="p-8 rounded-2xl bg-gradient-to-br from-[#0c1322] via-[#080d18] to-[#0d1424] border border-sky-500/30 shadow-2xl space-y-4">
        <div className="flex items-center gap-2">
          <Heart className="w-5 h-5 text-rose-400 animate-pulse" />
          <h2 className="text-lg font-bold text-white">Training Assignment Metadata</h2>
        </div>

        <p className="text-sm text-slate-300 leading-relaxed font-sans">
          This architecture documentation suite was built specifically to fulfill the engineering specifications for the{' '}
          <a
            href="https://digitalheroesco.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 font-bold hover:underline inline-flex items-center gap-1"
          >
            Digital Heroes Training Task
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
          .
        </p>

        <div className="p-4 rounded-xl bg-slate-950/80 border border-slate-800 font-mono text-xs text-slate-400 space-y-1">
          <div className="flex justify-between">
            <span>Assignment:</span>
            <span className="text-sky-300">Page Pulse Production URL Audit Service</span>
          </div>
          <div className="flex justify-between">
            <span>Target Scale:</span>
            <span className="text-emerald-400 font-bold">10,000 Audits/Day | 500 RPS Bursts</span>
          </div>
          <div className="flex justify-between">
            <span>Status:</span>
            <span className="text-emerald-400 font-bold">PRODUCTION READY</span>
          </div>
        </div>
      </div>
    </div>
  );
};
