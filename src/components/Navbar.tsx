import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

export const YOUTUBE_URL = 'https://www.youtube.com/@Prim.echess';
export const INSTAGRAM_URL = 'https://www.instagram.com/prim.echess/';

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    let rafId = 0;

    function updateProgress() {
      rafId = 0;
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const ratio =
        docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(ratio);
    }

    function onScroll() {
      if (!rafId) {
        rafId = requestAnimationFrame(updateProgress);
      }
    }

    updateProgress();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (rafId) {
        cancelAnimationFrame(rafId);
      }
    };
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-white/[0.07] bg-[#08090B]/82 backdrop-blur-2xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-5 sm:px-8">
        {/* Zone 1: Single-element Brand Wordmark */}
        <a
          href="#top"
          className="font-display text-lg font-bold tracking-tight text-[#F5F6F8] whitespace-nowrap shrink-0 transition-opacity hover:opacity-75 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B] rounded-md"
        >
          Primechess
        </a>

        {/* Zone 2: Clean single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#929AA8]"
        >
          <a
            href="#packs"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:text-[#26C2A3]"
          >
            $3 Vault
          </a>
          <a
            href="#about"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:text-[#26C2A3]"
          >
            About
          </a>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:text-[#26C2A3]"
          >
            YouTube
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap shrink-0 py-1 transition-colors hover:text-[#F5F6F8] focus-visible:outline-none focus-visible:text-[#26C2A3]"
          >
            Instagram
          </a>
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#packs"
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#26C2A3] px-5 py-2 text-xs font-semibold text-[#061311] whitespace-nowrap shrink-0 shadow-[0_8px_22px_-8px_rgba(38,194,163,0.45),inset_0_1px_0_0_rgba(255,255,255,0.35)] transition-[background-color,transform] duration-200 hover:-translate-y-px hover:bg-[#34d4b4] active:translate-y-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3] focus-visible:ring-offset-2 focus-visible:ring-offset-[#08090B]"
          >
            Browse $3 PDFs
          </a>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={
              menuOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] bg-white/[0.03] text-[#F5F6F8] transition-colors md:hidden hover:bg-white/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#26C2A3]"
          >
            {menuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Hairline scroll progress line */}
      <div
        aria-hidden="true"
        className="pointer-events-none h-[1.5px] w-full origin-left bg-[#26C2A3]/90"
        style={{ transform: `scaleX(${scrollProgress})` }}
      />

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="animate-pc-fade-in border-t border-white/[0.08] bg-[#0D1017]/98 px-5 py-4 backdrop-blur-2xl md:hidden"
        >
          <div className="flex flex-col gap-1">
            <a
              href="#packs"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-white/[0.06]"
            >
              $3 Vault
            </a>
            <a
              href="#about"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-white/[0.06]"
            >
              About
            </a>
            <a
              href={YOUTUBE_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-white/[0.06]"
            >
              YouTube
            </a>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="rounded-xl px-3.5 py-2.5 text-sm font-medium text-[#E2E8F0] transition-colors hover:bg-white/[0.06]"
            >
              Instagram
            </a>
            <a
              href="#packs"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#26C2A3] px-5 py-2.5 text-sm font-semibold text-[#061311] shadow-[inset_0_1px_0_0_rgba(255,255,255,0.35)]"
            >
              Browse $3 PDFs
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
