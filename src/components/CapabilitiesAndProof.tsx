import { Check } from 'lucide-react';
import { CAPABILITIES, ROLE_FIT_CHECKLIST } from '../data/portfolioData';

export function CapabilitiesAndProof() {
  return (
    <section id="capabilities" className="border-b border-white/10 py-20 md:py-24">
      <div className="mx-auto max-w-[1200px] px-6 md:px-10">
        {/* Capabilities header */}
        <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-medium text-[#a6afbc]">Editing Workflow</p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#eef0f3] md:text-4xl">
              What You Get in Every Cut
            </h2>
          </div>
          <p className="max-w-[44ch] text-sm leading-relaxed text-[#c4cbd4]">
            Consistent timing, readable captions, clean sound mixing, and organized timelines
            built to hit remote deadlines without heavy back-and-forth.
          </p>
        </div>

        {/* Hairline-divided numbered workflow list */}
        <div className="divide-y divide-white/10 border-b border-white/10">
          {CAPABILITIES.map((cap) => (
            <div
              key={cap.number}
              className="grid grid-cols-1 gap-4 py-8 md:grid-cols-12 md:items-start md:gap-8"
            >
              <div className="md:col-span-4">
                <h3 className="font-display text-xl font-semibold tracking-tight text-[#eef0f3]">
                  <span className="mr-3 font-mono text-sm font-normal text-[#a6afbc] tabular-nums">
                    {cap.number}.
                  </span>
                  {cap.title}
                </h3>
              </div>

              <div className="md:col-span-5">
                <p className="text-sm leading-relaxed text-[#c4cbd4]">{cap.description}</p>
                <p className="mt-3 text-xs text-[#a6afbc]">{cap.deliverables}</p>
              </div>

              <div className="md:col-span-3 md:text-right">
                <span className="text-xs text-[#a6afbc]">Standard pace</span>
                <p className="mt-1 font-mono text-sm font-medium text-[#eef0f3] tabular-nums">
                  {cap.typicalWindow}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Role Fit Checklist aligned with Radenta Technologies brief */}
        <div className="mt-16 md:mt-20">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-medium text-[#a6afbc]">Role Alignment</p>
              <h3 className="mt-1.5 font-display text-2xl font-semibold tracking-tight text-[#eef0f3]">
                Built Around the Short-Form Editor Brief
              </h3>
            </div>
            <p className="text-xs text-[#a6afbc]">
              Video Editor · Instagram Reels (Remote / Part-Time)
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
            {ROLE_FIT_CHECKLIST.map((item) => (
              <div
                key={item.requirement}
                className="flex flex-col justify-between rounded-sm border border-white/10 bg-[#393e45] p-6"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="font-display text-base font-semibold text-[#eef0f3]">
                      {item.requirement}
                    </h4>
                    <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-sm bg-[#d9382c]/20 text-[#ff938b]">
                      <Check className="h-3.5 w-3.5" strokeWidth={2.25} />
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#c4cbd4]">{item.evidence}</p>
                </div>

                <p className="mt-5 border-t border-white/10 pt-3.5 font-mono text-xs text-[#a6afbc]">
                  {item.toolOrPractice}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
