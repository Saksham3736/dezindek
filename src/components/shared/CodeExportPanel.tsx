'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { generateCssVariables, generateTailwindConfig } from '@/lib/codeGenerators';
import type { GenerateDeckPayload } from '@/types/deck';

interface CodeExportPanelProps {
  spec: GenerateDeckPayload;
}

export function CodeExportPanel({ spec }: CodeExportPanelProps) {
  const [activeTab, setActiveTab] = useState<'css' | 'tailwind'>('css');
  const [copied, setCopied] = useState<'css' | 'tailwind' | null>(null);

  const cssCode = generateCssVariables(spec);
  const tailwindCode = generateTailwindConfig(spec);
  const activeCode = activeTab === 'css' ? cssCode : tailwindCode;

  async function handleCopy(target: 'css' | 'tailwind') {
    const content = target === 'css' ? cssCode : tailwindCode;
    try {
      await navigator.clipboard.writeText(content);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = content;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
    }
    setCopied(target);
    setTimeout(() => setCopied(null), 1500);
  }

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#121215] overflow-hidden">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#27272A] px-3 py-2.5 bg-[#0E0E11]">
        <div className="inline-flex rounded-lg border border-[#27272A] bg-[#09090B] p-0.5">
          <button
            type="button"
            onClick={() => setActiveTab('css')}
            className={`rounded-md px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
              activeTab === 'css'
                ? 'bg-[#1A1A1F] text-[#F4F4F5]'
                : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            CSS :root
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('tailwind')}
            className={`rounded-md px-3 py-1 font-mono text-[11px] font-medium transition-colors ${
              activeTab === 'tailwind'
                ? 'bg-[#1A1A1F] text-[#F4F4F5]'
                : 'text-[#71717A] hover:text-[#A1A1AA]'
            }`}
          >
            Tailwind Config
          </button>
        </div>

        <button
          type="button"
          onClick={() => handleCopy(activeTab)}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#27272A] bg-[#1A1A1F] px-3 py-1.5 text-xs font-medium text-[#F4F4F5] hover:bg-white hover:text-[#09090B] transition-colors cursor-pointer"
        >
          {copied === activeTab ? (
            <>
              <Check className="h-3.5 w-3.5" />
              Copied
            </>
          ) : (
            <>
              <Copy className="h-3.5 w-3.5" />
              Copy {activeTab === 'css' ? 'CSS' : 'Tailwind'}
            </>
          )}
        </button>
      </div>

      <pre className="max-h-[280px] overflow-auto p-4 font-mono text-[11.5px] leading-relaxed text-[#E4E4E7] bg-[#09090B]/80">
        <code>{activeCode}</code>
      </pre>
    </div>
  );
}
