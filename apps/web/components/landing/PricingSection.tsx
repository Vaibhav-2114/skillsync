import Link from "next/link";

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

export default function PricingSection() {
  return (
    <>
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
      <section className="px-8 pb-12">
        <div className="mx-auto grid max-w-7xl gap-4 md:grid-cols-3">
          {plans.map((plan) => (
            <article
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
                    className={`text-[10px] font-bold uppercase tracking-[0.16em] ${plan.featured ? "text-[#A5B4FC]" : "text-[#4F46E5]"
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
                className={`mt-3 text-[12px] leading-[1.65] ${plan.featured ? "text-[#CBD5E1]" : "text-[#64748B]"
                  }`}
              >
                {plan.description}
              </p>
              <ul className="mt-6 flex-1 space-y-3 border-t border-current/10 pt-5">
                {plan.features.map((feature) => (
                  <li
                    key={feature}
                    className={`flex items-start gap-2.5 text-[11px] leading-[1.5] ${plan.featured ? "text-[#E2E8F0]" : "text-[#475569]"
                      }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`font-semibold ${plan.featured ? "text-[#A5B4FC]" : "text-[#4F46E5]"
                        }`}
                    >
                      ✓
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
              <Link href="/auth?mode=signUp">
                <button
                  className={
                    plan.featured
                      ? "mt-6 h-11 rounded-lg bg-white w-full px-4 text-xs font-semibold text-[#172554] transition-colors hover:bg-[#EEF2FF]"
                      : "mt-6 h-11 rounded-lg border w-full border-[#D9E1EC] bg-white px-4 text-xs font-semibold text-[#172554] transition-colors hover:border-[#A5B4FC] hover:bg-[#FAFAFF]"
                  }
                >
                  {plan.action} <span aria-hidden="true">→</span>
                </button>
              </Link>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
