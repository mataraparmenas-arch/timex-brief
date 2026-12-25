import React, { useState } from 'react';
import {
  Zap,
  Brain,
  Utensils,
  Coffee,
  Flame,
  Pause,
  Play,
  RotateCcw,
  Plus,
  Sparkles,
  ChevronLeft,
  ChevronRight,
  X,
  Pencil,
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

const THEME_MAP: Record<
  PresetCategory,
  {
    bg: string;
    cardLight: string;
    fill: string;
    text: string;
    badge: string;
    icon: React.FC<{ className?: string }>;
  }
> = {
  sprint: {
    bg: 'bg-[#FFEDE0]',
    cardLight: 'bg-[#FFF5EE]',
    fill: 'bg-[#FDBA74]/55',
    text: 'text-[#9A3412]',
    badge: 'bg-[#F97316] text-white',
    icon: Zap,
  },
  focus: {
    bg: 'bg-[#E2E8FF]',
    cardLight: 'bg-[#F0F4FF]',
    fill: 'bg-[#A5B4FC]/55',
    text: 'text-[#312E81]',
    badge: 'bg-[#4F46E5] text-white',
    icon: Brain,
  },
  kitchen: {
    bg: 'bg-[#DCFCE7]',
    cardLight: 'bg-[#F0FDF4]',
    fill: 'bg-[#86EFAC]/60',
    text: 'text-[#14532D]',
    badge: 'bg-[#16A34A] text-white',
    icon: Utensils,
  },
  rest: {
    bg: 'bg-[#FEF3C7]',
    cardLight: 'bg-[#FFFBEB]',
    fill: 'bg-[#FCD34D]/60',
    text: 'text-[#78350F]',
    badge: 'bg-[#D97706] text-white',
    icon: Coffee,
  },
  deep: {
    bg: 'bg-[#F3E8FF]',
    cardLight: 'bg-[#FAF5FF]',
    fill: 'bg-[#D8B4FE]/60',
    text: 'text-[#581C87]',
    badge: 'bg-[#9333EA] text-white',
    icon: Flame,
  },
};

export const Concept3VisualGrid: React.FC<Props> = ({ view, setView, ctrl }) => {
  const [sheet, setSheet] = useState<SheetMode>({ type: 'closed' });

  return (
    <div className="relative flex h-full flex-col bg-[#FAF8F5] text-zinc-900 font-outfit">
      {/* Header */}
      <div className="flex items-center justify-between px-5 pb-2 pt-1">
        <div>
          <h3 className="text-xl font-extrabold tracking-tight">
            {view === 'set' ? 'TimeX' : 'Running'}
          </h3>
          <p className="text-[11px] font-medium text-zinc-500">
            {view === 'set' ? 'Color-coded quick launch' : `${ctrl.runningTimers.length} active right now`}
          </p>
        </div>

        {view === 'set' ? (
          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSheet({ type: 'custom' })}
              className="rounded-full bg-zinc-900 px-3 py-1.5 text-[11px] font-bold text-white shadow-sm active:scale-95 transition"
            >
              + Custom
            </button>
            <button
              onClick={() => ctrl.setEditMode((e) => !e)}
              className={`rounded-full p-2 transition ${
                ctrl.editMode
                  ? 'bg-orange-500 text-white'
                  : 'bg-white text-zinc-700 shadow-sm border border-zinc-200/70'
              }`}
              title="Customize Grid"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
          </div>
        ) : (
          <button
            onClick={() => setView('set')}
            className="rounded-full bg-white px-3 py-1.5 text-[11px] font-bold text-zinc-800 shadow-sm border border-zinc-200/70"
          >
            + Add Timer
          </button>
        )}
      </div>

      {/* Feedback Pill */}
      {ctrl.lastLaunchedLabel && (
        <div className="mx-5 mb-1.5 rounded-2xl bg-zinc-900 px-3.5 py-1.5 text-[11px] font-semibold text-white shadow-md">
          ✨ {ctrl.lastLaunchedLabel}
        </div>
      )}

      {/* Content */}
      <div className="phone-scroll flex-1 overflow-y-auto px-4 pb-20 pt-1">
        {view === 'set' ? (
          <div className="space-y-3">
            {/* Combos Horizontal Cards */}
            <div className="flex gap-2 overflow-x-auto pb-0.5">
              {ctrl.combos.map((combo) => (
                <div
                  key={combo.id}
                  className="flex shrink-0 items-center gap-2 rounded-2xl bg-white px-3 py-2 shadow-sm border border-zinc-200/60"
                >
                  <button
                    onClick={() => ctrl.startCombo(combo)}
                    className="flex items-center gap-1.5 text-left"
                  >
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    <div>
                      <p className="text-xs font-bold leading-tight">{combo.name}</p>
                      <p className="text-[10px] text-zinc-400">
                        {combo.items.map((i) => formatDurationCompact(i.durationSec)).join(' + ')}
                      </p>
                    </div>
                  </button>
                  {ctrl.editMode && (
                    <button
                      onClick={() => ctrl.deleteCombo(combo.id)}
                      className="rounded-full bg-rose-50 p-1 text-rose-500"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  )}
                </div>
              ))}
              <button
                onClick={() => setSheet({ type: 'combo' })}
                className="flex shrink-0 items-center gap-1 rounded-2xl border-2 border-dashed border-zinc-300 px-3 py-2 text-xs font-bold text-zinc-500 hover:border-zinc-500"
              >
                <Plus className="h-3.5 w-3.5" />
                Combo
              </button>
            </div>

            {/* Bento Chromatic Grid */}
            <div className="grid grid-cols-2 gap-2.5">
              {ctrl.presets.map((preset, idx) => {
                const theme = THEME_MAP[preset.category];
                const Icon = theme.icon;
                const mins = Math.floor(preset.durationSec / 60);
                // Make Focus (25m) span 2 columns as visual anchor when not in edit mode
                const isWide = preset.id === 'p-25' && !ctrl.editMode;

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
                    className={`group relative cursor-pointer overflow-hidden rounded-[24px] p-3.5 transition-all active:scale-[0.96] ${
                      theme.bg
                    } ${theme.text} ${isWide ? 'col-span-2 flex items-center justify-between' : ''}`}
                  >
                    <div className={isWide ? 'flex items-center gap-3' : ''}>
                      <div className="flex items-center justify-between">
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-2xl ${theme.badge} shadow-sm`}
                        >
                          <Icon className="h-4 w-4" />
                        </span>
                        {!isWide && (
                          <span className="text-[10px] font-bold uppercase tracking-wider opacity-60">
                            {preset.category}
                          </span>
                        )}
                      </div>

                      <div className={isWide ? '' : 'mt-3'}>
                        <div className="flex items-baseline gap-1">
                          <span className="text-3xl font-extrabold leading-none tabular-nums">
                            {mins >= 1 ? mins : preset.durationSec}
                          </span>
                          <span className="text-xs font-bold opacity-70">
                            {mins >= 1 ? 'min' : 'sec'}
                          </span>
                        </div>
                        <p className="mt-0.5 truncate text-xs font-bold opacity-85">
                          {preset.label}
                        </p>
                      </div>
                    </div>

                    {isWide && (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/70 shadow-sm">
                        <Play className="h-4 w-4 fill-current" />
                      </div>
                    )}

                    {ctrl.editMode && (
                      <div
                        className="mt-2.5 flex items-center justify-between border-t border-black/10 pt-2"
                        onClick={(e) => e.stopPropagation()}
                      >
                        <div className="flex gap-1">
                          <button
                            onClick={() => ctrl.movePreset(idx, -1)}
                            className="rounded-lg bg-white/70 p-1"
                          >
                            <ChevronLeft className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => ctrl.movePreset(idx, 1)}
                            className="rounded-lg bg-white/70 p-1"
                          >
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        </div>
                        <button
                          onClick={() => setSheet({ type: 'preset', editing: preset })}
                          className="rounded-lg bg-white/80 px-2 py-0.5 text-[10px] font-bold"
                        >
                          Edit
                        </button>
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Add Tile */}
              <button
                onClick={() => setSheet({ type: 'preset' })}
                className="flex flex-col items-center justify-center rounded-[24px] border-2 border-dashed border-zinc-300 bg-white/50 p-4 text-zinc-500 hover:bg-white transition"
              >
                <Plus className="h-6 w-6" />
                <span className="mt-1 text-xs font-bold">New Tile</span>
              </button>
            </div>
          </div>
        ) : (
          /* VIEW 2: LIQUID-FILL CHROMATIC CARDS */
          <div className="space-y-3">
            {ctrl.runningTimers.length === 0 ? (
              <div className="mt-10 rounded-[28px] bg-white p-8 text-center shadow-sm">
                <p className="text-sm font-bold text-zinc-500">All clear — no timers running</p>
                <button
                  onClick={() => setView('set')}
                  className="mt-3 rounded-full bg-zinc-900 px-5 py-2.5 text-xs font-bold text-white"
                >
                  Pick a Color Block
                </button>
              </div>
            ) : (
              ctrl.runningTimers.map((timer) => {
                const theme = THEME_MAP[timer.category];
                const Icon = theme.icon;
                const pct =
                  timer.totalSec > 0
                    ? Math.min(100, Math.max(0, (timer.remainingSec / timer.totalSec) * 100))
                    : 0;

                return (
                  <div
                    key={timer.id}
                    className={`relative overflow-hidden rounded-[26px] p-4 shadow-sm ${theme.cardLight} ${theme.text}`}
                  >
                    {/* Liquid Progress Fill */}
                    <div
                      className={`absolute inset-y-0 left-0 transition-all duration-500 ${theme.fill}`}
                      style={{ width: `${pct}%` }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2">
                          <span
                            className={`inline-flex h-6 w-6 items-center justify-center rounded-xl ${theme.badge}`}
                          >
                            <Icon className="h-3.5 w-3.5" />
                          </span>
                          <span className="truncate text-xs font-bold">{timer.label}</span>
                          <span className="rounded-full bg-white/60 px-2 py-0.5 text-[10px] font-bold">
                            {formatDurationCompact(timer.totalSec)}
                          </span>
                        </div>

                        <div className="mt-2 flex items-baseline gap-2">
                          <span className="text-[34px] font-extrabold leading-none tabular-nums">
                            {formatClock(timer.remainingSec)}
                          </span>
                          <span className="text-[11px] font-bold opacity-70">
                            {Math.round(pct)}%
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5">
                        <button
                          onClick={() => ctrl.togglePause(timer.id)}
                          className="flex h-11 w-11 items-center justify-center rounded-full bg-white text-zinc-900 shadow-sm active:scale-90 transition"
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
                          className="flex h-9 w-9 items-center justify-center rounded-full bg-white/75 text-zinc-700 hover:bg-white"
                          title="Reset"
                        >
                          <RotateCcw className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => ctrl.removeTimer(timer.id)}
                          className="flex h-9 w-7 items-center justify-center rounded-full text-zinc-600/70 hover:text-rose-600"
                          title="Stop"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        )}
      </div>

      {/* Floating Pill Dock */}
      <div className="pointer-events-none absolute bottom-3 left-0 right-0 z-20 flex justify-center px-6">
        <div className="pointer-events-auto flex w-full items-center rounded-full bg-zinc-900 p-1.5 shadow-xl">
          <button
            onClick={() => setView('set')}
            className={`flex-1 rounded-full py-2 text-xs font-bold transition ${
              view === 'set' ? 'bg-white text-zinc-900' : 'text-zinc-400 hover:text-white'
            }`}
          >
            Set Timer
          </button>
          <button
            onClick={() => setView('running')}
            className={`flex flex-1 items-center justify-center gap-1.5 rounded-full py-2 text-xs font-bold transition ${
              view === 'running' ? 'bg-white text-zinc-900' : 'text-zinc-400 hover:text-white'
            }`}
          >
            <span>Running</span>
            <span
              className={`rounded-full px-1.5 py-0.5 text-[10px] tabular-nums ${
                view === 'running'
                  ? 'bg-orange-500 text-white'
                  : 'bg-zinc-700 text-zinc-200'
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
