import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { AnimatePresence, motion } from 'framer-motion';
import {
  FiArrowRight,
  FiBriefcase,
  FiClock,
  FiGlobe,
  FiHome,
  FiInfo,
  FiLayers,
  FiMail,
  FiMapPin,
  FiMenu,
  FiMoon,
  FiPhone,
  FiSun,
  FiX,
} from 'react-icons/fi';
import { selectTheme, setTheme } from '../../redux/slices/uiSlice';
import { THEMES } from '../../config/constants';
import { ROUTES } from '../../config/routes';
import { useCompanyRuntime } from '../../features/organization/CompanyRuntime';

const FALLBACK_LOGO = '/assets/images/brand/logo.jpg';

export const PUBLIC_NAV_ITEMS = [
  { id: 'home', label: 'Home', hash: '#home', to: '/', icon: FiHome },
  { id: 'about', label: 'About', hash: null, to: ROUTES.ABOUT, icon: FiInfo },
  { id: 'services', label: 'Services', hash: '#services', to: '/#services', icon: FiLayers },
  { id: 'destinations', label: 'Destinations', hash: '#destinations', to: '/#destinations', icon: FiGlobe },
  { id: 'branches', label: 'Branches', hash: '#branches', to: '/#branches', icon: FiMapPin },
  { id: 'contact', label: 'Contact', hash: '#contact', to: '/#contact', icon: FiMail },
  { id: 'careers', label: 'Careers', hash: null, to: '/apply', icon: FiBriefcase },
];

export function PublicBrandMark({ logoUrl, name, initials, sizeClass = 'w-8 h-8' }) {
  const [failed, setFailed] = useState(false);
  const src = failed ? FALLBACK_LOGO : (logoUrl || FALLBACK_LOGO);

  if (failed && src === FALLBACK_LOGO) {
    return (
      <span
        className={`${sizeClass} rounded-lg inline-flex items-center justify-center font-bold text-xs text-white shrink-0`}
        style={{ backgroundColor: 'var(--lp-accent, #2563eb)' }}
      >
        {initials}
      </span>
    );
  }

  return (
    <img
      src={src}
      alt={`${name || 'Company'} logo`}
      onError={() => setFailed(true)}
      className={`${sizeClass} object-contain shrink-0`}
    />
  );
}

/**
 * Dynamic brand lockup:
 * - When a company logo image is uploaded from CRM software (`brand.logo`), renders only the clean image logo.
 * - Otherwise falls back cleanly to the icon mark + dynamic company name & optional dynamic subtitle.
 */
export function PublicBrandLockup({ brand, inverted = false, size = 'md' }) {
  const [customFailed, setCustomFailed] = useState(false);
  const hasUploadedLogo = Boolean(brand?.logo) && !customFailed;
  const companyName = brand?.name && brand.name !== 'CRM' ? brand.name : (brand?.portalTitle && brand.portalTitle !== 'CRM' ? brand.portalTitle : 'Study Abroad Advisory');
  const subtitle = (brand?.portalSubtitle || brand?.divisionTag || '').trim();

  if (hasUploadedLogo) {
    return (
      <span
        className={`inline-flex items-center shrink-0 ${
          inverted ? 'rounded-lg bg-white/95 px-2.5 py-1' : ''
        }`}
      >
        <img
          src={brand.logoUrl}
          alt={companyName}
          onError={() => setCustomFailed(true)}
          className={`${
            size === 'sm' ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
          } w-auto max-w-[180px] object-contain shrink-0`}
        />
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2 min-w-0">
      <PublicBrandMark
        logoUrl={brand?.logoUrl}
        name={companyName}
        initials={brand?.initials || 'SA'}
        sizeClass={`${size === 'sm' ? 'w-8 h-8' : 'w-8 h-8 sm:w-10 sm:h-10'} ${inverted ? 'rounded-lg bg-white p-1' : '-ml-1'}`}
      />
      <span className="min-w-0">
        <span
          className={`block ${
            size === 'sm' ? 'text-[14.5px]' : 'text-[14.5px] sm:text-[17px]'
          } font-bold tracking-tight leading-tight truncate ${
            inverted ? 'text-white' : 'text-slate-900 dark:text-white'
          }`}
          style={{ fontFamily: "'Plus Jakarta Sans', 'Inter', sans-serif" }}
        >
          {companyName}
        </span>
        {subtitle && (
          <span
            className={`block text-[8.5px] sm:text-[9.5px] font-semibold tracking-[0.04em] sm:tracking-[0.07em] uppercase mt-0.5 leading-none whitespace-nowrap truncate ${
              inverted ? 'text-slate-300' : 'text-slate-500 dark:text-slate-400'
            }`}
          >
            {subtitle}
          </span>
        )}
      </span>
    </span>
  );
}

export default function PublicSiteHeader() {
  const dispatch = useDispatch();
  const { pathname, hash } = useLocation();
  const { brand, company } = useCompanyRuntime();
  const themeMode = useSelector(selectTheme);
  const isDark = themeMode === THEMES.DARK;
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSectionId, setActiveSectionId] = useState('home');
  const [headerVisible, setHeaderVisible] = useState(true);
  const lastScrollYRef = useRef(0);

  const accentColor = brand.settings?.primaryColour || '#2563eb';
  const isLanding = pathname === '/' || pathname === '/website';

  const socialLinks = [
    {
      label: 'LinkedIn',
      href: company?.social?.linkedin || brand.website || 'https://www.linkedin.com',
      svg: (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.17 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
        </svg>
      ),
    },
    {
      label: 'Instagram',
      href: company?.social?.instagram || brand.website || 'https://www.instagram.com',
      svg: (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
          <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
          <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
        </svg>
      ),
    },
    {
      label: 'Facebook',
      href: company?.social?.facebook || brand.website || 'https://www.facebook.com',
      svg: (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.64 13.76 6.01 15.08 6.01H16.77V3.14C16.48 3.1 15.48 3.01 14.32 3.01C11.89 3.01 10.23 4.49 10.23 7.21V9.6H7.5V12.8H10.23V21H13.5Z" />
        </svg>
      ),
    },
    {
      label: 'YouTube',
      href: company?.social?.youtube || brand.website || 'https://www.youtube.com',
      svg: (
        <svg viewBox="0 0 24 24" className="w-3.5 h-3.5 fill-current" aria-hidden="true">
          <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
        </svg>
      ),
    },
  ];

  // Smooth up/down main navbar animation on scroll (hide down, reveal up)
  useEffect(() => {
    lastScrollYRef.current = window.scrollY || 0;
    let ticking = false;

    const handleScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const currentY = Math.max(0, window.scrollY || 0);
        const delta = currentY - lastScrollYRef.current;

        if (mobileMenuOpen || currentY <= 72) {
          setHeaderVisible(true);
        } else if (delta > 6 && currentY > 96) {
          setHeaderVisible(false);
        } else if (delta < -4) {
          setHeaderVisible(true);
        }

        lastScrollYRef.current = currentY;
        ticking = false;
      });
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  useEffect(() => {
    if (!isLanding) return undefined;
    if (hash) {
      setActiveSectionId(hash.replace('#', ''));
    }
    const sectionIds = PUBLIC_NAV_ITEMS.filter((i) => i.hash).map((i) => i.id);
    const els = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    if (!els.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target?.id) {
          setActiveSectionId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0.15, 0.4] },
    );

    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [isLanding, hash]);

  const toggleTheme = () => {
    dispatch(setTheme(isDark ? THEMES.LIGHT : THEMES.DARK));
  };

  const getIsActive = (item) => {
    if (item.hash) {
      return isLanding && activeSectionId === item.id;
    }
    return pathname === item.to || pathname.startsWith(`${item.to}/`);
  };

  const renderDesktopNavItem = (item) => {
    const isActive = getIsActive(item);
    const cls = `lp-nav-link h-[74px] inline-flex items-center text-[15px] font-semibold whitespace-nowrap ${
      isActive ? 'lp-nav-link--active' : ''
    }`;

    if (item.hash && isLanding) {
      return (
        <a
          key={item.id}
          href={item.hash}
          onClick={() => setActiveSectionId(item.id)}
          className={cls}
        >
          {item.label}
        </a>
      );
    }

    return (
      <Link key={item.id} to={item.to} className={cls}>
        {item.label}
      </Link>
    );
  };

  const renderDrawerNavItem = (item, idx) => {
    const isActive = getIsActive(item);
    const Icon = item.icon;
    const rowClass = `group w-full flex items-center justify-between px-3 py-2 rounded-xl text-[14px] font-medium transition-colors ${
      isActive
        ? 'font-semibold text-slate-900 dark:text-white'
        : 'text-slate-600 dark:text-slate-300 hover:!text-slate-900 dark:hover:!text-white hover:bg-slate-100/80 dark:hover:bg-slate-800/60'
    }`;
    const rowStyle = isActive
      ? {
          backgroundColor: `color-mix(in srgb, ${accentColor} 10%, transparent)`,
          color: accentColor,
        }
      : undefined;

    const inner = (
      <>
        <span className="flex items-center gap-2.5">
          <span
            className={`w-7 h-7 rounded-lg inline-flex items-center justify-center transition-colors ${
              isActive
                ? 'text-white'
                : 'bg-slate-100 dark:bg-slate-800/80 text-slate-500 dark:text-slate-400 group-hover:text-slate-800 dark:group-hover:text-white'
            }`}
            style={isActive ? { backgroundColor: accentColor } : undefined}
          >
            <Icon className="w-3.5 h-3.5 shrink-0" />
          </span>
          <span>{item.label}</span>
        </span>
        {isActive && (
          <span
            className="w-1.5 h-1.5 rounded-full shrink-0"
            style={{ backgroundColor: accentColor }}
          />
        )}
      </>
    );

    const motionProps = {
      initial: { opacity: 0, x: 14 },
      animate: { opacity: 1, x: 0 },
      transition: { duration: 0.2, delay: 0.03 + idx * 0.025, ease: [0.22, 1, 0.36, 1] },
    };

    if (item.hash && isLanding) {
      return (
        <motion.a
          key={item.id}
          href={item.hash}
          onClick={() => {
            setActiveSectionId(item.id);
            setMobileMenuOpen(false);
          }}
          className={rowClass}
          style={rowStyle}
          {...motionProps}
        >
          {inner}
        </motion.a>
      );
    }

    return (
      <motion.div key={item.id} {...motionProps}>
        <Link
          to={item.to}
          onClick={() => setMobileMenuOpen(false)}
          className={rowClass}
          style={rowStyle}
        >
          {inner}
        </Link>
      </motion.div>
    );
  };

  return (
    <>
      {/* ── Desktop-Only Top Contacts & Social Utility Bar (Visible on Hero/Top, Scrolls Naturally Out of View) ── */}
      <motion.div
        initial={{ opacity: 0, y: -6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
        className="hidden lg:block px-6 lg:px-10 text-slate-200 border-b border-white/10"
        style={{
          background: `linear-gradient(90deg, #0b1328 0%, color-mix(in srgb, ${accentColor} 36%, #0b1328) 100%)`,
        }}
      >
        <div className="max-w-[1360px] mx-auto h-9 flex items-center justify-between gap-4 text-[11.5px]">
          <div className="flex items-center gap-5 min-w-0">
            {brand.phone && (
              <a
                href={`tel:${String(brand.phone).replace(/\s+/g, '')}`}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:!text-white transition-colors font-medium"
              >
                <FiPhone className="w-3.5 h-3.5 shrink-0" style={{ color: `color-mix(in srgb, ${accentColor} 45%, #ffffff)` }} />
                <span>{brand.phone}</span>
              </a>
            )}
            {brand.email && (
              <a
                href={`mailto:${brand.email}`}
                className="inline-flex items-center gap-1.5 text-slate-200 hover:!text-white transition-colors font-medium"
              >
                <FiMail className="w-3.5 h-3.5 shrink-0" style={{ color: `color-mix(in srgb, ${accentColor} 45%, #ffffff)` }} />
                <span>{brand.email}</span>
              </a>
            )}
            <span className="inline-flex items-center gap-1.5 text-slate-300">
              <FiClock className="w-3.5 h-3.5 shrink-0" style={{ color: `color-mix(in srgb, ${accentColor} 45%, #ffffff)` }} />
              <span>Mon – Sat · 9:30 AM – 6:30 PM</span>
            </span>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <span className="text-[11px] text-slate-400 mr-1">Follow us</span>
            {socialLinks.map((item) => (
              <motion.a
                key={item.label}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                aria-label={item.label}
                title={item.label}
                whileHover={{ y: -2, scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                className="w-6 h-6 rounded-md bg-white/10 hover:bg-white/20 text-slate-200 hover:!text-white inline-flex items-center justify-center transition-colors"
              >
                {item.svg}
              </motion.a>
            ))}
          </div>
        </div>
      </motion.div>

      {/* ── Main Site Navbar ── */}
      <header
        className={`sticky top-0 z-40 h-14 sm:h-[74px] px-4 sm:px-6 lg:px-10 bg-white/95 dark:bg-[#090f1d]/95 backdrop-blur-md border-b border-slate-200/90 dark:border-slate-800/90 will-change-transform transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          headerVisible ? 'translate-y-0' : '-translate-y-full'
        }`}
        style={{
          '--lp-accent': accentColor,
          borderTop: `2px solid ${accentColor}`,
        }}
      >
        <div className="max-w-[1360px] mx-auto h-full flex items-center justify-between gap-3">
          {/* Left: Dynamic Company Logo */}
          <Link to={ROUTES.HOME} className="flex items-center min-w-0 shrink">
            <PublicBrandLockup brand={brand} />
          </Link>

          {/* Center: Editorial Nav Links */}
          <nav className="hidden lg:flex items-center gap-6 xl:gap-8" aria-label="Primary">
            {PUBLIC_NAV_ITEMS.map((item) => renderDesktopNavItem(item))}
          </nav>

          {/* Right: Clean Public Controls (Book Appointment + Mobile Drawer Trigger) */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Temporarily hidden light/dark mode toggle button
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Light mode' : 'Dark mode'}
              className="lp-btn-outline w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center cursor-pointer focus:outline-none"
            >
              {isDark ? <FiSun className="w-4 h-4" /> : <FiMoon className="w-4 h-4" />}
            </button>
            */}

            {isLanding ? (
              <a
                href="#contact"
                className="lp-btn-primary hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-sm font-semibold"
              >
                <span>Book Appointment</span>
                <FiArrowRight className="w-4 h-4" />
              </a>
            ) : (
              <Link
                to="/#contact"
                className="lp-btn-primary hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-sm font-semibold"
              >
                <span>Book Appointment</span>
                <FiArrowRight className="w-4 h-4" />
              </Link>
            )}

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lp-btn-outline lg:hidden w-9 h-9 sm:w-10 sm:h-10 rounded-full inline-flex items-center justify-center cursor-pointer focus:outline-none"
            >
              <FiMenu className="w-[18px] h-[18px]" />
            </button>
          </div>
        </div>
      </header>

      {/* ── Animated Slide-Over Mobile & Tablet Drawer ── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-drawer-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="fixed inset-0 z-50 lg:hidden flex justify-end bg-slate-950/50 backdrop-blur-[2px]"
            onClick={() => setMobileMenuOpen(false)}
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
          >
            <motion.div
              key="mobile-drawer-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="w-[86vw] max-w-[332px] h-full bg-white dark:bg-[#090f1d] border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col overflow-hidden"
              style={{
                '--lp-accent': accentColor,
                borderTop: `2px solid ${accentColor}`,
              }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="px-4 h-14 shrink-0 border-b border-slate-200/80 dark:border-slate-800/80 flex items-center justify-between gap-2">
                <Link
                  to={ROUTES.HOME}
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center min-w-0"
                >
                  <PublicBrandLockup brand={brand} size="sm" />
                </Link>

                <button
                  type="button"
                  onClick={() => setMobileMenuOpen(false)}
                  aria-label="Close navigation menu"
                  className="lp-btn-outline w-8 h-8 rounded-full inline-flex items-center justify-center shrink-0 cursor-pointer transition-transform hover:rotate-90 focus:outline-none"
                >
                  <FiX className="w-4 h-4" />
                </button>
              </div>

              <nav className="flex-1 overflow-y-auto scroll-area px-4 py-3 space-y-1" aria-label="Mobile sections">
                {PUBLIC_NAV_ITEMS.map((item, idx) => renderDrawerNavItem(item, idx))}
              </nav>

              <div className="shrink-0 p-4 border-t border-slate-200/80 dark:border-slate-800/80 bg-slate-50/80 dark:bg-slate-900/60 space-y-3">
                {isLanding ? (
                  <a
                    href="#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="lp-btn-primary w-full h-10 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Book Appointment</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </a>
                ) : (
                  <Link
                    to="/#contact"
                    onClick={() => setMobileMenuOpen(false)}
                    className="lp-btn-primary w-full h-10 rounded-full text-xs font-semibold inline-flex items-center justify-center gap-1.5"
                  >
                    <span>Book Appointment</span>
                    <FiArrowRight className="w-3.5 h-3.5" />
                  </Link>
                )}

                <div className="pt-2 border-t border-slate-200/70 dark:border-slate-800 space-y-1.5 text-[11px] text-slate-600 dark:text-slate-300">
                  <div className="flex items-center gap-2">
                    <FiClock className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                    <span>Mon – Sat · 9:30 AM – 6:30 PM</span>
                  </div>
                  {brand.phone && (
                    <a
                      href={`tel:${brand.phone.replace(/\s+/g, '')}`}
                      className="flex items-center gap-2 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      <FiPhone className="w-3.5 h-3.5 shrink-0" style={{ color: accentColor }} />
                      <span>{brand.phone}</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
