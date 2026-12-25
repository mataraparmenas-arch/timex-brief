import React, { useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Plus,
  SlidersHorizontal,
  ArrowUp,
  ArrowDown,
  X,
  Hand,
  Timer,
  Layers,
} from 'lucide-react';
import { ActiveView, formatClock, formatDurationCompact } from '../../types/timex';
import { TimexController } from '../../hooks/useTimexState';
import { InPhoneSheets, SheetMode } from '../InPhoneSheets';

interface Props {
  view: ActiveView;
  setView: (v: ActiveView) => void;
  ctrl: TimexController;
}

export const Concept5SplitNav: React.FC<Props> = ({ view, setView, ctrl }) => {
  const [sheet, setSheet] = useState<SheetMode>({ type: 'closed' });

  // Sort running timers so shortest remaining time is closest to bottom thumb zone
  const bottomUpTimers = [...ctrl.runningTimers].sort((a, b) => b.remainingSec - a.remainingSec);

  return (
    <div className="relative flex h-full flex-col bg-[#EFF2F5] text-zinc-900 font-jakarta">
      {/* Compact Top Context Strip */}
      <div className="flex items-center justify-between px-5 pb-2 pt-1">
        <div className="flex items-center gap-1.5">
          <span className="flex h-6 w-6 items-center justify-center rounded-lg bg-[#0D9488] text-white">
            <Hand className="h-3.5 w-3.5" />
          </span>
          <span className="text-sm font-bold tracking-tight">TimeX</span>
        </div>
        <span className="rounded-full bg-white px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500 shadow-xs">
          {view === 'set' ? 'Thumb Launchpad' : 'Soonest at Bottom'}
        </span>
      </div>

      {/* Feedback Banner */}
      {ctrl.lastLaunchedLabel && (
        <div className="mx-4 mb-1.5 rounded-xl bg-[#0D9488] px-3 py-1.5 text-[11px] font-semibold text-white shadow-sm">
          ✓ {ctrl.lastLaunchedLabel}
        </div>
      )}

      {/* Main Scroll Area */}
      <div className="phone-scroll flex flex-1 flex-col overflow-y-auto px-4 pb-2">
        {view === 'set' ? (
          <div className="flex flex-1 flex-col justify-between gap-3">
            {/* Upper Area: Combos & Quick Utility */}
            <div className="rounded-2xl bg-white/70 p-3 border border-white">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-zinc-500">
                  <Layers className="h-3 w-3 text-[#0D9488]" />
                  Quick Combos
                </span>
                <button
                  onClick={() => setSheet({ type: 'combo' })}
                  className="text-[11px] font-bold text-[#0D9488]"
                >
                  + Combo
                </button>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {ctrl.combos.map((combo) => (
                  <div
                    key={combo.id}
                    className="flex items-center gap-1 rounded-xl bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-700 shadow-xs border border-zinc-200/70"
                  >
                    <button onClick={() => ctrl.startCombo(combo)}>{combo.name}</button>
                    {ctrl.editMode && (
                      <button
                        onClick={() => ctrl.deleteCombo(combo.id)}
                        className="text-rose-500"
                      >
                        <X className="h-3 w-3" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Lower Thumb-Zone Launchpad */}
            <div className="space-y-2.5 pt-1">
              {/* Thumb Action Header */}
              <div className="flex items-center justify-between px-1">
                <button
                  onClick={() => setSheet({ type: 'custom' })}
                  className="flex items-center gap-1.5 rounded-xl bg-zinc-900 px-3 py-1.5 text-xs font-bold text-white shadow-sm active:scale-95 transition"
                >
                  <Timer className="h-3.5 w-3.5" />
                  Custom Time
                </button>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setSheet({ type: 'preset' })}
                    className="flex items-center gap-1 rounded-xl bg-white px-2.5 py-1.5 text-xs font-bold text-zinc-700 shadow-xs border border-zinc-200/70"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    Preset
                  </button>
                  <button
                    onClick={() => ctrl.setEditMode((e) => !e)}
                    className={`rounded-xl p-2 shadow-xs border transition ${
                      ctrl.editMode
                        ? 'border-[#0D9488] bg-[#0D9488] text-white'
                        : 'border-zinc-200/70 bg-white text-zinc-600'
                    }`}
                  >
                    <SlidersHorizontal className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              {/* Ergonomic 2-Column Thumb Paddles */}
              <div className="grid grid-cols-2 gap-2">
                {ctrl.presets.map((preset, idx) => {
                  const mins = Math.floor(preset.durationSec / 60);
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
                      className="group cursor-pointer rounded-2xl bg-white px-3.5 py-3 shadow-[0_2px_8px_rgba(0,0,0,0.04)] border border-zinc-200/60 hover:border-[#0D9488]/60 active:scale-[0.97] transition"
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-baseline gap-0.5">
                          <span className="text-2xl font-extrabold tabular-nums text-zinc-900">
                            {mins >= 1 ? mins : preset.durationSec}
                          </span>
                          <span className="text-[11px] font-bold text-zinc-400">
                            {mins >= 1 ? 'm' : 's'}
                          </span>
                        </div>
                        <span className="flex h-7 w-7 items-center justify-center rounded-full bg-teal-50 text-[#0D9488] group-hover:bg-[#0D9488] group-hover:text-white transition">
                          <Play className="h-3 w-3 fill-current" />
                        </span>
                      </div>
                      <p className="mt-1 truncate text-xs font-semibold text-zinc-500">
                        {preset.label}
                      </p>

                      {ctrl.editMode && (
                        <div
                          className="mt-2 flex items-center justify-between border-t border-zinc-100 pt-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex gap-1">
                            <button
                              onClick={() => ctrl.movePreset(idx, -1)}
                              className="rounded bg-zinc-100 p-1 text-zinc-600"
                            >
                              <ArrowUp className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => ctrl.movePreset(idx, 1)}
                              className="rounded bg-zinc-100 p-1 text-zinc-600"
                            >
                              <ArrowDown className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => setSheet({ type: 'preset', editing: preset })}
                            className="text-[10px] font-bold text-[#0D9488]"
                          >
                            Edit
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : (
          /* VIEW 2: BOTTOM-UP THUMB-REACHABLE RUNNING TIMERS */
          <div className="flex flex-1 flex-col justify-end gap-2.5 pt-2">
            {bottomUpTimers.length === 0 ? (
              <div className="my-auto rounded-3xl bg-white p-8 text-center shadow-xs">
                <p className="text-sm font-bold text-zinc-500">No running timers</p>
                <button
                  onClick={() => setView('set')}
                  className="mt-3 rounded-2xl bg-[#0D9488] px-5 py-2.5 text-xs font-bold text-white"
                >
                  Open Launchpad
                </button>
              </div>
            ) : (
              bottomUpTimers.map((timer, idx) => {
                const isUrgent = idx === bottomUpTimers.length - 1;
                const pct =
                  timer.totalSec > 0
                    ? Math.min(100, Math.max(0, (timer.remainingSec / timer.totalSec) * 100))
                    : 0;

                return (
                  <div
                    key={timer.id}
                    className={`rounded-3xl bg-white p-3.5 shadow-xs border transition ${
                      isUrgent ? 'border-[#0D9488]/40 ring-2 ring-[#0D9488]/10' : 'border-zinc-200/70'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          {isUrgent && (
                            <span className="rounded bg-teal-50 px-1.5 py-0.5 text-[9px] font-extrabold uppercase tracking-wider text-[#0D9488]">
                              Next
                            </span>
                          )}
                          <p className="truncate text-xs font-bold text-zinc-600">{timer.label}</p>
                        </div>
                        <p className="mt-0.5 text-[30px] font-extrabold leading-none tabular-nums text-zinc-900">
                          {formatClock(timer.remainingSec)}
                        </p>
                      </div>
                      <span className="text-[11px] font-semibold text-zinc-400">
                        / {formatDurationCompact(timer.totalSec)}
                      </span>
                    </div>

                    {/* Thick Rounded Progress Bar */}
                    <div className="mt-2.5 h-2 w-full overflow-hidden rounded-full bg-zinc-100">
                      <div
                        className={`h-full rounded-full transition-all duration-500 ${
                          timer.isRunning ? 'bg-[#0D9488]' : 'bg-zinc-300'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>

                    {/* Wide Thumb Action Bar */}
                    <div className="mt-2.5 grid grid-cols-5 gap-1.5">
                      <button
                        onClick={() => ctrl.togglePause(timer.id)}
                        className={`col-span-3 flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition active:scale-[0.98] ${
                          timer.isRunning
                            ? 'bg-zinc-100 text-zinc-800 hover:bg-zinc-200'
                            : 'bg-[#0D9488] text-white'
                        }`}
                      >
                        {timer.isRunning ? (
                          <>
                            <Pause className="h-3.5 w-3.5 fill-current" /> Pause
                          </>
                        ) : (
                          <>
                            <Play className="h-3.5 w-3.5 fill-current" /> Resume
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => ctrl.resetTimer(timer.id)}
                        className="col-span-1 flex items-center justify-center rounded-xl bg-zinc-100 text-zinc-600 hover:bg-zinc-200"
                        title="Reset"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => ctrl.removeTimer(timer.id)}
                        className="col-span-1 flex items-center justify-center rounded-xl bg-rose-50 text-rose-500 hover:bg-rose-100"
                        title="Stop & Remove"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* 50/50 Ergonomic Split Tab Capsule */}
      <div className="px-4 pb-2 pt-1.5">
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-zinc-200/80 p-1">
          <button
            onClick={() => setView('set')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-3 text-xs font-extrabold transition ${
              view === 'set'
                ? 'bg-white text-zinc-900 shadow-sm'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            Set Timer
          </button>
          <button
            onClick={() => setView('running')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-3 text-xs font-extrabold transition ${
              view === 'running'
                ? 'bg-[#0D9488] text-white shadow-sm'
                : 'text-zinc-500 hover:text-zinc-800'
            }`}
          >
            <span>Running</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                view === 'running' ? 'bg-white/25 text-white' : 'bg-zinc-300 text-zinc-700'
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
        dark={false}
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
