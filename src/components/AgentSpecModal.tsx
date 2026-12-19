import { useEffect, useState } from 'react';
import { Check, Copy, X } from 'lucide-react';

interface AgentSpecModalProps {
  open: boolean;
  onClose: () => void;
}

const SAMPLE_ENTRY = `{
  "id": "caro-kann-short-pack",
  "title": "Caro-Kann Traps: 6-Move Punishes",
  "subtitle": "Compact cheat sheet from our latest Caro-Kann Shorts.",
  "category": "traps",
  "priceUsd": 3,
  "pages": 12,
  "linesCount": 6,
  "level": "900–1600 Elo",
  "status": "available",
  "updatedAt": "2026-12-26",
  "fen": "r1bqkbnr/pp1ppppp/2n5/2p5/4P3/5N2/PPPP1PPP/RNBQKB1R",
  "flipped": false,
  "highlightSquares": ["e4", "c5"],
  "arrow": { "from": "g1", "to": "f3", "tone": "brilliant" },
  "badge": { "square": "f3", "annotation": "brilliant" },
  "keyMove": "2. Nf3",
  "keyTakeaway": "Develop fast and target weak dark squares early.",
  "includes": ["Core trap move order", "Main sidelines", "1-page summary"],
  "sourceShortTitle": "Caro-Kann Trap Short",
  "pdfPath": "./pdfs/caro-kann-short-pack.pdf",
  "buyUrl": "https://buy.stripe.com/YOUR_LINK"
}`;

export function AgentSpecModal({ open, onClose }: AgentSpecModalProps) {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) {
      return;
    }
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
  }, [open, onClose]);

  if (!open) {
    return null;
  }

  async function handleCopy() {
    try {
      await navigator.clipboard.writeText(SAMPLE_ENTRY);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div
      className="animate-pc-backdrop fixed inset-0 z-50 flex items-center justify-center bg-[#040507]/78 p-4 backdrop-blur-md"
      role="presentation"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="agent-spec-title"
        onClick={(event) => event.stopPropagation()}
        className="animate-pc-modal max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[28px] border border-white/[0.11] bg-gradient-to-b from-[#131720] to-[#0C0F14] p-6 shadow-[0_32px_90px_-16px_rgba(0,0,0,0.9),inset_0_1px_0_0_rgba(255,255,255,0.09)] sm:p-7"
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/[0.07] pb-4">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#26C2A3]">
              GitHub Pages Automation · 3-PDF Weekly Rotation
            </p>
            <h2
              id="agent-spec-title"
              className="mt-1 font-display text-xl font-bold text-[#F5F6F8]"
            >
              Weekly PDF Rotation Spec
            </h2>
            <p className="mt-1 text-sm text-[#8F98A8]">
              Publish 1 new $3 PDF every week and automatically retire the oldest
              slot — zero React edits required.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close publishing spec"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/[0.1] bg-white/[0.04] text-[#8F98A8] transition-colors hover:bg-white/[0.1] hover:text-[#F5F6F8]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <ol className="mt-5 space-y-2.5 text-sm leading-relaxed text-[#CBD5E1]">
          <li>
            1. Prepend the new weekly PDF entry to the top of{' '}
            <span className="font-mono text-[#26C2A3]">packs</span> in{' '}
            <span className="font-mono text-[#26C2A3]">
              public/data/packs.json
            </span>{' '}
            with today’s{' '}
            <span className="font-mono text-[#F5F6F8]">updatedAt</span> date and
            live HTTPS{' '}
            <span className="font-mono text-[#F5F6F8]">buyUrl</span>.
          </li>
          <li>
            2. Remove the oldest (4th) entry from{' '}
            <span className="font-mono text-[#26C2A3]">packs</span> (and delete
            its preview file from{' '}
            <span className="font-mono text-[#26C2A3]">public/pdfs/</span> if
            used). The storefront also enforces a strict 3-newest cap
            automatically.
          </li>
          <li>
            3. Push to <span className="font-mono text-[#F5F6F8]">main</span>.
            GitHub Pages rebuilds automatically with relative paths enabled (
            <span className="font-mono text-[#F5F6F8]">base: &apos;./&apos;</span>
            ).
          </li>
        </ol>

        <div className="mt-5 overflow-hidden rounded-[20px] border border-white/[0.09] bg-[#08090B]">
          <div className="flex items-center justify-between border-b border-white/[0.07] px-4 py-2.5">
            <span className="font-mono text-xs text-[#8F98A8]">
              public/data/packs.json entry (keep max 3)
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.09] bg-white/[0.04] px-3 py-1 text-xs font-medium text-[#F5F6F8] transition-colors hover:bg-white/[0.1] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
            >
              {copied ? (
                <>
                  <Check
                    className="h-3.5 w-3.5 text-[#26C2A3]"
                    aria-hidden="true"
                  />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy JSON
                </>
              )}
            </button>
          </div>
          <pre className="overflow-x-auto p-4 font-mono text-xs leading-relaxed text-[#CBD5E1]">
            <code>{SAMPLE_ENTRY}</code>
          </pre>
        </div>
      </div>
    </div>
  );
}
