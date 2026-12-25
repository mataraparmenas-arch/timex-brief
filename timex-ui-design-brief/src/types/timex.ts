export type PresetCategory = 'sprint' | 'focus' | 'kitchen' | 'deep' | 'rest';

export interface TimerPreset {
  id: string;
  label: string;
  durationSec: number;
  category: PresetCategory;
}

export interface TimerCombo {
  id: string;
  name: string;
  items: { label: string; durationSec: number; category: PresetCategory }[];
}

export interface RunningTimer {
  id: string;
  label: string;
  totalSec: number;
  remainingSec: number;
  isRunning: boolean;
  category: PresetCategory;
  startedAt: number;
}

export type ActiveView = 'set' | 'running';

export interface ConceptMeta {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  philosophy: string;
  highlights: string[];
  accentColor: string;
}

export const INITIAL_PRESETS: TimerPreset[] = [
  { id: 'p-1', label: 'Quick Check', durationSec: 60, category: 'sprint' },
  { id: 'p-3', label: 'Tea Steep', durationSec: 180, category: 'kitchen' },
  { id: 'p-5', label: 'Break', durationSec: 300, category: 'rest' },
  { id: 'p-10', label: 'Cooking', durationSec: 600, category: 'kitchen' },
  { id: 'p-15', label: 'Standup', durationSec: 900, category: 'sprint' },
  { id: 'p-20', label: 'Power Nap', durationSec: 1200, category: 'rest' },
  { id: 'p-25', label: 'Focus', durationSec: 1500, category: 'focus' },
  { id: 'p-30', label: 'Workout', durationSec: 1800, category: 'deep' },
  { id: 'p-45', label: 'Study Block', durationSec: 2700, category: 'focus' },
  { id: 'p-60', label: 'Deep Work', durationSec: 3600, category: 'deep' },
];

export const INITIAL_COMBOS: TimerCombo[] = [
  {
    id: 'c-1',
    name: 'Pomodoro Pair',
    items: [
      { label: 'Focus Session', durationSec: 1500, category: 'focus' },
      { label: 'Short Break', durationSec: 300, category: 'rest' },
    ],
  },
  {
    id: 'c-2',
    name: 'Kitchen Prep',
    items: [
      { label: 'Pasta Boil', durationSec: 600, category: 'kitchen' },
      { label: 'Sauce Simmer', durationSec: 180, category: 'kitchen' },
    ],
  },
];

export const INITIAL_RUNNING_TIMERS: RunningTimer[] = [
  {
    id: 'r-1',
    label: 'Focus session',
    totalSec: 1500,
    remainingSec: 1122, // 18:42
    isRunning: true,
    category: 'focus',
    startedAt: 1,
  },
  {
    id: 'r-2',
    label: 'Cooking',
    totalSec: 600,
    remainingSec: 255, // 04:15
    isRunning: true,
    category: 'kitchen',
    startedAt: 2,
  },
  {
    id: 'r-3',
    label: 'Break',
    totalSec: 300,
    remainingSec: 150, // 02:30
    isRunning: true,
    category: 'rest',
    startedAt: 3,
  },
];

export const CONCEPTS_META: ConceptMeta[] = [
  {
    id: 'remote',
    number: '01',
    name: 'Hardware Remote',
    subtitle: 'Tactile Physical Keypad & LED Instrument Strips',
    philosophy:
      'Inspired by Braun & Teenage Engineering hardware. Every preset behaves like an anodized physical keycap with recessed LED feedback, paired with segmented VU-style countdown strips.',
    highlights: [
      'Sculpted tactile keycaps with press depth',
      'Hardware rocker switch for instant view flip',
      'Segmented LED progress bars & mono numerals',
    ],
    accentColor: '#FF4D00',
  },
  {
    id: 'minimalist',
    number: '02',
    name: 'Swiss Minimalist',
    subtitle: 'Architectural Hairline Grid & Editorial Rows',
    philosophy:
      'Zero visual clutter, zero drop shadows. Relies on Swiss typographic hierarchy, crisp 1px hairlines, and generous whitespace so durations register in milliseconds.',
    highlights: [
      'Edge-to-edge architectural cell grid',
      'Razor-thin horizontal progress tracks',
      'Surgical single-accent underline switcher',
    ],
    accentColor: '#0052FF',
  },
  {
    id: 'chromatic',
    number: '03',
    name: 'Chromatic Blocks',
    subtitle: 'Color-Coded Visual Identity & Liquid-Fill Cards',
    philosophy:
      'Assigns distinct chromatic personalities to sprint, focus, kitchen, rest, and deep work presets—letting muscle memory and peripheral vision identify timers instantly.',
    highlights: [
      'Category-coded bento tiles with expressive icons',
      'Full-card liquid progress fill on active timers',
      'Playful rounded squircles & floating pill dock',
    ],
    accentColor: '#C2410C',
  },
  {
    id: 'rings',
    number: '04',
    name: 'Chrono Rings',
    subtitle: 'Dark OLED Cockpit & Radial Progress Dashboard',
    philosophy:
      'Engineered for low-glare studio and desk stands. Combines miniature dial badges on the launch grid with luminous SVG progress rings in the running dashboard.',
    highlights: [
      'OLED obsidian surface with frosted glass cards',
      'Precision radial SVG rings with remaining %',
      'High-contrast cyan/emerald/amber telemetry',
    ],
    accentColor: '#22D3EE',
  },
  {
    id: 'split',
    number: '05',
    name: 'Thumb-Split Rail',
    subtitle: 'One-Handed Ergonomic Launchpad & Bottom-Up Stack',
    philosophy:
      'Optimized strictly for single-thumb reach. Places high-frequency presets, urgent timers, and a 50/50 split tab capsule in the natural lower arc of the thumb.',
    highlights: [
      'Lower-65% thumb-zone preset paddles',
      'Bottom-up sorted timers (soonest closest to thumb)',
      'Persistent 50/50 ergonomic split capsule',
    ],
    accentColor: '#0D9488',
  },
  {
    id: 'hybrid',
    number: '06',
    name: 'Command Hybrid',
    subtitle: 'Pro-Speed Grid + Live Mini-Monitor & Hero Dashboard',
    philosophy:
      'Bridges both views without breaking separation: Set Timer keeps a live mini-ticker pill at the bottom, while Running Timers pairs a Hero "Next Up" timer with a dense multi-card grid.',
    highlights: [
      'Pinned live mini-monitor while launching presets',
      'Featured "Next Up" Hero card + 2-column grid',
      '+1m quick-boost action on active timers',
    ],
    accentColor: '#6366F1',
  },
];

export function formatDurationCompact(sec: number): string {
  if (sec < 60) return `${sec}s`;
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return rem === 0 ? `${mins}m` : `${mins}m ${rem}s`;
}

export function formatClock(sec: number): string {
  const safe = Math.max(0, Math.floor(sec));
  const hrs = Math.floor(safe / 3600);
  const mins = Math.floor((safe % 3600) / 60);
  const secs = safe % 60;
  const mm = String(mins).padStart(2, '0');
  const ss = String(secs).padStart(2, '0');
  if (hrs > 0) {
    return `${hrs}:${mm}:${ss}`;
  }
  return `${mm}:${ss}`;
}
