import Link from "next/link";
import DashboardSidebar from "./DashboardSidebar";

const metrics = [
  {
    label: "Resume score",
    value: "78",
    suffix: "/ 100",
    note: "↑ 6 since last analysis",
    noteClass: "text-[#4F46E5]",
  },
  {
    label: "Skill match",
    value: "82%",
    suffix: "",
    note: "Across 12 target roles",
    noteClass: "text-[#16A34A]",
  },
  {
    label: "Job matches",
    value: "24",
    suffix: "",
    note: "3 new this week",
    noteClass: "text-[#4F46E5]",
  },
  {
    label: "Interview readiness",
    value: "68%",
    suffix: "",
    note: "Practice recommended",
    noteClass: "text-[#D97706]",
  },
];

const readinessItems = [
  { label: "Resume optimization", value: 100 },
  { label: "Skill development", value: 65 },
  { label: "Job discovery", value: 42 },
  { label: "Interview practice", value: 30 },
];

const activityItems = [
  "Today · Resume analysis completed",
  "Yesterday · Saved ML Intern role",
  "Monday · Arrays & Strings practice",
];

export default function DashboardDesktop() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <DashboardSidebar activeItem="dashboard" />

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1360px] px-4 py-6 sm:px-6 lg:px-8">
            <header className="mb-7 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#64748B]">
                  Career workspace
                </p>
                <h1 className="mt-1 text-xl font-semibold tracking-tight text-[#172554]">
                  Dashboard
                </h1>
              </div>
              <div className="flex items-center gap-3">
                <div className="hidden h-11 w-64 items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#94A3B8] shadow-sm transition-colors hover:border-[#C7D2FE] sm:flex">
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
                  <span>Search anything</span>
                </div>
                <button
                  type="button"
                  aria-label="Notifications"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E2E8F0] bg-white text-sm text-[#475569] shadow-sm transition-colors hover:bg-[#F8FAFC]"
                >
                  ◉
                </button>
                <Link
                  href="/dashboard/profile"
                  aria-label="Open profile"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#4F46E5] transition-colors hover:bg-[#E0E7FF]"
                >
                  AM
                </Link>
              </div>
            </header>

            <section className="flex flex-col gap-5 rounded-2xl border border-[#E0E7FF] bg-gradient-to-br from-[#EEF2FF] via-white to-white p-5 shadow-sm sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div>
                <p className="text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4F46E5]">
                  Your career at a glance
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight text-[#172554] sm:text-[28px]">
                  Good morning, Aarav
                </h2>
                <p className="mt-1 text-sm text-[#64748B]">
                  Here&apos;s your career preparation overview.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <Link
                  href="/dashboard/resume-library"
                  className="rounded-lg bg-[#4F46E5] px-4 py-2.5 text-xs font-semibold text-white shadow-sm transition hover:bg-[#4338CA]"
                >
                  Upload resume
                </Link>
                <Link
                  href="/dashboard/ai-interviews"
                  className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#172554] transition hover:bg-[#F8FAFC]"
                >
                  Start interview
                </Link>
                <Link
                  href="/dashboard/job-finder"
                  className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2.5 text-xs font-semibold text-[#172554] transition hover:bg-[#F8FAFC]"
                >
                  Explore jobs
                </Link>
              </div>
            </section>

            <section
              aria-label="Career metrics"
              className="mt-5 grid grid-cols-2 gap-3 xl:grid-cols-4"
            >
              {metrics.map((metric) => (
                <article
                  key={metric.label}
                  className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-sm sm:p-5"
                >
                  <p className="text-xs font-medium text-[#64748B]">
                    {metric.label}
                  </p>
                  <div className="mt-2 flex items-baseline gap-1.5">
                    <p className="text-2xl font-semibold tracking-tight text-[#172554]">
                      {metric.value}
                    </p>
                    {metric.suffix && (
                      <p className="text-xs text-[#94A3B8]">{metric.suffix}</p>
                    )}
                  </div>
                  <p
                    className={`mt-2 text-[11px] font-medium ${metric.noteClass}`}
                  >
                    {metric.note}
                  </p>
                </article>
              ))}
            </section>

            <div className="mt-5 grid gap-5 xl:grid-cols-2">
              <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-[#172554]">
                      Latest resume analysis
                    </p>
                    <p className="mt-1 text-xs text-[#94A3B8]">
                      Analyzed 4 Dec · PDF
                    </p>
                  </div>
                  <Link
                    href="/dashboard/resume-analyzer"
                    className="text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3]"
                  >
                    View analysis →
                  </Link>
                </div>
                <p className="mt-5 text-sm font-semibold text-[#0F172A]">
                  aarav_mehta_resume.pdf
                </p>
                <p className="mt-4 text-[11px] font-medium text-[#64748B]">
                  Key skills
                </p>
                <div className="mt-2 flex flex-wrap gap-2">
                  {["Python", "SQL", "React"].map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-[#F1F5F9] px-3 py-1 text-[10px] font-medium text-[#475569]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-5 rounded-lg bg-[#F8FAFC] p-3">
                  <p className="text-[10px] font-semibold text-[#475569]">
                    Suggested improvement
                  </p>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">
                    Add measurable outcomes to two project descriptions.
                  </p>
                </div>
              </section>

              <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#172554]">
                      Readiness plan
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Progress across your career preparation.
                    </p>
                  </div>
                  <Link
                    href="/dashboard/career-roadmap"
                    className="shrink-0 text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3]"
                  >
                    View roadmap →
                  </Link>
                </div>
                <div className="mt-5 space-y-4">
                  {readinessItems.map((item) => (
                    <div key={item.label}>
                      <div className="mb-1.5 flex items-center justify-between gap-3 text-[11px]">
                        <span className="font-medium text-[#475569]">
                          {item.label}
                        </span>
                        <span className="font-semibold text-[#4F46E5]">
                          {item.value}%
                        </span>
                      </div>
                      <div className="h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
                        <div
                          className="h-full rounded-full bg-[#4F46E5]"
                          style={{ width: `${item.value}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-5 grid gap-5 2xl:grid-cols-3">
              <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex items-center justify-between gap-3">
                  <h2 className="text-sm font-semibold text-[#172554]">
                    Top job matches
                  </h2>
                  <Link
                    href="/dashboard/job-finder"
                    className="text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3]"
                  >
                    View all
                  </Link>
                </div>
                <article className="mt-4 rounded-lg bg-[#F8FAFC] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[#172554]">
                        Atlassian · Software Engineer
                      </h3>
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        Bengaluru · Hybrid · Entry level
                      </p>
                      <p className="mt-2 text-[10px] text-[#4F46E5]">
                        Python · React · SQL
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-[#F0FDF4] px-2.5 py-1 text-[10px] font-semibold text-[#16A34A]">
                      91% match
                    </span>
                  </div>
                </article>
                <article className="mt-3 rounded-lg border border-[#E2E8F0] p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-[#172554]">
                        Razorpay · Python Developer
                      </h3>
                      <p className="mt-1 text-[11px] text-[#64748B]">
                        Remote · Full-time
                      </p>
                    </div>
                    <span className="shrink-0 text-[10px] font-semibold text-[#16A34A]">
                      87% match
                    </span>
                  </div>
                </article>
              </section>

              <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-semibold text-[#172554]">
                      Interview practice
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Build confidence with a focused practice session.
                    </p>
                  </div>
                  <span className="rounded-lg bg-[#EEF2FF] px-2.5 py-1.5 text-[10px] font-semibold text-[#4F46E5]">
                    4 completed
                  </span>
                </div>
                <div className="mt-5 rounded-lg bg-[#F8FAFC] p-4">
                  <p className="text-[11px] text-[#64748B]">
                    Recent · Python fundamentals
                  </p>
                  <p className="mt-2 text-lg font-semibold text-[#172554]">
                    82{" "}
                    <span className="text-xs font-medium text-[#64748B]">
                      / 100
                    </span>
                  </p>
                  <p className="mt-1 text-[10px] text-[#64748B]">
                    Average score: 76 · 25 minutes
                  </p>
                </div>
                <Link
                  href="/dashboard/ai-interviews"
                  className="mt-4 inline-flex rounded-lg border border-[#E2E8F0] px-3 py-2 text-xs font-semibold text-[#172554] transition hover:bg-[#F8FAFC]"
                >
                  Start another interview →
                </Link>
              </section>

              <section className="rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-sm">
                <h2 className="text-sm font-semibold text-[#172554]">
                  Recent activity
                </h2>
                <ul className="mt-4 space-y-4">
                  {activityItems.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-xs leading-5 text-[#475569]"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#A5B4FC]" />
                      {item}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
