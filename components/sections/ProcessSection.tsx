import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { DETAILING_PROCESS_STEPS } from "@/lib/data/defaults";

export function ProcessSection() {
  return (
    <section className="w-full bg-[#080808] py-20 lg:py-28 border-b border-[#1A1A1A]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <MotionReveal className="mb-14">
          <SectionHeader
            eyebrow="HOW IT WORKS"
            title="A CONSIDERED PROCESS FROM ENQUIRY TO HANDOVER."
            description="Every vehicle is assessed individually so the detailing scope matches its condition and your expectations."
          />
        </MotionReveal>

        <div className="relative">
          {/* Connecting progression rail on desktop */}
          <div
            aria-hidden="true"
            className="pointer-events-none hidden lg:block absolute top-10 left-12 right-12 h-px bg-gradient-to-r from-[#2A2A2A] via-[#3A3A3A] to-[#2A2A2A]"
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {DETAILING_PROCESS_STEPS.map((item, idx) => (
              <MotionReveal key={item.step} delay={idx * 0.06}>
                <div className="group relative h-full rounded-lg border border-[#242424] bg-[#101010] p-6 sm:p-7 flex flex-col justify-between gap-6 transition-[border-color,background-color] duration-200 hover:border-[#404040] hover:bg-[#141414]">
                  <div>
                    <div className="flex items-center justify-between mb-5">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-[#2E2E2E] bg-[#181818] font-[family-name:var(--font-sora)] text-[11px] font-semibold tracking-[0.14em] text-white group-hover:border-white/50 transition-colors">
                        {item.step}
                      </span>
                      <span className="h-px flex-1 ml-3 bg-[#1E1E1E] lg:hidden" />
                    </div>
                    <h3 className="font-[family-name:var(--font-sora)] text-lg font-bold tracking-[0.04em] text-white mb-3">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#A6A6A6] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="h-px w-8 bg-[#2A2A2A] group-hover:w-14 group-hover:bg-white/50 transition-all duration-300" />
                </div>
              </MotionReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
