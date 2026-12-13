import React from 'react';

export const FutureLabLogo = ({ className = '' }) => (
  <div className={`inline-flex items-center gap-2.5 select-none ${className}`}>
    <svg
      width="34"
      height="36"
      viewBox="0 0 40 42"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0"
    >
      <polygon points="4,4 22,2 14,16" fill="#FFFFFF" />
      <polygon points="22,2 36,9 14,16" fill="#D8D8DF" />
      <polygon points="4,4 14,16 7,26" fill="#B5B5C3" />
      <polygon points="14,16 36,9 26,23" fill="#F4F4F8" />
      <polygon points="14,16 26,23 16,38" fill="#C9C9D4" />
      <polygon points="7,26 14,16 16,38" fill="#8E8E9E" />
      <polygon points="26,23 36,9 29,29" fill="#9A9AA8" />
      <polygon points="16,38 26,23 29,29" fill="#E5E5EC" />
      <polyline
        points="4,4 22,2 36,9 29,29 16,38 7,26 4,4"
        stroke="#FFFFFF"
        strokeOpacity="0.6"
        strokeWidth="0.8"
      />
    </svg>
    <div className="flex flex-col leading-none">
      <span
        className="font-script text-[26px] sm:text-[28px] font-bold tracking-normal text-[#ee1f71] drop-shadow-[0_1px_8px_rgba(238,31,113,0.35)]"
        style={{ lineHeight: 0.92 }}
      >
        Future Lab Studio
      </span>
      <span className="mt-1 text-[7.5px] sm:text-[8.5px] font-medium tracking-[0.03em] sm:tracking-[0.04em] text-white/75 whitespace-nowrap">
        Record Label • Music Distribution • Creator Agency
      </span>
    </div>
  </div>
);

export const SectionEyebrowBar = ({ className = '' }) => (
  <div className={`h-[3px] w-11 rounded-full bg-[#ee1f71] mb-3 ${className}`} />
);

export const ClientLogoGraphic = ({ id, size = 'sm' }) => {
  const isMd = size === 'md';

  switch (id) {
    case 'tseries':
      return (
        <div
          className={`flex items-center justify-center rounded-xl bg-[#e30613] text-white font-black shadow-sm ${
            isMd ? 'w-14 h-14' : 'w-11 h-12'
          }`}
        >
          <div className="flex flex-col items-center leading-none">
            <div className="w-7 h-7 rounded-full border-2 border-white flex items-center justify-center text-sm font-black italic">
              T
            </div>
            <span className="text-[7px] tracking-widest mt-0.5 font-bold">SERIES</span>
          </div>
        </div>
      );

    case 'amazon':
      return (
        <div
          className={`flex flex-col items-center justify-center ${
            isMd ? 'px-2' : 'bg-[#111111] rounded-xl px-3 py-2.5 h-12'
          }`}
        >
          <span
            className={`font-extrabold tracking-tight ${
              isMd ? 'text-[#111111] text-xl' : 'text-white text-sm'
            } leading-none`}
          >
            amazon
          </span>
          <svg width={isMd ? 62 : 46} height="10" viewBox="0 0 60 12" className="mt-0.5">
            <path
              d="M6 2C18 10 38 10 52 3"
              stroke="#FF9900"
              strokeWidth="2.4"
              strokeLinecap="round"
              fill="none"
            />
            <path
              d="M47 1L54 3L50 8"
              stroke="#FF9900"
              strokeWidth="2.2"
              strokeLinecap="round"
              strokeLinejoin="round"
              fill="none"
            />
          </svg>
        </div>
      );

    case 'tiktok':
      return (
        <div
          className={`flex flex-col items-center justify-center ${
            isMd ? '' : 'bg-[#09090b] text-white rounded-xl px-3 py-1.5 h-12'
          }`}
        >
          <svg width={isMd ? 26 : 20} height={isMd ? 26 : 20} viewBox="0 0 24 24" fill="none">
            <path
              d="M14 3v11.5a3.5 3.5 0 11-2.6-3.38V8.1a6.5 6.5 0 105.6 6.4V8.4a7.3 7.3 0 004 1.2V6.6a4.5 4.5 0 01-4-3.6H14z"
              fill={isMd ? '#111111' : '#FFFFFF'}
            />
            <path
              d="M14 3v2.5a4.5 4.5 0 004 3.6v-2A4.5 4.5 0 0114 3z"
              fill="#EE1D52"
            />
            <path
              d="M11.4 11.1A3.5 3.5 0 008 14.5c0 .9.35 1.72.92 2.34A3.5 3.5 0 0111.4 11.1z"
              fill="#69C9D0"
            />
          </svg>
          <span
            className={`text-[10px] font-extrabold tracking-tight ${
              isMd ? 'text-[#111111] mt-1 text-xs' : 'text-white'
            }`}
          >
            TikTok
          </span>
        </div>
      );

    case 'oppo':
      return (
        <div
          className={`flex items-center justify-center ${
            isMd ? 'px-2' : 'bg-[#008A45] text-white rounded-xl px-3.5 h-12'
          }`}
        >
          <span
            className={`font-bold tracking-[0.08em] lowercase ${
              isMd ? 'text-[#008A45] text-2xl' : 'text-white text-base'
            }`}
          >
            oppo
          </span>
        </div>
      );

    default:
      return <span className="font-bold">{id}</span>;
  }
};
