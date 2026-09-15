import { useState, useEffect } from 'react';
import {
  QrCode,
  Smartphone,
  Shield,
  Volume2,
  CheckCircle2,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowLeft,
  ArrowRight,
  Sparkles
} from 'lucide-react';
import { LanguageCode, PatientInfo } from '../types';
import { sounds, speakText, stopSpeaking } from '../utils/audio';

interface Step2IdentificationProps {
  patient: PatientInfo;
  onUpdatePatient: (patient: Partial<PatientInfo>) => void;
  onProceed: () => void;
  onBack: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
}

export const Step2Identification = ({
  patient,
  onUpdatePatient,
  onProceed,
  onBack,
  language,
  audioGuidance,
}: Step2IdentificationProps) => {
  const [method, setMethod] = useState<'scan_qr' | 'masked_phone'>('scan_qr');
  const [rawPhone, setRawPhone] = useState(patient.phone.replace(/\D/g, '') || '');
  const [isMaskedVisible, setIsMaskedVisible] = useState(false);
  const [isListeningConsent, setIsListeningConsent] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const isHindi = language === 'hi';

  // Voice narration on step entry
  useEffect(() => {
    if (audioGuidance) {
      const text = isHindi
        ? 'कदम 2: कृपया अपना आभा क्यूआर कोड स्कैन करें अथवा मास्क किए गए फोन नंबर से पंजीकरण करें।'
        : 'Step 2: Please scan your ABHA QR code or enter your mobile number with automatic privacy masking.';
      speakText(text, language);
    }
    return () => {
      stopSpeaking();
    };
  }, [audioGuidance, language, isHindi]);

  // Masked string representation: e.g. "98765#####"
  const getMaskedDisplay = (val: string) => {
    if (!val) return '';
    if (isMaskedVisible) return val;
    // Show first 2 digits, then mask the rest with '#'
    return val
      .split('')
      .map((char, index) => (index < 2 ? char : '#'))
      .join('');
  };

  const handleKeypadPress = (digit: string) => {
    sounds.playTap();
    if (rawPhone.length < 10) {
      const updated = rawPhone + digit;
      setRawPhone(updated);
      onUpdatePatient({
        phone: updated,
        method: 'manual_abha',
        name: patient.name || 'Citizen Patient',
        age: patient.age || '42',
      });
    }
  };

  const handleKeypadBackspace = () => {
    sounds.playTap();
    const updated = rawPhone.slice(0, -1);
    setRawPhone(updated);
    onUpdatePatient({ phone: updated });
  };

  const handleKeypadClear = () => {
    sounds.playTap();
    setRawPhone('');
    onUpdatePatient({ phone: '' });
  };

  const handleSimulateScan = () => {
    sounds.playTap();
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      sounds.playSuccess();
      onUpdatePatient({
        method: 'scan_qr',
        name: 'Rajesh Kumar Sharma',
        age: '54',
        gender: 'male',
        abhaId: '14-8921-4402-9104',
        abhaAddress: 'rajesh.sharma@abdm',
        phone: '+91 98765 43210',
        consentGiven: true,
      });
      if (audioGuidance) {
        speakText('ABHA profile synchronized successfully.', language);
      }
    }, 750);
  };

  const handleListenConsent = () => {
    sounds.playTap();
    setIsListeningConsent(true);
    const narration = isHindi
      ? 'डिजिटल व्यक्तिगत डेटा संरक्षण कानून 2023 के तहत, आपका विवरण केवल आज के ओपीडी परामर्श एवं ईएचआर रिकॉर्ड के लिए सुरक्षित रखा जाएगा। आगे बढ़ने के लिए सहमति बॉक्स चुनें।'
      : 'Under the Digital Personal Data Protection Act 2023, your demographic and clinical data is collected strictly for today’s OPD consultation and hospital records. Please check the consent box to proceed.';

    speakText(
      narration,
      language,
      () => setIsListeningConsent(true),
      () => setIsListeningConsent(false)
    );
  };

  const isValid =
    patient.consentGiven &&
    ((method === 'scan_qr' && (patient.abhaId || patient.name)) ||
      (method === 'masked_phone' && rawPhone.length >= 10));

  return (
    <div className="max-w-3xl mx-auto px-4 py-4 sm:py-6 space-y-6 select-none">
      {/* Step Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Shield className="w-3.5 h-3.5 text-emerald-600" />
          <span>Step 2 of 6 • Patient Identification & DPDP Consent</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {isHindi ? 'मरीज पहचान एवं डेटा सहमति' : 'Patient Check-In & Privacy Shield'}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto font-medium">
          {isHindi
            ? 'आभा कार्ड क्यूआर स्कैन करें अथवा भीड़-भाड़ वाली ओपीडी में सुरक्षित पिन दर्ज करें।'
            : 'Scan your ABHA QR card or enter your phone number with masked privacy in crowded queues.'}
        </p>
      </div>

      {/* Main Container Card */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
        {/* Method Toggle */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100 rounded-2xl border border-slate-200">
          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              setMethod('scan_qr');
            }}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              method === 'scan_qr'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <QrCode className="w-4 h-4 text-emerald-600" />
            <span>Scan ABHA QR</span>
          </button>
          <button
            type="button"
            onClick={() => {
              sounds.playTap();
              setMethod('masked_phone');
            }}
            className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              method === 'masked_phone'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            <Lock className="w-4 h-4 text-emerald-600" />
            <span>Masked Phone/Pin</span>
          </button>
        </div>

        {/* Option 1: Scan ABHA QR */}
        {method === 'scan_qr' && (
          <div className="space-y-4">
            <div className="p-6 rounded-2xl bg-slate-50 border-2 border-dashed border-slate-300 text-center flex flex-col items-center justify-center gap-3">
              <div className="w-16 h-16 rounded-2xl bg-emerald-100/70 text-emerald-700 flex items-center justify-center">
                <QrCode className={`w-8 h-8 ${isScanning ? 'animate-pulse text-emerald-600' : ''}`} />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-bold text-slate-900">
                  Hold your Ayushman Bharat Health Card (ABHA) to the scanner
                </p>
                <p className="text-xs text-slate-500">
                  Instant fetch of name, gender, age, and existing OPD registration
                </p>
              </div>

              <button
                type="button"
                onClick={handleSimulateScan}
                disabled={isScanning}
                className="mt-2 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white text-xs font-bold shadow-2xs cursor-pointer disabled:opacity-50"
              >
                <Sparkles className="w-4 h-4" />
                <span>{isScanning ? 'Reading ABHA QR...' : 'Simulate Scan ABHA QR'}</span>
              </button>
            </div>

            {/* If Scanned Profile Active */}
            {patient.name && (
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                    {patient.name.charAt(0)}
                  </div>
                  <div>
                    <div className="text-sm font-bold text-slate-900 flex items-center gap-1.5">
                      <span>{patient.name}</span>
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    </div>
                    <div className="text-xs text-slate-600 font-mono">
                      ABHA: {patient.abhaId || '14-8921-4402-9104'} • Age {patient.age || '54'} ({patient.gender || 'Male'})
                    </div>
                  </div>
                </div>
                <span className="text-xs font-bold text-emerald-700 bg-white px-2.5 py-1 rounded-full border border-emerald-200">
                  Verified
                </span>
              </div>
            )}
          </div>
        )}

        {/* Option 2: Masked Phone / PIN Input */}
        {method === 'masked_phone' && (
          <div className="space-y-4">
            <div className="space-y-1.5">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Mobile Number (Auto-Masked for Privacy)</span>
                </span>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    setIsMaskedVisible(!isMaskedVisible);
                  }}
                  className="text-emerald-700 hover:text-emerald-800 text-[11px] font-semibold flex items-center gap-1 cursor-pointer"
                >
                  {isMaskedVisible ? (
                    <>
                      <EyeOff className="w-3 h-3" />
                      <span>Hide Digits</span>
                    </>
                  ) : (
                    <>
                      <Eye className="w-3 h-3" />
                      <span>Reveal Digits</span>
                    </>
                  )}
                </button>
              </label>

              {/* Masked Display Screen */}
              <div className="w-full h-14 px-4 rounded-2xl bg-slate-900 text-emerald-400 font-mono text-2xl tracking-widest flex items-center justify-between border-2 border-slate-800 shadow-inner">
                <span>{getMaskedDisplay(rawPhone) || 'Enter 10-digit number'}</span>
                <span className="text-xs text-slate-400 font-sans tracking-normal">
                  {rawPhone.length}/10
                </span>
              </div>
              <p className="text-[11px] text-slate-500 font-medium">
                🔒 Digits automatically turn into <span className="font-mono font-bold text-slate-700">#</span> to prevent shoulder surfing in crowded OPD lobbies.
              </p>
            </div>

            {/* Quick Touch Keypad for Kiosk */}
            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto pt-1">
              {['1', '2', '3', '4', '5', '6', '7', '8', '9'].map((digit) => (
                <button
                  key={digit}
                  type="button"
                  onClick={() => handleKeypadPress(digit)}
                  className="h-12 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-900 font-bold text-lg flex items-center justify-center transition-colors cursor-pointer border border-slate-200"
                >
                  {digit}
                </button>
              ))}
              <button
                type="button"
                onClick={handleKeypadClear}
                className="h-12 rounded-xl bg-slate-100 hover:bg-rose-50 active:bg-rose-100 text-rose-700 font-bold text-xs flex items-center justify-center transition-colors cursor-pointer border border-slate-200"
              >
                Clear
              </button>
              <button
                type="button"
                onClick={() => handleKeypadPress('0')}
                className="h-12 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-900 font-bold text-lg flex items-center justify-center transition-colors cursor-pointer border border-slate-200"
              >
                0
              </button>
              <button
                type="button"
                onClick={handleKeypadBackspace}
                className="h-12 rounded-xl bg-slate-100 hover:bg-slate-200 active:bg-slate-300 text-slate-700 font-bold text-xs flex items-center justify-center transition-colors cursor-pointer border border-slate-200"
              >
                ⌫ Back
              </button>
            </div>

            {/* Patient Name / Age manual fields if phone used */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              <div>
                <label className="text-xs font-semibold text-slate-600 block mb-1">
                  Patient Full Name (मरीज का नाम)
                </label>
                <input
                  type="text"
                  value={patient.name}
                  onChange={(e) => onUpdatePatient({ name: e.target.value })}
                  placeholder="e.g. Ramesh Kumar"
                  className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-500"
                />
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Age (उम्र)
                  </label>
                  <input
                    type="number"
                    value={patient.age}
                    onChange={(e) => onUpdatePatient({ age: e.target.value })}
                    placeholder="e.g. 45"
                    className="w-full h-11 px-3 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-500"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-slate-600 block mb-1">
                    Gender (लिंग)
                  </label>
                  <select
                    value={patient.gender}
                    onChange={(e) =>
                      onUpdatePatient({
                        gender: e.target.value as PatientInfo['gender'],
                      })
                    }
                    className="w-full h-11 px-2 rounded-xl border border-slate-200 text-sm font-medium text-slate-900 focus:outline-none focus:border-emerald-500 bg-white"
                  >
                    <option value="">Select</option>
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                    <option value="other">Other</option>
                  </select>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* DPDP Act 2023 Audio Consent Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200 space-y-3">
          <div className="flex items-start justify-between gap-2">
            <div className="flex items-center gap-2">
              <Shield className="w-5 h-5 text-emerald-700 shrink-0" />
              <span className="text-xs sm:text-sm font-bold text-emerald-950">
                DPDP Act 2023 Digital Health Consent (डेटा संरक्षण सहमति)
              </span>
            </div>
            <button
              type="button"
              onClick={handleListenConsent}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white text-emerald-800 text-xs font-bold border border-emerald-300 shadow-2xs hover:bg-emerald-50 cursor-pointer"
            >
              <Volume2 className={`w-3.5 h-3.5 text-emerald-600 ${isListeningConsent ? 'animate-bounce' : ''}`} />
              <span>{isListeningConsent ? 'Listening...' : 'Listen in Audio'}</span>
            </button>
          </div>

          <p className="text-xs text-slate-700 font-medium leading-relaxed">
            I explicitly consent to creating today’s OPD consultation ticket and linking my health identifiers with the hospital EHR under the Digital Personal Data Protection Act 2023. Data is never shared with third parties.
          </p>

          <label className="flex items-center gap-3 pt-1 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={patient.consentGiven}
              onChange={(e) => {
                sounds.playTap();
                onUpdatePatient({ consentGiven: e.target.checked });
              }}
              className="w-5 h-5 rounded text-emerald-600 focus:ring-emerald-500 border-slate-300 cursor-pointer"
            />
            <span className="text-xs font-bold text-slate-900">
              I agree and grant consent for OPD triage and clinical care (सहमति प्रदान करता हूँ)
            </span>
          </label>
        </div>
      </div>

      {/* Navigation Buttons */}
      <div className="flex items-center justify-between gap-4 pt-2">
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
          <span>Back to Language</span>
        </button>

        <button
          type="button"
          disabled={!isValid}
          onClick={() => {
            sounds.playTap();
            onProceed();
          }}
          className="px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 active:bg-emerald-800 text-white font-bold text-sm shadow-sm transition-all cursor-pointer flex items-center gap-2 disabled:opacity-40 disabled:cursor-not-allowed"
          style={{ minHeight: '48px' }}
        >
          <span>Select Medical Stream ➔</span>
        </button>
      </div>
    </div>
  );
};
