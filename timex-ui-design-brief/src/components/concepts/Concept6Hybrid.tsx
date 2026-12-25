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
  Zap,
  ArrowUpRight,
} from 'lucide-react';
import { ActiveView, formatClock, formatDurationCompact } from '../../types/timex';
import { TimexController } from '../../hooks/useTimexState';
import { InPhoneSheets, SheetMode } from '../InPhoneSheets';

interface Props {
  view: ActiveView;
  setView: (v: ActiveView) => void;
  ctrl: TimexController;
}

export const Concept6Hybrid: React.FC<Props> = ({ view, setView, ctrl }) => {
  const [sheet, setSheet] = useState<SheetMode>({ type: 'closed' });

  // Identify soonest running timer for Hero / Mini-monitor
  const sortedByUrgency = [...ctrl.runningTimers].sort((a, b) => a.remainingSec - b.remainingSec);
  const heroTimer = sortedByUrgency[0] ?? null;
  const secondaryTimers = sortedByUrgency.slice(1);

  return (
    <div className="relative flex h-full flex-col bg-[#F6F7FB] text-zinc-900 font-jakarta">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pb-2 pt-1">
        <div className="flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-lg bg-indigo-600 text-xs font-extrabold text-white">
            X
          </div>
          <span className="text-sm font-extrabold tracking-tight">
            {view === 'set' ? 'Command Grid' : 'Live Dashboard'}
          </span>
        </div>

        {view === 'set' ? (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSheet({ type: 'preset' })}
              className="flex items-center gap-0.5 rounded-lg bg-white px-2 py-1 text-[11px] font-bold text-zinc-700 border border-zinc-200 shadow-2xs"
            >
              <Plus className="h-3 w-3" /> Key
            </button>
            <button
              onClick={() => ctrl.setEditMode((e) => !e)}
              className={`rounded-lg p-1.5 border transition ${
                ctrl.editMode
                  ? 'border-indigo-600 bg-indigo-600 text-white'
                  : 'border-zinc-200 bg-white text-zinc-600'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setView('set')}
            className="rounded-lg bg-indigo-600 px-2.5 py-1 text-[11px] font-bold text-white"
          >
            + Launch
          </button>
        )}
      </div>

      {/* Feedback */}
      {ctrl.lastLaunchedLabel && (
        <div className="mx-4 mb-1.5 rounded-lg bg-indigo-600 px-3 py-1 text-[10px] font-bold text-white">
          ⚡ {ctrl.lastLaunchedLabel}
        </div>
      )}

      {/* Body */}
      <div className="phone-scroll flex-1 overflow-y-auto px-4 pb-3">
        {view === 'set' ? (
          <div className="space-y-3">
            {/* Quick Custom + Micro Boost Bar */}
            <div className="grid grid-cols-4 gap-1.5">
              {[
                { label: '+90s', sec: 90 },
                { label: '+2m', sec: 120 },
                { label: '+7m', sec: 420 },
              ].map((q) => (
                <button
                  key={q.label}
                  onClick={() => ctrl.startCustom(q.sec, `Quick ${q.label}`, 'sprint')}
                  className="rounded-xl border border-zinc-200 bg-white py-2 text-[11px] font-bold text-zinc-700 hover:border-indigo-500 hover:text-indigo-600 active:scale-95 transition"
                >
                  {q.label}
                </button>
              ))}
              <button
                onClick={() => setSheet({ type: 'custom' })}
                className="rounded-xl bg-[#111318] py-2 text-[11px] font-bold text-white active:scale-95 transition"
              >
                Custom
              </button>
            </div>

            {/* High-Density 3-Column Speed Matrix */}
            <div className="grid grid-cols-3 gap-2">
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
                    className="group relative cursor-pointer rounded-2xl border border-zinc-200/80 bg-white p-2.5 shadow-2xs hover:border-indigo-400 active:scale-95 transition"
                  >
                    <div className="flex items-baseline gap-0.5">
                      <span className="text-xl font-extrabold tabular-nums text-zinc-900 group-hover:text-indigo-600">
                        {mins >= 1 ? mins : preset.durationSec}
                      </span>
                      <span className="text-[10px] font-bold text-zinc-400">
                        {mins >= 1 ? 'm' : 's'}
                      </span>
                    </div>
                    <p className="mt-1 truncate text-[10px] font-semibold text-zinc-500">
                      {preset.label}
                    </p>

                    {ctrl.editMode && (
                      <div
                        className="mt-1.5 flex items-center justify-between border-t border-zinc-100 pt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <button
                          onClick={() => ctrl.movePreset(idx, -1)}
                          className="rounded bg-zinc-100 p-0.5"
                        >
                          <ChevronLeft className="h-3 w-3" />
                        </button>
                        <button
                          onClick={() => setSheet({ type: 'preset', editing: preset })}
                          className="text-[9px] font-bold text-indigo-600"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => ctrl.movePreset(idx, 1)}
                          className="rounded bg-zinc-100 p-0.5"
                        >
                          <ChevronRight className="h-3 w-3" />
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Combos Strip */}
            <div className="rounded-2xl border border-zinc-200/80 bg-white p-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="flex items-center gap-1 text-[10px] font-extrabold uppercase tracking-wider text-zinc-400">
                  <Zap className="h-3 w-3 text-indigo-500" /> Macro Combos
                </span>
                <button
                  onClick={() => setSheet({ type: 'combo' })}
                  className="text-[10px] font-bold text-indigo-600"
                >
                  + New
                </button>
              </div>
              <div className="space-y-1.5">
                {ctrl.combos.map((combo) => (
                  <div
                    key={combo.id}
                    className="flex items-center justify-between rounded-xl bg-zinc-50 px-2.5 py-2"
                  >
                    <button
                      onClick={() => ctrl.startCombo(combo)}
                      className="flex flex-1 items-center justify-between text-left"
                    >
                      <span className="text-xs font-bold text-zinc-800">{combo.name}</span>
                      <span className="text-[10px] font-semibold text-indigo-600">
                        {combo.items.map((i) => formatDurationCompact(i.durationSec)).join(' + ')} ▸
                      </span>
                    </button>
                    {ctrl.editMode && (
                      <button
                        onClick={() => ctrl.deleteCombo(combo.id)}
                        className="ml-2 text-rose-500"
                      >
                        <X className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          /* VIEW 2: HERO NEXT-UP + 2-COLUMN DASHBOARD */
          <div className="space-y-3">
            {!heroTimer ? (
              <div className="mt-12 rounded-3xl border border-zinc-200 bg-white p-8 text-center">
                <p className="text-sm font-bold text-zinc-500">Dashboard idle</p>
                <button
                  onClick={() => setView('set')}
                  className="mt-3 rounded-xl bg-indigo-600 px-5 py-2.5 text-xs font-bold text-white"
                >
                  Open Command Grid
                </button>
              </div>
            ) : (
              <>
                {/* Hero Featured Card */}
                {(() => {
                  const pct =
                    heroTimer.totalSec > 0
                      ? Math.min(1, Math.max(0, heroTimer.remainingSec / heroTimer.totalSec))
                      : 0;
                  const r = 26;
                  const circ = 2 * Math.PI * r;
                  const offset = circ * (1 - pct);

                  return (
                    <div className="rounded-3xl bg-[#111318] p-4 text-white shadow-lg">
                      <div className="flex items-center justify-between">
                        <span className="rounded-full bg-emerald-500/15 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-400">
                          Next Finishing
                        </span>
                        <span className="text-[11px] font-medium text-zinc-400">
                          {formatDurationCompact(heroTimer.totalSec)} total
                        </span>
                      </div>

                      <div className="mt-3 flex items-center justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-xs font-semibold text-zinc-300">
                            {heroTimer.label}
                          </p>
                          <p className="font-mono-tech mt-0.5 text-[36px] font-bold leading-none tabular-nums">
                            {formatClock(heroTimer.remainingSec)}
                          </p>
                        </div>

                        <svg className="h-16 w-16 shrink-0 -rotate-90" viewBox="0 0 64 64">
                          <circle
                            cx="32"
                            cy="32"
                            r={r}
                            fill="none"
                            stroke="rgba(255,255,255,0.1)"
                            strokeWidth="5"
                          />
                          <circle
                            cx="32"
                            cy="32"
                            r={r}
                            fill="none"
                            stroke="#10B981"
                            strokeWidth="5"
                            strokeLinecap="round"
                            strokeDasharray={circ}
                            strokeDashoffset={offset}
                            style={{ transition: 'stroke-dashoffset 0.5s linear' }}
                          />
                        </svg>
                      </div>

                      <div className="mt-3.5 flex items-center gap-2">
                        <button
                          onClick={() => ctrl.togglePause(heroTimer.id)}
                          className="flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-indigo-600 py-2 text-xs font-bold text-white hover:bg-indigo-500 active:scale-[0.98] transition"
                        >
                          {heroTimer.isRunning ? (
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
                          onClick={() => ctrl.addMinute(heroTimer.id)}
                          className="rounded-xl bg-white/10 px-3 py-2 text-xs font-bold text-white hover:bg-white/20"
                        >
                          +1m
                        </button>
                        <button
                          onClick={() => ctrl.resetTimer(heroTimer.id)}
                          className="rounded-xl bg-white/10 p-2 text-zinc-300 hover:text-white"
                          title="Reset"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => ctrl.removeTimer(heroTimer.id)}
                          className="rounded-xl bg-white/10 p-2 text-zinc-400 hover:text-rose-400"
                          title="Dismiss"
                        >
                          <X className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  );
                })()}

                {/* Secondary 2-Column Active Cards */}
                {secondaryTimers.length > 0 && (
                  <div className="grid grid-cols-2 gap-2.5">
                    {secondaryTimers.map((timer) => {
                      const pct =
                        timer.totalSec > 0
                          ? Math.min(100, Math.max(0, (timer.remainingSec / timer.totalSec) * 100))
                          : 0;
                      return (
                        <div
                          key={timer.id}
                          className="flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-3 shadow-2xs"
                        >
                          <div>
                            <div className="flex items-center justify-between gap-1">
                              <span className="truncate text-[11px] font-bold text-zinc-600">
                                {timer.label}
                              </span>
                              <button
                                onClick={() => ctrl.removeTimer(timer.id)}
                                className="text-zinc-300 hover:text-rose-500"
                              >
                                <X className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="font-mono-tech mt-1 text-2xl font-bold leading-none tabular-nums text-zinc-900">
                              {formatClock(timer.remainingSec)}
                            </p>
                            <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-zinc-100">
                              <div
                                className={`h-full rounded-full transition-all duration-500 ${
                                  timer.isRunning ? 'bg-indigo-600' : 'bg-zinc-300'
                                }`}
                                style={{ width: `${pct}%` }}
                              />
                            </div>
                          </div>

                          <div className="mt-2.5 flex items-center gap-1">
                            <button
                              onClick={() => ctrl.togglePause(timer.id)}
                              className={`flex flex-1 items-center justify-center rounded-lg py-1.5 text-xs font-bold ${
                                timer.isRunning
                                  ? 'bg-zinc-100 text-zinc-800'
                                  : 'bg-indigo-600 text-white'
                              }`}
                            >
                              {timer.isRunning ? (
                                <Pause className="h-3.5 w-3.5 fill-current" />
                              ) : (
                                <Play className="h-3.5 w-3.5 fill-current" />
                              )}
                            </button>
                            <button
                              onClick={() => ctrl.resetTimer(timer.id)}
                              className="rounded-lg bg-zinc-100 p-1.5 text-zinc-600"
                              title="Reset"
                            >
                              <RotateCcw className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                )}
              </>
            )}
          </div>
        )}
      </div>

      {/* Live Mini-Monitor Strip (only shown on View 1 when timers exist!) */}
      {view === 'set' && heroTimer && (
        <button
          onClick={() => setView('running')}
          className="mx-4 mb-1.5 flex items-center justify-between rounded-xl bg-[#111318] px-3 py-2 text-left text-white shadow-md hover:bg-zinc-800 transition"
        >
          <div className="flex items-center gap-2 min-w-0">
            <span className="h-2 w-2 shrink-0 rounded-full bg-emerald-400 animate-pulse-soft" />
            <span className="truncate text-[11px] font-semibold text-zinc-300">
              {ctrl.runningTimers.length} active · Next:{' '}
              <strong className="text-white">{heroTimer.label}</strong>
            </span>
          </div>
          <div className="ml-2 flex shrink-0 items-center gap-1 font-mono-tech text-xs font-bold text-emerald-400 tabular-nums">
            {formatClock(heroTimer.remainingSec)}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </div>
        </button>
      )}

      {/* Hybrid Bottom Navigation */}
      <div className="border-t border-zinc-200/80 bg-white px-4 py-2">
        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={() => setView('set')}
            className={`rounded-xl py-2 text-xs font-bold transition ${
              view === 'set'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 text-zinc-600 hover:text-zinc-900'
            }`}
          >
            Set Timer
          </button>
          <button
            onClick={() => setView('running')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2 text-xs font-bold transition ${
              view === 'running'
                ? 'bg-indigo-600 text-white shadow-sm'
                : 'bg-zinc-100 text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <span>Running</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                view === 'running'
                  ? 'bg-white/20 text-white'
                  : 'bg-zinc-200 text-zinc-700'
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
