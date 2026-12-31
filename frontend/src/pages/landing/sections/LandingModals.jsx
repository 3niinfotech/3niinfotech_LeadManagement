import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiCheckCircle, FiMail, FiMapPin, FiPhone, FiSearch, FiX } from 'react-icons/fi';

function AnimatedModalShell({ open, onClose, maxWidthClass = 'max-w-lg', children }) {
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2, ease: 'easeOut' }}
          className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-[2px] flex items-center justify-center p-3 sm:p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 8 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className={`w-full ${maxWidthClass} rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden`}
            onClick={(e) => e.stopPropagation()}
          >
            {children}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Landing page modals with smooth open/close animations:
 * All Counselling Centres Directory, Visa Guide Checklist, and Legal Info.
 */
export default function LandingModals({
  branchesModalOpen,
  onCloseBranchesModal,
  branches,
  branchSearch,
  onBranchSearchChange,
  companyName,
  legalName,
  accentColor,
  activeGuide,
  onCloseGuide,
  onBookGuideReview,
  legalModal,
  onCloseLegal,
}) {
  return (
    <>
      <AnimatedModalShell open={branchesModalOpen} onClose={onCloseBranchesModal} maxWidthClass="max-w-2xl">
        <div className="p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h3
                className="text-base font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                All Counselling Centres ({branches.length})
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Find your nearest {companyName} branch office.
              </p>
            </div>
            <button
              type="button"
              onClick={onCloseBranchesModal}
              aria-label="Close centres directory"
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <FiX className="w-4 h-4" />
            </button>
          </div>

          {branches.length > 4 && (
            <div className="relative flex items-center">
              <FiSearch className="w-4 h-4 text-slate-400 absolute left-3 pointer-events-none" />
              <input
                type="text"
                value={branchSearch}
                onChange={(e) => onBranchSearchChange(e.target.value)}
                placeholder="Search by city, branch name, or phone..."
                className="w-full h-9 pl-9 pr-3 rounded-lg text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-blue-500"
              />
            </div>
          )}

          <div className="max-h-[60vh] overflow-y-auto scroll-area pr-1 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {branches
              .filter((b) => {
                const q = branchSearch.trim().toLowerCase();
                if (!q) return true;
                return [b.name, b.city, b.state, b.addressLine1, b.phone]
                  .filter(Boolean)
                  .some((val) => String(val).toLowerCase().includes(q));
              })
              .map((b) => {
                const address = [b.addressLine1, b.addressLine2, b.city, b.state, b.postalCode]
                  .filter(Boolean)
                  .join(', ');
                return (
                  <div
                    key={b.id}
                    className="p-3.5 rounded-xl bg-slate-50/80 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/70 space-y-1.5 text-xs"
                  >
                    <div className="font-bold text-slate-900 dark:text-white">{b.name}</div>
                    {address && (
                      <p className="text-slate-500 dark:text-slate-400 flex items-start gap-1.5 leading-relaxed">
                        <FiMapPin className="w-3.5 h-3.5 shrink-0 mt-0.5" style={{ color: accentColor }} />
                        <span>{address}</span>
                      </p>
                    )}
                    {b.phone && (
                      <p className="text-slate-600 dark:text-slate-300 flex items-center gap-1.5">
                        <FiPhone className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                        <span>{b.phone}</span>
                      </p>
                    )}
                    {b.email && (
                      <p className="text-slate-500 dark:text-slate-400 flex items-center gap-1.5 truncate">
                        <FiMail className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                        <span>{b.email}</span>
                      </p>
                    )}
                  </div>
                );
              })}
          </div>
        </div>
      </AnimatedModalShell>

      <AnimatedModalShell open={Boolean(activeGuide)} onClose={onCloseGuide} maxWidthClass="max-w-lg">
        {activeGuide && (
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider" style={{ color: accentColor }}>
                  {activeGuide.category}
                </span>
                <h3
                  className="mt-1 text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  {activeGuide.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={onCloseGuide}
                aria-label="Close guide modal"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              {activeGuide.summary}
            </p>
            <div className="space-y-2.5 pt-1">
              {activeGuide.highlights.map((point) => (
                <div key={point} className="flex items-start gap-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200">
                  <FiCheckCircle className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accentColor }} />
                  <span>{point}</span>
                </div>
              ))}
            </div>
            <div className="pt-2 flex items-center justify-end gap-2.5">
              <button
                type="button"
                onClick={onCloseGuide}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={onBookGuideReview}
                className="px-4 py-2 rounded-lg text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: accentColor }}
              >
                Book Profile Review →
              </button>
            </div>
          </div>
        )}
      </AnimatedModalShell>

      <AnimatedModalShell open={Boolean(legalModal)} onClose={onCloseLegal} maxWidthClass="max-w-md">
        {legalModal && (
          <div className="p-5 space-y-3">
            <div className="flex items-center justify-between">
              <h3
                className="text-base font-bold text-slate-900 dark:text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                {legalModal === 'privacy' ? 'Privacy Policy' : 'Terms of Use'}
              </h3>
              <button
                type="button"
                onClick={onCloseLegal}
                aria-label="Close legal notice"
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <FiX className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
              {legalModal === 'privacy'
                ? `${legalName || companyName} safeguards student and enquiry records with strict access controls. Consultation requests are used exclusively by our advisory team for university admissions and visa guidance.`
                : `Consultation and advisory services at ${companyName} are provided exclusively for overseas education and visa guidance. University admission and embassy visa decisions remain subject to official institution and government regulations.`}
            </p>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={onCloseLegal}
                className="px-4 py-1.5 rounded-lg text-xs font-semibold text-white cursor-pointer"
                style={{ backgroundColor: accentColor }}
              >
                Close
              </button>
            </div>
          </div>
        )}
      </AnimatedModalShell>
    </>
  );
}
