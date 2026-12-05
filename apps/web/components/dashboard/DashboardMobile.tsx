import Link from "next/link";
import { DashboardNavIcon, type DashboardIconName } from "./DashboardSidebar";

const mobileNavigationItems: {
  label: string;
  href: string;
  icon: DashboardIconName;
  iconLeft: number;
  labelLeft: number;
}[] = [
  {
    label: "Home",
    href: "/dashboard",
    icon: "dashboard",
    iconLeft: 25,
    labelLeft: 21,
  },
  {
    label: "Jobs",
    href: "/dashboard/job-finder",
    icon: "jobs",
    iconLeft: 116,
    labelLeft: 112,
  },
  {
    label: "Practice",
    href: "/dashboard/ai-interviews",
    icon: "interviews",
    iconLeft: 207,
    labelLeft: 203,
  },
  {
    label: "Plan",
    href: "/dashboard/career-roadmap",
    icon: "roadmap",
    iconLeft: 298,
    labelLeft: 294,
  },
];

export default function DashboardMobile() {
  return (
    <div className="rounded-[18px] border border-[#E2E8F0] bg-[#F8FAFC] min-w-screen min-h-screen overflow-hidden">
      <div className="border border-[#E2E8F0] bg-[#FFF] w-full h-16 absolute left-0 top-0 overflow-hidden"></div>
      <div className="rounded-[9px] bg-[#4F46E5] w-7 h-7 absolute left-[18px] top-[18px] overflow-hidden"></div>
      <p className="text-[#172554] font-inter text-base font-bold w-[140px] h-[19px] absolute left-14 top-[22px]">
        SkillSync
      </p>
      <div className="rounded-[15px] border border-[#E2E8F0] bg-[#FFF] w-[30px] h-[30px] absolute left-[310px] top-[17px] overflow-hidden"></div>
      <p className="text-[#4F46E5] font-inter text-[15px] font-bold w-4 h-[18px] absolute left-80 top-[21px]">
        •
      </p>
      <div className="rounded-[15px] bg-[#EEF2FF] w-[30px] h-[30px] absolute left-[350px] top-[17px] overflow-hidden"></div>
      <p className="text-[#4F46E5] font-inter text-[8px] font-bold w-[22px] h-2.5 absolute left-[354px] top-[26px]">
        AM
      </p>
      <p className="text-[#0F172A] font-inter text-[21px] font-semibold w-[340px] h-[25px] absolute left-[18px] top-[82px]">
        Good morning, Aarav
      </p>
      <p className="text-[#475569] font-inter text-[11px] w-[340px] h-[13px] absolute left-[18px] top-[114px]">
        Your career preparation at a glance.
      </p>
      <div className="rounded-[9px] bg-[#4F46E5] w-[354px] h-[42px] absolute left-[18px] top-[148px] overflow-hidden"></div>
      <Link
        href="/dashboard/ai-interviews"
        className="text-[#FFF] font-inter text-xs font-semibold w-[190px] h-[15px] absolute left-[105px] top-[161px]"
      >
        Start an AI interview
      </Link>
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[354px] h-28 absolute left-[18px] top-[206px] overflow-hidden">
        <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[200px] h-[11px] absolute left-4 top-[15px]">
          RESUME SCORE
        </p>
        <p className="text-[#172554] font-inter text-[31px] font-bold w-20 h-[38px] absolute left-4 top-[39px]">
          78
        </p>
        <p className="text-[#64748B] font-inter text-[10px] w-[50px] h-3 absolute left-[72px] top-[55px]">
          &#x2F; 100
        </p>
        <p className="text-[#16A34A] font-inter text-[10px] font-medium w-[180px] h-3 absolute left-4 top-[82px]">
          ↑ 6 since last review
        </p>
        <div className="rounded-[36px] bg-[#EEF2FF] w-[72px] h-[72px] absolute left-[254px] top-[21px] overflow-hidden"></div>
        <div className="rounded-[36px] bg-[#4F46E5] w-[72px] h-[72px] absolute left-[254px] top-[21px] overflow-hidden"></div>
        <div className="rounded-[27px] bg-[#FFF] w-[54px] h-[54px] absolute left-[263px] top-[30px] overflow-hidden"></div>
        <p className="text-[#4F46E5] font-inter text-[15px] font-bold w-8 h-[18px] absolute left-[276px] top-[49px]">
          78
        </p>
      </div>
      <div className="inline-flex pt-0 pr-1.5 pb-2 pl-0 items-start gap-[9px] bg-[#F8FAFC] w-[354px] h-[84px] absolute left-[18px] top-[330px] overflow-hidden">
        <div className="flex pt-3 pr-2 pb-[18px] pl-2.5 flex-col items-start gap-3.5 rounded-[10px] border border-[#E2E8F0] bg-[#FFF] w-[110px] h-[76px] absolute left-0 top-0 overflow-hidden">
          <p className="text-[#64748B] font-inter text-[8px] font-semibold w-[92px] h-2.5">
            SKILL MATCH
          </p>
          <p className="text-[#172554] font-inter text-lg font-bold w-[92px] h-[22px]">
            82%
          </p>
        </div>
        <div className="flex pt-3 pr-2 pb-[18px] pl-2.5 flex-col items-start gap-3.5 rounded-[10px] border border-[#E2E8F0] bg-[#FFF] w-[110px] h-[76px] absolute left-[119px] top-0 overflow-hidden">
          <p className="text-[#64748B] font-inter text-[8px] font-semibold w-[92px] h-2.5">
            JOB MATCHES
          </p>
          <p className="text-[#172554] font-inter text-lg font-bold w-[92px] h-[22px]">
            24
          </p>
        </div>
        <div className="flex pt-3 pr-2 pb-[18px] pl-2.5 flex-col items-start gap-3.5 rounded-[10px] border border-[#E2E8F0] bg-[#FFF] w-[110px] h-[76px] absolute left-[238px] top-0 overflow-hidden">
          <p className="text-[#64748B] font-inter text-[8px] font-semibold w-[92px] h-2.5">
            READINESS
          </p>
          <p className="text-[#172554] font-inter text-lg font-bold w-[92px] h-[22px]">
            68%
          </p>
        </div>
      </div>
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[354px] h-[148px] absolute left-[18px] top-[430px] overflow-hidden">
        <p className="text-[#0F172A] font-inter text-sm font-semibold w-[260px] h-[17px] absolute left-[15px] top-[13px]">
          Top opportunity
        </p>
        <p className="text-[#0F172A] font-inter text-[13px] font-semibold w-[260px] h-4 absolute left-[15px] top-[42px]">
          Software Engineer
        </p>
        <p className="text-[#475569] font-inter text-[10px] w-[300px] h-3 absolute left-[15px] top-[67px]">
          Atlassian · Bengaluru · Hybrid
        </p>
        <p className="text-[#64748B] font-inter text-[9px] w-[280px] h-[11px] absolute left-[15px] top-[92px]">
          Python · React · SQL
        </p>
        <div className="rounded-[7px] bg-[#F0FDF4] w-[91px] h-6 absolute left-[247px] top-[39px] overflow-hidden"></div>
        <p className="text-[#16A34A] font-inter text-[9px] font-semibold w-[76px] h-[11px] absolute left-[257px] top-[45px]">
          91% match
        </p>
        <Link
          href="/dashboard/job-finder"
          className="text-[#4F46E5] font-inter text-[10px] font-semibold w-[200px] h-3 absolute left-[15px] top-[119px]"
        >
          View opportunity →
        </Link>
      </div>
      <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[354px] h-[119px] absolute left-[18px] top-[590px] overflow-hidden">
        <p className="text-[#0F172A] font-inter text-sm font-semibold w-[260px] h-[17px] absolute left-[15px] top-[13px]">
          Your readiness plan
        </p>
        <p className="text-[#475569] font-inter text-[10px] w-[300px] h-3 absolute left-[15px] top-[39px]">
          A little progress each day adds up.
        </p>
        <p className="text-[#64748B] font-inter text-[9px] w-[115px] h-[11px] absolute left-[15px] top-[67px]">
          Resume
        </p>
        <p className="text-[#475569] font-inter text-[9px] font-medium w-[35px] h-[11px] absolute left-[302px] top-[67px]">
          100%
        </p>
        <div className="rounded-sm bg-[#E2E8F0] w-[324px] h-1 absolute left-[15px] top-[79px] overflow-hidden"></div>
        <div className="rounded-sm bg-[#4F46E5] w-[324px] h-1 absolute left-[15px] top-[79px] overflow-hidden"></div>
        <p className="text-[#64748B] font-inter text-[9px] w-[115px] h-[11px] absolute left-[15px] top-[83px]">
          Skills
        </p>
        <p className="text-[#475569] font-inter text-[9px] font-medium w-[35px] h-[11px] absolute left-[302px] top-[83px]">
          65%
        </p>
        <div className="rounded-sm bg-[#E2E8F0] w-[324px] h-1 absolute left-[15px] top-[95px] overflow-hidden"></div>
        <div className="rounded-sm bg-[#4F46E5] w-[211px] h-1 absolute left-[15px] top-[95px] overflow-hidden"></div>
        <p className="text-[#64748B] font-inter text-[9px] w-[115px] h-[11px] absolute left-[15px] top-[99px]">
          Interviews
        </p>
        <p className="text-[#475569] font-inter text-[9px] font-medium w-[35px] h-[11px] absolute left-[302px] top-[99px]">
          30%
        </p>
        <div className="rounded-sm bg-[#E2E8F0] w-[324px] h-1 absolute left-[15px] top-[111px] overflow-hidden"></div>
        <div className="rounded-sm bg-[#4F46E5] w-[97px] h-1 absolute left-[15px] top-[111px] overflow-hidden"></div>
      </div>
      <div className="border border-[#E2E8F0] bg-[#FFF] w-full h-[84px] absolute left-0 top-[760px] overflow-hidden"></div>
      {mobileNavigationItems.map((item, index) => {
        const isActive = index === 0;

        return (
          <div key={item.href}>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              aria-label={item.label}
              className={`absolute top-[774px] flex h-6 w-10 items-center justify-center ${
                isActive ? "text-[#4F46E5]" : "text-[#64748B]"
              }`}
              style={{ left: item.iconLeft }}
            >
              <DashboardNavIcon
                name={item.icon}
                className="h-[18px] w-[18px]"
              />
            </Link>
            <Link
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`absolute top-[803px] h-[11px] w-14 text-[10px] ${
                isActive ? "font-semibold text-[#4F46E5]" : "text-[#64748B]"
              }`}
              style={{ left: item.labelLeft }}
            >
              {item.label}
            </Link>
          </div>
        );
      })}
    </div>
  );
}
