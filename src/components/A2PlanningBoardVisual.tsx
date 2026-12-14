import React from 'react';
import {
  A2CellVisual,
  getA2BoardSpec,
  resolveA2CellVisual,
} from '../services/osdVisualEngine';

interface A2PlanningBoardVisualProps {
  imageUrl: string;
  alt: string;
  compact?: boolean;
  className?: string;
}

function renderSymbolicTile(visual: Exclude<A2CellVisual, { kind: 'photo' }>): React.ReactNode {
  if (visual.kind === 'question') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-white px-2 text-center">
        <span className="text-[11px] sm:text-xs font-semibold text-slate-700 leading-tight">
          {visual.label}
        </span>
      </div>
    );
  }

  if (visual.kind === 'months') {
    const months = ['JAN', 'FEB', 'MÄR', 'APR', 'MAI', 'JUN', 'JUL', 'AUG', 'SEP', 'OKT', 'NOV', 'DEZ'];
    return (
      <div className="grid h-full w-full grid-cols-4 gap-1 bg-white p-1.5 sm:p-2">
        {months.map((m) => (
          <div
            key={m}
            className="flex flex-col overflow-hidden rounded-[3px] border border-slate-300 bg-white"
          >
            <div className="h-1.5 bg-red-800" />
            <div className="flex flex-1 items-center justify-center text-[7px] sm:text-[8px] font-extrabold text-slate-900">
              {m}
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (visual.kind === 'calendar') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-50 p-2">
        <svg viewBox="0 0 120 96" className="h-full w-auto max-h-full">
          <rect x="16" y="14" width="88" height="72" rx="8" fill="#ffffff" stroke="#334155" strokeWidth="2.5" />
          <rect x="16" y="14" width="88" height="22" rx="6" fill="#1e3a5f" />
          <rect x="34" y="8" width="7" height="13" rx="2.5" fill="#0f172a" />
          <rect x="79" y="8" width="7" height="13" rx="2.5" fill="#0f172a" />
          <text x="60" y="28" textAnchor="middle" fill="#ffffff" fontSize="8" fontWeight="700" fontFamily="Arial, sans-serif">
            MO DI MI DO FR SA SO
          </text>
          {[0, 1, 2].map((r) =>
            [0, 1, 2, 3, 4].map((c) => {
              const hi = (r === 1 && c === 3) || (visual.highlightWeekend && c === 4);
              return (
                <rect
                  key={`${r}-${c}`}
                  x={25 + c * 15}
                  y={43 + r * 13}
                  width="11"
                  height="9"
                  rx="2"
                  fill={hi ? '#f59e0b' : '#e2e8f0'}
                />
              );
            })
          )}
        </svg>
      </div>
    );
  }

  if (visual.kind === 'clock') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 p-1.5">
        <svg viewBox="0 0 100 100" className="h-full w-auto max-h-full">
          <circle cx="50" cy="50" r="42" fill="#94a3b8" />
          <circle cx="50" cy="50" r="38" fill="#ffffff" stroke="#1e293b" strokeWidth="2.5" />
          {[12, 3, 6, 9].map((n, idx) => {
            const coords = [
              [50, 21],
              [78, 53],
              [50, 82],
              [22, 53],
            ][idx];
            return (
              <text
                key={n}
                x={coords[0]}
                y={coords[1]}
                textAnchor="middle"
                fontSize="10"
                fontWeight="700"
                fill="#0f172a"
                fontFamily="Arial, sans-serif"
              >
                {n}
              </text>
            );
          })}
          <line x1="50" y1="50" x2="36" y2="38" stroke="#0f172a" strokeWidth="3.2" strokeLinecap="round" />
          <line x1="50" y1="50" x2="70" y2="36" stroke="#0f172a" strokeWidth="2.4" strokeLinecap="round" />
          <line x1="50" y1="50" x2="56" y2="74" stroke="#dc2626" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="50" cy="50" r="3" fill="#0f172a" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'daytime') {
    if (visual.mode === 'split') {
      return (
        <div className="grid h-full w-full grid-cols-2">
          <div className="flex items-center justify-center bg-amber-100">
            <div className="h-7 w-7 rounded-full bg-yellow-400 shadow-xs" />
          </div>
          <div className="flex items-center justify-center bg-orange-100">
            <div className="h-7 w-7 rounded-full bg-orange-500 shadow-xs" />
          </div>
        </div>
      );
    }
    if (visual.mode === 'evening') {
      return (
        <div className="flex h-full w-full items-center justify-center bg-slate-800">
          <svg viewBox="0 0 80 80" className="h-12 w-12">
            <path d="M46,16 A22,22 0 1,0 64,54 A17,17 0 1,1 46,16 Z" fill="#fde047" />
          </svg>
        </div>
      );
    }
    return (
      <div
        className={`flex h-full w-full items-center justify-center ${
          visual.mode === 'afternoon' ? 'bg-orange-100' : 'bg-sky-100'
        }`}
      >
        <div
          className={`h-11 w-11 rounded-full shadow-sm ${
            visual.mode === 'afternoon' ? 'bg-orange-500' : 'bg-yellow-400'
          }`}
        />
      </div>
    );
  }

  if (visual.kind === 'sunglasses') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-sky-50 p-2">
        <svg viewBox="0 0 140 70" className="h-full w-auto max-h-full">
          <rect x="16" y="18" width="46" height="32" rx="10" fill="#0f172a" />
          <rect x="78" y="18" width="46" height="32" rx="10" fill="#0f172a" />
          <line x1="62" y1="28" x2="78" y2="28" stroke="#0f172a" strokeWidth="5" />
          <line x1="26" y1="28" x2="40" y2="28" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <line x1="88" y1="28" x2="102" y2="28" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'bottle') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-cyan-50 p-2">
        <svg viewBox="0 0 80 100" className="h-full w-auto max-h-full">
          <rect x="30" y="10" width="20" height="10" rx="3" fill="#0284c7" />
          <rect x="22" y="22" width="36" height="66" rx="9" fill="#bae6fd" stroke="#0369a1" strokeWidth="2.5" />
          <rect x="24" y="50" width="32" height="24" fill="#38bdf8" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'camera') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 p-2">
        <svg viewBox="0 0 120 84" className="h-full w-auto max-h-full">
          <rect x="44" y="12" width="32" height="12" rx="4" fill="#334155" />
          <rect x="18" y="22" width="84" height="50" rx="9" fill="#1e293b" />
          <circle cx="60" cy="47" r="17" fill="#e2e8f0" />
          <circle cx="60" cy="47" r="12" fill="#0284c7" />
          <circle cx="64" cy="43" r="3" fill="#ffffff" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'music_inst') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-violet-50 p-2">
        <svg viewBox="0 0 100 84" className="h-full w-auto max-h-full">
          <circle cx="32" cy="60" r="10" fill="#7c3aed" />
          <circle cx="70" cy="52" r="10" fill="#6d28d9" />
          <path d="M40,60 L40,22 L78,14 L78,52" fill="none" stroke="#5b21b6" strokeWidth="5" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  if (visual.kind === 'pool') {
    return (
      <div className="flex h-full w-full items-center justify-center bg-sky-600 p-2">
        <svg viewBox="0 0 120 70" className="h-full w-full">
          <path d="M12,24 Q36,14 60,24 T108,24" fill="none" stroke="#bae6fd" strokeWidth="4" strokeLinecap="round" />
          <path d="M12,46 Q36,36 60,46 T108,46" fill="none" stroke="#7dd3fc" strokeWidth="4" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full items-center justify-center bg-amber-50 p-2">
      <svg viewBox="0 0 110 80" className="h-full w-auto max-h-full">
        <rect x="18" y="18" width="32" height="32" rx="7" fill="#ef4444" />
        <rect x="58" y="28" width="32" height="32" rx="7" fill="#2563eb" />
        <circle cx="34" cy="34" r="4" fill="#ffffff" />
        <circle cx="68" cy="39" r="3.5" fill="#ffffff" />
        <circle cx="80" cy="50" r="3.5" fill="#ffffff" />
      </svg>
    </div>
  );
}

export const A2PlanningBoardVisual: React.FC<A2PlanningBoardVisualProps> = ({
  imageUrl,
  alt,
  compact = false,
  className = '',
}) => {
  const spec = getA2BoardSpec(imageUrl);

  if (!spec) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        className={className}
        loading={compact ? 'lazy' : undefined}
      />
    );
  }

  if (compact) {
    // Crisp miniature 4x3 real-photo preview for dashboard & selector cards
    return (
      <div
        className={`flex h-full w-full flex-col overflow-hidden bg-white p-1 ${className}`}
        aria-label={spec.boardTitle}
      >
        <div className="mb-1 border border-slate-300 bg-slate-100 px-1 py-0.5 text-center text-[7px] font-extrabold text-slate-900 truncate">
          {spec.boardTitle}
        </div>
        <div className="grid flex-1 grid-rows-4 gap-0.5 min-h-0">
          {spec.rows.slice(0, 4).map((row, rIdx) => (
            <div key={rIdx} className="grid grid-cols-3 gap-0.5 min-h-0">
              {row.options.map((opt, cIdx) => {
                const visual = resolveA2CellVisual(opt, row.question);
                return (
                  <div
                    key={cIdx}
                    className="overflow-hidden rounded-[3px] border border-slate-200 bg-slate-50"
                  >
                    {visual.kind === 'photo' ? (
                      <img
                        src={visual.src}
                        alt={opt}
                        className="h-full w-full object-cover"
                        loading="lazy"
                      />
                    ) : (
                      <div className="flex h-full w-full items-center justify-center text-[6px] font-bold text-slate-500">
                        {visual.kind === 'clock'
                          ? '🕒'
                          : visual.kind === 'calendar' || visual.kind === 'months'
                          ? '📅'
                          : '?'}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      className={`w-full bg-white text-slate-900 select-none ${className}`}
      role="img"
      aria-label={spec.boardTitle}
    >
      {/* Classic ÖSD subtle gray top title banner */}
      <div className="mb-3 border border-slate-400 bg-slate-100 px-4 py-1.5 text-center text-sm sm:text-base font-extrabold tracking-tight text-slate-950 shadow-2xs">
        {spec.boardTitle}
      </div>

      {/* 4 x 3 Photorealistic Planning Grid */}
      <div className="divide-y divide-slate-200">
        {spec.rows.slice(0, 4).map((row, rIdx) => (
          <div
            key={rIdx}
            className="grid grid-cols-12 items-center gap-2.5 sm:gap-3.5 py-2.5 first:pt-1 last:pb-1"
          >
            {/* Left Question Column */}
            <div className="col-span-3 pr-1 text-[11px] sm:text-sm font-bold leading-snug text-slate-950">
              {row.question}
            </div>

            {/* 3 Option Cards */}
            <div className="col-span-9 grid grid-cols-3 gap-2 sm:gap-3.5">
              {row.options.map((opt, cIdx) => {
                const visual = resolveA2CellVisual(opt, row.question);
                return (
                  <div key={cIdx} className="flex flex-col items-center">
                    <span className="mb-1 text-center text-[10px] sm:text-xs font-semibold text-slate-800 leading-tight line-clamp-1">
                      {opt}
                    </span>
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-lg sm:rounded-xl border border-slate-300 bg-white shadow-md">
                      {visual.kind === 'photo' ? (
                        <img
                          src={visual.src}
                          alt={opt}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        renderSymbolicTile(visual)
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      {spec.footerHint && (
        <p className="mt-2.5 text-[11px] italic font-medium text-slate-600">
          {spec.footerHint}
        </p>
      )}
    </div>
  );
};
