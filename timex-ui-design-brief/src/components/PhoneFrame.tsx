import React from 'react';
import { Wifi, Battery } from 'lucide-react';

interface PhoneFrameProps {
  children: React.ReactNode;
  darkStatus?: boolean;
  screenBgClass?: string;
  viewBadge: string;
  viewTitle: string;
  accentDotColor?: string;
}

export const PhoneFrame: React.FC<PhoneFrameProps> = ({
  children,
  darkStatus = false,
  screenBgClass = 'bg-white',
  viewBadge,
  viewTitle,
  accentDotColor = '#18181B',
}) => {
  return (
    <div className="flex flex-col items-center">
      {/* View Caption */}
      <div className="mb-3 flex items-center gap-2">
        <span
          className="inline-block h-2 w-2 rounded-full"
          style={{ backgroundColor: accentDotColor }}
        />
        <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-zinc-500">
          {viewBadge}
        </span>
        <span className="text-xs font-medium text-zinc-800">· {viewTitle}</span>
      </div>

      {/* Device Shell */}
      <div className="relative w-[340px] sm:w-[356px] h-[700px] rounded-[46px] p-[10px] bg-gradient-to-b from-zinc-800 via-zinc-900 to-zinc-950 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.28),0_0_0_1px_rgba(255,255,255,0.08)_inset]">
        {/* Side hardware buttons */}
        <div className="absolute -left-[3px] top-[120px] h-8 w-[3px] rounded-l bg-zinc-700" />
        <div className="absolute -left-[3px] top-[168px] h-12 w-[3px] rounded-l bg-zinc-700" />
        <div className="absolute -right-[3px] top-[148px] h-14 w-[3px] rounded-r bg-zinc-700" />

        {/* Screen */}
        <div
          className={`relative flex h-full w-full flex-col overflow-hidden rounded-[37px] ${screenBgClass}`}
        >
          {/* Status Bar */}
          <div
            className={`relative z-30 flex h-11 shrink-0 items-center justify-between px-6 pt-1 text-[11px] font-semibold ${
              darkStatus ? 'text-white/90' : 'text-zinc-900'
            }`}
          >
            <span className="tabular-nums tracking-tight">9:41</span>
            {/* Dynamic Island */}
            <div className="absolute left-1/2 top-2.5 h-[22px] w-[88px] -translate-x-1/2 rounded-full bg-black shadow-inner" />
            <div className="flex items-center gap-1.5">
              <Wifi className="h-3.5 w-3.5 stroke-[2.2]" />
              <Battery className="h-4 w-4 stroke-[2]" />
            </div>
          </div>

          {/* App Content */}
          <div className="relative flex-1 overflow-hidden flex flex-col">
            {children}
          </div>

          {/* Home Indicator */}
          <div className="pointer-events-none relative z-30 flex h-5 shrink-0 items-center justify-center">
            <div
              className={`h-1 w-28 rounded-full ${
                darkStatus ? 'bg-white/25' : 'bg-zinc-900/20'
              }`}
            />
          </div>
        </div>
      </div>
    </div>
  );
};
