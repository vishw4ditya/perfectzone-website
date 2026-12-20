import {
  collection,
  query,
  where,
  onSnapshot,
  addDoc,
  serverTimestamp,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const DEFAULT_SETTINGS = {
  general: {
    companyName: 'PerfectZone',
    logoUrl: '',
    faviconUrl: '',
    footerDescription:
      'PerfectZone delivers advanced RO, UV, and mineral water purification systems engineered for pure, healthy, and great-tasting drinking water across homes and businesses.',
  },
  homepage: {
    heroHeading: 'Professionally Treated Water, All Over Your Home.',
    heroDescription:
      'Experience multi-stage RO + UV + Mineral technology that removes 99.9% of impurities while preserving essential natural minerals for your family.',
    heroImageUrl:
      'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=900&q=80',
    primaryCtaText: 'Explore Products',
    secondaryCtaText: 'Book Free Water Test',
    stats: {
      happyFamilies: 25000,
      productsInstalled: 42000,
      yearsExperience: 12,
      serviceLocations: 85,
    },
  },
  contact: {
    phone: '+91 98765 43210',
    whatsappNumber: '919876543210',
    email: 'care@perfectzone.in',
    address: '204 Aqua Tower, MG Road, Bengaluru, Karnataka 560001',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3887.985!2d77.606!3d12.975!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDU4JzMwLjAiTiA3N8KwMzYnMjEuNiJF!5e0!3m2!1sen!2sin!4v1700000000000',
    socialLinks: {
      facebook: 'https://facebook.com',
      instagram: 'https://instagram.com',
      twitter: 'https://twitter.com',
      linkedin: 'https://linkedin.com',
    },
  },
};

export const subscribeToActiveServices = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, 'services'), where('isActive', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    (err) => console.error('Services subscription error:', err)
  );
};

export const subscribeToPublishedTestimonials = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, 'testimonials'), where('isPublished', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    (err) => console.error('Testimonials subscription error:', err)
  );
};

export const subscribeToPublishedBlogs = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  const q = query(collection(db, 'blogs'), where('isPublished', '==', true));
  return onSnapshot(
    q,
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => {
          const tA = a.createdAt?.seconds || 0;
          const tB = b.createdAt?.seconds || 0;
          return tB - tA;
        });
      callback(items);
    },
    (err) => console.error('Blogs subscription error:', err)
  );
};

export const subscribeToSettings = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback(DEFAULT_SETTINGS);
    return () => {};
  }

  return onSnapshot(
    collection(db, 'settings'),
    (snap) => {
      const merged = {
        general: { ...DEFAULT_SETTINGS.general },
        homepage: {
          ...DEFAULT_SETTINGS.homepage,
          stats: { ...DEFAULT_SETTINGS.homepage.stats },
        },
        contact: {
          ...DEFAULT_SETTINGS.contact,
          socialLinks: { ...DEFAULT_SETTINGS.contact.socialLinks },
        },
      };

      snap.docs.forEach((d) => {
        if (d.id === 'general') {
          merged.general = { ...merged.general, ...d.data() };
        } else if (d.id === 'homepage') {
          const data = d.data();
          merged.homepage = {
            ...merged.homepage,
            ...data,
            stats: { ...merged.homepage.stats, ...(data.stats || {}) },
          };
        } else if (d.id === 'contact') {
          const data = d.data();
          merged.contact = {
            ...merged.contact,
            ...data,
            socialLinks: {
              ...merged.contact.socialLinks,
              ...(data.socialLinks || {}),
            },
          };
        }
      });

      callback(merged);
    },
    (err) => {
      console.error('Settings subscription error:', err);
      callback(DEFAULT_SETTINGS);
    }
  );
};

export const submitEnquiry = async ({
  name,
  phone,
  email = '',
  location = '',
  enquiryType = 'General Enquiry',
  message = '',
  productId = '',
  productName = '',
}) => {
  if (!isFirebaseConfigured || !db) {
    throw new Error('Firebase is not configured. Please check website/.env.');
  }

  const trimmedName = name.trim();
  const trimmedPhone = phone.trim();

  if (trimmedName.length < 2) {
    throw new Error('Please enter a valid name (at least 2 characters).');
  }
  if (!/^[+\d\s()-]{7,20}$/.test(trimmedPhone)) {
    throw new Error('Please enter a valid phone number.');
  }
  if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    throw new Error('Please enter a valid email address.');
  }

  const docRef = await addDoc(collection(db, 'enquiries'), {
    name: trimmedName,
    phone: trimmedPhone,
    email: email.trim(),
    location: location.trim(),
    enquiryType,
    message: message.trim(),
    productId,
    productName,
    status: 'New',
    createdAt: serverTimestamp(),
  });

  return docRef.id;
};
