export default function InterviewPracticeSection() {
  return (
    <section className="px-8 py-8">
      <div className="relative mx-auto grid max-w-7xl gap-8 overflow-hidden rounded-3xl bg-[#0F172A] px-8 py-8 shadow-[0_30px_70px_rgba(15,23,42,0.16)] lg:grid-cols-[380px_minmax(0,1fr)]">
        <div className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#4F46E5]/10 blur-3xl" />
        <div className="relative z-10 flex flex-col justify-center">
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A5B4FC]">
            PRACTICE WITH PURPOSE
          </p>
          <p className="mt-4 max-w-md text-[30px] font-semibold leading-[1.12] tracking-tight text-white">
            Walk into interviews feeling prepared.
          </p>
          <p className="mt-4 max-w-md text-[13px] leading-[1.7] text-[#A6B2C5]">
            Practice technical, behavioral and resume-based interviews with a
            focused AI interviewer. Review a transcript and useful coaching
            signals after each session.
          </p>
          <div className="mt-5 space-y-3 text-[11px] text-[#E2E8F0]">
            <p>
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-[#A5B4FC]" />
              Choose a target role and difficulty
            </p>
            <p>
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-[#16A34A]" />
              Check your camera and microphone first
            </p>
            <p>
              <span className="mr-3 inline-block h-2 w-2 rounded-full bg-[#16A34A]" />
              Review your answers after each session
            </p>
          </div>
        </div>
        <div className="relative z-10 overflow-hidden rounded-2xl border border-[#344258] bg-[#111A2B] shadow-[0_18px_50px_rgba(0,0,0,0.18)]">
          <div className="flex min-h-12 items-center justify-between gap-3 border-b border-[#344258] bg-[#1B2638] px-4">
            <p className="text-[11px] font-medium text-[#F8FAFC]">
              Software Engineer · Technical practice
            </p>
            <div className="flex shrink-0 items-center gap-3 text-[10px]">
              <span className="flex items-center gap-1.5 text-[#BBF7D0]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#4ADE80]" />
                Connected
              </span>
              <span className="text-[#CBD5E1]">18:42</span>
            </div>
          </div>
          <div className="grid gap-3 p-3 sm:grid-cols-[minmax(150px,0.8fr)_minmax(0,1.2fr)]">
            <div className="flex min-h-56 flex-col items-center justify-center rounded-xl border border-[#344258] bg-[radial-gradient(ellipse_at_top,#34415a_0%,#202c40_58%,#1b2638_100%)] p-4">
              <div className="flex h-20 w-20 items-center justify-center rounded-full border border-white/10 bg-[#6574A1] shadow-[0_0_0_8px_rgba(148,163,184,0.08)]">
                <svg
                  aria-hidden="true"
                  className="h-12 w-12 text-[#E2E8F0]"
                  fill="currentColor"
                  viewBox="0 0 48 48"
                >
                  <circle cx="24" cy="17" r="8" />
                  <path d="M9 42c.9-9.2 6.7-14 15-14s14.1 4.8 15 14H9Z" />
                </svg>
              </div>
              <p className="mt-5 text-[12px] font-semibold text-white">
                AI Interviewer
              </p>
              <div className="mt-2 flex items-center gap-2 text-[10px] text-[#A6B2C5]">
                <span className="flex h-4 items-center gap-0.5">
                  <span className="h-1.5 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-3 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-2 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-3.5 w-0.5 rounded-full bg-[#A5B4FC]" />
                  <span className="h-2 w-0.5 rounded-full bg-[#A5B4FC]" />
                </span>
                Listening
              </div>
            </div>
            <div className="flex min-h-56 flex-col rounded-xl border border-[#344258] bg-[#1B2638] p-4">
              <p className="text-[9px] font-bold uppercase tracking-[0.14em] text-[#A5B4FC]">
                Question 04 <span className="px-1 text-[#64748B]">/</span>{" "}
                Problem solving
              </p>
              <p className="mt-4 text-[14px] font-medium leading-[1.55] text-white">
                How would you handle an API timeout while keeping the user
                experience responsive?
              </p>
              <div className="mt-auto rounded-lg border border-[#344258] bg-[#111A2B]/70 px-3 py-2.5">
                <p className="text-[8px] font-bold uppercase tracking-[0.12em] text-[#94A3B8]">
                  Your response
                </p>
                <p className="mt-1.5 text-[10px] leading-[1.5] text-[#CBD5E1]">
                  “I’d separate client timeouts from upstream retries…”
                </p>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="h-1 flex-1 rounded-full bg-[#334155]">
                  <div className="h-1 w-1/2 rounded-full bg-[#818CF8]" />
                </div>
                <span className="text-[9px] text-[#94A3B8]">4 of 8</span>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#344258] px-3 py-3">
            <div className="flex flex-wrap gap-2">
              {["Mic on", "Camera on", "Transcript"].map((control) => (
                <button
                  key={control}
                  className="h-8 rounded-lg border border-[#3B485D] bg-[#202C40] px-3 text-[10px] font-medium text-[#E2E8F0] transition-colors hover:bg-[#2B3950]"
                >
                  {control}
                </button>
              ))}
            </div>
            <button className="h-8 rounded-lg border border-[#713A45] bg-[#482832] px-3 text-[10px] font-medium text-[#FCA5A5] transition-colors hover:bg-[#5A303B]">
              End interview
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
