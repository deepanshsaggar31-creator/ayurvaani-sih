import { useState } from 'react';
import {
  AlertTriangle,
  AlertCircle,
  Clock,
  FileText,
  Activity,
  Sparkles,
  Flame,
  Maximize2,
  Calendar,
  Building,
  ChevronRight,
  Info
} from 'lucide-react';
import { ConsultationRecord } from '../../data/mockPhysicianData';
import { sounds } from '../../utils/audio';

interface PatientContextPanelProps {
  patient: ConsultationRecord;
  onSelectDocument: (doc: ConsultationRecord['documents'][0]) => void;
  clinicalView: 'allopathy' | 'ayush';
}

export const PatientContextPanel = ({
  patient,
  onSelectDocument,
  clinicalView,
}: PatientContextPanelProps) => {
  return (
    <div className="space-y-4">
      {/* 1. Red-Flag & Triage Alert Card (Prominent if alerts present) */}
      {patient.redFlags.length > 0 ? (
        <div className="rounded-2xl border-2 border-rose-200 bg-rose-50/70 p-4 space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2 text-rose-800 font-bold text-xs uppercase tracking-wider">
              <span className="w-2 h-2 rounded-full bg-rose-600 animate-ping" />
              <AlertTriangle className="w-4 h-4 text-rose-600" />
              <span>Red-Flag & Triage Alerts ({patient.redFlags.length})</span>
            </div>
            <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded-full bg-rose-200 text-rose-900">
              {patient.triagePriority}
            </span>
          </div>

          <div className="space-y-2">
            {patient.redFlags.map((alert, idx) => (
              <div
                key={idx}
                className="p-3 bg-white/90 rounded-xl border border-rose-200 text-xs space-y-1 shadow-2xs"
              >
                <div className="font-bold text-rose-900 flex items-center gap-1.5">
                  <AlertCircle className="w-3.5 h-3.5 text-rose-600 shrink-0" />
                  <span>{alert.title}</span>
                </div>
                <p className="text-slate-600 leading-relaxed text-[11px]">
                  {alert.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/50 p-3.5 flex items-center gap-2.5 text-xs text-emerald-800 font-medium">
          <span className="w-2 h-2 rounded-full bg-emerald-500" />
          <span>No acute red-flag red alerts detected during kiosk triage. Vitals within stable OPD range.</span>
        </div>
      )}

      {/* 2. AYUSH Assessment Card (Dashavidha Pariksha) */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4.5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-800 uppercase tracking-wider">
            <Flame className="w-4 h-4 text-amber-500" />
            <span>AYUSH Assessment (दशविध परीक्षा)</span>
          </div>
          <span className="text-[11px] font-semibold text-amber-700 bg-amber-50 px-2 py-0.5 rounded-full border border-amber-200">
            AIIA Triage
          </span>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Prakriti (प्रकृति)
            </span>
            <span className="font-bold text-slate-900 block mt-0.5 text-xs">
              {patient.ayush.prakriti}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Agni (अग्निबल)
            </span>
            <span className="font-bold text-slate-900 block mt-0.5 text-xs">
              {patient.ayush.agni}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Koshtha (कोष्ठ)
            </span>
            <span className="font-bold text-slate-900 block mt-0.5 text-xs">
              {patient.ayush.koshtha}
            </span>
          </div>

          <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Dhatu & Srotas
            </span>
            <span className="font-bold text-slate-900 block mt-0.5 text-xs truncate" title={patient.ayush.dhatuDushya}>
              {patient.ayush.dhatuDushya}
            </span>
          </div>
        </div>

        {/* Ahara & Vihara Lifestyle Habits */}
        <div className="p-3 bg-amber-50/50 rounded-xl border border-amber-200/70 text-xs space-y-1">
          <div className="text-[11px] font-bold text-amber-900 flex items-center gap-1">
            <Info className="w-3 h-3 text-amber-600" />
            <span>Ahara-Vihara (Diet & Lifestyle Habits):</span>
          </div>
          <p className="text-slate-700 text-[11px] leading-relaxed">
            {patient.ayush.aharaVihara}
          </p>
        </div>
      </div>

      {/* 3. Abnormal Lab Values & Interactions */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4.5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-800 uppercase tracking-wider">
            <Activity className="w-4 h-4 text-emerald-600" />
            <span>Abnormal Lab Values & Biomarkers</span>
          </div>
          <span className="text-[11px] font-semibold text-slate-500">
            {patient.abnormalLabs.length} detected
          </span>
        </div>

        <div className="space-y-2">
          {patient.abnormalLabs.map((lab, idx) => {
            const isHigh = lab.flag === 'High' || lab.flag === 'Critical';
            return (
              <div
                key={idx}
                className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-between text-xs"
              >
                <div>
                  <div className="font-bold text-slate-900">{lab.parameter}</div>
                  <div className="text-[10px] text-slate-400 font-medium">
                    Normal: {lab.normalRange}
                  </div>
                </div>

                <div className="text-right">
                  <span className="font-mono font-bold text-sm text-slate-900 mr-1.5">
                    {lab.value} <span className="text-[10px] font-normal text-slate-500">{lab.unit}</span>
                  </span>
                  <span
                    className={`inline-block text-[10px] font-black uppercase px-2 py-0.5 rounded-full ${
                      isHigh
                        ? 'bg-rose-100 text-rose-800'
                        : 'bg-blue-100 text-blue-800'
                    }`}
                  >
                    {lab.flag}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 4. Prior Medical Document Timeline */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-2xs p-4.5 space-y-3">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div className="flex items-center gap-2 font-bold text-xs text-slate-800 uppercase tracking-wider">
            <Clock className="w-4 h-4 text-slate-600" />
            <span>Prior Medical Document Timeline</span>
          </div>
          <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            OCR Verified
          </span>
        </div>

        <div className="relative pl-3 space-y-3 before:absolute before:left-1 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-200">
          {patient.documents.map((doc) => (
            <div
              key={doc.id}
              onClick={() => {
                sounds.playTap();
                onSelectDocument(doc);
              }}
              className="relative group p-3 bg-slate-50 hover:bg-emerald-50/40 rounded-xl border border-slate-200 hover:border-emerald-300 transition-all cursor-pointer shadow-2xs text-left"
            >
              {/* Timeline marker node */}
              <div className="absolute -left-3.5 top-3.5 w-2 h-2 rounded-full bg-slate-400 group-hover:bg-emerald-600 ring-4 ring-white transition-colors" />

              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-xs text-slate-900 group-hover:text-emerald-900">
                      {doc.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] text-slate-400 mt-0.5">
                    <span className="font-semibold text-emerald-700">{doc.type}</span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3 h-3" />
                      {doc.date}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  className="p-1 rounded-md text-slate-400 group-hover:text-emerald-700 hover:bg-white transition-colors"
                  title="View Full Document"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                </button>
              </div>

              <p className="text-[11px] text-slate-600 mt-2 line-clamp-2 leading-snug">
                {doc.summary}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* 5. AI Extracted Document Data (Dedicated Column) */}
      {patient.documents.length > 0 && (
        <div className="bg-white rounded-2xl border border-emerald-200 shadow-2xs p-4.5 space-y-3">
          <div className="flex items-center justify-between border-b border-emerald-100 pb-2.5">
            <div className="flex items-center gap-2 font-bold text-xs text-emerald-900 uppercase tracking-wider">
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>AI Extracted Document Data</span>
            </div>
            <span className="text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
              Real-time OCR
            </span>
          </div>

          <div className="space-y-4">
            {patient.documents.map((doc, idx) => (
              <div key={`ext-${doc.id || idx}`} className="bg-emerald-50/50 rounded-xl p-3 border border-emerald-100">
                <div className="font-bold text-slate-800 text-xs mb-2 flex items-center gap-1.5">
                  <FileText className="w-3.5 h-3.5 text-emerald-600" />
                  {doc.title}
                </div>
                <div className="text-[11px] text-slate-700 whitespace-pre-wrap font-mono bg-white p-3 rounded-lg border border-slate-200 overflow-x-auto shadow-inner max-h-60 overflow-y-auto">
                  {doc.summary || "Pending extraction..."}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
