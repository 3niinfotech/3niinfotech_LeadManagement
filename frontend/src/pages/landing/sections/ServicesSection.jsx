import { FiArrowRight, FiAward, FiBriefcase } from 'react-icons/fi';
import { LANDING_IMAGES, SECONDARY_SERVICES } from '../landingData';
import { ServiceIllustrationSvg } from '../components/LandingShared';

/**
 * Band 3: Study abroad & visa filing services bento grid.
 */
export default function ServicesSection({ accentColor, jumpToConsultation }) {
  return (
    <section
      id="services"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-[#090f1d]"
    >
      <div className="max-w-[1360px] mx-auto space-y-5">
        {/* Top Row: Clean Editorial Title Left + Featured Photo Cards Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
          <div className="lg:col-span-6 flex flex-col justify-center pr-0 lg:pr-10 py-2">
            <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
              OUR SERVICES
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Study Abroad &amp; Visa Filing Services
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-[460px]">
              Structured university shortlisting, financial documentation audits, and complete embassy applications for students and families.
            </p>
          </div>

          <div className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-5">
            {/* Featured Card 1: Student Visa (Floating Surface Over Photo) */}
            <div className="group relative rounded-2xl overflow-hidden min-h-[268px] p-3.5 flex flex-col justify-end border border-slate-200/80 dark:border-slate-800 bg-slate-900">
              <img
                src={LANDING_IMAGES.visaDepartures}
                alt="International student visa departures desk"
                className="absolute inset-0 w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-slate-950/15 to-transparent" />
              <div className="relative z-10 rounded-xl bg-white dark:bg-slate-950 border border-slate-100 dark:border-slate-800 p-4 pt-5">
                <div
                  className="absolute -top-5 right-4 w-11 h-11 rounded-full text-white inline-flex items-center justify-center ring-4 ring-white dark:ring-slate-950"
                  style={{ backgroundColor: accentColor }}
                >
                  <FiAward className="w-5 h-5" />
                </div>
                <h3
                  className="text-[15px] font-bold text-slate-900 dark:text-white pr-8"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  Student Visa
                </h3>
                <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  End-to-end offer tracking, financial file review, and study permit filing.
                </p>
                <button
                  type="button"
                  onClick={() => jumpToConsultation({ course: 'Student Visa' })}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold hover:underline cursor-pointer w-fit"
                  style={{ color: accentColor }}
                >
                  <span>Book Guidance</span>
                  <FiArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Featured Card 2: Work & Post-Study (Full-Bleed Photo Card) */}
            <button
              type="button"
              onClick={() => jumpToConsultation({ course: 'Work & Post-Study Visa' })}
              className="group relative rounded-2xl overflow-hidden min-h-[268px] text-left cursor-pointer border border-slate-200/80 dark:border-slate-800 bg-slate-900"
            >
              <img
                src={LANDING_IMAGES.visaWork}
                alt="Work and post-study visa executive check-in"
                className="absolute inset-0 w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/35 to-transparent" />
              <div className="absolute top-4 right-4 w-11 h-11 rounded-full bg-slate-950/55 backdrop-blur-md border border-white/35 text-white inline-flex items-center justify-center transition-colors group-hover:bg-white/20">
                <FiBriefcase className="w-5 h-5" />
              </div>
              <div className="absolute inset-x-5 bottom-5">
                <h3
                  className="text-[17px] font-bold text-white leading-snug"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  Work &amp; Post-Study
                </h3>
                <p className="mt-1 text-xs text-slate-200/90 leading-relaxed">
                  Post-graduation work permits and employer sponsorship file review.
                </p>
                <span className="mt-2.5 inline-flex items-center gap-1.5 text-xs font-semibold text-white/95">
                  <span>Request Guidance</span>
                  <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                </span>
              </div>
            </button>
          </div>
        </div>

        {/* Bottom Row: 3 Soft Tinted Light/Dark Service Cards + 1 Accent CTA */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {SECONDARY_SERVICES.map((srv) => {
            const Icon = srv.icon;
            return (
              <button
                key={srv.key}
                type="button"
                onClick={() => jumpToConsultation({ course: srv.courseValue })}
                className="group relative rounded-2xl overflow-hidden p-5 text-left cursor-pointer border border-slate-200/90 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-slate-300 dark:hover:border-slate-700 transition-colors flex flex-col justify-between min-h-[228px]"
                style={{
                  backgroundImage: `linear-gradient(180deg, color-mix(in srgb, ${accentColor} 6%, transparent) 0%, transparent 72%)`,
                }}
              >
                <div className="relative z-10 flex items-start justify-between gap-3">
                  <div
                    className="pt-0.5 pointer-events-none opacity-25 group-hover:opacity-40 transition-opacity"
                    style={{ color: accentColor }}
                  >
                    <ServiceIllustrationSvg serviceKey={srv.key} />
                  </div>
                  <div
                    className="w-11 h-11 rounded-full inline-flex items-center justify-center shrink-0 border transition-colors"
                    style={{
                      backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
                      borderColor: `color-mix(in srgb, ${accentColor} 18%, transparent)`,
                      color: accentColor,
                    }}
                  >
                    <Icon className="w-5 h-5" />
                  </div>
                </div>
                <div className="relative z-10 pt-2">
                  <h3
                    className="text-[16px] font-bold text-slate-900 dark:text-white leading-snug"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                  >
                    {srv.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                    {srv.description}
                  </p>
                  <span
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold group-hover:underline"
                    style={{ color: accentColor }}
                  >
                    <span>Request Filing</span>
                    <FiArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </button>
            );
          })}

          {/* 4th Card: Solid Theme Accent CTA Block */}
          <div
            className="relative rounded-2xl overflow-hidden min-h-[228px] p-5 flex flex-col justify-between text-white border border-white/10"
            style={{
              background: `linear-gradient(145deg, ${accentColor} 0%, color-mix(in srgb, ${accentColor} 72%, #0b1635) 100%)`,
            }}
          >
            <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-white/10 pointer-events-none" />
            <div className="absolute -right-4 top-6 w-20 h-20 rounded-full bg-white/5 pointer-events-none" />
            <div className="relative z-10">
              <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-white/80">
                TRANSPARENT FILING
              </span>
              <h3
                className="mt-2 text-lg sm:text-[19px] font-bold leading-snug text-white"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                Get visa guidance built for high approval.
              </h3>
              <p className="mt-1.5 text-xs text-white/85 leading-relaxed">
                Complete embassy file audit, SOP editing, and mock interviews.
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpToConsultation({ course: 'Student Visa' })}
              className="lp-btn-inverted relative z-10 w-fit inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-bold cursor-pointer"
            >
              <span>Apply Now</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
