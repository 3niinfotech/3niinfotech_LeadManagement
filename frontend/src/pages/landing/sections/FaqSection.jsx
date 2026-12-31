import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { FiChevronDown } from 'react-icons/fi';
import { LANDING_FAQS } from '../landingData';

/**
 * Band 9: Frequently Asked Questions accordion placed cleanly above the footer.
 */
export default function FaqSection({ accentColor }) {
  const [openId, setOpenId] = useState(LANDING_FAQS[0]?.id || null);

  return (
    <section
      id="faq"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-[#090f1d]"
    >
      <div className="max-w-4xl mx-auto space-y-8 sm:space-y-10">
        {/* Clean Centered Section Title */}
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
            FREQUENTLY ASKED QUESTIONS
          </p>
          <h2
            className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Frequently Asked Questions
          </h2>

        </div>

        {/* Clean Unified Accordion */}
        <div className="divide-y divide-slate-200/80 dark:divide-slate-800/80 rounded-2xl border border-slate-200/85 dark:border-slate-800 bg-white dark:bg-slate-900/70 overflow-hidden">
          {LANDING_FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="transition-colors"
                style={
                  isOpen
                    ? { backgroundColor: `color-mix(in srgb, ${accentColor} 4%, transparent)` }
                    : undefined
                }
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={`faq-panel-${item.id}`}
                  onClick={() => setOpenId((prev) => (prev === item.id ? null : item.id))}
                  className="w-full px-4 sm:px-6 py-4 sm:py-[18px] text-left flex items-center justify-between gap-4 cursor-pointer bg-transparent border-0 outline-none focus:outline-none focus-visible:outline-none"
                >
                  <span
                    className="text-sm sm:text-[15px] font-semibold text-slate-900 dark:text-white leading-snug"
                    style={{
                      fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif",
                      color: isOpen ? accentColor : undefined,
                    }}
                  >
                    {item.question}
                  </span>
                  <span
                    className="w-7 h-7 rounded-full inline-flex items-center justify-center shrink-0 transition-colors"
                    style={{
                      backgroundColor: isOpen
                        ? `color-mix(in srgb, ${accentColor} 14%, transparent)`
                        : 'transparent',
                      color: isOpen ? accentColor : '#64748b',
                    }}
                  >
                    <FiChevronDown
                      className={`w-4 h-4 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : 'rotate-0'
                      }`}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`faq-panel-${item.id}`}
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-4 sm:px-6 pb-4 sm:pb-5 pt-0 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed max-w-3xl">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
