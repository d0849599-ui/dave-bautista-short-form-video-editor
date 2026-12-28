import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Play } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface PortfolioGridProps {
  onSelectProject: (item: PortfolioItem) => void;
}

export function PortfolioGrid({ onSelectProject }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory>('All');

  const filteredItems =
    activeCategory === 'All'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === activeCategory);

  return (
    <section id="work" className="border-b border-white/10 bg-[#2a2e33] py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-medium text-[#a6afbc]">Sample Reels & Shorts</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#eef0f3] md:text-4xl">
              Short-Form Editing Cuts
            </h2>
          </div>

          <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-5">
            {/* Functional interactive filter controls */}
            <div
              role="tablist"
              aria-label="Filter cuts by format"
              className="flex flex-wrap items-center gap-1 rounded-sm border border-white/10 bg-[#32363c] p-1"
            >
              {PORTFOLIO_CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveCategory(category)}
                    className={`rounded-sm px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c] ${
                      isActive
                        ? 'bg-[#d9382c] text-white'
                        : 'text-[#c4cbd4] hover:bg-white/5 hover:text-[#eef0f3]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <span className="font-mono text-xs text-[#a6afbc] tabular-nums whitespace-nowrap shrink-0">
              {filteredItems.length} {filteredItems.length === 1 ? 'cut' : 'cuts'}
            </span>
          </div>
        </div>

        {/* Responsive sample reel grid */}
        <motion.div
          layout
          className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item) => (
              <motion.article
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#32363c] transition-colors duration-150 hover:border-white/24"
              >
                <button
                  type="button"
                  onClick={() => onSelectProject(item)}
                  className="flex h-full flex-col text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d9382c]"
                >
                  <ProjectVisual
                    src={item.image}
                    alt={item.imageAlt}
                    title={item.title}
                    index={item.index}
                    visualType={item.visualType}
                    className="aspect-[4/3] w-full"
                    imgClassName="group-hover:scale-[1.03]"
                  />

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <p className="font-mono text-xs text-[#a6afbc] tabular-nums">
                        {item.index} · {item.platform} · {item.duration}
                      </p>
                      <h3 className="mt-2.5 font-display text-lg font-semibold leading-snug tracking-tight text-[#eef0f3] transition-colors group-hover:text-white">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#c4cbd4]">
                        {item.subtitle}
                      </p>
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4">
                      <span className="text-xs text-[#a6afbc]">{item.tools}</span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[#eef0f3] transition-colors group-hover:text-[#d9382c]">
                        <Play className="h-3 w-3" fill="currentColor" />
                        Preview
                      </span>
                    </div>
                  </div>
                </button>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
