import { useState, useEffect } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Printer,
  CheckCircle2,
  Clock,
  Building,
  User,
  Shield,
  Stethoscope,
  Share2,
  Sparkles,
  ArrowRight,
  AlertTriangle,
  RotateCcw
} from 'lucide-react';
import {
  OpdToken,
  LanguageCode,
  PatientInfo,
  ClinicalMode
} from '../types';
import { sounds, speakText, stopSpeaking } from '../utils/audio';

interface Step6Props {
  token: OpdToken;
  patient: PatientInfo;
  clinicalMode: ClinicalMode;
  onResetToGateway: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
  onOpenDoctorDashboard?: () => void;
}

export const Step6SummaryToken = ({
  token,
  patient,
  clinicalMode,
  onResetToGateway,
  language,
  audioGuidance,
  onOpenDoctorDashboard,
}: Step6Props) => {
  // Automated 10-second countdown timer requested
  const [secondsRemaining, setSecondsRemaining] = useState(10);
  const [isPrinting, setIsPrinting] = useState(false);
  const [hasPrinted, setHasPrinted] = useState(false);
  const isHindi = language === 'hi';

  // Formatted data payload encoded specifically for hospital staff scanners and EMR intake
  const qrData = JSON.stringify({
    system: 'AYURVAANI-Central-OPD',
    token: token.tokenNumber,
    room: token.roomNumber,
    dept: token.departmentName,
    doctor: token.assignedDoctor,
    patient: token.patientName || patient.name || 'Walk-in',
    abha: token.abhaId || patient.abhaId || 'N/A',
    priority: token.triagePriority,
    timestamp: token.timestamp,
    kiosk: 'KIOSK-01-GF',
  });

  useEffect(() => {
    sounds.playSuccess();

    if (audioGuidance) {
      const text = isHindi
        ? `आपका ओपीडी टोकन नंबर ${token.tokenNumber} है। परामर्श कक्ष संख्या ${token.roomNumber} में जाएं। यह स्क्रीन 10 सेकंड में स्वयं रीसेट हो जाएगी।`
        : `Your OPD token is ${token.tokenNumber}. Please proceed to ${token.roomNumber}. This terminal will automatically reset to the home gateway in 10 seconds.`;
      speakText(text, language);
    }
    return () => {
      stopSpeaking();
    };
  }, [audioGuidance, isHindi, language, token.tokenNumber, token.roomNumber]);

  // 10-second auto-reset countdown effect
  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          onResetToGateway();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [onResetToGateway]);

  const handlePrint = () => {
    sounds.playTap();
    setIsPrinting(true);
    sounds.playPrint();

    setTimeout(() => {
      setIsPrinting(false);
      setHasPrinted(true);
      sounds.playSuccess();
      if (audioGuidance) {
        speakText('Token slip printed. Please take your physical receipt.', language);
      }
    }, 1200);
  };

  return (
    <div className="max-w-xl mx-auto px-4 py-4 sm:py-6 space-y-6 select-none">
      {/* 10-Second Auto-Reset Banner */}
      <div className="p-3 sm:p-3.5 rounded-2xl bg-amber-50 border border-amber-300 text-amber-950 flex items-center justify-between shadow-2xs">
        <div className="flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-700 shrink-0 animate-spin" />
          <span className="text-xs font-bold">
            {isHindi
              ? `गोपनीयता हेतु टर्मिनल ${secondsRemaining}s में होम स्क्रीन पर रीसेट होगा`
              : `Terminal resets to Gateway in ${secondsRemaining}s for privacy`}
          </span>
        </div>

        {/* Progress Bar Mini */}
        <div className="w-16 h-2 rounded-full bg-amber-200 overflow-hidden">
          <div
            className="h-full bg-amber-600 transition-all duration-1000"
            style={{ width: `${(secondsRemaining / 10) * 100}%` }}
          />
        </div>
      </div>

      {/* Main Physical Style Hospital Token Slip Card */}
      <div className="bg-white rounded-3xl border-2 border-slate-300 shadow-lg p-6 sm:p-8 space-y-6 relative overflow-hidden">
        {/* Subtle Top Perforated Receipt Notch */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-2.5 bg-slate-100 rounded-b-md border-b border-x border-slate-300" />

        {/* Hospital Header */}
        <div className="text-center space-y-1 pb-4 border-b border-dashed border-slate-300">
          <div className="text-[11px] font-mono tracking-widest text-slate-500 uppercase">
            All India Institute of Clinical & AYUSH Medicine
          </div>
          <h1 className="text-xl font-extrabold text-slate-900">
            OPD CONSULTATION TOKEN
          </h1>
          <div className="text-xs text-slate-500 font-medium">
            Self-Service Intake Terminal • KIOSK-01 • {token.timestamp}
          </div>
        </div>

        {/* Massive High-Impact Token Number Display */}
        <div className="p-6 rounded-2xl bg-slate-900 text-white text-center space-y-2 shadow-inner">
          <div className="text-xs font-mono text-emerald-400 uppercase tracking-wider font-bold">
            YOUR ASSIGNED TOKEN NUMBER
          </div>
          <div className="text-5xl sm:text-6xl font-extrabold tracking-tight font-mono text-emerald-400">
            {token.tokenNumber}
          </div>
          <div className="inline-flex items-center gap-1.5 text-xs font-bold px-3 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700">
            <span>Triage Priority:</span>
            <span
              className={
                token.triagePriority.includes('Red')
                  ? 'text-rose-400'
                  : token.triagePriority.includes('Yellow')
                  ? 'text-amber-400'
                  : 'text-emerald-400'
              }
            >
              {token.triagePriority}
            </span>
          </div>
        </div>

        {/* Routing Information Grid */}
        <div className="grid grid-cols-2 gap-3 text-xs">
          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-slate-500 font-semibold mb-0.5">Consultation Room</div>
            <div className="text-base font-extrabold text-slate-900 flex items-center gap-1.5">
              <Building className="w-4 h-4 text-emerald-600" />
              <span>{token.roomNumber}</span>
            </div>
            <div className="text-[10px] text-slate-500 font-medium">Ground Floor East Wing</div>
          </div>

          <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
            <div className="text-slate-500 font-semibold mb-0.5">Assigned Physician</div>
            <div className="text-sm font-bold text-slate-900 truncate flex items-center gap-1.5">
              <User className="w-4 h-4 text-emerald-600 shrink-0" />
              <span className="truncate">{token.assignedDoctor}</span>
            </div>
            <div className="text-[10px] text-slate-500 font-medium">{token.departmentName}</div>
          </div>
        </div>

        {/* Patient Demographic Details Bar */}
        <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1 text-xs">
          <div className="flex justify-between text-slate-700">
            <span className="font-semibold">Patient Name:</span>
            <span className="font-bold text-slate-900">{patient.name || 'Walk-in Citizen'}</span>
          </div>
          <div className="flex justify-between text-slate-700 font-mono text-[11px]">
            <span>ABHA Health ID:</span>
            <span className="text-slate-900">{patient.abhaId || '14-8921-4402-9104'}</span>
          </div>
          <div className="flex justify-between text-slate-700">
            <span className="font-semibold">Estimated Wait:</span>
            <span className="font-bold text-emerald-700">{token.estimatedWaitMinutes} Minutes</span>
          </div>
        </div>

        {/* Hospital Staff QR Code for Rapid Intake Scan */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="text-xs font-bold text-slate-900 flex items-center gap-1.5">
              <Shield className="w-3.5 h-3.5 text-emerald-600" />
              <span>Doctor / Staff Scanner QR</span>
            </div>
            <div className="text-[11px] text-slate-500 max-w-[200px] leading-snug font-medium">
              Show this QR code at consultation room or registration desk.
            </div>
          </div>

          {/* Clean High-Contrast Geometric QR Code SVG dynamically generated */}
          <div className="p-2.5 bg-white rounded-xl border border-slate-300 shadow-2xs shrink-0 flex items-center justify-center">
            <QRCodeSVG
              value={qrData}
              size={84}
              level="M"
              includeMargin={false}
              className="w-20 h-20"
            />
          </div>
        </div>

        {/* Print Physical Slip Button */}
        <button
          type="button"
          onClick={handlePrint}
          disabled={isPrinting}
          className="w-full py-3.5 px-4 rounded-2xl bg-slate-900 hover:bg-slate-800 active:bg-black text-white font-bold text-sm shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
          style={{ minHeight: '48px' }}
        >
          <Printer className={`w-4 h-4 text-emerald-400 ${isPrinting ? 'animate-bounce' : ''}`} />
          <span>{isPrinting ? 'Dispensing Slip from Printer...' : hasPrinted ? '✓ Slip Printed (Print Again)' : 'Print Physical Token Slip'}</span>
        </button>
      </div>

      {/* Staff Testing: Review in Doctor Portal */}
      {onOpenDoctorDashboard && (
        <button
          type="button"
          onClick={() => {
            sounds.playTap();
            onOpenDoctorDashboard();
          }}
          className="w-full py-3 px-4 rounded-xl text-xs font-bold text-emerald-800 bg-emerald-50 hover:bg-emerald-100 border border-emerald-300 transition-all cursor-pointer flex items-center justify-center gap-2 shadow-2xs"
          style={{ minHeight: '44px' }}
        >
          <Stethoscope className="w-4 h-4 text-emerald-700" />
          <span>Review this Intake in Physician OPD Dashboard ➔</span>
        </button>
      )}

      {/* Reset to Gateway Immediately */}
      <button
        type="button"
        onClick={() => {
          sounds.playTap();
          onResetToGateway();
        }}
        className="w-full py-3 px-4 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 font-bold text-xs flex items-center justify-center gap-2 cursor-pointer shadow-2xs"
        style={{ minHeight: '44px' }}
      >
        <RotateCcw className="w-4 h-4 text-slate-500" />
        <span>Finish & Return to Gateway Now (वापस जाएं)</span>
      </button>
    </div>
  );
};
