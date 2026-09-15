import { useEffect } from 'react';
import {
  UserCheck,
  Stethoscope,
  ShieldCheck,
  QrCode,
  Mic,
  FileText,
  Sparkles,
  ArrowRight,
  Clock,
  Activity,
  CheckCircle2,
  Volume2
} from 'lucide-react';
import { sounds, speakText, stopSpeaking } from '../utils/audio';
import { LanguageCode } from '../types';

interface RoleGatewayProps {
  onSelectRole: (role: 'PATIENT' | 'DOCTOR') => void;
  language: LanguageCode;
  audioGuidance: boolean;
  onAudioGuidanceToggle: () => void;
}

export const RoleGateway = ({
  onSelectRole,
  language,
  audioGuidance,
  onAudioGuidanceToggle,
}: RoleGatewayProps) => {
  const isHindi = language === 'hi';

  // Voice announcement on initial landing if audio guidance is enabled
  useEffect(() => {
    if (audioGuidance) {
      const welcomeText = isHindi
        ? 'आयुर्वाणी में आपका स्वागत है। मरीज स्वयं चेक-इन के लिए बाएं कार्ड को स्पर्श करें, अथवा डॉक्टर परामर्श पोर्टल के लिए दाएं कार्ड को स्पर्श करें।'
        : 'Welcome to AYURVAANI. Please touch the left card to start patient check-in, or the right card for doctor login.';
      speakText(welcomeText, language);
    }
    return () => {
      stopSpeaking();
    };
  }, [audioGuidance, language, isHindi]);

  const handlePatientSelect = () => {
    sounds.playTap();
    stopSpeaking();
    if (audioGuidance) {
      const text = isHindi
        ? 'मरीज़ पंजीकरण शुरू हो रहा है'
        : 'Starting patient self-service check-in';
      speakText(text, language);
    }
    onSelectRole('PATIENT');
  };

  const handleDoctorSelect = () => {
    sounds.playTap();
    stopSpeaking();
    if (audioGuidance) {
      const text = isHindi
        ? 'चिकित्सक ओपीडी पोर्टल खोला जा रहा है'
        : 'Opening Physician OPD Consultation Dashboard';
      speakText(text, language);
    }
    onSelectRole('DOCTOR');
  };

  return (
    <div className="w-full max-w-5xl mx-auto px-4 sm:px-6 py-6 sm:py-12 select-none flex flex-col justify-center min-h-[calc(100vh-140px)]">
      {/* Top Welcome & Subtitle */}
      <div className="text-center space-y-3 mb-8 sm:mb-12">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold shadow-2xs">
          <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
          <span>Universal Hospital Ingress • ABHA & ABDM Ready</span>
        </div>
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900">
          Select Your Access Portal
        </h1>
        <p className="text-base sm:text-lg text-slate-600 max-w-2xl mx-auto font-medium">
          {isHindi
            ? 'कृपया आगे बढ़ने के लिए मरीज़ कियोस्क अथवा डॉक्टर परामर्श पोर्टल का चयन करें।'
            : 'Touch an option below to begin patient intake or enter the clinical consultation portal.'}
        </p>
      </div>

      {/* High-Impact 2-Card Selection Screen */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 max-w-4xl mx-auto w-full">
        {/* Card A: Patient Self-Service Intake Kiosk */}
        <button
          type="button"
          onClick={handlePatientSelect}
          className="group relative flex flex-col justify-between text-left p-6 sm:p-8 rounded-3xl bg-white border-2 border-emerald-500/80 hover:border-emerald-600 shadow-xs hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-emerald-500/20"
          style={{ minHeight: '340px' }}
        >
          {/* Subtle decorative accent pill */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600" />
              Public Kiosk • Touch Screen
            </span>
            <span className="text-xs font-medium text-emerald-700 font-mono group-hover:translate-x-1 transition-transform">
              Touch to Start ➔
            </span>
          </div>

          <div className="space-y-4">
            {/* Kiosk / Patient Icon Emblem */}
            <div className="w-16 h-16 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <UserCheck className="w-8 h-8" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 group-hover:text-emerald-950 transition-colors">
                Patient Self-Service Kiosk
              </h2>
              <p className="text-sm sm:text-base font-semibold text-emerald-700 mt-0.5">
                मरीज़ स्वयं पंजीकरण एवं चेक-इन
              </p>
            </div>

            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              Self check-in, voice-guided history taking, ABHA sync, document OCR scanning, and instant OPD token generation.
            </p>
          </div>

          {/* Feature Badges */}
          <div className="pt-6 border-t border-slate-100 mt-6 grid grid-cols-3 gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
              <Mic className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Voice Guide</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
              <QrCode className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>ABHA QR</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
              <FileText className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span>Fast Token</span>
            </div>
          </div>
        </button>

        {/* Card B: Physician & OPD EHR Dashboard */}
        <button
          type="button"
          onClick={handleDoctorSelect}
          className="group relative flex flex-col justify-between text-left p-6 sm:p-8 rounded-3xl bg-white border-2 border-slate-300 hover:border-slate-800 shadow-xs hover:shadow-lg transition-all duration-200 cursor-pointer overflow-hidden transform hover:-translate-y-0.5 focus:outline-none focus:ring-4 focus:ring-slate-900/10"
          style={{ minHeight: '340px' }}
        >
          {/* Subtle Staff Only Security Badge */}
          <div className="flex items-center justify-between gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900 text-white text-xs font-bold shadow-2xs">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
              <span>Hospital Staff Only</span>
            </span>
            <span className="text-xs font-medium text-slate-500 font-mono group-hover:translate-x-1 transition-transform">
              Doctor Login ➔
            </span>
          </div>

          <div className="space-y-4">
            {/* Physician / Stethoscope Icon Emblem */}
            <div className="w-16 h-16 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-xs group-hover:scale-105 transition-transform">
              <Stethoscope className="w-8 h-8 text-emerald-400" />
            </div>

            <div>
              <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 group-hover:text-slate-800 transition-colors">
                Physician & OPD EHR Dashboard
              </h2>
              <p className="text-sm sm:text-base font-semibold text-slate-600 mt-0.5">
                चिकित्सक ओपीडी परामर्श पोर्टल
              </p>
            </div>

            <p className="text-sm text-slate-600 font-medium leading-relaxed">
              Review pre-consultation intake, AYUSH Dashavidha summaries, scanned lab reports, and write prescriptions in under 30 seconds.
            </p>
          </div>

          {/* Feature Badges */}
          <div className="pt-6 border-t border-slate-100 mt-6 grid grid-cols-3 gap-2">
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
              <Activity className="w-3.5 h-3.5 text-slate-800 shrink-0" />
              <span>Triage Queue</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
              <Sparkles className="w-3.5 h-3.5 text-slate-800 shrink-0" />
              <span>AYUSH/Allopathy</span>
            </div>
            <div className="flex items-center gap-1.5 text-xs text-slate-600 font-medium">
              <CheckCircle2 className="w-3.5 h-3.5 text-slate-800 shrink-0" />
              <span>FHIR Push</span>
            </div>
          </div>
        </button>
      </div>

      {/* Voice Prompt Playback Pill at bottom */}
      <div className="mt-10 flex items-center justify-center gap-3">
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            const welcomeText = isHindi
              ? 'आयुर्वाणी में आपका स्वागत है। मरीज स्वयं चेक-इन के लिए बाएं कार्ड को स्पर्श करें, अथवा डॉक्टर परामर्श पोर्टल के लिए दाएं कार्ड को स्पर्श करें।'
              : 'Welcome to AYURVAANI. Please touch the left card to start patient check-in, or the right card for doctor login.';
            speakText(welcomeText, language);
          }}
          className="flex items-center gap-2 px-4 py-2 rounded-full bg-slate-100 hover:bg-slate-200 border border-slate-200 text-xs font-semibold text-slate-700 transition-colors cursor-pointer"
        >
          <Volume2 className="w-4 h-4 text-emerald-600" />
          <span>
            {isHindi ? 'निर्देश दोबारा सुनें (Replay Guide)' : 'Replay Spoken Instructions'}
          </span>
        </button>
      </div>
    </div>
  );
};
