import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { selectUser, logoutUser } from '../../redux/slices/authSlice';
import { organizationApi } from '../master/services/organizationApi.service';
import { parseCompanySettings, resolvePublicAssetUrl } from '../../config/company-settings.config';

const BRAND_CACHE_KEY = 'crm_company_brand_cache';
const DEFAULT_LOGO_FALLBACK = '/assets/images/brand/logo.jpg';

function readCachedCompany() {
  if (typeof window === 'undefined') return null;
  try {
    const raw = localStorage.getItem(BRAND_CACHE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function writeCachedCompany(data) {
  if (typeof window === 'undefined') return;
  try {
    if (data) localStorage.setItem(BRAND_CACHE_KEY, JSON.stringify(data));
    else localStorage.removeItem(BRAND_CACHE_KEY);
  } catch {
    /* ignore storage quota errors */
  }
}

export function buildCompanyBrand(company, settings) {
  const parsed = settings || parseCompanySettings(company?.settings || company?.rawSettings);
  const name = (company?.name || '').trim() || 'CRM';
  const legalName = (company?.legalName || '').trim() || name;
  const portalTitle = (parsed?.portalTitle || '').trim() || name;
  const divisionTag = (parsed?.portalSubtitle || company?.divisionTag || '').trim();
  const fullAddress = (company?.fullAddress || '').trim() || [
    company?.addressLine1,
    company?.addressLine2,
    company?.city,
    company?.state,
    company?.postalCode,
  ].filter(Boolean).join(', ');
  const logoRaw = company?.logo || '';
  const faviconRaw = parsed?.favicon || company?.favicon || '';
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase() || 'CRM';

  return {
    id: company?.id || '',
    name,
    legalName,
    code: company?.code || '',
    portalTitle,
    portalSubtitle: divisionTag,
    divisionTag,
    email: (company?.email || '').trim(),
    phone: (company?.phone || '').trim(),
    website: (company?.website || '').trim(),
    fullAddress,
    addressLine1: company?.addressLine1 || '',
    addressLine2: company?.addressLine2 || '',
    city: company?.city || '',
    state: company?.state || '',
    postalCode: company?.postalCode || '',
    stateCode: company?.stateCode || '',
    taxNumber: company?.taxNumber || '',
    registrationNumber: company?.registrationNumber || '',
    logo: logoRaw,
    logoUrl: logoRaw ? resolvePublicAssetUrl(logoRaw) : DEFAULT_LOGO_FALLBACK,
    faviconUrl: faviconRaw ? resolvePublicAssetUrl(faviconRaw) : '',
    stampText: company?.stampText || `[ ${name.toUpperCase()} E-VERIFIED ]`,
    signatoryTitle: company?.signatoryTitle || 'Authorized Signatory',
    bankName: company?.bankName || '',
    bankBranch: company?.bankBranch || '',
    bankAccountNo: company?.bankAccountNo || '',
    bankIfsc: company?.bankIfsc || '',
    branches: Array.isArray(company?.branches) ? company.branches : [],
    initials,
    settings: parsed,
  };
}

const CompanyRuntimeContext = createContext({
  company: null,
  settings: parseCompanySettings(null),
  brand: buildCompanyBrand(null, parseCompanySettings(null)),
  loading: false,
  applyCompany: () => {},
});

function applyFavicon(href) {
  if (typeof document === 'undefined' || !href) return;
  let link = document.querySelector("link[rel='icon']");
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    document.head.appendChild(link);
  }
  link.href = href;
}

function applyBranding(settings, company) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  if (settings.primaryColour) root.style.setProperty('--color-primary-600', settings.primaryColour);
  if (settings.secondaryColour) root.style.setProperty('--color-primary-700', settings.secondaryColour);
  if (settings.headerColour) root.style.setProperty('--navbar-bg', settings.headerColour);
  if (settings.fontColour) root.style.setProperty('--color-text', settings.fontColour);
  const fav = settings.favicon || company?.favicon;
  if (fav) applyFavicon(resolvePublicAssetUrl(fav));
}

export function CompanyRuntimeProvider({ children }) {
  const user = useSelector(selectUser);
  const dispatch = useDispatch();
  const [company, setCompany] = useState(() => readCachedCompany());
  const [loading, setLoading] = useState(false);
  const idleRef = useRef(null);

  const setAndCacheCompany = useCallback((data) => {
    setCompany(data || null);
    if (data) writeCachedCompany(data);
  }, []);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);

    if (user?.id) {
      organizationApi.getCompany()
        .then((data) => {
          if (!cancelled && data) setAndCacheCompany(data);
        })
        .catch(() => {
          organizationApi.getPublicCompany?.()
            .then((pubData) => { if (!cancelled && pubData) setAndCacheCompany(pubData); })
            .catch(() => {});
        })
        .finally(() => { if (!cancelled) setLoading(false); });
    } else {
      fetch((import.meta.env.VITE_API_URL || '/api') + '/organization/public')
        .then((r) => r.json())
        .then((res) => {
          if (!cancelled && res?.data) setAndCacheCompany(res.data);
        })
        .catch(() => {})
        .finally(() => { if (!cancelled) setLoading(false); });
    }

    return () => { cancelled = true; };
  }, [user?.id, user?.companyId, setAndCacheCompany]);

  const settings = useMemo(
    () => parseCompanySettings(company?.settings || company?.rawSettings),
    [company],
  );

  const brand = useMemo(
    () => buildCompanyBrand(company, settings),
    [company, settings],
  );

  useEffect(() => {
    applyBranding(settings, company);
  }, [settings, company]);

  useEffect(() => {
    const minutes = Number(settings.autoLogoutMinutes) || 0;
    if (!user || minutes <= 0) return undefined;
    const ms = minutes * 60 * 1000;
    const bump = () => {
      window.clearTimeout(idleRef.current);
      idleRef.current = window.setTimeout(() => dispatch(logoutUser()), ms);
    };
    const events = ['mousemove', 'keydown', 'click', 'scroll'];
    events.forEach((ev) => window.addEventListener(ev, bump, { passive: true }));
    bump();
    return () => {
      events.forEach((ev) => window.removeEventListener(ev, bump));
      window.clearTimeout(idleRef.current);
    };
  }, [settings.autoLogoutMinutes, user, dispatch]);

  const applyCompany = useCallback((data) => {
    setAndCacheCompany(data || null);
  }, [setAndCacheCompany]);

  const value = useMemo(
    () => ({ company, settings, brand, loading, applyCompany }),
    [company, settings, brand, loading, applyCompany],
  );

  return (
    <CompanyRuntimeContext.Provider value={value}>
      {children}
    </CompanyRuntimeContext.Provider>
  );
}

export function useCompanyRuntime() {
  return useContext(CompanyRuntimeContext);
}

export function useCompanyBrand() {
  const { brand } = useContext(CompanyRuntimeContext);
  return brand;
}

export default CompanyRuntimeProvider;
