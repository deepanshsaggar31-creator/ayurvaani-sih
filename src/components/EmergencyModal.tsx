import { useState, useEffect } from 'react';
import {
  AlertCircle,
  PhoneCall,
  X,
  MapPin,
  Radio,
  CheckCircle2
} from 'lucide-react';
import { LanguageCode } from '../types';
import { sounds } from '../utils/audio';

interface EmergencyModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: LanguageCode;
  highContrast?: boolean;
}

export const EmergencyModal = ({
  isOpen,
  onClose,
  language,
}: EmergencyModalProps) => {
  const [timer, setTimer] = useState(0);
  const [nurseConnected, setNurseConnected] = useState(false);

  const isHindi = language === 'hi';

  useEffect(() => {
    if (!isOpen) {
      setTimer(0);
      setNurseConnected(false);
      return;
    }

    const interval = setInterval(() => {
      setTimer((prev) => prev + 1);
    }, 1000);

    const connectTimeout = setTimeout(() => {
      setNurseConnected(true);
      sounds.playSuccess();
    }, 2800);

    return () => {
      clearInterval(interval);
      clearTimeout(connectTimeout);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="emergency-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs animate-in fade-in duration-200"
    >
      <div className="w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-xl border border-slate-200 text-left relative overflow-hidden space-y-6">
        {/* Top Header */}
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-rose-50 text-rose-600 border border-rose-200/80 flex items-center justify-center shrink-0">
              <AlertCircle className="w-6 h-6 stroke-[2.2]" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                <span className="text-xs font-bold uppercase tracking-wider text-rose-600">
                  {isHindi ? 'आपातकालीन सहायता अनुरोध' : 'Emergency Assistance'}
                </span>
              </div>
              <h2
                id="emergency-title"
                className="text-xl font-bold text-slate-900 mt-0.5"
              >
                {isHindi ? 'नर्सिंग स्टेशन से संपर्क' : 'Clinical Help Paged'}
              </h2>
            </div>
          </div>

          <button
            onClick={() => {
              sounds.playTap();
              onClose();
            }}
            className="w-10 h-10 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-500 flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Status card */}
        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="flex items-center gap-1.5 font-semibold text-slate-600">
              <MapPin className="w-3.5 h-3.5 text-slate-400" />
              Terminal Location:
            </span>
            <span className="font-bold text-slate-900 font-mono">
              Kiosk #04 • Ground Floor Atrium
            </span>
          </div>

          <div className="flex items-center justify-between text-xs pt-2 border-t border-slate-200/80">
            <span className="flex items-center gap-1.5 font-semibold text-slate-600">
              <Radio className="w-3.5 h-3.5 text-emerald-600" />
              Staff Status:
            </span>
            <span className="font-semibold text-slate-900">
              {nurseConnected ? (
                <span className="text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Connected: Duty Sister Aarti
                </span>
              ) : (
                <span className="text-amber-600">
                  Calling station ({timer}s)...
                </span>
              )}
            </span>
          </div>
        </div>

        {/* Message for patient */}
        <p className="text-sm font-medium text-slate-600">
          {isHindi
            ? 'कृपया शांत रहकर यहीं प्रतीक्षा करें। एक सहायक स्वास्थ्य कर्मी तुरंत आपके पास पहुंच रहे हैं।'
            : 'Please remain near this terminal. A triage nurse and orderly have been notified and are walking to your kiosk.'}
        </p>

        {/* Buttons */}
        <div className="flex items-center gap-3 pt-2">
          <button
            onClick={() => {
              sounds.playTap();
              onClose();
            }}
            className="flex-1 py-3 px-4 rounded-xl text-sm font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 transition-colors cursor-pointer text-center"
            style={{ minHeight: '52px' }}
          >
            {isHindi ? 'रद्द करें (गलती से दबा)' : 'Dismiss (False Alarm)'}
          </button>

          <button
            onClick={() => {
              sounds.playSos();
              onClose();
            }}
            className="flex-1 py-3 px-4 rounded-xl text-sm font-bold text-white bg-rose-600 hover:bg-rose-700 transition-colors cursor-pointer text-center"
            style={{ minHeight: '52px' }}
          >
            {isHindi ? 'व्हीलचेयर भेजें' : 'Request Wheelchair'}
          </button>
        </div>
      </div>
    </div>
  );
};
