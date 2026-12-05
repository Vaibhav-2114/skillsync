import Link from "next/link";

const Navbar = () => {
  return (
    <div className="sticky top-0 z-50 h-16 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="mx-auto flex h-full max-w-7xl items-center justify-between px-8">
        <div className="flex items-center gap-2.5 text-xl font-bold tracking-tight text-[#172554]">
          <div className="flex h-8 w-8 items-center justify-center rounded-[10px] bg-[#4f46e5] text-sm text-white shadow-[0_6px_18px_rgba(79,70,229,0.24)]">
            S
          </div>
          SkillSync
        </div>
        <nav aria-label="Main navigation" className="hidden lg:block">
          <ul className="flex items-center gap-7 text-[13px] font-medium text-slate-500">
            {[
              "Product",
              "Features",
              "How it works",
              "For students",
              "Pricing",
              "Resources",
            ].map((item) => (
              <li key={item}>
                <button className="transition-colors hover:text-[#4f46e5]">
                  {item}
                </button>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-5">
          <Link
            href="/auth"
            className="hidden text-sm font-medium text-slate-600 sm:block"
          >
            Sign in
          </Link>
          <Link
            href="/auth?mode=signUp"
            className="flex h-10 items-center rounded-lg bg-[#4f46e5] px-5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(79,70,229,0.22)] transition-all hover:-translate-y-0.5 hover:bg-[#4338ca]"
          >
            Get started
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
