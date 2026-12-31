import { Link, useLocation } from 'react-router-dom';
import { FiGlobe, FiMail, FiMapPin, FiPhone } from 'react-icons/fi';
import { ROUTES } from '../../../config/routes';
import { PublicBrandLockup } from '../../../components/layout/PublicSiteHeader';
import { LANDING_IMAGES } from '../landingData';

/**
 * Dark gradient footer matching dynamic brand logo, skyline backdrop, and public enquiry links only.
 */
export default function LandingFooter({
  brand,
  companyName,
  divisionTag,
  accentColor,
  liveData,
  liveStats,
  year,
  onOpenLegal,
}) {
  const { pathname } = useLocation();
  const isLanding = pathname === '/' || pathname === '/website';

  const renderSectionLink = (hash, label) => (
    isLanding ? (
      <a href={hash} className="hover:text-white transition-colors">{label}</a>
    ) : (
      <Link to={`/${hash}`} className="hover:text-white transition-colors">{label}</Link>
    )
  );

  const dynamicTag = (brand?.portalSubtitle || brand?.divisionTag || '').trim();

  return (
    <footer
      className="relative overflow-hidden text-slate-200 pt-10 pb-20 sm:pb-8 px-4 sm:px-6 lg:px-10"
      style={{
        background: `linear-gradient(135deg, #0b1328 0%, color-mix(in srgb, ${accentColor} 45%, #0b1328) 100%)`,
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none select-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage: `url('${LANDING_IMAGES.skyline}')`,
          backgroundPosition: 'bottom center',
          backgroundRepeat: 'no-repeat',
          backgroundSize: '100% auto',
        }}
      />

      <div className="relative z-10 max-w-[1360px] mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-8 items-start pb-8 border-b border-white/15">
          <div className="lg:col-span-4 space-y-3">
            <Link to={ROUTES.HOME} className="inline-flex items-center group w-fit">
              <PublicBrandLockup brand={brand} inverted />
            </Link>
            <p className="text-xs text-slate-300 leading-relaxed max-w-xs">
              {dynamicTag || divisionTag || `${companyName} — University admissions, test preparation & student visa guidance.`}
            </p>

            <div className="flex items-center gap-2 pt-1">
              {[
                {
                  label: 'LinkedIn',
                  href: liveData?.social?.linkedin || brand.website || 'https://www.linkedin.com',
                  svg: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M6.94 8.5H3.56V19.5H6.94V8.5ZM5.25 3.5C4.14 3.5 3.25 4.39 3.25 5.5C3.25 6.6 4.14 7.5 5.25 7.5C6.35 7.5 7.25 6.6 7.25 5.5C7.25 4.39 6.35 3.5 5.25 3.5ZM20.44 13.02C20.44 9.88 18.76 8.22 16.17 8.22C14.37 8.22 13.48 9.21 13.02 9.93V8.5H9.65C9.7 9.48 9.65 19.5 9.65 19.5H13.02V13.36C13.02 13.02 13.05 12.69 13.15 12.45C13.42 11.78 14.03 11.09 15.07 11.09C16.41 11.09 17.07 12.11 17.07 13.6V19.5H20.44V13.02Z" />
                    </svg>
                  ),
                },
                {
                  label: 'Instagram',
                  href: liveData?.social?.instagram || brand.website || 'https://www.instagram.com',
                  svg: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                    </svg>
                  ),
                },
                {
                  label: 'Facebook',
                  href: liveData?.social?.facebook || brand.website || 'https://www.facebook.com',
                  svg: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M13.5 21V12.8H16.25L16.66 9.6H13.5V7.56C13.5 6.64 13.76 6.01 15.08 6.01H16.77V3.14C16.48 3.1 15.48 3.01 14.32 3.01C11.89 3.01 10.23 4.49 10.23 7.21V9.6H7.5V12.8H10.23V21H13.5Z" />
                    </svg>
                  ),
                },
                {
                  label: 'YouTube',
                  href: liveData?.social?.youtube || brand.website || 'https://www.youtube.com',
                  svg: (
                    <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current" aria-hidden="true">
                      <path d="M21.58 7.19C21.35 6.33 20.67 5.65 19.81 5.42C18.25 5 12 5 12 5C12 5 5.75 5 4.19 5.42C3.33 5.65 2.65 6.33 2.42 7.19C2 8.75 2 12 2 12C2 12 2 15.25 2.42 16.81C2.65 17.67 3.33 18.35 4.19 18.58C5.75 19 12 19 12 19C12 19 18.25 19 19.81 18.58C20.67 18.35 21.35 17.67 21.58 16.81C22 15.25 22 12 22 12C22 12 22 8.75 21.58 7.19ZM10 15V9L15.2 12L10 15Z" />
                    </svg>
                  ),
                },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={item.label}
                  title={item.label}
                  className="w-8 h-8 rounded-lg bg-white/10 hover:bg-white/20 text-slate-200 hover:!text-white inline-flex items-center justify-center transition-colors"
                >
                  {item.svg}
                </a>
              ))}
            </div>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white">Consultancy</h4>
            <ul className="space-y-2 text-slate-300">
              <li><Link to={ROUTES.ABOUT} className="hover:text-white transition-colors">About Us</Link></li>
              <li>{renderSectionLink('#coaching', 'IELTS & Test Prep')}</li>
              <li>{renderSectionLink('#services', 'Visa & Admission Services')}</li>
              <li>{renderSectionLink('#destinations', 'Study Destinations')}</li>
              <li>{renderSectionLink('#branches', 'Counselling Centres')}</li>
            </ul>
          </div>

          <div className="lg:col-span-2 space-y-2.5 text-xs">
            <h4 className="font-bold uppercase tracking-wider text-white">Enquiries</h4>
            <ul className="space-y-2 text-slate-300">
              <li>{renderSectionLink('#contact', 'Book Appointment')}</li>
              <li>{renderSectionLink('#contact', 'Free Assessment')}</li>
              <li>{renderSectionLink('#guides', 'Admissions Guides')}</li>
              <li>{renderSectionLink('#faq', 'FAQs')}</li>
              <li><Link to="/apply" className="hover:text-white transition-colors">Careers &amp; Openings</Link></li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-2.5 text-xs text-slate-300">
            <h4 className="font-bold uppercase tracking-wider text-white">Contact Us</h4>
            <ul className="space-y-2">
              {brand.fullAddress && (
                <li className="flex items-start gap-2 leading-relaxed">
                  <FiMapPin className="w-3.5 h-3.5 shrink-0 mt-0.5 text-blue-300" />
                  <span>{brand.fullAddress}</span>
                </li>
              )}
              {brand.phone && (
                <li>
                  <a href={`tel:${brand.phone.replace(/\s+/g, '')}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                    <FiPhone className="w-3.5 h-3.5 shrink-0 text-blue-300" />
                    <span>{brand.phone}</span>
                  </a>
                </li>
              )}
              {brand.email && (
                <li>
                  <a href={`mailto:${brand.email}`} className="inline-flex items-center gap-2 hover:text-white transition-colors">
                    <FiMail className="w-3.5 h-3.5 shrink-0 text-blue-300" />
                    <span>{brand.email}</span>
                  </a>
                </li>
              )}
              {brand.website && (
                <li>
                  <a
                    href={brand.website.startsWith('http') ? brand.website : `https://${brand.website}`}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 hover:text-white transition-colors"
                  >
                    <FiGlobe className="w-3.5 h-3.5 shrink-0 text-blue-300" />
                    <span>{brand.website.replace(/^https?:\/\//i, '')}</span>
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-slate-300/90">
          <span>© {year} {brand.legalName || companyName}. All rights reserved.</span>
          <div className="flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => onOpenLegal('privacy')}
              className="hover:text-white transition-colors cursor-pointer focus:outline-none"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => onOpenLegal('terms')}
              className="hover:text-white transition-colors cursor-pointer focus:outline-none"
            >
              Terms of Use
            </button>
            <span className="text-slate-400">
              {liveStats.branchesCount} Branches · {liveStats.countriesCount} Destinations
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
