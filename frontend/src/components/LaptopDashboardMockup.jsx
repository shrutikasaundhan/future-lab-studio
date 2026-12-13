import React from 'react';
import { LayoutGrid, Disc3, BarChart3, Wallet, User, Play, Users } from 'lucide-react';
import { FutureLabLogo } from './BrandAssets';

export const LaptopDashboardMockup = () => {
  return (
    <div className="relative w-full max-w-[540px] mx-auto select-none animate-fls-float">
      <div className="absolute -inset-4 bg-[#ee1f71]/20 blur-3xl rounded-full pointer-events-none animate-fls-pulse-glow" />

      <div className="relative rounded-t-2xl border-[6px] border-[#26262b] bg-[#0b0a0e] shadow-[0_25px_60px_rgba(0,0,0,0.8)] overflow-hidden">
        <div className="h-3 bg-[#1c1c21] flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-white/20" />
        </div>

        <div className="grid grid-cols-12 min-h-[240px] sm:min-h-[280px] bg-gradient-to-br from-[#140d14] to-[#0a090d]">
          <div className="col-span-3 sm:col-span-4 border-r border-white/10 p-2 sm:p-3 flex flex-col justify-between bg-[#0f0c11] overflow-hidden">
            <div>
              <div className="hidden sm:block scale-[0.65] origin-top-left -mb-2">
                <FutureLabLogo />
              </div>
              <div className="sm:hidden text-[10px] font-bold text-[#ee1f71] px-1 pt-1 truncate">
                FLS
              </div>

              <div className="mt-3 sm:mt-4 space-y-1">
                <div className="flex items-center justify-center sm:justify-start gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg bg-[#ee1f71] text-white text-[11px] font-semibold shadow-sm">
                  <LayoutGrid className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Dashboard</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg text-white/65 text-[11px]">
                  <Disc3 className="w-3.5 h-3.5 shrink-0 animate-spin" style={{ animationDuration: '9s' }} />
                  <span className="hidden sm:inline truncate">Releases</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg text-white/65 text-[11px]">
                  <BarChart3 className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Analytics</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg text-white/65 text-[11px]">
                  <Wallet className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Earnings</span>
                </div>
                <div className="flex items-center justify-center sm:justify-start gap-2 px-2 sm:px-2.5 py-1.5 rounded-lg text-white/65 text-[11px]">
                  <User className="w-3.5 h-3.5 shrink-0" />
                  <span className="hidden sm:inline truncate">Profile</span>
                </div>
              </div>
            </div>

            <div className="hidden sm:flex items-center gap-2 pt-3 border-t border-white/10">
              <div className="flex items-end gap-[2px] h-3">
                <span className="w-[2.5px] h-full rounded-full bg-[#ff3d8b] eq-bar" style={{ animationDelay: '0s' }} />
                <span className="w-[2.5px] h-full rounded-full bg-[#ff3d8b] eq-bar" style={{ animationDelay: '0.2s' }} />
                <span className="w-[2.5px] h-full rounded-full bg-[#ff3d8b] eq-bar" style={{ animationDelay: '0.4s' }} />
                <span className="w-[2.5px] h-full rounded-full bg-[#ff3d8b] eq-bar" style={{ animationDelay: '0.15s' }} />
              </div>
              <span className="text-[9px] text-white/60 font-medium">Live Royalty Feed</span>
            </div>
          </div>

          <div className="col-span-9 sm:col-span-8 p-3 sm:p-4 flex flex-col justify-between min-w-0">
            <div>
              <div className="flex items-center justify-between mb-2.5">
                <span className="text-[11px] sm:text-[12px] font-semibold text-white/90">
                  My Releases
                </span>
                <span className="inline-flex items-center gap-1 text-[9px] text-emerald-400 font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                  Live
                </span>
              </div>

              <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                <div className="rounded-lg bg-white/5 border border-white/10 p-1.5 sm:p-2 flex items-center gap-1 sm:gap-1.5 min-w-0 hover:border-[#ee1f71]/50 transition-colors">
                  <div className="hidden sm:flex w-6 h-6 rounded-full bg-[#ee1f71]/25 items-center justify-center shrink-0">
                    <Play className="w-3 h-3 text-[#ff4b93] fill-[#ff4b93]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-[12px] font-bold text-white leading-tight truncate">
                      2.6M
                    </div>
                    <div className="text-[8px] sm:text-[8.5px] text-white/55 truncate">Streams</div>
                  </div>
                </div>

                <div className="rounded-lg bg-white/5 border border-white/10 p-1.5 sm:p-2 flex items-center gap-1 sm:gap-1.5 min-w-0 hover:border-[#ee1f71]/50 transition-colors">
                  <div className="hidden sm:flex w-6 h-6 rounded-full bg-[#ee1f71]/25 items-center justify-center shrink-0">
                    <Users className="w-3 h-3 text-[#ff4b93]" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-[12px] font-bold text-white leading-tight truncate">
                      124.8K
                    </div>
                    <div className="text-[8px] sm:text-[8.5px] text-white/55 truncate">Listeners</div>
                  </div>
                </div>

                <div className="rounded-lg bg-white/5 border border-white/10 p-1.5 sm:p-2 flex items-center gap-1 sm:gap-1.5 min-w-0 hover:border-[#ee1f71]/50 transition-colors">
                  <div className="hidden sm:flex w-6 h-6 rounded-full bg-[#ee1f71]/25 items-center justify-center shrink-0">
                    <span className="text-[10px] font-bold text-[#ff4b93]">₹</span>
                  </div>
                  <div className="min-w-0">
                    <div className="text-[10px] sm:text-[12px] font-bold text-white leading-tight truncate">
                      ₹112,560
                    </div>
                    <div className="text-[8px] sm:text-[8.5px] text-white/55 truncate">Earnings</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3 rounded-xl bg-white/[0.03] border border-white/10 p-2.5 relative overflow-hidden">
              <svg viewBox="0 0 360 110" className="w-full h-[88px] overflow-visible">
                <defs>
                  <linearGradient id="laptopChartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#ee1f71" stopOpacity="0.55" />
                    <stop offset="100%" stopColor="#ee1f71" stopOpacity="0.02" />
                  </linearGradient>
                </defs>
                <line x1="0" y1="25" x2="360" y2="25" stroke="white" strokeOpacity="0.06" />
                <line x1="0" y1="55" x2="360" y2="55" stroke="white" strokeOpacity="0.06" />
                <line x1="0" y1="85" x2="360" y2="85" stroke="white" strokeOpacity="0.06" />
                <path
                  d="M0,90 C35,88 55,68 85,72 C115,76 135,54 165,58 C195,62 215,32 248,38 C280,44 300,14 330,22 C345,26 355,18 360,15 L360,110 L0,110 Z"
                  fill="url(#laptopChartGrad)"
                />
                <path
                  d="M0,90 C35,88 55,68 85,72 C115,76 135,54 165,58 C195,62 215,32 248,38 C280,44 300,14 330,22 C345,26 355,18 360,15"
                  fill="none"
                  stroke="#ff3d8b"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  className="animate-fls-draw"
                />
                {[
                  [85, 72],
                  [165, 58],
                  [248, 38],
                  [330, 22],
                ].map(([cx, cy], idx) => (
                  <g key={idx}>
                    <circle
                      cx={cx}
                      cy={cy}
                      r="5"
                      fill="#ee1f71"
                      fillOpacity="0.4"
                      className="animate-pulse"
                    />
                    <circle cx={cx} cy={cy} r="2.5" fill="#ffffff" />
                  </g>
                ))}
              </svg>
            </div>
          </div>
        </div>
      </div>

      <div className="relative mx-auto w-full sm:w-[106%] sm:-ml-[3%] h-3.5 rounded-b-xl bg-gradient-to-b from-[#d4d4d8] via-[#a1a1aa] to-[#52525b] shadow-lg flex items-start justify-center">
        <div className="w-20 h-1 rounded-b-md bg-[#71717a]" />
      </div>
    </div>
  );
};
