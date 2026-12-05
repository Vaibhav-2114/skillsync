import type { ReactNode } from "react";
import OnboardingHeader from "./OnboardingHeader";
import OnboardingSidebar from "./OnboardingSidebar";
import type { OnboardingStepProps } from "./types";

type ReviewSectionProps = {
  editStep: number;
  heading: string;
  onEdit: (step: number) => void;
  children: ReactNode;
};

function ReviewSection({
  editStep,
  heading,
  onEdit,
  children,
}: ReviewSectionProps) {
  return (
    <section
      aria-labelledby={`review-${editStep}-heading`}
      className="border-b border-[#E2E8F0] py-5 first:pt-0"
    >
      <div className="flex items-center justify-between gap-4">
        <h2
          id={`review-${editStep}-heading`}
          className="text-sm font-semibold text-[#172554]"
        >
          {heading}
        </h2>
        <button
          type="button"
          onClick={() => onEdit(editStep)}
          className="rounded-md px-2 py-1 text-xs font-semibold text-[#4F46E5] transition-colors hover:bg-[#EEF2FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
        >
          Edit
        </button>
      </div>
      {children}
    </section>
  );
}

function SummaryTags({ items }: { items: string[] }) {
  return (
    <ul className="mt-2 flex flex-wrap gap-2">
      {items.map((item) => (
        <li
          key={item}
          className="rounded-full border border-[#E2E8F0] bg-white px-3 py-1.5 text-[11px] font-medium text-[#475569]"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

export default function ProfileReviewStep({
  onBack,
  onContinue,
  onSkip,
  onEditStep,
}: OnboardingStepProps) {
  return (
    <div className="min-h-screen bg-[radial-gradient(ellipse_at_top_right,rgba(99,102,241,0.07),transparent_34rem)] bg-[#F8FAFC] text-[#0F172A]">
      <OnboardingHeader activeStep={6} onSkip={onSkip} />

      <div className="mx-auto grid min-h-[calc(100vh-68px)] max-w-[1600px] lg:grid-cols-[292px_minmax(0,1fr)]">
        <OnboardingSidebar activeStep={6} />

        <main className="flex min-h-[calc(100vh-68px)] min-w-0 flex-col px-5 py-8 sm:px-8 sm:py-10 lg:px-12 xl:px-16">
          <div className="mx-auto flex w-full max-w-[1180px] flex-1 flex-col">
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
                Final check <span className="px-1 text-[#C7D2FE]">/</span> 06
              </p>
              <h1 className="mt-3 text-[clamp(28px,4vw,36px)] font-semibold leading-tight tracking-[-0.035em] text-[#172554]">
                Review your profile
              </h1>
              <p className="mt-2 max-w-3xl text-sm leading-6 text-[#64748B]">
                Take a final look at your details. You can make changes now or
                update your profile later.
              </p>
            </div>

            <div className="mt-9 grid items-start gap-8 xl:grid-cols-[minmax(0,1.55fr)_minmax(260px,0.72fr)] xl:gap-12">
              <div className="min-w-0">
                <ReviewSection
                  editStep={0}
                  heading="About you"
                  onEdit={onEditStep}
                >
                  <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Career stage
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        Student
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Profile
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        Early-career candidate
                      </dd>
                    </div>
                  </dl>
                </ReviewSection>

                <ReviewSection
                  editStep={1}
                  heading="Education"
                  onEdit={onEditStep}
                >
                  <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Degree
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        B.Tech · Computer Science
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Institution
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        Northstar Institute
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Graduation
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        2026
                      </dd>
                    </div>
                  </dl>
                </ReviewSection>

                <ReviewSection
                  editStep={2}
                  heading="Career goals"
                  onEdit={onEditStep}
                >
                  <div className="mt-3">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                      Target roles
                    </p>
                    <SummaryTags
                      items={["Software Engineer", "Python Developer"]}
                    />
                  </div>
                  <div className="mt-4">
                    <p className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                      Skills and interests
                    </p>
                    <SummaryTags items={["Python", "React", "SQL"]} />
                  </div>
                  <p className="mt-4 text-xs text-[#64748B]">
                    Experience level{" "}
                    <span className="font-medium text-[#334155]">Fresher</span>
                  </p>
                </ReviewSection>

                <ReviewSection
                  editStep={3}
                  heading="Job preferences"
                  onEdit={onEditStep}
                >
                  <dl className="mt-3 grid gap-x-6 gap-y-3 sm:grid-cols-2">
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Search region
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        India
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Cities
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        Bengaluru, Hyderabad, Pune
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Work mode
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        Remote · Hybrid
                      </dd>
                    </div>
                    <div>
                      <dt className="text-[10px] font-medium uppercase tracking-wide text-[#94A3B8]">
                        Employment
                      </dt>
                      <dd className="mt-1 text-xs font-medium text-[#334155]">
                        Full-time
                      </dd>
                    </div>
                  </dl>
                </ReviewSection>

                <ReviewSection
                  editStep={4}
                  heading="Resume"
                  onEdit={onEditStep}
                >
                  <p className="mt-3 text-xs leading-5 text-[#64748B]">
                    Adding a resume is optional. You can upload or update it
                    from your profile later.
                  </p>
                </ReviewSection>
              </div>

              <aside className="border-t border-[#D9E1EC] pt-6 xl:border-l xl:border-t-0 xl:pl-8 xl:pt-0">
                <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
                  Ready to go
                </p>
                <h2 className="mt-3 text-lg font-semibold tracking-tight text-[#172554]">
                  Your profile is taking shape
                </h2>
                <p className="mt-2 text-xs leading-5 text-[#64748B]">
                  These details give SkillSync a starting point for more
                  relevant roles, preparation, and recommendations.
                </p>

                <div className="mt-6 border-y border-[#E2E8F0]">
                  {[
                    "Career stage set",
                    "Education added",
                    "Goals selected",
                    "Work preferences set",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2.5 border-b border-[#E2E8F0] py-3 last:border-b-0"
                    >
                      <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#EEF2FF] text-[#4F46E5]">
                        <svg
                          aria-hidden="true"
                          className="h-3 w-3"
                          fill="none"
                          viewBox="0 0 16 16"
                        >
                          <path
                            d="m3.5 8 3 3 6-6"
                            stroke="currentColor"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth="1.8"
                          />
                        </svg>
                      </span>
                      <span className="text-xs font-medium text-[#334155]">
                        {item}
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-[10px] leading-5 text-[#94A3B8]">
                  Your resume is optional, and you can change your details any
                  time in profile settings.
                </p>
              </aside>
            </div>

            <div className="mt-auto flex flex-col-reverse gap-4 border-t border-[#E2E8F0] pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-[11px] leading-5 text-[#64748B]">
                You can edit any section before completing setup.
              </p>
              <div className="flex items-center justify-between gap-3 sm:justify-end">
                <button
                  type="button"
                  onClick={onBack}
                  className="inline-flex h-11 items-center justify-center rounded-lg border border-[#D9E1EC] bg-white px-4 text-xs font-semibold text-[#475569] transition-colors hover:border-[#C7D2FE] hover:text-[#3730A3] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#6366F1]"
                >
                  Back
                </button>
                <button
                  type="button"
                  onClick={onContinue}
                  className="inline-flex h-11 items-center justify-center gap-2 rounded-lg bg-[#4F46E5] px-5 text-xs font-semibold text-white shadow-[0_8px_20px_rgba(79,70,229,0.2)] transition-all hover:-translate-y-0.5 hover:bg-[#4338CA] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#4F46E5]"
                >
                  Complete setup
                  <svg
                    aria-hidden="true"
                    className="h-4 w-4"
                    fill="none"
                    viewBox="0 0 20 20"
                  >
                    <path
                      d="M4 10h12m-5-5 5 5-5 5"
                      stroke="currentColor"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth="1.7"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
