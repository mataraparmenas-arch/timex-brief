import { useCallback, useEffect, useState } from 'react';
import {
  INITIAL_COMBOS,
  INITIAL_PRESETS,
  INITIAL_RUNNING_TIMERS,
  PresetCategory,
  RunningTimer,
  TimerCombo,
  TimerPreset,
  formatDurationCompact,
} from '../types/timex';

export interface TimexController {
  presets: TimerPreset[];
  combos: TimerCombo[];
  runningTimers: RunningTimer[];
  lastLaunchedLabel: string | null;
  editMode: boolean;
  setEditMode: React.Dispatch<React.SetStateAction<boolean>>;
  startPreset: (preset: TimerPreset) => void;
  startCustom: (durationSec: number, label?: string, category?: PresetCategory) => void;
  startCombo: (combo: TimerCombo) => void;
  togglePause: (id: string) => void;
  resetTimer: (id: string) => void;
  removeTimer: (id: string) => void;
  addMinute: (id: string) => void;
  addPreset: (label: string, durationSec: number, category: PresetCategory) => void;
  updatePreset: (id: string, label: string, durationSec: number, category: PresetCategory) => void;
  deletePreset: (id: string) => void;
  movePreset: (index: number, direction: -1 | 1) => void;
  addCombo: (name: string, items: { label: string; durationSec: number; category: PresetCategory }[]) => void;
  deleteCombo: (id: string) => void;
  resetDemoState: () => void;
}

export function useTimexState(liveTick: boolean, resetSignal: number): TimexController {
  const [presets, setPresets] = useState<TimerPreset[]>(() => INITIAL_PRESETS.map((p) => ({ ...p })));
  const [combos, setCombos] = useState<TimerCombo[]>(() => INITIAL_COMBOS.map((c) => ({ ...c })));
  const [runningTimers, setRunningTimers] = useState<RunningTimer[]>(() =>
    INITIAL_RUNNING_TIMERS.map((r) => ({ ...r }))
  );
  const [editMode, setEditMode] = useState(false);
  const [lastLaunchedLabel, setLastLaunchedLabel] = useState<string | null>(null);

  const flashLaunch = useCallback((text: string) => {
    setLastLaunchedLabel(text);
  }, []);

  useEffect(() => {
    if (!lastLaunchedLabel) return;
    const t = setTimeout(() => setLastLaunchedLabel(null), 1800);
    return () => clearTimeout(t);
  }, [lastLaunchedLabel]);

  useEffect(() => {
    if (resetSignal === 0) return;
    setPresets(INITIAL_PRESETS.map((p) => ({ ...p })));
    setCombos(INITIAL_COMBOS.map((c) => ({ ...c })));
    setRunningTimers(INITIAL_RUNNING_TIMERS.map((r) => ({ ...r })));
    setEditMode(false);
  }, [resetSignal]);

  useEffect(() => {
    if (!liveTick) return;
    const interval = setInterval(() => {
      setRunningTimers((prev) =>
        prev.map((timer) => {
          if (!timer.isRunning || timer.remainingSec <= 0) return timer;
          const next = timer.remainingSec - 1;
          return {
            ...timer,
            remainingSec: next,
            isRunning: next > 0 ? timer.isRunning : false,
          };
        })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, [liveTick]);

  const startPreset = useCallback(
    (preset: TimerPreset) => {
      const newTimer: RunningTimer = {
        id: `rt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: preset.label || formatDurationCompact(preset.durationSec),
        totalSec: preset.durationSec,
        remainingSec: preset.durationSec,
        isRunning: true,
        category: preset.category,
        startedAt: Date.now(),
      };
      setRunningTimers((prev) => [newTimer, ...prev]);
      flashLaunch(`Started ${newTimer.label} (${formatDurationCompact(preset.durationSec)})`);
    },
    [flashLaunch]
  );

  const startCustom = useCallback(
    (durationSec: number, label?: string, category: PresetCategory = 'focus') => {
      const safeSec = Math.max(5, durationSec);
      const finalLabel = label?.trim() || `Custom ${formatDurationCompact(safeSec)}`;
      const newTimer: RunningTimer = {
        id: `rt-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        label: finalLabel,
        totalSec: safeSec,
        remainingSec: safeSec,
        isRunning: true,
        category,
        startedAt: Date.now(),
      };
      setRunningTimers((prev) => [newTimer, ...prev]);
      flashLaunch(`Started ${finalLabel}`);
    },
    [flashLaunch]
  );

  const startCombo = useCallback(
    (combo: TimerCombo) => {
      const now = Date.now();
      const spawned: RunningTimer[] = combo.items.map((item, idx) => ({
        id: `rt-${now}-${idx}-${Math.random().toString(36).slice(2, 5)}`,
        label: item.label,
        totalSec: item.durationSec,
        remainingSec: item.durationSec,
        isRunning: true,
        category: item.category,
        startedAt: now + idx,
      }));
      setRunningTimers((prev) => [...spawned, ...prev]);
      flashLaunch(`Launched ${combo.name} (${combo.items.length} timers)`);
    },
    [flashLaunch]
  );

  const togglePause = useCallback((id: string) => {
    setRunningTimers((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t;
        if (t.remainingSec <= 0) {
          return { ...t, remainingSec: t.totalSec, isRunning: true };
        }
        return { ...t, isRunning: !t.isRunning };
      })
    );
  }, []);

  const resetTimer = useCallback((id: string) => {
    setRunningTimers((prev) =>
      prev.map((t) =>
        t.id === id ? { ...t, remainingSec: t.totalSec, isRunning: false } : t
      )
    );
  }, []);

  const removeTimer = useCallback((id: string) => {
    setRunningTimers((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const addMinute = useCallback((id: string) => {
    setRunningTimers((prev) =>
      prev.map((t) =>
        t.id === id
          ? {
              ...t,
              totalSec: Math.max(t.totalSec, t.remainingSec + 60),
              remainingSec: t.remainingSec + 60,
            }
          : t
      )
    );
  }, []);

  const addPreset = useCallback(
    (label: string, durationSec: number, category: PresetCategory) => {
      const newPreset: TimerPreset = {
        id: `p-${Date.now()}`,
        label: label.trim() || formatDurationCompact(durationSec),
        durationSec: Math.max(5, durationSec),
        category,
      };
      setPresets((prev) => [...prev, newPreset]);
    },
    []
  );

  const updatePreset = useCallback(
    (id: string, label: string, durationSec: number, category: PresetCategory) => {
      setPresets((prev) =>
        prev.map((p) =>
          p.id === id
            ? {
                ...p,
                label: label.trim() || formatDurationCompact(durationSec),
                durationSec: Math.max(5, durationSec),
                category,
              }
            : p
        )
      );
    },
    []
  );

  const deletePreset = useCallback((id: string) => {
    setPresets((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const movePreset = useCallback((index: number, direction: -1 | 1) => {
    setPresets((prev) => {
      const target = index + direction;
      if (target < 0 || target >= prev.length) return prev;
      const next = [...prev];
      const temp = next[index];
      next[index] = next[target];
      next[target] = temp;
      return next;
    });
  }, []);

  const addCombo = useCallback(
    (name: string, items: { label: string; durationSec: number; category: PresetCategory }[]) => {
      if (!items.length) return;
      const newCombo: TimerCombo = {
        id: `c-${Date.now()}`,
        name: name.trim() || 'Custom Combo',
        items,
      };
      setCombos((prev) => [...prev, newCombo]);
    },
    []
  );

  const deleteCombo = useCallback((id: string) => {
    setCombos((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const resetDemoState = useCallback(() => {
    setPresets(INITIAL_PRESETS.map((p) => ({ ...p })));
    setCombos(INITIAL_COMBOS.map((c) => ({ ...c })));
    setRunningTimers(INITIAL_RUNNING_TIMERS.map((r) => ({ ...r })));
    setEditMode(false);
  }, []);

  return {
    presets,
    combos,
    runningTimers,
    lastLaunchedLabel,
    editMode,
    setEditMode,
    startPreset,
    startCustom,
    startCombo,
    togglePause,
    resetTimer,
    removeTimer,
    addMinute,
    addPreset,
    updatePreset,
    deletePreset,
    movePreset,
    addCombo,
    deleteCombo,
    resetDemoState,
  };
}
