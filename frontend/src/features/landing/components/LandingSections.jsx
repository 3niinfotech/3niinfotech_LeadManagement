import { useState } from 'react';
import { apiPost } from '../../../api/apiClient';
import toastService from '../../../services/toast/toast.service';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import ReactCountryFlag from 'react-country-flag';
import {
  FiArrowRight,
  FiBarChart2,
  FiBookOpen,
  FiBriefcase,
  FiCalendar,
  FiCheck,
  FiClipboard,
  FiDollarSign,
  FiFileText,
  FiGlobe,
  FiGrid,
  FiLayers,
  FiLock,
  FiMessageSquare,
  FiShield,
  FiTarget,
  FiUserCheck,
  FiUserPlus,
  FiUsers,
  FiSend,
  FiMapPin,
  FiPhone,
  FiMail,
  FiClock,
} from 'react-icons/fi';
import {
  LANDING_ANALYTICS_METRICS,
  LANDING_BRAND,
  LANDING_CRM_WORKFLOW,
  LANDING_DESTINATIONS,
  LANDING_FOOTER_COLUMNS,
  LANDING_JOURNEY_STEPS,
  LANDING_LOGIN,
  LANDING_SECURITY_ITEMS,
  LANDING_VALUE_ITEMS,
  LANDING_WORKSPACES,
} from '../../../config/landing.config';
import { ROUTES } from '../../../config/routes';
import { useCompanyBrand } from '../../organization/CompanyRuntime';
import { pageEase } from '../../../theme/pageMotion';

const ICONS = {
  leads: FiTarget,
  counselling: FiMessageSquare,
  students: FiUsers,
  applications: FiFileText,
  visa: FiGlobe,
  academic: FiBookOpen,
  attendance: FiUserCheck,
  fees: FiDollarSign,
  documents: FiClipboard,
  followups: FiCalendar,
  reports: FiBarChart2,
  communication: FiMessageSquare,
};

const WORKSPACE_ICONS = {
  student: FiBookOpen,
  counsellor: FiBriefcase,
  faculty: FiUserCheck,
  institute: FiLayers,
  crm: FiShield,
};

function Reveal({ children, className = '' }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.4, ease: pageEase }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function BrowserFrame({ title, children }) {
  return (
    <div className="landing-browser">
      <div className="landing-product-shell__chrome">
        <span className="landing-product-shell__dot" />
        <span className="landing-product-shell__dot" />
        <span className="landing-product-shell__dot" />
        <span className="landing-product-shell__url">{title}</span>
      </div>
      <div className="landing-browser__body">{children}</div>
    </div>
  );
}

export function LandingStudentPortal() {
  const benefits = [
    'Track university applications & visa status',
    'View class schedule, attendance & assignments',
    'Download documents, receipts & fee statements',
    'Book counselling and follow your journey',
  ];

  return (
    <section id="for-students" className="landing-section landing-student-portal" aria-labelledby="student-portal-title">
      <div className="landing-container">
        <Reveal>
          <div className="landing-student-portal__card">
            <div className="landing-student-portal__content">
              <span className="landing-eyebrow">Student portal</span>
              <h2 id="student-portal-title" className="landing-h2">Your Study Abroad Journey, One Login Away</h2>
              <p className="landing-lead">
                Sign in to access applications, batch timetable, course documents, and visa milestones. Prospective students can submit an enquiry below.
              </p>
              <ul className="landing-student-portal__list">
                {benefits.map((item) => (
                  <li key={item}><FiCheck size={14} aria-hidden />{item}</li>
                ))}
              </ul>
              <div className="landing-student-portal__actions">
                <Link to={ROUTES.LOGIN_STUDENT} className="landing-btn landing-btn--primary">
                  Student Login
                  <FiArrowRight size={15} />
                </Link>
                <a href="#contact" className="landing-btn landing-btn--student">
                  <FiSend size={15} />
                  Enquire for Admission
                </a>
              </div>
            </div>
            <div className="landing-student-portal__visual" aria-hidden>
              <div className="landing-student-portal__mock">
                <div className="landing-student-portal__mock-row">
                  <strong>Application</strong>
                  <span className="landing-mock-badge landing-mock-badge--amber">In review</span>
                </div>
                <div className="landing-student-portal__mock-row">
                  <strong>IELTS Batch · Morning</strong>
                  <span className="landing-mock-badge landing-mock-badge--green">Present</span>
                </div>
                <div className="landing-student-portal__mock-row">
                  <strong>Visa documents</strong>
                  <span className="landing-mock-badge landing-mock-badge--blue">3 uploaded</span>
                </div>
                <div className="landing-student-portal__mock-row">
                  <strong>Fee receipt</strong>
                  <span className="landing-mock-badge landing-mock-badge--slate">Paid</span>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingWorkspaces() {
  return (
    <section id="workspaces" className="landing-section landing-section--soft" aria-labelledby="workspaces-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Portal access</span>
          <h2 id="workspaces-title" className="landing-h2">Sign In to Your Workspace</h2>
          <p className="landing-lead">Go directly to your portal — no extra steps. Staff, agents, faculty and students each have a dedicated login.</p>
        </Reveal>
        <div className="landing-workspace-grid" style={{ marginTop: '1.75rem' }}>
          {LANDING_WORKSPACES.map((card) => {
            const Icon = WORKSPACE_ICONS[card.id] || FiGrid;
            return (
              <article
                key={card.id}
                className={`landing-workspace-card landing-workspace-card--${card.accent} landing-workspace-card--static`}
              >
                <div className="landing-workspace-card__head">
                  <span className="landing-workspace-card__icon"><Icon size={18} /></span>
                </div>
                <h3 className="landing-workspace-card__title">{card.title}</h3>
                <p className="landing-workspace-card__desc">{card.description}</p>
                <div className="landing-workspace-card__actions">
                  <Link to={card.href} className="landing-workspace-card__cta">
                    {card.cta}
                    <FiArrowRight size={14} aria-hidden />
                  </Link>
                  {card.secondaryCta && card.secondaryHref && (
                    <Link to={card.secondaryHref} className="landing-workspace-card__cta landing-workspace-card__cta--secondary">
                      {card.secondaryCta}
                    </Link>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LandingValueGrid() {
  return (
    <section id="solutions" className="landing-section" aria-labelledby="value-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Platform coverage</span>
          <h2 id="value-title" className="landing-h2">Everything Connected. Nothing Scattered.</h2>
          <p className="landing-lead">Lead management, counselling, academics, applications, visa, finance and communication — unified in one ERP.</p>
        </Reveal>
        <div className="landing-value-grid" style={{ marginTop: '1.75rem' }}>
          {LANDING_VALUE_ITEMS.map((item) => {
            const Icon = ICONS[item.id] || FiGrid;
            return (
              <article key={item.id} className="landing-value-item">
                <Icon size={16} className="landing-value-item__icon" aria-hidden />
                <h3>{item.label}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export function LandingJourney() {
  return (
    <section className="landing-section landing-section--soft" aria-labelledby="journey-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Lifecycle</span>
          <h2 id="journey-title" className="landing-h2">From First Enquiry to Final Success</h2>
          <p className="landing-lead">Every stage updates the same master student record — history is never lost.</p>
        </Reveal>
        <div className="landing-timeline" style={{ marginTop: '1.75rem' }} role="list">
          {LANDING_JOURNEY_STEPS.map((step) => (
            <div key={step} className="landing-timeline__step" role="listitem">
              <div className="landing-timeline__box">{step}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingWorkflow() {
  return (
    <section id="platform" className="landing-section" aria-labelledby="workflow-title">
      <div className="landing-container landing-split">
        <Reveal>
          <span className="landing-eyebrow">CRM workflow</span>
          <h2 id="workflow-title" className="landing-h2">How Your Team Works Inside the Platform</h2>
          <p className="landing-lead">From inbound enquiry to visa filing — assignments, follow-ups and conversions stay traceable.</p>
        </Reveal>
        <Reveal>
          <div className="landing-workflow">
            {LANDING_CRM_WORKFLOW.map((step, i) => (
              <div key={step} className="landing-workflow__row">
                <span className="landing-workflow__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="landing-workflow__label">{step}</span>
                <span className="landing-workflow__status">{i < 3 ? 'Active' : 'Track'}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingProductShowcase() {
  return (
    <section className="landing-section landing-section--soft" aria-labelledby="preview-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Product preview</span>
          <h2 id="preview-title" className="landing-h2">Inside the Platform</h2>
          <p className="landing-lead">Real application surfaces — dashboards, pipelines and student profiles your team uses every day.</p>
        </Reveal>
        <div className="landing-showcase-grid" style={{ marginTop: '1.75rem' }}>
          <BrowserFrame title="app / admin / dashboard">
            <div className="landing-browser__sidebar">
              <div className="landing-browser__nav-rail">
                <div className="landing-browser__nav-item landing-browser__nav-item--active" />
                <div className="landing-browser__nav-item" />
                <div className="landing-browser__nav-item" />
                <div className="landing-browser__nav-item" />
              </div>
              <div className="landing-browser__main">
                <div className="landing-stat-row">
                  <div className="landing-stat-cell"><span>Enquiries</span><strong>—</strong></div>
                  <div className="landing-stat-cell"><span>Students</span><strong>—</strong></div>
                  <div className="landing-stat-cell"><span>Applications</span><strong>—</strong></div>
                </div>
                <div className="landing-mock-chart" style={{ height: '4.5rem' }}>
                  <span style={{ height: '40%' }} /><span /><span /><span /><span /><span />
                </div>
              </div>
            </div>
          </BrowserFrame>
          <BrowserFrame title="app / students / profile">
            <div className="landing-mock-pipeline">
              <div className="landing-mock-row"><strong>Student profile</strong><span className="landing-mock-badge landing-mock-badge--blue">Active</span></div>
              <div className="landing-mock-row"><strong>Application · University of Leeds</strong><span className="landing-mock-badge landing-mock-badge--amber">In review</span></div>
              <div className="landing-mock-row"><strong>Visa case</strong><span className="landing-mock-badge landing-mock-badge--green">Documents complete</span></div>
              <div className="landing-mock-row"><strong>Fee plan</strong><span className="landing-mock-badge landing-mock-badge--slate">Partial paid</span></div>
            </div>
          </BrowserFrame>
        </div>
      </div>
    </section>
  );
}

export function LandingAnalytics() {
  return (
    <section id="analytics" className="landing-section" aria-labelledby="analytics-title">
      <div className="landing-container landing-split">
        <Reveal>
          <span className="landing-eyebrow">Intelligence</span>
          <h2 id="analytics-title" className="landing-h2">Know What Is Happening Across Your Organization</h2>
          <p className="landing-lead">Operational dashboards for enquiries, conversion, demos, applications, visa and collections.</p>
          <p className="landing-analytics-note">Conceptual preview — connect your workspace to see live metrics.</p>
        </Reveal>
        <Reveal>
          <div className="landing-analytics-grid">
            {LANDING_ANALYTICS_METRICS.map((m) => (
              <div key={m.label} className="landing-metric-card">
                <div className="landing-metric-card__label">{m.label}</div>
                <div className="landing-metric-card__value">{m.value}</div>
                <div className="landing-metric-card__hint">{m.hint}</div>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingMultiBranch() {
  const brand = useCompanyBrand();
  const orgName = brand?.name || LANDING_BRAND.name;
  const branchList = Array.isArray(brand?.branches) && brand.branches.length > 0
    ? brand.branches.slice(0, 4).map((b) => b?.name || b?.city || b?.code).filter(Boolean)
    : ['Branch 01', 'Branch 02', 'Branch 03', 'Branch 04'];
  return (
    <section className="landing-section landing-section--soft" aria-labelledby="org-title">
      <div className="landing-container landing-split">
        <Reveal>
          <span className="landing-eyebrow">Organization</span>
          <h2 id="org-title" className="landing-h2">One Organization. Multiple Branches. One Source of Truth.</h2>
          <p className="landing-lead">Centralize students, leads, staff, applications, fees and reports while each branch operates with controlled access.</p>
          <div className="landing-org-tags">
            {['Students', 'Leads', 'Staff', 'Applications', 'Fees', 'Reports'].map((t) => (
              <span key={t} className="landing-org-tag">{t}</span>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <div className="landing-org-tree">
            <div className="landing-org-root">{orgName}</div>
            <div className="landing-org-branches">
              {branchList.map((b) => (
                <div key={b} className="landing-org-branch">{b}</div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function LandingSecurity() {
  return (
    <section id="security" className="landing-section" aria-labelledby="security-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Trust</span>
          <h2 id="security-title" className="landing-h2">Built Around Controlled Access</h2>
          <p className="landing-lead">Enterprise CRM expectations — permissions, branch scope and tenant isolation by design.</p>
        </Reveal>
        <div className="landing-security-grid" style={{ marginTop: '1.5rem' }}>
          {LANDING_SECURITY_ITEMS.map((item) => (
            <div key={item} className="landing-security-item">
              <FiLock size={14} aria-hidden />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

const ROLE_PANELS = [
  {
    id: 'students-role',
    title: 'For Students',
    items: ['Track applications', 'View documents', 'Check fees & receipts', 'Attend classes', 'Check attendance', 'Access assignments', 'View tests & performance', 'Track visa journey', 'Request counselling'],
    cta: 'Student Login',
    href: LANDING_LOGIN.student,
    secondaryCta: 'Register',
    secondaryHref: ROUTES.REGISTER_STUDENT,
  },
  {
    id: 'for-counsellors',
    title: 'For Counsellors',
    items: ['Enquiries & assignments', 'Follow-ups & demos', 'Student conversion', 'Applications & documents', 'Visa coordination', 'Targets & reports'],
    cta: 'Counsellor Workspace',
    href: LANDING_WORKSPACES[1].href,
  },
  {
    id: 'for-faculty',
    title: 'For Faculty',
    items: ['Classes & batches', 'Student roster', 'Attendance marking', 'Assignments & tests', 'Study materials', 'Performance overview'],
    cta: 'Faculty Workspace',
    href: LANDING_WORKSPACES[2].href,
  },
  {
    id: 'for-admin',
    title: 'For Admin & Management',
    items: ['Dashboard & KPIs', 'Masters & setup', 'Users & roles', 'Branches & access', 'Reports & finance', 'Applications & visa', 'Settings & configuration'],
    cta: 'CRM Login',
    href: LANDING_WORKSPACES[4].href,
  },
];

export function LandingRolePanels() {
  return (
    <section className="landing-section landing-section--soft" aria-label="Role-specific benefits">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">By role</span>
          <h2 className="landing-h2">Built for Every Team Member</h2>
        </Reveal>
        <div className="landing-role-grid" style={{ marginTop: '1.5rem' }}>
          {ROLE_PANELS.map((panel) => (
            <article key={panel.id} id={panel.id} className="landing-role-panel">
              <h3>{panel.title}</h3>
              <ul className="landing-role-list">
                {panel.items.map((item) => <li key={item}>{item}</li>)}
              </ul>
              <div className="landing-role-panel__actions">
                <Link to={panel.href} className="landing-btn landing-btn--secondary">{panel.cta}</Link>
                {panel.secondaryCta && panel.secondaryHref && (
                  <Link to={panel.secondaryHref} className="landing-btn landing-btn--student">{panel.secondaryCta}</Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function LandingDestinations() {
  return (
    <section className="landing-section" aria-labelledby="dest-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Study destinations</span>
          <h2 id="dest-title" className="landing-h2">Popular Destinations</h2>
          <p className="landing-lead">Support students across major study-abroad markets — integrated into application and visa workflows.</p>
        </Reveal>
        <div className="landing-dest-grid" style={{ marginTop: '1.25rem' }}>
          {LANDING_DESTINATIONS.map((d) => (
            <div key={d.code} className="landing-dest-tile">
              <ReactCountryFlag countryCode={d.code} svg style={{ width: '1.1rem', height: '0.85rem', borderRadius: '2px' }} aria-hidden />
              <span>{d.name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}


export function LandingContactSection() {
  const brand = useCompanyBrand();
  const [formType, setFormType] = useState('ENQUIRY'); // 'ENQUIRY' | 'CONSULTATION'
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    mobile: '',
    interestedCountry: 'Canada',
    interestedCourse: '',
    preferredIntake: 'Fall 2026',
    highestQualification: "Bachelor's Degree",
    preferredDate: '',
    preferredTime: '10:30',
    consultationType: 'ONLINE',
    city: '',
    message: '',
  });
  const [loading, setLoading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [refCode, setRefCode] = useState('');
  const [scheduledAt, setScheduledAt] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.mobile.trim()) {
      toastService.error('Please enter your name, email, and mobile number.');
      return;
    }
    if (formData.mobile.trim().length < 10) {
      toastService.error('Please enter a valid 10-digit mobile number.');
      return;
    }

    if (formType === 'CONSULTATION' && !formData.preferredDate) {
      toastService.error('Please pick your preferred consultation date.');
      return;
    }

    setLoading(true);
    try {
      if (formType === 'CONSULTATION') {
        const payload = {
          name: formData.name,
          email: formData.email,
          mobile: formData.mobile,
          preferredCountry: formData.interestedCountry,
          preferredCourse: formData.interestedCourse,
          preferredDate: formData.preferredDate,
          preferredTime: formData.preferredTime,
          consultationType: formData.consultationType,
          city: formData.city,
          message: formData.message,
        };
        const res = await apiPost('/enquiries/public/consultation', payload);
        toastService.success(res?.message || 'Consultation booked successfully!');
        setRefCode(res?.data?.enquiryCode || '');
        setScheduledAt(res?.data?.scheduledAt ? new Date(res?.data?.scheduledAt).toLocaleString('en-IN', { dateStyle: 'medium', timeStyle: 'short' }) : '');
        setSubmitted(true);
      } else {
        const res = await apiPost('/enquiries/public/contact', formData);
        toastService.success(res?.message || 'Thank you! Your enquiry has been received.');
        setRefCode(res?.data?.enquiryCode || '');
        setSubmitted(true);
      }
    } catch (err) {
      toastService.error(err?.response?.data?.message || 'Submission failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="landing-section landing-section--soft" aria-labelledby="contact-title">
      <div className="landing-container">
        <Reveal>
          <span className="landing-eyebrow">Direct Admissions &amp; Expert Consultation</span>
          <h2 id="contact-title" className="landing-h2">Start Your Global Journey With Certified Experts</h2>
          <p className="landing-lead">
            Whether you want immediate guidance or a personalized 1-on-1 counseling slot, submit below and our visa specialists will assist you every step of the way.
          </p>
        </Reveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8">
          {/* Left Column: Interactive Form with Mode Switcher */}
          <div className="lg:col-span-7 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 sm:p-8 shadow-sm">
            {/* Mode Switcher Tabs */}
            <div className="flex items-center gap-2 mb-6 p-1 bg-slate-100 dark:bg-slate-800/80 rounded-xl">
              <button
                type="button"
                onClick={() => setFormType('ENQUIRY')}
                className={`flex-1 py-2 px-3 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                  formType === 'ENQUIRY'
                    ? 'bg-white dark:bg-slate-900 text-primary shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                Study Abroad Enquiry
              </button>
              <button
                type="button"
                onClick={() => setFormType('CONSULTATION')}
                className={`flex-1 py-2 px-3 text-xs sm:text-sm font-bold rounded-lg transition-all ${
                  formType === 'CONSULTATION'
                    ? 'bg-white dark:bg-slate-900 text-primary shadow-xs'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
                }`}
              >
                📅 Book 1-on-1 Consultation
              </button>
            </div>

            {submitted ? (
              <div className="text-center py-8">
                <div className="w-14 h-14 mx-auto rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center text-2xl font-bold mb-4">
                  ✓
                </div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                  {formType === 'CONSULTATION' ? 'Consultation Booked!' : 'Enquiry Received!'}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-md mx-auto">
                  Thank you, <strong>{formData.name}</strong>. Your request has been successfully registered in our CRM pipeline.
                </p>
                {scheduledAt && (
                  <div className="mt-3 p-3 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 rounded-xl text-xs text-emerald-800 dark:text-emerald-300 font-semibold max-w-sm mx-auto">
                    Scheduled Time: {scheduledAt} ({formData.consultationType === 'ONLINE' ? 'Online Video Call' : 'In-Person Branch Visit'})
                  </div>
                )}
                {refCode && (
                  <div className="inline-block bg-slate-100 dark:bg-slate-800 px-4 py-2 rounded-lg text-xs font-mono font-bold text-primary mt-4">
                    Reference ID: {refCode}
                  </div>
                )}
                <p className="text-xs text-slate-500 mt-3">
                  Our assigned counsellor will call or message you on <strong>{formData.mobile}</strong>.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setScheduledAt('');
                    setFormData({
                      name: '',
                      email: '',
                      mobile: '',
                      interestedCountry: 'Canada',
                      interestedCourse: '',
                      preferredIntake: 'Fall 2026',
                      highestQualification: "Bachelor's Degree",
                      preferredDate: '',
                      preferredTime: '10:30',
                      consultationType: 'ONLINE',
                      city: '',
                      message: '',
                    });
                  }}
                  className="landing-btn landing-btn--primary mt-6"
                >
                  Submit Another Request
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Aarav Patel"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Mobile Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="10-digit mobile number"
                      value={formData.mobile}
                      onChange={(e) => setFormData({ ...formData, mobile: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="student@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Interested Country *
                    </label>
                    <select
                      value={formData.interestedCountry}
                      onChange={(e) => setFormData({ ...formData, interestedCountry: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    >
                      <option value="Canada">Canada</option>
                      <option value="United Kingdom">United Kingdom (UK)</option>
                      <option value="Australia">Australia</option>
                      <option value="United States">United States (USA)</option>
                      <option value="Germany">Germany</option>
                      <option value="Ireland">Ireland</option>
                      <option value="New Zealand">New Zealand</option>
                      <option value="Other">Other Country</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      Interested Course / Field
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Master's in CS / IELTS Coaching"
                      value={formData.interestedCourse}
                      onChange={(e) => setFormData({ ...formData, interestedCourse: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                      City / Nearest Branch
                    </label>
                    <input
                      type="text"
                      placeholder="e.g. Surat / Ahmedabad"
                      value={formData.city}
                      onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                    />
                  </div>
                </div>

                {/* Conditional Fields based on Mode */}
                {formType === 'CONSULTATION' ? (
                  <div className="p-3.5 bg-primary-50/50 dark:bg-slate-800/60 border border-primary/20 rounded-xl space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Preferred Date *
                        </label>
                        <input
                          type="date"
                          required
                          min={new Date().toISOString().slice(0, 10)}
                          value={formData.preferredDate}
                          onChange={(e) => setFormData({ ...formData, preferredDate: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        />
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Preferred Time Slot *
                        </label>
                        <select
                          value={formData.preferredTime}
                          onChange={(e) => setFormData({ ...formData, preferredTime: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        >
                          <option value="10:00">10:00 AM - 10:45 AM</option>
                          <option value="11:30">11:30 AM - 12:15 PM</option>
                          <option value="14:00">02:00 PM - 02:45 PM</option>
                          <option value="15:30">03:30 PM - 04:15 PM</option>
                          <option value="17:00">05:00 PM - 05:45 PM</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                          Consultation Mode *
                        </label>
                        <select
                          value={formData.consultationType}
                          onChange={(e) => setFormData({ ...formData, consultationType: e.target.value })}
                          className="w-full px-3 py-2 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
                        >
                          <option value="ONLINE">Online Video Call</option>
                          <option value="IN_PERSON">In-Person Branch Visit</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Preferred Intake
                      </label>
                      <select
                        value={formData.preferredIntake}
                        onChange={(e) => setFormData({ ...formData, preferredIntake: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                      >
                        <option value="Fall 2026">Fall 2026 (Aug/Sep)</option>
                        <option value="Spring 2027">Spring 2027 (Jan/Feb)</option>
                        <option value="Summer 2027">Summer 2027 (May/Jun)</option>
                        <option value="Immediate">Immediate / Next Available</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                        Highest Qualification
                      </label>
                      <select
                        value={formData.highestQualification}
                        onChange={(e) => setFormData({ ...formData, highestQualification: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition"
                      >
                        <option value="12th Standard / High School">12th Standard / High School</option>
                        <option value="Diploma">Diploma</option>
                        <option value="Bachelor's Degree">Bachelor's Degree</option>
                        <option value="Master's Degree">Master's Degree</option>
                        <option value="PhD / Doctorate">PhD / Doctorate</option>
                      </select>
                    </div>
                  </div>
                )}

                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1">
                    Your Questions / Note (Optional)
                  </label>
                  <textarea
                    rows={2}
                    placeholder="Tell us about your educational background, IELTS band score, or queries…"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="landing-btn landing-btn--primary w-full justify-center mt-2"
                >
                  <FiSend size={15} />
                  {loading
                    ? 'Submitting Request…'
                    : formType === 'CONSULTATION'
                      ? 'Confirm & Book Consultation'
                      : 'Submit Free Enquiry'}
                </button>
                <p className="text-[11px] text-slate-500 text-center mt-1">
                  🔒 Your contact information is kept strictly confidential and only used for your study abroad guidance.
                </p>
              </form>
            )}
          </div>

          {/* Right Column: Direct Contact & Careers Hub */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-6 shadow-sm">
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-4">Official Contact Desks</h3>
              <div className="flex flex-col gap-3.5 text-sm text-slate-600 dark:text-slate-300">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FiMapPin size={16} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider">Head Office</strong>
                    <span>{brand?.fullAddress || 'Head Office Address'}</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FiPhone size={16} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider">Direct Counselling Phone</strong>
                    <a href={`tel:${(brand?.phone || '').replace(/\s+/g, '') || '#'}`} className="hover:text-primary transition font-semibold">
                      {brand?.phone || 'Counselling Desk'}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-amber-50 text-amber-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FiMail size={16} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider">Email Assistance</strong>
                    <a href={`mailto:${brand?.email || LANDING_BRAND.supportEmail}`} className="hover:text-primary transition font-semibold">
                      {brand?.email || LANDING_BRAND.supportEmail}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-slate-100 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                    <FiClock size={16} />
                  </div>
                  <div>
                    <strong className="block text-slate-900 dark:text-white text-xs font-bold uppercase tracking-wider">Office Hours</strong>
                    <span>Monday – Saturday: 9:30 AM to 6:30 PM (IST)</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Careers & Join Our Team Callout */}
            <div className="bg-gradient-to-br from-slate-900 to-slate-800 text-white rounded-2xl p-6 shadow-sm border border-slate-700/60">
              <span className="inline-block bg-primary/20 text-primary-light text-[11px] font-bold px-2 py-0.5 rounded uppercase tracking-wider mb-2">
                We're Hiring
              </span>
              <h3 className="text-base font-bold text-white">Join Our Team (Careers)</h3>
              <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                Passionate about education and visa consulting? Explore openings for counsellors, IELTS trainers, visa filing officers, and branch managers.
              </p>
              <Link
                to="/apply"
                className="inline-flex items-center gap-1.5 mt-4 text-xs font-bold text-blue-400 hover:text-blue-300 transition"
              >
                View Careers &amp; Apply Online <FiArrowRight size={13} />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function LandingFinalCta() {
  const brand = useCompanyBrand();
  const supportEmail = brand?.email || LANDING_BRAND.supportEmail;
  return (
    <section id="cta" className="landing-cta" aria-labelledby="cta-title">
      <div className="landing-container">
        <h2 id="cta-title" className="landing-h2">Ready to Bring Your Entire Student Journey Into One Platform?</h2>
        <p className="landing-lead">
          Connect enquiries, students, academics, applications, finance and visa operations in one organized workspace.
        </p>
        <div className="landing-hero__actions">
          <a href="#workspaces" className="landing-btn landing-btn--primary">Get Started</a>
          <a href={`mailto:${supportEmail}`} className="landing-btn landing-btn--secondary">Talk to an Expert</a>
        </div>
      </div>
    </section>
  );
}

export function LandingFooter({ companyName }) {
  const brand = useCompanyBrand();
  const name = companyName || brand?.name || LANDING_BRAND.name;
  const year = new Date().getFullYear();

  return (
    <footer className="landing-footer">
      <div className="landing-container">
        <div className="landing-footer__grid">
          {LANDING_FOOTER_COLUMNS.map((col) => (
            <div key={col.title} className="landing-footer__col">
              <h4>{col.title}</h4>
              {col.links.map((link) => {
                if (link.href.startsWith('mailto:') || link.href.startsWith('#')) {
                  return <a key={link.label} href={link.href}>{link.label}</a>;
                }
                return <Link key={link.label} to={link.href}>{link.label}</Link>;
              })}
            </div>
          ))}
        </div>
        <div className="landing-footer__bottom">
          <span>© {year} {name}</span>
          <a href="#security">Security</a>
          <a href="#cta">Privacy</a>
          <a href="#cta">Terms</a>
        </div>
      </div>
    </footer>
  );
}
