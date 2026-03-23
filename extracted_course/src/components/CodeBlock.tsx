import { useState } from 'react';
import { Copy, Check } from 'lucide-react';

interface CodeBlockProps {
  code: string;
  language?: string;
}

export function CodeBlock({ code, language }: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="relative my-6">
      <div className="flex items-center justify-between bg-zinc-900 px-4 py-3 border border-zinc-800 border-b-0 rounded-t-lg">
        {language && <span className="text-sm font-mono text-zinc-400">{language}</span>}
        <button
          onClick={handleCopy}
          className="ml-auto flex items-center gap-2 rounded px-3 py-1 text-sm text-zinc-400 hover:bg-zinc-800 hover:text-zinc-200 transition-colors"
          title="Copy code"
        >
          {copied ? (
            <>
              <Check size={16} />
              <span>Copied!</span>
            </>
          ) : (
            <>
              <Copy size={16} />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto bg-zinc-900 border border-zinc-800 border-t-0 p-4 rounded-b-lg">
        <code className="font-mono text-sm text-zinc-300">{code}</code>
      </pre>
    </div>
  );
}
