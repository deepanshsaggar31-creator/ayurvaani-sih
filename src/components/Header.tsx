import { useState } from 'react';
import {
  HelpCircle,
  Volume2,
  VolumeX,
  Stethoscope,
  ChevronDown,
  Globe,
  Home
} from 'lucide-react';
import { LanguageCode, TextSize } from '../types';
import { BrandLogo } from './BrandLogo';
import { INDIAN_LANGUAGES } from '../data/languages';
import { sounds, speakText, stopSpeaking } from '../utils/audio';

interface HeaderProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  textSize: TextSize;
  onTextSizeChange: (size: TextSize) => void;
  audioGuidance: boolean;
  onAudioGuidanceToggle: () => void;
  isSpeaking?: boolean;
  onEmergencyClick: () => void;
  onReturnToGateway?: () => void;
  onOpenDoctorDashboard?: () => void;
  showGatewayReturn?: boolean;
}

export const Header = ({
  language,
  onLanguageChange,
  textSize,
  onTextSizeChange,
  audioGuidance,
  onAudioGuidanceToggle,
  isSpeaking = false,
  onEmergencyClick,
  onReturnToGateway,
  onOpenDoctorDashboard,
  showGatewayReturn = false,
}: HeaderProps) => {
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const currentLangMeta =
    INDIAN_LANGUAGES.find((l) => l.code === language) || INDIAN_LANGUAGES[0];

  const handleSelectLanguage = (code: LanguageCode) => {
    sounds.playTap();
    onLanguageChange(code);
    setLangDropdownOpen(false);
    if (audioGuidance) {
      const meta = INDIAN_LANGUAGES.find((l) => l.code === code);
      const msg = meta ? `${meta.greeting}. ${meta.nameNative}` : 'Language updated';
      speakText(msg, code);
    }
  };

  return (
    <header className="w-full bg-white border-b border-slate-200/90 select-none sticky top-0 z-30 shadow-2xs">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-3">
        {/* Left: Brand Emblem + Title & Subtitle */}
        <div className="flex items-center gap-3">
          <div
            onClick={onReturnToGateway}
            className="cursor-pointer transition-opacity hover:opacity-90"
            title="AYURVAANI Home"
          >
            <BrandLogo size="md" showSubtitle={true} />
          </div>

          {/* Quick Home / Role Gateway Badge if in an active mode */}
          {showGatewayReturn && onReturnToGateway && (
            <button
              type="button"
              onClick={() => {
                sounds.playTap();
                onReturnToGateway();
              }}
              className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold border border-slate-200 cursor-pointer transition-colors"
              title="Return to Role Selection Gateway"
            >
              <Home className="w-3.5 h-3.5 text-slate-500" />
              <span>Gateway</span>
            </button>
          )}
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Universal Voice Guide Button */}
          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              if (audioGuidance) stopSpeaking();
              onAudioGuidanceToggle();
            }}
            className={`flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full border text-xs font-bold transition-all cursor-pointer shadow-2xs ${
              audioGuidance
                ? 'bg-emerald-50 text-emerald-900 border-emerald-300 ring-2 ring-emerald-500/20'
                : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
            }`}
            style={{ minHeight: '38px' }}
            title="Toggle Spoken Voice Instructions"
          >
            {audioGuidance ? (
              <>
                <Volume2 className={`w-4 h-4 text-emerald-600 ${isSpeaking ? 'animate-pulse' : ''}`} />
                <span className="hidden sm:inline">Voice Guide / आवाज़ से सुनें</span>
                <span className="sm:hidden">Voice: ON</span>
              </>
            ) : (
              <>
                <VolumeX className="w-4 h-4 text-slate-400" />
                <span className="hidden sm:inline">Voice Guide / म्यूट</span>
                <span className="sm:hidden">Voice: OFF</span>
              </>
            )}
          </button>

          {/* Language Selector Dropdown (8 Indian languages) */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setLangDropdownOpen(!langDropdownOpen)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-200 text-xs font-semibold cursor-pointer transition-colors"
              style={{ minHeight: '38px' }}
              title="Select Language"
            >
              <Globe className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="font-bold">{currentLangMeta.nameNative}</span>
              <ChevronDown className="w-3 h-3 text-slate-400" />
            </button>

            {langDropdownOpen && (
              <>
                <div
                  className="fixed inset-0 z-40"
                  onClick={() => setLangDropdownOpen(false)}
                />
                <div className="absolute right-0 mt-1.5 w-52 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 grid grid-cols-1 gap-1">
                  <div className="px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Select Language (भाषा)
                  </div>
                  {INDIAN_LANGUAGES.map((item) => (
                    <button
                      key={item.code}
                      type="button"
                      onClick={() => handleSelectLanguage(item.code)}
                      className={`flex items-center justify-between px-3 py-2 rounded-xl text-xs text-left cursor-pointer transition-colors ${
                        language === item.code
                          ? 'bg-emerald-50 text-emerald-900 font-bold'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="font-medium">{item.nameNative}</span>
                      <span className="text-[11px] text-slate-400 font-mono">
                        {item.nameEn}
                      </span>
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Text Size Pill (A / A+) */}
          <div className="hidden sm:flex items-center p-1 bg-slate-100 rounded-full border border-slate-200 text-xs font-semibold">
            <button
              type="button"
              onClick={() => {
                sounds.playTap();
                onTextSizeChange('normal');
              }}
              className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                textSize === 'normal'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              style={{ minHeight: '32px' }}
              title="Standard Font Size"
            >
              A
            </button>
            <button
              type="button"
              onClick={() => {
                sounds.playTap();
                onTextSizeChange('large');
              }}
              className={`px-2.5 py-1 rounded-full transition-all cursor-pointer ${
                textSize === 'large'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
              style={{ minHeight: '32px' }}
              title="Large Font Size"
            >
              A+
            </button>
          </div>

          {/* Emergency SOS Pill */}
          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              onEmergencyClick();
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-700 border border-slate-200 text-xs font-semibold cursor-pointer transition-colors"
            style={{ minHeight: '38px' }}
            title="Press for Staff or Nurse Assistance"
          >
            <span className="w-2 h-2 rounded-full bg-rose-500 shrink-0 animate-pulse" />
            <span className="hidden sm:inline">Help / SOS</span>
            <span className="sm:hidden">SOS</span>
          </button>
        </div>
      </div>
    </header>
  );
};
