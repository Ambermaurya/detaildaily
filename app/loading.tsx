import { BrandLogo } from "@/components/ui/BrandLogo";

export default function GlobalLoading() {
  return (
    <div className="min-h-[70vh] w-full bg-[#080808] px-5 sm:px-8 lg:px-12 py-16">
      <div className="mx-auto max-w-[1400px] animate-pulse">
        <div className="flex items-center justify-between mb-12 opacity-60">
          <BrandLogo showSubtitle={false} />
          <div className="h-3 w-32 rounded bg-[#181818]" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-5 space-y-5 py-8">
            <div className="h-6 w-48 rounded-full bg-[#151515]" />
            <div className="h-12 w-full rounded bg-[#181818]" />
            <div className="h-12 w-4/5 rounded bg-[#181818]" />
            <div className="h-4 w-3/4 rounded bg-[#141414]" />
            <div className="h-11 w-44 rounded-[6px] bg-[#1E1E1E] mt-6" />
          </div>
          <div className="lg:col-span-7 min-h-[360px] rounded-lg bg-[#111111] border border-[#1E1E1E]" />
        </div>
      </div>
    </div>
  );
}
