import { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { motion } from 'framer-motion';
import {
  FiArrowRight,
  FiCheck,
  FiCompass,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiMapPin,
} from 'react-icons/fi';
import { selectUser } from '../../redux/slices/authSlice';
import { organizationApi } from '../../features/master/services/organizationApi.service';
import { useCompanyRuntime } from '../../features/organization/CompanyRuntime';
import PublicSiteHeader from '../../components/layout/PublicSiteHeader';
import FloatingActionStack from './components/FloatingActionStack';
import LandingFooter from './sections/LandingFooter';
import LandingModals from './sections/LandingModals';
import { LANDING_IMAGES, WHY_CHOOSE_FEATURES } from './landingData';

const JOURNEY_STEPS = [
  {
    step: '01',
    title: 'Profile & Course Match',
    description: 'Assess academic records, budget, and preferred intake to shortlist accredited global universities.',
    icon: FiCompass,
  },
  {
    step: '02',
    title: 'Test Prep & SOP Review',
    description: 'Targeted IELTS, PTE, or TOEFL training paired with tailored Statement of Purpose editing.',
    icon: FiFileText,
  },
  {
    step: '03',
    title: 'Offer & Finance Audit',
    description: 'Track university offers, tuition deposits, GIC/blocked accounts, and sponsor ITR files.',
    icon: FiLayers,
  },
  {
    step: '04',
    title: 'Embassy Filing & Arrival',
    description: 'Structured visa submission, mock interview rounds, biometrics, and pre-departure care.',
    icon: FiGlobe,
  },
];

export default function AboutPage() {
  const { brand, company, applyCompany } = useCompanyRuntime();
  const user = useSelector(selectUser);

  const [publicSnapshot, setPublicSnapshot] = useState(null);
  const [legalModal, setLegalModal] = useState(null);
  const [showScrollTop, setShowScrollTop] = useState(false);

  const liveData = publicSnapshot || company || {};
  const branches = useMemo(
    () => (Array.isArray(liveData.branches) ? liveData.branches : brand.branches || []),
    [liveData.branches, brand.branches],
  );
  const destinations = useMemo(
    () => (Array.isArray(liveData.destinations) ? liveData.destinations : []),
    [liveData.destinations],
  );
  const liveStats = liveData.liveStats || {
    branchesCount: branches.length,
    countriesCount: destinations.length,
    coursesCount: 0,
    partnersCount: 0,
  };

  const accentColor = brand.settings?.primaryColour || '#2563eb';
  const companyName = brand.name && brand.name !== 'CRM' ? brand.name : '3ni InfoTech';
  const divisionTag = brand.portalSubtitle || brand.divisionTag || 'Overseas Education & Visa Consultancy';

  const rawWaDigits = String(brand.phone || '').replace(/[^\d]/g, '');
  const waDigits = rawWaDigits.length === 10 ? `91${rawWaDigits}` : rawWaDigits;
  const whatsappHref =
    waDigits.length >= 10
      ? `https://wa.me/${waDigits}?text=${encodeURIComponent(
          `Hi ${companyName}, I would like to learn more about study abroad & visa counselling.`,
        )}`
      : '/#contact';

  useEffect(() => {
    window.scrollTo({ top: 0 });
    document.body.classList.add('landing-responsive-body');
    document.title = `About Us — ${companyName}`;
    return () => document.body.classList.remove('landing-responsive-body');
  }, [companyName]);

  useEffect(() => {
    let active = true;
    organizationApi
      .getPublicCompany()
      .then((data) => {
        if (active && data) {
          setPublicSnapshot(data);
          if (!user?.id) applyCompany(data);
        }
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, [applyCompany, user?.id]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop((window.scrollY || 0) > 320);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const year = new Date().getFullYear();

  return (
    <div
      className="min-h-screen flex flex-col overflow-x-clip bg-white text-slate-900 dark:bg-[#090f1d] dark:text-slate-100 transition-colors"
      style={{
        '--lp-accent': accentColor,
        fontFamily: "'Inter', system-ui, -apple-system, sans-serif",
      }}
    >
      <PublicSiteHeader />

      <main className="flex-1">
        {/* ── Band 1: Clean Editorial About Hero ── */}
        <section className="py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-10 bg-white dark:bg-[#090f1d]">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 space-y-5"
            >
              <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
                ABOUT {companyName.toUpperCase()}
              </p>
              <h1
                className="text-3xl sm:text-[40px] lg:text-[44px] font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12]"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                Transparent Guidance for{' '}
                <span style={{ color: accentColor }}>Global Education</span>
              </h1>
              <p className="text-sm sm:text-base text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl">
                {companyName} combines accredited university shortlisting, classroom &amp; online test preparation, and senior-verified student visa filing into one accountable workflow for students and families.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <Link
                  to="/#contact"
                  className="lp-btn-primary inline-flex items-center gap-2 h-10 sm:h-11 px-6 rounded-full text-xs sm:text-sm font-semibold"
                >
                  <span>Book Free Counselling</span>
                  <FiArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/#branches"
                  className="lp-btn-outline inline-flex items-center gap-1.5 h-10 sm:h-11 px-5 rounded-full text-xs sm:text-sm font-semibold"
                >
                  <span>Counselling Centres</span>
                  <FiMapPin className="w-4 h-4" />
                </Link>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 sm:gap-6 pt-5 border-t border-slate-200/80 dark:border-slate-800">
                <div>
                  <div
                    className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                  >
                    {liveStats.countriesCount}+
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Destinations</div>
                </div>
                <div>
                  <div
                    className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                  >
                    {liveStats.coursesCount}+
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Programs</div>
                </div>
                <div>
                  <div
                    className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                  >
                    {liveStats.partnersCount}+
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">University Partners</div>
                </div>
                <div>
                  <div
                    className="text-2xl font-bold text-slate-900 dark:text-white tabular-nums"
                    style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                  >
                    {liveStats.branchesCount}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Branches</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6"
            >
              <div className="relative rounded-2xl overflow-hidden aspect-[4/3] sm:aspect-[16/11] bg-slate-100 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800">
                <img
                  src={LANDING_IMAGES.heroCampus}
                  alt="International university campus courtyard"
                  className="w-full h-full object-cover object-center"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent" />
                <div className="absolute inset-x-4 bottom-4 rounded-xl bg-white/95 dark:bg-slate-950/95 backdrop-blur-md px-4 py-3 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-bold text-slate-900 dark:text-white">
                      {companyName}
                    </div>
                    <div className="text-[11px] text-slate-500 dark:text-slate-400">
                      {divisionTag}
                    </div>
                  </div>
                  <Link
                    to="/#contact"
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold !text-white hover:!text-white shrink-0"
                    style={{ backgroundColor: accentColor }}
                  >
                    <span>Book Appointment</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── Band 2: 4-Stage Student Advisory Workflow ── */}
        <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0c1324]/70">
          <div className="max-w-[1360px] mx-auto space-y-8 sm:space-y-10">
            <div className="max-w-2xl">
              <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
                HOW WE WORK
              </p>
              <h2
                className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                From Shortlisting to Boarding
              </h2>
              <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                Every student file follows a documented milestone path monitored live in our admissions and visa portal.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {JOURNEY_STEPS.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <motion.div
                    key={item.step}
                    initial={{ opacity: 0, y: 18 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.15 }}
                    transition={{ duration: 0.4, delay: idx * 0.06, ease: [0.22, 1, 0.36, 1] }}
                    className="rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 sm:p-6 flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div
                        className="w-10 h-10 rounded-xl inline-flex items-center justify-center shrink-0"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
                          color: accentColor,
                        }}
                      >
                        <Icon className="w-5 h-5" />
                      </div>
                      <span
                        className="text-xs font-mono font-bold px-2.5 py-1 rounded-full"
                        style={{
                          backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
                          color: accentColor,
                        }}
                      >
                        {item.step}
                      </span>
                    </div>
                    <div>
                      <h3
                        className="text-base font-bold text-slate-900 dark:text-white"
                        style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                      >
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ── Band 3: Advisory Standards & Visual ── */}
        <section className="py-12 sm:py-16 lg:py-24 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-white dark:bg-[#090f1d]">
          <div className="max-w-[1360px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex justify-center lg:justify-start">
              <img
                src={LANDING_IMAGES.whyUsTravelers}
                alt="Student preparing documents and passport for departure"
                loading="lazy"
                className="w-full max-w-[300px] sm:max-w-[360px] lg:max-w-[400px] h-auto object-contain select-none"
              />
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div>
                <p className="text-[11px] font-bold tracking-widest uppercase" style={{ color: accentColor }}>
                  OUR COMMITMENT
                </p>
                <h2
                  className="mt-2 text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight"
                  style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                >
                  Built Around Accuracy &amp; Clarity
                </h2>
                <p className="mt-2.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed max-w-2xl">
                  From gap-year justification and GIC verification to embassy interviews, every submission is double-checked by experienced counsellors.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {WHY_CHOOSE_FEATURES.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.key}
                      className="rounded-2xl bg-slate-50/75 dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-5 space-y-2.5"
                    >
                      <div className="flex items-center gap-3">
                        <div
                          className="w-9 h-9 rounded-full inline-flex items-center justify-center shrink-0"
                          style={{
                            backgroundColor: `color-mix(in srgb, ${accentColor} 11%, transparent)`,
                            color: accentColor,
                          }}
                        >
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3
                          className="text-sm sm:text-[15px] font-bold text-slate-900 dark:text-white"
                          style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
                        >
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                      <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 flex items-center gap-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200">
                        <FiCheck className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                        <span>{item.highlight}</span>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ── Band 4: Clean Theme-Matched CTA Banner ── */}
        <section className="py-12 sm:py-16 px-4 sm:px-6 lg:px-10 border-t border-slate-100 dark:border-slate-800/80 bg-slate-50/70 dark:bg-[#0c1324]/70">
          <div
            className="max-w-[1360px] mx-auto rounded-3xl p-7 sm:p-10 lg:p-12 text-white flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative overflow-hidden"
            style={{
              background: `linear-gradient(135deg, #0b1328 0%, color-mix(in srgb, ${accentColor} 55%, #0b1328) 100%)`,
            }}
          >
            <div className="space-y-2 max-w-xl relative z-10">
              <p className="text-[11px] font-bold tracking-widest uppercase text-white/75">
                START YOUR APPLICATION
              </p>
              <h2
                className="text-2xl sm:text-3xl font-bold text-white leading-tight"
                style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
              >
                Ready to plan your next study intake?
              </h2>
              <p className="text-xs sm:text-sm text-slate-200/90 leading-relaxed">
                Meet our admissions &amp; visa team online or at any {companyName} branch, or explore partnership opportunities.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3 relative z-10 shrink-0">
              <Link
                to="/#contact"
                className="lp-btn-inverted inline-flex items-center gap-2 h-11 px-6 rounded-full text-xs sm:text-sm font-bold"
              >
                <span>Schedule Appointment</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
              <Link
                to="/#branches"
                className="inline-flex items-center gap-1.5 h-11 px-5 rounded-full text-xs sm:text-sm font-semibold border border-white/30 bg-white/10 !text-white hover:!text-white hover:bg-white/20 transition-colors"
              >
                <span>Explore Centres</span>
                <FiMapPin className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter
        brand={brand}
        companyName={companyName}
        divisionTag={divisionTag}
        accentColor={accentColor}
        liveData={liveData}
        liveStats={liveStats}
        year={year}
        onOpenLegal={setLegalModal}
      />

      <LandingModals
        branchesModalOpen={false}
        onCloseBranchesModal={() => {}}
        branches={branches}
        branchSearch=""
        onBranchSearchChange={() => {}}
        destinationsModalOpen={false}
        onCloseDestinationsModal={() => {}}
        companyName={companyName}
        legalName={brand.legalName}
        accentColor={accentColor}
        activeGuide={null}
        onCloseGuide={() => {}}
        onBookGuideReview={() => {}}
        legalModal={legalModal}
        onCloseLegal={() => setLegalModal(null)}
      />

      <FloatingActionStack
        showScrollTop={showScrollTop}
        email={brand.email}
        companyName={companyName}
        accentColor={accentColor}
        whatsappHref={whatsappHref}
        waDigits={waDigits}
      />
    </div>
  );
}
