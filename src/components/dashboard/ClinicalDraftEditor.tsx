import { useState, useEffect } from 'react';
import {
  FileEdit,
  AlertOctagon,
  Pill,
  Stethoscope,
  Plus,
  Trash2,
  Sparkles,
  CheckCircle2,
  Flame,
  Activity,
  Send,
  ClipboardList,
  Play,
  Square
} from 'lucide-react';
import { ConsultationRecord } from '../../data/mockPhysicianData';
import { sounds, speakText, stopSpeaking } from '../../utils/audio';

interface ClinicalDraftEditorProps {
  patient: ConsultationRecord;
  clinicalView: 'allopathy' | 'ayush';
  onClinicalViewChange: (view: 'allopathy' | 'ayush') => void;
  onSaveAndPush: () => void;
  onReject: () => void;
}

export const ClinicalDraftEditor = ({
  patient,
  clinicalView,
  onClinicalViewChange,
  onSaveAndPush,
  onReject,
}: ClinicalDraftEditorProps) => {
  // Local state for editable fields
  const [chiefComplaint, setChiefComplaint] = useState(patient.chiefComplaint);
  const [hpiDraft, setHpiDraft] = useState(patient.hpiDraft);
  const [socratesSite, setSocratesSite] = useState(patient.socrates.site);
  const [socratesOnset, setSocratesOnset] = useState(patient.socrates.onset);
  const [socratesChar, setSocratesChar] = useState(patient.socrates.character);
  const [socratesRad, setSocratesRad] = useState(patient.socrates.radiation);
  const [socratesExac, setSocratesExac] = useState(patient.socrates.exacerbatingRelieving);
  const [pastHistory, setPastHistory] = useState<string[]>(patient.pastMedicalHistory);
  const [newPastHistoryItem, setNewPastHistoryItem] = useState('');
  const [allergies, setAllergies] = useState(patient.allergies);
  const [medications, setMedications] = useState(patient.currentMedications);
  const [physicalExamNotes, setPhysicalExamNotes] = useState(patient.physicalExamNotes);
  const [prescriptionNotes, setPrescriptionNotes] = useState(patient.doctorPrescriptionNotes);
  const [ayushRxNotes, setAyushRxNotes] = useState(patient.ayushRxNotes);
  
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);

  // Sync when active patient changes
  useEffect(() => {
    setChiefComplaint(patient.chiefComplaint);
    setHpiDraft(patient.hpiDraft);
    setSocratesSite(patient.socrates.site);
    setSocratesOnset(patient.socrates.onset);
    setSocratesChar(patient.socrates.character);
    setSocratesRad(patient.socrates.radiation);
    setSocratesExac(patient.socrates.exacerbatingRelieving);
    setPastHistory(patient.pastMedicalHistory);
    setAllergies(patient.allergies);
    setMedications(patient.currentMedications);
    setPhysicalExamNotes(patient.physicalExamNotes);
    setPrescriptionNotes(patient.doctorPrescriptionNotes);
    setAyushRxNotes(patient.ayushRxNotes);
  }, [patient]);

  const handleAddPastHistory = () => {
    if (!newPastHistoryItem.trim()) return;
    sounds.playTap();
    setPastHistory([...pastHistory, newPastHistoryItem.trim()]);
    setNewPastHistoryItem('');
  };

  const handleRemovePastHistory = (idx: number) => {
    sounds.playTap();
    setPastHistory(pastHistory.filter((_, i) => i !== idx));
  };

  const handleToggleAudio = () => {
    sounds.playTap();
    if (isPlayingAudio) {
      stopSpeaking();
      setIsPlayingAudio(false);
    } else {
      const historyText = `
        Patient ${patient.name}, age ${patient.age}.
        Primary chief complaint: ${chiefComplaint}.
        Pain site is ${socratesSite}, onset and duration is ${socratesOnset}.
        Sensation character is ${socratesChar}.
        History of present illness: ${hpiDraft}.
        Past medical history includes: ${pastHistory.length > 0 ? pastHistory.join(', ') : 'None'}.
        Documented allergies: ${allergies.length > 0 ? allergies.map(a => a.allergen).join(', ') : 'None'}.
      `;
      
      setIsPlayingAudio(true);
      speakText(
        historyText,
        'en',
        () => setIsPlayingAudio(true),
        () => setIsPlayingAudio(false)
      );
    }
  };

  return (
    <div className="space-y-4">
      {/* View Switcher Pill & AI Draft Notice */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-3.5 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-slate-500">Clinical Specialty Paradigm:</span>
          <div className="inline-flex p-1 bg-slate-100 rounded-full border border-slate-200 text-xs font-semibold">
            <button
              onClick={() => {
                sounds.playTap();
                onClinicalViewChange('allopathy');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                clinicalView === 'allopathy'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Stethoscope className="w-3.5 h-3.5 text-indigo-600" />
              <span>Allopathy OPD View</span>
            </button>

            <button
              onClick={() => {
                sounds.playTap();
                onClinicalViewChange('ayush');
              }}
              className={`flex items-center gap-1.5 px-3 py-1 rounded-full transition-all cursor-pointer ${
                clinicalView === 'ayush'
                  ? 'bg-white text-slate-900 shadow-2xs font-bold'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-500" />
              <span>Ayurveda / AYUSH OPD View</span>
            </button>
          </div>
        </div>

        <div className="flex items-center gap-1.5 text-xs text-emerald-800 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200 font-medium">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Kiosk AI Auto-Draft • Fully Editable</span>
        </div>
      </div>

      {/* 1. Chief Complaint & HPI (SOCRATES Format) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4.5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-800 uppercase tracking-wider">
            <ClipboardList className="w-4 h-4 text-indigo-600" />
            <span>Chief Complaint & HPI (SOCRATES Structure)</span>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={handleToggleAudio}
              className={`flex items-center gap-1.5 px-2.5 py-1 rounded-md text-[10px] font-bold uppercase transition-colors cursor-pointer ${
                isPlayingAudio 
                  ? 'bg-rose-100 text-rose-700 hover:bg-rose-200 ring-1 ring-rose-300' 
                  : 'bg-indigo-50 text-indigo-700 hover:bg-indigo-100 ring-1 ring-indigo-200'
              }`}
            >
              {isPlayingAudio ? <Square className="w-3 h-3 fill-rose-700" /> : <Play className="w-3 h-3 fill-indigo-700" />}
              <span>{isPlayingAudio ? 'Stop Audio' : 'Listen to History'}</span>
            </button>
            <span className="text-[11px] font-mono text-slate-400">ICD-11 / NAMASTE Mapping</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Primary Chief Complaint (Kiosk Verified):
          </label>
          <input
            type="text"
            value={chiefComplaint}
            onChange={(e) => setChiefComplaint(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-600 text-xs font-semibold text-slate-900 outline-hidden transition-colors"
          />
        </div>

        {/* SOCRATES Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">
              Site (स्थान):
            </label>
            <input
              type="text"
              value={socratesSite}
              onChange={(e) => setSocratesSite(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:border-indigo-600 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">
              Onset & Duration (उत्पत्ति काल):
            </label>
            <input
              type="text"
              value={socratesOnset}
              onChange={(e) => setSocratesOnset(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:border-indigo-600 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">
              Character & Sensation (वेदना स्वरूप):
            </label>
            <input
              type="text"
              value={socratesChar}
              onChange={(e) => setSocratesChar(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:border-indigo-600 outline-hidden"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-0.5">
              Radiation (प्रसार):
            </label>
            <input
              type="text"
              value={socratesRad}
              onChange={(e) => setSocratesRad(e.target.value)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-slate-50 text-xs text-slate-800 focus:bg-white focus:border-indigo-600 outline-hidden"
            />
          </div>
        </div>

        {/* Narrative HPI Draft */}
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            History of Present Illness (Narrative Clinical Summary):
          </label>
          <textarea
            rows={3}
            value={hpiDraft}
            onChange={(e) => setHpiDraft(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-600 text-xs leading-relaxed text-slate-900 outline-hidden transition-colors"
          />
        </div>
      </div>

      {/* 2. Past Medical & Surgical History */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4.5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-800 uppercase tracking-wider">
            <Activity className="w-4 h-4 text-slate-600" />
            <span>Past Medical, Surgical & Family History</span>
          </div>
          <span className="text-[11px] text-slate-400">{pastHistory.length} Conditions</span>
        </div>

        <div className="flex flex-wrap gap-2">
          {pastHistory.map((item, idx) => (
            <span
              key={idx}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-100 border border-slate-200 text-xs font-medium text-slate-800"
            >
              <span>{item}</span>
              <button
                type="button"
                onClick={() => handleRemovePastHistory(idx)}
                className="text-slate-400 hover:text-rose-600 p-0.5 rounded cursor-pointer"
                title="Remove"
              >
                <Trash2 className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-1">
          <input
            type="text"
            value={newPastHistoryItem}
            onChange={(e) => setNewPastHistoryItem(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleAddPastHistory()}
            placeholder="Add new condition or prior surgical procedure..."
            className="flex-1 px-3.5 py-2 rounded-xl border border-slate-200 bg-slate-50 text-xs text-slate-900 focus:bg-white focus:border-indigo-600 outline-hidden"
          />
          <button
            type="button"
            onClick={handleAddPastHistory}
            className="px-3 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-semibold flex items-center gap-1 cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* 3. High-Contrast Allergy Warnings & Current Medications */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {/* Allergy List with High-Contrast Warning Banner */}
        <div className="bg-white rounded-2xl border border-rose-200 shadow-2xs p-4 space-y-3">
          <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider pb-2 border-b border-rose-100">
            <AlertOctagon className="w-4 h-4 text-rose-600" />
            <span>Documented Allergies ({allergies.length})</span>
          </div>

          <div className="space-y-2">
            {allergies.map((al, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-rose-50 border border-rose-200/80 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-rose-950">{al.allergen}</div>
                  <div className="text-[11px] text-rose-700">{al.reaction}</div>
                </div>
                <span className="text-[10px] font-black uppercase px-2 py-0.5 rounded-full bg-rose-600 text-white">
                  {al.severity}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Current Medications from Kiosk Scanner */}
        <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4 space-y-3">
          <div className="flex items-center justify-between pb-2 border-b border-slate-100">
            <div className="flex items-center gap-2 text-slate-800 font-bold text-xs uppercase tracking-wider">
              <Pill className="w-4 h-4 text-indigo-600" />
              <span>Current Medications ({medications.length})</span>
            </div>
          </div>

          <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
            {medications.map((med, idx) => (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs flex items-center justify-between"
              >
                <div>
                  <div className="font-bold text-slate-900">{med.name}</div>
                  <div className="text-[10px] text-slate-500">{med.frequency} • {med.indication}</div>
                </div>
                <span className="text-xs font-mono font-bold text-slate-700 bg-white px-2 py-0.5 rounded border border-slate-200">
                  {med.dose}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* 4. Physical Examination & Doctor Prescription Notes */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4.5 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-800 uppercase tracking-wider">
            <FileEdit className="w-4 h-4 text-emerald-600" />
            <span>Doctor Examination Findings & Immediate Rx Advice</span>
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            Physical Examination (General, Systemic, Ashtavidha Pariksha):
          </label>
          <textarea
            rows={2}
            value={physicalExamNotes}
            onChange={(e) => setPhysicalExamNotes(e.target.value)}
            className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-emerald-600 text-xs leading-relaxed text-slate-900 outline-hidden transition-colors"
          />
        </div>

        {clinicalView === 'allopathy' ? (
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1 flex items-center justify-between">
              <span>Allopathic Prescription & Clinical Advice:</span>
              <span className="text-[11px] font-normal text-slate-400">Auto-links to Hospital Pharmacy</span>
            </label>
            <textarea
              rows={3}
              value={prescriptionNotes}
              onChange={(e) => setPrescriptionNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-indigo-600 text-xs leading-relaxed font-mono text-slate-900 outline-hidden transition-colors"
            />
          </div>
        ) : (
          <div>
            <label className="block text-xs font-bold text-amber-900 mb-1 flex items-center justify-between">
              <span>Ayurvedic Prescription & Pathya-Apathya Advice (AIIA Protocol):</span>
              <span className="text-[11px] font-normal text-amber-700">Classical Formulations & Anupana</span>
            </label>
            <textarea
              rows={3}
              value={ayushRxNotes}
              onChange={(e) => setAyushRxNotes(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl border border-amber-200 bg-amber-50/50 focus:bg-white focus:border-amber-500 text-xs leading-relaxed font-mono text-slate-900 outline-hidden transition-colors"
            />
          </div>
        )}
      </div>

      {/* Bottom Approval Bar */}
      <div className="p-4 bg-slate-900 text-white rounded-2xl flex flex-wrap items-center justify-between gap-3 shadow-md">
        <div className="text-xs">
          <div className="font-bold flex items-center gap-1.5 text-emerald-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Ready for Electronic Medical Record (EMR) Commit</span>
          </div>
          <div className="text-slate-400 text-[11px]">
            Compliant with ABDM M3 Milestone • FHIR R4 Encounter schema
          </div>
        </div>

        <div className="flex items-center gap-2.5">
          <button
            type="button"
            onClick={onReject}
            className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer transition-colors"
          >
            Reject / Re-Interview
          </button>

          <button
            type="button"
            onClick={onSaveAndPush}
            className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold flex items-center gap-2 cursor-pointer shadow-xs transition-all active:scale-98"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Accept & Push to HIS / FHIR</span>
          </button>
        </div>
      </div>
    </div>
  );
};
