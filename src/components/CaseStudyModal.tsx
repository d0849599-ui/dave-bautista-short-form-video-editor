import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, ArrowUpRight, X } from 'lucide-react';
import type { PortfolioItem } from '../data/portfolioData';
import { ReelCutPreview } from './ReelCutPreview';

interface CaseStudyModalProps {
  item: PortfolioItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onRequestSimilar: (item: PortfolioItem) => void;
}

export function CaseStudyModal({
  item,
  onClose,
  onPrev,
  onNext,
  onRequestSimilar,
}: CaseStudyModalProps) {
  useEffect(() => {
    if (!item) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [item, onClose, onPrev, onNext]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1e2125]/82 p-4 backdrop-blur-sm md:p-8"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.99 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.99 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-sm border border-white/14 bg-[#32363c]"
          >
            {/* Top modal bar */}
            <div className="flex items-center justify-between gap-4 border-b border-white/10 bg-[#2a2e33] px-6 py-4">
              <p className="font-mono text-xs text-[#a6afbc] tabular-nums">
                {item.index} · {item.platform} · {item.aspectRatio} · {item.duration}
              </p>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close cut breakdown"
                className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-white/12 text-[#eef0f3] transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c]"
              >
                <X className="h-4 w-4" strokeWidth={1.75} />
              </button>
            </div>

            {/* Scrollable body */}
            <div className="overflow-y-auto p-6 md:p-9">
              <div className="mb-7">
                <h2
                  id="case-study-title"
                  className="font-display text-2xl font-semibold leading-tight tracking-tight text-[#eef0f3] md:text-3xl"
                >
                  {item.title}
                </h2>
                <p className="mt-2 max-w-[60ch] text-sm leading-relaxed text-[#c4cbd4] md:text-base">
                  {item.subtitle}
                </p>
              </div>

              {/* Interactive 9:16 Reel Cut Preview Player */}
              <div className="rounded-sm border border-white/10 bg-[#2a2e33]/65 p-5 md:p-6">
                <ReelCutPreview item={item} />
              </div>

              {/* Technical spec strip */}
              <dl className="mt-8 grid grid-cols-2 gap-6 border-y border-white/10 py-5 text-sm md:grid-cols-4">
                <div>
                  <dt className="text-xs text-[#a6afbc]">Platform</dt>
                  <dd className="mt-1 font-medium text-[#eef0f3]">{item.platform}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#a6afbc]">Tools</dt>
                  <dd className="mt-1 font-medium text-[#eef0f3]">{item.tools}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#a6afbc]">Hook Window</dt>
                  <dd className="mt-1 font-mono font-medium text-[#eef0f3] tabular-nums">
                    {item.hookWindow}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#a6afbc]">Focus</dt>
                  <dd className="mt-1 font-medium text-[#eef0f3]">{item.outcomeMetric}</dd>
                </div>
              </dl>

              {/* Editorial craft breakdown */}
              <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
                <div>
                  <h3 className="text-xs font-medium text-[#a6afbc]">Raw Footage Challenge</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c4cbd4]">{item.challenge}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium text-[#a6afbc]">Editing Approach</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c4cbd4]">{item.approach}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium text-[#a6afbc]">Viewer Result</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c4cbd4]">{item.outcome}</p>
                </div>
              </div>

              {/* Deliverables & stack */}
              <div className="mt-8 grid grid-cols-1 gap-6 border-t border-white/10 pt-6 md:grid-cols-2">
                <div>
                  <h3 className="text-xs font-medium text-[#a6afbc]">Export Deliverables</h3>
                  <p className="mt-2 text-sm text-[#eef0f3]">{item.deliverables.join(' · ')}</p>
                </div>
                <div>
                  <h3 className="text-xs font-medium text-[#a6afbc]">Techniques Used</h3>
                  <p className="mt-2 font-mono text-xs text-[#c4cbd4]">{item.stack.join(' / ')}</p>
                </div>
              </div>
            </div>

            {/* Bottom modal action bar */}
            <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/10 bg-[#2a2e33] px-6 py-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-white/12 px-3.5 py-2 text-xs font-medium text-[#eef0f3] transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" strokeWidth={1.75} />
                  Previous Cut
                </button>
                <button
                  type="button"
                  onClick={onNext}
                  className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm border border-white/12 px-3.5 py-2 text-xs font-medium text-[#eef0f3] transition-colors hover:border-white/30 hover:bg-white/5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c]"
                >
                  Next Cut
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onRequestSimilar(item)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#d9382c] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#bf2e23] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#2a2e33]"
              >
                Request a Test Edit
                <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
