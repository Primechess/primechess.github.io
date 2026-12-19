import { useEffect, useState } from 'react';
import {
  ArrowDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from 'lucide-react';
import { FEATURED_LINES } from '../data/featuredLines';
import { ChessBoard } from './ChessBoard';
import { INSTAGRAM_URL, YOUTUBE_URL } from './Navbar';

export function HeroSection() {
  const [lineIndex, setLineIndex] = useState(0);
  const [stepIndex, setStepIndex] = useState(1);
  const [autoPlay, setAutoPlay] = useState(() => {
    if (typeof window === 'undefined') {
      return false;
    }
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [hoverPaused, setHoverPaused] = useState(false);

  const activeLine = FEATURED_LINES[lineIndex];
  const currentStep = activeLine.steps[stepIndex];
  const isFirst = stepIndex === 0;
  const isLast = stepIndex === activeLine.steps.length - 1;
  const isActivelyPlaying = autoPlay && !hoverPaused;

  useEffect(() => {
    if (!isActivelyPlaying) {
      return;
    }
    const timer = window.setInterval(() => {
      setStepIndex((prev) =>
        prev >= activeLine.steps.length - 1 ? 0 : prev + 1
      );
    }, 2600);
    return () => window.clearInterval(timer);
  }, [isActivelyPlaying, activeLine.steps.length]);

  function selectLine(index: number) {
    setLineIndex(index);
    setStepIndex(1);
  }

  function handleStepSelect(index: number) {
    setAutoPlay(false);
    setStepIndex(index);
  }

  function handlePrev() {
    setAutoPlay(false);
    setStepIndex((prev) => Math.max(0, prev - 1));
  }

  function handleNext() {
    setAutoPlay(false);
    setStepIndex((prev) => Math.min(activeLine.steps.length - 1, prev + 1));
  }

  const animateKey = `${activeLine.id}-${stepIndex}`;
  const movedPiece = currentStep.arrow
    ? { from: currentStep.arrow.from, to: currentStep.arrow.to }
    : undefined;

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/[0.07] bg-[#08090B]"
    >
      {/* Subtle overhead ambient studio light dome */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px] bg-[radial-gradient(65%_55%_at_50%_0%,rgba(255,255,255,0.045),transparent_72%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 pt-8 pb-12 sm:px-8 lg:pt-10 lg:pb-16">
        {/* Top Asymmetric Editorial Masthead */}
        <div className="grid grid-cols-1 gap-6 pb-8 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-9">
          <div className="lg:col-span-7">
            <p className="animate-pc-fade-up mb-3 text-xs font-medium tracking-wide text-[#26C2A3]">
              @Prim.echess · 3 chess Shorts daily
            </p>
            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.35rem)] font-bold leading-[0.98] tracking-[-0.04em] text-[#F5F6F8]">
              <span className="block overflow-hidden pb-1">
                <span
                  className="animate-pc-curtain block"
                  style={{ animationDelay: '40ms' }}
                >
                  Daily chess traps,
                </span>
              </span>
              <span className="block overflow-hidden pb-1">
                <span
                  className="animate-pc-curtain block text-[#8F98A8]"
                  style={{ animationDelay: '130ms' }}
                >
                  in $3 PDF sheets.
                </span>
              </span>
            </h1>
          </div>

          <div
            className="animate-pc-fade-up flex flex-col items-start lg:col-span-5 lg:items-end lg:text-right"
            style={{ animationDelay: '200ms' }}
          >
            <p className="max-w-sm text-sm leading-relaxed text-[#8F98A8] sm:text-base">
              Opening traps, gambits, and What-If GM clashes from YouTube and
              Instagram — distilled for 5-minute study.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-6">
              <div className="flex items-center gap-4 text-xs font-medium text-[#8F98A8]">
                <a
                  href={YOUTUBE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F6F8]"
                >
                  YouTube
                </a>
                <span aria-hidden="true" className="text-white/15">
                  /
                </span>
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition-colors hover:text-[#F5F6F8]"
                >
                  Instagram
                </a>
              </div>
              <a
                href="#packs"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#26C2A3] px-6 py-2.5 text-sm font-semibold text-[#061311] whitespace-nowrap shadow-[0_12px_28px_-10px_rgba(38,194,163,0.48),inset_0_1px_0_0_rgba(255,255,255,0.38)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#34d4b4] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
              >
                Open $3 Vault
                <ArrowDown
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Full-Width Polished Rounded Chess Theater */}
        <div
          onMouseEnter={() => setHoverPaused(true)}
          onMouseLeave={() => setHoverPaused(false)}
          className="animate-pc-fade-up overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-b from-[#131720] to-[#0D1016] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.08)]"
          style={{ animationDelay: '260ms' }}
        >
          {/* Theater Header Bar: Rounded Segmented Selector + Pill Playback Controls */}
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.07] px-4 py-3 sm:px-6">
            <div
              role="tablist"
              aria-label="Featured chess Shorts lines"
              className="inline-flex max-w-full items-center gap-1 overflow-x-auto rounded-full border border-white/[0.07] bg-[#0A0D13] p-1"
            >
              {FEATURED_LINES.map((line, index) => {
                const selected = index === lineIndex;
                return (
                  <button
                    key={line.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    onClick={() => selectLine(index)}
                    className={`relative whitespace-nowrap shrink-0 rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-200 sm:px-4 sm:text-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3] ${
                      selected
                        ? 'bg-[#1D2432] text-[#F5F6F8] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.12)]'
                        : 'text-[#8B929E] hover:text-[#E2E8F0]'
                    }`}
                  >
                    <span
                      className={`mr-1.5 font-mono text-[11px] tabular-nums ${
                        selected ? 'text-[#26C2A3]' : 'text-[#5A6270]'
                      }`}
                    >
                      0{index + 1}
                    </span>
                    {line.shortTitle}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => setAutoPlay((prev) => !prev)}
                aria-label={
                  autoPlay ? 'Pause move playback' : 'Play trap sequence'
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 text-xs font-medium text-[#CBD5E1] whitespace-nowrap transition-colors hover:border-white/25 hover:bg-white/[0.07] hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
              >
                {autoPlay ? (
                  <>
                    <Pause className="h-3 w-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Pause</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3 w-3" aria-hidden="true" />
                    <span className="hidden sm:inline">Play</span>
                  </>
                )}
              </button>
              <button
                type="button"
                onClick={handlePrev}
                disabled={isFirst}
                aria-label="Previous move"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.03] text-[#F5F6F8] transition-colors hover:border-white/25 hover:bg-white/[0.07] disabled:cursor-not-allowed disabled:opacity-30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                disabled={isLast}
                aria-label="Next move"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#26C2A3] text-[#061311] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35)] transition-colors hover:bg-[#34d4b4] disabled:cursor-not-allowed disabled:opacity-35 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Theater Split Stage: Rounded Board Well (Left) + Rounded Interactive Move List (Right) */}
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Board Surface */}
            <div className="flex items-center justify-center border-b border-white/[0.07] bg-[#0A0C11] p-5 sm:p-7 lg:col-span-5 lg:border-r lg:border-b-0">
              <div className="aspect-square w-full max-w-[376px] overflow-hidden rounded-[20px] ring-1 ring-white/[0.12] shadow-[0_18px_40px_-14px_rgba(0,0,0,0.85)]">
                <ChessBoard
                  fen={currentStep.fen}
                  flipped={activeLine.flipped}
                  highlightSquares={currentStep.highlightSquares}
                  arrow={currentStep.arrow}
                  badge={currentStep.badge}
                  showCoordinates
                  animateKey={animateKey}
                  movedPiece={movedPiece}
                  label={`${activeLine.shortTitle} after ${currentStep.moveLabel}`}
                />
              </div>
            </div>

            {/* Right Interactive Notation Rail */}
            <div className="flex flex-col justify-between lg:col-span-7">
              <div
                role="list"
                aria-label="Move-by-move sequence"
                className="space-y-1.5 p-3 sm:p-4"
              >
                {activeLine.steps.map((step, idx) => {
                  const isActive = idx === stepIndex;
                  const isBlunder = step.badge?.annotation === 'blunder';
                  const isBrilliant =
                    step.badge?.annotation === 'brilliant' ||
                    step.badge?.annotation === 'mate';

                  return (
                    <button
                      key={`${activeLine.id}-${step.moveLabel}`}
                      type="button"
                      role="listitem"
                      aria-current={isActive ? 'step' : undefined}
                      onClick={() => handleStepSelect(idx)}
                      className={`group relative block w-full overflow-hidden rounded-2xl px-4 py-3 text-left transition-all duration-200 sm:px-5 sm:py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3] ${
                        isActive
                          ? 'bg-[#171D29] ring-1 ring-white/[0.1] shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65),inset_0_1px_0_0_rgba(255,255,255,0.06)]'
                          : 'hover:bg-white/[0.035]'
                      }`}
                    >
                      <div className="flex items-baseline justify-between gap-4">
                        <div className="flex items-baseline gap-3.5">
                          <span className="font-mono text-xs tabular-nums text-[#5F6878]">
                            0{idx + 1}
                          </span>
                          <span
                            className={`font-mono text-sm font-semibold tabular-nums transition-colors sm:text-base ${
                              isActive
                                ? isBlunder
                                  ? 'text-[#E05252]'
                                  : 'text-[#26C2A3]'
                                : 'text-[#CBD5E1] group-hover:text-[#F5F6F8]'
                            }`}
                          >
                            {step.moveLabel}
                          </span>
                        </div>
                        <span className="text-xs text-[#737D8E]">
                          {isBlunder
                            ? 'Blunder'
                            : isBrilliant
                              ? step.badge?.annotation === 'mate'
                                ? 'Checkmate'
                                : 'Brilliant'
                              : idx === 0
                                ? 'Setup'
                                : 'Forcing'}
                        </span>
                      </div>

                      <p
                        className={`mt-1 pl-7 text-sm leading-relaxed transition-colors duration-200 ${
                          isActive
                            ? 'text-[#E2E8F0]'
                            : 'text-[#737D8E] group-hover:text-[#A0A8B8]'
                        }`}
                      >
                        {step.caption}
                      </p>

                      {/* Smooth rounded cadence progress bar along bottom edge */}
                      {isActive && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-4 bottom-0 h-[2px] overflow-hidden rounded-full bg-white/[0.06]"
                        >
                          <span
                            key={`rail-${animateKey}-${isActivelyPlaying}`}
                            className={`block h-full rounded-full bg-[#26C2A3] ${
                              isActivelyPlaying ? 'animate-pc-cadence' : ''
                            }`}
                          />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center justify-between border-t border-white/[0.07] bg-[#0A0D13]/70 px-5 py-3 text-xs text-[#8F98A8] sm:px-6">
                <span>{activeLine.categoryLabel}</span>
                <span className="font-mono tabular-nums text-[#CBD5E1]">
                  Step {stepIndex + 1} / {activeLine.steps.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
