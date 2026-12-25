import React, { useState } from 'react';
import { RefreshCw, CheckCircle2 } from 'lucide-react';
import { ActiveView, ConceptMeta } from '../types/timex';
import { useTimexState } from '../hooks/useTimexState';
import { PhoneFrame } from './PhoneFrame';
import { Concept1Remote } from './concepts/Concept1Remote';
import { Concept2Minimalist } from './concepts/Concept2Minimalist';
import { Concept3VisualGrid } from './concepts/Concept3VisualGrid';
import { Concept4Dashboard } from './concepts/Concept4Dashboard';
import { Concept5SplitNav } from './concepts/Concept5SplitNav';
import { Concept6Hybrid } from './concepts/Concept6Hybrid';

interface ConceptShowcaseProps {
  meta: ConceptMeta;
  liveTick: boolean;
  globalResetSignal: number;
}

export const ConceptShowcase: React.FC<ConceptShowcaseProps> = ({
  meta,
  liveTick,
  globalResetSignal,
}) => {
  const ctrl = useTimexState(liveTick, globalResetSignal);
  const [leftView, setLeftView] = useState<ActiveView>('set');
  const [rightView, setRightView] = useState<ActiveView>('running');

  const isDarkScreen = meta.id === 'rings';
  const screenBg =
    meta.id === 'remote'
      ? 'bg-[#E7E3DA]'
      : meta.id === 'minimalist'
      ? 'bg-white'
      : meta.id === 'chromatic'
      ? 'bg-[#FAF8F5]'
      : meta.id === 'rings'
      ? 'bg-[#07090D]'
      : meta.id === 'split'
      ? 'bg-[#EFF2F5]'
      : 'bg-[#F6F7FB]';

  const renderConceptScreen = (view: ActiveView, setView: (v: ActiveView) => void) => {
    switch (meta.id) {
      case 'remote':
        return <Concept1Remote view={view} setView={setView} ctrl={ctrl} />;
      case 'minimalist':
        return <Concept2Minimalist view={view} setView={setView} ctrl={ctrl} />;
      case 'chromatic':
        return <Concept3VisualGrid view={view} setView={setView} ctrl={ctrl} />;
      case 'rings':
        return <Concept4Dashboard view={view} setView={setView} ctrl={ctrl} />;
      case 'split':
        return <Concept5SplitNav view={view} setView={setView} ctrl={ctrl} />;
      case 'hybrid':
        return <Concept6Hybrid view={view} setView={setView} ctrl={ctrl} />;
      default:
        return null;
    }
  };

  const viewsSwappedOrSame = leftView !== 'set' || rightView !== 'running';

  return (
    <section
      id={`concept-${meta.id}`}
      className="scroll-mt-24 rounded-[32px] border border-zinc-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-[0_8px_30px_rgba(0,0,0,0.03)]"
    >
      {/* Concept Header */}
      <div className="mb-8 flex flex-col gap-6 border-b border-zinc-100 pb-7 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl space-y-2.5">
          <div className="flex items-center gap-3">
            <span
              className="inline-flex h-7 items-center rounded-full px-3 text-xs font-bold text-white"
              style={{ backgroundColor: meta.accentColor }}
            >
              Concept {meta.number}
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-400">
              {meta.subtitle}
            </span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-zinc-900">
            {meta.name}
          </h2>
          <p className="text-sm leading-relaxed text-zinc-600">{meta.philosophy}</p>
        </div>

        {/* Key Highlights */}
        <div className="flex flex-col gap-2 rounded-2xl bg-zinc-50 p-4 border border-zinc-100 lg:min-w-[300px]">
          <span className="text-[10px] font-bold uppercase tracking-widest text-zinc-400">
            Design Highlights
          </span>
          {meta.highlights.map((h) => (
            <div key={h} className="flex items-start gap-2 text-xs font-medium text-zinc-700">
              <CheckCircle2
                className="mt-0.5 h-3.5 w-3.5 shrink-0"
                style={{ color: meta.accentColor }}
              />
              <span>{h}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Hint + Sync Views */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-zinc-500">
          <strong className="text-zinc-800">Interactive Prototype:</strong> Tap any preset on the
          left screen to immediately launch a ticking timer on the right screen.
        </p>
        <div className="flex items-center gap-2">
          {viewsSwappedOrSame && (
            <button
              onClick={() => {
                setLeftView('set');
                setRightView('running');
              }}
              className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 text-xs font-semibold text-zinc-700 hover:bg-zinc-100 transition"
            >
              Restore Side-by-Side Views
            </button>
          )}
          <button
            onClick={ctrl.resetDemoState}
            className="flex items-center gap-1.5 rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-semibold text-zinc-600 hover:bg-zinc-50 transition"
          >
            <RefreshCw className="h-3 w-3" />
            Reset Timers
          </button>
        </div>
      </div>

      {/* Dual Mobile Mockups */}
      <div className="flex flex-col items-center justify-center gap-8 md:flex-row md:items-start lg:gap-14">
        <PhoneFrame
          darkStatus={isDarkScreen}
          screenBgClass={screenBg}
          viewBadge={leftView === 'set' ? 'View 1' : 'View 2'}
          viewTitle={leftView === 'set' ? 'Set Timer (Grid)' : 'Running Timers'}
          accentDotColor={meta.accentColor}
        >
          {renderConceptScreen(leftView, setLeftView)}
        </PhoneFrame>

        <PhoneFrame
          darkStatus={isDarkScreen}
          screenBgClass={screenBg}
          viewBadge={rightView === 'set' ? 'View 1' : 'View 2'}
          viewTitle={rightView === 'set' ? 'Set Timer (Grid)' : 'Running Timers'}
          accentDotColor={meta.accentColor}
        >
          {renderConceptScreen(rightView, setRightView)}
        </PhoneFrame>
      </div>
    </section>
  );
};
