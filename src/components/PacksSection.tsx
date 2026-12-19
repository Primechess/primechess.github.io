import { useMemo, useState } from 'react';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import {
  CATEGORY_LABELS,
  MAX_ACTIVE_PACKS,
  formatPrice,
  getRotationSlotLabel,
  type PackItem,
} from '../utils/packs';
import { ChessBoard } from './ChessBoard';

interface PacksSectionProps {
  packs: PackItem[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
  onSelectPack: (pack: PackItem) => void;
}

export function PacksSection({
  packs,
  loading,
  error,
  onRetry,
  onSelectPack,
}: PacksSectionProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const { ref: sectionRef, visible } = useReveal<HTMLElement>(0.04);

  const visiblePacks = useMemo(
    () => packs.slice(0, MAX_ACTIVE_PACKS),
    [packs]
  );

  const activePack = useMemo(() => {
    if (visiblePacks.length === 0) {
      return null;
    }
    return (
      visiblePacks.find((p) => p.id === hoveredId) ?? visiblePacks[0]
    );
  }, [visiblePacks, hoveredId]);

  const activeSlotLabel = useMemo(() => {
    if (!activePack) {
      return '';
    }
    const idx = visiblePacks.findIndex((p) => p.id === activePack.id);
    return getRotationSlotLabel(Math.max(0, idx), visiblePacks.length);
  }, [activePack, visiblePacks]);

  return (
    <section
      id="packs"
      ref={sectionRef}
      className="border-b border-white/[0.07] bg-[#08090B] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Vault Header */}
        <div
          className={`reveal-item flex flex-col justify-between gap-6 md:flex-row md:items-end ${
            visible ? 'is-visible' : ''
          }`}
        >
          <div>
            <p className="text-xs font-medium tracking-wide text-[#26C2A3]">
              Weekly Rotating Vault · Always 3 PDFs
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.9rem,3.4vw,2.75rem)] font-bold tracking-[-0.035em] text-[#F5F6F8]">
              This Week’s 3 PDF Sheets
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed text-[#8F98A8] md:text-right">
            One new $3 PDF drops every week. When the next sheet arrives, the
            oldest one retires from the vault.
          </p>
        </div>

        {/* Vault Body: 3 Weekly Rounded Rows + Live Animated Tactical Stage */}
        {loading ? (
          <div
            className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12"
            aria-label="Loading weekly PDF guides"
          >
            <div className="space-y-3 lg:col-span-7">
              {[0, 1, 2].map((slot) => (
                <div
                  key={slot}
                  className="h-36 animate-pulse rounded-2xl border border-white/[0.06] bg-white/[0.025]"
                />
              ))}
            </div>
            <div className="hidden h-[480px] animate-pulse rounded-[28px] border border-white/[0.08] bg-[#0E1116] lg:col-span-5 lg:block" />
          </div>
        ) : error ? (
          <div className="mt-10 rounded-3xl border border-white/[0.09] bg-[#0F131B] p-10 text-center">
            <p className="text-sm font-medium text-[#F5F6F8]">
              Could not load the weekly PDF vault.
            </p>
            <p className="mt-1 text-xs text-[#8B929E]">{error}</p>
            <button
              type="button"
              onClick={onRetry}
              className="mt-5 inline-flex min-h-[42px] items-center rounded-full bg-[#26C2A3] px-5 py-2 text-xs font-semibold text-[#061311] transition-colors hover:bg-[#34d4b4]"
            >
              Try again
            </button>
          </div>
        ) : visiblePacks.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-white/[0.08] bg-[#0F131B] p-12 text-center">
            <p className="text-sm font-medium text-[#F5F6F8]">
              No weekly PDFs published yet.
            </p>
            <p className="mt-1 text-xs text-[#8B929E]">
              Check back for this week’s three $3 study sheets.
            </p>
          </div>
        ) : (
          <div className="mt-10 grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Left Pane: 3 Weekly Rotating Rounded Pack Cards */}
            <div
              data-testid="packs-grid"
              className="space-y-3.5 lg:col-span-7"
            >
              {visiblePacks.map((pack, index) => {
                const isSelected = activePack?.id === pack.id;
                const isNewest = index === 0;
                const isRetiring =
                  visiblePacks.length >= MAX_ACTIVE_PACKS &&
                  index === visiblePacks.length - 1;
                const slotLabel = getRotationSlotLabel(
                  index,
                  visiblePacks.length
                );

                return (
                  <article
                    key={pack.id}
                    style={{ animationDelay: `${index * 60}ms` }}
                    className="animate-pc-row"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => setHoveredId(pack.id)}
                      onFocus={() => setHoveredId(pack.id)}
                      onClick={() => onSelectPack(pack)}
                      aria-label={`Preview ${pack.title}`}
                      className={`group flex w-full items-start justify-between gap-5 rounded-[24px] px-5 py-6 text-left transition-all duration-200 sm:px-6 sm:py-6 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3] ${
                        isSelected
                          ? 'bg-gradient-to-b from-[#161B26] to-[#11151E] ring-1 ring-white/[0.12] shadow-[0_16px_38px_-18px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.08)]'
                          : 'border border-white/[0.06] bg-[#0C0F15]/65 hover:border-white/[0.11] hover:bg-[#11151E]/85'
                      }`}
                    >
                      <div className="flex min-w-0 items-start gap-4 sm:gap-5">
                        <span
                          className={`mt-1 font-mono text-xs tabular-nums transition-colors ${
                            isSelected ? 'text-[#26C2A3]' : 'text-[#5A6270]'
                          }`}
                        >
                          0{index + 1}
                        </span>

                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8F98A8]">
                            <span
                              className={
                                isNewest
                                  ? 'font-medium text-[#26C2A3]'
                                  : isRetiring
                                    ? 'font-medium text-[#F59E0B]'
                                    : 'text-[#CBD5E1]'
                              }
                            >
                              {slotLabel}
                            </span>
                            <span aria-hidden="true" className="text-white/15">
                              ·
                            </span>
                            <span>{CATEGORY_LABELS[pack.category]}</span>
                            <span aria-hidden="true" className="text-white/15">
                              ·
                            </span>
                            <span className="tabular-nums">{pack.pages} pp</span>
                            <span aria-hidden="true" className="text-white/15">
                              ·
                            </span>
                            <span className="font-mono text-[#CBD5E1]">
                              {pack.keyMove}
                            </span>
                          </div>

                          <h3 className="mt-2 font-display text-lg font-semibold leading-snug text-[#F5F6F8] transition-transform duration-200 group-hover:translate-x-0.5 sm:text-xl">
                            {pack.title}
                          </h3>

                          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#8F98A8]">
                            {pack.subtitle}
                          </p>
                        </div>
                      </div>

                      <div className="flex shrink-0 flex-col items-end justify-between self-stretch text-right">
                        <div>
                          <span className="font-mono text-lg font-semibold tabular-nums text-[#F5F6F8]">
                            {formatPrice(pack.priceUsd)}
                          </span>
                          <span className="mt-0.5 block text-[11px] text-[#6B7280]">
                            PDF
                          </span>
                        </div>

                        <span
                          className={`mt-5 inline-flex h-9 w-9 items-center justify-center rounded-full transition-all duration-200 ${
                            isSelected
                              ? 'bg-[#26C2A3]/15 text-[#26C2A3]'
                              : 'bg-white/[0.04] text-[#646E7F] group-hover:bg-white/[0.09] group-hover:text-[#F5F6F8]'
                          }`}
                        >
                          <ArrowRight
                            className={`h-4 w-4 transition-transform duration-200 ${
                              isSelected
                                ? 'translate-x-0.5'
                                : 'group-hover:translate-x-0.5'
                            }`}
                            aria-hidden="true"
                          />
                        </span>
                      </div>
                    </button>
                  </article>
                );
              })}
            </div>

            {/* Right Pane: Sticky Sculpted Rounded Tactical Stage */}
            {activePack && (
              <aside
                aria-label="Selected PDF guide preview"
                className="hidden lg:sticky lg:top-24 lg:col-span-5 lg:block"
              >
                <div className="overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-b from-[#131720] to-[#0D1016] shadow-[0_26px_64px_-22px_rgba(0,0,0,0.85),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
                  <div className="flex items-center justify-between border-b border-white/[0.07] px-6 py-3.5 text-xs text-[#8F98A8]">
                    <span className="font-mono font-semibold text-[#26C2A3]">
                      {activePack.keyMove}
                    </span>
                    <span className="tabular-nums">
                      {activeSlotLabel} · {activePack.linesCount} lines
                    </span>
                  </div>

                  {/* Live Animated Rounded Board Stage */}
                  <div className="flex items-center justify-center border-b border-white/[0.07] bg-[#0A0C11] p-6">
                    <div className="aspect-square w-full max-w-[300px] overflow-hidden rounded-[20px] ring-1 ring-white/[0.12] shadow-[0_16px_36px_-12px_rgba(0,0,0,0.8)]">
                      <ChessBoard
                        fen={activePack.fen}
                        flipped={activePack.flipped}
                        highlightSquares={activePack.highlightSquares}
                        arrow={activePack.arrow}
                        badge={activePack.badge}
                        showCoordinates
                        animateKey={`vault-${activePack.id}`}
                        movedPiece={
                          activePack.arrow
                            ? {
                                from: activePack.arrow.from,
                                to: activePack.arrow.to,
                              }
                            : undefined
                        }
                        label={`${activePack.title} — key move ${activePack.keyMove}`}
                      />
                    </div>
                  </div>

                  {/* Crossfading Pack Summary */}
                  <div
                    key={`meta-${activePack.id}`}
                    className="animate-pc-stage p-6"
                  >
                    <p className="text-xs leading-relaxed text-[#CBD5E1]">
                      {activePack.keyTakeaway}
                    </p>

                    <ul className="mt-4 space-y-2 border-t border-white/[0.07] pt-4">
                      {activePack.includes.slice(0, 3).map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-xs text-[#8F98A8]"
                        >
                          <Check
                            className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#26C2A3]"
                            aria-hidden="true"
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-5 flex items-center gap-2.5">
                      {activePack.buyUrl &&
                      activePack.status !== 'coming_soon' ? (
                        <a
                          href={activePack.buyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#26C2A3] px-5 py-2.5 text-xs font-semibold text-[#061311] whitespace-nowrap shadow-[0_10px_26px_-10px_rgba(38,194,163,0.45),inset_0_1px_0_0_rgba(255,255,255,0.38)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#34d4b4] active:translate-y-0"
                        >
                          Buy PDF · {formatPrice(activePack.priceUsd)}
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onSelectPack(activePack)}
                          className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[#26C2A3] px-5 py-2.5 text-xs font-semibold text-[#061311] whitespace-nowrap shadow-[0_10px_26px_-10px_rgba(38,194,163,0.45),inset_0_1px_0_0_rgba(255,255,255,0.38)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#34d4b4] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
                        >
                          Open Full Preview · {formatPrice(activePack.priceUsd)}
                          <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </aside>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
