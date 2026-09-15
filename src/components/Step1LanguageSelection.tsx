import { useEffect } from 'react';
import { CheckCircle2, Volume2, Globe, ArrowRight } from 'lucide-react';
import { LanguageCode } from '../types';
import { INDIAN_LANGUAGES, LanguageMeta } from '../data/languages';
import { sounds, speakText, stopSpeaking } from '../utils/audio';

interface Step1LanguageProps {
  currentLanguage: LanguageCode;
  onSelectLanguage: (lang: LanguageCode) => void;
  onProceed: () => void;
  audioGuidance: boolean;
}

export const Step1LanguageSelection = ({
  currentLanguage,
  onSelectLanguage,
  onProceed,
  audioGuidance,
}: Step1LanguageProps) => {
  // Voice announce instructions on render
  useEffect(() => {
    if (audioGuidance) {
      const selectedMeta = INDIAN_LANGUAGES.find((l) => l.code === currentLanguage);
      const text = selectedMeta
        ? `${selectedMeta.kioskPrompt}`
        : 'Please select your preferred language to proceed.';
      speakText(text, currentLanguage);
    }
    return () => {
      stopSpeaking();
    };
  }, [currentLanguage, audioGuidance]);

  const handleLanguageClick = (lang: LanguageMeta) => {
    sounds.playTap();
    onSelectLanguage(lang.code);
    if (audioGuidance) {
      speakText(`${lang.greeting}. ${lang.kioskPrompt}`, lang.code);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6 space-y-6 select-none">
      {/* Step Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Globe className="w-3.5 h-3.5 text-emerald-600" />
          <span>Step 1 of 6 • Regional Language Selection</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          Select Your Preferred Language / अपनी भाषा चुनें
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto font-medium">
          Choose from 8 official Indian languages for voice-guided navigation, digital consent, and consultation records.
        </p>
      </div>

      {/* 8 Language Selection Cards Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4 max-w-3xl mx-auto">
        {INDIAN_LANGUAGES.map((lang) => {
          const isSelected = currentLanguage === lang.code;

          return (
            <div
              key={lang.code}
              role="button"
              tabIndex={0}
              onClick={() => handleLanguageClick(lang)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleLanguageClick(lang);
                }
              }}
              className={`relative flex flex-col items-center justify-center p-4 sm:p-5 rounded-2xl border-2 transition-all cursor-pointer text-center group focus:outline-hidden focus:ring-2 focus:ring-emerald-500/30 ${
                isSelected
                  ? 'bg-emerald-50/90 border-emerald-600 shadow-xs ring-2 ring-emerald-500/20'
                  : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/80 shadow-2xs'
              }`}
              style={{ minHeight: '120px' }}
            >
              {isSelected && (
                <span className="absolute top-2.5 right-2.5">
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 fill-emerald-100" />
                </span>
              )}

              {/* Native Language Script */}
              <span
                className={`text-xl sm:text-2xl font-bold tracking-tight mb-1 ${
                  isSelected ? 'text-emerald-950 font-extrabold' : 'text-slate-900'
                }`}
              >
                {lang.nameNative}
              </span>

              {/* English Name */}
              <span className="text-xs font-semibold text-slate-500 group-hover:text-slate-700">
                {lang.nameEn}
              </span>

              {/* Audible Preview Icon */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  sounds.playTap();
                  speakText(lang.greeting, lang.code);
                }}
                className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-medium text-emerald-700 bg-white px-2 py-0.5 rounded-full border border-emerald-200 shadow-2xs hover:bg-emerald-50 cursor-pointer"
                title={`Hear preview in ${lang.nameEn}`}
              >
                <Volume2 className="w-3 h-3 text-emerald-600" />
                <span>Audio</span>
              </button>
            </div>
          );
        })}
      </div>

      {/* Primary Proceed CTA Button */}
      <div className="max-w-md mx-auto pt-4">
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onProceed();
          }}
          className="w-full py-3.5 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-base shadow-sm hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          style={{ minHeight: '52px' }}
        >
          <span>Continue with {INDIAN_LANGUAGES.find((l) => l.code === currentLanguage)?.nameEn} ➔</span>
        </button>
      </div>
    </div>
  );
};
