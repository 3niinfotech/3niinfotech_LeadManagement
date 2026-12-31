import { FiArrowRight } from 'react-icons/fi';
import { COACHING_PROGRAMS, LANDING_IMAGES } from '../landingData';

/**
 * Band 2: Coaching & test preparation 3x2 grid.
 */
export default function CoachingSection({ accentColor, jumpToConsultation }) {
  return (
    <section
      id="coaching"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/80 dark:bg-[#0c1324]/75"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 lg:auto-rows-fr gap-4 sm:gap-5">
        <div
          className="group relative rounded-2xl p-5 sm:p-6 border border-slate-200/80 dark:border-slate-800 flex flex-col justify-between gap-3 overflow-hidden"
          style={{
            backgroundColor: `color-mix(in srgb, ${accentColor} 7%, transparent)`,
          }}
        >
          <div>
            <span className="text-[11px] font-bold tracking-wider uppercase" style={{ color: accentColor }}>
              COACHING WE PROVIDE
            </span>
            <h2
              className="mt-1.5 text-xl sm:text-[23px] font-bold text-slate-900 dark:text-white leading-snug tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Elite Training Programs, Tailored for You
            </h2>
            <p className="mt-2 text-xs sm:text-[13px] text-slate-600 dark:text-slate-300 leading-relaxed">
              Small classroom batches and live 1-on-1 feedback built around official exam rubrics and mock evaluations.
            </p>
          </div>
          <div className="flex items-center justify-between gap-3 pt-1">
            <button
              type="button"
              onClick={() => jumpToConsultation({ course: 'IELTS Coaching' })}
              className="lp-btn-primary w-fit inline-flex items-center gap-2 h-9 px-4 rounded-full text-xs font-semibold cursor-pointer focus:outline-none"
            >
              <span>Join Next Batch</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </button>
            <img
              src={LANDING_IMAGES.passportsTickets}
              alt="International passports and boarding passes"
              loading="lazy"
              className="w-12 h-12 sm:w-14 sm:h-14 -my-1 object-contain select-none pointer-events-none transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-2"
            />
          </div>
        </div>

        {COACHING_PROGRAMS.map((item) => {
          const Icon = item.icon;
          return (
            <div
              key={item.title}
              className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between gap-3.5 transition-colors hover:border-slate-300 dark:hover:border-slate-700"
            >
              <div>
                <div className="flex items-start justify-between gap-3 mb-3.5">
                  <div
                    className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${accentColor} 9%, transparent)`,
                      border: `1px solid color-mix(in srgb, ${accentColor} 22%, transparent)`,
                      color: accentColor,
                    }}
                  >
                    <Icon className="w-[18px] h-[18px]" />
                  </div>
                  <span className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                    {item.tag}
                  </span>
                </div>
                <h3
                  className="text-base sm:text-[17px] font-bold text-slate-900 dark:text-white"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs sm:text-[13px] text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <button
                type="button"
                onClick={() => jumpToConsultation({ course: item.courseValue })}
                className="inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer w-fit focus:outline-none"
                style={{ color: accentColor }}
              >
                <span>Book Demo Class</span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </section>
  );
}
