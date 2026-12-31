import { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { selectUser } from '../../redux/slices/authSlice';
import { apiPost } from '../../api/apiClient';
import { organizationApi } from '../../features/master/services/organizationApi.service';
import { useCompanyRuntime } from '../../features/organization/CompanyRuntime';
import PublicSiteHeader from '../../components/layout/PublicSiteHeader';
import toastService from '../../services/toast/toast.service';
import {
  DESTINATION_CATALOG,
  DESTINATION_PRIORITY_ORDER,
  FALLBACK_DESTINATIONS,
} from './landingData';
import FloatingActionStack from './components/FloatingActionStack';
import HeroSection from './sections/HeroSection';
import CoachingSection from './sections/CoachingSection';
import ServicesSection from './sections/ServicesSection';
import WhyChooseUsSection from './sections/WhyChooseUsSection';
import DestinationsSection from './sections/DestinationsSection';
import GuidesSection from './sections/GuidesSection';
import BranchesSection from './sections/BranchesSection';
import ConsultationSection from './sections/ConsultationSection';
import FaqSection from './sections/FaqSection';
import LandingFooter from './sections/LandingFooter';
import LandingModals from './sections/LandingModals';

export default function LandingPage() {
  const { hash } = useLocation();
  const { brand, company, applyCompany } = useCompanyRuntime();
  const user = useSelector(selectUser);

  const [publicSnapshot, setPublicSnapshot] = useState(null);
  const [legalModal, setLegalModal] = useState(null);
  const [activeGuide, setActiveGuide] = useState(null);
  const [branchesModalOpen, setBranchesModalOpen] = useState(false);
  const [branchSearch, setBranchSearch] = useState('');

  const [enquiryForm, setEnquiryForm] = useState({
    name: '',
    mobile: '',
    email: '',
    interestedCountry: '',
    interestedCourse: '',
    city: '',
    preferredDate: '',
    preferredTime: '',
    consultationType: 'ONLINE',
    message: '',
  });
  const [enquirySubmitting, setEnquirySubmitting] = useState(false);
  const [bookingResult, setBookingResult] = useState(null);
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
          `Hi ${companyName}, I would like to enquire about study abroad & student visa counselling.`,
        )}`
      : '#contact';

  useEffect(() => {
    const onScroll = () => setShowScrollTop((window.scrollY || 0) > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const featuredDestinations = useMemo(() => {
    const dbStudyCountries = destinations.filter((d) => String(d.name || '').toLowerCase() !== 'india');
    const source = dbStudyCountries.length ? dbStudyCountries : FALLBACK_DESTINATIONS;

    const sorted = [...source].sort((a, b) => {
      const idxA = DESTINATION_PRIORITY_ORDER.indexOf(String(a.name || '').toLowerCase());
      const idxB = DESTINATION_PRIORITY_ORDER.indexOf(String(b.name || '').toLowerCase());
      return (idxA === -1 ? 99 : idxA) - (idxB === -1 ? 99 : idxB);
    });

    return sorted.slice(0, 5).map((d) => {
      const key = String(d.name || '').toLowerCase();
      const meta = DESTINATION_CATALOG[key] || {
        blurb: `Structured university admissions, offer tracking, and visa filing support for ${d.name}.`,
        image: '/assets/landing/dest-ireland.jpg',
        objectPosition: 'object-center',
        flagType: d.code,
      };
      return { ...d, ...meta };
    });
  }, [destinations]);

  const countrySelectOptions = useMemo(() => {
    const list = [];
    featuredDestinations.forEach((d) => {
      list.push({ value: d.name, label: d.name });
    });
    destinations.forEach((d) => {
      if (
        String(d.name || '').toLowerCase() !== 'india'
        && !list.some((item) => item.value.toLowerCase() === d.name.toLowerCase())
      ) {
        list.push({ value: d.name, label: d.name });
      }
    });
    if (enquiryForm.interestedCountry && !list.some((item) => item.value === enquiryForm.interestedCountry)) {
      list.unshift({ value: enquiryForm.interestedCountry, label: enquiryForm.interestedCountry });
    }
    return list;
  }, [destinations, featuredDestinations, enquiryForm.interestedCountry]);

  const jumpToConsultation = useCallback(({ country, course, city, consultationType } = {}) => {
    setBookingResult(null);
    setEnquiryForm((prev) => ({
      ...prev,
      ...(country ? { interestedCountry: country } : {}),
      ...(course ? { interestedCourse: course } : {}),
      ...(city ? { city } : {}),
      ...(consultationType ? { consultationType } : {}),
    }));
    const target = document.querySelector('#contact');
    if (target) target.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const refreshLiveData = useCallback(async () => {
    try {
      const data = await organizationApi.getPublicCompany();
      if (data) {
        setPublicSnapshot(data);
        if (!user?.id) applyCompany(data);
      }
    } catch {
      /* fallback cleanly to cached runtime data */
    }
  }, [applyCompany, user?.id]);

  useEffect(() => {
    document.body.classList.add('landing-responsive-body');
    return () => document.body.classList.remove('landing-responsive-body');
  }, []);

  useEffect(() => {
    document.title = `${companyName} — ${divisionTag}`;
    refreshLiveData();
    const interval = setInterval(() => {
      if (document.visibilityState === 'visible') {
        refreshLiveData();
      }
    }, 60000);
    return () => clearInterval(interval);
  }, [companyName, divisionTag, refreshLiveData]);

  useEffect(() => {
    if (featuredDestinations.length && (!enquiryForm.interestedCountry || enquiryForm.interestedCountry.toLowerCase() === 'india')) {
      setEnquiryForm((prev) => ({ ...prev, interestedCountry: featuredDestinations[0].name }));
    }
  }, [featuredDestinations, enquiryForm.interestedCountry]);

  useEffect(() => {
    if (branches.length && !enquiryForm.city) {
      const defaultCity = branches[0].city || branches[0].name;
      if (defaultCity) {
        setEnquiryForm((prev) => ({ ...prev, city: defaultCity }));
      }
    }
  }, [branches, enquiryForm.city]);

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) setTimeout(() => target.scrollIntoView({ behavior: 'smooth' }), 80);
    }
  }, [hash]);

  const handleEnquirySubmit = async (e) => {
    e.preventDefault();
    const digits = enquiryForm.mobile.replace(/\D/g, '');
    if (!enquiryForm.name.trim() || digits.length < 10 || !enquiryForm.email.trim()) {
      toastService.error('Enter your full name, 10-digit mobile, and valid email.');
      return;
    }

    setEnquirySubmitting(true);
    try {
      const hasSlotSchedule = Boolean(enquiryForm.preferredDate || enquiryForm.preferredTime);
      if (hasSlotSchedule) {
        const scheduledDate = enquiryForm.preferredDate || new Date(Date.now() + 86400000).toISOString().slice(0, 10);
        const scheduledTime = enquiryForm.preferredTime || '11:30';
        const res = await apiPost('/enquiries/public/consultation', {
          name: enquiryForm.name.trim(),
          email: enquiryForm.email.trim(),
          mobile: enquiryForm.mobile.trim(),
          preferredCountry: enquiryForm.interestedCountry || featuredDestinations[0]?.name || 'Canada',
          preferredCourse: enquiryForm.interestedCourse || null,
          preferredDate: scheduledDate,
          preferredTime: scheduledTime,
          consultationType: enquiryForm.consultationType,
          city: enquiryForm.city || null,
          message: enquiryForm.message.trim() || null,
        });
        setBookingResult({
          code: res?.data?.enquiryCode || 'BOOKED',
          scheduledAt: res?.data?.scheduledAt || `${scheduledDate} ${scheduledTime}`,
          mode: enquiryForm.consultationType,
        });
        toastService.success(res?.message || 'Consultation slot booked!');
      } else {
        const res = await apiPost('/enquiries/public/contact', {
          name: enquiryForm.name.trim(),
          email: enquiryForm.email.trim(),
          mobile: enquiryForm.mobile.trim(),
          interestedCountry: enquiryForm.interestedCountry || featuredDestinations[0]?.name || 'Canada',
          interestedCourse: enquiryForm.interestedCourse || null,
          city: enquiryForm.city || null,
          message: enquiryForm.message.trim() || null,
        });
        setBookingResult({
          code: res?.data?.enquiryCode || 'RECEIVED',
          scheduledAt: null,
          mode: null,
        });
        toastService.success(res?.message || 'Consultation request received!');
      }

      setEnquiryForm((prev) => ({
        ...prev,
        name: '',
        mobile: '',
        email: '',
        interestedCourse: '',
        preferredDate: '',
        preferredTime: '',
        message: '',
      }));
    } catch (err) {
      toastService.error(err?.response?.data?.message || 'Could not submit request. Please try again.');
    } finally {
      setEnquirySubmitting(false);
    }
  };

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
        <HeroSection
          accentColor={accentColor}
          liveStats={liveStats}
          featuredDestinations={featuredDestinations}
        />

        <CoachingSection
          accentColor={accentColor}
          jumpToConsultation={jumpToConsultation}
        />

        <ServicesSection
          accentColor={accentColor}
          jumpToConsultation={jumpToConsultation}
        />

        <WhyChooseUsSection
          accentColor={accentColor}
          jumpToConsultation={jumpToConsultation}
        />

        <DestinationsSection
          accentColor={accentColor}
          featuredDestinations={featuredDestinations}
          jumpToConsultation={jumpToConsultation}
        />

        <GuidesSection
          accentColor={accentColor}
          onSelectGuide={setActiveGuide}
        />

        <BranchesSection
          branches={branches}
          companyName={companyName}
          accentColor={accentColor}
          jumpToConsultation={jumpToConsultation}
          onOpenBranchesModal={() => setBranchesModalOpen(true)}
        />

        <ConsultationSection
          accentColor={accentColor}
          phone={brand.phone}
          email={brand.email}
          enquiryForm={enquiryForm}
          setEnquiryForm={setEnquiryForm}
          enquirySubmitting={enquirySubmitting}
          bookingResult={bookingResult}
          setBookingResult={setBookingResult}
          countrySelectOptions={countrySelectOptions}
          branches={branches}
          handleEnquirySubmit={handleEnquirySubmit}
        />

        <FaqSection accentColor={accentColor} />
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
        branchesModalOpen={branchesModalOpen}
        onCloseBranchesModal={() => setBranchesModalOpen(false)}
        branches={branches}
        branchSearch={branchSearch}
        onBranchSearchChange={setBranchSearch}
        companyName={companyName}
        legalName={brand.legalName}
        accentColor={accentColor}
        activeGuide={activeGuide}
        onCloseGuide={() => setActiveGuide(null)}
        onBookGuideReview={() => {
          setActiveGuide(null);
          jumpToConsultation({ course: 'Student Visa' });
        }}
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
