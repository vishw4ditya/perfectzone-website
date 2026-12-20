import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  onSnapshot,
  query,
  serverTimestamp,
  updateDoc,
  where,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const subscribeToProducts = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    collection(db, 'products'),
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
      callback(items);
    },
    (err) => console.error('Products error:', err)
  );
};

export const getProductById = async (id) => {
  if (!db || !id) return null;
  const snap = await getDoc(doc(db, 'products', id));
  if (!snap.exists()) return null;
  return { id: snap.id, ...snap.data() };
};

export const ensureUniqueProductSlug = async (slug, excludeId = null) => {
  if (!db) return;
  const q = query(collection(db, 'products'), where('slug', '==', slug));
  const snap = await getDocs(q);
  const conflict = snap.docs.find((d) => d.id !== excludeId);
  if (conflict) {
    throw new Error(`A product with slug "${slug}" already exists.`);
  }
};

export const createProduct = async (data) => {
  await ensureUniqueProductSlug(data.slug);
  const ref = await addDoc(collection(db, 'products'), {
    ...data,
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateProduct = async (id, data) => {
  await ensureUniqueProductSlug(data.slug, id);
  await updateDoc(doc(db, 'products', id), {
    ...data,
    updatedAt: serverTimestamp(),
  });
};

export const deleteProduct = async (id) => {
  await deleteDoc(doc(db, 'products', id));
};

// Categories
export const subscribeToCategories = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    collection(db, 'categories'),
    (snap) => {
      callback(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
    },
    (err) => console.error('Categories error:', err)
  );
};

export const createCategory = async (data) => {
  const ref = await addDoc(collection(db, 'categories'), {
    ...data,
    createdAt: serverTimestamp(),
  });
  return ref.id;
};

export const updateCategory = async (id, data) => {
  await updateDoc(doc(db, 'categories', id), data);
};

export const deleteCategory = async (id) => {
  await deleteDoc(doc(db, 'categories', id));
};
