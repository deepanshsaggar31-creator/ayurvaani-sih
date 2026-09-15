interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg';
  showSubtitle?: boolean;
  subtitle?: string;
}

export const BrandLogo = ({
  size = 'md',
  showSubtitle = true,
  subtitle = 'Ayush & Clinical Voice Intake Platform',
}: BrandLogoProps) => {
  const iconSize = size === 'sm' ? 38 : size === 'lg' ? 52 : 44;

  return (
    <div className="flex items-center gap-3 select-none">
      {/* AYURVAANI Bespoke Brand Emblem: Ayurvedic Herbal Leaf + Acoustic Voice Waveform */}
      <div
        className="shrink-0 flex items-center justify-center rounded-2xl bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-800 text-white shadow-xs border border-emerald-400/30 overflow-hidden relative"
        style={{ width: iconSize, height: iconSize }}
      >
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-7 h-7"
        >
          {/* Subtle luminous background aura */}
          <circle cx="20" cy="20" r="18" fill="url(#brand-glow)" opacity="0.15" />
          <defs>
            <radialGradient id="brand-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
            </radialGradient>
          </defs>

          {/* Ayur: Organic Healing Leaf silhouette */}
          <path
            d="M 12 28 C 9 20, 13 11, 21 8 C 22.5 15, 19.5 23, 14 26 Z"
            fill="white"
            fillOpacity="0.95"
          />
          {/* Leaf Central Vein / Prana line */}
          <path
            d="M 13.5 25 C 15.5 20, 17.5 15, 20.5 9"
            stroke="#047857"
            strokeWidth="1.6"
            strokeLinecap="round"
          />

          {/* Vaani: Harmonious Voice Resonance Soundwaves */}
          <path
            d="M 23 15 C 26 17.5, 26 22.5, 23 25"
            stroke="#fef08a"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M 27 12 C 31.5 15.5, 31.5 24.5, 27 28"
            stroke="white"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeOpacity="0.9"
          />
          <path
            d="M 31 9.5 C 37 14, 37 26, 31 30.5"
            stroke="white"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeOpacity="0.6"
          />

          {/* Central Vitality Node / Bindu spark */}
          <circle cx="20" cy="20" r="1.5" fill="#fef08a" />
        </svg>
      </div>

      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className="font-extrabold text-lg sm:text-xl tracking-tight text-slate-900 leading-tight">
            AYUR<span className="text-emerald-600">VAANI</span>
          </span>
          <span className="text-[10px] font-bold text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded-md border border-emerald-200/80 leading-none">
            आयुर्वाणी
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[11px] sm:text-xs font-medium text-slate-500 tracking-wide truncate max-w-[220px] sm:max-w-none">
            {subtitle}
          </span>
        )}
      </div>
    </div>
  );
};
