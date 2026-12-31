import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { VISA_GUIDES } from '../landingData';

/**
 * Band 6: Admissions & visa preparation 2x2 guide articles grid.
 */
export default function GuidesSection({ accentColor, onSelectGuide }) {
  return (
    <section
      id="guides"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0c1324]/70"
    >
      <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-10">
        <div>
          <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
            GUIDES &amp; CHECKLISTS
          </p>
          <h2
            className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Admissions &amp; Visa Preparation
          </h2>
          <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
            Essential intake timelines, sponsor audit rules, and embassy interview insights from our senior advisors.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-8 gap-y-10">
          {VISA_GUIDES.map((guide, gIdx) => (
            <motion.article
              key={guide.id}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.42, delay: gIdx * 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="group flex flex-col sm:flex-row gap-5 sm:gap-6 items-start"
            >
              {/* Left Photo with Bottom-Centered Overlapping Index Square */}
              <div className="relative w-full sm:w-[220px] xl:w-[240px] shrink-0 pb-6">
                <div className="overflow-hidden aspect-[4/3] w-full bg-slate-200 dark:bg-slate-800">
                  <img
                    src={guide.image}
                    alt={guide.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[62px] bg-white dark:bg-slate-900 border-t-[3px] px-2 py-2 text-center"
                  style={{ borderTopColor: accentColor }}
                >
                  <div
                    className="text-lg font-bold text-slate-900 dark:text-white leading-none tabular-nums"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                  >
                    {guide.num}
                  </div>
                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400 mt-1">
                    {guide.badgeSub}
                  </div>
                </div>
              </div>

              {/* Right Editorial Meta + Title + Excerpt + Action Link */}
              <div className="flex-1 min-w-0 space-y-2.5 pt-0.5">
                <div className="flex flex-wrap items-center gap-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  <span>{guide.category}</span>
                  <span className="text-slate-300 dark:text-slate-700">|</span>
                  <span>{guide.readTime}</span>
                </div>

                <h3
                  className="text-base sm:text-[18px] font-bold text-slate-900 dark:text-white leading-snug group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  <button
                    type="button"
                    onClick={() => onSelectGuide(guide)}
                    className="text-left cursor-pointer"
                  >
                    {guide.title}
                  </button>
                </h3>

                <p className="text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-2">
                  {guide.summary}
                </p>

                <button
                  type="button"
                  onClick={() => onSelectGuide(guide)}
                  className="inline-flex items-center gap-1.5 text-xs font-bold pt-0.5 cursor-pointer hover:underline"
                  style={{ color: accentColor }}
                >
                  <span>View Guide</span>
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
