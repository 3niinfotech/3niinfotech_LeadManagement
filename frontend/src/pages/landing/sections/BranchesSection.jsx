import { motion } from 'framer-motion';
import { FiArrowRight, FiClock, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';

/**
 * Band 7: Scalable Counselling Centres grid (1 to 6+ offices).
 */
export default function BranchesSection({
  branches,
  companyName,
  accentColor,
  jumpToConsultation,
  onOpenBranchesModal,
}) {
  const visibleBranches = branches.slice(0, 6);
  const gridColsClass =
    visibleBranches.length <= 1
      ? 'grid-cols-1 max-w-2xl'
      : visibleBranches.length === 2
        ? 'grid-cols-1 md:grid-cols-2'
        : visibleBranches.length === 4
          ? 'grid-cols-1 sm:grid-cols-2 xl:grid-cols-4'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3';

  return (
    <section
      id="branches"
      className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-[#090f1d]"
    >
      <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-10">
        {/* Editorial Section Header + Operating Hours & Directory CTA */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
              COUNSELLING CENTRES
            </p>
            <h2
              className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Our Counselling Centres
            </h2>
            <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Walk in to your nearest office for 1-on-1 university shortlisting, SOP editing, and verified visa file submission.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-slate-100 dark:bg-slate-800/80 text-xs font-medium text-slate-700 dark:text-slate-200">
              <FiClock className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
              <span>Mon – Sat · 9:30 AM to 6:30 PM</span>
            </span>
            {branches.length > 0 && (
              <button
                type="button"
                onClick={onOpenBranchesModal}
                className="lp-btn-outline inline-flex items-center gap-1.5 h-9 px-4 rounded-full text-xs font-semibold cursor-pointer"
              >
                <span>
                  {branches.length > 6
                    ? `All Centres (${branches.length})`
                    : `View Directory (${branches.length})`}
                </span>
                <FiArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Scalable Responsive Branch Cards */}
        {visibleBranches.length > 0 ? (
          <div className={`grid ${gridColsClass} gap-5`}>
            {visibleBranches.map((b, idx) => {
              const isPrimary = idx === 0 || b.isHeadOffice;
              const cityLine = [b.city, b.state].filter(Boolean).join(', ') || 'Advisory Centre';
              const streetLine =
                b.addressLine1 ||
                'Walk-in IELTS coaching, course shortlisting & visa submission desk.';
              const badgeLabel = isPrimary ? 'Head Office' : b.city || 'Branch Office';

              return (
                <motion.div
                  key={b.id || b.name}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                  className="group rounded-2xl bg-slate-50/75 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 transition-colors p-5 sm:p-6 flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-10 h-10 rounded-full inline-flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accentColor} 12%, transparent)`,
                            color: accentColor,
                          }}
                        >
                          <FiMapPin className="w-5 h-5" />
                        </div>
                        <div className="min-w-0">
                          <h3
                            className="text-[15px] font-bold text-slate-900 dark:text-white leading-snug truncate"
                            style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                          >
                            {b.name}
                          </h3>
                          <div className="text-xs text-slate-500 dark:text-slate-400 truncate mt-0.5">
                            {cityLine}
                          </div>
                        </div>
                      </div>

                      <span
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold shrink-0 ${
                          isPrimary ? '' : 'bg-slate-200/75 dark:bg-slate-800 text-slate-700 dark:text-slate-200'
                        }`}
                        style={
                          isPrimary
                            ? {
                                backgroundColor: `color-mix(in srgb, ${accentColor} 12%, transparent)`,
                                color: accentColor,
                              }
                            : undefined
                        }
                      >
                        {badgeLabel}
                      </span>
                    </div>

                    <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                      {streetLine}
                    </p>

                    {(b.phone || b.email) && (
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-600 dark:text-slate-300">
                        {b.phone && (
                          <span className="inline-flex items-center gap-1.5 font-medium">
                            <FiPhone className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                            <span>{b.phone}</span>
                          </span>
                        )}
                        {b.email && (
                          <span className="inline-flex items-center gap-1.5 min-w-0">
                            <FiMail className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                            <span className="truncate">{b.email}</span>
                          </span>
                        )}
                      </div>
                    )}
                  </div>

                  <div className="pt-3 border-t border-slate-200/75 dark:border-slate-800 flex items-center justify-between gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        jumpToConsultation({
                          city: b.city || b.name,
                          consultationType: 'IN_PERSON',
                        })
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition-opacity hover:opacity-85"
                      style={{
                        backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
                        color: accentColor,
                      }}
                    >
                      <span>Book Branch Visit</span>
                      <FiArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </button>

                    {b.phone ? (
                      <a
                        href={`tel:${String(b.phone).replace(/\s+/g, '')}`}
                        className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                      >
                        Call Desk
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={onOpenBranchesModal}
                        className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                      >
                        Branch Details
                      </button>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>
        ) : (
          <div className="max-w-2xl rounded-2xl bg-slate-50/75 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white">
                {companyName} Central Advisory Desk
              </h3>
              <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                Book an online video consultation or request a regional office callback.
              </p>
            </div>
            <button
              type="button"
              onClick={() => jumpToConsultation({ consultationType: 'IN_PERSON' })}
              className="lp-btn-primary inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs font-semibold cursor-pointer shrink-0 w-fit"
            >
              <span>Schedule Visit</span>
              <FiArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
