import { ArrowDownRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { HERO_IMAGE, PROOF_METRICS } from '../data/portfolioData';

const MARQUEE_ITEMS = [
  'Instagram Reels',
  'TikTok',
  'YouTube Shorts',
  'Dynamic Captions',
  'Music & SFX Sync',
  'CapCut & Premiere Pro',
  'Clean Transitions',
];

export function HeroSection() {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="top" className="border-b border-white/10">
      <div className="mx-auto max-w-[1200px] px-6 pb-12 pt-12 md:px-10 md:pb-16 md:pt-16">
        {/* Balanced 2-column split hero */}
        <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left column: clear job-applicant positioning */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-6 lg:py-4"
          >
            <div>
              <p className="text-xs font-medium tracking-wide text-[#a6afbc]">
                Dave Bautista · Short-Form Video Editor · Remote
              </p>

              <h1
                className="mt-5 font-display font-semibold leading-[1.08] tracking-[-0.025em] text-[#eef0f3]"
                style={{ fontSize: 'clamp(2.35rem, 4.2vw, 3.85rem)' }}
              >
                Sharp pacing for Reels, TikTok, and YouTube Shorts.
              </h1>

              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-[#c4cbd4]">
                I turn raw footage into clean, scroll-stopping short-form videos — pairing tight
                clip selection, readable captions, music beats, subtle SFX, and simple transitions
                that match your brand direction and always ship on deadline.
              </p>
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-6">
              <button
                type="button"
                onClick={() => scrollToSection('#work')}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-sm bg-[#d9382c] px-6 py-2.5 text-sm font-medium text-white transition-colors duration-150 hover:bg-[#bf2e23] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#32363c]"
              >
                Inspect Sample Cuts
                <ArrowDownRight className="h-4 w-4" strokeWidth={1.75} />
              </button>

              <button
                type="button"
                onClick={() => scrollToSection('#featured')}
                className="group relative inline-flex min-h-[44px] items-center text-sm font-medium text-[#eef0f3] transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c]"
              >
                1-Minute Intro Video
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-2 h-px bg-white/30 transition-colors group-hover:bg-[#d9382c]"
                />
              </button>
            </div>
          </motion.div>

          {/* Right column: matching-height industrial editing studio photo */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <div className="relative h-full min-h-[280px] overflow-hidden rounded-sm border border-white/10 bg-[#2a2e33] aspect-[4/3] lg:aspect-auto">
              <img
                src={HERO_IMAGE.src}
                alt={HERO_IMAGE.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#2a2e33]/55 via-transparent to-transparent"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 flex items-center justify-between px-5 py-4 text-xs font-mono text-[#eef0f3]/90 tabular-nums">
                <span>1080×1920 Vertical Ready</span>
                <span>CapCut · Premiere Pro</span>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column editing spec strip below split */}
        <div className="mt-12 grid grid-cols-1 border-t border-white/10 pt-8 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {PROOF_METRICS.map((metric, idx) => (
            <div
              key={metric.label}
              className={`py-4 lg:py-1 ${
                idx > 0 ? 'border-t border-white/10 sm:border-t-0 lg:border-l lg:pl-8' : ''
              } ${idx === 2 ? 'sm:border-t lg:border-t-0' : ''} ${
                idx === 3 ? 'sm:border-t lg:border-t-0' : ''
              } ${idx % 2 === 1 ? 'sm:border-l sm:border-white/10 sm:pl-6 lg:pl-8' : 'lg:pr-6'}`}
            >
              <p className="font-mono text-2xl font-medium tracking-tight text-[#eef0f3] tabular-nums md:text-[1.75rem]">
                {metric.value}
              </p>
              <p className="mt-1.5 text-sm font-medium text-[#eef0f3]">{metric.label}</p>
              <p className="mt-1 text-xs leading-relaxed text-[#a6afbc]">{metric.context}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Restrained editorial marquee divider */}
      <div
        className="overflow-hidden border-t border-white/10 bg-[#2a2e33] py-3.5"
        aria-hidden="true"
      >
        <div className="animate-marquee flex items-center gap-10 text-xs font-medium tracking-wide text-[#a6afbc]">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map(
            (item, i) => (
              <span key={`${item}-${i}`} className="flex items-center gap-10 whitespace-nowrap">
                <span>{item}</span>
                <span className="h-1 w-1 rounded-full bg-[#d9382c]/70" />
              </span>
            )
          )}
        </div>
      </div>
    </section>
  );
}
