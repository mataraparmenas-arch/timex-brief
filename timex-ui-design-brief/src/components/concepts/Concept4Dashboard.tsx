import React, { useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Plus,
  SlidersHorizontal,
  ChevronLeft,
  ChevronRight,
  X,
  Disc,
} from 'lucide-react';
import {
  ActiveView,
  PresetCategory,
  formatClock,
  formatDurationCompact,
} from '../../types/timex';
import { TimexController } from '../../hooks/useTimexState';
import { InPhoneSheets, SheetMode } from '../InPhoneSheets';

interface Props {
  view: ActiveView;
  setView: (v: ActiveView) => void;
  ctrl: TimexController;
}

const RING_COLORS: Record<PresetCategory, string> = {
  sprint: '#FB923C',
  focus: '#22D3EE',
  kitchen: '#34D399',
  rest: '#FBBF24',
  deep: '#A78BFA',
};

export const Concept4Dashboard: React.FC<Props> = ({ view, setView, ctrl }) => {
  const [sheet, setSheet] = useState<SheetMode>({ type: 'closed' });

  return (
    <div className="relative flex h-full flex-col bg-[#07090D] text-white font-jakarta">
      {/* Subtle Ambient Glow */}
      <div className="pointer-events-none absolute -top-16 left-1/2 h-40 w-64 -translate-x-1/2 rounded-full bg-cyan-500/10 blur-3xl" />

      {/* Header */}
      <div className="relative z-10 flex items-center justify-between px-5 pb-2.5 pt-1">
        <div className="flex items-center gap-2">
          <Disc className="h-4 w-4 text-cyan-400" />
          <span className="text-sm font-bold tracking-tight">
            {view === 'set' ? 'TimeX Dials' : 'Cockpit'}
          </span>
        </div>

        {view === 'set' ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSheet({ type: 'custom' })}
              className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-2.5 py-1 text-[11px] font-semibold text-cyan-300 hover:bg-cyan-400/20"
            >
              Custom
            </button>
            <button
              onClick={() => ctrl.setEditMode((e) => !e)}
              className={`rounded-full p-1.5 transition ${
                ctrl.editMode
                  ? 'bg-cyan-400 text-zinc-950'
                  : 'bg-white/5 text-zinc-400 hover:text-white border border-white/10'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <div className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-2.5 py-1">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse-soft" />
            <span className="text-[11px] font-medium text-zinc-300 tabular-nums">
              {ctrl.runningTimers.filter((t) => t.isRunning).length} live
            </span>
          </div>
        )}
      </div>

      {/* Feedback Banner */}
      {ctrl.lastLaunchedLabel && (
        <div className="mx-5 mb-2 rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-3 py-1.5 text-[11px] font-medium text-cyan-300">
          ● {ctrl.lastLaunchedLabel}
        </div>
      )}

      {/* Body */}
      <div className="phone-scroll relative z-10 flex-1 overflow-y-auto px-4 pb-20">
        {view === 'set' ? (
          <div className="space-y-3">
            {/* Quick Combo Row */}
            <div className="flex items-center gap-2 overflow-x-auto pb-1">
              {ctrl.combos.map((combo) => (
                <div
                  key={combo.id}
                  className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1.5 text-[11px] font-medium text-zinc-200 hover:border-cyan-400/40 transition"
                >
                  <button onClick={() => ctrl.startCombo(combo)}>{combo.name}</button>
                  {ctrl.editMode && (
                    <button
                      onClick={() => ctrl.deleteCombo(combo.id)}
                      className="text-zinc-500 hover:text-rose-400"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => setSheet({ type: 'combo' })}
                className="shrink-0 rounded-full border border-dashed border-white/20 px-3 py-1.5 text-[11px] font-medium text-zinc-400 hover:text-white"
              >
                + Combo
              </button>
            </div>

            {/* Dial-Badge Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {ctrl.presets.map((preset, idx) => {
                const mins = Math.floor(preset.durationSec / 60);
                const color = RING_COLORS[preset.category];
                // Proportional visual arc based on 60m dial
                const dialRatio = Math.min(1, Math.max(0.08, preset.durationSec / 3600));
                const r = 13;
                const circ = 2 * Math.PI * r;
                const dashOffset = circ * (1 - dialRatio);

                return (
                  <div
                    key={preset.id}
                    onClick={() => {
                      if (ctrl.editMode) {
                        setSheet({ type: 'preset', editing: preset });
                      } else {
                        ctrl.startPreset(preset);
                      }
                    }}
                    role="button"
                    tabIndex={0}
                    className="group relative cursor-pointer rounded-2xl border border-white/[0.08] bg-white/[0.04] p-3.5 transition hover:border-white/20 hover:bg-white/[0.07] active:scale-[0.97]"
                  >
                    <div className="flex items-center justify-between">
                      {/* Mini SVG Dial */}
                      <svg className="h-8 w-8 -rotate-90" viewBox="0 0 34 34">
                        <circle
                          cx="17"
                          cy="17"
                          r={r}
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="3"
                        />
                        <circle
                          cx="17"
                          cy="17"
                          r={r}
                          fill="none"
                          stroke={color}
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeDasharray={circ}
                          strokeDashoffset={dashOffset}
                        />
                      </svg>
                      <span
                        className="text-[10px] font-semibold uppercase tracking-wider"
                        style={{ color }}
                      >
                        {preset.category}
                      </span>
                    </div>

                    <div className="mt-2.5 flex items-baseline gap-1">
                      <span className="font-mono-tech text-2xl font-bold tabular-nums text-white">
                        {mins >= 1 ? mins : preset.durationSec}
                      </span>
                      <span className="text-[11px] font-medium text-zinc-400">
                        {mins >= 1 ? 'min' : 'sec'}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-zinc-400 group-hover:text-zinc-200">
                      {preset.label}
                    </p>

                    {ctrl.editMode && (
                      <div
                        className="mt-2.5 flex items-center justify-between border-t border-white/10 pt-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex gap-1">
                          <button
                            onClick={() => ctrl.movePreset(idx, -1)}
                            className="rounded bg-white/10 p-1 text-zinc-300"
                          >
                            <ChevronLeft className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => ctrl.movePreset(idx, 1)}
                            className="rounded bg-white/10 p-1 text-zinc-300"
                          >
                            <ChevronRight className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => setSheet({ type: 'preset', editing: preset })}
                          className="text-[10px] font-semibold text-cyan-400"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              <button
                onClick={() => setSheet({ type: 'preset' })}
                className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-white/15 bg-white/[0.02] p-4 text-zinc-500 hover:border-white/30 hover:text-zinc-300 transition"
              >
                <Plus className="h-5 w-5" />
                <span className="mt-1 text-xs font-medium">Add Dial</span>
              </button>
            </div>
          </div>
        ) : (
          /* VIEW 2: RADIAL PROGRESS RING DASHBOARD */
          <div className="space-y-3">
            {ctrl.runningTimers.length === 0 ? (
              <div className="mt-12 rounded-3xl border border-white/10 bg-white/[0.03] p-8 text-center">
                <p className="text-sm text-zinc-400">No active dials</p>
                <button
                  onClick={() => setView('set')}
                  className="mt-3 rounded-full bg-cyan-400 px-5 py-2 text-xs font-bold text-zinc-950"
                >
                  Launch Timer
                </button>
              </div>
            ) : (
              ctrl.runningTimers.map((timer) => {
                const color = RING_COLORS[timer.category];
                const pct =
                  timer.totalSec > 0
                    ? Math.min(1, Math.max(0, timer.remainingSec / timer.totalSec))
                    : 0;
                const r = 30;
                const circ = 2 * Math.PI * r;
                const dashOffset = circ * (1 - pct);

                return (
                  <div
                    key={timer.id}
                    className="flex items-center justify-between gap-3 rounded-3xl border border-white/[0.09] bg-white/[0.045] p-3.5 backdrop-blur-md"
                  >
                    {/* Left: Glowing SVG Ring */}
                    <div className="relative flex h-[74px] w-[74px] shrink-0 items-center justify-center">
                      <svg className="h-full w-full -rotate-90" viewBox="0 0 74 74">
                        <circle
                          cx="37"
                          cy="37"
                          r={r}
                          fill="none"
                          stroke="rgba(255,255,255,0.08)"
                          strokeWidth="5"
                        />
                        <circle
                          cx="37"
                          cy="37"
                          r={r}
                          fill="none"
                          stroke={timer.isRunning ? color : '#52525B'}
                          strokeWidth="5"
                          strokeLinecap="round"
                          strokeDasharray={circ}
                          strokeDashoffset={dashOffset}
                          style={{
                            filter: timer.isRunning ? `drop-shadow(0 0 6px ${color}80)` : 'none',
                            transition: 'stroke-dashoffset 0.5s linear',
                          }}
                        />
                      </svg>
                      <span className="font-mono-tech absolute text-[11px] font-bold text-zinc-300 tabular-nums">
                        {Math.round(pct * 100)}%
                      </span>
                    </div>

                    {/* Middle: Label + Big Clock */}
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-1.5">
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ backgroundColor: color }}
                        />
                        <p className="truncate text-xs font-semibold text-zinc-300">
                          {timer.label}
                        </p>
                      </div>
                      <p
                        className={`font-mono-tech mt-0.5 text-[28px] font-bold leading-none tabular-nums ${
                          timer.isRunning ? 'text-white' : 'text-zinc-500'
                        }`}
                      >
                        {formatClock(timer.remainingSec)}
                      </p>
                      <p className="mt-1 text-[10px] text-zinc-500">
                        of {formatDurationCompact(timer.totalSec)}
                      </p>
                    </div>

                    {/* Right: Glass Controls */}
                    <div className="flex flex-col items-end gap-1.5">
                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => ctrl.togglePause(timer.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white hover:bg-white/20 active:scale-90 transition"
                          title={timer.isRunning ? 'Pause' : 'Resume'}
                        >
                          {timer.isRunning ? (
                            <Pause className="h-3.5 w-3.5 fill-current" />
                          ) : (
                            <Play className="h-3.5 w-3.5 fill-current" />
                          )}
                        </button>
                        <button
                          onClick={() => ctrl.resetTimer(timer.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.04] text-zinc-400 hover:text-white"
                          title="Reset"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                      </div>
                      <button
                        onClick={() => ctrl.removeTimer(timer.id)}
                        className="text-[10px] font-medium text-zinc-500 hover:text-rose-400"
                      >
                        Dismiss
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Floating Glass Bottom Navigation */}
      <div className="pointer-events-none absolute bottom-3 left-0 right-0 z-20 px-5">
        <div className="pointer-events-auto grid grid-cols-2 gap-1 rounded-2xl border border-white/10 bg-zinc-900/90 p-1 backdrop-blur-xl shadow-2xl">
          <button
            onClick={() => setView('set')}
            className={`rounded-xl py-2.5 text-xs font-semibold transition ${
              view === 'set'
                ? 'bg-cyan-400 text-zinc-950 shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            Set Timer
          </button>
          <button
            onClick={() => setView('running')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-xs font-semibold transition ${
              view === 'running'
                ? 'bg-cyan-400 text-zinc-950 shadow-[0_0_18px_rgba(34,211,238,0.35)]'
                : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>Running</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                view === 'running' ? 'bg-zinc-950/20 text-zinc-950' : 'bg-white/10 text-zinc-300'
              }`}
            >
              {ctrl.runningTimers.length}
            </span>
          </button>
        </div>
      </div>

      <InPhoneSheets
        mode={sheet}
        onClose={() => setSheet({ type: 'closed' })}
        dark={true}
        presets={ctrl.presets}
        onStartCustom={ctrl.startCustom}
        onAddPreset={ctrl.addPreset}
        onUpdatePreset={ctrl.updatePreset}
        onDeletePreset={ctrl.deletePreset}
        onAddCombo={ctrl.addCombo}
      />
    </div>
  );
};
