import React, { useState } from 'react';
import { X, Plus, Play, Layers, Trash2 } from 'lucide-react';
import { PresetCategory, TimerPreset, formatDurationCompact } from '../types/timex';

export type SheetMode =
  | { type: 'closed' }
  | { type: 'custom' }
  | { type: 'preset'; editing?: TimerPreset }
  | { type: 'combo' };

interface InPhoneSheetsProps {
  mode: SheetMode;
  onClose: () => void;
  dark?: boolean;
  presets: TimerPreset[];
  onStartCustom: (sec: number, label?: string, category?: PresetCategory) => void;
  onAddPreset: (label: string, sec: number, category: PresetCategory) => void;
  onUpdatePreset: (id: string, label: string, sec: number, category: PresetCategory) => void;
  onDeletePreset: (id: string) => void;
  onAddCombo: (
    name: string,
    items: { label: string; durationSec: number; category: PresetCategory }[]
  ) => void;
}

const CATEGORIES: { id: PresetCategory; label: string; dot: string }[] = [
  { id: 'sprint', label: 'Sprint', dot: 'bg-orange-500' },
  { id: 'focus', label: 'Focus', dot: 'bg-indigo-500' },
  { id: 'kitchen', label: 'Kitchen', dot: 'bg-emerald-500' },
  { id: 'rest', label: 'Rest', dot: 'bg-amber-500' },
  { id: 'deep', label: 'Deep', dot: 'bg-purple-500' },
];

export const InPhoneSheets: React.FC<InPhoneSheetsProps> = ({
  mode,
  onClose,
  dark = false,
  presets,
  onStartCustom,
  onAddPreset,
  onUpdatePreset,
  onDeletePreset,
  onAddCombo,
}) => {
  if (mode.type === 'closed') return null;

  return (
    <div className="absolute inset-0 z-40 flex items-end bg-black/45 backdrop-blur-[2px]">
      <div
        className={`w-full rounded-t-[28px] p-5 pb-6 shadow-2xl transition-all ${
          dark
            ? 'bg-zinc-900 text-white border-t border-white/10'
            : 'bg-white text-zinc-900 border-t border-zinc-200'
        }`}
      >
        {mode.type === 'custom' && (
          <CustomTimerForm dark={dark} onClose={onClose} onStart={onStartCustom} />
        )}
        {mode.type === 'preset' && (
          <PresetEditorForm
            dark={dark}
            editing={mode.editing}
            onClose={onClose}
            onSave={(label, sec, cat) => {
              if (mode.editing) {
                onUpdatePreset(mode.editing.id, label, sec, cat);
              } else {
                onAddPreset(label, sec, cat);
              }
              onClose();
            }}
            onDelete={
              mode.editing
                ? () => {
                    onDeletePreset(mode.editing!.id);
                    onClose();
                  }
                : undefined
            }
          />
        )}
        {mode.type === 'combo' && (
          <ComboBuilderForm
            dark={dark}
            presets={presets}
            onClose={onClose}
            onSave={(name, items) => {
              onAddCombo(name, items);
              onClose();
            }}
          />
        )}
      </div>
    </div>
  );
};

const CustomTimerForm: React.FC<{
  dark: boolean;
  onClose: () => void;
  onStart: (sec: number, label?: string, cat?: PresetCategory) => void;
}> = ({ dark, onClose, onStart }) => {
  const [minutes, setMinutes] = useState(7);
  const [seconds, setSeconds] = useState(0);
  const [label, setLabel] = useState('');

  const totalSec = Math.max(5, minutes * 60 + seconds);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <p className={`text-[10px] font-bold uppercase tracking-widest ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            One-Off Launch
          </p>
          <h4 className="text-base font-bold">Custom Timer</h4>
        </div>
        <button
          onClick={onClose}
          className={`rounded-full p-1.5 ${dark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'}`}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {/* Min / Sec steppers */}
      <div className="grid grid-cols-2 gap-3">
        <div className={`rounded-2xl p-3 text-center ${dark ? 'bg-zinc-800/80' : 'bg-zinc-100'}`}>
          <span className={`text-[10px] font-semibold uppercase ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            Minutes
          </span>
          <div className="mt-1 flex items-center justify-between">
            <button
              onClick={() => setMinutes((m) => Math.max(0, m - 1))}
              className={`h-8 w-8 rounded-xl font-bold ${dark ? 'bg-zinc-700 hover:bg-zinc-600' : 'bg-white shadow-sm'}`}
            >
              −
            </button>
            <span className="text-2xl font-bold tabular-nums">{String(minutes).padStart(2, '0')}</span>
            <button
              onClick={() => setMinutes((m) => Math.min(180, m + 1))}
              className={`h-8 w-8 rounded-xl font-bold ${dark ? 'bg-zinc-700 hover:bg-zinc-600' : 'bg-white shadow-sm'}`}
            >
              +
            </button>
          </div>
        </div>

        <div className={`rounded-2xl p-3 text-center ${dark ? 'bg-zinc-800/80' : 'bg-zinc-100'}`}>
          <span className={`text-[10px] font-semibold uppercase ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
            Seconds
          </span>
          <div className="mt-1 flex items-center justify-between">
            <button
              onClick={() => setSeconds((s) => (s - 15 < 0 ? 45 : s - 15))}
              className={`h-8 w-8 rounded-xl font-bold ${dark ? 'bg-zinc-700 hover:bg-zinc-600' : 'bg-white shadow-sm'}`}
            >
              −
            </button>
            <span className="text-2xl font-bold tabular-nums">{String(seconds).padStart(2, '0')}</span>
            <button
              onClick={() => setSeconds((s) => (s + 15 >= 60 ? 0 : s + 15))}
              className={`h-8 w-8 rounded-xl font-bold ${dark ? 'bg-zinc-700 hover:bg-zinc-600' : 'bg-white shadow-sm'}`}
            >
              +
            </button>
          </div>
        </div>
      </div>

      {/* Quick chips */}
      <div className="flex flex-wrap gap-1.5">
        {[
          { l: '90s', m: 1, s: 30 },
          { l: '7m', m: 7, s: 0 },
          { l: '12m', m: 12, s: 0 },
          { l: '35m', m: 35, s: 0 },
          { l: '90m', m: 90, s: 0 },
        ].map((q) => (
          <button
            key={q.l}
            onClick={() => {
              setMinutes(q.m);
              setSeconds(q.s);
            }}
            className={`rounded-full px-3 py-1 text-xs font-semibold ${
              dark ? 'bg-zinc-800 text-zinc-200 hover:bg-zinc-700' : 'bg-zinc-100 text-zinc-700 hover:bg-zinc-200'
            }`}
          >
            {q.l}
          </button>
        ))}
      </div>

      <input
        type="text"
        value={label}
        onChange={(e) => setLabel(e.target.value)}
        placeholder="Optional label (e.g. Boil Eggs)"
        className={`w-full rounded-xl px-3.5 py-2.5 text-sm outline-none ${
          dark
            ? 'bg-zinc-800 text-white placeholder:text-zinc-500 border border-zinc-700'
            : 'bg-zinc-50 text-zinc-900 placeholder:text-zinc-400 border border-zinc-200'
        }`}
      />

      <button
        onClick={() => {
          onStart(totalSec, label, 'focus');
          onClose();
        }}
        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 py-3 text-sm font-bold text-white shadow-lg shadow-indigo-600/25 active:scale-[0.98]"
      >
        <Play className="h-4 w-4 fill-current" />
        Start {formatDurationCompact(totalSec)} Timer
      </button>
    </div>
  );
};

const PresetEditorForm: React.FC<{
  dark: boolean;
  editing?: TimerPreset;
  onClose: () => void;
  onSave: (label: string, sec: number, cat: PresetCategory) => void;
  onDelete?: () => void;
}> = ({ dark, editing, onClose, onSave, onDelete }) => {
  const [label, setLabel] = useState(editing?.label ?? '');
  const [minutes, setMinutes] = useState(editing ? Math.floor(editing.durationSec / 60) : 12);
  const [category, setCategory] = useState<PresetCategory>(editing?.category ?? 'focus');

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <h4 className="text-base font-bold">{editing ? 'Edit Preset' : 'New Preset'}</h4>
        <button
          onClick={onClose}
          className={`rounded-full p-1.5 ${dark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'}`}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div>
        <label className={`text-[11px] font-semibold ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
          Preset Name
        </label>
        <input
          type="text"
          value={label}
          onChange={(e) => setLabel(e.target.value)}
          placeholder="e.g. Espresso, Sprint, Stretch"
          className={`mt-1 w-full rounded-xl px-3 py-2 text-sm outline-none ${
            dark
              ? 'bg-zinc-800 text-white border border-zinc-700'
              : 'bg-zinc-50 text-zinc-900 border border-zinc-200'
          }`}
        />
      </div>

      <div>
        <label className={`text-[11px] font-semibold ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
          Duration (minutes)
        </label>
        <div className="mt-1 flex items-center gap-3">
          <input
            type="range"
            min={1}
            max={90}
            value={Math.max(1, minutes)}
            onChange={(e) => setMinutes(Number(e.target.value))}
            className="flex-1 accent-indigo-600"
          />
          <span className="w-14 text-right text-lg font-bold tabular-nums">{minutes}m</span>
        </div>
      </div>

      <div>
        <label className={`text-[11px] font-semibold ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
          Visual Category
        </label>
        <div className="mt-1.5 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <button
              key={c.id}
              onClick={() => setCategory(c.id)}
              className={`flex items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold border transition ${
                category === c.id
                  ? dark
                    ? 'border-white bg-white/10 text-white'
                    : 'border-zinc-900 bg-zinc-900 text-white'
                  : dark
                  ? 'border-zinc-700 text-zinc-400'
                  : 'border-zinc-200 text-zinc-600'
              }`}
            >
              <span className={`h-2 w-2 rounded-full ${c.dot}`} />
              {c.label}
            </button>
          ))}
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        {onDelete && (
          <button
            onClick={onDelete}
            className="flex items-center justify-center rounded-2xl bg-rose-500/15 px-3.5 py-3 text-rose-500 hover:bg-rose-500/25"
            title="Delete Preset"
          >
            <Trash2 className="h-4 w-4" />
          </button>
        )}
        <button
          onClick={() => onSave(label, Math.max(1, minutes) * 60, category)}
          className={`flex-1 rounded-2xl py-3 text-sm font-bold ${
            dark ? 'bg-white text-zinc-900' : 'bg-zinc-900 text-white'
          }`}
        >
          {editing ? 'Save Changes' : 'Add to Grid'}
        </button>
      </div>
    </div>
  );
};

const ComboBuilderForm: React.FC<{
  dark: boolean;
  presets: TimerPreset[];
  onClose: () => void;
  onSave: (name: string, items: { label: string; durationSec: number; category: PresetCategory }[]) => void;
}> = ({ dark, presets, onClose, onSave }) => {
  const [name, setName] = useState('Morning Routine');
  const [selectedIds, setSelectedIds] = useState<string[]>(
    presets.slice(0, 2).map((p) => p.id)
  );

  const toggle = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const selectedPresets = presets.filter((p) => selectedIds.includes(p.id));

  return (
    <div className="space-y-3.5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Layers className="h-4 w-4 text-indigo-500" />
          <h4 className="text-base font-bold">Create Combination</h4>
        </div>
        <button
          onClick={onClose}
          className={`rounded-full p-1.5 ${dark ? 'bg-zinc-800 text-zinc-300' : 'bg-zinc-100 text-zinc-600'}`}
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Combo Name (e.g. Pomodoro Stack)"
        className={`w-full rounded-xl px-3 py-2 text-sm outline-none ${
          dark
            ? 'bg-zinc-800 text-white border border-zinc-700'
            : 'bg-zinc-50 text-zinc-900 border border-zinc-200'
        }`}
      />

      <div>
        <p className={`mb-1.5 text-[11px] font-semibold ${dark ? 'text-zinc-400' : 'text-zinc-500'}`}>
          Select Timers to Launch Together ({selectedPresets.length})
        </p>
        <div className="max-h-36 overflow-y-auto grid grid-cols-2 gap-1.5 pr-1">
          {presets.map((p) => {
            const active = selectedIds.includes(p.id);
            return (
              <button
                key={p.id}
                onClick={() => toggle(p.id)}
                className={`flex items-center justify-between rounded-xl px-2.5 py-2 text-left text-xs font-medium border transition ${
                  active
                    ? 'border-indigo-500 bg-indigo-500/15 text-indigo-500 font-semibold'
                    : dark
                    ? 'border-zinc-800 bg-zinc-800/50 text-zinc-300'
                    : 'border-zinc-200 bg-zinc-50 text-zinc-700'
                }`}
              >
                <span className="truncate">{p.label}</span>
                <span className="ml-1 shrink-0 tabular-nums opacity-75">
                  {formatDurationCompact(p.durationSec)}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      <button
        disabled={selectedPresets.length === 0}
        onClick={() =>
          onSave(
            name,
            selectedPresets.map((p) => ({
              label: p.label,
              durationSec: p.durationSec,
              category: p.category,
            }))
          )
        }
        className="flex w-full items-center justify-center gap-1.5 rounded-2xl bg-indigo-600 py-3 text-sm font-bold text-white disabled:opacity-40"
      >
        <Plus className="h-4 w-4" />
        Save Combo ({selectedPresets.length})
      </button>
    </div>
  );
};
