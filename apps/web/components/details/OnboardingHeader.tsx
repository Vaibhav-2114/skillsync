"use client";

import Link from "next/link";

type OnboardingHeaderProps = {
  activeStep: number;
  onSkip: () => void;
};

export default function OnboardingHeader({
  activeStep,
  onSkip,
}: OnboardingHeaderProps) {
  return (
    <header className="sticky top-0 z-10 border-b border-[#E2E8F0] bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between px-5 sm:px-8 lg:px-10">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-[15px] font-bold tracking-tight text-[#172554]"
        >
          <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white shadow-[0_6px_18px_rgba(79,70,229,0.2)]">
            S
          </span>
          SkillSync
        </Link>
        <div className="flex items-center gap-5 sm:gap-8">
          <span className="text-[10px] font-semibold tracking-[0.12em] text-[#64748B]">
            STEP {String(activeStep).padStart(2, "0")}{" "}
            <span className="text-[#CBD5E1]">/</span> 06
          </span>
          <button
            type="button"
            onClick={onSkip}
            className="rounded-md border-0 bg-transparent p-0 text-xs font-semibold text-[#4F46E5] transition-colors hover:text-[#3730A3] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#6366F1]"
          >
            Skip for now
          </button>
        </div>
      </div>
    </header>
  );
}
