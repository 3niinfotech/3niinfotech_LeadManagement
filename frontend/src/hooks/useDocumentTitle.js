import { useEffect } from 'react';
import { useCompanyBrand } from '../features/organization/CompanyRuntime';

/**
 * Custom hook to dynamically set the document title using live Company Branding
 * @param {string} title - The page title
 * @param {boolean} [retainOnUnmount=false] - Whether to keep title after unmount
 */
export function useDocumentTitle(title, retainOnUnmount = false) {
  const brand = useCompanyBrand();
  const activeBrand = brand?.portalTitle || brand?.name || 'CRM';

  useEffect(() => {
    if (!title) return;
    const previousTitle = document.title;
    const formattedTitle = title.includes(activeBrand) ? title : `${title} | ${activeBrand}`;
    document.title = formattedTitle;

    return () => {
      if (!retainOnUnmount) {
        document.title = previousTitle;
      }
    };
  }, [title, retainOnUnmount, activeBrand]);
}

export default useDocumentTitle;
