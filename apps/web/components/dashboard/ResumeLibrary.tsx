import DashboardSidebar from "./DashboardSidebar";

export default function ResumeLibrary() {
  return (
    <div className="flex justify-start items-start bg-[#F8FAFC] min-w-screen h-screen min-h-256 overflow-hidden">
      <DashboardSidebar activeItem="resume-analyzer" />
      <div className="shrink-0 bg-[#F8FAFC] w-[1212px] h-full overflow-hidden relative">
        <p className="text-[#64748B] font-inter text-xs w-[600px] h-[15px] absolute left-7 top-[23px]">
          Career workspace &#x2F; Resume Analyzer
        </p>
        <p className="text-[#0F172A] font-inter text-3xl font-semibold w-[600px] h-9 absolute left-7 top-[58px]">
          Resume library
        </p>
        <p className="text-[#475569] font-inter text-sm w-[780px] h-[17px] absolute left-7 top-[103px]">
          Upload and manage the resumes SkillSync uses for career insights.
        </p>
        <div className="rounded-lg bg-[#4F46E5] w-[163px] h-[38px] absolute left-[1025px] top-[61px] overflow-hidden"></div>
        <p className="text-[#FFF] font-inter text-[11px] font-semibold w-[136px] h-[13px] absolute left-[1042px] top-[72px]">
          ＋ Upload resume
        </p>
        <div className="rounded-xl border border-dashed border-[#4F46E5] bg-[#FFF] w-[1160px] h-[200px] absolute left-7 top-[145px] overflow-hidden">
          <div className="rounded-[15px] bg-[#EEF2FF] w-[54px] h-[54px] absolute left-[531px] top-[26px] overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[23px] font-medium w-[21px] h-7 absolute left-[548px] top-9">
            ↑
          </p>
          <p className="text-[#0F172A] font-inter text-[17px] font-semibold w-[530px] h-[21px] absolute left-[343px] top-[95px]">
            Drop your resume here, or browse files
          </p>
          <p className="text-[#475569] font-inter text-[11px] w-[490px] h-[13px] absolute left-[370px] top-[126px]">
            PDF or DOCX · Your resume stays private and can be removed anytime.
          </p>
          <div className="rounded-[7px] bg-[#4F46E5] w-[86px] h-7 absolute left-[515px] top-[157px] overflow-hidden"></div>
          <p className="text-[#FFF] font-inter text-[9px] font-medium w-[66px] h-[11px] absolute left-[526px] top-[165px]">
            Browse files
          </p>
        </div>
        <p className="text-[#0F172A] font-inter text-lg font-semibold w-[400px] h-[22px] absolute left-7 top-[375px]">
          Your resumes
        </p>
        <p className="text-[#64748B] font-inter text-[10px] w-[400px] h-3 absolute left-7 top-[407px]">
          2 resumes · most recent first
        </p>
        <div className="rounded-[10px] bg-[#EEF2FF] w-[1160px] h-[84px] absolute left-7 top-[445px] overflow-hidden">
          <div className="rounded-[5px] border border-[#E2E8F0] bg-[#FFF] w-[38px] h-[46px] absolute left-4 top-[17px] overflow-hidden"></div>
          <p className="text-[#DC2626] font-inter text-[9px] font-bold w-[30px] h-[11px] absolute left-5 top-[33px]">
            PDF
          </p>
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[470px] h-[15px] absolute left-[70px] top-4">
            aarav_mehta_resume_v2.pdf
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[450px] h-3 absolute left-[70px] top-[42px]">
            Uploading and analyzing · 74%
          </p>
          <div className="rounded-[3px] bg-[#C7D2FE] w-[670px] h-1.5 absolute left-[70px] top-16 overflow-hidden"></div>
          <div className="rounded-[3px] bg-[#4F46E5] w-[496px] h-1.5 absolute left-[70px] top-16 overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[10px] font-semibold w-9 h-3 absolute left-[1110px] top-[42px]">
            74%
          </p>
        </div>
        <div className="bg-[#F8FAFC] w-[1160px] h-9 absolute left-7 top-[547px] overflow-hidden">
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[340px] h-[11px] absolute left-4 top-[11px]">
            FILE
          </p>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[140px] h-[11px] absolute left-[570px] top-[11px]">
            UPLOADED
          </p>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[140px] h-[11px] absolute left-[755px] top-[11px]">
            STATUS
          </p>
          <p className="text-[#64748B] font-inter text-[9px] font-semibold w-[140px] h-[11px] absolute left-[914px] top-[11px]">
            ANALYSIS
          </p>
        </div>
        <div className="rounded-[9px] border border-[#E2E8F0] bg-[#FFF] w-[1160px] h-[70px] absolute left-7 top-[591px] overflow-hidden">
          <div className="rounded-[5px] bg-[#FEF2F2] w-[34px] h-[42px] absolute left-3.5 top-[13px] overflow-hidden"></div>
          <p className="text-[#DC2626] font-inter text-[8px] font-bold w-[26px] h-2.5 absolute left-[18px] top-7">
            PDF
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-semibold w-[470px] h-[13px] absolute left-[62px] top-3.5">
            aarav_mehta_resume.pdf
          </p>
          <p className="text-[#64748B] font-inter text-[9px] w-[450px] h-[11px] absolute left-[62px] top-[38px]">
            PDF · 1.8 MB · primary resume
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-32 h-3 absolute left-[586px] top-[26px]">
            4 Dec 2026
          </p>
          <div className="rounded-[7px] bg-[#F0FDF4] w-[84px] h-[23px] absolute left-[755px] top-[23px] overflow-hidden"></div>
          <p className="text-[#16A34A] font-inter text-[9px] font-medium w-[68px] h-[11px] absolute left-[763px] top-7">
            ANALYZED
          </p>
          <p className="text-[#172554] font-inter text-[11px] font-semibold w-[100px] h-[13px] absolute left-[925px] top-[26px]">
            78 &#x2F; 100
          </p>
          <p className="text-[#475569] font-inter text-[13px] font-bold w-[22px] h-4 absolute left-[1110px] top-6">
            •••
          </p>
        </div>
        <div className="rounded-[9px] border border-[#E2E8F0] bg-[#FFF] w-[1160px] h-[70px] absolute left-7 top-[673px] overflow-hidden">
          <div className="rounded-[5px] bg-[#FEF2F2] w-[34px] h-[42px] absolute left-3.5 top-[13px] overflow-hidden"></div>
          <p className="text-[#DC2626] font-inter text-[8px] font-bold w-[26px] h-2.5 absolute left-[18px] top-7">
            PDF
          </p>
          <p className="text-[#0F172A] font-inter text-[11px] font-semibold w-[470px] h-[13px] absolute left-[62px] top-3.5">
            aarav_mehta_resume_old.docx
          </p>
          <p className="text-[#64748B] font-inter text-[9px] w-[450px] h-[11px] absolute left-[62px] top-[38px]">
            DOCX · 92 KB
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-32 h-3 absolute left-[586px] top-[26px]">
            18 Nov 2026
          </p>
          <div className="rounded-[7px] bg-[#FEF2F2] w-[132px] h-[23px] absolute left-[755px] top-[23px] overflow-hidden"></div>
          <p className="text-[#DC2626] font-inter text-[9px] font-medium w-[116px] h-[11px] absolute left-[763px] top-7">
            PROCESSING FAILED
          </p>
          <p className="text-[#64748B] font-inter text-[11px] font-semibold w-[100px] h-[13px] absolute left-[925px] top-[26px]">
            —
          </p>
          <p className="text-[#475569] font-inter text-[13px] font-bold w-[22px] h-4 absolute left-[1110px] top-6">
            •••
          </p>
          <div className="rounded-[7px] border border-[#E2E8F0] bg-[#FFF] w-[74px] h-[30px] absolute left-[1020px] top-[19px] overflow-hidden"></div>
          <p className="text-[#4F46E5] font-inter text-[9px] font-medium w-10 h-[11px] absolute left-[1039px] top-[27px]">
            Retry
          </p>
        </div>
        <p className="text-[#64748B] font-inter text-[10px] w-[850px] h-3 absolute left-7 top-[786px]">
          Resume scores are estimates for product guidance. They are not an ATS
          result or a hiring prediction.
        </p>
        <div className="rounded-[11px] border border-[#E2E8F0] bg-[#FFF] w-[1160px] h-24 absolute left-7 top-[825px] overflow-hidden">
          <p className="text-[#0F172A] font-inter text-xs font-semibold w-[560px] h-[15px] absolute left-4 top-[15px]">
            A smoother analysis starts with a readable resume
          </p>
          <p className="text-[#475569] font-inter text-[10px] w-[850px] h-3 absolute left-4 top-[43px]">
            Use a text-based PDF or DOCX. Check that your contact details,
            education and project descriptions are current before analysis.
          </p>
          <p className="text-[#4F46E5] font-inter text-[10px] font-medium w-[140px] h-3 absolute left-[1000px] top-11">
            Privacy &amp; data →
          </p>
        </div>
      </div>
    </div>
  );
}
