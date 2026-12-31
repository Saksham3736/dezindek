'use client';

import { ShieldAlert, ShieldCheck } from 'lucide-react';
import { analyzePaletteContrast } from '@/lib/contrast';

interface ContrastBadgeProps {
  primary: string;
  neutral: string;
  compact?: boolean;
}

export function ContrastBadge({ primary, neutral, compact = false }: ContrastBadgeProps) {
  const analysis = analyzePaletteContrast(primary, neutral);

  const badgeTone =
    analysis.rating === 'AAA'
      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-300'
      : analysis.rating === 'AA'
        ? 'border-sky-500/40 bg-sky-500/10 text-sky-300'
        : analysis.rating === 'AA Large'
          ? 'border-amber-500/40 bg-amber-500/10 text-amber-300'
          : 'border-rose-500/40 bg-rose-500/10 text-rose-300';

  const Icon = analysis.passesAA ? ShieldCheck : ShieldAlert;

  if (compact) {
    return (
      <span
        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-[11px] font-medium ${badgeTone}`}
        title={`WCAG contrast ratio between Primary (${primary}) and Neutral (${neutral})`}
      >
        <Icon className="h-3.5 w-3.5" />
        {analysis.ratio.toFixed(1)}:1 · {analysis.rating}
      </span>
    );
  }

  return (
    <div className="rounded-xl border border-[#27272A] bg-[#121215] p-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="flex items-center -space-x-1.5 shrink-0">
            <span
              className="h-6 w-6 rounded-full border border-white/20"
              style={{ backgroundColor: primary }}
              title={`Primary ${primary}`}
            />
            <span
              className="h-6 w-6 rounded-full border border-white/20"
              style={{ backgroundColor: neutral }}
              title={`Neutral ${neutral}`}
            />
          </div>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#F4F4F5] truncate">
              WCAG Primary / Neutral
            </p>
            <p className="font-mono text-[11px] text-[#A1A1AA]">
              {analysis.ratio.toFixed(2)}:1 ratio · Ink {analysis.recommendedTextOnPrimary}
            </p>
          </div>
        </div>
        <span
          className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1 font-mono text-[11px] font-semibold shrink-0 ${badgeTone}`}
        >
          <Icon className="h-3.5 w-3.5" />
          {analysis.rating}
        </span>
      </div>
    </div>
  );
}
