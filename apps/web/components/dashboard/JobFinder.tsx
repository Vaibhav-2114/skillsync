import DashboardSidebar from "./DashboardSidebar";

const filters = [
  { title: "Country", options: ["India", "International"], selected: "India" },
  { title: "Work mode", options: ["Remote", "Hybrid", "Onsite"] },
  { title: "Employment", options: ["Full-time", "Internship"] },
  { title: "Experience", options: ["Fresher", "Entry-level"] },
  { title: "Job type", options: ["Engineering", "Data & AI"] },
];

const jobs = [
  {
    company: "Atlassian",
    initial: "A",
    title: "Software Engineer",
    location: "Bengaluru",
    mode: "Hybrid",
    employment: "Full-time",
    match: 91,
    skills: "Python · React · SQL",
    gap: "Node.js",
    selected: true,
  },
  {
    company: "Razorpay",
    initial: "R",
    title: "Python Developer",
    location: "Remote",
    mode: "Remote",
    employment: "Full-time",
    match: 87,
    skills: "Python · Django · APIs",
    gap: "AWS",
  },
  {
    company: "Microsoft",
    initial: "M",
    title: "Software Engineer I",
    location: "Hyderabad",
    mode: "Onsite",
    employment: "Full-time",
    match: 84,
    skills: "Python · Data structures",
    gap: "Azure",
  },
  {
    company: "Ather Energy",
    initial: "A",
    title: "Software Intern",
    location: "Bengaluru",
    mode: "Hybrid",
    employment: "Internship",
    match: 78,
    skills: "Python · SQL",
    gap: "Docker",
  },
];

function SearchIcon() {
  return (
    <svg
      aria-hidden="true"
      className="h-5 w-5 shrink-0"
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

function FilterPanel() {
  return (
    <aside className="border-b border-[#E2E8F0] pb-5 lg:border-r lg:border-b-0 lg:pb-0 lg:pr-5">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-sm font-semibold text-[#172554]">Filters</h2>
        <span className="text-xs font-medium text-[#4F46E5]">Clear</span>
      </div>
      <div className="space-y-6">
        {filters.map((filter) => (
          <fieldset key={filter.title}>
            <legend className="mb-3 text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
              {filter.title}
            </legend>
            <div className="space-y-2.5">
              {filter.options.map((option) => {
                const isSelected = filter.selected === option;

                return (
                  <div
                    key={option}
                    className="flex items-center gap-2.5 text-xs text-[#475569]"
                  >
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded border ${
                        isSelected
                          ? "border-[#4F46E5] bg-[#4F46E5] text-[10px] font-bold text-white"
                          : "border-[#CBD5E1] bg-white"
                      }`}
                    >
                      {isSelected ? "✓" : ""}
                    </span>
                    {option}
                  </div>
                );
              })}
            </div>
          </fieldset>
        ))}
      </div>
    </aside>
  );
}

function JobCard({ job }: { job: (typeof jobs)[number] }) {
  return (
    <article
      className={`relative p-4 transition-colors ${
        job.selected ? "bg-[#F5F7FF]" : "bg-white hover:bg-[#F8FAFC]"
      }`}
    >
      {job.selected && (
        <span
          aria-hidden="true"
          className="absolute inset-y-0 left-0 w-1 bg-[#4F46E5]"
        />
      )}
      <div className="flex items-start gap-3">
        <span
          aria-hidden="true"
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F1F5F9] text-sm font-bold text-[#4F46E5]"
        >
          {job.initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-start justify-between gap-2">
            <div>
              <h3 className="text-sm font-semibold text-[#172554]">
                {job.title}
              </h3>
              <p className="mt-1 text-xs text-[#64748B]">{job.company}</p>
            </div>
            <span className="rounded-full bg-[#F0FDF4] px-3 py-1 text-[10px] font-semibold text-[#16A34A]">
              {job.match}% match
            </span>
          </div>
          <p className="mt-2.5 text-[11px] text-[#64748B]">
            {job.location} · {job.mode} · {job.employment}
          </p>
          <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-[10px]">
            <span className="font-medium text-[#16A34A]">
              Matched: {job.skills}
            </span>
            <span className="font-medium text-[#D97706]">
              To learn: {job.gap}
            </span>
          </div>
        </div>
        <span
          aria-hidden="true"
          className="hidden h-9 w-9 shrink-0 items-center justify-center rounded-lg text-lg text-[#64748B] transition-colors hover:bg-white hover:text-[#4F46E5] sm:flex"
        >
          ♡
        </span>
      </div>
    </article>
  );
}

function SelectedJobDetails() {
  return (
    <aside>
      <h2 className="text-base font-semibold text-[#172554]">
        Software Engineer
      </h2>
      <p className="mt-1.5 text-xs text-[#64748B]">
        Atlassian · Bengaluru, India
      </p>
      <span className="mt-4 inline-flex rounded-full bg-[#EEF2FF] px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#4F46E5]">
        Hybrid · Full-time
      </span>
      <p className="mt-4 text-[11px] text-[#94A3B8]">
        Listed 2 days ago · Source: company careers page
      </p>

      <div className="mt-6 border-t border-[#E2E8F0] pt-5">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-[#172554]">
            Your role alignment
          </h3>
          <span className="text-sm font-bold text-[#16A34A]">91%</span>
        </div>
        <div
          aria-label="91% role alignment"
          className="mt-3 h-2 overflow-hidden rounded-full bg-[#E2E8F0]"
          role="img"
        >
          <div className="h-full w-[91%] rounded-full bg-[#16A34A]" />
        </div>
      </div>

      <div className="mt-6">
        <h3 className="text-xs font-semibold text-[#16A34A]">Matched skills</h3>
        <ul className="mt-3 space-y-2.5 text-[11px] leading-5 text-[#475569]">
          <li>✓ Python · demonstrated in Inventory Forecasting</li>
          <li>✓ React · used in Campus Connect</li>
          <li>✓ SQL · project and coursework evidence</li>
        </ul>
      </div>

      <div className="mt-6">
        <h3 className="text-xs font-semibold text-[#D97706]">
          Skills to strengthen
        </h3>
        <ul className="mt-3 space-y-2.5 text-[11px] leading-5 text-[#475569]">
          <li>○ Node.js · required in role description</li>
          <li>○ Cloud deployment · preferred</li>
        </ul>
      </div>

      <div className="mt-6 border-t border-[#E2E8F0] pt-5">
        <h3 className="text-sm font-semibold text-[#172554]">Role overview</h3>
        <p className="mt-2 text-xs leading-5 text-[#64748B]">
          Build and maintain customer-facing product experiences. Work with
          engineering, product, and design to ship reliable features.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2 sm:flex-row xl:flex-col 2xl:flex-row">
        <span className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#4F46E5] px-4 text-xs font-semibold text-white">
          View original job
        </span>
        <span className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#EEF2FF] px-4 text-xs font-semibold text-[#4F46E5]">
          Prepare for this job →
        </span>
      </div>
      <p className="mt-3 text-[10px] leading-4 text-[#94A3B8]">
        Job details can change. Review the employer&apos;s source listing before
        applying.
      </p>
    </aside>
  );
}

export default function JobFinder() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <DashboardSidebar activeItem="job-finder" />

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-medium text-[#64748B]"
            >
              Career workspace <span className="mx-1.5 text-[#CBD5E1]">/</span>{" "}
              <span className="text-[#4F46E5]">Job Finder</span>
            </nav>

            <header className="mt-5">
              <h1 className="text-2xl font-semibold tracking-tight text-[#172554] sm:text-3xl">
                Find opportunities that match your potential.
              </h1>
              <p className="mt-2 text-sm text-[#64748B]">
                Personalized roles with clear match evidence from your candidate
                profile.
              </p>
            </header>

            <section
              aria-label="Job search"
              className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm sm:flex-row sm:items-center sm:p-2.5"
            >
              <div className="flex min-h-11 min-w-0 flex-1 items-center gap-3 px-2 sm:px-3">
                <span className="text-[#64748B]">
                  <SearchIcon />
                </span>
                <span className="text-sm text-[#94A3B8]">
                  Role, skill or company
                </span>
              </div>
              <div className="hidden h-8 w-px bg-[#E2E8F0] sm:block" />
              <div className="flex min-h-11 items-center gap-3 border-t border-[#F1F5F9] px-2 sm:w-56 sm:border-0 sm:px-3">
                <span aria-hidden="true" className="text-sm text-[#64748B]">
                  ⌖
                </span>
                <span className="text-xs font-medium text-[#475569]">
                  India · Any location
                </span>
              </div>
              <span className="inline-flex min-h-11 items-center justify-center rounded-xl bg-[#4F46E5] px-6 text-xs font-semibold text-white shadow-sm">
                Search jobs
              </span>
            </section>

            <div className="mt-4 flex flex-wrap items-center gap-2">
              {[
                "Software Engineer",
                "Entry level",
                "Hybrid + remote",
                "India",
              ].map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg bg-[#EEF2FF] px-3 py-1.5 text-[11px] font-medium text-[#4F46E5]"
                >
                  {tag}
                </span>
              ))}
              <span className="px-2 py-1 text-xs font-medium text-[#4F46E5]">
                Clear all
              </span>
            </div>

            <div className="mb-3 mt-6 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm font-semibold text-[#172554]">
                24 roles matched your profile
              </p>
              <p className="text-xs font-medium text-[#64748B]">
                Sort: <span className="text-[#172554]">Best match ⌄</span>
              </p>
            </div>

            <div className="grid items-start gap-4 lg:grid-cols-[200px_minmax(0,1fr)] xl:grid-cols-[190px_minmax(0,1.2fr)_minmax(300px,0.95fr)] xl:gap-0">
              <FilterPanel />
              <section
                aria-label="Matching jobs"
                className="divide-y divide-[#E2E8F0] border-y border-[#E2E8F0] bg-white/70"
              >
                {jobs.map((job) => (
                  <JobCard key={`${job.company}-${job.title}`} job={job} />
                ))}
              </section>
              <div className="border-t border-[#E2E8F0] pt-5 lg:col-span-2 xl:col-span-1 xl:border-t-0 xl:border-l xl:pt-0 xl:pl-5">
                <SelectedJobDetails />
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
