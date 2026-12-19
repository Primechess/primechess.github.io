import { ArrowUpRight } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';
import { INSTAGRAM_URL, YOUTUBE_URL } from './Navbar';

const MARQUEE_ITEMS = [
  { move: '6... Nxe4!!', label: 'Stafford Gambit' },
  { move: '6... Bb4!!', label: 'Englund Gambit' },
  { move: '7. Nd5#', label: 'Legal’s Mate' },
  { move: '1. Qg8+!!', label: 'Smothered Mate' },
  { move: 'Tal vs Carlsen', label: 'What-If GM Battles' },
  { move: 'Fischer vs Nakamura', label: '3 Shorts Daily' },
];

const DAILY_SERIES = [
  {
    index: '01',
    title: 'Opening Traps',
    body: '6-to-10-move punish lines against the Englund, Stafford, and early queen attacks.',
  },
  {
    index: '02',
    title: 'Gambits & Mates',
    body: 'Smothered mates, pins, queen sacrifices, and double checks in under a minute.',
  },
  {
    index: '03',
    title: 'What-If GM Battles',
    body: 'Dream tactical matchups — Tal vs Carlsen, Fischer vs Nakamura, and classic masters.',
  },
];

export function NotationMarquee() {
  return (
    <div
      className="marquee-wrapper overflow-hidden border-b border-white/[0.07] bg-[#0B0D13] py-4 select-none"
      aria-label="Featured Primechess openings and traps"
    >
      <div className="mx-auto max-w-6xl [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
        <div className="animate-pc-marquee flex items-center">
          {[0, 1].map((loopIndex) => (
            <div
              key={loopIndex}
              aria-hidden={loopIndex === 1}
              className="flex shrink-0 items-center"
            >
              {MARQUEE_ITEMS.map((item) => (
                <div
                  key={`${loopIndex}-${item.move}`}
                  className="flex shrink-0 items-center gap-3 px-7"
                >
                  <span className="font-mono text-xs font-semibold tracking-tight text-[#26C2A3]">
                    {item.move}
                  </span>
                  <span className="text-xs font-medium tracking-[0.02em] text-[#8F98A8]">
                    {item.label}
                  </span>
                  <span
                    aria-hidden="true"
                    className="ml-4 text-[10px] text-white/20"
                  >
                    ·
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function AboutSection() {
  const { ref, visible } = useReveal<HTMLElement>(0.08);

  return (
    <section
      id="about"
      ref={ref}
      className="border-b border-white/[0.07] bg-[#08090B] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        {/* Top Asymmetric Statement */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div
            className={`reveal-item lg:col-span-6 ${visible ? 'is-visible' : ''}`}
          >
            <p className="text-xs font-medium tracking-wide text-[#26C2A3]">
              About @Prim.echess
            </p>
            <h2 className="mt-3 font-display text-[clamp(2rem,3.6vw,3rem)] font-bold leading-[1.03] tracking-[-0.03em] text-[#F5F6F8]">
              3 Shorts a day.
              <br />
              Zero filler.
            </h2>
          </div>

          <div
            style={{ transitionDelay: '70ms' }}
            className={`reveal-item lg:col-span-6 ${visible ? 'is-visible' : ''}`}
          >
            <p className="max-w-xl text-base leading-relaxed text-[#8F98A8]">
              Primechess publishes three rapid tactical breakdowns every day on
              YouTube and Instagram — cutting straight to the blunder, the
              sacrifice, and the forced mate. Each $3 PDF turns those lines into
              a crisp sheet you can review before your next game.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={YOUTUBE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#F5F6F8] whitespace-nowrap transition-colors hover:border-[#26C2A3]/50 hover:bg-white/[0.06] hover:text-[#26C2A3]"
              >
                YouTube
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-[40px] items-center gap-1.5 rounded-full border border-white/[0.1] bg-white/[0.03] px-4 py-2 text-sm font-medium text-[#F5F6F8] whitespace-nowrap transition-colors hover:border-[#26C2A3]/50 hover:bg-white/[0.06] hover:text-[#26C2A3]"
              >
                Instagram
                <ArrowUpRight
                  className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </div>

        {/* Sculpted Rounded 3-Column Series Container */}
        <div className="mt-14 overflow-hidden rounded-[28px] border border-white/[0.09] bg-gradient-to-b from-[#131720] to-[#0D1016] shadow-[0_24px_60px_-24px_rgba(0,0,0,0.8),inset_0_1px_0_0_rgba(255,255,255,0.08)]">
          <div className="grid grid-cols-1 divide-y divide-white/[0.07] md:grid-cols-3 md:divide-x md:divide-y-0">
            {DAILY_SERIES.map((item, idx) => (
              <div
                key={item.index}
                style={{ transitionDelay: `${(idx + 1) * 85}ms` }}
                className={`reveal-item group p-7 transition-colors duration-200 hover:bg-white/[0.025] sm:p-8 ${
                  visible ? 'is-visible' : ''
                }`}
              >
                <span className="font-mono text-xs tabular-nums text-[#26C2A3]">
                  {item.index}
                </span>
                <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#F5F6F8] transition-transform duration-200 group-hover:translate-x-0.5">
                  {item.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#8F98A8]">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

interface FooterProps {
  onOpenAgentSpec: () => void;
}

export function Footer({ onOpenAgentSpec }: FooterProps) {
  return (
    <footer className="bg-[#08090B] py-12">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 sm:flex-row sm:items-center sm:px-8">
        <div>
          <a
            href="#top"
            className="font-display text-base font-bold tracking-tight text-[#F5F6F8]"
          >
            Primechess
          </a>
          <p className="mt-1 text-xs text-[#6B7688]">
            © {new Date().getFullYear()} @Prim.echess
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-[#8F98A8]">
          <a
            href="#packs"
            className="whitespace-nowrap transition-colors hover:text-[#F5F6F8]"
          >
            $3 Vault
          </a>
          <a
            href="#about"
            className="whitespace-nowrap transition-colors hover:text-[#F5F6F8]"
          >
            About
          </a>
          <a
            href={YOUTUBE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-[#F5F6F8]"
          >
            YouTube
          </a>
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="whitespace-nowrap transition-colors hover:text-[#F5F6F8]"
          >
            Instagram
          </a>
          <button
            type="button"
            onClick={onOpenAgentSpec}
            className="whitespace-nowrap rounded-full border border-white/[0.1] bg-white/[0.03] px-3.5 py-1.5 text-xs font-medium text-[#CBD5E1] transition-colors hover:border-[#26C2A3]/50 hover:text-[#26C2A3]"
          >
            Agent Upload Spec
          </button>
        </div>
      </div>
    </footer>
  );
}
