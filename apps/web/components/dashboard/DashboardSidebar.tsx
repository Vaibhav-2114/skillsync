import Link from "next/link";

export type DashboardSection =
  | "dashboard"
  | "resume-analyzer"
  | "skill-gap-analysis"
  | "job-finder"
  | "ai-interviews"
  | "interview-history"
  | "career-roadmap"
  | "saved-jobs"
  | "application-tracker"
  | "profile"
  | "settings";

export type DashboardIconName =
  | "dashboard"
  | "resume"
  | "skills"
  | "jobs"
  | "interviews"
  | "history"
  | "roadmap"
  | "savedJobs"
  | "applications"
  | "profile"
  | "settings";

const navigationItems: {
  id: DashboardSection;
  label: string;
  href: string;
  icon: DashboardIconName;
}[] = [
  {
    id: "dashboard",
    label: "Dashboard",
    href: "/dashboard",
    icon: "dashboard",
  },
  {
    id: "resume-analyzer",
    label: "Resume Analyzer",
    href: "/dashboard/resume-analyzer",
    icon: "resume",
  },
  {
    id: "skill-gap-analysis",
    label: "Skill Gap Analysis",
    href: "/dashboard/skill-gap-analysis",
    icon: "skills",
  },
  {
    id: "job-finder",
    label: "Job Finder",
    href: "/dashboard/job-finder",
    icon: "jobs",
  },
  {
    id: "ai-interviews",
    label: "AI Interviews",
    href: "/dashboard/ai-interviews",
    icon: "interviews",
  },
  {
    id: "interview-history",
    label: "Interview History",
    href: "/dashboard/interview-history",
    icon: "history",
  },
  {
    id: "career-roadmap",
    label: "Career Roadmap",
    href: "/dashboard/career-roadmap",
    icon: "roadmap",
  },
  {
    id: "saved-jobs",
    label: "Saved Jobs",
    href: "/dashboard/saved-jobs",
    icon: "savedJobs",
  },
  {
    id: "application-tracker",
    label: "Application Tracker",
    href: "/dashboard/application-tracker",
    icon: "applications",
  },
  {
    id: "profile",
    label: "Profile",
    href: "/dashboard/profile",
    icon: "profile",
  },
  {
    id: "settings",
    label: "Settings",
    href: "/dashboard/settings",
    icon: "settings",
  },
];

const iconPaths: Record<DashboardIconName, string> = {
  dashboard: "M3.5 10 12 3.5 20.5 10v10h-6v-6h-5v6h-6z",
  resume: "M6 3.5h8l4 4v13H6z M14 3.5v4h4 M9 12h6 M9 15.5h6",
  skills:
    "m12 3.5 2.2 5.3 5.3 2.2-5.3 2.2-2.2 5.3-2.2-5.3-5.3-2.2 5.3-2.2z M18.5 3.5v4 M16.5 5.5h4",
  jobs: "M4 8h16v12H4z M8 8V5h8v3 M4 12h16 M10 12v2h4v-2",
  interviews: "M4 5.5h16v10H9l-5 4z M8 9h8 M8 12h5",
  history: "M12 5a7.5 7.5 0 1 1-7.2 5.4 M4 4.5v5h5 M12 8v4l2.7 1.8",
  roadmap:
    "M5 4.5h4v4H5z M15 15.5h4v4h-4z M9 6.5h2.5a3.5 3.5 0 0 1 3.5 3.5v5.5 M15 13l-2 2 2 2",
  savedJobs:
    "M20.2 8.5c0 4.2-8.2 9.5-8.2 9.5S3.8 12.7 3.8 8.5a4.5 4.5 0 0 1 8.2-2.2 4.5 4.5 0 0 1 8.2 2.2z",
  applications: "M7 5h10v3h3v12H4V8h3z M9 5V3.5h6V5 M8 13l2.4 2.4 5-5",
  profile: "M12 12a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7z M5 20a7 7 0 0 1 14 0",
  settings:
    "M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z M12 3.5v2 M12 18.5v2 M20.5 12h-2 M5.5 12h-2 M18 6l-1.4 1.4 M7.4 16.6 6 18 M18 18l-1.4-1.4 M7.4 7.4 6 6",
};

export function DashboardNavIcon({
  name,
  className = "h-5 w-5",
}: {
  name: DashboardIconName;
  className?: string;
}) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      fill="none"
      viewBox="0 0 24 24"
    >
      <path
        d={iconPaths[name]}
        stroke="currentColor"
        strokeLinecap="round"
        strokeLinejoin="round"
        strokeWidth="1.7"
      />
    </svg>
  );
}

export default function DashboardSidebar({
  activeItem,
}: {
  activeItem: DashboardSection;
}) {
  return (
    <aside className="sticky top-0 flex h-screen min-h-256 w-[228px] shrink-0 flex-col border-r border-[#E2E8F0] bg-white px-3 py-5">
      <Link
        href="/dashboard"
        className="flex items-center gap-3 px-2 text-base font-bold tracking-tight text-[#172554]"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#4F46E5] text-sm font-bold text-white">
          S
        </span>
        SkillSync
      </Link>

      <p className="mb-3 mt-8 px-2 text-[10px] font-bold uppercase tracking-[0.16em] text-[#94A3B8]">
        Career workspace
      </p>
      <nav aria-label="Dashboard" className="flex flex-col gap-1">
        {navigationItems.map((item) => {
          const isActive = item.id === activeItem;

          return (
            <Link
              key={item.id}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex min-h-10 items-center gap-3 rounded-lg px-3 text-[13px] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1] ${
                isActive
                  ? "bg-[#EEF2FF] font-semibold text-[#4F46E5]"
                  : "font-medium text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172554]"
              }`}
            >
              <span className="shrink-0">
                <DashboardNavIcon
                  name={item.icon}
                  className="h-[18px] w-[18px]"
                />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-auto">
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FAFBFF] p-3">
          <p className="text-xs font-semibold text-[#172554]">Pro plan</p>
          <p className="mt-1.5 text-[10px] text-[#64748B]">
            8 of 12 analyses used
          </p>
          <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]">
            <div className="h-full w-2/3 rounded-full bg-[#4F46E5]" />
          </div>
          <Link
            href="/dashboard/settings"
            className="mt-3 inline-block text-[10px] font-semibold text-[#4F46E5]"
          >
            Manage plan →
          </Link>
        </div>

        <div className="mt-4 flex items-center gap-3 px-2 py-2">
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF2FF] text-[11px] font-bold text-[#4F46E5]">
            AM
          </span>
          <span>
            <span className="block text-xs font-semibold text-[#172554]">
              Aarav Mehta
            </span>
            <span className="mt-0.5 block text-[10px] text-[#64748B]">
              Candidate
            </span>
          </span>
        </div>
      </div>
    </aside>
  );
}
