export type OnboardingStepProps = {
  onBack: () => void;
  onContinue: () => void;
  onSkip: () => void;
  onEditStep: (stepIndex: number) => void;
};
