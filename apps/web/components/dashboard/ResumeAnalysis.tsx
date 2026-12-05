import DashboardSidebar from "./DashboardSidebar";

export default function ResumeAnalysis() {
  return (
    <div className="flex justify-start items-start bg-[#F8FAFC] min-w-screen h-screen min-h-256 overflow-hidden">
      <DashboardSidebar activeItem="resume-analyzer" />
      <div className="shrink-0 bg-[#F8FAFC] w-[1212px] h-full overflow-hidden relative">
        <p className="text-[#64748B] font-inter text-xs w-[690px] h-[15px] absolute left-7 top-[23px]">
          Career workspace &#x2F; Resume Analyzer &#x2F; Analysis
        </p>
        <p className="text-[#0F172A] font-inter text-3xl font-semibold w-[600px] h-9 absolute left-7 top-[58px]">
          Resume analysis
        </p>
        <p className="text-[#475569] font-inter text-sm w-[780px] h-[17px] absolute left-7 top-[103px]">
          A clear review of your resume quality, evidence and next best
          improvements.
        </p>
        <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#EEF2FF] w-[132px] h-[25px] absolute left-[1000px] top-[65px] overflow-hidden">
          <p className="shrink-0 text-[#4F46E5] font-inter text-[11px] font-medium w-[114px] h-[13px]">
            DEMO ANALYSIS
          </p>
        </button>
        <div className="rounded-lg border border-[#E2E8F0] bg-[#FFF] w-[150px] h-9 absolute left-[1047px] top-[100px] overflow-hidden"></div>
        <p className="text-[#0F172A] font-inter text-xs font-medium w-32 h-[15px] absolute left-[1060px] top-[110px]">
          Download report
        </p>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[1160px] h-[170px] absolute left-7 top-[145px] overflow-hidden">
          <p className="text-[#475569] font-inter text-[13px] font-medium w-[340px] h-4 absolute left-5 top-5">
            Estimated resume quality
          </p>
          <p className="text-[#172554] font-inter text-[52px] font-bold w-[110px] h-[63px] absolute left-5 top-12">
            78
          </p>
          <p className="text-[#64748B] font-inter text-base w-20 h-[19px] absolute left-[92px] top-[79px]">
            &#x2F; 100
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#F0FDF4] w-[190px] h-[25px] absolute left-5 top-[120px] overflow-hidden">
            <p className="shrink-0 text-[#16A34A] font-inter text-[11px] font-medium w-[172px] h-[13px]">
              ↑ 6 points since last review
            </p>
          </button>
          <p className="text-[#64748B] font-inter text-[11px] w-[520px] h-[13px] absolute left-[238px] top-[126px]">
            Product assessment only · not an ATS score or hiring prediction
          </p>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[250px] top-[22px]">
            Structure
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[434px] top-[22px]">
            86
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[250px] top-[47px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-[172px] h-[7px] absolute left-[250px] top-[47px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[470px] top-[22px]">
            Skills
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[654px] top-[22px]">
            82
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[470px] top-[47px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-[164px] h-[7px] absolute left-[470px] top-[47px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[690px] top-[22px]">
            Experience
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[874px] top-[22px]">
            74
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[690px] top-[47px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-[148px] h-[7px] absolute left-[690px] top-[47px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[910px] top-[22px]">
            Projects
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[1094px] top-[22px]">
            91
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[910px] top-[47px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-[182px] h-[7px] absolute left-[910px] top-[47px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[250px] top-[90px]">
            Education
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[434px] top-[90px]">
            88
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[250px] top-[115px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-44 h-[7px] absolute left-[250px] top-[115px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[470px] top-[90px]">
            Keywords
          </p>
          <p className="text-[#D97706] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[654px] top-[90px]">
            66
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[470px] top-[115px] overflow-hidden"></div>
          <div className="rounded bg-[#D97706] w-[132px] h-[7px] absolute left-[470px] top-[115px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-[690px] top-[90px]">
            Readability
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[30px] h-[15px] absolute left-[874px] top-[90px]">
            79
          </p>
          <div className="rounded bg-[#E2E8F0] w-[200px] h-[7px] absolute left-[690px] top-[115px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-[158px] h-[7px] absolute left-[690px] top-[115px] overflow-hidden"></div>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[558px] h-[179px] absolute left-7 top-[333px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-80 h-[21px] absolute left-[18px] top-[17px]">
            What’s working well
          </p>
          <div className="rounded bg-[#16A34A] w-[7px] h-[7px] absolute left-[19px] top-[57px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs w-[492px] h-[15px] absolute left-9 top-[53px]">
            Projects use measurable outcomes and clear technology context.
          </p>
          <div className="rounded bg-[#16A34A] w-[7px] h-[7px] absolute left-[19px] top-[91px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs w-[492px] h-[15px] absolute left-9 top-[87px]">
            Education and skills are easy to scan.
          </p>
          <div className="rounded bg-[#16A34A] w-[7px] h-[7px] absolute left-[19px] top-[125px] overflow-hidden"></div>
          <p className="text-[#475569] font-inter text-xs w-[492px] h-[15px] absolute left-9 top-[121px]">
            Strong project variety across Python and web development.
          </p>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[586px] h-[179px] absolute left-[602px] top-[333px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-80 h-[21px] absolute left-[18px] top-[17px]">
            Priority improvements
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[68px] h-[25px] absolute left-[18px] top-[53px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[11px] font-medium w-[50px] h-[13px]">
              High
            </p>
          </button>
          <p className="text-[#475569] font-inter text-xs w-[455px] h-[15px] absolute left-[101px] top-[58px]">
            Add role-specific keywords to your summary
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FFFBEB] w-[68px] h-[25px] absolute left-[18px] top-[87px] overflow-hidden">
            <p className="shrink-0 text-[#D97706] font-inter text-[11px] font-medium w-[50px] h-[13px]">
              Medium
            </p>
          </button>
          <p className="text-[#475569] font-inter text-xs w-[455px] h-[15px] absolute left-[101px] top-[92px]">
            Quantify impact in two project descriptions
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#EEF2FF] w-[68px] h-[25px] absolute left-[18px] top-[121px] overflow-hidden">
            <p className="shrink-0 text-[#4F46E5] font-inter text-[11px] font-medium w-[50px] h-[13px]">
              Low
            </p>
          </button>
          <p className="text-[#475569] font-inter text-xs w-[455px] h-[15px] absolute left-[101px] top-[126px]">
            Move technical skills above coursework
          </p>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[558px] h-[270px] absolute left-7 top-[530px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-[350px] h-[21px] absolute left-[18px] top-[17px]">
            Extracted candidate profile
          </p>
          <p className="text-[#64748B] font-inter text-[11px] w-[500px] h-[13px] absolute left-[18px] top-11">
            Review extracted information before using it for matching.
          </p>
          <p className="text-[#64748B] font-inter text-[10px] font-semibold w-[130px] h-3 absolute left-[18px] top-[75px]">
            EDUCATION
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-medium w-[370px] h-[15px] absolute left-[156px] top-[73px]">
            B.Tech · Computer Science
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[370px] h-3 absolute left-[156px] top-[92px]">
            Northstar Institute · 2026
          </p>
          <p className="text-[#64748B] font-inter text-[10px] font-semibold w-[130px] h-3 absolute left-[18px] top-[120px]">
            EXPERIENCE
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-medium w-[370px] h-[15px] absolute left-[156px] top-[118px]">
            Software Engineering Intern
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[370px] h-3 absolute left-[156px] top-[137px]">
            Northstar Labs · May–Aug 2025
          </p>
          <p className="text-[#64748B] font-inter text-[10px] font-semibold w-[130px] h-3 absolute left-[18px] top-[165px]">
            PROJECTS
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-medium w-[370px] h-[15px] absolute left-[156px] top-[163px]">
            Campus Connect · Smart Inventory
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[370px] h-3 absolute left-[156px] top-[182px]">
            Python · React · PostgreSQL
          </p>
          <p className="text-[#64748B] font-inter text-[10px] font-semibold w-[130px] h-3 absolute left-[18px] top-[210px]">
            SKILLS
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-medium w-[370px] h-[15px] absolute left-[156px] top-52">
            Python · SQL · React · Git
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[370px] h-3 absolute left-[156px] top-[227px]">
            Evidence extracted from resume
          </p>
          <div className="rounded-[7px] border border-[#E2E8F0] bg-[#FFF] w-[140px] h-[30px] absolute left-[397px] top-3.5 overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[11px] font-medium w-[118px] h-[13px] absolute left-[408px] top-[22px]">
            Edit details
          </p>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[586px] h-[270px] absolute left-[602px] top-[530px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-[310px] h-[21px] absolute left-[18px] top-[17px]">
            Project insights
          </p>
          <p className="text-[#64748B] font-inter text-[11px] w-[470px] h-[13px] absolute left-[18px] top-11">
            Detected projects and evidence to strengthen.
          </p>
          <p className="text-[#0F172A] font-inter text-[13px] font-semibold w-[500px] h-4 absolute left-[18px] top-[77px]">
            Campus Connect
          </p>
          <p className="text-[#475569] font-inter text-[11px] w-[530px] h-[13px] absolute left-[18px] top-[101px]">
            Built a React portal for 300+ students; add your individual
            contribution.
          </p>
          <p className="text-[#4F46E5] font-inter text-[10px] font-medium w-[530px] h-3 absolute left-[18px] top-[139px]">
            React · Node.js · PostgreSQL
          </p>
          <div className="bg-[#E2E8F0] w-[548px] h-px absolute left-[18px] top-[153px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[13px] font-semibold w-[500px] h-4 absolute left-[18px] top-40">
            Smart Inventory Forecast
          </p>
          <p className="text-[#475569] font-inter text-[11px] w-[530px] h-[13px] absolute left-[18px] top-[184px]">
            Trained a demand model; include evaluation metrics and baseline.
          </p>
          <p className="text-[#4F46E5] font-inter text-[10px] font-medium w-[530px] h-3 absolute left-[18px] top-[222px]">
            Python · scikit-learn · Pandas
          </p>
        </div>
        <div className="rounded-xl bg-[#EEF2FF] w-[1160px] h-[132px] absolute left-7 top-[818px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-[380px] h-[21px] absolute left-[18px] top-[17px]">
            Recommended next steps
          </p>
          <p className="text-[#475569] font-inter text-xs w-[720px] h-[15px] absolute left-[18px] top-[46px]">
            Start with the highest-impact edits, then re-run your analysis to
            review the changes.
          </p>
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFF] w-[220px] h-[34px] absolute left-[18px] top-20 overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[11px] font-bold w-4 h-[13px] absolute left-[30px] top-[88px]">
            1
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[170px] h-[13px] absolute left-14 top-[88px]">
            Add keywords
          </p>
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFF] w-[220px] h-[34px] absolute left-[258px] top-20 overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[11px] font-bold w-4 h-[13px] absolute left-[270px] top-[88px]">
            2
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[170px] h-[13px] absolute left-[296px] top-[88px]">
            Quantify project impact
          </p>
          <div className="rounded-lg border border-[#E2E8F0] bg-[#FFF] w-[220px] h-[34px] absolute left-[498px] top-20 overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[11px] font-bold w-4 h-[13px] absolute left-[510px] top-[88px]">
            3
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[170px] h-[13px] absolute left-[536px] top-[88px]">
            Reanalyze
          </p>
        </div>
      </div>
    </div>
  );
}
