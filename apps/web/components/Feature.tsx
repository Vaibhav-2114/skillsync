export default function ProductFeatureStory() {
  const features = [
    {
      title: "Intelligent resume analysis",
      description: "Strengths, structure and focused improvement suggestions.",
    },
    {
      title: "Personalized job discovery",
      description: "Relevant roles with clear skill match evidence.",
    },
    {
      title: "Skill gap detection",
      description: "See what a role asks for and what to learn next.",
    },
    {
      title: "AI video interviews",
      description: "Practice technical, HR and resume-based sessions.",
    },
    {
      title: "Interview performance reports",
      description: "Review answers, strengths and improvement areas.",
    },
    {
      title: "Personal career roadmap",
      description: "Turn insights into a realistic preparation plan.",
    },
  ];

  return (
    <section className="px-8 py-16">
      <div className="mx-auto max-w-7xl rounded-2xl border border-[#E2E8F0] bg-white px-8 py-10">
        <div className="mb-8">
          <p className="text-[22px] font-semibold leading-[1.45em] text-[#0F172A]">
            Everything you need to feel placement-ready
          </p>
          <p className="mt-2 text-xs leading-[1.45em] text-[#475569]">
            One connected career journey, from first resume review to your next
            interview.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex min-h-28 flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white px-4 py-4"
            >
              <p className="text-sm font-semibold leading-[1.45em] text-[#0F172A]">
                {feature.title}
              </p>
              <p className="text-[11px] leading-[1.6] text-[#475569]">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
