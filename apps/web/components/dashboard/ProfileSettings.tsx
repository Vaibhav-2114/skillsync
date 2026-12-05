import DashboardSidebar, { type DashboardSection } from "./DashboardSidebar";

const profileSections = [
  { id: "profile-information", label: "Profile" },
  { id: "career-preferences", label: "Career preferences" },
  { id: "notifications", label: "Notifications" },
  { id: "privacy-data", label: "Privacy & data" },
];

const notifications = [
  {
    title: "Job alerts",
    description: "New roles that match your preferences",
    enabled: true,
  },
  {
    title: "Interview reports",
    description: "When an evaluation report is ready",
    enabled: true,
  },
  {
    title: "Roadmap reminders",
    description: "Weekly preparation progress",
    enabled: false,
  },
];

function NotificationToggle({
  title,
  description,
  enabled,
}: (typeof notifications)[number]) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-4 py-3">
      <span className="min-w-0">
        <span className="block text-sm font-medium text-[#172554]">
          {title}
        </span>
        <span className="mt-1 block text-xs text-[#64748B]">{description}</span>
      </span>
      <span className="relative inline-flex shrink-0">
        <input
          type="checkbox"
          defaultChecked={enabled}
          className="peer sr-only"
          aria-label={title}
        />
        <span className="h-6 w-11 rounded-full bg-[#CBD5E1] transition-colors peer-checked:bg-[#4F46E5] peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#6366F1]" />
        <span className="pointer-events-none absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform peer-checked:translate-x-5" />
      </span>
    </label>
  );
}

export default function ProfileSettings({
  activeItem = "settings",
}: {
  activeItem?: DashboardSection;
}) {
  const breadcrumb = activeItem === "profile" ? "Profile" : "Settings";

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <div className="mx-auto flex min-h-screen max-w-[1600px]">
        <DashboardSidebar activeItem={activeItem} />

        <main className="min-w-0 flex-1">
          <div className="mx-auto max-w-[1500px] px-4 py-6 sm:px-6 lg:px-8">
            <nav
              aria-label="Breadcrumb"
              className="text-xs font-medium text-[#64748B]"
            >
              Account <span className="mx-1.5 text-[#CBD5E1]">/</span>{" "}
              <span className="text-[#4F46E5]">{breadcrumb}</span>
            </nav>

            <header className="mt-5">
              <h1 className="text-2xl font-semibold tracking-tight text-[#172554] sm:text-3xl">
                Profile &amp; settings
              </h1>
              <p className="mt-2 text-sm text-[#64748B]">
                Manage the information and preferences used to personalize
                SkillSync.
              </p>
            </header>

            <div className="mt-7 grid items-start gap-5 lg:grid-cols-[220px_minmax(0,1fr)]">
              <aside className="rounded-2xl border border-[#E2E8F0] bg-white p-3 shadow-sm lg:sticky lg:top-6">
                <p className="px-3 py-2 text-[10px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  Settings
                </p>
                <nav
                  aria-label="Profile settings sections"
                  className="flex gap-1 overflow-x-auto lg:flex-col"
                >
                  {profileSections.map((section, index) => (
                    <a
                      key={section.id}
                      href={`#${section.id}`}
                      className={`shrink-0 rounded-lg px-3 py-2.5 text-xs font-medium transition-colors ${
                        index === 0
                          ? "bg-[#EEF2FF] font-semibold text-[#4F46E5]"
                          : "text-[#475569] hover:bg-[#F8FAFC] hover:text-[#172554]"
                      }`}
                    >
                      {section.label}
                    </a>
                  ))}
                </nav>
              </aside>

              <div className="min-w-0 space-y-5">
                <section
                  id="profile-information"
                  className="scroll-mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6"
                >
                  <div>
                    <h2 className="text-base font-semibold text-[#172554]">
                      Profile information
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Keep your candidate profile accurate for better role
                      matching.
                    </p>
                  </div>

                  <div className="mt-5 flex items-center gap-3">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-[#EEF2FF] text-sm font-bold text-[#4F46E5]">
                      AM
                    </span>
                    <div>
                      <button
                        type="button"
                        className="text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3]"
                      >
                        Change photo
                      </button>
                      <p className="mt-1 text-[11px] text-[#94A3B8]">
                        PNG or JPG · optional
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <label className="block text-xs font-medium text-[#475569]">
                      Full name
                      <input
                        defaultValue="Aarav Mehta"
                        className="mt-2 h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#172554] outline-none transition focus:border-[#818CF8] focus:ring-2 focus:ring-[#EEF2FF]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#475569]">
                      Email
                      <input
                        type="email"
                        defaultValue="aarav.mehta@example.com"
                        className="mt-2 h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#172554] outline-none transition focus:border-[#818CF8] focus:ring-2 focus:ring-[#EEF2FF]"
                      />
                    </label>
                    <label className="block text-xs font-medium text-[#475569] sm:col-span-2 xl:col-span-1">
                      University
                      <input
                        defaultValue="Northstar Institute"
                        className="mt-2 h-10 w-full rounded-lg border border-[#E2E8F0] bg-white px-3 text-sm text-[#172554] outline-none transition focus:border-[#818CF8] focus:ring-2 focus:ring-[#EEF2FF]"
                      />
                    </label>
                  </div>
                </section>

                <section
                  id="career-preferences"
                  className="scroll-mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6"
                >
                  <div>
                    <h2 className="text-base font-semibold text-[#172554]">
                      Career preferences
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Roles and locations you are working toward.
                    </p>
                  </div>

                  <div className="mt-5">
                    <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#94A3B8]">
                      Target roles
                    </p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {[
                        "Software Engineer",
                        "Python Developer",
                        "ML Engineer",
                      ].map((role) => (
                        <span
                          key={role}
                          className="rounded-lg bg-[#EEF2FF] px-3 py-2 text-xs font-medium text-[#4F46E5]"
                        >
                          {role}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5 grid gap-5 border-t border-[#E2E8F0] pt-4 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#94A3B8]">
                        Preferred locations
                      </p>
                      <p className="mt-2 text-sm text-[#334155]">
                        India · Bengaluru · Remote · Hybrid
                      </p>
                    </div>
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[0.1em] text-[#94A3B8]">
                        Employment type
                      </p>
                      <p className="mt-2 text-sm text-[#334155]">
                        Full-time · Internship
                      </p>
                    </div>
                  </div>
                </section>

                <section
                  id="notifications"
                  className="scroll-mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6"
                >
                  <div>
                    <h2 className="text-base font-semibold text-[#172554]">
                      Notifications
                    </h2>
                    <p className="mt-1 text-xs text-[#64748B]">
                      Choose the updates you want to receive.
                    </p>
                  </div>
                  <div className="mt-3 divide-y divide-[#F1F5F9]">
                    {notifications.map((notification) => (
                      <NotificationToggle
                        key={notification.title}
                        {...notification}
                      />
                    ))}
                  </div>
                </section>

                <section
                  id="privacy-data"
                  className="scroll-mt-6 rounded-2xl border border-[#E2E8F0] bg-white p-5 shadow-sm sm:p-6"
                >
                  <h2 className="text-base font-semibold text-[#172554]">
                    Privacy &amp; data
                  </h2>
                  <p className="mt-1 text-xs leading-5 text-[#64748B]">
                    Export your information or manage resume and interview
                    history retention.
                  </p>
                  <div className="mt-5 flex flex-wrap gap-3 border-t border-[#E2E8F0] pt-4">
                    <button
                      type="button"
                      className="text-xs font-semibold text-[#4F46E5] hover:text-[#3730A3]"
                    >
                      Export my data →
                    </button>
                    <button
                      type="button"
                      className="text-xs font-semibold text-[#DC2626] hover:text-[#B91C1C]"
                    >
                      Delete account
                    </button>
                  </div>
                </section>

                <div className="flex flex-col-reverse gap-3 pb-6 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] leading-5 text-[#94A3B8]">
                    Review your changes before saving.
                  </p>
                  <button
                    type="button"
                    className="inline-flex min-h-10 items-center justify-center rounded-lg bg-[#4F46E5] px-5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#4338CA]"
                  >
                    Save changes
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
