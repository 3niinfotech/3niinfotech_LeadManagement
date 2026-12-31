import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';
import { ROUTES } from '../../../config/routes';
import { LANDING_IMAGES } from '../landingData';
import { CountryFlagBadge } from '../components/LandingShared';

/**
 * Band 1: Clean overseas education & visa hero banner.
 */
export default function HeroSection({ accentColor, liveStats, featuredDestinations }) {
  return (
    <section
      id="home"
      className="py-10 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-white dark:bg-[#090f1d]"
    >
      <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-6 space-y-5 sm:space-y-6">
          <h1
            className="text-[28px] sm:text-[42px] lg:text-[48px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
          >
            Study Abroad Admissions &amp;{' '}
            <span style={{ color: accentColor }}>Student Visas</span>
          </h1>

          <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-lg">
            Course shortlisting, IELTS &amp; PTE preparation, and accurate embassy visa filing with dedicated counsellors.
          </p>

          <div className="flex flex-wrap items-center gap-2.5 sm:gap-3">
            <a
              href="#contact"
              className="lp-btn-primary inline-flex items-center gap-2 h-10 sm:h-11 px-5 sm:px-6 rounded-full text-xs sm:text-sm font-semibold"
            >
              <span>Book Appointment</span>
              <FiArrowRight className="w-4 h-4" />
            </a>
            <Link
              to={ROUTES.ABOUT}
              className="lp-btn-outline inline-flex items-center gap-1.5 h-10 sm:h-11 px-4 sm:px-5 rounded-full text-xs sm:text-sm font-semibold"
            >
              <span>About Us</span>
              <FiArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-4 sm:pt-5 border-t border-slate-200/80 dark:border-slate-800 max-w-sm">
            <div>
              <div
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                {liveStats.countriesCount}+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">Destinations</div>
            </div>
            <div>
              <div
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                {liveStats.coursesCount}+
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">Programs</div>
            </div>
            <div>
              <div
                className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                {liveStats.branchesCount}
              </div>
              <div className="text-[11px] sm:text-xs text-slate-500 dark:text-slate-400 mt-0.5">Centres</div>
            </div>
          </div>
        </div>

        {/* Right Visual: Clean University Campus Image + Subtle Destinations Bar */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-6"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-slate-100 dark:bg-slate-900">
            <img
              src={LANDING_IMAGES.heroCampus}
              alt="International university campus courtyard"
              className="w-full h-full object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />

            <div className="absolute inset-x-2.5 bottom-2.5 sm:inset-x-4 sm:bottom-4 rounded-xl bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-3 py-2.5 sm:px-4 sm:py-3 flex items-center justify-between gap-2.5 sm:gap-3">
              <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                <div className="flex items-center -space-x-1.5 shrink-0">
                  {featuredDestinations.slice(0, 5).map((d) => (
                    <div key={d.id || d.name} title={d.name}>
                      <CountryFlagBadge flagType={d.flagType} code={d.code} />
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <div className="text-[11px] sm:text-xs font-bold text-slate-900 dark:text-white truncate">
                    Top Study Destinations
                  </div>
                  <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 truncate">
                    Sep &amp; Jan Intakes Open
                  </div>
                </div>
              </div>
              <a
                href="#destinations"
                className="w-8 h-8 sm:w-9 sm:h-9 rounded-full !text-white hover:!text-white inline-flex items-center justify-center shrink-0 transition-transform hover:scale-105 hover:brightness-95"
                style={{ backgroundColor: accentColor }}
                aria-label="Explore study destinations"
              >
                <FiArrowRight className="w-4 h-4" />
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
