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
  Sparkles,
  ArrowLeft,
  ArrowRight,
  Sliders,
  CheckCircle2
} from 'lucide-react';
import {
  LanguageCode,
  ClinicalMode,
  SymptomIntake,
  AyushAssessment
} from '../types';
import { sounds, speakText, stopSpeaking } from '../utils/audio';
import { supabase } from '../supabaseClient';

interface Step4Props {
  symptoms: SymptomIntake;
  clinicalMode: ClinicalMode;
  activeConsultationId: string | null;
  onUpdateSymptoms: (symptoms: Partial<SymptomIntake>) => void;
  onProceed: () => void;
  onBack: () => void;
  onEmergency: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
}

const CHIP_OPTIONS = [
  { id: 'chest', en: 'Chest & Breathing', hi: 'छाती व सांस', icon: HeartPulse, desc: 'Heaviness, breathlessness' },
  { id: 'abdomen', en: 'Stomach & Digestion', hi: 'पेट व पाचन', icon: Activity, desc: 'Acidity, bloating, gas' },
  { id: 'head', en: 'Head & Dizziness', hi: 'सिरदर्द व चक्कर', icon: Brain, desc: 'Throbbing, vertigo' },
  { id: 'joints', en: 'Joints & Back Pain', hi: 'जोड़ व कमर दर्द', icon: Accessibility, desc: 'Stiffness, swelling' },
  { id: 'fever', en: 'Fever & Cold', hi: 'बुखार व खांसी', icon: Thermometer, desc: 'Chills, cough, flu' },
  { id: 'skin', en: 'Skin & Allergy', hi: 'त्वचा व एलर्जी', icon: Sparkles, desc: 'Rash, itching, hives' },
];

export const Step4ConversationalHistory = ({
  symptoms,
  clinicalMode,
  activeConsultationId,
  onUpdateSymptoms,
  onProceed,
  onBack,
  onEmergency,
  language,
  audioGuidance,
}: Step4Props) => {
  const [isListening, setIsListening] = useState(false);
  const [waveformBars, setWaveformBars] = useState([6, 12, 18, 10, 24, 14, 20, 8]);
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [chatMessages, setChatMessages] = useState<{role: string, content: string}[]>([]);
  const [isAiTyping, setIsAiTyping] = useState(false);
  const [currentDraft, setCurrentDraft] = useState('');

  const isHindi = language === 'hi';
  const questionText = isHindi
    ? 'आज आप अस्पताल किस परेशानी के लिए आए हैं?'
    : 'What symptoms or health concerns bring you in today?';

  // Waveform animation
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

  // Spoken instructions on entry
  useEffect(() => {
    if (audioGuidance) {
      speakText(questionText, language);
    }
    return () => {
      stopSpeaking();
    };
  }, [audioGuidance, language, questionText]);

  const sendToAI = async (text: string) => {
    if (!text.trim() || !activeConsultationId) return;
    
    setChatMessages(prev => [...prev, { role: 'patient', content: text }]);
    setIsAiTyping(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('process-conversation', {
        body: { 
          consultationId: activeConsultationId, 
          message: text,
          clinicalMode: clinicalMode,
          language: language
        }
      });

      if (error) throw error;
      
      const aiResponse = data.message;
      setChatMessages(prev => [...prev, { role: 'ai', content: aiResponse }]);
      
      if (data.isEmergency) {
        onEmergency();
        // Set is_emergency to true in the database for the Doctor Dashboard
        if (activeConsultationId) {
          await supabase.from('consultations').update({ is_emergency: true }).eq('id', activeConsultationId);
        }
      }
      
      // Auto-play TTS for AI response
      if (audioGuidance) {
        speakText(aiResponse, language);
      }
    } catch (err: any) {
      console.error("AI Error:", err);
    } finally {
      setIsAiTyping(false);
    }
  };

  const handleToggleVoice = () => {
    sounds.playTap();
    if (isListening) {
      setIsListening(false);
      sounds.playSuccess();
      return;
    }

    setIsListening(true);
    setCurrentDraft('');

    const SpeechRecognition =
      (window as unknown as { SpeechRecognition?: any; webkitSpeechRecognition?: any }).SpeechRecognition ||
      (window as unknown as { webkitSpeechRecognition?: any }).webkitSpeechRecognition;

    if (SpeechRecognition) {
      try {
        const rec = new SpeechRecognition();
        rec.lang = isHindi ? 'hi-IN' : 'en-IN';
        rec.interimResults = true;
        let finalTranscript = '';
        rec.onresult = (e: any) => {
          let draft = '';
          for (let i = e.resultIndex; i < e.results.length; ++i) {
            if (e.results[i].isFinal) {
              finalTranscript += e.results[i][0].transcript;
            } else {
              draft += e.results[i][0].transcript;
            }
          }
          setCurrentDraft(draft);
        };
        rec.onend = () => {
          setIsListening(false);
          sounds.playSuccess();
          if (finalTranscript || currentDraft) {
            const textToProcess = finalTranscript || currentDraft;
            onUpdateSymptoms({ 
              recordedTranscript: symptoms.recordedTranscript + ' ' + textToProcess, 
              customDescription: textToProcess 
            });
            setCurrentDraft('');
            sendToAI(textToProcess);
          }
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
          'Experiencing severe stomach acidity and burning in the upper abdomen.',
          'Persistent throbbing headache and lightheadedness since yesterday.',
          'Knee joint stiffness and lower back pain especially in the morning.',
        ];
    const picked = samples[Math.floor(Math.random() * samples.length)];
    setTimeout(() => {
      onUpdateSymptoms({ 
        recordedTranscript: symptoms.recordedTranscript + ' ' + picked, 
        customDescription: picked 
      });
      setIsListening(false);
      sounds.playSuccess();
      sendToAI(picked);
    }, 2000);
  };

  const handleToggleChip = (id: string) => {
    sounds.playTap();
    const exists = symptoms.selectedSymptoms.includes(id);
    const updated = exists
      ? symptoms.selectedSymptoms.filter((s) => s !== id)
      : [...symptoms.selectedSymptoms, id];
    onUpdateSymptoms({ selectedSymptoms: updated });
    
    // Automatically trigger AI adaptive questioning based on the selection
    if (!exists) {
      const option = CHIP_OPTIONS.find(opt => opt.id === id);
      if (option) {
        const textToProcess = isHindi 
          ? `मुझे ${option.hi} (${option.desc}) की समस्या हो रही है।`
          : `I am experiencing symptoms related to ${option.en} (${option.desc}).`;
        sendToAI(textToProcess);
      }
    }
  };

  const hasSelection =
    symptoms.selectedSymptoms.length > 0 ||
    symptoms.recordedTranscript.trim().length > 0;

  return (
    <div className="max-w-4xl mx-auto px-4 py-4 sm:py-6 space-y-6 select-none">
      {/* Step Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-bold border border-emerald-200">
          <Mic className="w-3.5 h-3.5 text-emerald-600" />
          <span>
            Step 4 of 6 • Multimodal Conversational History ({clinicalMode === 'ayush' ? 'Dashavidha Pariksha' : 'SOCRATES'})
          </span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900">
          {questionText}
        </h1>
        <p className="text-sm sm:text-base text-slate-600 max-w-lg mx-auto font-medium">
          {isHindi
            ? 'नीचे दिए गए कार्ड्स पर स्पर्श करें अथवा माइक बटन दबाकर अपनी भाषा में बोलें।'
            : 'Select large symptom cards below or speak naturally into the microphone.'}
        </p>
      </div>

      {/* Main Form Container */}
      <div className="bg-white rounded-3xl border border-slate-200 shadow-xs p-6 sm:p-8 space-y-6">
        {/* Dual-Mode Voice Mic Box */}
        <div className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            {/* Live Audio Waveform */}
            <div className="flex items-center gap-1 px-3 py-2 bg-white rounded-full border border-slate-200 h-10 shadow-2xs">
              {waveformBars.map((h, i) => (
                <span
                  key={i}
                  className={`w-1.5 rounded-full transition-all duration-150 ${
                    isListening ? 'bg-emerald-600' : 'bg-slate-300'
                  }`}
                  style={{ height: `${isListening ? h : 6}px` }}
                />
              ))}
            </div>

            <div>
              <div className="text-xs font-bold text-slate-900">
                {isListening
                  ? isHindi ? 'माइक सक्रिय है... कृपया बोलें' : 'Microphone Active... Speak clearly'
                  : isHindi ? 'आवाज़ से लक्षण बताएं' : 'Voice Input Ready'}
              </div>
              <div className="text-[11px] text-slate-500 max-w-sm truncate">
                {isListening && currentDraft
                  ? `"${currentDraft}"`
                  : isHindi ? 'माइक दबाकर अपनी परेशानी बताएं' : 'Tap the green mic button to dictate'}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleToggleVoice}
            className={`px-5 py-2.5 rounded-xl font-bold text-xs flex items-center gap-2 cursor-pointer transition-all shadow-2xs ${
              isListening
                ? 'bg-rose-600 hover:bg-rose-700 text-white animate-pulse'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white'
            }`}
          >
            {isListening ? (
              <>
                <MicOff className="w-4 h-4" />
                <span>Stop Listening</span>
              </>
            ) : (
              <>
                <Mic className="w-4 h-4" />
                <span>Tap to Speak (बोलें)</span>
              </>
            )}
          </button>
        </div>

        {/* Live Chat History */}
        {chatMessages.length > 0 && (
          <div className="flex flex-col gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200 max-h-64 overflow-y-auto">
            {chatMessages.map((msg, idx) => (
              <div key={idx} className={`max-w-[85%] p-3 rounded-2xl text-sm ${
                msg.role === 'patient' 
                  ? 'bg-emerald-100 text-emerald-900 self-end rounded-tr-sm' 
                  : 'bg-white border border-slate-200 text-slate-800 self-start rounded-tl-sm shadow-2xs'
              }`}>
                <span className="block text-[10px] font-bold uppercase mb-0.5 opacity-50">
                  {msg.role === 'patient' ? (isHindi ? 'आप' : 'You') : (isHindi ? 'एआई सहायक' : 'MediKiosk AI')}
                </span>
                {msg.content}
              </div>
            ))}
            {isAiTyping && (
              <div className="self-start text-xs font-medium text-slate-400 bg-white border border-slate-200 px-3 py-2 rounded-full animate-pulse">
                {isHindi ? 'एआई सोच रहा है...' : 'AI is processing...'}
              </div>
            )}
          </div>
        )}

        {/* 6 Large Touch Cards for Quick Symptom Selection */}
        <div>
          <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block mb-3">
            Quick Symptom Selection (मुख्य लक्षण चुनें)
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {CHIP_OPTIONS.map((opt) => {
              const IconComp = opt.icon;
              const isSelected = symptoms.selectedSymptoms.includes(opt.id);

              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleToggleChip(opt.id)}
                  className={`relative p-4 rounded-2xl border-2 text-left transition-all cursor-pointer flex flex-col justify-between ${
                    isSelected
                      ? 'bg-emerald-50 border-emerald-600 shadow-2xs ring-2 ring-emerald-500/20'
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50/70 shadow-2xs'
                  }`}
                  style={{ minHeight: '100px' }}
                >
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center ${
                        isSelected ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-700'
                      }`}
                    >
                      <IconComp className="w-5 h-5" />
                    </div>
                    {isSelected && (
                      <span className="bg-emerald-600 text-white rounded-full p-0.5">
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    )}
                  </div>

                  <div>
                    <div className="text-sm font-bold text-slate-900 leading-tight">
                      {isHindi ? opt.hi : opt.en}
                    </div>
                    <div className="text-[11px] text-slate-500 mt-0.5 font-medium">
                      {opt.desc}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Specialized Assessment depending on clinical stream */}
        {clinicalMode === 'ayush' ? (
          /* AYUSH Dashavidha Pariksha Intake */
          <div className="p-5 rounded-2xl bg-amber-50/60 border border-amber-200 space-y-4">
            <div className="flex items-center gap-2 text-amber-900 font-bold text-sm">
              <Flame className="w-4 h-4 text-amber-600" />
              <span>AYUSH Dashavidha Pariksha (आयुर्वेदिक दशाविध परीक्षा)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Prakriti Evaluation */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Body Constitution / Prakriti (प्रकृति)
                </label>
                <select
                  value={symptoms.ayush.prakriti}
                  onChange={(e) =>
                    onUpdateSymptoms({
                      ayush: {
                        ...symptoms.ayush,
                        prakriti: e.target.value as AyushAssessment['prakriti'],
                      },
                    })
                  }
                  className="w-full h-11 px-3 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 bg-white"
                >
                  <option value="Vata-Pitta">Vata-Pitta (वात-पित्त - Light & Heated)</option>
                  <option value="Pitta-Kapha">Pitta-Kapha (पित्त-कफ - Sharp & Heavy)</option>
                  <option value="Vata">Vata (वात - Dry & Restless)</option>
                  <option value="Pitta">Pitta (पित्त - Intense & Acidic)</option>
                  <option value="Kapha">Kapha (कफ - Dense & Lethargic)</option>
                  <option value="Tridosha">Tridosha (त्रिदोषज)</option>
                </select>
              </div>

              {/* Agni Digestive Fire */}
              <div className="space-y-1.5">
                <label className="text-xs font-semibold text-slate-700 block">
                  Digestive Fire / Agni (अग्नि की स्थिति)
                </label>
                <select
                  value={symptoms.ayush.agni}
                  onChange={(e) =>
                    onUpdateSymptoms({
                      ayush: {
                        ...symptoms.ayush,
                        agni: e.target.value as AyushAssessment['agni'],
                      },
                    })
                  }
                  className="w-full h-11 px-3 rounded-xl border border-slate-300 text-xs font-medium text-slate-900 bg-white"
                >
                  <option value="Vishamagni (Irregular)">Vishamagni (विषमाग्नि - Irregular / Gas)</option>
                  <option value="Tikshnagni (Intense)">Tikshnagni (तीक्ष्णाग्नि - Hyperacidity)</option>
                  <option value="Mandagni (Sluggish)">Mandagni (मंदाग्नि - Slow digestion)</option>
                  <option value="Samagni (Balanced)">Samagni (समाग्नि - Balanced)</option>
                </select>
              </div>
            </div>
          </div>
        ) : (
          /* Allopathy SOCRATES Assessment */
          <div className="p-5 rounded-2xl bg-sky-50/60 border border-sky-200 space-y-4">
            <div className="flex items-center gap-2 text-sky-950 font-bold text-sm">
              <Stethoscope className="w-4 h-4 text-sky-600" />
              <span>SOCRATES Clinical Symptom Assessment (एलोपैथी विश्लेषण)</span>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Site / Location (स्थान)
                </label>
                <input
                  type="text"
                  value={symptoms.allopathy.site}
                  onChange={(e) =>
                    onUpdateSymptoms({
                      allopathy: { ...symptoms.allopathy, site: e.target.value },
                    })
                  }
                  placeholder="e.g. Upper Abdomen"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Onset / Duration (शुरुआत)
                </label>
                <input
                  type="text"
                  value={symptoms.allopathy.onset}
                  onChange={(e) =>
                    onUpdateSymptoms({
                      allopathy: { ...symptoms.allopathy, onset: e.target.value },
                    })
                  }
                  placeholder="e.g. 2 days ago"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                />
              </div>

              <div>
                <label className="text-xs font-semibold text-slate-700 block mb-1">
                  Character (दर्द का प्रकार)
                </label>
                <input
                  type="text"
                  value={symptoms.allopathy.character}
                  onChange={(e) =>
                    onUpdateSymptoms({
                      allopathy: { ...symptoms.allopathy, character: e.target.value },
                    })
                  }
                  placeholder="e.g. Burning / Dull ache"
                  className="w-full h-10 px-3 rounded-xl border border-slate-300 text-xs text-slate-900 bg-white"
                />
              </div>
            </div>

            {/* Severity Slider */}
            <div className="pt-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-700 mb-1.5">
                <span>Pain & Discomfort Severity (कष्ट का स्तर)</span>
                <span className="text-emerald-700 font-mono">
                  {symptoms.severity} / 10
                </span>
              </div>
              <input
                type="range"
                min={1}
                max={10}
                value={symptoms.severity}
                onChange={(e) =>
                  onUpdateSymptoms({
                    severity: parseInt(e.target.value, 10),
                    allopathy: {
                      ...symptoms.allopathy,
                      severity: parseInt(e.target.value, 10),
                    },
                  })
                }
                className="w-full accent-emerald-600 cursor-pointer"
              />
            </div>
          </div>
        )}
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
          <span>Back to Medical Stream</span>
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
          <span>Scan Medical Documents ➔</span>
        </button>
      </div>
    </div>
  );
};
