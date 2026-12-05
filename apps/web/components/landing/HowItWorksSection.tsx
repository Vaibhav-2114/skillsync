import type { ReactNode } from "react";

type StepIconName = "upload" | "discover" | "practice" | "roadmap";

function StepIcon({ name }: { name: StepIconName }) {
  const iconPaths = {
    upload: (
      <>
        <path d="M12 15V4m0 0L8 8m4-4 4 4" />
        <path d="M5 14v4.25A1.75 1.75 0 0 0 6.75 20h10.5A1.75 1.75 0 0 0 19 18.25V14" />
      </>
    ),
    discover: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m15.5 15.5 4 4M8 10.5h5M10.5 8v5" />
      </>
    ),
    practice: (
      <>
        <rect x="3.5" y="5.5" width="13" height="13" rx="2" />
        <path d="m16.5 10 4-2v8l-4-2M9 10l3 2-3 2v-4Z" />
      </>
    ),
    roadmap: (
      <>
        <path d="M5 19.5c0-2.2 1.8-4 4-4h2c2.2 0 4-1.8 4-4s-1.8-4-4-4H9a4 4 0 0 1-4-4" />
        <circle cx="5" cy="3.5" r="1.5" />
        <circle cx="15" cy="11.5" r="1.5" />
        <circle cx="5" cy="19.5" r="1.5" />
      </>
    ),
  } satisfies Record<StepIconName, ReactNode>;

  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5"
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.7"
      viewBox="0 0 24 24"
    >
      {iconPaths[name]}
    </svg>
  );
}

const steps = [
  {
    icon: "upload",
    title: "Upload your resume",
    description: "Start with your experience, projects and skills.",
  },
  {
    icon: "discover",
    title: "Find your fit",
    description: "See roles matched to your strengths and goals.",
  },
  {
    icon: "practice",
    title: "Practice with purpose",
    description: "Prepare for interviews with role-specific sessions.",
  },
  {
    icon: "roadmap",
    title: "Build momentum",
    description: "Turn useful feedback into your next steps.",
  },
] as const;

export default function HowItWorksSection() {
  return (
    <section className="px-8 pt-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
          How it works
        </p>
        <h2 className="mt-3 text-[28px] font-semibold tracking-tight text-[#0F172A]">
          A clearer path to your next opportunity
        </h2>
      </div>
      <div className="mx-auto mt-6 grid max-w-7xl gap-px overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step, index) => (
          <div
            key={step.title}
            className="group min-h-44 bg-white px-5 py-5 transition-colors hover:bg-[#FAFAFF]"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
                Step 0{index + 1}
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] transition-colors group-hover:bg-[#4F46E5] group-hover:text-white">
                <StepIcon name={step.icon} />
              </div>
            </div>
            <p className="mt-6 text-sm font-semibold leading-[1.45em] text-[#0F172A]">
              {step.title}
            </p>
            <p className="mt-2 text-[11px] leading-[1.65] text-[#64748B]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
