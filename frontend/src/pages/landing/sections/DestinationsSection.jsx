import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { LANDING_IMAGES } from '../landingData';
import { CountryFlagBadge } from '../components/LandingShared';

/**
 * Band 5: Split theme-header backdrop with elevated animated destination cards.
 */
export default function DestinationsSection({ accentColor, featuredDestinations, jumpToConsultation }) {
  return (
    <section
      id="destinations"
      className="relative border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-[#090f1d] overflow-hidden"
    >
      {/* Top Dark Theme Split Backdrop (keeps theme accent & lets cards overlap cleanly) */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[310px] sm:h-[340px] lg:h-[360px] pointer-events-none overflow-hidden"
        style={{
          background: `linear-gradient(135deg, #0b1328 0%, color-mix(in srgb, ${accentColor} 42%, #0b1328) 100%)`,
        }}
      >
        <div
          className="absolute -top-24 -right-24 w-96 h-96 rounded-full blur-3xl opacity-25"
          style={{ backgroundColor: accentColor }}
        />
        <div
          className="absolute -bottom-24 -left-16 w-80 h-80 rounded-full blur-3xl opacity-15"
          style={{ backgroundColor: accentColor }}
        />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 pt-12 sm:pt-16 lg:pt-20 pb-12 sm:pb-16 lg:pb-24 space-y-8 sm:space-y-10">
        {/* Editorial Header inside Top Split Band + Animated Airplane World Graphic */}
        <div className="flex items-center justify-between gap-8">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-2xl"
          >
            <p
              className="text-[11px] font-bold tracking-[0.14em] uppercase"
              style={{ color: `color-mix(in srgb, ${accentColor} 45%, #ffffff)` }}
            >
              COUNTRIES WE OFFER
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl lg:text-[34px] font-bold tracking-tight text-white leading-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Choose Your Study Destination
            </h2>
            <p className="mt-2.5 text-sm text-slate-300 leading-relaxed">
              Explore accredited global universities, intake schedules, and post-study work pathways tailored to your profile.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            whileInView={{ opacity: 0.95, y: 0, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="hidden lg:flex items-center justify-end shrink-0 pointer-events-none select-none"
          >
            <motion.img
              src={LANDING_IMAGES.planeWorld}
              alt="International flight takeoff over world map"
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="w-[240px] xl:w-[270px] h-auto object-contain drop-shadow-[0_12px_24px_rgba(0,0,0,0.28)]"
            />
          </motion.div>
        </div>

        {/* Elevated Destination Cards Overlapping Split Edge */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 xl:gap-5">
          {featuredDestinations.map((dest, idx) => (
            <motion.button
              key={dest.id || dest.name}
              type="button"
              onClick={() => jumpToConsultation({ country: dest.name, course: 'Student Visa' })}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -7 }}
              className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_14px_34px_-12px_rgba(15,23,42,0.14)] hover:shadow-[0_22px_42px_-12px_rgba(15,23,42,0.22)] hover:border-slate-300 dark:hover:border-slate-700 transition-all duration-300 overflow-hidden text-left cursor-pointer flex flex-col focus:outline-none"
            >
              <div className="relative h-44 sm:h-40 lg:h-44 overflow-hidden bg-slate-900">
                <img
                  src={dest.image}
                  alt={`${dest.name} study destination landmark`}
                  loading="lazy"
                  className={`w-full h-full object-cover ${dest.objectPosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/50 via-transparent to-transparent opacity-70 group-hover:opacity-50 transition-opacity" />
              </div>

              <div className="p-4 xl:p-5 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <CountryFlagBadge flagType={dest.flagType} code={dest.code} />
                    <h3
                      className="text-[14px] xl:text-[15px] font-bold text-slate-900 dark:text-white truncate"
                      style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                    >
                      {dest.name}
                    </h3>
                  </div>
                  <p className="mt-2.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed line-clamp-3">
                    {dest.blurb}
                  </p>
                </div>

                <span
                  className="inline-flex items-center gap-1.5 text-xs font-semibold w-fit pt-0.5"
                  style={{ color: accentColor }}
                >
                  <span>Explore {dest.name}</span>
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                </span>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
