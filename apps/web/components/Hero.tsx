export default function Hero() {
  return (
    <main className="mx-auto flex max-w-7xl items-center px-8 py-7">
      <div className="grid w-full items-center gap-10 xl:grid-cols-[minmax(0,560px)_minmax(560px,610px)] xl:justify-between">
        <div className="flex flex-col items-start gap-5 rounded-xl">
          <div className="flex rounded-md bg-[#EEF2FF] px-2.5 py-1.5">
            <p className="text-[10px] font-semibold leading-[1.45em] text-[#4F46E5]">
              CAREER INTELLIGENCE, BUILT AROUND YOU
            </p>
          </div>
          <p className="max-w-140 text-[clamp(42px,4vw,52px)] font-semibold leading-[1.12] text-[#172554]">
            Your Career Journey, Powered by AI.
          </p>
          <p className="max-w-130 text-base leading-[1.6] text-[#475569]">
            Analyze your resume, discover jobs that match your skills, and
            practice real-world interviews with your personal AI interviewer.
          </p>
          <div className="flex items-start gap-3">
            <button className="h-11 rounded-lg border border-[#E2E8F0] bg-[#4F46E5] px-5 text-xs font-semibold text-white">
              Get Started Free
            </button>
            <button className="h-11 rounded-lg border border-[#E2E8F0] bg-white px-5 text-xs font-semibold text-[#0F172A]">
              Explore Features
            </button>
          </div>
          <p className="text-[11px] leading-[1.45em] text-[#64748B]">
            Designed for students, fresh graduates and early-career talent.
          </p>
        </div>
        <div className="flex w-full flex-col gap-3.5 rounded-2xl border border-[#E2E8F0] bg-white p-5">
          <div className="flex items-start justify-between">
            <p className="text-[13px] font-semibold leading-[1.45em] text-[#0F172A]">
              Career overview
            </p>
            <div className="rounded-md bg-[#EEF2FF] px-2.5 py-1.5">
              <p className="text-[10px] font-semibold leading-[1.45em] text-[#4F46E5]">
                Updated today
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-3">
              <p className="text-[10px] font-medium leading-[1.45em] text-[#475569]">
                Resume score
              </p>
              <p className="text-[22px] font-semibold leading-[1.45em] text-[#172554]">
                78 &#x2F; 100
              </p>
              <p className="text-[10px] font-medium leading-[1.45em] text-[#16A34A]">
                ↑ 6 since last review
              </p>
            </div>
            <div className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-white px-3 py-3">
              <p className="text-[10px] font-medium leading-[1.45em] text-[#475569]">
                Skill match
              </p>
              <p className="text-[22px] font-semibold leading-[1.45em] text-[#172554]">
                82%
              </p>
              <p className="text-[10px] font-medium leading-[1.45em] text-[#16A34A]">
                Strong alignment
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-1.5 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-3">
            <p className="text-[9px] font-semibold leading-[1.45em] text-[#6366F1]">
              AI INSIGHT
            </p>
            <p className="text-xs font-medium leading-[1.45em] text-[#0F172A]">
              Your Python projects align with four high-fit entry-level roles.
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl border border-[#E2E8F0] bg-white px-3 py-3">
            <div className="flex items-start justify-between gap-3">
              <p className="text-xs font-semibold leading-[1.45em] text-[#0F172A]">
                Atlassian · Software Engineer
              </p>
              <p className="text-[10px] leading-[1.45em] text-[#475569]">
                Bengaluru · Hybrid · Entry level
              </p>
            </div>
            <div className="w-fit rounded-md bg-[#EEF2FF] px-2.5 py-1.5">
              <p className="text-[10px] font-semibold leading-[1.45em] text-[#4F46E5]">
                91% MATCH
              </p>
            </div>
            <p className="text-[10px] leading-[1.45em] text-[#475569]">
              Python · React · SQL
            </p>
          </div>
          <div className="flex flex-col gap-2 rounded-xl bg-white px-3 py-2.5">
            <div className="flex items-start justify-between">
              <p className="text-[11px] font-medium leading-[1.45em] text-[#475569]">
                Interview readiness
              </p>
              <p className="text-xs font-semibold leading-[1.45em] text-[#4F46E5]">
                68%
              </p>
            </div>
            <div className="h-2 w-full rounded-full bg-[#E0E7FF]">
              <div className="h-2 w-[68%] rounded-full bg-[#4F46E5]"></div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
