import { useState, useCallback } from 'react';
import {
  LanguageCode,
  TextSize,
  ClinicalMode,
  PatientInfo,
  SymptomIntake,
  ScannedDocument,
  OpdToken,
} from './types';
import { Header } from './components/Header';
import { RoleGateway } from './components/RoleGateway';
import { StepNavigation } from './components/StepNavigation';
import { Step1LanguageSelection } from './components/Step1LanguageSelection';
import { Step2Identification } from './components/Step2Identification';
import { Step3SystemChoice } from './components/Step3SystemChoice';
import { Step4ConversationalHistory } from './components/Step4ConversationalHistory';
import { Step5DocumentScanner } from './components/Step5DocumentScanner';
import { Step6SummaryToken } from './components/Step6SummaryToken';
import { EmergencyModal } from './components/EmergencyModal';
import { PhysicianDashboard } from './components/dashboard/PhysicianDashboard';
import { stopSpeaking, sounds } from './utils/audio';
import { KioskAssistantWidget } from './components/KioskAssistantWidget';

// Import our new Supabase testing components
import { ChatInterface } from './components/ChatInterface';
import { DocumentUpload } from './components/DocumentUpload';
import { PhysicianDashboard as SupabasePhysicianDashboard } from './components/PhysicianDashboard';
import { supabase } from './supabaseClient';

const INITIAL_PATIENT: PatientInfo = {
  method: 'scan_qr',
  abhaId: '',
  name: '',
  age: '',
  gender: '',
  phone: '',
  consentGiven: false,
};

const INITIAL_SYMPTOMS: SymptomIntake = {
  selectedSymptoms: [],
  customDescription: '',
  duration: '2-3days',
  severity: 4,
  recordedTranscript: '',
  ayush: {
    prakriti: 'Vata-Pitta',
    agni: 'Vishamagni (Irregular)',
    koshtha: 'Madhyama (Moderate)',
  },
  allopathy: {
    site: 'Abdomen',
    onset: 'Gradual (Days)',
    character: 'Dull / Aching',
    radiation: 'No Radiation',
    severity: 4,
  },
};

export default function App() {
  // Application starts with unified Role Gateway Screen 0
  const [appMode, setAppMode] = useState<'GATEWAY' | 'KIOSK' | 'PHYSICIAN' | 'TEST_SUPABASE'>('GATEWAY');
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [textSize, setTextSize] = useState<TextSize>('normal');
  const [audioGuidance, setAudioGuidance] = useState<boolean>(true);
  const [clinicalMode, setClinicalMode] = useState<ClinicalMode>('ayush');
  const [isEmergencyActive, setIsEmergencyActive] = useState<boolean>(false);

  // Kiosk Session State
  const [patient, setPatient] = useState<PatientInfo>(INITIAL_PATIENT);
  const [symptoms, setSymptoms] = useState<SymptomIntake>(INITIAL_SYMPTOMS);
  const [scannedDocuments, setScannedDocuments] = useState<ScannedDocument[]>([]);
  const [generatedToken, setGeneratedToken] = useState<OpdToken | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  
  // Real active consultation tracking
  const [activeConsultationId, setActiveConsultationId] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  }, []);

  const getTextSizeClass = useCallback(() => {
    switch (textSize) {
      case 'large':
        return 'text-[17px]';
      case 'xlarge':
        return 'text-[19px]';
      default:
        return 'text-[15px]';
    }
  }, [textSize]);

  const canNavigateToStep = useCallback((targetStep: number): boolean => {
    if (targetStep === 1) return true;
    if (targetStep === 2) return true;
    if (targetStep === 3) return patient.consentGiven;
    if (targetStep === 4) return patient.consentGiven;
    if (targetStep === 5) return patient.consentGiven;
    if (targetStep === 6) return generatedToken !== null;
    return false;
  }, [patient.consentGiven, generatedToken]);

  const handleVoiceIntent = useCallback((intent: any) => { // Type will be VoiceCommandIntent from openRouterService
    if (intent.action === 'navigate') {
      if (intent.target === 'next') {
        if (canNavigateToStep(currentStep + 1)) {
          if (currentStep === 6 && !generatedToken) {
            setGeneratedToken(generateOpdToken());
          }
          setCurrentStep(prev => prev + 1);
        } else {
          showToast("Cannot navigate to the next step yet. Please complete current step.");
        }
      } else if (intent.target === 'back') {
        if (currentStep > 1) {
          setCurrentStep(prev => prev - 1);
        }
      } else if (intent.target === 'emergency') {
        setIsEmergencyActive(true);
      }
    } else if (intent.action === 'fill_patient_info' && currentStep === 2) {
      setPatient(prev => ({
        ...prev,
        name: intent.data.name || prev.name,
        age: intent.data.age || prev.age,
        gender: intent.data.gender || prev.gender,
        phone: intent.data.phone || prev.phone
      }));
      showToast("Updated patient details from voice command.");
    } else if (intent.action === 'extract_symptoms' && currentStep === 4) {
      setSymptoms(prev => ({
        ...prev,
        selectedSymptoms: Array.from(new Set([...prev.selectedSymptoms, ...(intent.data.symptoms || [])])),
        customDescription: prev.customDescription 
          ? prev.customDescription + "\n" + (intent.data.description || "") 
          : (intent.data.description || ""),
        severity: intent.data.severity || prev.severity,
        duration: intent.data.duration || prev.duration
      }));
      showToast("Updated symptoms from voice command.");
    } else if (intent.action === 'select_option' && intent.target) {
      const target = intent.target.toLowerCase();
      if (currentStep === 1) {
        if (target.includes('english')) { setLanguage('en'); showToast("Selected English"); }
        else if (target.includes('hindi')) { setLanguage('hi'); showToast("Selected Hindi"); }
        else if (target.includes('marathi')) { setLanguage('mr'); showToast("Selected Marathi"); }
        else if (target.includes('gujarati')) { setLanguage('gu'); showToast("Selected Gujarati"); }
        else if (target.includes('bengali')) { setLanguage('bn'); showToast("Selected Bengali"); }
        else if (target.includes('telugu')) { setLanguage('te'); showToast("Selected Telugu"); }
        else if (target.includes('tamil')) { setLanguage('ta'); showToast("Selected Tamil"); }
        else if (target.includes('kannada')) { setLanguage('kn'); showToast("Selected Kannada"); }
        else { showToast(`Language '${intent.target}' not recognized.`); }
      } else if (currentStep === 3) {
        if (target.includes('ayurveda') || target.includes('ayush')) { setClinicalMode('ayush'); showToast("Selected Ayurveda"); }
        else if (target.includes('allopathy') || target.includes('modern')) { setClinicalMode('allopathy'); showToast("Selected Allopathy"); }
        else { showToast(`Option '${intent.target}' not recognized.`); }
      } else {
        showToast("Option selection not available on this step.");
      }
    } else {
      showToast("I didn't quite understand that command.");
    }
  }, [currentStep, generatedToken, canNavigateToStep, showToast]);

  const generateOpdToken = useCallback((): OpdToken => {
    const isAyush = clinicalMode === 'ayush';
    const isChest = symptoms.selectedSymptoms.includes('chest');
    const isSevere = symptoms.severity >= 7;

    const tokenNum = isAyush
      ? `AYU-${Math.floor(Math.random() * 25) + 12}`
      : `OPD-${Math.floor(Math.random() * 35) + 14}`;

    const roomNum = isAyush
      ? isSevere || isChest ? 'Room 102 (Urgent Care)' : 'Room 108 (Kaya Chikitsa)'
      : isSevere || isChest ? 'Room 201 (Acute Triage)' : 'Room 204 (General OPD)';

    const dept = isAyush
      ? isChest ? 'Pranavaha Srotas & Hridroga' : 'Kaya Chikitsa (Ayurvedic Medicine)'
      : isChest ? 'Cardiology & Acute Care' : 'General Medicine & Family Health';

    const doctor = isAyush ? 'Dr. V. K. Nambiar (MD Ayu)' : 'Dr. Ananya Sen (MD)';
    const priority = isSevere || isChest ? 'Priority (Yellow)' : 'Normal (Green)';
    const waitTime = isSevere || isChest ? 6 : 12;

    return {
      tokenNumber: tokenNum,
      roomNumber: roomNum,
      departmentName: dept,
      specialtyAyushAllopathy: isAyush ? 'Ayurvedic Medicine' : 'Allopathic Medicine',
      assignedDoctor: doctor,
      patientName: patient.name || 'Walk-in Patient',
      abhaId: patient.abhaId || '14-8921-4402-9104',
      triagePriority: priority,
      estimatedWaitMinutes: waitTime,
      patientsAhead: isSevere ? 1 : 3,
      timestamp: new Date().toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit', hour12: true }),
      wingFloor: isAyush ? 'First Floor, Wing B' : 'Ground Floor, Wing A',
      qrCodeData: `AIIA-TOKEN|${tokenNum}|${roomNum}|${patient.abhaId}`,
    };
  }, [clinicalMode, symptoms, patient]);

  // Visibly resets session state and restarts kiosk to Screen 0
  const handleResetToGateway = useCallback(() => {
    sounds.playTap();
    stopSpeaking();
    setPatient(INITIAL_PATIENT);
    setSymptoms(INITIAL_SYMPTOMS);
    setScannedDocuments([]);
    setGeneratedToken(null);
    setCurrentStep(1);
    setAppMode('GATEWAY');
    showToast('Session reset. Welcome to AYURVAANI.');
  }, []);

  const handleSelectRole = (role: 'PATIENT' | 'DOCTOR') => {
    if (role === 'PATIENT') {
      setCurrentStep(1);
      setAppMode('KIOSK');
    } else {
      setAppMode('PHYSICIAN');
    }
  };

  // When in Doctor Portal Mode
  if (appMode === 'PHYSICIAN') {
    return (
      <PhysicianDashboard
        onBackToKiosk={() => setAppMode('GATEWAY')}
        kioskToken={generatedToken}
        kioskPatient={patient}
        activeConsultationId={activeConsultationId}
      />
    );
  }

  // When in Supabase Testing Mode
  if (appMode === 'TEST_SUPABASE') {
    return (
      <div className="p-8 bg-gray-50 min-h-screen">
        <div className="max-w-4xl mx-auto space-y-8">
          <button onClick={() => setAppMode('GATEWAY')} className="mb-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">← Back to App</button>
          <h1 className="text-3xl font-bold text-gray-800">Supabase Edge Function Tests</h1>
          <p className="text-gray-600">Testing with Consultation ID: <span className="font-mono bg-gray-200 px-1 rounded">22222222-2222-2222-2222-222222222222</span></p>
          
          <ChatInterface consultationId="22222222-2222-2222-2222-222222222222" />
          <DocumentUpload consultationId="22222222-2222-2222-2222-222222222222" />
          <SupabasePhysicianDashboard consultationId="22222222-2222-2222-2222-222222222222" />
        </div>
      </div>
    );
  }

  return (
    <div
      id="medikiosk-root"
      className={`min-h-screen flex flex-col bg-slate-50/80 text-slate-900 font-sans transition-colors duration-150 ${getTextSizeClass()}`}
      style={{
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Unified Top Bar Header */}
      <Header
        language={language}
        onLanguageChange={setLanguage}
        textSize={textSize}
        onTextSizeChange={setTextSize}
        audioGuidance={audioGuidance}
        onAudioGuidanceToggle={() => setAudioGuidance(!audioGuidance)}
        onEmergencyClick={() => setIsEmergencyActive(true)}
        onReturnToGateway={() => {
          stopSpeaking();
          setAppMode('GATEWAY');
        }}
        onOpenDoctorDashboard={() => setAppMode('PHYSICIAN')}
        showGatewayReturn={appMode !== 'GATEWAY'}
      />
      
      <div className="w-full bg-indigo-100 text-indigo-800 text-center py-1 text-sm font-semibold cursor-pointer" onClick={() => setAppMode('TEST_SUPABASE')}>
        Developer: Click here to test Supabase Backend Integration 🚀
      </div>

      {/* Screen 0: Initial Role Gateway (Landing Screen) */}
      {appMode === 'GATEWAY' && (
        <main className="flex-1 flex flex-col justify-center">
          <RoleGateway
            onSelectRole={handleSelectRole}
            language={language}
            audioGuidance={audioGuidance}
            onAudioGuidanceToggle={() => setAudioGuidance(!audioGuidance)}
          />
        </main>
      )}

      {/* Flow A: Patient Intake Kiosk (Steps 1 to 6) */}
      {appMode === 'KIOSK' && (
        <>
          <KioskAssistantWidget 
            language={language} 
            currentStep={currentStep}
            onVoiceIntent={handleVoiceIntent}
          />
          {/* 6-Step Minimal Progress Tracker */}
          <StepNavigation
            currentStep={currentStep}
            onStepClick={(step) => {
              if (step === 6 && !generatedToken) {
                const token = generateOpdToken();
                setGeneratedToken(token);
              }
              setCurrentStep(step);
            }}
            language={language}
            canNavigateToStep={canNavigateToStep}
          />

          {/* Main Kiosk Content Area */}
          <main
            id="kiosk-stage"
            className="flex-1 px-4 sm:px-6 py-6 sm:py-8 max-w-5xl w-full mx-auto flex flex-col justify-center"
          >
            {/* Step 1: Regional Language Selection */}
            {currentStep === 1 && (
              <Step1LanguageSelection
                currentLanguage={language}
                onSelectLanguage={(code) => setLanguage(code)}
                onProceed={() => setCurrentStep(2)}
                audioGuidance={audioGuidance}
              />
            )}

            {/* Step 2: Identification with Masked Input & DPDP Consent */}
            {currentStep === 2 && (
              <Step2Identification
                patient={patient}
                onUpdatePatient={(updated) => setPatient((prev) => ({ ...prev, ...updated }))}
                onProceed={() => setCurrentStep(3)}
                onBack={() => setCurrentStep(1)}
                language={language}
                audioGuidance={audioGuidance}
              />
            )}

            {/* Step 3: Medical System Choice Board (Allopathy vs. Ayurveda) */}
            {currentStep === 3 && (
              <Step3SystemChoice
                clinicalMode={clinicalMode}
                onSelectMode={setClinicalMode}
                onProceed={async () => {
                  try {
                    const { data: pData, error: pErr } = await supabase.from('patients').insert({
                      abha_id: patient.abhaId || `ABHA-${Date.now()}`,
                      name: patient.name || 'Unknown Patient',
                      age: parseInt(patient.age) || 30,
                      gender: patient.gender || 'Other',
                      phone: patient.phone || '',
                      consent_given: patient.consentGiven
                    }).select('id').single();
                    if (pErr) throw pErr;

                    const { data: cData, error: cErr } = await supabase.from('consultations').insert({
                      patient_id: pData.id,
                      status: 'in_progress'
                    }).select('id').single();
                    if (cErr) throw cErr;

                    setActiveConsultationId(cData.id);
                    setCurrentStep(4);
                  } catch(e) {
                    console.error('Failed to create consultation:', e);
                    // Fallback to mock for UI flow if network fails
                    setActiveConsultationId('22222222-2222-2222-2222-222222222222');
                    setCurrentStep(4);
                  }
                }}
                onBack={() => setCurrentStep(2)}
                language={language}
                audioGuidance={audioGuidance}
              />
            )}

            {/* Step 4: Multimodal Conversational History (SOCRATES / Dashavidha) */}
            {currentStep === 4 && (
              <Step4ConversationalHistory
                symptoms={symptoms}
                clinicalMode={clinicalMode}
                activeConsultationId={activeConsultationId}
                onUpdateSymptoms={(updated) => setSymptoms((prev) => ({ ...prev, ...updated }))}
                onProceed={() => setCurrentStep(5)}
                onBack={() => setCurrentStep(3)}
                onEmergency={() => setIsEmergencyActive(true)}
                language={language}
                audioGuidance={audioGuidance}
              />
            )}

            {/* Step 5: Medical Document & Prescription Scanner */}
            {currentStep === 5 && (
              <Step5DocumentScanner
                documents={scannedDocuments}
                activeConsultationId={activeConsultationId}
                onUpdateDocuments={setScannedDocuments}
                onProceed={async () => {
                  if (activeConsultationId && activeConsultationId !== '22222222-2222-2222-2222-222222222222') {
                    const complaint = symptoms.customDescription || symptoms.selectedSymptoms.join(', ');
                    await supabase
                      .from('consultations')
                      .update({ status: 'waiting', chief_complaint: complaint })
                      .eq('id', activeConsultationId);
                  }
                  const token = generateOpdToken();
                  setGeneratedToken(token);
                  setCurrentStep(6);
                }}
                onBack={() => setCurrentStep(4)}
                language={language}
                audioGuidance={audioGuidance}
              />
            )}

            {/* Step 6: Generated OPD Token Slip with 10s auto-reset */}
            {currentStep === 6 && generatedToken && (
              <Step6SummaryToken
                token={generatedToken}
                patient={patient}
                clinicalMode={clinicalMode}
                onResetToGateway={handleResetToGateway}
                language={language}
                audioGuidance={audioGuidance}
                onOpenDoctorDashboard={() => setAppMode('PHYSICIAN')}
              />
            )}
          </main>
        </>
      )}

      {/* Minimal Nordic Clinical Footer */}
      <footer
        id="kiosk-footer"
        className="w-full bg-white border-t border-slate-200/80 py-3 px-4 sm:px-8 select-none text-xs text-slate-400 mt-auto"
      >
        <div className="max-w-5xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="font-semibold text-slate-700">AYURVAANI Ingress Platform</span>
            <span>•</span>
            <span>Ayush & Allopathy Clinical Intake</span>
          </div>

          <div className="flex items-center gap-4 text-[11px] font-medium text-slate-500">
            <span className="inline-flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
              ABDM & Ayushman Bharat Ready
            </span>
            <span>DPDP Act 2023 Compliant</span>
          </div>
        </div>
      </footer>

      {/* Emergency Assistance Modal */}
      <EmergencyModal
        isOpen={isEmergencyActive}
        onClose={() => setIsEmergencyActive(false)}
        language={language}
      />

      {/* Session Reset Toast */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-slate-900 text-white shadow-xl text-xs font-semibold animate-in fade-in duration-150 flex items-center gap-2"
        >
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
