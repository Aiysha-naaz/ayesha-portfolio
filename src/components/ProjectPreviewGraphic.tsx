import {
  Activity,
  HeartPulse,
  Layers,
  QrCode,
  ScanLine,
  ShieldCheck,
  UtensilsCrossed,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolioData';

interface ProjectPreviewGraphicProps {
  variant: ProjectItem['previewVariant'];
}

export function ProjectPreviewGraphic({ variant }: ProjectPreviewGraphicProps) {
  if (variant === 'restaurant') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#231238] via-[#170c26] to-[#2c122e] p-4 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -right-8 -top-8 w-36 h-36 rounded-full bg-[#f472b6]/25 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-2 text-[11px] text-[#a99bbd]">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-[#f4edfa] min-w-0 truncate">
            <UtensilsCrossed className="w-3.5 h-3.5 text-[#f472b6] shrink-0" aria-hidden="true" />
            <span className="truncate">MERN MULTI-TENANT</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] text-[#f472b6] shrink-0">
            QR + OCR
          </span>
        </div>

        <div className="relative grid grid-cols-3 gap-2 my-2">
          <div className="col-span-2 rounded-xl border border-white/12 bg-white/[0.06] p-2.5 backdrop-blur-sm">
            <div className="flex items-center gap-1.5 text-[10px] font-medium text-[#f4edfa] mb-1.5">
              <ScanLine className="w-3 h-3 text-[#f472b6] shrink-0" aria-hidden="true" />
              <span className="truncate">AI / OCR Menu Setup</span>
            </div>
            <div className="space-y-1.5">
              <div className="h-1.5 rounded-full bg-white/15 w-4/5" />
              <div className="h-1.5 rounded-full bg-gradient-to-r from-[#f472b6] to-[#8b5cf6] w-3/5" />
            </div>
          </div>
          <div className="rounded-xl border border-white/12 bg-white/[0.06] p-2.5 flex flex-col items-center justify-center">
            <QrCode className="w-7 h-7 text-[#c084fc]" aria-hidden="true" />
            <span className="text-[9px] text-[#a99bbd] mt-1">Table QR</span>
          </div>
        </div>

        <div className="relative flex items-center justify-between gap-2 text-[10px] text-[#a99bbd] border-t border-white/10 pt-2">
          <span className="truncate">Kitchen → Waiter → Inventory</span>
          <span className="text-emerald-300 font-mono-code shrink-0">Multi-Tenant</span>
        </div>
      </div>
    );
  }

  if (variant === 'cardiovascular') {
    return (
      <div className="relative w-full h-full bg-gradient-to-br from-[#28102d] via-[#160b24] to-[#241138] p-4 flex flex-col justify-between overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute -left-8 -bottom-8 w-36 h-36 rounded-full bg-[#f472b6]/25 blur-2xl"
        />
        <div className="relative flex items-center justify-between gap-2 text-[11px] text-[#a99bbd]">
          <span className="inline-flex items-center gap-1.5 font-mono-code text-[#f4edfa] min-w-0 truncate">
            <HeartPulse className="w-3.5 h-3.5 text-[#f472b6] shrink-0" aria-hidden="true" />
            <span className="truncate">CARDIOVASCULAR AI</span>
          </span>
          <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] text-[#f472b6] shrink-0">
            Scikit-learn
          </span>
        </div>

        <div className="relative rounded-xl border border-white/12 bg-white/[0.06] p-2.5 my-2 space-y-2">
          <div className="flex items-center justify-between gap-2 text-[10px]">
            <span className="inline-flex items-center gap-1.5 text-[#f4edfa] font-medium">
              <Activity className="w-3.5 h-3.5 text-[#f472b6]" aria-hidden="true" />
              <span>ECG · Risk &amp; Disease Scoring</span>
            </span>
            <span className="font-mono-code text-[#c084fc] shrink-0">PDF Report</span>
          </div>
          <svg
            viewBox="0 0 220 36"
            className="w-full h-8"
            fill="none"
            aria-hidden="true"
          >
            <defs>
              <linearGradient id="ecg-grad" x1="0" y1="0" x2="220" y2="0" gradientUnits="userSpaceOnUse">
                <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.45" />
                <stop offset="50%" stopColor="#f472b6" stopOpacity="1" />
                <stop offset="100%" stopColor="#c084fc" stopOpacity="0.55" />
              </linearGradient>
            </defs>
            <path
              d="M2 20 H36 L44 20 L50 13 L56 26 L62 6 L69 31 L75 18 L84 20 H122 L128 15 L134 25 L140 5 L147 30 L153 19 L162 20 H218"
              stroke="url(#ecg-grad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        <div className="relative flex items-center justify-between gap-2 text-[10px] text-[#a99bbd] border-t border-white/10 pt-2">
          <span className="truncate">Weighted JSON Disease Classification</span>
          <span className="text-[#f472b6] font-mono-code shrink-0">Flask · Render</span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full bg-gradient-to-br from-[#241132] via-[#160b25] to-[#1d1238] p-4 flex flex-col justify-between overflow-hidden">
      <div
        aria-hidden="true"
        className="absolute right-4 bottom-0 w-32 h-32 rounded-full bg-[#8b5cf6]/25 blur-2xl"
      />
      <div className="relative flex items-center justify-between gap-2 text-[11px] text-[#a99bbd]">
        <span className="inline-flex items-center gap-1.5 font-mono-code text-[#f4edfa] min-w-0 truncate">
          <Layers className="w-3.5 h-3.5 text-[#f472b6] shrink-0" aria-hidden="true" />
          <span className="truncate">MERN + JWT</span>
        </span>
        <span className="px-2 py-0.5 rounded-full bg-white/10 border border-white/15 text-[10px] text-[#c084fc] shrink-0">
          RBAC Auth
        </span>
      </div>

      <div className="relative rounded-xl border border-white/12 bg-white/[0.06] p-3 my-2 space-y-2">
        <div className="flex items-center justify-between gap-2 text-[10px] text-[#f4edfa]">
          <span className="inline-flex items-center gap-1.5 font-medium truncate">
            <ShieldCheck className="w-3.5 h-3.5 text-[#f472b6] shrink-0" aria-hidden="true" />
            <span className="truncate">User · Admin dashboards</span>
          </span>
          <span className="text-[#a99bbd] shrink-0">bcrypt + JWT</span>
        </div>
        <div className="grid grid-cols-3 gap-1.5">
          <div className="h-2 rounded-full bg-[#f472b6]/80" />
          <div className="h-2 rounded-full bg-[#c084fc]/70" />
          <div className="h-2 rounded-full bg-[#8b5cf6]/50" />
        </div>
      </div>

      <div className="relative flex items-center justify-between gap-2 text-[10px] text-[#a99bbd] border-t border-white/10 pt-2">
        <span className="truncate">Courses · Resources · Opportunities</span>
        <span className="text-[#c084fc] font-mono-code shrink-0">Vercel · Render</span>
      </div>
    </div>
  );
}
