"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import AboutYouStep from "../../components/details/AboutYouStep";
import CareerGoalsStep from "../../components/details/CareerGoalsStep";
import EducationStep from "../../components/details/EducationStep";
import JobPreferencesStep from "../../components/details/JobPreferencesStep";
import ProfileReviewStep from "../../components/details/ProfileReviewStep";
import ResumeUploadStep from "../../components/details/ResumeUploadStep";

const onboardingSteps = [
  AboutYouStep,
  EducationStep,
  CareerGoalsStep,
  JobPreferencesStep,
  ResumeUploadStep,
  ProfileReviewStep,
];

export default function DetailsPage() {
  const router = useRouter();
  const [activeStep, setActiveStep] = useState(0);
  const [isComplete, setIsComplete] = useState(false);
  const ActiveStep = onboardingSteps[activeStep];

  if (!ActiveStep) {
    throw new Error(`No onboarding step exists at index ${activeStep}.`);
  }

  const advanceStep = () => {
    if (activeStep === onboardingSteps.length - 1) {
      setIsComplete(true);
      return;
    }

    setActiveStep((currentStep) => currentStep + 1);
  };

  const goBack = () => {
    if (activeStep === 0) {
      router.push("/auth");
      return;
    }

    setActiveStep((currentStep) => currentStep - 1);
  };

  if (isComplete) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8FAFC] px-6 py-12">
        <section className="w-full max-w-lg rounded-2xl border border-[#DEE5F0] bg-white p-10 text-center shadow-sm">
          <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-[#EDF0FF] text-2xl font-semibold text-[#4F45E5]">
            ✓
          </div>
          <p className="mb-3 text-xs font-semibold tracking-[0.16em] text-[#4F45E5]">
            PROFILE READY
          </p>
          <h1 className="text-2xl font-semibold text-[#0F172B]">
            You’re all set.
          </h1>
          <p className="mt-3 text-sm leading-6 text-[#4A5C75]">
            Your SkillSync profile setup is complete. You can update these
            details any time.
          </p>
          <Link
            href="/"
            className="mt-8 inline-flex h-11 items-center justify-center rounded-lg bg-[#4F45E5] px-6 text-sm font-semibold text-white transition-colors hover:bg-[#4338CA]"
          >
            Continue to SkillSync
          </Link>
        </section>
      </main>
    );
  }

  return (
    <ActiveStep
      onBack={goBack}
      onContinue={advanceStep}
      onSkip={advanceStep}
      onEditStep={setActiveStep}
    />
  );
}
