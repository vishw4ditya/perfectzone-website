import { createContext, useContext, useEffect, useState } from 'react';
import {
  subscribeToActiveCategories,
  subscribeToActiveProducts,
} from '../services/productService';
import {
  DEFAULT_SETTINGS,
  subscribeToActiveServices,
  subscribeToPublishedBlogs,
  subscribeToPublishedTestimonials,
  subscribeToSettings,
} from '../services/contentService';

const SiteContext = createContext(null);

export function SiteProvider({ children }) {
  const [settings, setSettings] = useState(DEFAULT_SETTINGS);
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [services, setServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [blogs, setBlogs] = useState([]);
  const [loading, setLoading] = useState(true);

  const [enquiryModal, setEnquiryModal] = useState({
    open: false,
    enquiryType: 'Product Enquiry',
    productId: '',
    productName: '',
  });

  useEffect(() => {
    let mounted = true;
    const unsubSettings = subscribeToSettings((data) => {
      if (mounted) setSettings(data);
    });
    const unsubProducts = subscribeToActiveProducts((data) => {
      if (mounted) {
        setProducts(data);
        setLoading(false);
      }
    });
    const unsubCategories = subscribeToActiveCategories((data) => {
      if (mounted) setCategories(data);
    });
    const unsubServices = subscribeToActiveServices((data) => {
      if (mounted) setServices(data);
    });
    const unsubTestimonials = subscribeToPublishedTestimonials((data) => {
      if (mounted) setTestimonials(data);
    });
    const unsubBlogs = subscribeToPublishedBlogs((data) => {
      if (mounted) setBlogs(data);
    });

    const fallbackTimer = setTimeout(() => {
      if (mounted) setLoading(false);
    }, 1500);

    return () => {
      mounted = false;
      clearTimeout(fallbackTimer);
      unsubSettings();
      unsubProducts();
      unsubCategories();
      unsubServices();
      unsubTestimonials();
      unsubBlogs();
    };
  }, []);

  const openEnquiryModal = ({
    enquiryType = 'Product Enquiry',
    productId = '',
    productName = '',
  } = {}) => {
    setEnquiryModal({
      open: true,
      enquiryType,
      productId,
      productName,
    });
  };

  const closeEnquiryModal = () => {
    setEnquiryModal((prev) => ({ ...prev, open: false }));
  };

  return (
    <SiteContext.Provider
      value={{
        settings,
        products,
        categories,
        services,
        testimonials,
        blogs,
        loading,
        enquiryModal,
        openEnquiryModal,
        closeEnquiryModal,
      }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error('useSite must be used inside SiteProvider');
  }
  return ctx;
}
