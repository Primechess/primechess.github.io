import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, FileText, RotateCw, X } from 'lucide-react';
import {
  CATEGORY_LABELS,
  formatPrice,
  type PackItem,
} from '../utils/packs';
import { ChessBoard } from './ChessBoard';
import { YOUTUBE_URL } from './Navbar';

interface PackModalProps {
  pack: PackItem | null;
  onClose: () => void;
}

export function PackModal({ pack, onClose }: PackModalProps) {
  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    if (!pack) {
      return;
    }
    setFlipped(Boolean(pack.flipped));

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        onClose();
      }
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [pack, onClose]);

  if (!pack) {
    return null;
  }

  const isUpcoming = pack.status === 'coming_soon';
  const hasCheckout = Boolean(pack.buyUrl);
  const hasSamplePdf = Boolean(pack.pdfPath);

  return (
    <div
      className="animate-pc-backdrop fixed inset-0 z-50 flex justify-end bg-[#040507]/75 backdrop-blur-md sm:p-3"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="pack-modal-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-pc-drawer flex h-full w-full max-w-lg flex-col overflow-y-auto border-l border-white/[0.11] bg-gradient-to-b from-[#131720] to-[#0C0F14] shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.09)] sm:rounded-[28px] sm:border"
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-white/[0.07] bg-[#12161F]/92 px-6 py-4 backdrop-blur-xl">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-[#8F98A8]">
            <span className="font-medium text-[#26C2A3]">
              {CATEGORY_LABELS[pack.category]}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{pack.pages} pages</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{pack.linesCount} lines</span>
            <span aria-hidden="true">·</span>
            <span>{pack.level}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close pack preview"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#8F98A8] transition-colors hover:bg-white/[0.1] hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Drawer Content */}
        <div className="flex flex-1 flex-col p-6">
          <h2
            id="pack-modal-title"
            className="font-display text-2xl font-bold tracking-tight text-[#F5F6F8]"
          >
            {pack.title}
          </h2>
          <p className="mt-2 text-sm leading-relaxed text-[#8F98A8]">
            {pack.subtitle}
          </p>

          {/* Interactive Board */}
          <div className="mt-6 rounded-[22px] border border-white/[0.08] bg-[#090B0F] p-4">
            <div className="mx-auto aspect-square w-full max-w-[316px] overflow-hidden rounded-[16px] ring-1 ring-white/[0.12] shadow-[0_14px_34px_-12px_rgba(0,0,0,0.8)]">
              <ChessBoard
                fen={pack.fen}
                flipped={flipped}
                highlightSquares={pack.highlightSquares}
                arrow={pack.arrow}
                badge={pack.badge}
                showCoordinates
                animateKey={`drawer-${pack.id}-${flipped ? 'b' : 'w'}`}
                movedPiece={
                  pack.arrow
                    ? { from: pack.arrow.from, to: pack.arrow.to }
                    : undefined
                }
                label={`Key diagram for ${pack.title}: ${pack.keyMove}`}
              />
            </div>

            <div className="mt-3.5 flex items-center justify-between gap-3 px-1">
              <span className="font-mono text-xs font-semibold text-[#26C2A3]">
                {pack.keyMove}
              </span>
              <button
                type="button"
                onClick={() => setFlipped((prev) => !prev)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.08] bg-white/[0.03] px-3 py-1.5 text-xs font-medium text-[#929AA8] transition-colors hover:bg-white/[0.08] hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                Flip board
              </button>
            </div>
            <p className="mt-2 px-1 text-xs leading-relaxed text-[#8F98A8]">
              {pack.keyTakeaway}
            </p>
          </div>

          {pack.sourceShortTitle && (
            <p className="mt-4 text-xs text-[#6B7280]">
              From Short:{' '}
              <span className="text-[#CBD5E1]">{pack.sourceShortTitle}</span>
            </p>
          )}

          {/* Contents Checklist */}
          <div className="mt-6 border-t border-white/[0.07] pt-5">
            <h3 className="text-xs font-semibold text-[#E2E8F0]">
              Inside this PDF
            </h3>
            <ul className="mt-3 space-y-2.5">
              {pack.includes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-sm text-[#CBD5E1]"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[#26C2A3]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Checkout Box */}
          <div className="mt-auto pt-7">
            <div className="rounded-[22px] border border-white/[0.09] bg-[#090B0F] p-5">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <span className="font-mono text-2xl font-bold tabular-nums text-[#F5F6F8]">
                    {formatPrice(pack.priceUsd)}
                  </span>
                  <span className="ml-2 text-xs text-[#8F98A8]">
                    one-time · instant PDF
                  </span>
                </div>
                <span className="text-xs text-[#6B7280]">
                  {isUpcoming
                    ? 'Upcoming'
                    : hasCheckout
                      ? 'Ready'
                      : 'Slot ready'}
                </span>
              </div>

              {hasCheckout && !isUpcoming ? (
                <a
                  href={pack.buyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-full bg-[#26C2A3] px-5 py-2.5 text-sm font-semibold text-[#061311] shadow-[0_10px_26px_-10px_rgba(38,194,163,0.45),inset_0_1px_0_0_rgba(255,255,255,0.38)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#34d4b4] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
                >
                  Get PDF for {formatPrice(pack.priceUsd)}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              ) : isUpcoming ? (
                <div className="mt-4 space-y-3">
                  <p className="text-xs leading-relaxed text-[#8F98A8]">
                    Scheduled next from our daily Shorts queue. Follow
                    @Prim.echess to catch it on release.
                  </p>
                  <a
                    href={YOUTUBE_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-sm font-medium text-[#F5F6F8] transition-colors hover:border-[#26C2A3]/60 hover:text-[#26C2A3]"
                  >
                    Watch @Prim.echess Shorts
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              ) : (
                <div className="mt-4 space-y-3">
                  <p className="text-xs leading-relaxed text-[#8F98A8]">
                    Checkout link is not connected yet. Add your Stripe,
                    Gumroad, or Lemon Squeezy URL to this pack’s{' '}
                    <span className="font-mono text-[#E2E8F0]">buyUrl</span> in{' '}
                    <span className="font-mono text-[#E2E8F0]">
                      public/data/packs.json
                    </span>
                    .
                  </p>
                  {hasSamplePdf && (
                    <a
                      href={pack.pdfPath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-5 py-2 text-sm font-medium text-[#F5F6F8] transition-colors hover:bg-white/[0.08]"
                    >
                      <FileText className="h-4 w-4" aria-hidden="true" />
                      Open Linked PDF
                    </a>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
