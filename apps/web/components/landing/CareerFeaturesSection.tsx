import type { ReactNode } from "react";

type FeatureIconName =
  "resume" | "jobs" | "skills" | "interview" | "report" | "roadmap";

function FeatureIcon({ name }: { name: FeatureIconName }) {
  const iconPaths = {
    resume: (
      <>
        <path d="M8 3.75h5.5L18 8.25v11A1.75 1.75 0 0 1 16.25 21h-8.5A1.75 1.75 0 0 1 6 19.25v-13A2.5 2.5 0 0 1 8.5 3.75Z" />
        <path d="M13 4v5h5M9 13h6M9 16.5h6" />
      </>
    ),
    jobs: (
      <>
        <circle cx="10.75" cy="10.75" r="6.25" />
        <path d="m15.5 15.5 4 4M8 10.75h5.5M10.75 8v5.5" />
      </>
    ),
    skills: (
      <>
        <circle cx="12" cy="12" r="8.25" />
        <circle cx="12" cy="12" r="4.25" />
        <circle cx="12" cy="12" r="1" />
      </>
    ),
    interview: (
      <>
        <rect x="3.75" y="6" width="12.5" height="12" rx="2" />
        <path d="m16.25 10 4-2v8l-4-2M9 10l3 2-3 2v-4Z" />
      </>
    ),
    report: (
      <>
        <path d="M5 20V11M12 20V4M19 20v-7" />
        <path d="M3.5 20.25h17" />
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
  } satisfies Record<FeatureIconName, ReactNode>;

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

export default function CareerFeaturesSection() {
  const features = [
    {
      icon: "resume",
      title: "Intelligent resume analysis",
      description: "Strengths, structure and focused improvement suggestions.",
    },
    {
      icon: "jobs",
      title: "Personalized job discovery",
      description: "Relevant roles with clear skill match evidence.",
    },
    {
      icon: "skills",
      title: "Skill gap detection",
      description: "See what a role asks for and what to learn next.",
    },
    {
      icon: "interview",
      title: "AI video interviews",
      description: "Practice technical, HR and resume-based sessions.",
    },
    {
      icon: "report",
      title: "Interview performance reports",
      description: "Review answers, strengths and improvement areas.",
    },
    {
      icon: "roadmap",
      title: "Personal career roadmap",
      description: "Turn insights into a realistic preparation plan.",
    },
  ] as const;

  return (
    <section
      id="features"
      className="border-y border-[#E8EDF5] bg-white px-8 py-10"
    >
      <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[320px_minmax(0,1fr)] lg:items-start">
        <div className="lg:sticky lg:top-24">
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4F46E5]">
            Your career system
          </p>
          <p className="mt-4 text-[34px] font-semibold leading-[1.08] tracking-[-0.035em] text-[#172554]">
            Every step,
            <br />
            one clear view.
          </p>
          <p className="mt-5 max-w-70 text-sm leading-[1.75] text-[#64748B]">
            Replace scattered prep tools with a connected path from resume to
            role readiness.
          </p>
        </div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-[#E2E8F0] bg-[#E2E8F0] sm:grid-cols-2">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group relative min-h-44 bg-white p-6 transition-colors hover:bg-[#FAFAFF]"
            >
              <span className="absolute right-5 top-5 text-[11px] font-bold text-[#CBD5E1]">
                0{index + 1}
              </span>
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#EEF2FF] text-[#4F46E5] transition-colors group-hover:bg-[#4F46E5] group-hover:text-white">
                <FeatureIcon name={feature.icon} />
              </div>
              <p className="mt-6 max-w-60 text-[15px] font-semibold leading-[1.35] text-[#0F172A]">
                {feature.title}
              </p>
              <p className="mt-3 max-w-65 text-[12px] leading-[1.7] text-[#64748B]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
