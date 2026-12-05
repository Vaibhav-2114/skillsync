import Link from "next/link";
import DashboardSidebar from "./DashboardSidebar";

const savedJobs = [
  {
    company: "Atlassian",
    initial: "A",
    title: "Software Engineer",
    location: "Bengaluru",
    workMode: "Hybrid",
    employment: "Full-time",
    match: 91,
    saved: "Saved today",
    status: "Not applied",
    statusClass: "text-[#64748B]",
    action: "Prepare to apply",
    actionHref: "/dashboard/resume-analyzer",
  },
  {
    company: "Razorpay",
    initial: "R",
    title: "Python Developer",
    location: "Remote · India",
    workMode: "Remote",
    employment: "Full-time",
    match: 87,
    saved: "Saved yesterday",
    status: "Applied · 30 Nov",
    statusClass: "text-[#4F46E5]",
    action: "View status",
    actionHref: "/dashboard/application-tracker",
  },
  {
    company: "Microsoft",
    initial: "M",
    title: "Software Engineer I",
    location: "Hyderabad",
    workMode: "Onsite",
    employment: "Full-time",
    match: 84,
    saved: "Saved 30 Nov",
    status: "Not applied",
    statusClass: "text-[#64748B]",
    action: "Prepare to apply",
    actionHref: "/dashboard/resume-analyzer",
  },
  {
    company: "Ather Energy",
    initial: "A",
    title: "Software Intern",
    location: "Bengaluru",
    workMode: "Hybrid",
    employment: "Internship",
    match: 78,
    saved: "Saved 28 Nov",
    status: "Assessment · due 6 Dec",
    statusClass: "text-[#D97706]",
    action: "View status",
    actionHref: "/dashboard/application-tracker",
  },
  {
    company: "NVIDIA",
    initial: "N",
    title: "ML Engineer Intern",
    location: "Remote · India",
    workMode: "Remote",
    employment: "Internship",
    match: 72,
    saved: "Saved 22 Nov",
    status: "Not applied",
    statusClass: "text-[#64748B]",
    action: "Prepare to apply",
    actionHref: "/dashboard/resume-analyzer",
  },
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

function SavedJobCard({ job }: { job: (typeof savedJobs)[number] }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm transition-shadow hover:shadow-md">
      <div className="flex items-start justify-between gap-4">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EEF2FF] text-sm font-bold text-[#4F46E5]"
          >
            {job.initial}
          </span>
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#64748B]">{job.company}</p>
            <h3 className="mt-1 truncate text-sm font-semibold text-[#172554]">
              {job.title}
            </h3>
          </div>
        </div>
        <span aria-hidden="true" className="px-1 text-base text-[#4F46E5]">
          ♥
        </span>
      </div>

      <p className="mt-4 text-xs text-[#64748B]">
        {job.location} · {job.workMode} · {job.employment}
      </p>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <span
          className={`inline-flex rounded-full px-2.5 py-1 text-[10px] font-semibold ${
            job.match >= 85
              ? "bg-[#F0FDF4] text-[#16A34A]"
              : "bg-[#F8FAFC] text-[#475569]"
          }`}
        >
          {job.match}% match
        </span>
        <span className="text-[10px] text-[#94A3B8]">{job.saved}</span>
      </div>

      <p className={`mt-3 text-xs font-medium ${job.statusClass}`}>
        {job.status}
      </p>

      <div className="mt-auto flex gap-2 border-t border-[#E2E8F0] pt-4">
        <Link
          href="/dashboard/job-finder"
          className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg border border-[#E2E8F0] px-3 text-xs font-semibold text-[#475569] transition-colors hover:bg-[#F8FAFC]"
        >
          View job
        </Link>
        <Link
          href={job.actionHref}
          className="inline-flex min-h-10 flex-1 items-center justify-center rounded-lg bg-[#4F46E5] px-3 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
        >
          {job.action}
        </Link>
      </div>
    </article>
  );
}

export default function SavedJobs() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <DashboardSidebar activeItem="saved-jobs" />

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-medium text-[#64748B]"
            >
              Career workspace <span className="mx-1.5 text-[#CBD5E1]">/</span>{" "}
              <span className="text-[#4F46E5]">Saved Jobs</span>
            </nav>

            <header className="mt-5">
              <h1 className="text-2xl font-semibold tracking-tight text-[#172554] sm:text-3xl">
                Saved jobs
              </h1>
              <p className="mt-2 text-sm text-[#64748B]">
                Keep promising roles close and turn them into clear next steps.
              </p>
            </header>

            <section
              aria-label="Saved job summary"
              className="mt-6 flex flex-wrap items-center justify-between gap-5 border-y border-[#E2E8F0] py-5"
            >
              <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-semibold tracking-tight text-[#172554]">
                    12
                  </span>
                  <span className="text-xs text-[#64748B]">
                    saved opportunities
                  </span>
                </div>
                <span className="text-xs font-medium text-[#16A34A]">
                  4 strong matches
                </span>
                <span className="text-xs text-[#64748B]">
                  2 application reminders this week
                </span>
              </div>
              <Link
                href="/dashboard/application-tracker"
                className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#4F46E5] px-4 text-xs font-semibold text-white transition-colors hover:bg-[#4338CA]"
              >
                Open application tracker →
              </Link>
            </section>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex min-h-11 flex-1 items-center gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 text-sm text-[#94A3B8] shadow-sm sm:max-w-md">
                <SearchIcon />
                <span>Search saved roles or companies</span>
              </div>
              <p className="text-xs font-medium text-[#64748B]">
                Sort: <span className="text-[#172554]">Recently saved ⌄</span>
              </p>
            </div>

            <nav
              aria-label="Saved job categories"
              className="mt-5 flex flex-wrap gap-2 border-b border-[#E2E8F0] pb-3"
            >
              <span className="rounded-lg bg-[#EEF2FF] px-3 py-2 text-xs font-semibold text-[#4F46E5]">
                All saved <span className="ml-1 text-[#818CF8]">12</span>
              </span>
              <span className="rounded-lg px-3 py-2 text-xs font-medium text-[#64748B]">
                Strong match <span className="ml-1 text-[#94A3B8]">4</span>
              </span>
              <span className="rounded-lg px-3 py-2 text-xs font-medium text-[#64748B]">
                Closing soon <span className="ml-1 text-[#94A3B8]">2</span>
              </span>
              <span className="rounded-lg px-3 py-2 text-xs font-medium text-[#64748B]">
                Applied <span className="ml-1 text-[#94A3B8]">3</span>
              </span>
            </nav>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-[#172554]">
                Your saved opportunities
              </h2>
              <p className="text-xs text-[#94A3B8]">
                Showing {savedJobs.length} of 12 saved roles
              </p>
            </div>

            <section
              aria-label="Your saved jobs"
              className="mt-4 grid gap-4 sm:grid-cols-2 2xl:grid-cols-3"
            >
              {savedJobs.map((job) => (
                <SavedJobCard key={`${job.company}-${job.title}`} job={job} />
              ))}
            </section>

            <p className="mt-5 text-[11px] leading-5 text-[#94A3B8]">
              Availability and application status can change. Review the
              employer&apos;s listing before applying.
            </p>
          </div>
        </main>
      </div>
    </div>
  );
}
