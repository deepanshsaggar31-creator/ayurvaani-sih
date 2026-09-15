import { useState, useEffect, useRef } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import {
  Check,
  Printer,
  RotateCcw,
  Clock,
  MapPin,
  QrCode,
  ShieldCheck,
  ScanLine,
  Maximize2
} from 'lucide-react';
import {
  LanguageCode,
  OpdToken,
  PatientInfo,
  ClinicalMode
} from '../types';
import { Stethoscope } from 'lucide-react';
import { sounds, speakText } from '../utils/audio';

interface Step4Props {
  token: OpdToken;
  patient: PatientInfo;
  clinicalMode: ClinicalMode;
  onFinishAndWipe: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
  onOpenDoctorDashboard?: () => void;
}

export const Step4SummaryToken = ({
  token,
  patient,
  clinicalMode,
  onFinishAndWipe,
  language,
  audioGuidance,
  onOpenDoctorDashboard,
}: Step4Props) => {
  const [secondsRemaining, setSecondsRemaining] = useState(60);
  const [isPrinting, setIsPrinting] = useState(false);
  const [hasPrinted, setHasPrinted] = useState(false);

  const [showQrDetails, setShowQrDetails] = useState(false);

  // Formatted data payload encoded specifically for hospital staff scanners and EMR intake
  const qrData = JSON.stringify({
    system: 'AIIA-Central-OPD',
    token: token.tokenNumber,
    room: token.roomNumber,
    dept: token.departmentName,
    doctor: token.assignedDoctor,
    patient: token.patientName || patient.name || 'Walk-in',
    abha: token.abhaId || patient.abhaId || 'N/A',
    priority: token.triagePriority,
    timestamp: token.timestamp,
    kiosk: 'KIOSK-04-GF',
  });

  const isHindi = language === 'hi';

  useEffect(() => {
    sounds.playSuccess();

    if (audioGuidance) {
      const text = isHindi
        ? `आपका ओपीडी टोकन नंबर ${token.tokenNumber} है। परामर्श कक्ष संख्या ${token.roomNumber} में जाएं।`
        : `Your OPD token is ${token.tokenNumber}. Please proceed to ${token.roomNumber}. Thank you.`;
      speakText(text, language);
    }
  }, []);

  // 60-second auto-reset timer per DPDP Act 2023
  const onFinishRef = useRef(onFinishAndWipe);
  useEffect(() => {
    onFinishRef.current = onFinishAndWipe;
  }, [onFinishAndWipe]);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          // Defer call outside React state update cycle
          setTimeout(() => {
            onFinishRef.current();
          }, 0);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const handlePrint = () => {
    sounds.playTap();
    setIsPrinting(true);
    sounds.playPrint();

    setTimeout(() => {
      setIsPrinting(false);
      setHasPrinted(true);
      sounds.playSuccess();
    }, 1800);
  };

  return (
    <div className="max-w-lg mx-auto space-y-6">
      {/* Top Completion Heading */}
      <div className="text-center space-y-1">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-100 text-emerald-700 mb-2">
          <Check className="w-6 h-6 stroke-[2.5]" />
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
          {isHindi ? 'पंजीकरण पूर्ण हुआ' : 'Check-In Complete'}
        </h1>
        <p className="text-xs sm:text-sm font-medium text-slate-500">
          {isHindi
            ? 'कृपया अपनी टोकन पर्ची लेकर निर्दिष्ट कक्ष में जाएं।'
            : 'Take your printed token slip and proceed to your consultation room.'}
        </p>
      </div>

      {/* Clean Printable Digital Token Slip (Swiss Monospaced Elegance) */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-sm overflow-hidden select-none">
        {/* Slip Header */}
        <div className="px-6 py-4 border-b border-slate-100 flex items-center justify-between text-xs text-slate-500">
          <div className="flex items-center gap-1.5 font-bold tracking-wider text-slate-900 uppercase">
            <span>AIIA CENTRAL OPD</span>
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          </div>
          <span className="font-mono text-[11px] font-medium text-slate-400">
            {token.timestamp} IST
          </span>
        </div>

        {/* Big Token Number & Room Assignment */}
        <div className="p-6 sm:p-8 text-center space-y-4">
          <div>
            <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
              OPD TOKEN NUMBER
            </span>
            <div className="text-5xl sm:text-6xl font-black tracking-tight text-slate-900 my-1 font-mono">
              {token.tokenNumber}
            </div>
            <div className="text-xs font-semibold text-emerald-700 bg-emerald-50 inline-block px-3 py-1 rounded-full border border-emerald-200/80">
              {token.departmentName}
            </div>
          </div>

          {/* Perforated Divider */}
          <div className="relative my-6 flex items-center justify-center">
            <div className="w-full border-t border-dashed border-slate-200" />
            <div className="absolute -left-9 w-5 h-5 rounded-full bg-slate-50 border border-slate-200" />
            <div className="absolute -right-9 w-5 h-5 rounded-full bg-slate-50 border border-slate-200" />
          </div>

          {/* Key Details Grid */}
          <div className="grid grid-cols-2 gap-3 text-left">
            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-[11px] font-medium text-slate-400 block">
                {isHindi ? 'परामर्श कक्ष' : 'Room Number'}
              </span>
              <span className="text-base font-bold text-slate-900 block mt-0.5">
                {token.roomNumber}
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {token.wingFloor}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-[11px] font-medium text-slate-400 block">
                {isHindi ? 'अनुमानित प्रतीक्षा' : 'Est. Wait Time'}
              </span>
              <span className="text-base font-bold text-slate-900 block mt-0.5">
                ~{token.estimatedWaitMinutes} Mins
              </span>
              <span className="text-[11px] text-slate-500 font-medium">
                {token.patientsAhead} patients ahead
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-[11px] font-medium text-slate-400 block">
                {isHindi ? 'मरीज का नाम' : 'Patient Name'}
              </span>
              <span className="text-sm font-bold text-slate-900 block mt-0.5 truncate">
                {token.patientName || patient.name || 'Registered Patient'}
              </span>
              <span className="text-[11px] text-slate-400 font-mono">
                {token.abhaId || 'ABHA-LINK'}
              </span>
            </div>

            <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200/70">
              <span className="text-[11px] font-medium text-slate-400 block">
                {isHindi ? 'परामर्श डॉक्टर' : 'Duty Doctor'}
              </span>
              <span className="text-sm font-bold text-slate-900 block mt-0.5 truncate">
                {token.assignedDoctor}
              </span>
              <span className="text-[11px] text-emerald-600 font-semibold">
                Available
              </span>
            </div>
          </div>

          {/* Dynamically Generated SVG QR Code for Hospital Staff Scanners */}
          <div className="pt-3 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3.5 text-left w-full sm:w-auto">
              {/* Dynamic SVG QR Code */}
              <div
                onClick={() => setShowQrDetails(!showQrDetails)}
                className="p-2 bg-white rounded-xl border border-slate-200 shadow-2xs cursor-pointer hover:border-emerald-500 transition-colors shrink-0 group relative"
                title="Tap to view encoded scanner data"
              >
                <QRCodeSVG
                  value={qrData}
                  size={76}
                  level="M"
                  fgColor="#0f172a"
                  bgColor="#ffffff"
                />
                <div className="absolute inset-0 bg-slate-900/60 rounded-xl opacity-0 group-hover:opacity-100 flex items-center justify-center text-white transition-opacity">
                  <Maximize2 className="w-4 h-4" />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-900">
                  <ScanLine className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Hospital Staff Scanner QR</span>
                </div>
                <div className="text-[11px] text-slate-500 font-medium leading-tight mt-0.5">
                  Scan at consultation room door or nursing triage desk
                </div>
                <button
                  type="button"
                  onClick={() => setShowQrDetails(!showQrDetails)}
                  className="mt-1 text-[10px] font-semibold text-emerald-700 hover:text-emerald-800 underline cursor-pointer"
                >
                  {showQrDetails ? 'Hide Encoded Payload' : 'Inspect Encoded Staff Payload'}
                </button>
              </div>
            </div>

            {/* Wayfinding directions note */}
            <div className="flex items-center gap-1.5 text-xs text-slate-500 shrink-0 self-start sm:self-center">
              <MapPin className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
              <span className="text-[11px] font-medium">Wing B • Floor 1</span>
            </div>
          </div>

          {/* Optional Expanded Encoded Payload Inspector */}
          {showQrDetails && (
            <div className="p-3 bg-slate-900 text-emerald-400 rounded-xl font-mono text-[11px] text-left overflow-x-auto select-all border border-slate-800 animate-in fade-in duration-150">
              <div className="text-[10px] uppercase font-bold text-slate-400 mb-1">
                Raw 2D Scanner Stream (JSON):
              </div>
              <code>{qrData}</code>
            </div>
          )}
        </div>

        {/* Print Button Bar */}
        <div className="p-4 bg-slate-50 border-t border-slate-100 flex items-center justify-center">
          <button
            onClick={handlePrint}
            disabled={isPrinting}
            className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer flex items-center justify-center gap-2 ${
              hasPrinted
                ? 'bg-emerald-50 text-emerald-800 border border-emerald-300'
                : 'bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 shadow-2xs'
            }`}
            style={{ minHeight: '48px' }}
          >
            <Printer className={`w-4 h-4 ${isPrinting ? 'animate-bounce' : ''}`} />
            <span>
              {isPrinting
                ? 'Dispensing slip from tray...'
                : hasPrinted
                ? 'Slip Dispensed ✓ (Tap to print copy)'
                : isHindi
                ? 'कागज़ की पर्ची निकालें (Print)'
                : 'Print Physical Paper Slip'}
            </span>
          </button>
        </div>
      </div>

      {/* Physician Doctor Portal Direct Link (for testing / staff demonstration) */}
      {onOpenDoctorDashboard && (
        <button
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

      {/* Finish & Start New Session Button */}
      <div className="space-y-2">
        <button
          onClick={() => {
            sounds.playTap();
            onFinishAndWipe();
          }}
          className="w-full py-4 px-6 rounded-2xl font-bold text-base bg-slate-900 hover:bg-slate-800 text-white shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
          style={{ minHeight: '52px' }}
        >
          <RotateCcw className="w-4 h-4" />
          <span>{isHindi ? 'सत्र समाप्त करें और नया सत्र शुरू करें' : 'Finish & Start New Session'}</span>
        </button>

        <div className="text-center text-[11px] font-medium text-slate-400">
          DPDP Act 2023: Session automatically resets in {secondsRemaining}s to protect patient privacy.
        </div>
      </div>
    </div>
  );
};
