import Image from "next/image";
import type { ReactNode } from "react";
import ProductFeatureStory from "../components/Feature";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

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

const Home = () => {
  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      <Navbar />
      <Hero />
      <ProductFeatureStory />
      <AiInterviewFeatureRealProductPreview />
      <JobDiscoveryFeature />
      <HowItWorks />
      <PricingSectionHeading />
      <PlansIllustrativePricingPlaceholders />
      <Footer />
    </div>
  );
};

export function Footer() {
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

export function PlansIllustrativePricingPlaceholders() {
  const plans = [
    {
      name: "Free",
      audience: "Start exploring",
      description: "Build your career foundation at your own pace.",
      features: [
        "Limited resume analysis",
        "Basic skill-gap insights",
        "Limited job recommendations",
      ],
      action: "Get started free",
      featured: false,
    },
    {
      name: "Pro",
      audience: "Prepare with focus",
      description: "Get the tools to move from preparation to application.",
      features: [
        "Advanced job matching",
        "AI video interview practice",
        "Detailed performance reports",
        "Personalized career roadmap",
      ],
      action: "Explore Pro",
      featured: true,
    },
    {
      name: "University",
      audience: "Support a cohort",
      description: "Bring placement preparation into one shared workspace.",
      features: [
        "Cohort management",
        "Student analytics",
        "Placement preparation dashboard",
      ],
      action: "Contact us",
      featured: false,
    },
  ] as const;

  return (
    <section className="px-8 pb-12">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className={
              plan.featured
                ? "relative flex min-h-80 flex-col rounded-2xl border border-[#3730A3] bg-[#172554] p-6 text-white shadow-[0_20px_50px_rgba(23,37,84,0.18)] md:-translate-y-2"
                : "flex min-h-80 flex-col rounded-2xl border border-[#E2E8F0] bg-white p-6 text-[#0F172A]"
            }
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p
                  className={`text-[10px] font-bold uppercase tracking-[0.16em] ${
                    plan.featured ? "text-[#A5B4FC]" : "text-[#4F46E5]"
                  }`}
                >
                  {plan.audience}
                </p>
                <h3 className="mt-3 text-2xl font-semibold tracking-tight">
                  {plan.name}
                </h3>
              </div>
              {plan.featured && (
                <span className="rounded-full bg-[#312E81] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wide text-[#C7D2FE]">
                  Featured
                </span>
              )}
            </div>
            <p
              className={`mt-3 text-[12px] leading-[1.65] ${
                plan.featured ? "text-[#CBD5E1]" : "text-[#64748B]"
              }`}
            >
              {plan.description}
            </p>
            <ul className="mt-6 flex-1 space-y-3 border-t border-current/10 pt-5">
              {plan.features.map((feature) => (
                <li
                  key={feature}
                  className={`flex items-start gap-2.5 text-[11px] leading-[1.5] ${
                    plan.featured ? "text-[#E2E8F0]" : "text-[#475569]"
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className={`font-semibold ${
                      plan.featured ? "text-[#A5B4FC]" : "text-[#4F46E5]"
                    }`}
                  >
                    ✓
                  </span>
                  {feature}
                </li>
              ))}
            </ul>
            <button
              className={
                plan.featured
                  ? "mt-6 h-11 rounded-lg bg-white px-4 text-xs font-semibold text-[#172554] transition-colors hover:bg-[#EEF2FF]"
                  : "mt-6 h-11 rounded-lg border border-[#D9E1EC] bg-white px-4 text-xs font-semibold text-[#172554] transition-colors hover:border-[#A5B4FC] hover:bg-[#FAFAFF]"
              }
            >
              {plan.action} <span aria-hidden="true">→</span>
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PricingSectionHeading() {
  return (
    <section id="pricing" className="px-8 pb-6 pt-12">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 border-b border-[#E2E8F0] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#4F46E5]">
            Plans that grow with you
          </p>
          <h2 className="mt-3 text-[30px] font-semibold leading-tight tracking-tight text-[#0F172A]">
            Choose your next step
          </h2>
        </div>
        <p className="max-w-sm text-[12px] leading-[1.65] text-[#64748B]">
          Illustrative plan structure. Final pricing will be confirmed as the
          product takes shape.
        </p>
      </div>
    </section>
  );
}

export function HowItWorks() {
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

  return (
    <section className="px-8 pt-10">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
          How it works
        </p>
        <p className="mt-3 text-[28px] font-semibold tracking-tight text-[#0F172A]">
          A clearer path to your next opportunity
        </p>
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

export function JobDiscoveryFeature() {
  const jobs = [
    {
      company: "Atlassian",
      logo: "/logos/atlassian.svg",
      role: "Software Engineer",
      location: "Bengaluru · Hybrid · Entry level",
      match: 91,
      skills: ["Python", "React", "SQL"],
    },
    {
      company: "Razorpay",
      logo: "/logos/razorpay.svg",
      role: "Python Developer",
      location: "Remote · India · Full-time",
      match: 87,
      skills: ["Python", "Django", "APIs"],
    },
    {
      company: "Microsoft",
      logo: "/logos/microsoft.svg",
      role: "Software Engineer I",
      location: "Hyderabad · Onsite · Full-time",
      match: 84,
      skills: ["Python", "Data structures"],
    },
  ];

  return (
    <section id="jobs" className="bg-[#F4F7FC] px-8 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-5 border-b border-[#DDE5F0] pb-6 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
              JOB DISCOVERY
            </p>
            <h2 className="mt-3 max-w-2xl text-[28px] font-semibold leading-tight tracking-tight text-[#0F172A]">
              Find roles that fit your goals and current evidence.
            </h2>
            <p className="mt-2 text-[13px] text-[#64748B]">
              See matched and missing skills before you decide whether to apply.
            </p>
          </div>
          <span className="shrink-0 text-xs font-semibold text-[#4F46E5]">
            Curated for your profile <span aria-hidden="true">↗</span>
          </span>
        </div>
        <div className="mt-5 grid gap-3 md:grid-cols-3">
          {jobs.map((job) => (
            <div
              key={job.company}
              className="group flex min-h-56 flex-col rounded-2xl border border-[#DFE6F0] bg-white p-5 shadow-[0_4px_14px_rgba(15,23,42,0.025)] transition-all duration-200 hover:-translate-y-1 hover:border-[#B9C5F8] hover:shadow-[0_16px_36px_rgba(79,70,229,0.10)]"
            >
              <div className="flex items-center gap-3.5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#E8EDF5] bg-white p-2.5">
                  <Image
                    src={job.logo}
                    alt={`${job.company} logo`}
                    width={36}
                    height={36}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-semibold text-[#0F172A]">
                    {job.company}
                  </p>
                  <p className="mt-1 text-[10px] text-[#64748B]">
                    Recommended role
                  </p>
                </div>
                <span className="ml-auto rounded-full bg-[#F0FDF4] px-2.5 py-1 text-[10px] font-semibold text-[#15803D]">
                  {job.match}% fit
                </span>
              </div>
              <p className="mt-5 text-[15px] font-semibold tracking-tight text-[#0F172A]">
                {job.role}
              </p>
              <p className="mt-1.5 text-[11px] text-[#64748B]">
                {job.location}
              </p>
              <div className="mt-4 h-1 overflow-hidden rounded-full bg-[#E8EDF5]">
                <div
                  className="h-full rounded-full bg-[#4F46E5]"
                  style={{ width: `${job.match}%` }}
                />
              </div>
              <p className="mt-4 text-[9px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                Matching skills
              </p>
              <div className="mt-2 flex flex-wrap gap-1.5">
                {job.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-md bg-[#F1F5F9] px-2 py-1 text-[10px] font-medium text-[#475569]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiInterviewFeatureRealProductPreview() {
  return (
    <section className="px-8 py-8">
      <div className="relative mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-3xl bg-[#0F172A] px-8 py-8 shadow-[0_30px_70px_rgba(15,23,42,0.16)] lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#4F46E5]/10 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A5B4FC]">
            PRACTICE WITH PURPOSE
          </p>
          <p className="mt-4 max-w-md text-[30px] font-semibold leading-[1.12] tracking-tight text-white">
            Walk into interviews feeling prepared.
          </p>
          <p className="mt-4 max-w-md text-[13px] leading-[1.7] text-[#A6B2C5]">
            Practice technical, behavioral and resume-based interviews with a
            focused AI interviewer. Review a transcript and useful coaching
            signals after each session.
          </p>
          <div className="mt-5 space-y-3 text-[11px] text-[#E2E8F0]">
            <p>
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-[#A5B4FC]" />
              Choose a target role and difficulty
            </p>
            <p>
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-[#16A34A]" />
              Check your camera and microphone first
            </p>
            <p>
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-[#16A34A]" />
              Review your answers after each session
            </p>
          </div>
        </div>
        <div className="relative z-10 overflow-hidden rounded-2xl border border-[#344258] bg-[#111A2B] shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
          <div className="flex min-h-12 items-center justify-between gap-3 border-b border-[#344258] bg-[#1B2638] px-4">
            <p className="text-[11px] font-medium text-[#F8FAFC]">
              Software Engineer · Technical practice
            </p>
            <div className="flex shrink-0 items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1.5 text-[#BBF7D0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                Connected
              </span>
              <span className="text-[#CBD5E1]">18:42</span>
            </div>
          </div>
          <div className="grid gap-3 p-3 sm:grid-cols-[minmax(150px,0.8fr)_minmax(0,1.2fr)]">
            <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-[#344258] bg-[radial-gradient(ellipse_at_top,#34415a_0%,#202c40_58%,#1b2638_100%)] p-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-[#6574A1] shadow-[0_0_0_8px_rgba(148,163,184,0.08)]">
                <svg
                  aria-hidden="true"
                  className="h-12 w-12 text-[#E2E8F0]"
                  fill="currentColor"
                  viewBox="0 0 48 48"
                >
                  <circle cx="24" cy="17" r="8" />
                  <path d="M9 42c.9-9.2 6.7-14 15-14s14.1 4.8 15 14H9Z" />
                </svg>
              </div>
              <p className="mt-5 text-[12px] font-semibold text-white">
                AI Interviewer
              </p>
              <div className="mt-2 flex items-center gap-2 text-[10px] text-[#A6B2C5]">
                <span className="flex h-4 items-center gap-0.5">
                  <span className="h-1.5 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-3 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-2 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-3.5 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-2 w-0.5 rounded-full bg-[#A5B4FC]" />
                </span>
                Listening
              </div>
            </div>
            <div className="flex min-h-56 flex-col rounded-xl border border-[#344258] bg-[#1B2638] p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#A5B4FC]">
                Question 04 <span className="px-1 text-[#64748B]">/</span>{" "}
                Problem solving
              </p>
              <p className="mt-4 text-[14px] font-medium leading-[1.55] text-white">
                How would you handle an API timeout while keeping the user
                experience responsive?
              </p>
              <div className="mt-auto rounded-lg border border-[#344258] bg-[#111A2B]/70 px-3 py-2.5">
                <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  Your response
                </p>
                <p className="mt-1.5 text-[10px] leading-[1.5] text-[#CBD5E1]">
                  “I’d separate client timeouts from upstream retries…”
                </p>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-1 flex-1 rounded-full bg-[#334155]">
                  <div className="h-1 w-1/2 rounded-full bg-[#818CF8]" />
                </div>
                <span className="text-[9px] text-[#94A3B8]">4 of 8</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#344258] px-3 py-3">
            <div className="flex flex-wrap gap-2">
              {["Mic on", "Camera on", "Transcript"].map((control) => (
                <button
                  key={control}
                  className="h-8 rounded-lg border border-[#3B485D] bg-[#202C40] px-3 text-[10px] font-medium text-[#E2E8F0] transition-colors hover:bg-[#2B3950]"
                >
                  {control}
                </button>
              ))}
            </div>
            <button className="h-8 rounded-lg border border-[#713A45] bg-[#482832] px-3 text-[10px] font-medium text-[#FCA5A5] transition-colors hover:bg-[#5A303B]">
              End interview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
