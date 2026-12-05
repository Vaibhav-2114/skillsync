export default function LandingFooter() {
  return (
    <footer className="mt-10 bg-[#111827] text-white">
      <div className="mx-auto grid max-w-7xl gap-10 px-8 py-12 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
              S
            </span>
            <span className="text-base font-bold tracking-tight">
              SkillSync
            </span>
          </div>
          <p className="mt-4 max-w-xs text-[12px] leading-[1.7] text-[#A6B2C5]">
            A more focused way to build confidence, find your fit and prepare
            for what comes next.
          </p>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">
            Explore
          </p>
          <div className="mt-4 flex flex-col items-start gap-3 text-[12px] text-[#CBD5E1]">
            <a className="transition-colors hover:text-white" href="#features">
              Features
            </a>
            <a className="transition-colors hover:text-white" href="#jobs">
              Job discovery
            </a>
            <a className="transition-colors hover:text-white" href="#pricing">
              Plans
            </a>
          </div>
        </div>
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#A5B4FC]">
            Built around you
          </p>
          <p className="mt-4 max-w-xs text-[12px] leading-[1.7] text-[#CBD5E1]">
            Resume insights, relevant opportunities and interview practice in
            one connected career journey.
          </p>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-2 px-8 py-4 text-[10px] text-[#94A3B8] sm:flex-row sm:items-center sm:justify-between">
          <span>© SkillSync</span>
          <span>Career intelligence, built around you.</span>
        </div>
      </div>
    </footer>
  );
}
