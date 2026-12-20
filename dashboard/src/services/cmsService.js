import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

// Services
export const subscribeToServices = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  return onSnapshot(collection(db, 'services'), (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};

export const createService = async (data) => {
  const ref = await addDoc(collection(db, 'services'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateService = async (id, data) => {
  await updateDoc(doc(db, 'services', id), data);
};

export const deleteService = async (id) => {
  await deleteDoc(doc(db, 'services', id));
};

// Testimonials
export const subscribeToTestimonials = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  return onSnapshot(collection(db, 'testimonials'), (snap) => {
    callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
  });
};

export const createTestimonial = async (data) => {
  const ref = await addDoc(collection(db, 'testimonials'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateTestimonial = async (id, data) => {
  await updateDoc(doc(db, 'testimonials', id), data);
};

export const deleteTestimonial = async (id) => {
  await deleteDoc(doc(db, 'testimonials', id));
};

// Blogs
export const subscribeToBlogs = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  return onSnapshot(collection(db, 'blogs'), (snap) => {
    const items = snap.docs
      .map((d) => ({ id: d.id, ...d.data() }))
      .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
    callback(items);
  });
};

const ensureUniqueBlogSlug = async (slug, excludeId = null) => {
  const q = query(collection(db, 'blogs'), where('slug', '==', slug));
  const snap = await getDocs(q);
  const conflict = snap.docs.find((d) => d.id !== excludeId);
  if (conflict) {
    throw new Error(`A blog post with slug "${slug}" already exists.`);
  }
};

export const createBlog = async (data) => {
  await ensureUniqueBlogSlug(data.slug);
  const ref = await addDoc(collection(db, 'blogs'), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateBlog = async (id, data) => {
  await ensureUniqueBlogSlug(data.slug, id);
  await updateDoc(doc(db, 'blogs', id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const deleteBlog = async (id) => {
  await deleteDoc(doc(db, 'blogs', id));
};

// Website Settings
export const subscribeToSettings = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback({});
    return () => {};
  }
  return onSnapshot(collection(db, 'settings'), (snap) => {
    const map = {};
    snap.docs.forEach((d) => {
      map[d.id] = d.data();
    });
    callback(map);
  });
};

export const saveSettingsDoc = async (docId, data) => {
  await setDoc(doc(db, 'settings', docId), data, { merge: true });
};

// Intentional Demo Seed
export const seedDemoData = async () => {
  if (!db) throw new Error('Firestore is not initialized.');

  const catDomestic = await addDoc(collection(db, 'categories'), {
    name: 'Domestic RO',
    imageUrl: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    createdAt: serverTimestamp(),
  });

  const catCommercial = await addDoc(collection(db, 'categories'), {
    name: 'Commercial RO',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=600&q=80',
    isActive: true,
    createdAt: serverTimestamp(),
  });

  await addDoc(collection(db, 'products'), {
    name: 'PerfectZone AquaPro 7-Stage RO+UV',
    slug: 'perfectzone-aquapro-7-stage-ro-uv',
    categoryId: catDomestic.id,
    shortDescription: 'Advanced 7-stage RO + UV + Copper Mineralizer for home kitchens.',
    description: 'Designed for Indian borewell and municipal water up to 2000 ppm TDS. Includes smart LED purity indicator and 10L food-grade tank.',
    imageUrl: 'https://images.unsplash.com/photo-1585659722983-3a675dabf23d?auto=format&fit=crop&w=800&q=80',
    galleryImages: [
      'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80',
    ],
    price: 16999,
    discountPrice: 13499,
    features: ['RO + UV + UF Purification', 'Active Copper Mineralizer', '10L Detachable Tank', 'Auto-Flush Membrane'],
    filtrationStages: '7 Stages',
    specifications: { Capacity: '10 Litres', 'Purification Rate': '15 LPH', 'Input TDS': 'Up to 2000 ppm' },
    warranty: '1 Year Comprehensive',
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await addDoc(collection(db, 'products'), {
    name: 'PerfectZone Alkaline PureMax',
    slug: 'perfectzone-alkaline-puremax',
    categoryId: catDomestic.id,
    shortDescription: 'pH-balanced alkaline RO purifier with digital TDS display.',
    description: 'Delivers antioxidant-rich alkaline water (pH 7.5 - 8.5) with zero water wastage recovery system.',
    imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=800&q=80',
    galleryImages: [],
    price: 19999,
    discountPrice: 15999,
    features: ['Alkaline pH Boost', 'Digital TDS Monitor', 'UV LED Tank Sanitization'],
    filtrationStages: '8 Stages',
    specifications: { Capacity: '12 Litres', 'Purification Rate': '18 LPH', 'Power': '36W' },
    warranty: '2 Years',
    isActive: true,
    isFeatured: true,
    displayOrder: 2,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  await addDoc(collection(db, 'products'), {
    name: 'PerfectZone Commercial 50 LPH Plant',
    slug: 'perfectzone-commercial-50-lph',
    categoryId: catCommercial.id,
    shortDescription: 'Heavy-duty stainless steel RO system for offices and schools.',
    description: 'High-recovery commercial RO plant built with SS-304 skid and dual industrial membranes.',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80',
    galleryImages: [],
    price: 42000,
    discountPrice: 37500,
    features: ['50 LPH Output', 'SS-304 Skid Frame', 'Low-Pressure Auto Cutoff'],
    filtrationStages: '6 Stages',
    specifications: { 'Output': '50 LPH', 'Membrane': '2x 400 GPD' },
    warranty: '1 Year Onsite',
    isActive: true,
    isFeatured: true,
    displayOrder: 3,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });

  const demoServices = [
    {
      title: 'Water Purifier Installation',
      description: 'Certified technician wall-mount or under-sink installation with full TDS calibration.',
      imageUrl: 'https://images.unsplash.com/photo-1581092160607-ee22621dd758?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      title: 'RO Maintenance & Filter Change',
      description: 'Scheduled sediment, carbon, and RO membrane replacement with genuine cartridges.',
      imageUrl: 'https://images.unsplash.com/photo-1581092918056-0c4c3acd3789?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
    {
      title: 'Annual Maintenance Contract (AMC)',
      description: 'Year-round peace of mind covering unlimited breakdown visits and periodic filter kits.',
      imageUrl: 'https://images.unsplash.com/photo-1559827260-dc66d52bef19?auto=format&fit=crop&w=700&q=80',
      isActive: true,
    },
  ];
  for (const s of demoServices) {
    await addDoc(collection(db, 'services'), { ...s, createdAt: serverTimestamp() });
  }

  await addDoc(collection(db, 'testimonials'), {
    name: 'Ananya Sharma',
    location: 'Bengaluru',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=300&q=80',
    review: 'Our borewell water had 950 TDS. PerfectZone AquaPro brought it down to 65 ppm and the water tastes naturally sweet!',
    isPublished: true,
    createdAt: serverTimestamp(),
  });

  await addDoc(collection(db, 'blogs'), {
    title: 'What Is the Ideal TDS Level for Drinking Water?',
    slug: 'ideal-tds-level-for-drinking-water',
    shortDescription: 'Learn how Total Dissolved Solids affect taste and health, and what TDS range is safest for your family.',
    content: 'Total Dissolved Solids (TDS) measure the combined content of minerals, salts, and metals dissolved in water. According to WHO and BIS guidelines, drinking water with TDS between 50 and 150 ppm offers the best balance of purity and essential minerals.',
    imageUrl: 'https://images.unsplash.com/photo-1548839140-29a749e1cf4d?auto=format&fit=crop&w=800&q=80',
    isPublished: true,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
};
