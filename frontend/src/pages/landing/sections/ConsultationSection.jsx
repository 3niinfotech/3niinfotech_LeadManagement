import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiCheck,
  FiCheckCircle,
  FiClock,
  FiGlobe,
  FiLayers,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import { LANDING_IMAGES, PROGRAM_OPTIONS, TIME_SLOT_OPTIONS } from '../landingData';
import { ConsultSelect } from '../components/LandingShared';

/**
 * Band 8: Balanced consultation booking section with borderless traveler visual and compact card form.
 */
export default function ConsultationSection({
  accentColor,
  phone,
  email,
  enquiryForm,
  setEnquiryForm,
  enquirySubmitting,
  bookingResult,
  setBookingResult,
  countrySelectOptions,
  branches,
  handleEnquirySubmit,
}) {
  return (
    <section
      id="contact"
      className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0c1324]/70"
    >
      <div className="max-w-[1240px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
        {/* Left Column (6 cols): Editorial Header + Side-by-Side Traveler Visual & Concise Advisory Details */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 lg:order-1 lg:col-span-6 space-y-6"
        >
          <div className="space-y-2.5 max-w-lg">
            <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
              FREE CONSULTATION
            </p>
            <h2
              className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-tight tracking-tight"
              style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
            >
              Speak With a Senior Visa &amp; Admissions Advisor
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Share your target intake and academic background to receive tailored university shortlists, scholarship options, and embassy visa checklists.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-12 gap-5 items-end">
            <div className="sm:col-span-5 flex justify-center sm:justify-start relative">
              <img
                src={LANDING_IMAGES.traveler}
                alt="Student preparing for study abroad journey"
                loading="lazy"
                className="h-[240px] sm:h-[268px] w-auto object-contain object-bottom select-none"
              />
            </div>

            <div className="sm:col-span-7 space-y-4 pb-1">
              <ul className="space-y-2.5 text-xs sm:text-[13px] text-slate-700 dark:text-slate-200">
                <li className="flex items-start gap-2.5">
                  <FiCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accentColor }} />
                  <span>1-on-1 university &amp; course matching</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accentColor }} />
                  <span>SOP, GIC &amp; sponsor ITR documentation audit</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <FiCheck className="w-4 h-4 shrink-0 mt-0.5" style={{ color: accentColor }} />
                  <span>Online video call or walk-in branch visit</span>
                </li>
              </ul>

              {(phone || email) && (
                <div className="pt-3 border-t border-slate-200/80 dark:border-slate-800 space-y-2 text-xs">
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-slate-800 dark:text-slate-100 font-medium">
                    {phone && (
                      <a
                        href={`tel:${String(phone).replace(/\s+/g, '')}`}
                        className="inline-flex items-center gap-1.5 hover:underline"
                      >
                        <FiPhone className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                        <span>{phone}</span>
                      </a>
                    )}
                    {email && (
                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center gap-1.5 hover:underline break-all sm:break-normal"
                      >
                        <FiMail className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                        <span>{email}</span>
                      </a>
                    )}
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-slate-500 dark:text-slate-400">
                    <FiClock className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                    <span>Monday – Saturday · 9:30 AM to 6:30 PM</span>
                  </div>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Right Column (6 cols): Compact Elevated Consultation Form */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.48, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
          className="order-1 lg:order-2 lg:col-span-6 flex justify-center lg:justify-end"
        >
          <div className="w-full max-w-[590px] rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/85 dark:border-slate-800 shadow-[0_18px_46px_-22px_rgba(15,23,42,0.14)] overflow-hidden">
            <div className="px-5 sm:px-6 py-4 bg-slate-50/75 dark:bg-slate-800/35 border-b border-slate-100 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2">
              <div>
                <h3
                  className="text-base sm:text-lg font-bold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  Book Your Session
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                  Request a quick callback or pick a preferred slot.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-700 text-[11px] font-medium text-slate-600 dark:text-slate-300">
                <FiClock className="w-3 h-3 shrink-0" style={{ color: accentColor }} />
                <span>Free Advisory</span>
              </span>
            </div>

            <div className="p-5 sm:p-6">
              {bookingResult ? (
                <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200/70 dark:border-emerald-800/60 text-center space-y-2.5">
                  <FiCheckCircle className="w-9 h-9 text-emerald-600 dark:text-emerald-400 mx-auto" />
                  <p className="text-base font-bold text-slate-900 dark:text-white">
                    {bookingResult.scheduledAt ? 'Consultation Slot Confirmed' : 'Callback Request Received'}
                  </p>
                  <p className="text-xs font-mono font-semibold text-emerald-700 dark:text-emerald-300">
                    Reference ID: {bookingResult.code}
                  </p>
                  {bookingResult.scheduledAt && (
                    <p className="text-xs text-slate-600 dark:text-slate-300">
                      {new Date(bookingResult.scheduledAt).toLocaleString([], {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit',
                      })}{' '}
                      · {bookingResult.mode === 'ONLINE' ? 'Online Video Call' : 'In-Person Branch Visit'}
                    </p>
                  )}
                  <button
                    type="button"
                    onClick={() => setBookingResult(null)}
                    className="inline-block text-xs font-semibold underline cursor-pointer pt-1 focus:outline-none"
                    style={{ color: accentColor }}
                  >
                    Submit another request
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="space-y-3.5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="consult-name" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Full Name *
                      </label>
                      <input
                        id="consult-name"
                        type="text"
                        required
                        placeholder="Your full name"
                        value={enquiryForm.name}
                        onChange={(e) => setEnquiryForm((f) => ({ ...f, name: e.target.value }))}
                        className="w-full h-10 px-3.5 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                    <div>
                      <label htmlFor="consult-mobile" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Mobile *
                      </label>
                      <input
                        id="consult-mobile"
                        type="tel"
                        required
                        placeholder="10-digit mobile number"
                        value={enquiryForm.mobile}
                        onChange={(e) => setEnquiryForm((f) => ({ ...f, mobile: e.target.value }))}
                        className="w-full h-10 px-3.5 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="consult-email" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Email *
                      </label>
                      <input
                        id="consult-email"
                        type="email"
                        required
                        placeholder="you@example.com"
                        value={enquiryForm.email}
                        onChange={(e) => setEnquiryForm((f) => ({ ...f, email: e.target.value }))}
                        className="w-full h-10 px-3.5 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Destination
                      </span>
                      {countrySelectOptions.length > 0 ? (
                        <ConsultSelect
                          ariaLabel="Study Destination"
                          icon={FiGlobe}
                          accentColor={accentColor}
                          placeholder="Select country"
                          value={enquiryForm.interestedCountry}
                          onChange={(val) => setEnquiryForm((f) => ({ ...f, interestedCountry: val }))}
                          options={countrySelectOptions}
                        />
                      ) : (
                        <input
                          type="text"
                          placeholder="e.g. Canada"
                          value={enquiryForm.interestedCountry}
                          onChange={(e) => setEnquiryForm((f) => ({ ...f, interestedCountry: e.target.value }))}
                          className="w-full h-10 px-3.5 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Branch
                      </span>
                      {branches.length > 0 ? (
                        <ConsultSelect
                          ariaLabel="Counselling Branch"
                          icon={FiMapPin}
                          accentColor={accentColor}
                          placeholder="Nearest branch"
                          value={enquiryForm.city}
                          onChange={(val) => setEnquiryForm((f) => ({ ...f, city: val }))}
                          options={branches.map((b) => ({
                            value: b.city || b.name,
                            label: b.name,
                          }))}
                        />
                      ) : (
                        <input
                          type="text"
                          placeholder="City / Branch"
                          value={enquiryForm.city}
                          onChange={(e) => setEnquiryForm((f) => ({ ...f, city: e.target.value }))}
                          className="w-full h-10 px-3.5 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                        />
                      )}
                    </div>

                    <div>
                      <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Service
                      </span>
                      <ConsultSelect
                        ariaLabel="Program or Visa Service"
                        icon={FiLayers}
                        accentColor={accentColor}
                        placeholder="Select service"
                        value={enquiryForm.interestedCourse}
                        onChange={(val) => setEnquiryForm((f) => ({ ...f, interestedCourse: val }))}
                        options={PROGRAM_OPTIONS}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label htmlFor="consult-date" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Preferred Date
                      </label>
                      <input
                        id="consult-date"
                        type="date"
                        min={new Date().toISOString().slice(0, 10)}
                        value={enquiryForm.preferredDate}
                        onChange={(e) => setEnquiryForm((f) => ({ ...f, preferredDate: e.target.value }))}
                        className="w-full h-10 px-3.5 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors"
                      />
                    </div>

                    <div>
                      <span className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        Time Slot
                      </span>
                      <ConsultSelect
                        ariaLabel="Preferred Time Slot"
                        icon={FiClock}
                        accentColor={accentColor}
                        placeholder="Anytime"
                        value={enquiryForm.preferredTime}
                        onChange={(val) => setEnquiryForm((f) => ({ ...f, preferredTime: val }))}
                        options={TIME_SLOT_OPTIONS}
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="consult-notes" className="block text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                      Notes (Optional)
                    </label>
                    <textarea
                      id="consult-notes"
                      rows={2}
                      placeholder="Preferred intake or questions..."
                      value={enquiryForm.message}
                      onChange={(e) => setEnquiryForm((f) => ({ ...f, message: e.target.value }))}
                      className="w-full p-3 rounded-xl text-xs bg-slate-50/75 dark:bg-slate-800/75 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:bg-white dark:focus:bg-slate-800 focus:outline-none focus:border-blue-500 transition-colors resize-none"
                    />
                  </div>

                  <div className="pt-1 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      disabled={enquirySubmitting}
                      className="lp-btn-primary w-fit px-7 h-10 rounded-full text-xs sm:text-[13px] font-semibold inline-flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer focus:outline-none"
                    >
                      <span>{enquirySubmitting ? 'Submitting...' : 'Book Consultation'}</span>
                      <FiArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <span className="text-[11px] text-slate-400 dark:text-slate-500">
                      100% free · No obligation
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
