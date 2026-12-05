import Link from "next/link";
import DashboardSidebar from "./DashboardSidebar";

const stages = [
  {
    name: "Interested",
    count: 2,
    tone: "bg-[#818CF8]",
    applications: [
      {
        company: "Ather Energy",
        initial: "A",
        role: "Software Intern",
        detail: "Saved 2 Dec · Bengaluru",
        nextStep: "Tailor resume",
        href: "/dashboard/resume-analyzer",
      },
      {
        company: "NVIDIA",
        initial: "N",
        role: "ML Engineer Intern",
        detail: "Saved 28 Nov · Remote",
        nextStep: "Review role fit",
        href: "/dashboard/skill-gap-analysis",
      },
    ],
  },
  {
    name: "Applied",
    count: 2,
    tone: "bg-[#6366F1]",
    applications: [
      {
        company: "Razorpay",
        initial: "R",
        role: "Python Developer",
        detail: "Applied 30 Nov · Remote",
        nextStep: "Follow up 8 Dec",
        href: "/dashboard/application-tracker",
      },
      {
        company: "Microsoft",
        initial: "M",
        role: "Software Engineer I",
        detail: "Applied 27 Nov · Hyderabad",
        nextStep: "Application received",
        href: "/dashboard/application-tracker",
      },
    ],
  },
  {
    name: "Assessment",
    count: 1,
    tone: "bg-[#F59E0B]",
    applications: [
      {
        company: "Zerodha",
        initial: "Z",
        role: "Backend Developer",
        detail: "Assessment due 6 Dec",
        nextStep: "Complete coding task",
        href: "/dashboard/ai-interviews",
      },
    ],
  },
  {
    name: "Interview",
    count: 1,
    tone: "bg-[#8B5CF6]",
    applications: [
      {
        company: "Atlassian",
        initial: "A",
        role: "Software Engineer",
        detail: "Technical round · 9 Dec",
        nextStep: "Review interview prep",
        href: "/dashboard/ai-interviews",
      },
    ],
  },
  { name: "Offer", count: 0, tone: "bg-[#16A34A]", applications: [] },
  { name: "Closed", count: 0, tone: "bg-[#94A3B8]", applications: [] },
];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-[18px] w-[18px] shrink-0"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        cx="10.8"
        cy="10.8"
        r="6.3"
        stroke="currentColor"
        strokeWidth="1.7"
      />
      <path
        d="m15.4 15.4 4.1 4.1"
        stroke="currentColor"
        strokeLinecap="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function ApplicationTracker() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <DashboardSidebar activeItem="application-tracker" />

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-medium text-[#64748B]"
            >
              Career workspace <span className="mx-1.5 text-[#CBD5E1]">/</span>{" "}
              <span className="text-[#4F46E5]">Application Tracker</span>
            </nav>

            <header className="mt-5 flex flex-wrap items-end justify-between gap-4">
              <div>
                <h1 className="text-2xl font-semibold tracking-tight text-[#172554] sm:text-3xl">
                  Application tracker
                </h1>
                <p className="mt-2 text-sm text-[#64748B]">
                  Keep every opportunity moving, from first interest to final
                  decision.
                </p>
              </div>
              <button
                type="button"
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#4F46E5] px-4 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
              >
                + Add application
              </button>
            </header>

            <section
              aria-label="Application overview"
              className="mt-6 flex flex-wrap items-center gap-x-8 gap-y-3 border-y border-[#E2E8F0] py-4"
            >
              <p className="text-sm font-semibold text-[#172554]">
                6 active applications
              </p>
              <p className="text-xs text-[#64748B]">
                <span className="font-semibold text-[#D97706]">2</span> next
                actions
              </p>
              <p className="text-xs text-[#64748B]">
                <span className="font-semibold text-[#4F46E5]">1</span>{" "}
                interview this week
              </p>
            </section>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#E2E8F0] bg-white p-1 shadow-sm">
                <span className="rounded-lg bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4F46E5]">
                  Board
                </span>
                <span className="rounded-lg px-3 py-2 text-xs font-medium text-[#64748B]">
                  List
                </span>
              </div>
              <div className="flex min-h-10 items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-3.5 text-xs text-[#94A3B8] shadow-sm sm:w-72">
                <SearchIcon />
                <span>Search applications</span>
              </div>
            </div>

            <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#172554]">
                Your pipeline
              </h2>
              <p className="text-xs text-[#64748B]">
                Move through each stage at your pace
              </p>
            </div>

            <div aria-label="Application stages">
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
                {stages.map((stage) => (
                  <section
                    key={stage.name}
                    aria-label={`${stage.name}: ${stage.count} applications`}
                    className="flex min-h-[360px] min-w-0 flex-col rounded-2xl bg-[#F1F5F9] p-2 sm:p-2.5"
                  >
                    <header className="mb-3 flex items-center justify-between gap-1.5 px-1">
                      <div className="flex min-w-0 items-center gap-2">
                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 shrink-0 rounded-full ${stage.tone}`}
                        />
                        <h3 className="truncate text-xs font-semibold text-[#334155]">
                          {stage.name}
                        </h3>
                      </div>
                      <span className="flex h-6 min-w-6 items-center justify-center rounded-full border border-[#E2E8F0] bg-white px-1.5 text-[10px] font-semibold text-[#64748B]">
                        {stage.count}
                      </span>
                    </header>

                    <div className="flex flex-1 flex-col gap-3">
                      {stage.applications.map((application) => (
                        <article
                          key={`${application.company}-${application.role}`}
                          className="min-w-0 rounded-xl border border-[#E2E8F0] bg-white p-2.5 shadow-sm transition-shadow hover:shadow-md sm:p-3"
                        >
                          <div className="flex min-w-0 items-center gap-2">
                            <span
                              aria-hidden="true"
                              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#EEF2FF] text-xs font-bold text-[#4F46E5]"
                            >
                              {application.initial}
                            </span>
                            <p className="truncate text-[10px] font-medium text-[#475569]">
                              {application.company}
                            </p>
                          </div>
                          <h4 className="mt-3 text-[11px] font-semibold leading-4 text-[#172554]">
                            {application.role}
                          </h4>
                          <p className="mt-2 min-h-8 text-[9px] leading-4 text-[#64748B]">
                            {application.detail}
                          </p>
                          <Link
                            href={application.href}
                            className="mt-3 inline-flex w-full items-center justify-between gap-1 border-t border-[#E2E8F0] pt-3 text-[9px] font-semibold text-[#4F46E5] transition-colors hover:text-[#3730A3]"
                          >
                            {application.nextStep}
                            <span aria-hidden="true">→</span>
                          </Link>
                        </article>
                      ))}

                      {stage.count === 0 && (
                        <div className="flex min-h-28 flex-col items-center justify-center rounded-xl border border-dashed border-[#CBD5E1] px-3 text-center">
                          <p className="text-xs font-medium text-[#64748B]">
                            No applications yet
                          </p>
                          <p className="mt-1 text-[10px] text-[#94A3B8]">
                            Roles will appear here as you progress
                          </p>
                        </div>
                      )}
                    </div>
                  </section>
                ))}
              </div>
            </div>

            <p className="mt-2 text-[11px] leading-5 text-[#94A3B8]">
              Keep your next action up to date as each application progresses.
              Example roles are shown for illustration.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
