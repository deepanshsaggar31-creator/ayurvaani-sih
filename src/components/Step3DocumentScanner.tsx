import { useState, ChangeEvent } from 'react';
import {
  FileScan,
  Upload,
  Camera,
  CheckCircle2,
  FileText,
  Sparkles,
  Calendar,
  Pill,
  Activity
} from 'lucide-react';
import { LanguageCode, ScannedDocument, OcrExtractedField } from '../types';
import { sounds } from '../utils/audio';

interface Step3Props {
  documents: ScannedDocument[];
  onUpdateDocuments: (docs: ScannedDocument[]) => void;
  onProceed: () => void;
  onBack: () => void;
  language: LanguageCode;
  audioGuidance: boolean;
}

const SAMPLE_FIELDS: OcrExtractedField[] = [
  {
    id: 'f1',
    label: 'Document Type',
    value: 'Prescription • 12 Jan 2024',
    confidence: 99.1,
    type: 'date',
    boundingBox: { top: 10, left: 10, width: 80, height: 10 },
    verified: true,
  },
  {
    id: 'f2',
    label: 'Doctor & Department',
    value: 'Dr. V. K. Nambiar (MD Ayu) • Kaya Chikitsa',
    confidence: 98.4,
    type: 'doctor',
    boundingBox: { top: 25, left: 10, width: 80, height: 10 },
    verified: true,
  },
  {
    id: 'f3',
    label: 'Detected Medications',
    value: 'Tab. Ashwagandha 500mg BD, Liv-52 DS, Triphala Churna 3g',
    confidence: 97.2,
    type: 'medication',
    boundingBox: { top: 40, left: 10, width: 80, height: 25 },
    verified: true,
  },
  {
    id: 'f4',
    label: 'Detected Vitals',
    value: 'Blood Pressure: 138/88 mmHg (Borderline Pre-HTN)',
    confidence: 95.8,
    type: 'abnormality',
    boundingBox: { top: 70, left: 10, width: 80, height: 15 },
    verified: true,
  },
];

export const Step3DocumentScanner = ({
  documents,
  onUpdateDocuments,
  onProceed,
  onBack,
  language,
  audioGuidance,
}: Step3Props) => {
  const [isScanning, setIsScanning] = useState(false);
  const [activeDoc, setActiveDoc] = useState<ScannedDocument | null>(
    documents.length > 0 ? documents[0] : null
  );

  const isHindi = language === 'hi';

  const handleSimulateScan = () => {
    sounds.playTap();
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      sounds.playSuccess();
      const doc: ScannedDocument = {
        id: 'doc-' + Date.now(),
        fileName: 'Prescription_AIIA_Prior.pdf',
        uploadedAt: '12 Jan 2024',
        documentType: 'prescription',
        previewUrl: '',
        ocrFields: SAMPLE_FIELDS,
      };
      setActiveDoc(doc);
      onUpdateDocuments([doc]);
    }, 900);
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    sounds.playTap();
    setIsScanning(true);
    setTimeout(() => {
      setIsScanning(false);
      sounds.playSuccess();
      const doc: ScannedDocument = {
        id: 'doc-' + Date.now(),
        fileName: file.name,
        uploadedAt: '12 Jan 2024',
        documentType: 'prescription',
        previewUrl: '',
        ocrFields: SAMPLE_FIELDS,
      };
      setActiveDoc(doc);
      onUpdateDocuments([doc]);
    }, 800);
  };

  return (
    <div className="max-w-2xl mx-auto">
      <div className="bg-white rounded-3xl border border-slate-200/90 shadow-xs p-6 sm:p-10 space-y-7">
        {/* Header */}
        <div className="text-center space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            {isHindi ? 'पुरानी पर्ची या रिपोर्ट स्कैन करें' : 'Medical Document Scan'}
          </h1>
          <p className="text-sm font-medium text-slate-500 max-w-md mx-auto">
            {isHindi
              ? 'यदि आपके पास पुरानी डॉक्टर की पर्ची है तो स्कैनर पर रखें या छोड़ दें।'
              : 'Scan prior doctor prescriptions or test reports to assist today’s clinical triage.'}
          </p>
        </div>

        {/* Minimal Dashed Drop Zone / Camera Preview Area */}
        <div className="relative rounded-2xl border-2 border-dashed border-slate-200 bg-slate-50/50 p-8 flex flex-col items-center justify-center text-center overflow-hidden">
          {isScanning && (
            <div className="absolute inset-x-0 h-0.5 bg-emerald-500 shadow-[0_0_8px_#10b981] top-1/2 animate-pulse" />
          )}

          <div className="w-14 h-14 rounded-2xl bg-white border border-slate-200 shadow-2xs flex items-center justify-center text-slate-400 mb-3">
            <Camera className="w-7 h-7 stroke-[1.5]" />
          </div>

          <p className="text-sm font-semibold text-slate-800">
            {isHindi
              ? 'दस्तावेज़ को स्कैनर ग्लास पर रखें'
              : 'Place physical prescription on the scanner glass'}
          </p>
          <span className="text-xs text-slate-400 mt-1">
            Auto-detection of dates, prescriptions, and lab vitals
          </span>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={handleSimulateScan}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-bold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
              style={{ minHeight: '44px' }}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isScanning ? 'Scanning...' : 'Load Sample Prescription'}</span>
            </button>

            <label
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-xs font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 transition-colors cursor-pointer"
              style={{ minHeight: '44px' }}
            >
              <Upload className="w-3.5 h-3.5 text-slate-500" />
              <span>Upload PDF / Photo</span>
              <input
                type="file"
                accept="image/*,application/pdf"
                onChange={handleFileUpload}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {/* Scanned File Preview Card with Detected Tags */}
        {activeDoc ? (
          <div className="p-5 rounded-2xl bg-slate-50 border border-slate-200 space-y-4 animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <FileText className="w-4 h-4 text-emerald-600" />
                <span className="text-sm font-bold text-slate-900">
                  {activeDoc.fileName}
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-100/80 px-2.5 py-0.5 rounded-full">
                <CheckCircle2 className="w-3 h-3" />
                OCR Extracted
              </span>
            </div>

            {/* Detected Document Tags */}
            <div className="space-y-2">
              <span className="text-xs font-semibold text-slate-400 uppercase tracking-wider block">
                Detected Clinical Tags:
              </span>

              <div className="flex flex-wrap gap-2">
                {/* Tag 1: Prescription Date */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                  <Calendar className="w-3.5 h-3.5 text-emerald-600" />
                  Prescription • 12 Jan 2024
                </span>

                {/* Tag 2: Medication */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                  <Pill className="w-3.5 h-3.5 text-blue-600" />
                  Ashwagandha 500mg, Liv-52 DS
                </span>

                {/* Tag 3: Vitals */}
                <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white border border-slate-200 text-xs font-semibold text-slate-800">
                  <Activity className="w-3.5 h-3.5 text-amber-600" />
                  Blood Pressure: 138/88 mmHg
                </span>
              </div>
            </div>
          </div>
        ) : (
          <div className="text-center py-2">
            <span className="text-xs font-medium text-slate-400">
              No physical document? You can skip directly to generate your token.
            </span>
          </div>
        )}

        {/* Navigation Footer */}
        <div className="flex items-center justify-between gap-4 pt-3 border-t border-slate-100">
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

          <div className="flex items-center gap-2.5">
            {!activeDoc && (
              <button
                onClick={() => {
                  sounds.playTap();
                  onProceed();
                }}
                className="py-3 px-4 rounded-xl text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
                style={{ minHeight: '52px' }}
              >
                {isHindi ? 'छोड़ें (पर्ची नहीं है)' : 'Skip Step'}
              </button>
            )}

            <button
              onClick={() => {
                sounds.playTap();
                sounds.playSuccess();
                onProceed();
              }}
              className="py-3.5 px-7 rounded-2xl font-bold text-sm sm:text-base bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs transition-all cursor-pointer flex items-center justify-center gap-2 active:scale-98"
              style={{ minHeight: '52px' }}
            >
              <span>{isHindi ? 'टोकन प्राप्त करें' : 'Generate OPD Token'}</span>
              <span>→</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
