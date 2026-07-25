import React, { useEffect, useRef, useState } from 'react';
import mermaid from 'mermaid';
import { Check, Copy, Code, Eye, RefreshCw } from 'lucide-react';

interface MermaidDiagramProps {
  chart: string;
  title?: string;
  id?: string;
}

export const MermaidDiagram: React.FC<MermaidDiagramProps> = ({ chart, title = 'System Architecture Diagram', id }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [svgContent, setSvgContent] = useState<string>('');
  const [error, setError] = useState<string | null>(null);
  const [showCode, setShowCode] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);
  const [rendering, setRendering] = useState<boolean>(true);

  const uniqueId = id || `mermaid-${Math.random().toString(36).substring(2, 9)}`;

  useEffect(() => {
    mermaid.initialize({
      startOnLoad: false,
      theme: 'dark',
      securityLevel: 'loose',
      themeVariables: {
        darkMode: true,
        background: '#0b0f17',
        primaryColor: '#1e293b',
        primaryTextColor: '#f8fafc',
        primaryBorderColor: '#38bdf8',
        lineColor: '#64748b',
        secondaryColor: '#0f172a',
        tertiaryColor: '#1e1b4b',
      },
      fontFamily: 'ui-sans-serif, system-ui, sans-serif',
    });

    let isMounted = true;

    const renderChart = async () => {
      setRendering(true);
      setError(null);
      try {
        const { svg } = await mermaid.render(uniqueId, chart);
        if (isMounted) {
          setSvgContent(svg);
          setRendering(false);
        }
      } catch (err: any) {
        if (isMounted) {
          console.warn('Mermaid render warning:', err);
          setError(err?.message || 'Failed to parse Mermaid diagram.');
          setRendering(false);
        }
      }
    };

    renderChart();

    return () => {
      isMounted = false;
    };
  }, [chart, uniqueId]);

  const handleCopy = () => {
    navigator.clipboard.writeText(chart);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="my-6 rounded-xl border border-slate-800 bg-[#0b0f17] shadow-xl overflow-hidden">
      {/* Header toolbar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#0f172a] border-b border-slate-800">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 animate-pulse" />
          <h4 className="text-sm font-semibold text-slate-200 tracking-wide">{title}</h4>
          <span className="ml-2 text-xs font-mono px-2 py-0.5 rounded bg-slate-800 text-sky-400 border border-sky-500/30">
            Mermaid SVG
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowCode(!showCode)}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Toggle Mermaid Source Code"
          >
            {showCode ? <Eye className="w-3.5 h-3.5 text-sky-400" /> : <Code className="w-3.5 h-3.5 text-sky-400" />}
            {showCode ? 'View Diagram' : 'View Source'}
          </button>
          <button
            onClick={handleCopy}
            className="flex items-center gap-1.5 px-2.5 py-1 text-xs font-medium rounded-md bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors"
            title="Copy Mermaid Code"
          >
            {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-slate-400" />}
            {copied ? 'Copied!' : 'Copy Code'}
          </button>
        </div>
      </div>

      {/* Content area */}
      <div className="p-4 sm:p-6 min-h-[220px] flex items-center justify-center overflow-x-auto">
        {showCode ? (
          <pre className="w-full text-xs font-mono p-4 bg-slate-950 text-sky-300 rounded-lg overflow-x-auto leading-relaxed border border-slate-800">
            <code>{chart}</code>
          </pre>
        ) : rendering ? (
          <div className="flex flex-col items-center gap-3 py-10 text-slate-400">
            <RefreshCw className="w-6 h-6 animate-spin text-sky-400" />
            <p className="text-xs font-mono">Rendering Architecture Vector Diagram...</p>
          </div>
        ) : error ? (
          <div className="w-full p-4 rounded-lg bg-rose-950/40 border border-rose-500/30 text-rose-300 text-xs font-mono">
            <p className="font-semibold mb-1 text-rose-200">Mermaid Render Error</p>
            <p>{error}</p>
            <div className="mt-3">
              <p className="text-slate-400 mb-2">Raw Chart Definition:</p>
              <pre className="p-2 bg-slate-900 rounded text-slate-300 overflow-x-auto">{chart}</pre>
            </div>
          </div>
        ) : (
          <div
            ref={containerRef}
            className="w-full flex justify-center text-slate-100 [&_svg]:max-w-full [&_svg]:h-auto [&_svg]:mx-auto"
            dangerouslySetInnerHTML={{ __html: svgContent }}
          />
        )}
      </div>
    </div>
  );
};
