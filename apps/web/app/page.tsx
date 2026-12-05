import ProductFeatureStory from "../components/Feature";
import Hero from "../components/Hero";
import Navbar from "../components/Navbar";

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
    <footer className="mt-16 border-t border-[#E2E8F0] bg-[#F1F5F9]">
      <div className="mx-auto flex max-w-7xl flex-col gap-2 px-8 py-8">
        <p className="text-[13px] font-semibold leading-[1.45em] text-[#172554]">
          SkillSync · Your AI-powered path to career readiness.
        </p>
        <p className="text-[11px] leading-[1.45em] text-[#475569]">
          Product · Features · Resources · Legal · Privacy · Terms · Contact
        </p>
      </div>
    </footer>
  );
}

export function PlansIllustrativePricingPlaceholders() {
  const plans = [
    {
      name: "Free",
      description:
        "Start building career readiness. Limited resume analyses, basic skill-gap insights and limited job recommendations.",
      action: "Get started free",
      featured: false,
    },
    {
      name: "Pro",
      description:
        "Deeper insights and more practice. Advanced job matching, video interviews, detailed reports and a personalized roadmap.",
      action: "Explore Pro",
      featured: true,
    },
    {
      name: "University",
      description:
        "Prepare a placement cohort. Cohort management, student analytics and a placement preparation dashboard.",
      action: "Contact us",
      featured: false,
    },
  ];

  return (
    <section className="px-8 py-8">
      <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
        {plans.map((plan) => (
          <div
            key={plan.name}
            className="flex min-h-44 flex-col rounded-xl border border-[#E2E8F0] bg-white p-5"
          >
            <p className="text-sm font-semibold leading-[1.45em] text-[#0F172A]">
              {plan.name}
            </p>
            <p className="mt-3 flex-1 text-[11px] leading-[1.6] text-[#475569]">
              {plan.description}
            </p>
            <button
              className={
                plan.featured
                  ? "mt-5 h-9 rounded-[7px] bg-[#4F46E5] px-4 text-[10px] font-semibold text-white"
                  : "mt-5 h-9 rounded-[7px] border border-[#E2E8F0] bg-white px-4 text-[10px] font-semibold text-[#4F46E5]"
              }
            >
              {plan.action}
            </button>
          </div>
        ))}
      </div>
    </section>
  );
}

export function PricingSectionHeading() {
  return (
    <section className="px-8 pt-16">
      <div className="mx-auto max-w-7xl">
        <p className="text-lg font-semibold text-[#0F172A]">
          Plans for every stage of your career journey
        </p>
        <p className="mt-1 text-[10px] text-[#475569]">
          Illustrative plan structure · pricing to be confirmed
        </p>
      </div>
    </section>
  );
}

export function HowItWorks() {
  const steps = [
    ["01 · Upload your resume", "PDF or DOCX, with clear processing feedback."],
    [
      "02 · Discover opportunities",
      "Explore roles matched to your candidate profile.",
    ],
    ["03 · Practice interviews", "Prepare with a role-focused AI interviewer."],
    ["04 · Build readiness", "Follow your personalized career roadmap."],
  ];

  return (
    <section className="px-8 pt-16">
      <div className="mx-auto grid max-w-7xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map(([title, description]) => (
          <div
            key={title}
            className="flex min-h-28 flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-4"
          >
            <p className="text-sm font-semibold leading-[1.45em] text-[#0F172A]">
              {title}
            </p>
            <p className="text-[11px] leading-[1.6] text-[#475569]">
              {description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function JobDiscoveryFeature() {
  const jobs = [
    [
      "A",
      "Atlassian",
      "Software Engineer",
      "Bengaluru · Hybrid · Entry level",
      "91%",
      "Python · React · SQL",
    ],
    [
      "R",
      "Razorpay",
      "Python Developer",
      "Remote · India · Full-time",
      "87%",
      "Python · Django · APIs",
    ],
    [
      "M",
      "Microsoft",
      "Software Engineer I",
      "Hyderabad · Onsite · Full-time",
      "84%",
      "Python · Data structures",
    ],
  ];

  return (
    <section className="px-8 pt-16">
      <div className="mx-auto max-w-7xl rounded-[14px] border border-[#E2E8F0] bg-white p-6">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="text-[9px] font-semibold text-[#4F46E5]">
              JOB DISCOVERY
            </p>
            <p className="mt-3 text-xl font-semibold text-[#0F172A]">
              Find roles that fit your goals and current evidence.
            </p>
            <p className="mt-2 text-[11px] text-[#475569]">
              See matched and missing skills before you decide whether to apply.
            </p>
          </div>
          <p className="shrink-0 text-[10px] font-semibold text-[#4F46E5]">
            Explore jobs →
          </p>
        </div>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {jobs.map(([initial, company, role, location, match, skills]) => (
            <div
              key={company}
              className="flex min-h-44 flex-col rounded-[10px] border border-[#E2E8F0] bg-[#F8FAFC] p-4"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EEF2FF] text-sm font-bold text-[#4F46E5]">
                  {initial}
                </div>
                <p className="text-[10px] font-medium text-[#475569]">
                  {company}
                </p>
              </div>
              <p className="mt-5 text-sm font-semibold text-[#0F172A]">
                {role}
              </p>
              <p className="mt-2 text-[9px] text-[#64748B]">{location}</p>
              <div className="mt-3 w-fit rounded-[7px] bg-[#F0FDF4] px-2 py-1 text-[9px] font-medium text-[#16A34A]">
                {match} MATCH
              </div>
              <p className="mt-4 text-[9px] font-medium text-[#475569]">
                Matched · {skills}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function AiInterviewFeatureRealProductPreview() {
  return (
    <section className="px-8 pt-16">
      <div className="mx-auto grid max-w-7xl gap-8 rounded-2xl bg-[#0F172A] px-8 py-8 lg:grid-cols-[420px_minmax(0,1fr)]">
        <div className="flex flex-col justify-center">
          <p className="text-[10px] font-semibold text-[#A5B4FC]">
            PRACTICE WITH PURPOSE
          </p>
          <p className="mt-4 max-w-md text-[26px] font-semibold leading-[1.2] text-white">
            Walk into interviews feeling prepared.
          </p>
          <p className="mt-5 max-w-md text-xs leading-[1.6] text-[#94A3B8]">
            Practice technical, behavioral and resume-based interviews with a
            focused AI interviewer. Review a transcript and useful coaching
            signals after each session.
          </p>
          <div className="mt-6 space-y-3 text-[10px] text-[#E2E8F0]">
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
        <div className="overflow-hidden rounded-xl border border-[#334155] bg-[#111A2B]">
          <div className="flex h-11 items-center justify-between bg-[#1E293B] px-4">
            <p className="text-[10px] font-medium text-white">
              Software Engineer · Technical practice
            </p>
            <div className="flex items-center gap-4 text-[9px]">
              <span className="text-[#BBF7D0]">● Connected</span>
              <span className="text-white">18:42</span>
            </div>
          </div>
          <div className="grid gap-3 p-4 sm:grid-cols-[minmax(180px,0.45fr)_minmax(260px,0.55fr)]">
            <div className="flex min-h-52 flex-col items-center justify-center rounded-[10px] border border-[#334155] bg-[#1E293B]">
              <div className="flex h-17 w-17 items-center justify-center rounded-full bg-[#334155]">
                <div className="h-9 w-9 rounded-full bg-[#CBD5E1]" />
              </div>
              <p className="mt-6 text-[8px] font-medium text-[#CBD5E1]">
                AI INTERVIEWER · LISTENING
              </p>
            </div>
            <div className="flex min-h-52 flex-col rounded-[10px] border border-[#334155] bg-[#1E293B] p-4">
              <p className="text-[8px] font-semibold text-[#A5B4FC]">
                QUESTION 04 · PROBLEM SOLVING
              </p>
              <p className="mt-5 text-[13px] font-medium leading-[1.6] text-white">
                How would you handle an API timeout while keeping the user
                experience responsive?
              </p>
              <p className="mt-auto text-[9px] leading-[1.6] text-[#94A3B8]">
                “I’d separate client timeouts from upstream retries…”
              </p>
            </div>
          </div>
          <div className="flex flex-wrap gap-3 px-4 pb-4">
            {["Mic on", "Camera on", "Transcript"].map((control) => (
              <button
                key={control}
                className="h-9 rounded-[7px] border border-[#334155] bg-[#1E293B] px-5 text-[8px] font-medium text-white"
              >
                {control}
              </button>
            ))}
            <button className="h-9 rounded-[7px] border border-[#334155] bg-[#451D26] px-5 text-[8px] font-medium text-[#FCA5A5]">
              End interview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Home;
