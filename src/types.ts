export type LanguageCode = 'en' | 'hi' | 'ta' | 'te' | 'bn' | 'mr' | 'kn' | 'gu';

export type TextSize = 'normal' | 'large' | 'xlarge';

export type ClinicalMode = 'ayush' | 'allopathy';

export type IdentificationMethod = 'scan_qr' | 'manual_abha' | 'walkin';

export interface PatientInfo {
  method: IdentificationMethod;
  abhaId: string;
  name: string;
  age: string;
  gender: 'male' | 'female' | 'other' | '';
  phone: string;
  photoUrl?: string;
  abhaAddress?: string;
  consentGiven: boolean;
  consentTimestamp?: string;
}

export interface SymptomCard {
  id: string;
  icon: string;
  titleEn: string;
  titleHi: string;
  titleTa: string;
  subtitleEn: string;
  subtitleHi: string;
  bodyPart: string;
}

export interface AyushAssessment {
  prakriti: 'Vata' | 'Pitta' | 'Kapha' | 'Vata-Pitta' | 'Pitta-Kapha' | 'Tridosha' | '';
  agni: 'Samagni (Balanced)' | 'Vishamagni (Irregular)' | 'Tikshnagni (Intense)' | 'Mandagni (Sluggish)' | '';
  koshtha: 'Mridu (Soft)' | 'Madhyama (Moderate)' | 'Krura (Hard/Constipated)' | '';
}

export interface SocratesAssessment {
  site: string;
  onset: 'Sudden (<1 hr)' | 'Gradual (Days)' | 'Chronic (Weeks/Months)' | '';
  character: 'Sharp / Stabbing' | 'Dull / Aching' | 'Burning' | 'Throbbing / Pressure' | '';
  radiation: 'No Radiation' | 'To Arm/Jaw' | 'To Back' | 'To Lower Limbs' | '';
  severity: number; // 1 to 10
}

export interface SymptomIntake {
  selectedSymptoms: string[];
  customDescription: string;
  duration: 'today' | '2-3days' | '1week' | 'month_plus';
  severity: number;
  recordedTranscript: string;
  ayush: AyushAssessment;
  allopathy: SocratesAssessment;
}

export interface OcrExtractedField {
  id: string;
  label: string;
  value: string;
  confidence: number;
  type: 'date' | 'medication' | 'abnormality' | 'diagnosis' | 'doctor';
  boundingBox: { top: number; left: number; width: number; height: number };
  verified: boolean;
}

export interface ScannedDocument {
  id: string;
  fileName: string;
  uploadedAt: string;
  documentType: 'prescription' | 'lab_report' | 'discharge_summary';
  previewUrl: string;
  ocrFields: OcrExtractedField[];
}

export interface OpdToken {
  tokenNumber: string;
  roomNumber: string;
  departmentName: string;
  specialtyAyushAllopathy: string;
  assignedDoctor: string;
  patientName: string;
  abhaId: string;
  triagePriority: 'Normal (Green)' | 'Priority (Yellow)' | 'Urgent (Red)';
  estimatedWaitMinutes: number;
  patientsAhead: number;
  timestamp: string;
  wingFloor: string;
  qrCodeData: string;
}

export interface KioskState {
  currentStep: number;
  language: LanguageCode;
  textSize: TextSize;
  highContrast: boolean;
  audioGuidance: boolean;
  clinicalMode: ClinicalMode;
  patient: PatientInfo;
  symptoms: SymptomIntake;
  scannedDocuments: ScannedDocument[];
  generatedToken: OpdToken | null;
  isEmergencyActive: boolean;
}
