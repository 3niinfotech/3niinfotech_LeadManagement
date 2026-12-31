import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight, FiCheck } from 'react-icons/fi';
import { ROUTES } from '../../../config/routes';
import { LANDING_IMAGES, WHY_CHOOSE_FEATURES } from '../landingData';

/**
 * Band 4: Why Choose Us 2x2 value cards + seamless cutout photo.
 */
export default function WhyChooseUsSection({ accentColor, jumpToConsultation }) {
  return (
    <section
      id="why-us"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0c1324]/70"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        {/* Left Column (7 cols): Editorial Header + Structured Borderless Cards */}
        <div className="lg:col-span-7 space-y-6">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
              WHY CHOOSE US
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Trusted Guidance From Shortlist to Boarding
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
              Senior counsellor file reviews, documented embassy checklists, and live application tracking at every step.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {WHY_CHOOSE_FEATURES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.key}
                  className="rounded-2xl bg-white dark:bg-slate-900 p-5 flex flex-col justify-between gap-3.5"
                >
                  <div className="space-y-2.5">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${accentColor} 11%, transparent)`,
                          color: accentColor,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <h3
                        className="text-[15px] font-bold text-slate-900 dark:text-white leading-snug"
                        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                      >
                        {item.title}
                      </h3>
                    </div>
                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <div className="pt-2.5 border-t border-slate-100 dark:border-slate-800/80 flex items-center gap-1.5 text-xs font-medium text-slate-700 dark:text-slate-200">
                    <FiCheck className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                    <span>{item.highlight}</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => jumpToConsultation({ course: 'Student Visa' })}
              className="lp-btn-primary inline-flex items-center gap-2 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold cursor-pointer focus:outline-none"
            >
              <span>Book Appointment</span>
              <FiArrowRight className="w-4 h-4" />
            </button>
            <Link
              to={ROUTES.ABOUT}
              className="lp-btn-outline inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-xs sm:text-sm font-semibold"
            >
              <span>About Us</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>

        {/* Right Column (5 cols): Seamless Borderless Framed Student Traveler Visual */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-5 flex items-center justify-center lg:justify-end"
        >
          <img
            src={LANDING_IMAGES.whyUsTravelers}
            alt="Smiling student holding passport ready for international flight"
            loading="lazy"
            className="w-full max-w-[290px] sm:max-w-[360px] lg:max-w-[400px] xl:max-w-[430px] h-auto object-contain select-none"
          />
        </motion.div>
      </div>
    </section>
  );
}
