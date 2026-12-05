const onboardingSteps = [
  "About you",
  "Education",
  "Career goals",
  "Job preferences",
  "Resume",
  "Review",
];

type OnboardingSidebarProps = {
  activeStep: number;
};

export default function OnboardingSidebar({
  activeStep,
}: OnboardingSidebarProps) {
  return (
    <aside className="hidden border-r border-[#E2E8F0] bg-white lg:block">
      <div className="sticky top-[68px] flex min-h-[calc(100vh-68px)] flex-col px-8 py-9">
        <div>
          <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#4F46E5]">
            Profile setup
          </p>
          <p className="mt-2 text-base font-semibold tracking-tight text-[#172554]">
            Your career profile
          </p>
          <p className="mt-1.5 max-w-[210px] text-xs leading-5 text-[#64748B]">
            A few details help us tailor your workspace.
          </p>
          <ol className="relative mt-7 space-y-1 before:absolute before:bottom-7 before:left-[26px] before:top-7 before:w-px before:bg-[#E2E8F0]">
            {onboardingSteps.map((step, index) => {
              const stepNumber = index + 1;
              const isCurrentStep = stepNumber === activeStep;
              const isComplete = stepNumber < activeStep;

              return (
                <li
                  key={step}
                  aria-current={isCurrentStep ? "step" : undefined}
                  className={`relative z-[1] flex items-center gap-3 rounded-xl px-3 py-2.5 text-xs transition-colors ${
                    isCurrentStep
                      ? "bg-[#EEF2FF] font-semibold text-[#3730A3]"
                      : "text-[#64748B]"
                  }`}
                >
                  <span
                    className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[10px] font-semibold ${
                      isCurrentStep
                        ? "bg-[#4F46E5] text-white shadow-[0_3px_8px_rgba(79,70,229,0.2)]"
                        : isComplete
                          ? "bg-[#EEF2FF] text-[#4F46E5]"
                          : "border border-[#E2E8F0] bg-white text-[#64748B]"
                    }`}
                  >
                    {isComplete ? (
                      <svg
                        aria-hidden="true"
                        className="h-3.5 w-3.5"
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
                    ) : (
                      String(stepNumber).padStart(2, "0")
                    )}
                  </span>
                  {step}
                </li>
              );
            })}
          </ol>
          <div className="mt-7 flex items-start gap-3 border-l-2 border-[#C7D2FE] py-1 pl-3">
            <svg
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-[#4F46E5]"
              fill="none"
              viewBox="0 0 20 20"
            >
              <circle
                cx="10"
                cy="10"
                r="7.25"
                stroke="currentColor"
                strokeWidth="1.5"
              />
              <path
                d="M10 5.75v4.5l2.75 1.75"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="1.5"
              />
            </svg>
            <div>
              <p className="text-[11px] font-semibold text-[#334155]">
                About 2 minutes
              </p>
              <p className="mt-1 text-[10px] leading-4 text-[#64748B]">
                A few quick steps to make your workspace yours.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-auto border-t border-[#E2E8F0] pt-5">
          <div className="flex items-center justify-between text-[10px] font-medium">
            <span className="text-[#64748B]">Your progress</span>
            <span className="text-[#4F46E5]">{activeStep} of 6</span>
          </div>
          <div
            aria-label="Profile setup progress"
            aria-valuemax={6}
            aria-valuemin={0}
            aria-valuenow={activeStep}
            className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#E2E8F0]"
            role="progressbar"
          >
            <div
              className="h-full rounded-full bg-[#4F46E5] transition-[width]"
              style={{
                width: `${(activeStep / onboardingSteps.length) * 100}%`,
              }}
            />
          </div>
          <div className="mt-3 flex items-center gap-2 text-[10px] leading-4 text-[#94A3B8]">
            <svg
              aria-hidden="true"
              className="h-3.5 w-3.5 shrink-0"
              fill="none"
              viewBox="0 0 16 16"
            >
              <rect
                height="7"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.2"
                width="10"
                x="3"
                y="7"
              />
              <path
                d="M5 7V5a3 3 0 0 1 6 0v2"
                stroke="currentColor"
                strokeLinecap="round"
                strokeWidth="1.2"
              />
            </svg>
            <span>Your details are private and editable later.</span>
          </div>
        </div>
      </div>
    </aside>
  );
}
