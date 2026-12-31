import { useEffect, useState } from 'react';
import { FiCheck, FiChevronDown } from 'react-icons/fi';

/**
 * Minimal vector emblem displayed on secondary service cards.
 */
export function ServiceIllustrationSvg({ serviceKey }) {
  if (serviceKey === 'admissions') {
    return (
      <svg viewBox="0 0 180 110" className="w-36 h-24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M90 14L28 42l62 28 62-28-62-28z" />
        <path d="M46 50v26c0 10 20 18 44 18s44-8 44-18V50" />
        <path d="M142 46v32" strokeLinecap="round" />
        <circle cx="142" cy="82" r="4" />
        <path d="M24 98h132" strokeOpacity="0.45" strokeLinecap="round" />
      </svg>
    );
  }
  if (serviceKey === 'family') {
    return (
      <svg viewBox="0 0 180 110" className="w-36 h-24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <rect x="34" y="20" width="52" height="70" rx="8" />
        <rect x="66" y="14" width="58" height="76" rx="8" fill="currentColor" fillOpacity="0.08" />
        <circle cx="95" cy="44" r="13" />
        <path d="M82 44h26M95 31c-5 4-5 22 0 26M95 31c5 4 5 22 0 26" strokeOpacity="0.7" />
        <path d="M80 70h30M86 78h18" strokeLinecap="round" />
        <path d="M132 54l16-10-5 19-4-6-7-3z" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 180 110" className="w-36 h-24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
      <circle cx="96" cy="54" r="34" />
      <ellipse cx="96" cy="54" rx="15" ry="34" />
      <path d="M62 54h68M67 37h58M67 71h58" />
      <path d="M32 62c18-24 58-42 114-36" strokeDasharray="3 4" strokeLinecap="round" />
      <path d="M142 22l10 4-8 6-2-10z" />
    </svg>
  );
}

/**
 * Circular SVG country flag icon for study destinations.
 */
export function CountryFlagBadge({ flagType, code }) {
  const f = (flagType || code || '').toUpperCase();
  if (f === 'CA') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 rounded-full shrink-0 border border-slate-200 dark:border-slate-700" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <rect width="6" height="24" fill="#dc2626" />
        <rect x="18" width="6" height="24" fill="#dc2626" />
        <path d="M12 6l1.2 3.2 2.8-.6-1.4 2.4 1.9 1.3-2.5.4.3 2.8H9.7l.3-2.8-2.5-.4 1.9-1.3-1.4-2.4 2.8.6z" fill="#dc2626" />
      </svg>
    );
  }
  if (f === 'UK' || f === 'GB') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 rounded-full shrink-0 border border-slate-200 dark:border-slate-700" aria-hidden="true">
        <rect width="24" height="24" fill="#1e3a8a" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#ffffff" strokeWidth="4" />
        <path d="M0 0L24 24M24 0L0 24" stroke="#dc2626" strokeWidth="1.6" />
        <path d="M12 0V24M0 12H24" stroke="#ffffff" strokeWidth="5.5" />
        <path d="M12 0V24M0 12H24" stroke="#dc2626" strokeWidth="3" />
      </svg>
    );
  }
  if (f === 'US') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 rounded-full shrink-0 border border-slate-200 dark:border-slate-700" aria-hidden="true">
        <rect width="24" height="24" fill="#ffffff" />
        <rect y="0" width="24" height="3.5" fill="#dc2626" />
        <rect y="7" width="24" height="3.5" fill="#dc2626" />
        <rect y="14" width="24" height="3.5" fill="#dc2626" />
        <rect y="20.5" width="24" height="3.5" fill="#dc2626" />
        <rect width="12" height="12" fill="#1e3a8a" />
      </svg>
    );
  }
  if (f === 'AU' || f === 'NZ') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 rounded-full shrink-0 border border-slate-200 dark:border-slate-700" aria-hidden="true">
        <rect width="24" height="24" fill="#172554" />
        <rect width="12" height="11" fill="#1e3a8a" />
        <path d="M6 0V11M0 5.5H12" stroke="#ffffff" strokeWidth="2.5" />
        <path d="M6 0V11M0 5.5H12" stroke="#dc2626" strokeWidth="1.2" />
        <circle cx="17" cy="7" r="1.4" fill="#ffffff" />
        <circle cx="19.5" cy="14" r="1.4" fill="#ffffff" />
        <circle cx="14" cy="18" r="1.6" fill="#ffffff" />
      </svg>
    );
  }
  if (f === 'DE') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 rounded-full shrink-0 border border-slate-200 dark:border-slate-700" aria-hidden="true">
        <rect width="24" height="8" y="0" fill="#111827" />
        <rect width="24" height="8" y="8" fill="#dc2626" />
        <rect width="24" height="8" y="16" fill="#eab308" />
      </svg>
    );
  }
  if (f === 'IE') {
    return (
      <svg viewBox="0 0 24 24" className="w-6 h-6 rounded-full shrink-0 border border-slate-200 dark:border-slate-700" aria-hidden="true">
        <rect width="8" height="24" x="0" fill="#16a34a" />
        <rect width="8" height="24" x="8" fill="#ffffff" />
        <rect width="8" height="24" x="16" fill="#f97316" />
      </svg>
    );
  }
  return (
    <span className="w-6 h-6 rounded-full shrink-0 bg-slate-100 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 inline-flex items-center justify-center text-[9px] font-bold text-slate-700 dark:text-slate-200">
      {(code || 'GL').slice(0, 2).toUpperCase()}
    </span>
  );
}

/**
 * Custom accessible dropdown select matching landing page form controls.
 */
export function ConsultSelect({
  value,
  onChange,
  options = [],
  placeholder = 'Select',
  icon: Icon,
  accentColor = '#2563eb',
  ariaLabel,
}) {
  const [open, setOpen] = useState(false);
  const selectedOption = options.find((opt) => opt.value === value);

  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <div className="relative">
      <button
        type="button"
        aria-label={ariaLabel || placeholder}
        aria-expanded={open}
        onClick={() => setOpen((prev) => !prev)}
        className="w-full h-10 px-3.5 rounded-xl text-left text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white flex items-center justify-between gap-2 transition-colors hover:border-slate-300 dark:hover:border-slate-600 focus:outline-none cursor-pointer"
        style={
          open
            ? { borderColor: accentColor, boxShadow: `0 0 0 3px color-mix(in srgb, ${accentColor} 15%, transparent)` }
            : undefined
        }
      >
        <span className="flex items-center gap-2 min-w-0">
          {Icon && <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />}
          <span className={`truncate ${selectedOption ? 'font-medium text-slate-900 dark:text-white' : 'text-slate-400'}`}>
            {selectedOption ? selectedOption.label : placeholder}
          </span>
        </span>
        <FiChevronDown className={`w-3.5 h-3.5 shrink-0 text-slate-400 transition-transform duration-150 ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <>
          <div className="fixed inset-0 z-20" onClick={() => setOpen(false)} />
          <div className="absolute left-0 right-0 mt-1 z-30 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 shadow-xl py-1 max-h-52 overflow-y-auto scroll-area">
            {options.map((opt) => {
              const isSelected = opt.value === value;
              return (
                <button
                  key={opt.value}
                  type="button"
                  onClick={() => {
                    onChange(opt.value);
                    setOpen(false);
                  }}
                  className="w-full px-3 py-1.5 text-left text-xs flex items-center justify-between gap-2 transition-colors hover:bg-slate-50 dark:hover:bg-slate-800/80 cursor-pointer"
                  style={
                    isSelected
                      ? {
                          backgroundColor: `color-mix(in srgb, ${accentColor} 9%, transparent)`,
                          fontWeight: 600,
                        }
                      : undefined
                  }
                >
                  <span className="truncate text-slate-800 dark:text-slate-100" style={isSelected ? { color: accentColor } : undefined}>
                    {opt.label}
                  </span>
                  {isSelected && <FiCheck className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />}
                </button>
              );
            })}
          </div>
        </>
      )}
    </div>
  );
}
