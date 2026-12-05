import DashboardSidebar from "./DashboardSidebar";

export default function SkillGapAnalysis() {
  return (
    <div className="flex justify-start items-start bg-[#F8FAFC] min-w-screen h-screen min-h-256 overflow-hidden">
      <DashboardSidebar activeItem="skill-gap-analysis" />
      <div className="shrink-0 bg-[#F8FAFC] w-[1212px] h-full overflow-hidden relative">
        <p className="text-[#64748B] font-inter text-xs w-[680px] h-[15px] absolute left-7 top-[23px]">
          Career workspace &#x2F; Skill Gap Analysis
        </p>
        <p className="text-[#0F172A] font-inter text-3xl font-semibold w-[600px] h-9 absolute left-7 top-[58px]">
          Role alignment
        </p>
        <p className="text-[#475569] font-inter text-sm w-[820px] h-[17px] absolute left-7 top-[103px]">
          See how the evidence in your profile compares with this role’s
          requirements.
        </p>
        <div className="rounded-lg border border-[#E2E8F0] bg-[#FFF] w-[156px] h-9 absolute left-[1032px] top-[61px] overflow-hidden"></div>
        <p className="text-[#4F46E5] font-inter text-[11px] font-medium w-[138px] h-[13px] absolute left-[1045px] top-[71px]">
          Change target role
        </p>
        <div className="rounded-[11px] border border-[#E2E8F0] bg-[#FFF] w-[1160px] h-[82px] absolute left-7 top-[145px] overflow-hidden">
          <div className="rounded-xl bg-[#EEF2FF] w-11 h-11 absolute left-[18px] top-[18px] overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-base font-bold w-5 h-[19px] absolute left-[31px] top-[30px]">
            N
          </p>
          <p className="text-[#0F172A] font-inter text-[15px] font-semibold w-[650px] h-[18px] absolute left-[78px] top-[18px]">
            Software Engineer · Northstar Labs
          </p>
          <p className="text-[#64748B] font-inter text-[11px] w-[750px] h-[13px] absolute left-[78px] top-[45px]">
            Bengaluru · Hybrid · Entry level · Job description analyzed 4 Dec
            2026
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#EEF2FF] w-[157px] h-6 absolute left-[950px] top-[27px] overflow-hidden">
            <p className="shrink-0 text-[#4F46E5] font-inter text-[10px] font-medium w-[139px] h-3">
              72% ALIGNMENT
            </p>
          </button>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[340px] h-[174px] absolute left-7 top-[245px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[15px] font-semibold w-[250px] h-[18px] absolute left-[18px] top-[17px]">
            Overall alignment
          </p>
          <div className="rounded-[46px] bg-[#EEF2FF] w-[92px] h-[92px] absolute left-[18px] top-[53px] overflow-hidden"></div>
          <div className="rounded-[46px] bg-[#4F46E5] w-[92px] h-[92px] absolute left-[18px] top-[53px] overflow-hidden"></div>
          <div className="rounded-[36px] bg-[#FFF] w-[72px] h-[72px] absolute left-7 top-[63px] overflow-hidden"></div>
          <p className="text-[#172554] font-inter text-[26px] font-bold w-[53px] h-[31px] absolute left-10 top-20">
            72
          </p>
          <p className="text-[#64748B] font-inter text-[9px] w-8 h-[11px] absolute left-[93px] top-[95px]">
            &#x2F;100
          </p>
          <p className="text-[#475569] font-inter text-xs font-medium w-[185px] h-[15px] absolute left-32 top-[62px]">
            Evidence coverage
          </p>
          <p className="text-[#64748B] font-inter text-[11px] w-[135px] h-[13px] absolute left-32 top-[91px]">
            Required skills
          </p>
          <p className="text-[#16A34A] font-inter text-[11px] font-semibold w-[45px] h-[13px] absolute left-[274px] top-[91px]">
            78%
          </p>
          <div className="rounded-[3px] bg-[#E2E8F0] w-[190px] h-1.5 absolute left-32 top-[113px] overflow-hidden"></div>
          <div className="rounded-[3px] bg-[#16A34A] w-[148px] h-1.5 absolute left-32 top-[113px] overflow-hidden"></div>
          <p className="text-[#64748B] font-inter text-[11px] w-[135px] h-[13px] absolute left-32 top-[132px]">
            Preferred skills
          </p>
          <p className="text-[#D97706] font-inter text-[11px] font-semibold w-[45px] h-[13px] absolute left-[274px] top-[132px]">
            61%
          </p>
          <div className="rounded-[3px] bg-[#E2E8F0] w-[190px] h-1.5 absolute left-32 top-[154px] overflow-hidden"></div>
          <div className="rounded-[3px] bg-[#D97706] w-[116px] h-1.5 absolute left-32 top-[154px] overflow-hidden"></div>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[470px] h-[174px] absolute left-96 top-[245px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[15px] font-semibold w-[330px] h-[18px] absolute left-[18px] top-[17px]">
            Coverage by skill group
          </p>
          <p className="text-[#64748B] font-inter text-[10px] w-[390px] h-3 absolute left-[18px] top-[43px]">
            Profile evidence detected in the uploaded resume
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[145px] h-3 absolute left-[18px] top-[75px]">
            Programming
          </p>
          <div className="rounded bg-[#E2E8F0] w-[235px] h-[7px] absolute left-[164px] top-[78px] overflow-hidden"></div>
          <div className="rounded bg-[#4F46E5] w-[193px] h-[7px] absolute left-[164px] top-[78px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[10px] font-medium w-[42px] h-3 absolute left-[408px] top-[75px]">
            82%
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[145px] h-3 absolute left-[18px] top-[98px]">
            Data &amp; APIs
          </p>
          <div className="rounded bg-[#E2E8F0] w-[235px] h-[7px] absolute left-[164px] top-[101px] overflow-hidden"></div>
          <div className="rounded bg-[#D97706] w-40 h-[7px] absolute left-[164px] top-[101px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[10px] font-medium w-[42px] h-3 absolute left-[408px] top-[98px]">
            68%
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[145px] h-3 absolute left-[18px] top-[121px]">
            Engineering practice
          </p>
          <div className="rounded bg-[#E2E8F0] w-[235px] h-[7px] absolute left-[164px] top-[124px] overflow-hidden"></div>
          <div className="rounded bg-[#DC2626] w-[129px] h-[7px] absolute left-[164px] top-[124px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[10px] font-medium w-[42px] h-3 absolute left-[408px] top-[121px]">
            55%
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[145px] h-3 absolute left-[18px] top-36">
            Collaboration
          </p>
          <div className="rounded bg-[#E2E8F0] w-[235px] h-[7px] absolute left-[164px] top-[147px] overflow-hidden"></div>
          <div className="rounded bg-[#16A34A] w-[179px] h-[7px] absolute left-[164px] top-[147px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[10px] font-medium w-[42px] h-3 absolute left-[408px] top-36">
            76%
          </p>
        </div>
        <div className="rounded-xl bg-[#EEF2FF] w-[318px] h-[174px] absolute left-[870px] top-[245px] overflow-hidden">
          <p className="text-[#172554] font-inter text-sm font-semibold w-[260px] h-[17px] absolute left-[18px] top-[18px]">
            How to read this
          </p>
          <p className="text-[#475569] font-inter text-xs w-[277px] h-[45px] absolute left-[18px] top-[50px]">
            Alignment reflects skills and evidence found in your profile
            compared with the job description. It does not measure technical
            proficiency.
          </p>
          <p className="text-[#64748B] font-inter text-[10px] font-medium w-[270px] h-3 absolute left-[18px] top-[136px]">
            Review each signal before prioritizing.
          </p>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[770px] h-[416px] absolute left-7 top-[438px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-[400px] h-[21px] absolute left-[18px] top-4">
            Skill-by-skill evidence
          </p>
          <p className="text-[#64748B] font-inter text-[10px] w-[500px] h-3 absolute left-[18px] top-[43px]">
            Matched skills include traceable resume evidence.
          </p>
          <div className="rounded-md bg-[#F8FAFC] w-[742px] h-[34px] absolute left-3.5 top-[71px] overflow-hidden"></div>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[138px] h-[11px] absolute left-6 top-[81px]">
            SKILL
          </p>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[100px] h-[11px] absolute left-44 top-[81px]">
            IMPORTANCE
          </p>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[215px] h-[11px] absolute left-[292px] top-[81px]">
            PROFILE EVIDENCE
          </p>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[190px] h-[11px] absolute left-[534px] top-[81px]">
            NEXT ACTION
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[142px] h-[13px] absolute left-6 top-[114px]">
            Python
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[77px] h-6 absolute left-44 top-[111px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[10px] font-medium w-[59px] h-3">
              REQUIRED
            </p>
          </button>
          <p className="text-[#475569] font-inter text-[10px] w-[232px] h-3 absolute left-[292px] top-[114px]">
            Inventory forecasting project
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#F0FDF4] w-[74px] h-6 absolute left-[534px] top-[111px] overflow-hidden">
            <p className="shrink-0 text-[#16A34A] font-inter text-[10px] font-medium w-14 h-3">
              MATCHED
            </p>
          </button>
          <div className="bg-[#E2E8F0] w-[730px] h-px absolute left-[18px] top-[154px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[142px] h-[13px] absolute left-6 top-[161px]">
            REST APIs
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[77px] h-6 absolute left-44 top-[158px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[10px] font-medium w-[59px] h-3">
              REQUIRED
            </p>
          </button>
          <p className="text-[#475569] font-inter text-[10px] w-[232px] h-3 absolute left-[292px] top-[161px]">
            Campus Connect project
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#F0FDF4] w-[74px] h-6 absolute left-[534px] top-[158px] overflow-hidden">
            <p className="shrink-0 text-[#16A34A] font-inter text-[10px] font-medium w-14 h-3">
              MATCHED
            </p>
          </button>
          <div className="bg-[#E2E8F0] w-[730px] h-px absolute left-[18px] top-[201px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[142px] h-[13px] absolute left-6 top-52">
            SQL
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[77px] h-6 absolute left-44 top-[205px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[10px] font-medium w-[59px] h-3">
              REQUIRED
            </p>
          </button>
          <p className="text-[#475569] font-inter text-[10px] w-[232px] h-3 absolute left-[292px] top-52">
            Coursework + project query
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FFFBEB] w-[68px] h-6 absolute left-[534px] top-[205px] overflow-hidden">
            <p className="shrink-0 text-[#D97706] font-inter text-[10px] font-medium w-[50px] h-3">
              PARTIAL
            </p>
          </button>
          <div className="bg-[#E2E8F0] w-[730px] h-px absolute left-[18px] top-[248px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[142px] h-[13px] absolute left-6 top-[255px]">
            Unit testing
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[77px] h-6 absolute left-44 top-[252px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[10px] font-medium w-[59px] h-3">
              REQUIRED
            </p>
          </button>
          <p className="text-[#475569] font-inter text-[10px] w-[232px] h-3 absolute left-[292px] top-[255px]">
            No explicit test evidence
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[68px] h-6 absolute left-[534px] top-[252px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[10px] font-medium w-[50px] h-3">
              MISSING
            </p>
          </button>
          <div className="bg-[#E2E8F0] w-[730px] h-px absolute left-[18px] top-[295px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[142px] h-[13px] absolute left-6 top-[302px]">
            Cloud deployment
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#F8FAFC] w-[81px] h-6 absolute left-44 top-[299px] overflow-hidden">
            <p className="shrink-0 text-[#64748B] font-inter text-[10px] font-medium w-[63px] h-3">
              PREFERRED
            </p>
          </button>
          <p className="text-[#475569] font-inter text-[10px] w-[232px] h-3 absolute left-[292px] top-[302px]">
            No deployment evidence
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FEF2F2] w-[68px] h-6 absolute left-[534px] top-[299px] overflow-hidden">
            <p className="shrink-0 text-[#DC2626] font-inter text-[10px] font-medium w-[50px] h-3">
              MISSING
            </p>
          </button>
          <div className="bg-[#E2E8F0] w-[730px] h-px absolute left-[18px] top-[342px] overflow-hidden"></div>
          <p className="text-[#0F172A] font-inter text-[11px] font-medium w-[142px] h-[13px] absolute left-6 top-[349px]">
            Code review
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#F8FAFC] w-[81px] h-6 absolute left-44 top-[346px] overflow-hidden">
            <p className="shrink-0 text-[#64748B] font-inter text-[10px] font-medium w-[63px] h-3">
              PREFERRED
            </p>
          </button>
          <p className="text-[#475569] font-inter text-[10px] w-[232px] h-3 absolute left-[292px] top-[349px]">
            Internship collaboration
          </p>
          <button className="cursor-pointer text-nowrap flex pt-[5px] pr-[9px] pb-[7px] pl-[9px] justify-center items-center rounded-[7px] bg-[#FFFBEB] w-[68px] h-6 absolute left-[534px] top-[346px] overflow-hidden">
            <p className="shrink-0 text-[#D97706] font-inter text-[10px] font-medium w-[50px] h-3">
              PARTIAL
            </p>
          </button>
        </div>
        <div className="rounded-xl border border-[#E2E8F0] bg-[#FFF] w-[370px] h-[244px] absolute left-[818px] top-[438px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-[330px] h-[21px] absolute left-[18px] top-4">
            Priority learning areas
          </p>
          <p className="text-[#64748B] font-inter text-[10px] w-[330px] h-3 absolute left-[18px] top-11">
            Focus on requirements without clear evidence.
          </p>
          <p className="text-[#4F46E5] font-inter text-[11px] font-bold w-[26px] h-[13px] absolute left-[18px] top-[76px]">
            01
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-semibold w-[280px] h-[13px] absolute left-[54px] top-[76px]">
            Unit testing with pytest
          </p>
          <p className="text-[#64748B] font-inter text-[9px] w-[275px] h-[11px] absolute left-[54px] top-24">
            Required · no resume evidence
          </p>
          <p className="text-[#475569] font-inter text-[9px] w-[75px] h-[11px] absolute left-[281px] top-[114px]">
            ~3 hours
          </p>
          <div className="bg-[#E2E8F0] w-[334px] h-px absolute left-[18px] top-[125px] overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[11px] font-bold w-[26px] h-[13px] absolute left-[18px] top-[133px]">
            02
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-semibold w-[280px] h-[13px] absolute left-[54px] top-[133px]">
            Deploy a REST API
          </p>
          <p className="text-[#64748B] font-inter text-[9px] w-[275px] h-[11px] absolute left-[54px] top-[153px]">
            Preferred · evidence gap
          </p>
          <p className="text-[#475569] font-inter text-[9px] w-[75px] h-[11px] absolute left-[281px] top-[171px]">
            ~5 hours
          </p>
          <div className="bg-[#E2E8F0] w-[334px] h-px absolute left-[18px] top-[182px] overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[11px] font-bold w-[26px] h-[13px] absolute left-[18px] top-[190px]">
            03
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-semibold w-[280px] h-[13px] absolute left-[54px] top-[190px]">
            Add SQL query examples
          </p>
          <p className="text-[#64748B] font-inter text-[9px] w-[275px] h-[11px] absolute left-[54px] top-[210px]">
            Required · partial evidence
          </p>
          <p className="text-[#475569] font-inter text-[9px] w-[75px] h-[11px] absolute left-[281px] top-[228px]">
            ~2 hours
          </p>
        </div>
        <div className="rounded-xl bg-[#EEF2FF] w-[370px] h-[158px] absolute left-[818px] top-[696px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-base font-semibold w-80 h-[19px] absolute left-[18px] top-4">
            Turn gaps into a plan
          </p>
          <p className="text-[#475569] font-inter text-[11px] w-[324px] h-[13px] absolute left-[18px] top-[46px]">
            Add a priority to your roadmap, or compare another role.
          </p>
          <div className="rounded-lg bg-[#4F46E5] w-[168px] h-9 absolute left-[18px] top-[101px] overflow-hidden"></div>
          <p className="text-[#FFF] font-inter text-[11px] font-semibold w-[140px] h-[13px] absolute left-8 top-[111px]">
            Add to roadmap
          </p>
          <p className="text-[#4F46E5] font-inter text-[10px] font-medium w-[150px] h-3 absolute left-[207px] top-28">
            Compare another role →
          </p>
        </div>
        <div className="inline-flex pt-[15px] pr-[97px] pb-8 pl-[18px] flex-col items-start gap-[11px] rounded-[11px] border border-[#E2E8F0] bg-[#FFF] w-[1160px] h-[90px] absolute left-7 top-[874px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-sm font-semibold w-[250px] h-[17px] absolute left-[18px] top-[15px]">
            Your strongest evidence
          </p>
          <p className="text-[#475569] font-inter text-xs w-[1045px] h-[15px] absolute left-[18px] top-[43px]">
            Python projects and API work align well. Add test coverage and a
            deployed project to strengthen your role evidence.
          </p>
        </div>
      </div>
    </div>
  );
}
