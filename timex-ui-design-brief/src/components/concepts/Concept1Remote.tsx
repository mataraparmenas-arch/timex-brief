import React, { useState } from 'react';
import {
  Pause,
  Play,
  RotateCcw,
  SlidersHorizontal,
  Plus,
  ChevronLeft,
  ChevronRight,
  Trash2,
  X,
  Zap,
} from 'lucide-react';
import { ActiveView, formatClock, formatDurationCompact } from '../../types/timex';
import { TimexController } from '../../hooks/useTimexState';
import { InPhoneSheets, SheetMode } from '../InPhoneSheets';

interface Props {
  view: ActiveView;
  setView: (v: ActiveView) => void;
  ctrl: TimexController;
}

export const Concept1Remote: React.FC<Props> = ({ view, setView, ctrl }) => {
  const [sheet, setSheet] = useState<SheetMode>({ type: 'closed' });
  const activeCount = ctrl.runningTimers.filter((t) => t.isRunning).length;

  return (
    <div className="relative flex h-full flex-col bg-[#E7E3DA] text-[#18181A] font-mono-tech select-none">
      {/* Recessed Hardware Header Strip */}
      <div className="mx-3.5 mt-1 flex items-center justify-between rounded-xl bg-[#1A1B1E] px-3.5 py-2.5 text-white shadow-inner">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-[#FF4D00] shadow-[0_0_8px_#FF4D00]" />
          <span className="text-[11px] font-bold tracking-[0.18em]">TIMEX·RC1</span>
        </div>
        <div className="flex items-center gap-2 text-[10px] text-zinc-400">
          {view === 'set' ? (
            <button
              onClick={() => ctrl.setEditMode((e) => !e)}
              className={`flex items-center gap-1 rounded-md px-2 py-1 text-[10px] font-bold tracking-wider transition ${
                ctrl.editMode
                  ? 'bg-[#FF4D00] text-white'
                  : 'bg-zinc-800 text-zinc-300 hover:bg-zinc-700'
              }`}
            >
              <SlidersHorizontal className="h-3 w-3" />
              {ctrl.editMode ? 'DONE' : 'EDIT'}
            </button>
          ) : (
            <span className="rounded bg-zinc-800 px-2 py-0.5 text-[10px] font-bold text-[#34D399]">
              {activeCount} ACTIVE
            </span>
          )}
        </div>
      </div>

      {/* Feedback Toast Strip */}
      {ctrl.lastLaunchedLabel && (
        <div className="mx-3.5 mt-1.5 flex items-center justify-between rounded-lg bg-[#1A1B1E] px-3 py-1 text-[10px] font-semibold text-[#FF6B2C]">
          <span className="truncate">▶ {ctrl.lastLaunchedLabel}</span>
          <span className="ml-2 shrink-0 text-emerald-400">OK</span>
        </div>
      )}

      {/* Main Content */}
      <div className="phone-scroll flex-1 overflow-y-auto px-3.5 py-2.5">
        {view === 'set' ? (
          <div className="space-y-3">
            {/* Tactile Combo Strip */}
            <div>
              <div className="mb-1.5 flex items-center justify-between px-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-600">
                  MACRO COMBOS
                </span>
                <button
                  onClick={() => setSheet({ type: 'combo' })}
                  className="text-[9px] font-bold uppercase tracking-wider text-[#FF4D00] hover:underline"
                >
                  + NEW MACRO
                </button>
              </div>
              <div className="flex gap-2 overflow-x-auto pb-1">
                {ctrl.combos.map((combo) => (
                  <div
                    key={combo.id}
                    className="group relative flex shrink-0 items-center gap-1.5 rounded-xl bg-[#DCD7CC] px-2.5 py-1.5 shadow-[0_3px_0_#B7B0A1] active:translate-y-[2px] active:shadow-[0_1px_0_#B7B0A1] transition"
                  >
                    <button
                      onClick={() => ctrl.startCombo(combo)}
                      className="flex items-center gap-1.5 text-left"
                    >
                      <Zap className="h-3 w-3 text-[#FF4D00]" />
                      <span className="text-[10px] font-bold uppercase tracking-tight">
                        {combo.name}
                      </span>
                    </button>
                    {ctrl.editMode && (
                      <button
                        onClick={() => ctrl.deleteCombo(combo.id)}
                        className="ml-1 rounded bg-zinc-800/15 p-0.5 text-rose-600"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Physical Keypad Matrix */}
            <div>
              <div className="mb-1.5 flex items-center justify-between px-0.5">
                <span className="text-[9px] font-bold uppercase tracking-[0.16em] text-zinc-600">
                  PRESET KEYPAD · ONE TAP
                </span>
                <span className="text-[9px] text-zinc-500">{ctrl.presets.length} KEYS</span>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {ctrl.presets.map((preset, idx) => {
                  const mins = Math.floor(preset.durationSec / 60);
                  const isHero = preset.durationSec === 1500;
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
                      className={`relative cursor-pointer rounded-2xl p-3 transition-all ${
                        isHero
                          ? 'bg-[#FF4D00] text-white shadow-[0_4px_0_#B83700,0_6px_12px_rgba(255,77,0,0.25)] active:translate-y-[3px] active:shadow-[0_1px_0_#B83700]'
                          : 'bg-[#F5F3EE] text-[#18181A] shadow-[0_4px_0_#C2BCB0,0_5px_10px_rgba(0,0,0,0.08)] active:translate-y-[3px] active:shadow-[0_1px_0_#C2BCB0]'
                      }`}
                    >
                      <div className="flex items-start justify-between">
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            isHero ? 'bg-white/90' : 'bg-[#FF4D00]'
                          }`}
                        />
                        <span
                          className={`text-[9px] font-bold uppercase tracking-wider ${
                            isHero ? 'text-white/80' : 'text-zinc-500'
                          }`}
                        >
                          K{String(idx + 1).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="mt-2 flex items-baseline gap-1">
                        <span className="text-2xl font-bold leading-none tabular-nums">
                          {mins >= 1 ? mins : preset.durationSec}
                        </span>
                        <span
                          className={`text-[10px] font-bold uppercase ${
                            isHero ? 'text-white/80' : 'text-zinc-500'
                          }`}
                        >
                          {mins >= 1 ? 'MIN' : 'SEC'}
                        </span>
                      </div>

                      <div
                        className={`mt-1 truncate text-[10px] font-semibold uppercase tracking-wide ${
                          isHero ? 'text-white/90' : 'text-zinc-600'
                        }`}
                      >
                        {preset.label}
                      </div>

                      {ctrl.editMode && (
                        <div
                          className="mt-2 flex items-center justify-between border-t border-black/10 pt-1.5"
                          onClick={(e) => e.stopPropagation()}
                        >
                          <div className="flex gap-1">
                            <button
                              onClick={() => ctrl.movePreset(idx, -1)}
                              className="rounded bg-black/10 p-1 hover:bg-black/20"
                              title="Move Earlier"
                            >
                              <ChevronLeft className="h-3 w-3" />
                            </button>
                            <button
                              onClick={() => ctrl.movePreset(idx, 1)}
                              className="rounded bg-black/10 p-1 hover:bg-black/20"
                              title="Move Later"
                            >
                              <ChevronRight className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            onClick={() => setSheet({ type: 'preset', editing: preset })}
                            className="rounded bg-black/10 px-1.5 py-0.5 text-[9px] font-bold"
                          >
                            EDIT
                          </button>
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Add Preset Keycap */}
                <button
                  onClick={() => setSheet({ type: 'preset' })}
                  className="flex flex-col items-center justify-center rounded-2xl border-2 border-dashed border-[#B7B0A1] bg-[#E0DCD2]/60 p-3 text-zinc-600 transition hover:bg-[#DBD6CA]"
                >
                  <Plus className="h-5 w-5" />
                  <span className="mt-1 text-[10px] font-bold uppercase tracking-wider">
                    ADD KEY
                  </span>
                </button>
              </div>
            </div>

            {/* Custom Duration Key */}
            <button
              onClick={() => setSheet({ type: 'custom' })}
              className="flex w-full items-center justify-between rounded-2xl bg-[#27282C] px-4 py-3 text-white shadow-[0_4px_0_#101113] active:translate-y-[2px] active:shadow-[0_2px_0_#101113] transition"
            >
              <span className="text-xs font-bold uppercase tracking-widest">
                CUSTOM DURATION
              </span>
              <span className="rounded bg-[#FF4D00] px-2 py-0.5 text-[10px] font-bold">
                DIAL ▸
              </span>
            </button>
          </div>
        ) : (
          /* VIEW 2: RUNNING TIMERS — OLED VU INSTRUMENT STRIPS */
          <div className="space-y-2.5">
            {ctrl.runningTimers.length === 0 ? (
              <div className="mt-12 rounded-2xl bg-[#DCD7CC] p-6 text-center">
                <p className="text-xs font-bold uppercase tracking-widest text-zinc-600">
                  NO ACTIVE CHANNELS
                </p>
                <button
                  onClick={() => setView('set')}
                  className="mt-3 rounded-xl bg-[#FF4D00] px-4 py-2 text-xs font-bold text-white shadow-[0_3px_0_#B83700]"
                >
                  OPEN KEYPAD
                </button>
              </div>
            ) : (
              ctrl.runningTimers.map((timer) => {
                const pct = timer.totalSec > 0 ? timer.remainingSec / timer.totalSec : 0;
                const segments = 14;
                const litSegments = Math.round(pct * segments);

                return (
                  <div
                    key={timer.id}
                    className="rounded-2xl bg-[#1A1B1E] p-3.5 text-white shadow-[0_4px_0_#C9C3B6]"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 min-w-0">
                        <span
                          className={`h-2 w-2 shrink-0 rounded-full ${
                            timer.remainingSec === 0
                              ? 'bg-rose-500 animate-ping'
                              : timer.isRunning
                              ? 'bg-[#34D399] animate-pulse-soft'
                              : 'bg-amber-400'
                          }`}
                        />
                        <span className="truncate text-xs font-bold uppercase tracking-wider text-zinc-200">
                          {timer.label}
                        </span>
                      </div>
                      <span className="text-[10px] text-zinc-500">
                        /{formatDurationCompact(timer.totalSec)}
                      </span>
                    </div>

                    <div className="mt-2 flex items-end justify-between">
                      <span
                        className={`text-3xl font-bold leading-none tabular-nums tracking-tight ${
                          timer.remainingSec === 0
                            ? 'text-rose-400'
                            : timer.isRunning
                            ? 'text-white'
                            : 'text-zinc-400'
                        }`}
                      >
                        {formatClock(timer.remainingSec)}
                      </span>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => ctrl.togglePause(timer.id)}
                          className={`flex h-9 w-11 items-center justify-center rounded-xl transition active:translate-y-[1px] ${
                            timer.isRunning
                              ? 'bg-zinc-800 text-amber-400 shadow-[0_3px_0_#0D0E10]'
                              : 'bg-[#FF4D00] text-white shadow-[0_3px_0_#A63200]'
                          }`}
                          title={timer.isRunning ? 'Pause' : 'Resume'}
                        >
                          {timer.isRunning ? (
                            <Pause className="h-4 w-4 fill-current" />
                          ) : (
                            <Play className="h-4 w-4 fill-current" />
                          )}
                        </button>
                        <button
                          onClick={() => ctrl.resetTimer(timer.id)}
                          className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-800 text-zinc-300 shadow-[0_3px_0_#0D0E10] active:translate-y-[1px]"
                          title="Reset"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => ctrl.removeTimer(timer.id)}
                          className="flex h-9 w-8 items-center justify-center rounded-xl bg-zinc-800/60 text-zinc-500 hover:text-rose-400"
                          title="Remove"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>

                    {/* Segmented Hardware VU Bar */}
                    <div
                      className="mt-3 grid gap-1"
                      style={{ gridTemplateColumns: 'repeat(14, minmax(0, 1fr))' }}
                    >
                      {Array.from({ length: segments }).map((_, i) => {
                        const lit = i < litSegments;
                        const isDanger = i < 3;
                        return (
                          <div
                            key={i}
                            className={`h-2 rounded-[2px] transition-colors ${
                              lit
                                ? isDanger
                                  ? 'bg-[#FF4D00]'
                                  : 'bg-[#34D399]'
                                : 'bg-zinc-800'
                            }`}
                          />
                        );
                      })}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Physical Bottom Rocker Switch Navigation */}
      <div className="px-3.5 pb-2 pt-1">
        <div className="grid grid-cols-2 gap-1.5 rounded-2xl bg-[#CFCAC0] p-1.5 shadow-inner">
          <button
            onClick={() => setView('set')}
            className={`rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-wider transition ${
              view === 'set'
                ? 'bg-[#F5F3EE] text-[#18181A] shadow-[0_3px_0_#B4AEA2]'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            SET TIMER
          </button>
          <button
            onClick={() => setView('running')}
            className={`flex items-center justify-center gap-1.5 rounded-xl py-2.5 text-[11px] font-bold uppercase tracking-wider transition ${
              view === 'running'
                ? 'bg-[#1A1B1E] text-white shadow-[0_3px_0_#0A0A0C]'
                : 'text-zinc-600 hover:text-zinc-900'
            }`}
          >
            <span>RUNNING</span>
            <span
              className={`rounded px-1.5 py-0.5 text-[10px] ${
                view === 'running'
                  ? 'bg-[#FF4D00] text-white'
                  : 'bg-zinc-900/15 text-zinc-800'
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
