import { useState, useEffect } from 'react';
import {
  Users,
  ChevronDown,
  Volume2,
  Printer,
  CheckCircle2,
  XCircle,
  Clock,
  ArrowRight,
  Shield,
  Layers,
  Send,
  Building,
  User,
  HeartPulse,
  Share2,
  Check
} from 'lucide-react';
import { ConsultationRecord, MOCK_CONSULTATION_QUEUE } from '../../data/mockPhysicianData';
import { PatientContextPanel } from './PatientContextPanel';
import { ClinicalDraftEditor } from './ClinicalDraftEditor';
import { DocumentPreviewModal } from './DocumentPreviewModal';
import { BrandLogo } from '../BrandLogo';
import { sounds, speakText } from '../../utils/audio';
import { OpdToken, PatientInfo } from '../../types';
import { supabase } from '../../supabaseClient';

interface PhysicianDashboardProps {
  onBackToKiosk: () => void;
  kioskToken?: OpdToken | null;
  kioskPatient?: PatientInfo | null;
  activeConsultationId?: string | null;
}

export const PhysicianDashboard = ({
  onBackToKiosk,
  kioskToken,
  kioskPatient,
  activeConsultationId,
}: PhysicianDashboardProps) => {
  const [queue, setQueue] = useState<ConsultationRecord[]>(() => {
    // If a token was generated in the kiosk, place it at the front of the doctor's queue!
    if (kioskToken && kioskPatient) {
      const livePatient: ConsultationRecord = {
        id: 'kiosk-live-patient',
        tokenNumber: kioskToken.tokenNumber,
        name: kioskPatient.name || 'Walk-in Patient',
        age: kioskPatient.age || '38',
        gender: kioskPatient.gender ? (kioskPatient.gender === 'male' ? 'Male' : kioskPatient.gender === 'female' ? 'Female' : 'Other') : 'Male',
        abhaId: kioskPatient.abhaId || '14-5521-8900-1123',
        department: kioskToken.departmentName || 'Kaya Chikitsa (Ayurveda OPD)',
        intakeLanguage: 'Voice Intake (Self-Service Kiosk)',
        triagePriority: kioskToken.triagePriority,
        intakeTimestamp: kioskToken.timestamp || 'Just now',
        waitTime: 'Next in Queue',

        redFlags: [
          {
            title: 'Kiosk Intake Completed',
            description: 'Patient checked in via self-service terminal. High-speed OCR extracted 3 prescription items and preliminary symptom history.',
            severity: 'info',
          },
        ],

        documents: [
          {
            id: 'kiosk-doc-1',
            title: 'AIIA OPD Previous Prescription Slip',
            date: '10 Feb 2024',
            type: 'Prescription',
            hospital: 'All India Institute of Ayurveda, Sarita Vihar',
            doctor: 'Dr. V. K. Nambiar (MD Ayu)',
            summary: 'Ayurvedic formulations prescribed for digestive sluggishness and joint discomfort.',
            previewLines: [
              'Rx: Avipattikar Churna 3g BD with lukewarm water',
              'Yogaraj Guggulu 2 tabs BD after meals',
              'Advised: Fasting Blood Sugar, Lipid Profile',
            ],
            imageSampleType: 'rx',
          },
        ],

        abnormalLabs: [
          {
            parameter: 'Fasting Blood Sugar',
            value: '138',
            unit: 'mg/dL',
            normalRange: '70 - 99 mg/dL',
            flag: 'High',
          },
        ],

        ayush: {
          prakriti: 'Vata-Pitta (वात-पित्त)',
          agni: 'Vishamagni (विषमाग्नि)',
          koshtha: 'Krura Koshtha (क्रूर कोष्ठ)',
          dhatuDushya: 'Rasa & Asthi Dhatu',
          aharaVihara: 'Irregular meal timings; excessive tea and spicy snacks',
          gunaLakshana: 'Ruksha & Ushna Guna',
          sampraptiSummary: 'Agni mandya with Ama formation in Kostha.',
        },

        chiefComplaint: 'Indigestion, acidity, and dull knee stiffness.',
        socrates: {
          site: 'Epigastrium and bilateral knees',
          onset: 'Gradual over 2 weeks',
          character: 'Burning and stiffness',
          radiation: 'Non-radiating',
          associations: 'Bloating, morning joint rigidity',
          timeCourse: 'Worse after lunch and early morning',
          exacerbatingRelieving: 'Better with hot ginger water',
          severity: 5,
        },
        hpiDraft: 'Adult patient reports recurrent acid dyspepsia and morning joint stiffness for 2 weeks. Intake performed via AYURVAANI touch terminal.',
        pastMedicalHistory: ['Dyspepsia (recurrent)', 'Mild Osteoarthritis'],
        allergies: [{ allergen: 'Sulfa Drugs', reaction: 'Mild itching', severity: 'Mild' }],
        currentMedications: [
          { name: 'Avipattikar Churna', dose: '3g', frequency: 'BD', indication: 'Acidity' },
        ],
        physicalExamNotes: 'Patient ambulatory, pleasant. Abdomen soft, non-tender. Knee range of motion normal with mild crepitus.',
        doctorPrescriptionNotes: '1. Tab. Pantoprazole 40mg OD before breakfast for 10 days.\n2. Continue lifestyle modifications.',
        ayushRxNotes: '1. Avipattikar Churna 3g with warm water.\n2. Shankha Bhasma 250mg post meals.',
      };

      return [livePatient, ...MOCK_CONSULTATION_QUEUE];
    }
    return MOCK_CONSULTATION_QUEUE;
  });

  const [recentPatients, setRecentPatients] = useState<ConsultationRecord[]>([]);
  const [showRecentsDropdown, setShowRecentsDropdown] = useState(false);
  const [activeList, setActiveList] = useState<'queue' | 'recents'>('queue');

  const [activePatientIndex, setActivePatientIndex] = useState(0);
  const [clinicalView, setClinicalView] = useState<'allopathy' | 'ayush'>('allopathy');
  const [selectedDocForPreview, setSelectedDocForPreview] = useState<ConsultationRecord['documents'][0] | null>(null);
  const [showQueueDropdown, setShowQueueDropdown] = useState(false);
  const [statusToast, setStatusToast] = useState<string | null>(null);
  const [emergencyToast, setEmergencyToast] = useState<string | null>(null);
  const [isCallingAudio, setIsCallingAudio] = useState(false);
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [incomingPatientId, setIncomingPatientId] = useState<string | null>(null);
  const [viewMode, setViewMode] = useState<'general' | 'emergency'>('general');

  const filteredQueue = viewMode === 'emergency' 
    ? queue.filter(q => q.triagePriority.includes('Red')) 
    : queue;
    
  const activePatient = activeList === 'recents' 
    ? (recentPatients[activePatientIndex] || recentPatients[0] || queue[0])
    : (filteredQueue[activePatientIndex] || filteredQueue[0] || queue[0]);

  const showToast = (msg: string) => {
    setStatusToast(msg);
    setTimeout(() => {
      setStatusToast(null);
    }, 4000);
  };

  // Generate or fetch real AI summary when a patient is selected
  useEffect(() => {
    if (activePatient && activePatient.id !== 'kiosk-live-patient') {
      const fetchSummary = async () => {
        setIsLoadingSummary(true);
        showToast(`Loading clinical data for ${activePatient.name}...`);
        try {
          // 1. Try to fetch existing summary from database
          const { data: existingSummary } = await supabase
            .from('summaries')
            .select('structured_summary')
            .eq('consultation_id', activePatient.id)
            .single();

          let summaryData = existingSummary?.structured_summary;

          // 2. If no summary exists, generate it via edge function
          if (!summaryData) {
            showToast("Generating real-time AI clinical summary...");
            const { data, error } = await supabase.functions.invoke('generate-summary', {
              body: { consultationId: activePatient.id }
            });
            if (error) throw error;
            summaryData = data?.summary;
          }

          if (summaryData) {
            // Fetch real documents from Supabase
            const { data: docsData } = await supabase
              .from('documents')
              .select('*')
              .eq('consultation_id', activePatient.id);

            setQueue((prevQueue) => {
              const newQueue = [...prevQueue];
              const ptIndex = newQueue.findIndex(p => p.id === activePatient.id);
              if (ptIndex === -1) return newQueue;

              // Map real documents if they exist
              const realDocs = docsData && docsData.length > 0 ? docsData.map((d, i) => ({
                id: `real-doc-${i}`,
                title: `${d.document_type} (Scanned)`,
                date: 'Just now',
                type: d.document_type,
                hospital: 'AIIA Intake Kiosk',
                doctor: 'Extracted via AI',
                summary: d.extracted_text,
                previewLines: d.extracted_text.split('\n').slice(0, 3),
                imageSampleType: 'rx' as const,
              })) : newQueue[ptIndex].documents;
              
              newQueue[ptIndex] = {
                ...newQueue[ptIndex],
                chiefComplaint: summaryData.chief_complaint || newQueue[ptIndex].chiefComplaint,
                hpiDraft: summaryData.history_of_present_illness || newQueue[ptIndex].hpiDraft,
                pastMedicalHistory: summaryData.past_medical_surgical ? [summaryData.past_medical_surgical] : newQueue[ptIndex].pastMedicalHistory,
                physicalExamNotes: summaryData.review_of_systems || newQueue[ptIndex].physicalExamNotes,
                documents: realDocs
              };
              return newQueue;
            });
            showToast("AI Summary & Documents loaded successfully.");
          }
        } catch (err) {
          console.error("Failed to fetch summary or documents", err);
          showToast("Failed to fetch patient data from database.");
        } finally {
          setIsLoadingSummary(false);
        }
      };
      
      // Only fetch if it looks like the placeholder data is still there
      if (activePatient.hpiDraft === 'Generating AI Draft...') {
        fetchSummary();
      } else {
        // Even if we don't fetch summary, we might still want to fetch existing docs just in case
        fetchSummary();
      }
    }

    // Realtime subscription for Documents
    if (!activePatient || activePatient.id === 'kiosk-live-patient') return;

    const docChannel = supabase
      .channel(`public:documents:${activePatient.id}`)
      .on(
        'postgres_changes',
        { event: 'INSERT', schema: 'public', table: 'documents', filter: `consultation_id=eq.${activePatient.id}` },
        (payload) => {
          const d = payload.new as any;
          setQueue(prevQueue => {
             const newQueue = [...prevQueue];
             const ptIndex = newQueue.findIndex(p => p.id === activePatient.id);
             if (ptIndex === -1) return newQueue;
             
             const newDoc = {
                id: d.id || `real-doc-${Date.now()}`,
                title: `${d.document_type || 'Document'} (Scanned)`,
                date: new Date().toLocaleDateString(),
                type: d.document_type || 'Report',
                hospital: 'AIIA Intake Kiosk',
                doctor: 'Extracted via AI',
                summary: d.extracted_text || 'Pending extraction...',
                previewLines: d.extracted_text ? d.extracted_text.split('\n').slice(0, 3) : [],
                imageSampleType: 'rx' as const,
             };
             
             newQueue[ptIndex] = {
                ...newQueue[ptIndex],
                documents: [...(newQueue[ptIndex].documents || []), newDoc]
             };
             return newQueue;
          });
          
          setStatusToast("New patient document extracted via AI!");
          setTimeout(() => setStatusToast(null), 4000);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(docChannel);
    };
  }, [activePatient?.id]);

  // Real-time Queue Subscription
  useEffect(() => {
    const fetchQueue = async () => {
      const { data: activeCases, error } = await supabase
        .from('consultations')
        .select(`
          id,
          chief_complaint,
          created_at,
          is_emergency,
          patients ( id, name, age, gender, abha_id )
        `)
        .eq('status', 'waiting')
        .order('created_at', { ascending: true });

      if (error) {
        console.error('Error fetching queue:', error);
        return;
      }

      if (activeCases && activeCases.length > 0) {
        const liveQueue = activeCases.map((c: any, index: number) => ({
          id: c.id,
          tokenNumber: `T-${(index + 1).toString().padStart(3, '0')}`,
          name: c.patients?.name || 'Walk-in Patient',
          age: c.patients?.age?.toString() || '30',
          gender: c.patients?.gender ? (c.patients.gender.charAt(0).toUpperCase() + c.patients.gender.slice(1)) : 'Other',
          abhaId: c.patients?.abha_id || 'Not Available',
          department: 'General OPD',
          intakeLanguage: 'Voice Intake',
          triagePriority: c.is_emergency ? 'Urgent (Red)' : 'Yellow (Standard)',
          intakeTimestamp: new Date(c.created_at).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}),
          waitTime: 'Next in Queue',
          redFlags: [],
          documents: [],
          abnormalLabs: [],
          ayush: {
            prakriti: 'Assessment Pending',
            agni: 'Assessment Pending',
            koshtha: 'Assessment Pending',
            dhatuDushya: 'Assessment Pending',
            aharaVihara: 'Assessment Pending',
            gunaLakshana: 'Assessment Pending',
            sampraptiSummary: 'Assessment Pending',
          },
          chiefComplaint: c.chief_complaint || 'No symptoms provided',
          socrates: {
            site: 'Pending', onset: 'Pending', character: 'Pending', radiation: 'Pending',
            associations: 'Pending', timeCourse: 'Pending', exacerbatingRelieving: 'Pending', severity: 5,
          },
          hpiDraft: 'Generating AI Draft...',
          pastMedicalHistory: [],
          allergies: [],
          currentMedications: [],
          physicalExamNotes: '',
          doctorPrescriptionNotes: '',
          ayushRxNotes: '',
        }));
        
        setQueue((prevQueue) => {
          // Merge avoiding duplicates
          const newQ = [...liveQueue, ...prevQueue.filter(p => !liveQueue.some(l => l.id === p.id))];
          return newQ;
        });
      }
    };

    fetchQueue();

    const channel = supabase
      .channel('public:consultations')
      .on(
        'postgres_changes',
        { event: 'UPDATE', schema: 'public', table: 'consultations', filter: "status=eq.waiting" },
        async (payload) => {
          // New patient moved to waiting!
          const { data: ptData } = await supabase.from('patients').select('*').eq('id', payload.new.patient_id).single();
          
          if (payload.new.is_emergency) {
            // Play urgent sound (simulated by multiple chimes or distinct error sound if available)
            sounds.playError();
            setEmergencyToast(`EMERGENCY: ${ptData?.name || 'Walk-in'} requires immediate triage!`);
            // Auto switch to emergency view
            setViewMode('emergency');
            setTimeout(() => setEmergencyToast(null), 10000);
          } else {
            sounds.playCallChime();
            showToast(`New Patient Intake Completed: ${ptData?.name || 'Walk-in'}`);
          }
          
          // Re-fetch queue to keep it synced
          fetchQueue();
          
          setIncomingPatientId(payload.new.id);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  // Call Next Patient with realistic bilingual audio PA announcement
  const handleCallPatient = () => {
    sounds.playTap();
    setIsCallingAudio(true);
    sounds.playCallChime();

    const announcementText = `Attention please. Token number ${activePatient.tokenNumber}, ${activePatient.name}, please proceed to OPD Consultation Room 108. टोकन नंबर ${activePatient.tokenNumber}, कमरा नंबर 108 में पधारें।`;
    speakText(announcementText, 'en');

    showToast(`Calling Patient: Token ${activePatient.tokenNumber} (${activePatient.name}) to Room 108`);

    setTimeout(() => {
      setIsCallingAudio(false);
    }, 5000);
  };

  // Push to HIS / FHIR handler
  const handleSaveAndPush = () => {
    sounds.playSuccess();
    showToast(`Intake approved & committed to Hospital Information System (FHIR Encounter: #ENC-${activePatient.tokenNumber})`);
    
    if (activeList === 'queue') {
      setRecentPatients(prev => [activePatient, ...prev]);
      setQueue(prev => {
        const nextQ = prev.filter(p => p.id !== activePatient.id);
        
        setActivePatientIndex(idx => {
          const relevantQueue = viewMode === 'emergency' ? nextQ.filter(q => q.triagePriority.includes('Red')) : nextQ;
          const maxIdx = Math.max(0, relevantQueue.length - 1);
          return Math.min(idx, maxIdx);
        });
        return nextQ;
      });
      setActiveList('queue');
    }
  };

  // Reject / Re-interview handler
  const handleReject = () => {
    sounds.playTap();
    showToast(`Token ${activePatient.tokenNumber} marked for Nursing Re-interview at Triage Counter 2.`);
    if (activePatientIndex < queue.length - 1) {
      setActivePatientIndex((prev) => prev + 1);
    }
  };

  return (
    <div
      id="physician-dashboard-root"
      className="min-h-screen bg-slate-100 text-slate-900 font-sans flex flex-col relative"
      style={{
        fontFamily: "'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
      }}
    >
      {/* Emergency Toast Notification */}
      {emergencyToast && (
        <div className="absolute top-4 left-1/2 transform -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-red-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 border-4 border-red-200">
            <Shield className="w-8 h-8 animate-pulse text-white" />
            <div>
              <div className="font-black tracking-widest uppercase text-sm">Priority Override</div>
              <div className="font-bold">{emergencyToast}</div>
            </div>
            <button onClick={() => setEmergencyToast(null)} className="ml-4 text-white/80 hover:text-white">
              <XCircle className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}

      {/* Top Main Navigation Bar */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-30 shadow-2xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Brand & Hospital Subtitle */}
          <div className="flex items-center gap-3">
            <BrandLogo />
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-extrabold tracking-tight text-slate-900">
                  AYURVAANI <span className="text-emerald-600 font-bold">EHR Doctor Portal</span>
                </span>
                <span className="hidden sm:inline-block text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-md bg-slate-100 text-slate-600 border border-slate-200">
                  OPD Room 108
                </span>
              </div>
              <div className="text-[11px] text-slate-500 font-medium flex items-center gap-2">
                All India Institute of Ayurveda & Clinical OPD • Real-time Kiosk Stream
                {isLoadingSummary && <span className="text-amber-500 font-bold animate-pulse"> (AI Summarizing...)</span>}
              </div>
            </div>
          </div>

          {/* Queue Selector & Switch back to Kiosk button */}
          <div className="flex items-center gap-2.5">
            {/* Triage Mode Toggle */}
            <div className="bg-slate-100 p-1 rounded-xl flex items-center border border-slate-200">
              <button 
                onClick={() => setViewMode('general')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors ${viewMode === 'general' ? 'bg-white shadow-sm text-slate-800' : 'text-slate-500 hover:text-slate-700'}`}
              >
                General Desk
              </button>
              <button 
                onClick={() => setViewMode('emergency')}
                className={`px-3 py-1 text-xs font-bold rounded-lg transition-colors flex items-center gap-1 ${viewMode === 'emergency' ? 'bg-rose-500 shadow-sm text-white' : 'text-slate-500 hover:text-rose-500'}`}
              >
                <Shield className="w-3 h-3" />
                Triage Desk
              </button>
            </div>

            {/* Queue Dropdown Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sounds.playTap();
                  setShowQueueDropdown(!showQueueDropdown);
                  setShowRecentsDropdown(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                <Users className="w-3.5 h-3.5 text-emerald-600" />
                <span>Queue ({filteredQueue.length} Waiting)</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showQueueDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 space-y-1">
                  <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    {viewMode === 'emergency' ? 'Emergency Queue' : 'Active Patient Queue'}
                  </div>
                  {filteredQueue.map((pt, idx) => (
                    <button
                      key={pt.id}
                      onClick={() => {
                        sounds.playTap();
                        setActiveList('queue');
                        setActivePatientIndex(idx);
                        setShowQueueDropdown(false);
                      }}
                      className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        activeList === 'queue' && idx === activePatientIndex
                          ? 'bg-emerald-50 text-emerald-950 font-bold border border-emerald-200'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] font-bold text-slate-900">
                            {pt.tokenNumber}
                          </span>
                          <span>•</span>
                          <span className="truncate">{pt.name}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Age {pt.age} • {pt.gender}
                        </div>
                      </div>

                      <span
                        className={`text-[9px] uppercase font-black px-1.5 py-0.5 rounded-full ${
                          pt.triagePriority.includes('Red')
                            ? 'bg-rose-100 text-rose-700'
                            : pt.triagePriority.includes('Yellow')
                            ? 'bg-amber-100 text-amber-700'
                            : 'bg-emerald-100 text-emerald-700'
                        }`}
                      >
                        {pt.triagePriority.split(' ')[0]}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Recents Dropdown Trigger */}
            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  sounds.playTap();
                  setShowRecentsDropdown(!showRecentsDropdown);
                  setShowQueueDropdown(false);
                }}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50 hover:bg-slate-100 text-xs font-semibold text-slate-800 transition-colors cursor-pointer"
              >
                <Clock className="w-3.5 h-3.5 text-blue-600" />
                <span>Recents ({recentPatients.length})</span>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400" />
              </button>

              {showRecentsDropdown && (
                <div className="absolute right-0 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-200 p-2 z-50 space-y-1">
                  <div className="px-2.5 py-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100">
                    Recent Consultations
                  </div>
                  {recentPatients.length === 0 && (
                     <div className="px-2.5 py-3 text-xs text-slate-500 text-center">No recent patients</div>
                  )}
                  {recentPatients.map((pt, idx) => (
                    <button
                      key={pt.id}
                      onClick={() => {
                        sounds.playTap();
                        setActiveList('recents');
                        setActivePatientIndex(idx);
                        setShowRecentsDropdown(false);
                      }}
                      className={`w-full text-left p-2 rounded-xl text-xs flex items-center justify-between transition-colors cursor-pointer ${
                        activeList === 'recents' && idx === activePatientIndex
                          ? 'bg-blue-50 text-blue-950 font-bold border border-blue-200'
                          : 'hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <div>
                        <div className="flex items-center gap-1.5">
                          <span className="font-mono text-[11px] font-bold text-slate-900">
                            {pt.tokenNumber}
                          </span>
                          <span>•</span>
                          <span className="truncate">{pt.name}</span>
                        </div>
                        <div className="text-[10px] text-slate-400">
                          Age {pt.age} • {pt.gender}
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Back to Patient Kiosk Mode Toggle */}
            <button
              type="button"
              onClick={() => {
                sounds.playTap();
                onBackToKiosk();
              }}
              className="px-3 py-1.5 rounded-xl border border-slate-300 bg-white hover:bg-slate-50 text-xs font-bold text-slate-700 flex items-center gap-1.5 cursor-pointer shadow-2xs"
            >
              <ArrowRight className="w-3.5 h-3.5 rotate-180 text-slate-500" />
              <span>Patient Kiosk Mode</span>
            </button>
          </div>
        </div>

        {/* Active Patient Context Banner Bar */}
        <div className="bg-slate-900 text-white border-t border-slate-800 px-4 sm:px-6 py-2.5">
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            {/* Left: Patient Demographics & ABHA */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded bg-emerald-500 text-slate-950 font-mono font-black text-sm">
                  {activePatient.tokenNumber}
                </span>
                <span className="text-sm font-extrabold tracking-tight text-white">
                  {activePatient.name}
                </span>
                <span className="text-slate-400 font-medium">
                  ({activePatient.age} yrs • {activePatient.gender})
                </span>
              </div>

              <div className="flex items-center gap-1 text-slate-300">
                <span className="text-slate-400">ABHA:</span>
                <span className="font-mono font-semibold text-emerald-300 bg-slate-800 px-1.5 py-0.5 rounded border border-slate-700">
                  {activePatient.abhaId}
                </span>
              </div>

              <div className="hidden md:flex items-center gap-1 text-slate-400">
                <span>Dept:</span>
                <span className="text-slate-200 font-semibold">{activePatient.department}</span>
              </div>

              <div className="hidden lg:flex items-center gap-1 text-slate-400">
                <span>Intake:</span>
                <span className="text-slate-300">{activePatient.intakeLanguage}</span>
              </div>
            </div>

            {/* Right: Quick Action Buttons */}
            <div className="flex items-center gap-2">
              {/* Call Next Patient Announcement */}
              <button
                type="button"
                onClick={handleCallPatient}
                className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isCallingAudio
                    ? 'bg-amber-400 text-slate-950 animate-pulse ring-2 ring-amber-300'
                    : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                }`}
                title="Broadcast audio announcement in hospital waiting area"
              >
                <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                <span>{isCallingAudio ? 'Calling...' : 'Call Patient'}</span>
              </button>

              {/* Print Summary */}
              <button
                type="button"
                onClick={() => {
                  sounds.playTap();
                  window.print();
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
              >
                <Printer className="w-3.5 h-3.5 text-slate-400" />
                <span className="hidden sm:inline">Print Summary</span>
              </button>

              {/* Accept & Push to HIS */}
              <button
                type="button"
                onClick={handleSaveAndPush}
                className="px-3.5 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-black flex items-center gap-1.5 cursor-pointer shadow-xs active:scale-98 transition-all"
              >
                <Check className="w-4 h-4" />
                <span>Accept & Push to HIS</span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Floating Status Toast Notification */}
      {statusToast && (
        <div className="fixed top-24 right-6 z-50 p-3.5 bg-slate-900 text-white text-xs font-semibold rounded-xl shadow-2xl border border-emerald-500 flex items-center gap-2 animate-in fade-in slide-in-from-top-4 duration-200">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>{statusToast}</span>
        </div>
      )}

      {/* Main Two-Column Desktop Layout */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column (5 of 12 cols): Patient Context, Triage & Extracted Records */}
        <section className="lg:col-span-5 space-y-4">
          <PatientContextPanel
            patient={activePatient}
            onSelectDocument={setSelectedDocForPreview}
            clinicalView={clinicalView}
          />
        </section>

        {/* Right Column (7 of 12 cols): Physician-Editable Intake & AYUSH Draft */}
        <section className="lg:col-span-7 space-y-4">
          <ClinicalDraftEditor
            patient={activePatient}
            clinicalView={clinicalView}
            onClinicalViewChange={setClinicalView}
            onSaveAndPush={handleSaveAndPush}
            onReject={handleReject}
          />
        </section>
      </main>

      {/* Scanned Medical Document Full Resolution Modal */}
      <DocumentPreviewModal
        document={selectedDocForPreview}
        onClose={() => setSelectedDocForPreview(null)}
      />

      {/* Real-time Incoming Patient Modal */}
      {incomingPatientId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl overflow-hidden border border-emerald-100 slide-in-from-bottom-8">
            <div className="bg-emerald-500 p-4 text-center">
              <div className="inline-flex p-3 rounded-full bg-white shadow-sm mb-2 animate-bounce">
                <Users className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="text-lg font-black text-white">New Patient Arrived!</h3>
            </div>
            
            <div className="p-6 text-center space-y-4">
              <p className="text-slate-600 font-medium">
                A new patient has just completed their kiosk intake and was automatically queued.
              </p>
              
              <div className="flex flex-col gap-3 mt-4">
                <button
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    const newIndex = queue.findIndex(p => p.id === incomingPatientId);
                    if (newIndex !== -1) {
                      setActivePatientIndex(newIndex);
                    }
                    setIncomingPatientId(null);
                  }}
                  className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold transition-colors shadow-md cursor-pointer"
                >
                  Access Patient Now
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sounds.playTap();
                    setIncomingPatientId(null);
                  }}
                  className="w-full py-3 px-4 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl font-semibold transition-colors cursor-pointer"
                >
                  Dismiss (Keep in Queue)
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
