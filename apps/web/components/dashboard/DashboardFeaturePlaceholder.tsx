import DashboardSidebar, { type DashboardSection } from "./DashboardSidebar";

type DashboardFeaturePlaceholderProps = {
  title: string;
  description: string;
  activeItem: DashboardSection;
};

export default function DashboardFeaturePlaceholder({
  title,
  description,
  activeItem,
}: DashboardFeaturePlaceholderProps) {
  return (
    <div className="flex min-h-screen bg-[#F8FAFC] font-inter text-[#0F172A]">
      <DashboardSidebar activeItem={activeItem} />
      <main className="min-w-0 flex-1 px-5 py-8 sm:px-8">
        <div className="mx-auto max-w-5xl">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#4F46E5]">
            Career workspace
          </p>
          <h1 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">
            {title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm leading-6 text-[#475569]">
            {description}
          </p>
          <p className="mt-6 rounded-lg border border-[#E2E8F0] bg-white p-4 text-sm leading-6 text-[#64748B]">
            The supplied dashboard includes navigation for this area but does
            not yet contain a dedicated screen for it.
          </p>
        </div>
      </main>
    </div>
  );
}
