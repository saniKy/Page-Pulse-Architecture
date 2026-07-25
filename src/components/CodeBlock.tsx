import React, { useState } from 'react';
import { Check, Copy, Terminal, FileCode, CheckCircle2 } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
  filename?: string;
  showLineNumbers?: boolean;
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'json',
  filename,
  showLineNumbers = true,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.trim().split('\n');

  // Simple tokenized syntax highlighter for code display
  const highlightLine = (line: string, lang: string) => {
    if (!line) return line;

    // Comments
    if (line.trim().startsWith('//') || line.trim().startsWith('#')) {
      return <span className="text-slate-500 italic">{line}</span>;
    }

    if (lang === 'json' || lang === 'yaml') {
      // Highlight keys, strings, numbers, booleans
      return (
        <span
          dangerouslySetInnerHTML={{
            __html: line
              .replace(/(".*?")(\s*:)/g, '<span class="text-sky-300 font-semibold">$1</span>$2')
              .replace(/:\s*(".*?")/g, ': <span class="text-emerald-300">$1</span>')
              .replace(/:\s*(true|false|null)/g, ': <span class="text-amber-400 font-bold">$1</span>')
              .replace(/:\s*(\d+(\.\d+)?)/g, ': <span class="text-indigo-300 font-bold">$1</span>'),
          }}
        />
      );
    }

    if (lang === 'bash' || lang === 'sh') {
      return (
        <span
          dangerouslySetInnerHTML={{
            __html: line
              .replace(/\b(curl|npm|npx|git|vercel|docker|export)\b/g, '<span class="text-amber-400 font-bold">$1</span>')
              .replace(/(-X|-H|-d|--prod|--if-present)\b/g, '<span class="text-sky-300 font-semibold">$1</span>')
              .replace(/(".*?"|'.*?')/g, '<span class="text-emerald-300">$1</span>'),
          }}
        />
      );
    }

    // Default syntax highlight for TS, Go, Python, SQL
    return (
      <span
        dangerouslySetInnerHTML={{
          __html: line
            .replace(/\b(import|export|const|function|async|await|return|from|type|interface|package|def|class|select|from|where)\b/g, '<span class="text-amber-300 font-bold">$1</span>')
            .replace(/\b(true|false|null|nil|undefined)\b/g, '<span class="text-rose-400 font-bold">$1</span>')
            .replace(/(".*?"|'.*?'|`.*?`)/g, '<span class="text-emerald-300">$1</span>')
            .replace(/\b(\d+)\b/g, '<span class="text-indigo-300">$1</span>'),
        }}
      />
    );
  };

  return (
    <div className="my-4 rounded-xl border border-slate-800/90 bg-[#090d16] shadow-2xl overflow-hidden font-mono text-xs group">
      {/* Code Header Bar */}
      <div className="flex items-center justify-between px-4 py-2.5 bg-[#0f172a] border-b border-slate-800">
        <div className="flex items-center gap-2">
          {filename ? (
            <div className="flex items-center gap-2">
              <FileCode className="w-4 h-4 text-sky-400" />
              <span className="text-slate-200 font-semibold">{filename}</span>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Terminal className="w-4 h-4 text-sky-400" />
              <span className="text-slate-400 uppercase tracking-wider font-bold text-[10px] px-2 py-0.5 rounded bg-slate-800 text-sky-300 border border-slate-700">
                {language}
              </span>
            </div>
          )}
        </div>

        <button
          onClick={handleCopy}
          className={`flex items-center gap-1.5 px-3 py-1 rounded-lg border transition-all text-xs font-sans font-medium ${
            copied
              ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
              : 'bg-slate-800/90 hover:bg-slate-700 text-slate-300 border-slate-700'
          }`}
          aria-label="Copy Code Snippet"
        >
          {copied ? (
            <>
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 animate-scaleIn" />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-slate-400 group-hover:text-slate-200" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Body */}
      <div className="p-4 overflow-x-auto bg-[#070a10]">
        <pre className="text-slate-200 leading-relaxed font-mono">
          {lines.map((line, idx) => (
            <div key={idx} className="table-row hover:bg-slate-900/50 transition-colors">
              {showLineNumbers && (
                <span className="table-cell pr-4 text-right select-none text-slate-600 w-8 font-mono text-[11px]">
                  {idx + 1}
                </span>
              )}
              <span className="table-cell whitespace-pre">{highlightLine(line, language)}</span>
            </div>
          ))}
        </pre>
      </div>
    </div>
  );
};
