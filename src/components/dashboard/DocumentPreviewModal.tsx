import { useState } from 'react';
import {
  X,
  Printer,
  Download,
  ZoomIn,
  ZoomOut,
  FileText,
  ShieldCheck,
  Building,
  UserCheck,
  Eye,
  CheckCircle2
} from 'lucide-react';
import { sounds } from '../../utils/audio';

interface DocumentPreviewModalProps {
  document: {
    id: string;
    title: string;
    date: string;
    type: string;
    hospital: string;
    doctor: string;
    summary: string;
    previewLines: string[];
    imageSampleType: 'rx' | 'lab' | 'ecg';
  } | null;
  onClose: () => void;
}

export const DocumentPreviewModal = ({ document, onClose }: DocumentPreviewModalProps) => {
  const [zoom, setZoom] = useState(100);
  const [showOcrBoxes, setShowOcrBoxes] = useState(true);

  if (!document) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-slate-950/75 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div className="w-full max-w-4xl max-h-[90vh] bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden">
        {/* Modal Top Bar */}
        <div className="px-5 py-3.5 border-b border-slate-200 bg-slate-50 flex items-center justify-between gap-3 shrink-0">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-emerald-100 text-emerald-700 flex items-center justify-center shrink-0">
              <FileText className="w-4 h-4" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold text-slate-900">{document.title}</span>
                <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-slate-200 text-slate-700">
                  {document.type}
                </span>
              </div>
              <div className="text-xs text-slate-500 font-medium">
                {document.hospital} • {document.date} • Verified by OCR
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* OCR bounding box toggle */}
            <button
              onClick={() => setShowOcrBoxes(!showOcrBoxes)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-all flex items-center gap-1.5 cursor-pointer ${
                showOcrBoxes
                  ? 'bg-emerald-50 text-emerald-800 border-emerald-300'
                  : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-100'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              <span>{showOcrBoxes ? 'OCR Highlights: ON' : 'OCR Highlights: OFF'}</span>
            </button>

            {/* Zoom Controls */}
            <div className="hidden sm:flex items-center bg-white border border-slate-200 rounded-lg p-0.5">
              <button
                onClick={() => setZoom((z) => Math.max(75, z - 15))}
                className="p-1.5 text-slate-600 hover:text-slate-900 rounded hover:bg-slate-100 cursor-pointer"
                title="Zoom Out"
              >
                <ZoomOut className="w-4 h-4" />
              </button>
              <span className="text-xs font-mono font-semibold px-1.5 text-slate-600">{zoom}%</span>
              <button
                onClick={() => setZoom((z) => Math.min(150, z + 15))}
                className="p-1.5 text-slate-600 hover:text-slate-900 rounded hover:bg-slate-100 cursor-pointer"
                title="Zoom In"
              >
                <ZoomIn className="w-4 h-4" />
              </button>
            </div>

            <button
              onClick={() => {
                sounds.playTap();
                onClose();
              }}
              className="p-2 text-slate-400 hover:text-slate-700 rounded-lg hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Scrollable Document Canvas */}
        <div className="flex-1 overflow-auto bg-slate-100/90 p-4 sm:p-8 flex justify-center">
          <div
            className="w-full max-w-2xl bg-white rounded-xl shadow-lg border border-slate-300 p-8 sm:p-12 space-y-6 text-slate-900 transition-transform origin-top select-none relative"
            style={{ transform: `scale(${zoom / 100})` }}
          >
            {/* Hospital Letterhead Header */}
            <div className="border-b-2 border-slate-900 pb-4 flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2">
                  <Building className="w-6 h-6 text-emerald-700" />
                  <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900">
                    {document.hospital}
                  </span>
                </div>
                <div className="text-xs text-slate-500 mt-1">
                  Department of Clinical Medicine & Outpatient Services • Govt of NCT Delhi
                </div>
              </div>
              <div className="text-right">
                <span className="text-xs font-bold text-slate-700 block">RECORD DATE</span>
                <span className="text-sm font-mono font-bold text-slate-900">{document.date}</span>
              </div>
            </div>

            {/* Doctor Info & OPD Consultation Metadata */}
            <div className="grid grid-cols-2 gap-4 text-xs pb-4 border-b border-slate-200">
              <div>
                <span className="text-slate-400 block">Attending Physician:</span>
                <span className="font-bold text-slate-800 text-sm">{document.doctor}</span>
                <span className="text-slate-500 block text-[11px]">Reg. No: MCI-DEL-58921</span>
              </div>
              <div className="text-right">
                <span className="text-slate-400 block">Document Identification:</span>
                <span className="font-mono font-bold text-slate-800 text-xs">DOC-MEDIKIOSK-{document.id.toUpperCase()}</span>
                <span className="text-emerald-700 font-semibold block text-[11px] flex items-center justify-end gap-1 mt-0.5">
                  <CheckCircle2 className="w-3.5 h-3.5" /> ABDM Linked Document
                </span>
              </div>
            </div>

            {/* Document Content / Prescription / Lab Details */}
            <div className="space-y-4 py-2">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                <span>Clinical Findings & Orders</span>
                {showOcrBoxes && (
                  <span className="text-[11px] text-emerald-700 font-semibold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-200">
                    OCR Confidence: 98.6%
                  </span>
                )}
              </div>

              {/* Summary Box */}
              <div
                className={`p-3.5 rounded-lg border text-sm font-medium ${
                  showOcrBoxes
                    ? 'bg-emerald-50/60 border-emerald-400 ring-1 ring-emerald-300'
                    : 'bg-slate-50 border-slate-200'
                }`}
              >
                <div className="text-xs font-bold text-emerald-900 mb-1">Extracted Summary:</div>
                <div className="text-slate-800 text-xs sm:text-sm">{document.summary}</div>
              </div>

              {/* Line by line extraction simulation */}
              <div className="space-y-2">
                {document.previewLines.map((line, idx) => (
                  <div
                    key={idx}
                    className={`p-2.5 rounded-lg border font-mono text-xs flex items-center justify-between ${
                      showOcrBoxes
                        ? 'bg-amber-50/50 border-amber-300 text-slate-900'
                        : 'bg-white border-slate-200 text-slate-700'
                    }`}
                  >
                    <span>{line}</span>
                    {showOcrBoxes && (
                      <span className="text-[10px] text-amber-700 font-bold bg-amber-100/70 px-1.5 py-0.5 rounded shrink-0">
                        Line {idx + 1} • Confirmed
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Physician Seal & Signature */}
            <div className="pt-8 border-t border-slate-200 flex items-end justify-between">
              <div className="text-[11px] text-slate-400">
                <span>Scanned at AYURVAANI #04 Terminal</span>
                <br />
                <span>SHA-256 Digest: e7b2...94a1</span>
              </div>

              <div className="text-center">
                <div className="w-32 border-b border-slate-800 mb-1" />
                <span className="text-xs font-bold text-slate-800 block">Doctor's Signature / Seal</span>
                <span className="text-[10px] text-slate-400">Government Medical Council</span>
              </div>
            </div>
          </div>
        </div>

        {/* Modal Bottom Footer Actions */}
        <div className="px-5 py-3 border-t border-slate-200 bg-white flex items-center justify-between shrink-0">
          <span className="text-xs text-slate-500 font-medium">
            Digital archive copy certified under National Health Authority (NHA) standards.
          </span>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                sounds.playTap();
                window.print();
              }}
              className="px-3.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-semibold flex items-center gap-1.5 cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5" />
              <span>Print Copy</span>
            </button>
            <button
              onClick={() => {
                sounds.playTap();
                onClose();
              }}
              className="px-4 py-1.5 rounded-lg bg-slate-900 hover:bg-slate-800 text-white text-xs font-semibold cursor-pointer"
            >
              Close Viewer
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
