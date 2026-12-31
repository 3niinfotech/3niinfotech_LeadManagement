import { AnimatePresence, motion } from 'framer-motion';
import { FiArrowUp, FiMail } from 'react-icons/fi';

function ActionTooltip({ label }) {
  return (
    <span className="hidden md:flex items-center absolute right-full mr-3 top-1/2 -translate-y-1/2 pointer-events-none opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-200">
      <span className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-slate-800 text-white text-[11px] font-semibold tracking-wide shadow-xl border border-white/10 whitespace-nowrap">
        {label}
      </span>
      <span className="w-2 h-2 bg-slate-900 dark:bg-slate-800 border-r border-t border-white/10 rotate-45 -ml-1 shrink-0" />
    </span>
  );
}

/**
 * Floating bottom-right action stack: Back to Top, Direct Email, and WhatsApp.
 */
export default function FloatingActionStack({
  showScrollTop,
  email,
  companyName,
  accentColor,
  whatsappHref,
  waDigits,
}) {
  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-center gap-2.5 pointer-events-none">
      <AnimatePresence>
        {showScrollTop && (
          <motion.button
            key="scroll-top-btn"
            type="button"
            aria-label="Back to top"
            initial={{ opacity: 0, y: 12, scale: 0.85 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.85 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            whileHover={{ y: -2, scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="pointer-events-auto group relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white/95 dark:bg-slate-900/95 backdrop-blur-md border border-slate-200/90 dark:border-slate-700/90 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-white shadow-[0_8px_24px_-4px_rgba(15,23,42,0.2)] hover:border-slate-300 dark:hover:border-slate-600 inline-flex items-center justify-center cursor-pointer transition-colors"
          >
            <ActionTooltip label="Back to top" />
            <FiArrowUp className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
          </motion.button>
        )}
      </AnimatePresence>

      {email && (
        <motion.a
          href={`mailto:${email}`}
          aria-label={`Email ${companyName}`}
          initial={{ opacity: 0, scale: 0.85 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3, delay: 0.08 }}
          whileHover={{ scale: 1.07 }}
          whileTap={{ scale: 0.94 }}
          className="pointer-events-auto group relative w-11 h-11 sm:w-12 sm:h-12 rounded-full !text-white hover:!text-white hover:brightness-95 shadow-[0_8px_24px_-4px_rgba(15,23,42,0.28)] inline-flex items-center justify-center transition-[filter]"
          style={{ backgroundColor: accentColor }}
        >
          <ActionTooltip label={`Email · ${email}`} />
          <FiMail className="w-4 h-4 sm:w-[18px] sm:h-[18px]" />
        </motion.a>
      )}

      <motion.a
        href={whatsappHref}
        target={waDigits.length >= 10 ? '_blank' : undefined}
        rel={waDigits.length >= 10 ? 'noopener noreferrer' : undefined}
        aria-label="Chat on WhatsApp"
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3, delay: 0.14 }}
        whileHover={{ scale: 1.07 }}
        whileTap={{ scale: 0.94 }}
        className="pointer-events-auto group relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#25D366] hover:bg-[#1ebe5d] !text-white hover:!text-white shadow-[0_8px_24px_-4px_rgba(37,211,102,0.45)] inline-flex items-center justify-center transition-colors"
      >
        <ActionTooltip label="Chat on WhatsApp" />
        <motion.span
          aria-hidden="true"
          animate={{ scale: [1, 1.32], opacity: [0.35, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'easeOut' }}
          className="absolute inset-0 rounded-full bg-[#25D366] pointer-events-none"
        />
        <svg viewBox="0 0 24 24" className="relative z-10 w-5 h-5 sm:w-[22px] sm:h-[22px] fill-current" aria-hidden="true">
          <path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.5 0 .16 5.33.16 11.9c0 2.1.55 4.14 1.59 5.95L0 24l6.3-1.65a11.85 11.85 0 0 0 5.76 1.47h.01c6.56 0 11.9-5.34 11.9-11.9 0-3.18-1.24-6.17-3.45-8.44ZM12.07 21.8h-.01a9.86 9.86 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.45 4.44-9.89 9.9-9.89 2.64 0 5.12 1.03 6.99 2.9a9.82 9.82 0 0 1 2.9 7c0 5.45-4.44 9.89-9.89 9.89Zm5.42-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.76-1.66-2.06-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.07-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.48s1.07 2.88 1.22 3.08c.15.2 2.1 3.21 5.08 4.5.71.31 1.26.49 1.69.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.7.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </motion.a>
    </div>
  );
}
