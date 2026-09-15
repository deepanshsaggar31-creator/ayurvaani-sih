import { useState, useEffect } from 'react';
import {
  Mic,
  MicOff,
  Volume2,
  Check,
  Flame,
  Stethoscope,
  HeartPulse,
  Activity,
  Brain,
  Accessibility,
  Thermometer,
  Sparkles
} from 'lucide-react';
import {
  LanguageCode,
  ClinicalMode,
  SymptomIntake,
  AyushAssessment
} from '../types';
import { sounds, speakText } from '../utils/audio';

interface Step2Props {
  symptoms: SymptomIntake;
  clinicalMode: ClinicalMode;
  onClinicalModeChange: (mode: ClinicalMode) => void;
  onUpdateSymptoms: (symptoms: Partial<SymptomIntake>) => void;
  onProceed: () => void;
  onBack: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
}

const CHIP_OPTIONS = [
  { id: 'chest', en: 'Chest & Breathing', hi: 'छाती व सांस', icon: HeartPulse },
  { id: 'abdomen', en: 'Stomach & Digestion', hi: 'पेट व पाचन', icon: Activity },
  { id: 'head', en: 'Head & Dizziness', hi: 'सिरदर्द व चक्कर', icon: Brain },
  { id: 'joints', en: 'Joints & Back Pain', hi: 'जोड़ व कमर दर्द', icon: Accessibility },
  { id: 'fever', en: 'Fever & Cold', hi: 'बुखार व खांसी', icon: Thermometer },
  { id: 'skin', en: 'Skin & Allergy', hi: 'त्वचा व एलर्जी', icon: Sparkles },
];

export const Step2ConversationalHistory = ({
  symptoms,
  clinicalMode,
  onClinicalModeChange,
  onUpdateSymptoms,
  onProceed,
  onBack,
  language,
  audioGuidance,
}: Step2Props) => {
  const [isListening, setIsListening] = useState(false);
  const [waveformBars, setWaveformBars] = useState([6, 12, 18, 10, 24, 14, 20, 8]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  const isHindi = language === 'hi';
  const questionText = isHindi
    ? 'आज आप अस्पताल किस परेशानी के लिए आए हैं?'
    : 'What brings you to the hospital today?';

  // Smooth audio waveform animation
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isListening) {
      interval = setInterval(() => {
        setWaveformBars(
          Array.from({ length: 8 }, () => Math.floor(Math.random() * 22) + 6)
        );
      }, 120);
    }
    return () => clearInterval(interval);
  }, [isListening]);

  const handlePlayQuestion = () => {
    sounds.playTap();
    setIsPlayingAudio(true);
    speakText(
      questionText,
      language,
      () => setIsPlayingAudio(true),
      () => setIsPlayingAudio(false)
    );
  };

  const handleToggleVoice = () => {
    sounds.playTap();
    if (isListening) {
      setIsListening(false);
      sounds.playSuccess();
      return;
    }

    setIsListening(true);

    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const rec = new SpeechRecognition();
        rec.lang = isHindi ? 'hi-IN' : 'en-IN';
        rec.interimResults = true;
        rec.onresult = (e: any) => {
          const text = Array.from(e.results).map((r: any) => r[0].transcript).join(' ');
          onUpdateSymptoms({ recordedTranscript: text, customDescription: text });
        };
        rec.onend = () => {
          setIsListening(false);
          sounds.playSuccess();
        };
        rec.onerror = () => simulateVoiceFallback();
        rec.start();
        return;
      } catch {
        simulateVoiceFallback();
      }
    } else {
      simulateVoiceFallback();
    }
  };

  const simulateVoiceFallback = () => {
    const samples = isHindi
      ? [
          'दो दिन से पेट में तेज गैस और एसिडिटी की समस्या है।',
          'सिर में सुबह से तेज दर्द और भारीपन लग रहा है।',
          'घुटनों में बहुत दर्द रहता है और चलने में परेशानी होती है।',
        ]
      : [
          'Experiencing severe stomach acidity and bloating since yesterday.',
          'Persistent headache and dizziness for the past 3 days.',
          'Knee joint pain and morning stiffness in the lower back.',
        ];
    const picked = samples[Math.floor(Math.random() * samples.length)];
    setTimeout(() => {
      onUpdateSymptoms({ recordedTranscript: picked, customDescription: picked });
      setIsListening(false);
      sounds.playSuccess();
    }, 2400);
  };

  const handleToggleChip = (id: string) => {
    sounds.playTap();
    const exists = symptoms.selectedSymptoms.includes(id);
    const updated = exists
      ? symptoms.selectedSymptoms.filter((s) => s !== id)
      : [...symptoms.selectedSymptoms, id];
    onUpdateSymptoms({ selectedSymptoms: updated });
  };

  const hasSelection =
    symptoms.selectedSymptoms.length > 0 ||
    symptoms.recordedTranscript.trim().length > 0;

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Clean Card Container */}
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-10 space-y-8">
        {/* Top Header: Clean Ayush Toggle Badge */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-4 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider">
              Mode:
            </span>
            {/* Clean Ayush Toggle Badge */}
            <div className="inline-flex items-center p-1 bg-slate-100 rounded-full border border-slate-200 text-xs font-semibold">
              <button
                onClick={() => {
                  sounds.playTap();
                  onClinicalModeChange('allopathy');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                  clinicalMode === 'allopathy'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Stethoscope className="w-3.5 h-3.5 text-emerald-600" />
                <span>Allopathy Standard</span>
              </button>

              <button
                onClick={() => {
                  sounds.playTap();
                  onClinicalModeChange('ayush');
                }}
                className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                  clinicalMode === 'ayush'
                    ? 'bg-white text-slate-900 shadow-2xs font-bold'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                <Flame className="w-3.5 h-3.5 text-amber-500" />
                <span>Ayurvedic Assessment</span>
              </button>
            </div>
          </div>

          <span className="text-xs font-medium text-slate-400">
            Step 02 of 04
          </span>
        </div>

        {/* Current Question in Clear, Large Typography */}
        <div className="space-y-2 text-center sm:text-left">
          <div className="flex items-center justify-center sm:justify-start gap-2">
            <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
              {questionText}
            </h1>
            <button
              onClick={handlePlayQuestion}
              className="p-1.5 rounded-full hover:bg-slate-100 text-slate-400 hover:text-emerald-600 transition-colors cursor-pointer"
              title="Listen to question"
            >
              <Volume2 className={`w-5 h-5 ${isPlayingAudio ? 'text-emerald-600 animate-pulse' : ''}`} />
            </button>
          </div>
          <p className="text-sm font-medium text-slate-500">
            {isHindi
              ? 'नीचे दिए गए विकल्पों पर स्पर्श करें या बोलकर बताएं।'
              : 'Select your symptoms below or speak naturally into the microphone.'}
          </p>
        </div>

        {/* Voice Input: Refined Audio Waveform Pill & Single "Tap to Speak" Button */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Audio Waveform Pill */}
            <div className="flex items-center gap-1 px-3 py-2 bg-white rounded-full border border-slate-200 h-9">
              {waveformBars.map((h, i) => (
                <span
                  key={i}
                  className={`w-1 rounded-full transition-all duration-150 ${
                    isListening ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                  style={{ height: `${isListening ? h : 6}px` }}
                />
              ))}
            </div>

            <div className="text-xs font-semibold text-slate-600">
              {isListening
                ? isHindi ? 'सुन रहे हैं... कृपया स्पष्ट बोलें' : 'Listening... Speak clearly'
                : symptoms.recordedTranscript
                ? `"${symptoms.recordedTranscript.slice(0, 35)}..."`
                : isHindi ? 'आवाज से लक्षण बताएं' : 'Speech input ready'}
            </div>
          </div>

          {/* Single Tap to Speak Button */}
          <button
            onClick={handleToggleVoice}
            className={`flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-2xs ${
              isListening
                ? 'bg-rose-600 text-white animate-pulse'
                : 'bg-slate-900 hover:bg-slate-800 text-white active:scale-98'
            }`}
            style={{ minHeight: '44px' }}
          >
            {isListening ? (
              <>
                <MicOff className="w-4 h-4" />
                <span>{isHindi ? 'रोकें' : 'Stop Speaking'}</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4 text-emerald-400" />
                <span>{isHindi ? 'बोलने के लिए दबाएं' : 'Tap to Speak'}</span>
              </>
            )}
          </button>
        </div>

        {/* Touch Input: 2x3 Grid of Clean, Large Selectable Option Chips */}
        <div className="space-y-3">
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider block">
            {isHindi ? 'लक्षण विकल्प (स्पर्श करें):' : 'Select Affected Area (Touch to select):'}
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CHIP_OPTIONS.map((chip) => {
              const isSelected = symptoms.selectedSymptoms.includes(chip.id);
              const Icon = chip.icon;

              return (
                <button
                  key={chip.id}
                  onClick={() => handleToggleChip(chip.id)}
                  className={`p-4 rounded-2xl border transition-all text-left cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-emerald-50/70 border-emerald-600 text-slate-900 shadow-2xs ring-1 ring-emerald-600'
                      : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                  style={{ minHeight: '84px' }}
                >
                  <div className="flex items-center justify-between w-full">
                    <Icon className={`w-5 h-5 ${isSelected ? 'text-emerald-600' : 'text-slate-400'}`} />
                    <div
                      className={`w-4 h-4 rounded-full border flex items-center justify-center ${
                        isSelected
                          ? 'border-emerald-600 bg-emerald-600 text-white'
                          : 'border-slate-300'
                      }`}
                    >
                      {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                    </div>
                  </div>

                  <div className="mt-2.5">
                    <div className="text-sm font-bold leading-snug">
                      {isHindi ? chip.hi : chip.en}
                    </div>
                    <div className="text-[11px] font-medium text-slate-400">
                      {isHindi ? chip.en : chip.hi}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* If Ayurvedic Assessment is active: Minimal Constitution Chips */}
        {clinicalMode === 'ayush' && (
          <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
              <Flame className="w-4 h-4 text-amber-500" />
              <span>Ayurvedic Clinical Markers (AIIA)</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Prakriti</span>
                <span className="font-semibold text-slate-800">Vata-Pitta Dominance</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Agni (Digestion)</span>
                <span className="font-semibold text-slate-800">Vishamagni (Irregular)</span>
              </div>
              <div className="p-2.5 rounded-xl bg-white border border-slate-200">
                <span className="text-slate-400 block text-[11px]">Koshtha (Bowel)</span>
                <span className="font-semibold text-slate-800">Madhyama (Moderate)</span>
              </div>
            </div>
          </div>
        )}

        {/* Navigation Actions */}
        <div className="flex items-center justify-between gap-4 pt-4 border-t border-slate-100">
          <button
            onClick={() => {
              sounds.playTap();
              onBack();
            }}
            className="py-3 px-6 rounded-xl font-semibold text-sm text-slate-600 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
            style={{ minHeight: '52px' }}
          >
            ← {isHindi ? 'पीछे' : 'Back'}
          </button>

          <button
            disabled={!hasSelection}
            onClick={() => {
              sounds.playTap();
              sounds.playSuccess();
              onProceed();
            }}
            className={`py-3.5 px-7 rounded-2xl font-bold text-sm sm:text-base transition-all flex items-center justify-center gap-2 cursor-pointer ${
              hasSelection
                ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs active:scale-98'
                : 'bg-slate-200 text-slate-400 cursor-not-allowed'
            }`}
            style={{ minHeight: '52px' }}
          >
            <span>{isHindi ? 'पर्ची स्कैन करें' : 'Continue to Document Scan'}</span>
            <span>→</span>
          </button>
        </div>
      </div>
    </div>
  );
};
