import React, { useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  Plus,
  ArrowUp,
  ArrowDown,
  X,
  Sliders,
} from 'lucide-react';
import { ActiveView, formatClock, formatDurationCompact } from '../../types/timex';
import { TimexController } from '../../hooks/useTimexState';
import { InPhoneSheets, SheetMode } from '../InPhoneSheets';

interface Props {
  view: ActiveView;
  setView: (v: ActiveView) => void;
  ctrl: TimexController;
}

export const Concept2Minimalist: React.FC<Props> = ({ view, setView, ctrl }) => {
  const [sheet, setSheet] = useState<SheetMode>({ type: 'closed' });

  return (
    <div className="relative flex h-full flex-col bg-white text-[#09090B] font-jakarta">
      {/* Editorial Top Bar */}
      <div className="flex items-end justify-between border-b border-zinc-200 px-5 pb-3 pt-1">
        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-zinc-400">
            TimeX
          </p>
          <h3 className="text-lg font-bold tracking-tight">
            {view === 'set' ? 'Presets' : 'Active'}
          </h3>
        </div>
        {view === 'set' ? (
          <div className="flex items-center gap-2">
            <button
              onClick={() => setSheet({ type: 'custom' })}
              className="text-xs font-semibold text-[#0052FF] hover:opacity-75"
            >
              Custom
            </button>
            <span className="text-zinc-300">/</span>
            <button
              onClick={() => ctrl.setEditMode((e) => !e)}
              className={`flex items-center gap-1 text-xs font-semibold ${
                ctrl.editMode ? 'text-zinc-900 underline underline-offset-4' : 'text-zinc-500'
              }`}
            >
              <Sliders className="h-3 w-3" />
              {ctrl.editMode ? 'Done' : 'Edit'}
            </button>
          </div>
        ) : (
          <span className="text-xs font-medium text-zinc-500 tabular-nums">
            {ctrl.runningTimers.length} running
          </span>
        )}
      </div>

      {/* Subtle Feedback */}
      {ctrl.lastLaunchedLabel && (
        <div className="border-b border-blue-100 bg-blue-50/70 px-5 py-1.5 text-[11px] font-medium text-[#0052FF]">
          {ctrl.lastLaunchedLabel}
        </div>
      )}

      {/* Body */}
      <div className="phone-scroll flex-1 overflow-y-auto">
        {view === 'set' ? (
          <div>
            {/* Combos Strip */}
            <div className="flex items-center gap-2 overflow-x-auto border-b border-zinc-200 px-5 py-2.5">
              <span className="shrink-0 text-[10px] font-semibold uppercase tracking-widest text-zinc-400">
                Stacks
              </span>
              {ctrl.combos.map((combo) => (
                <div
                  key={combo.id}
                  className="flex shrink-0 items-center gap-1 rounded-full border border-zinc-200 px-2.5 py-1 text-[11px] font-medium hover:border-[#0052FF] hover:text-[#0052FF] transition"
                >
                  <button onClick={() => ctrl.startCombo(combo)}>{combo.name}</button>
                  {ctrl.editMode && (
                    <button
                      onClick={() => ctrl.deleteCombo(combo.id)}
                      className="text-zinc-400 hover:text-rose-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => setSheet({ type: 'combo' })}
                className="shrink-0 rounded-full border border-dashed border-zinc-300 px-2.5 py-1 text-[11px] font-medium text-zinc-500 hover:border-zinc-900 hover:text-zinc-900"
              >
                + Stack
              </button>
            </div>

            {/* Hairline 2-Col Architectural Grid */}
            <div className="grid grid-cols-2 border-b border-zinc-200">
              {ctrl.presets.map((preset, idx) => {
                const mins = Math.floor(preset.durationSec / 60);
                const isRightCol = idx % 2 === 1;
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
                    className={`group relative cursor-pointer border-b border-zinc-200 px-5 py-4 transition hover:bg-zinc-50 active:bg-blue-50/40 ${
                      !isRightCol ? 'border-r border-zinc-200' : ''
                    }`}
                  >
                    <div className="flex items-baseline justify-between">
                      <div className="flex items-baseline gap-1">
                        <span className="text-[28px] font-light tracking-tight tabular-nums text-zinc-900 group-hover:text-[#0052FF] transition-colors">
                          {mins >= 1 ? mins : preset.durationSec}
                        </span>
                        <span className="text-xs font-medium text-zinc-400">
                          {mins >= 1 ? 'min' : 'sec'}
                        </span>
                      </div>
                      <span className="h-1.5 w-1.5 rounded-full bg-zinc-200 group-hover:bg-[#0052FF] transition-colors" />
                    </div>
                    <p className="mt-1 truncate text-xs font-medium text-zinc-500">
                      {preset.label}
                    </p>

                    {ctrl.editMode && (
                      <div
                        className="mt-2 flex items-center justify-between pt-1"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex gap-1">
                          <button
                            onClick={() => ctrl.movePreset(idx, -1)}
                            className="rounded border border-zinc-200 p-1 text-zinc-500 hover:text-zinc-900"
                          >
                            <ArrowUp className="h-3 w-3" />
                          </button>
                          <button
                            onClick={() => ctrl.movePreset(idx, 1)}
                            className="rounded border border-zinc-200 p-1 text-zinc-500 hover:text-zinc-900"
                          >
                            <ArrowDown className="h-3 w-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => setSheet({ type: 'preset', editing: preset })}
                          className="text-[11px] font-semibold text-[#0052FF]"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Add Preset Cell */}
              <button
                onClick={() => setSheet({ type: 'preset' })}
                className={`flex flex-col items-start justify-center border-b border-zinc-200 px-5 py-4 text-left text-zinc-400 hover:bg-zinc-50 hover:text-zinc-900 transition ${
                  ctrl.presets.length % 2 === 0 ? 'border-r border-zinc-200' : ''
                }`}
              >
                <Plus className="h-5 w-5 stroke-[1.75]" />
                <span className="mt-1.5 text-xs font-medium">New Preset</span>
              </button>
            </div>
          </div>
        ) : (
          /* VIEW 2: RUNNING TIMERS — EDITORIAL ROWS */
          <div className="divide-y divide-zinc-200">
            {ctrl.runningTimers.length === 0 ? (
              <div className="px-6 py-16 text-center">
                <p className="text-sm font-medium text-zinc-400">No active timers</p>
                <button
                  onClick={() => setView('set')}
                  className="mt-3 text-xs font-semibold text-[#0052FF] underline underline-offset-4"
                >
                  Choose a preset
                </button>
              </div>
            ) : (
              ctrl.runningTimers.map((timer) => {
                const pct =
                  timer.totalSec > 0
                    ? Math.min(100, Math.max(0, (timer.remainingSec / timer.totalSec) * 100))
                    : 0;

                return (
                  <div key={timer.id} className="relative px-5 py-4">
                    <div className="flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              timer.remainingSec === 0
                                ? 'bg-rose-500'
                                : timer.isRunning
                                ? 'bg-[#0052FF] animate-pulse-soft'
                                : 'bg-zinc-300'
                            }`}
                          />
                          <p className="truncate text-xs font-semibold uppercase tracking-wider text-zinc-500">
                            {timer.label}
                          </p>
                          <span className="text-[11px] text-zinc-400">
                            · {formatDurationCompact(timer.totalSec)}
                          </span>
                        </div>
                        <p
                          className={`mt-1 text-[32px] font-light leading-none tracking-tight tabular-nums ${
                            timer.isRunning ? 'text-zinc-900' : 'text-zinc-400'
                          }`}
                        >
                          {formatClock(timer.remainingSec)}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => ctrl.togglePause(timer.id)}
                          className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                            timer.isRunning
                              ? 'border-zinc-200 text-zinc-700 hover:border-zinc-900'
                              : 'border-[#0052FF] bg-[#0052FF] text-white'
                          }`}
                          title={timer.isRunning ? 'Pause' : 'Resume'}
                        >
                          {timer.isRunning ? (
                            <Pause className="h-3.5 w-3.5" />
                          ) : (
                            <Play className="h-3.5 w-3.5 fill-current" />
                          )}
                        </button>
                        <button
                          onClick={() => ctrl.resetTimer(timer.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-full border border-zinc-200 text-zinc-500 hover:border-zinc-900 hover:text-zinc-900"
                          title="Reset"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => ctrl.removeTimer(timer.id)}
                          className="flex h-9 w-7 items-center justify-center text-zinc-300 hover:text-rose-500"
                          title="Stop & Clear"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>

                    {/* Razor-thin progress track along bottom */}
                    <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-zinc-100">
                      <div
                        className={`h-full transition-all duration-500 ${
                          timer.isRunning ? 'bg-[#0052FF]' : 'bg-zinc-300'
                        }`}
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Minimalist Underline Switcher */}
      <div className="grid grid-cols-2 border-t border-zinc-200 bg-white">
        <button
          onClick={() => setView('set')}
          className={`relative py-3.5 text-xs font-semibold tracking-wide transition ${
            view === 'set' ? 'text-[#0052FF]' : 'text-zinc-400 hover:text-zinc-700'
          }`}
        >
          Set Timer
          {view === 'set' && (
            <span className="absolute top-0 left-6 right-6 h-[2px] bg-[#0052FF]" />
          )}
        </button>
        <button
          onClick={() => setView('running')}
          className={`relative flex items-center justify-center gap-1.5 py-3.5 text-xs font-semibold tracking-wide transition ${
            view === 'running' ? 'text-[#0052FF]' : 'text-zinc-400 hover:text-zinc-700'
          }`}
        >
          Running
          <span
            className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
              view === 'running'
                ? 'bg-blue-50 text-[#0052FF]'
                : 'bg-zinc-100 text-zinc-500'
            }`}
          >
            {ctrl.runningTimers.length}
          </span>
          {view === 'running' && (
            <span className="absolute top-0 left-6 right-6 h-[2px] bg-[#0052FF]" />
          )}
        </button>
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
