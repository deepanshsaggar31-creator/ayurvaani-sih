import { useEffect } from 'react';
import {
  Stethoscope,
  Flame,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  Sparkles,
  Layers,
  HeartPulse,
  Leaf,
  Clock,
  Building
} from 'lucide-react';
import { LanguageCode, ClinicalMode } from '../types';
import { sounds, speakText, stopSpeaking } from '../utils/audio';

interface Step3SystemChoiceProps {
  clinicalMode: ClinicalMode;
  onSelectMode: (mode: ClinicalMode) => void;
  onProceed: () => void;
  onBack: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
}

export const Step3SystemChoice = ({
  clinicalMode,
  onSelectMode,
  onProceed,
  onBack,
  language,
  audioGuidance,
}: Step3SystemChoiceProps) => {
  const isHindi = language === 'hi';

  // Audio prompt on entry
  useEffect(() => {
    if (audioGuidance) {
      const text = isHindi
        ? 'कदम 3: चिकित्सा प्रणाली का चयन करें। एलोपैथी आधुनिक ओपीडी अथवा आयुर्वेद आयुष ओपीडी चुनें।'
        : 'Step 3: Select your medical system choice. Choose Allopathy General OPD or Ayurveda AYUSH consultation.';
      speakText(text, language);
    }
    return () => {
      stopSpeaking();
    };
  }, [audioGuidance, language, isHindi]);

  const handleSelect = (mode: ClinicalMode) => {
    sounds.playTap();
    onSelectMode(mode);
    if (audioGuidance) {
      const text =
        mode === 'ayush'
          ? isHindi
            ? 'आयुर्वेद आयुष ओपीडी चुनी गई।'
            : 'Selected Ayurveda and AYUSH OPD.'
          : isHindi
          ? 'एलोपैथी आधुनिक ओपीडी चुनी गई।'
          : 'Selected Allopathy Modern Medicine OPD.';
      speakText(text, language);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6 space-y-6 select-none">
      {/* Step Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Layers className="w-3.5 h-3.5 text-emerald-600" />
          <span>Step 3 of 6 • Medical System Choice Board</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {isHindi ? 'चिकित्सा प्रणाली का चयन करें' : 'Choose Your Consultation Stream'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto font-medium">
          {isHindi
            ? 'अपनी पसंद की चिकित्सा पद्धति चुनें। दोनों प्रणालियाँ एक ही एकीकृत ओपीडी टोकन प्रणाली से जुड़ी हैं।'
            : 'Select the department you wish to consult today. Both streams integrate seamlessly into our hospital EMR.'}
        </p>
      </div>

      {/* 2 Big Choice Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        {/* Choice 1: Allopathy OPD */}
        <button
          type="button"
          onClick={() => handleSelect('allopathy')}
          className={`relative p-6 sm:p-7 rounded-3xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between group overflow-hidden ${
            clinicalMode === 'allopathy'
              ? 'bg-white border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70 shadow-2xs'
          }`}
          style={{ minHeight: '300px' }}
        >
          {clinicalMode === 'allopathy' && (
            <span className="absolute top-4 right-4 bg-emerald-600 text-white rounded-full p-1 shadow-2xs">
              <CheckCircle2 className="w-5 h-5" />
            </span>
          )}

          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-sky-100 text-sky-800 flex items-center justify-center">
              <Stethoscope className="w-7 h-7" />
            </div>

            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-sky-700 bg-sky-50 px-2.5 py-0.5 rounded-md mb-1.5 border border-sky-200">
                Modern Medicine OPD
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Allopathy (एलोपैथी)
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                General Medicine • Acute Care • Specialty OPD
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              SOCRATES clinical symptom assessment, rapid vitals, urgent red-flag detection, and modern diagnostic lab workup.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1">
              <Building className="w-3.5 h-3.5 text-slate-400" />
              <span>Rooms 101 - 106</span>
            </span>
            <span className="text-emerald-700 font-bold">Available Now</span>
          </div>
        </button>

        {/* Choice 2: Ayurveda / AYUSH OPD */}
        <button
          type="button"
          onClick={() => handleSelect('ayush')}
          className={`relative p-6 sm:p-7 rounded-3xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between group overflow-hidden ${
            clinicalMode === 'ayush'
              ? 'bg-white border-emerald-600 shadow-md ring-2 ring-emerald-500/20'
              : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70 shadow-2xs'
          }`}
          style={{ minHeight: '300px' }}
        >
          {clinicalMode === 'ayush' && (
            <span className="absolute top-4 right-4 bg-emerald-600 text-white rounded-full p-1 shadow-2xs">
              <CheckCircle2 className="w-5 h-5" />
            </span>
          )}

          <div className="space-y-4">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 text-amber-800 flex items-center justify-center">
              <Flame className="w-7 h-7" />
            </div>

            <div>
              <span className="inline-block text-[11px] font-bold uppercase tracking-wider text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md mb-1.5 border border-amber-200">
                Traditional Medicine OPD
              </span>
              <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
                Ayurveda / AYUSH (आयुर्वेद)
              </h2>
              <p className="text-xs sm:text-sm font-semibold text-slate-500 mt-0.5">
                Kaya Chikitsa • Shalakya • Panchakarma OPD
              </p>
            </div>

            <p className="text-xs sm:text-sm text-slate-600 font-medium leading-relaxed">
              Dashavidha Pariksha, Prakriti constitutional evaluation, digestive fire (Agni), bowel health (Koshtha), and Pathya-Apathya.
            </p>
          </div>

          <div className="pt-4 border-t border-slate-100 mt-4 flex items-center justify-between text-xs font-semibold text-slate-500">
            <span className="flex items-center gap-1">
              <Building className="w-3.5 h-3.5 text-slate-400" />
              <span>Rooms 108 - 114</span>
            </span>
            <span className="text-emerald-700 font-bold">Available Now</span>
          </div>
        </button>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-4 pt-4 max-w-3xl mx-auto">
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onBack();
          }}
          className="px-5 py-3 rounded-2xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-sm cursor-pointer flex items-center gap-2 shadow-2xs"
          style={{ minHeight: '48px' }}
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to ID & Consent</span>
        </button>

        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onProceed();
          }}
          className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm shadow-sm transition-all cursor-pointer flex items-center gap-2"
          style={{ minHeight: '48px' }}
        >
          <span>Continue to Symptoms ➔</span>
        </button>
      </div>
    </div>
  );
};
