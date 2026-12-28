import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Link2, Play } from 'lucide-react';
import { INTRO_VIDEO_SCRIPT, PORTFOLIO_ITEMS } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisual';

interface FeaturedShowcaseProps {
  onOpenProject: (id: string) => void;
}

const STORAGE_KEY = 'dave_intro_video_url';

export function FeaturedShowcase({ onOpenProject }: FeaturedShowcaseProps) {
  const [introUrl, setIntroUrl] = useState('');
  const [draftUrl, setDraftUrl] = useState('');
  const [editingLink, setEditingLink] = useState(false);
  const [copiedScript, setCopiedScript] = useState(false);
  const [urlError, setUrlError] = useState('');

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        setIntroUrl(saved);
        setDraftUrl(saved);
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const lead = PORTFOLIO_ITEMS[0];
  const secondary = PORTFOLIO_ITEMS.slice(1, 3);

  const handleSaveIntroLink = () => {
    const trimmed = draftUrl.trim();
    if (!trimmed) {
      setIntroUrl('');
      setUrlError('');
      setEditingLink(false);
      try {
        localStorage.removeItem(STORAGE_KEY);
      } catch {
        // Ignore storage errors
      }
      return;
    }

    if (!/^https?:\/\//i.test(trimmed)) {
      setUrlError('Include https:// (Google Drive, Canva, or YouTube link).');
      return;
    }

    setIntroUrl(trimmed);
    setUrlError('');
    setEditingLink(false);
    try {
      localStorage.setItem(STORAGE_KEY, trimmed);
    } catch {
      // Ignore storage errors
    }
  };

  const handleCopyScript = async () => {
    const fullText = INTRO_VIDEO_SCRIPT.map(
      (beat) => `[${beat.time}] ${beat.section}\n${beat.script}`
    ).join('\n\n');
    try {
      await navigator.clipboard.writeText(fullText);
    } catch {
      // Clipboard fallback
    }
    setCopiedScript(true);
    window.setTimeout(() => setCopiedScript(false), 2000);
  };

  return (
    <section id="featured" className="border-b border-white/10 py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* 1-Minute Intro Video Application Hub */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#a6afbc]">
              Application Highlight · Radenta Technologies, Inc.
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#eef0f3] md:text-4xl">
              1-Minute Intro Video & Reel Focus
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#c4cbd4]">
            Dedicated intro video hub answering the 60-second introduction question — attach your
            Google Drive, Canva, or YouTube link below anytime.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 items-stretch gap-8 rounded-sm border border-white/10 bg-[#393e45] p-6 md:p-9 lg:grid-cols-12">
          {/* Left: Intro Video Link Slot */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#a6afbc] tabular-nums">
                0:60 Intro · Google Drive / Canva Ready
              </p>
              <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#eef0f3]">
                Meet Dave — In 60 Seconds
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#c4cbd4]">
                Covers my background in short-form editing, daily workflow in CapCut and Adobe
                Premiere Pro, core strengths in pacing and reliability, and a quick test-edit offer.
              </p>

              {/* Saved link or editor */}
              <div className="mt-6 border-t border-white/10 pt-5">
                {!editingLink && introUrl ? (
                  <div className="space-y-3">
                    <p className="text-xs text-[#a6afbc]">Attached viewable link</p>
                    <p className="truncate font-mono text-xs text-[#eef0f3]">{introUrl}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      <a
                        href={introUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-sm bg-[#d9382c] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#bf2e23]"
                      >
                        <Play className="h-3.5 w-3.5" fill="currentColor" />
                        Watch Intro Video
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </a>
                      <button
                        type="button"
                        onClick={() => setEditingLink(true)}
                        className="inline-flex min-h-[40px] items-center rounded-sm border border-white/15 px-3.5 py-2 text-xs font-medium text-[#c4cbd4] transition-colors hover:border-white/30 hover:text-[#eef0f3]"
                      >
                        Update Link
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    <label
                      htmlFor="intro-video-url"
                      className="flex items-center gap-1.5 text-xs font-medium text-[#c4cbd4]"
                    >
                      <Link2 className="h-3.5 w-3.5" />
                      Paste your Google Drive, Canva, or YouTube intro link
                    </label>
                    <div className="flex flex-col gap-2.5 sm:flex-row">
                      <input
                        id="intro-video-url"
                        type="url"
                        value={draftUrl}
                        onChange={(e) => setDraftUrl(e.target.value)}
                        placeholder="https://drive.google.com/file/d/..."
                        className="block flex-1 rounded-sm border border-white/12 bg-[#2a2e33] px-3 py-2 text-xs text-[#eef0f3] placeholder-[#a6afbc]/60 focus:border-[#d9382c] focus:outline-none"
                      />
                      <button
                        type="button"
                        onClick={handleSaveIntroLink}
                        className="inline-flex min-h-[38px] items-center justify-center rounded-sm bg-[#d9382c] px-4 py-2 text-xs font-medium text-white transition-colors hover:bg-[#bf2e23] whitespace-nowrap shrink-0"
                      >
                        Save Link
                      </button>
                    </div>
                    {urlError && <p className="text-xs text-[#ff938b]">{urlError}</p>}
                    <p className="text-[11px] leading-relaxed text-[#a6afbc]">
                      Saved locally in your browser so your link stays attached while sharing or
                      recording a screen walkthrough.
                    </p>
                  </div>
                )}
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-xs text-[#a6afbc]">
              <span>Format: 9:16 or 16:9 · 1080p</span>
              <button
                type="button"
                onClick={handleCopyScript}
                className="inline-flex items-center gap-1.5 font-medium text-[#eef0f3] transition-colors hover:text-[#d9382c]"
              >
                {copiedScript ? (
                  <>
                    <Check className="h-3.5 w-3.5" />
                    Script Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    Copy 60s Script
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Right: Time-coded 60s script beat sheet */}
          <div className="border-t border-white/10 pt-6 lg:col-span-7 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
            <p className="text-xs font-medium text-[#a6afbc]">60-Second Beat Sheet</p>
            <div className="mt-4 divide-y divide-white/10">
              {INTRO_VIDEO_SCRIPT.map((beat) => (
                <div key={beat.time} className="grid grid-cols-1 gap-2 py-4 sm:grid-cols-12 sm:gap-4">
                  <div className="sm:col-span-3">
                    <p className="font-mono text-xs font-medium text-[#eef0f3] tabular-nums">
                      {beat.time}
                    </p>
                    <p className="mt-0.5 text-xs text-[#a6afbc]">{beat.section}</p>
                  </div>
                  <div className="sm:col-span-9">
                    <p className="text-sm leading-relaxed text-[#eef0f3]">“{beat.script}”</p>
                    <p className="mt-1 text-xs text-[#a6afbc]">Cut note: {beat.visualCue}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Flagship Reel Breakdowns */}
        <div className="mt-14 flex items-end justify-between border-b border-white/10 pb-5">
          <div>
            <p className="text-xs font-medium text-[#a6afbc]">Featured Edits</p>
            <h3 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#eef0f3]">
              Interactive Pacing Breakdowns
            </h3>
          </div>
          <span className="hidden text-xs text-[#a6afbc] sm:inline">
            Click any cut to play its 9:16 timeline
          </span>
        </div>

        {/* Lead flagship spotlight */}
        <article className="mt-8 grid grid-cols-1 items-stretch overflow-hidden rounded-sm border border-white/10 bg-[#393e45] lg:grid-cols-12">
          <button
            type="button"
            onClick={() => onOpenProject(lead.id)}
            aria-label={`Play interactive breakdown: ${lead.title}`}
            className="group relative block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d9382c] lg:col-span-7"
          >
            <ProjectVisual
              src={lead.image}
              alt={lead.imageAlt}
              title={lead.title}
              index={lead.index}
              visualType={lead.visualType}
              className="aspect-[4/3] h-full w-full lg:aspect-auto"
              imgClassName="group-hover:scale-[1.03]"
            />
          </button>

          <div className="flex flex-col justify-between p-7 md:p-10 lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#a6afbc] tabular-nums">
                {lead.index} · {lead.platform} · {lead.duration}
              </p>

              <h3 className="mt-4 font-display text-2xl font-semibold leading-snug tracking-tight text-[#eef0f3] md:text-[1.75rem]">
                {lead.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-[#c4cbd4] md:text-[15px]">
                {lead.summary}
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-6 border-t border-white/10 pt-6 text-sm">
                <div>
                  <dt className="text-xs text-[#a6afbc]">Primary Tool</dt>
                  <dd className="mt-1 font-medium text-[#eef0f3]">{lead.tools}</dd>
                </div>
                <div>
                  <dt className="text-xs text-[#a6afbc]">Hook Window</dt>
                  <dd className="mt-1 font-mono font-medium text-[#eef0f3] tabular-nums">
                    {lead.hookWindow}
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-6">
              <span className="text-xs font-medium text-[#eef0f3]">{lead.outcomeMetric}</span>
              <button
                type="button"
                onClick={() => onOpenProject(lead.id)}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-sm bg-[#d9382c] px-4 py-2 text-xs font-medium text-white transition-colors duration-150 hover:bg-[#bf2e23] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <Play className="h-3.5 w-3.5" fill="currentColor" />
                Play Breakdown
              </button>
            </div>
          </div>
        </article>

        {/* Secondary flagship pair */}
        <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
          {secondary.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-sm border border-white/10 bg-[#393e45] transition-colors duration-200 hover:border-white/22"
            >
              <button
                type="button"
                onClick={() => onOpenProject(item.id)}
                aria-label={`Play interactive breakdown: ${item.title}`}
                className="block w-full overflow-hidden text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#d9382c]"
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
              </button>

              <div className="flex flex-1 flex-col justify-between p-6 md:p-8">
                <div>
                  <p className="font-mono text-xs text-[#a6afbc] tabular-nums">
                    {item.index} · {item.platform} · {item.duration}
                  </p>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-tight text-[#eef0f3]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c4cbd4]">{item.summary}</p>
                </div>

                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <span className="text-xs text-[#a6afbc]">{item.tools}</span>
                  <button
                    type="button"
                    onClick={() => onOpenProject(item.id)}
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-[#eef0f3] transition-colors hover:text-[#d9382c] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#d9382c]"
                  >
                    Open Timeline
                    <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.75} />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
