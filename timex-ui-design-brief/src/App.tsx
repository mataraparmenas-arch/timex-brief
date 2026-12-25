import { useState } from 'react';
import { Timer, Play, Pause, RotateCcw, LayoutGrid, Maximize2 } from 'lucide-react';
import { CONCEPTS_META } from './types/timex';
import { ConceptShowcase } from './components/ConceptShowcase';

export function App() {
  const [viewMode, setViewMode] = useState<'all' | 'focus'>('all');
  const [focusedId, setFocusedId] = useState<string>(CONCEPTS_META[0].id);
  const [liveTick, setLiveTick] = useState<boolean>(true);
  const [globalResetSignal, setGlobalResetSignal] = useState<number>(0);

  const handleSelectConcept = (id: string) => {
    setFocusedId(id);
    if (viewMode === 'all') {
      const el = document.getElementById(`concept-${id}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const visibleConcepts =
    viewMode === 'all'
      ? CONCEPTS_META
      : CONCEPTS_META.filter((c) => c.id === focusedId);

  return (
    <div className="min-h-screen bg-[#F3F4F6] text-zinc-900">
      {/* Sticky Studio Navigation Bar */}
      <header className="sticky top-0 z-50 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          {/* Brand */}
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-zinc-900 text-white shadow-sm">
              <Timer className="h-4 w-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-sm font-extrabold tracking-tight">TimeX</h1>
                <span className="rounded-full bg-zinc-100 px-2 py-0.5 text-[10px] font-bold text-zinc-600">
                  6 Concepts · 12 Interactive Screens
                </span>
              </div>
              <p className="text-[11px] text-zinc-500">
                Set Timer Grid + Running Timers Dashboard
              </p>
            </div>
          </div>

          {/* Concept Quick-Jump / Focus Pills */}
          <nav className="order-3 flex w-full items-center gap-1.5 overflow-x-auto pb-0.5 lg:order-2 lg:w-auto lg:pb-0">
            {CONCEPTS_META.map((c) => {
              const isSelected = focusedId === c.id;
              return (
                <button
                  key={c.id}
                  onClick={() => handleSelectConcept(c.id)}
                  className={`flex shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold transition ${
                    viewMode === 'focus' && isSelected
                      ? 'bg-zinc-900 text-white shadow-sm'
                      : 'bg-zinc-100 text-zinc-600 hover:bg-zinc-200 hover:text-zinc-900'
                  }`}
                >
                  <span
                    className="h-2 w-2 rounded-full"
                    style={{ backgroundColor: c.accentColor }}
                  />
                  <span>
                    {c.number} {c.name.split(' ')[0]}
                  </span>
                </button>
              );
            })}
          </nav>

          {/* Studio Controls */}
          <div className="order-2 flex items-center gap-2 lg:order-3">
            <div className="flex rounded-full bg-zinc-100 p-0.5">
              <button
                onClick={() => setViewMode('all')}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'all' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                <LayoutGrid className="h-3 w-3" />
                All 6
              </button>
              <button
                onClick={() => setViewMode('focus')}
                className={`flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-semibold transition ${
                  viewMode === 'focus' ? 'bg-white text-zinc-900 shadow-2xs' : 'text-zinc-500'
                }`}
              >
                <Maximize2 className="h-3 w-3" />
                Focus
              </button>
            </div>

            <button
              onClick={() => setLiveTick((t) => !t)}
              className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold border transition ${
                liveTick
                  ? 'border-emerald-200 bg-emerald-50 text-emerald-700'
                  : 'border-zinc-200 bg-white text-zinc-600'
              }`}
              title="Toggle live 1s countdown across all mockups"
            >
              {liveTick ? (
                <>
                  <Pause className="h-3 w-3 fill-current" /> Live Tick
                </>
              ) : (
                <>
                  <Play className="h-3 w-3 fill-current" /> Paused
                </>
              )}
            </button>

            <button
              onClick={() => setGlobalResetSignal((s) => s + 1)}
              className="flex items-center gap-1 rounded-full border border-zinc-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50"
              title="Reset all 6 concepts to default presets & timers"
            >
              <RotateCcw className="h-3 w-3" />
            </button>
          </div>
        </div>
      </header>

      {/* Main Canvas */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:py-10">
        {/* Intro & Comparison Strip (shown in All 6 mode) */}
        {viewMode === 'all' && (
          <div className="mb-10 rounded-[28px] border border-zinc-200/80 bg-white p-6 sm:p-8 shadow-2xs">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <span className="inline-block rounded-full bg-zinc-900 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white">
                  Design Exploration Brief
                </span>
                <h2 className="mt-3 text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
                  Six Complete UI Directions for TimeX
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                  Every mockup below is a working prototype showing{' '}
                  <strong className="text-zinc-900">View 1 (Set Timer Grid)</strong> and{' '}
                  <strong className="text-zinc-900">View 2 (Running Timers)</strong> side-by-side.
                  Tap any preset to start a timer, customize or reorder the grid, launch combos, set
                  custom durations, and manage active timers independently.
                </p>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 lg:w-[460px]">
                {CONCEPTS_META.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => handleSelectConcept(c.id)}
                    className="group rounded-2xl border border-zinc-200/80 bg-zinc-50/70 p-3 text-left transition hover:border-zinc-400 hover:bg-white"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-[10px] font-bold text-zinc-400">{c.number}</span>
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: c.accentColor }}
                      />
                    </div>
                    <p className="mt-1 text-xs font-bold text-zinc-900 group-hover:underline">
                      {c.name}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Concepts Stack */}
        <div className="space-y-10">
          {visibleConcepts.map((meta) => (
            <ConceptShowcase
              key={meta.id}
              meta={meta}
              liveTick={liveTick}
              globalResetSignal={globalResetSignal}
            />
          ))}
        </div>
      </main>
    </div>
  );
}

export default App;
