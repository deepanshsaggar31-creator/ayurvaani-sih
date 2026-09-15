import { LanguageCode } from '../types';
import { sounds } from '../utils/audio';

interface StepNavigationProps {
  currentStep: number;
  onStepClick: (step: number) => void;
  language: LanguageCode;
  canNavigateToStep?: (step: number) => boolean;
}

export const StepNavigation = ({
  currentStep,
  onStepClick,
  language,
  canNavigateToStep,
}: StepNavigationProps) => {
  const steps = [
    { number: 1, labelEn: 'Language', labelHi: 'भाषा' },
    { number: 2, labelEn: 'Identity', labelHi: 'पहचान' },
    { number: 3, labelEn: 'Stream', labelHi: 'पद्धति' },
    { number: 4, labelEn: 'Symptoms', labelHi: 'लक्षण' },
    { number: 5, labelEn: 'Scan', labelHi: 'पर्ची' },
    { number: 6, labelEn: 'Token', labelHi: 'टोकन' },
  ];

  const isHindi = language === 'hi';

  return (
    <nav
      aria-label="Intake progress"
      className="w-full bg-white/80 backdrop-blur-xs border-b border-slate-200/80 select-none py-2 sm:py-3"
    >
      <div className="max-w-5xl mx-auto px-3 sm:px-6">
        <div className="grid grid-cols-6 gap-1.5 sm:gap-3">
          {steps.map((step) => {
            const isActive = currentStep === step.number;
            const isCompleted = currentStep > step.number;
            const isAccessible = canNavigateToStep ? canNavigateToStep(step.number) : step.number <= currentStep;

            return (
              <button
                key={step.number}
                disabled={!isAccessible}
                onClick={() => {
                  sounds.playTap();
                  onStepClick(step.number);
                }}
                className={`group flex flex-col items-start pb-0.5 text-left transition-all cursor-pointer ${
                  !isAccessible ? 'cursor-not-allowed opacity-40' : ''
                }`}
              >
                {/* Thin top progress line */}
                <div
                  className={`w-full h-1 sm:h-1.5 rounded-full mb-1.5 transition-colors ${
                    isActive
                      ? 'bg-emerald-600'
                      : isCompleted
                      ? 'bg-emerald-600/80'
                      : 'bg-slate-200'
                  }`}
                />

                <div className="flex items-center gap-1 w-full truncate">
                  <span
                    className={`inline-flex items-center justify-center w-4 h-4 sm:w-5 sm:h-5 rounded-full text-[10px] sm:text-xs font-bold shrink-0 transition-colors ${
                      isActive
                        ? 'bg-emerald-600 text-white'
                        : isCompleted
                        ? 'bg-emerald-100 text-emerald-800'
                        : 'bg-slate-100 text-slate-500'
                    }`}
                  >
                    {isCompleted ? '✓' : step.number}
                  </span>

                  <span
                    className={`text-[10px] sm:text-xs font-bold truncate ${
                      isActive
                        ? 'text-slate-900 font-extrabold'
                        : isCompleted
                        ? 'text-slate-700'
                        : 'text-slate-400'
                    }`}
                  >
                    {isHindi ? step.labelHi : step.labelEn}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
};
