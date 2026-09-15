import { useState } from 'react';
import {
  QrCode,
  User,
  Volume2,
  Check,
  CheckCircle2,
  Shield,
  Sparkles
} from 'lucide-react';
import { LanguageCode, PatientInfo } from '../types';
import { sounds, speakText } from '../utils/audio';

interface Step1Props {
  patient: PatientInfo;
  onUpdatePatient: (patient: Partial<PatientInfo>) => void;
  onProceed: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
}

export const Step1Identification = ({
  patient,
  onUpdatePatient,
  onProceed,
  language,
  audioGuidance,
}: Step1Props) => {
  const [method, setMethod] = useState<'scan_qr' | 'manual'>('scan_qr');
  const [isListeningConsent, setIsListeningConsent] = useState(false);
  const [isScanning, setIsScanning] = useState(false);

  const isHindi = language === 'hi';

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
      });
    }, 700);
  };

  const handleListenConsent = () => {
    sounds.playTap();
    setIsListeningConsent(true);
    const narration = isHindi
      ? 'डिजिटल व्यक्तिगत डेटा संरक्षण कानून 2023 के तहत, आपका विवरण केवल आज के ओपीडी परामर्श के लिए उपयोग होगा। आगे बढ़ने के लिए सहमति बॉक्स चुनें।'
      : 'In accordance with the Digital Personal Data Protection Act 2023, your information will only be used for today’s OPD consultation and consultation records. Please check the consent box to proceed.';

    speakText(
      narration,
      language,
      () => setIsListeningConsent(true),
      () => setIsListeningConsent(false)
    );
  };

  const isFormValid =
    patient.consentGiven &&
    patient.name.trim().length > 0 &&
    patient.age.trim().length > 0;

  return (
    <div className="max-w-2xl mx-auto">
      {/* Clean Centered Card */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-10 space-y-7">
        {/* Header Title */}
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {isHindi ? 'मरीज पंजीकरण एवं सहमति' : 'Patient Check-In'}
          </h1>
          <p className="text-sm font-medium text-slate-500 max-w-md mx-auto">
            {isHindi
              ? 'आभा (ABHA) क्यूआर स्कैन करें अथवा विवरण दर्ज करें'
              : 'Scan your ABHA health QR code or enter your hospital registration details.'}
          </p>
        </div>

        {/* 2 Primary Check-In Methods Segmented Control */}
        <div className="grid grid-cols-2 gap-2 p-1.5 bg-slate-100/90 rounded-2xl border border-slate-200">
          <button
            onClick={() => {
              sounds.playTap();
              setMethod('scan_qr');
            }}
            className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              method === 'scan_qr'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            style={{ minHeight: '52px' }}
          >
            <QrCode className="w-4 h-4 text-emerald-600" />
            <span>{isHindi ? 'आभा क्यूआर स्कैन' : 'Scan ABHA QR'}</span>
          </button>

          <button
            onClick={() => {
              sounds.playTap();
              setMethod('manual');
            }}
            className={`flex items-center justify-center gap-2.5 py-3 px-4 rounded-xl text-sm font-semibold transition-all cursor-pointer ${
              method === 'manual'
                ? 'bg-white text-slate-900 shadow-2xs font-bold'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            style={{ minHeight: '52px' }}
          >
            <User className="w-4 h-4 text-emerald-600" />
            <span>{isHindi ? 'सीधा पंजीकरण' : 'Manual ID / Walk-in'}</span>
          </button>
        </div>

        {/* Method 1: Scan ABHA QR */}
        {method === 'scan_qr' && (
          <div className="space-y-5">
            {/* Illustrative QR Scanner Box */}
            <div className="relative rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/60 p-8 flex flex-col items-center justify-center text-center overflow-hidden">
              {/* Subtle Scanning Laser Line */}
              <div
                className={`absolute inset-x-0 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981] transition-all duration-700 ${
                  isScanning ? 'top-3/4 animate-pulse' : 'top-1/2 opacity-30'
                }`}
              />

              {/* Minimal Target Frame Brackets */}
              <div className="relative w-44 h-44 rounded-xl bg-white border border-slate-200 shadow-2xs flex flex-col items-center justify-center p-4">
                <QrCode className="w-20 h-20 text-slate-300 stroke-[1.5]" />
                <span className="text-[11px] font-medium text-slate-400 mt-2">
                  Optical Window
                </span>

                {/* Subtle corner reticles */}
                <span className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-emerald-600" />
                <span className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-emerald-600" />
                <span className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-emerald-600" />
                <span className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-emerald-600" />
              </div>

              <p className="text-xs font-semibold text-slate-600 mt-4">
                {isHindi
                  ? 'आयुष्मान कार्ड या आरोग्य सेतु ऐप का क्यूआर कोड सामने लाएं'
                  : 'Hold your ABHA card or Arogya Setu QR code flat in front of the scanner'}
              </p>

              {/* Quick simulation button */}
              <button
                type="button"
                onClick={handleSimulateScan}
                className="mt-3.5 inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200/80 transition-colors cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{isScanning ? 'Verifying...' : 'Simulate ABHA QR Scan'}</span>
              </button>
            </div>

            {/* Verified Patient Card when scanned */}
            {patient.abhaId && (
              <div className="p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200 text-slate-900 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0">
                    <Check className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="font-bold text-sm text-slate-900 flex items-center gap-1.5">
                      {patient.name}
                      <span className="text-xs font-normal text-emerald-700 font-mono">
                        ({patient.abhaId})
                      </span>
                    </div>
                    <div className="text-xs text-slate-500 font-medium">
                      Age {patient.age} • {patient.gender === 'male' ? 'Male' : 'Female'} • ABDM Verified
                    </div>
                  </div>
                </div>
                <span className="text-[11px] font-bold text-emerald-700 uppercase tracking-wider px-2 py-0.5 rounded-full bg-emerald-100">
                  Ready
                </span>
              </div>
            )}
          </div>
        )}

        {/* Method 2: Manual ID / Walk-in */}
        {method === 'manual' && (
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isHindi ? 'मरीज का पूरा नाम *' : 'Patient Full Name *'}
              </label>
              <input
                type="text"
                value={patient.name}
                onChange={(e) => onUpdatePatient({ name: e.target.value })}
                placeholder="e.g. Ramesh Chandra"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-semibold text-base focus:bg-white focus:border-emerald-600 outline-hidden transition-colors"
                style={{ minHeight: '52px' }}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isHindi ? 'उम्र (वर्ष) *' : 'Age (Years) *'}
                </label>
                <input
                  type="number"
                  value={patient.age}
                  onChange={(e) => onUpdatePatient({ age: e.target.value })}
                  placeholder="e.g. 48"
                  className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-semibold text-base focus:bg-white focus:border-emerald-600 outline-hidden transition-colors"
                  style={{ minHeight: '52px' }}
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {isHindi ? 'लिंग *' : 'Gender *'}
                </label>
                <div className="grid grid-cols-3 gap-1.5">
                  {[
                    { key: 'male', label: isHindi ? 'पुरुष' : 'Male' },
                    { key: 'female', label: isHindi ? 'महिला' : 'Female' },
                    { key: 'other', label: isHindi ? 'अन्य' : 'Other' },
                  ].map((g) => (
                    <button
                      key={g.key}
                      type="button"
                      onClick={() => {
                        sounds.playTap();
                        onUpdatePatient({ gender: g.key as 'male' | 'female' | 'other' });
                      }}
                      className={`py-2 px-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer text-center ${
                        patient.gender === g.key
                          ? 'bg-slate-900 text-white border-slate-900 font-bold'
                          : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                      }`}
                      style={{ minHeight: '52px' }}
                    >
                      {g.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1.5">
                {isHindi ? 'आभा संख्या या मोबाइल नंबर (वैकल्पिक)' : 'ABHA Number or Mobile (Optional)'}
              </label>
              <input
                type="text"
                value={patient.phone || patient.abhaId}
                onChange={(e) => onUpdatePatient({ phone: e.target.value, abhaId: e.target.value })}
                placeholder="e.g. +91 98765 43210"
                className="w-full px-4 py-3 rounded-xl border border-slate-200 bg-slate-50 text-slate-900 font-semibold text-base focus:bg-white focus:border-emerald-600 outline-hidden transition-colors"
                style={{ minHeight: '52px' }}
              />
            </div>
          </div>
        )}

        {/* Simple DPDP-Compliant Consent Checkbox with Audio Button */}
        <div className="pt-2 border-t border-slate-200/80">
          <div className="p-4 rounded-2xl bg-slate-50/80 border border-slate-200/90 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            {/* Checkbox */}
            <label className="flex items-start gap-3 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={patient.consentGiven}
                onChange={(e) => {
                  sounds.playTap();
                  const val = e.target.checked;
                  onUpdatePatient({
                    consentGiven: val,
                    consentTimestamp: val ? new Date().toISOString() : undefined,
                  });
                  if (val) sounds.playSuccess();
                }}
                className="mt-0.5 w-5 h-5 rounded-md border-slate-300 text-emerald-600 focus:ring-emerald-500 cursor-pointer"
              />
              <span className="text-xs sm:text-sm font-medium text-slate-700 leading-snug">
                {isHindi
                  ? 'मैं आज के ओपीडी परामर्श हेतु अपना विवरण साझा करने की स्वेच्छा से सहमति देता/देती हूँ (DPDP 2023 एवं ABDM मानक)।'
                  : 'I give voluntary consent to share my health information for today\'s OPD triage under ABDM and DPDP Act 2023.'}
              </span>
            </label>

            {/* Audio Button ("Listen to consent terms") */}
            <button
              type="button"
              onClick={handleListenConsent}
              className={`shrink-0 flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                isListeningConsent
                  ? 'bg-emerald-600 text-white border-emerald-600 animate-pulse'
                  : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
              }`}
              style={{ minHeight: '44px' }}
            >
              <Volume2 className="w-3.5 h-3.5 text-emerald-600" />
              <span>{isListeningConsent ? 'Speaking...' : isHindi ? 'नियम सुनें' : 'Listen to terms'}</span>
            </button>
          </div>
        </div>

        {/* Continue Button */}
        <button
          disabled={!isFormValid}
          onClick={() => {
            sounds.playTap();
            onProceed();
          }}
          className={`w-full py-3.5 px-6 rounded-2xl font-bold text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
            isFormValid
              ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs active:scale-98'
              : 'bg-slate-200 text-slate-400 cursor-not-allowed'
          }`}
          style={{ minHeight: '52px' }}
        >
          <span>{isHindi ? 'लक्षण दर्ज करें' : 'Continue to Symptoms'}</span>
          <span className="text-lg">→</span>
        </button>
      </div>
    </div>
  );
};
