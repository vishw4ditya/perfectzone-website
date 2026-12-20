import {
  collection,
  query,
  where,
  onSnapshot,
  getDocs,
  limit,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const subscribeToActiveProducts = (callback, onError) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }

  const q = query(collection(db, 'products'), where('isActive', '==', true));

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs
        .map((doc) => ({ id: doc.id, ...doc.data() }))
        .sort((a, b) => (a.displayOrder ?? 999) - (b.displayOrder ?? 999));
      callback(items);
    },
    (err) => {
      console.error('Error subscribing to products:', err);
      if (onError) onError(err);
    }
  );
};

export const getProductBySlug = async (slug) => {
  if (!isFirebaseConfigured || !db || !slug) return null;
  const q = query(
    collection(db, 'products'),
    where('slug', '==', slug),
    where('isActive', '==', true),
    limit(1)
  );
  const snap = await getDocs(q);
  if (snap.empty) return null;
  const d = snap.docs[0];
  return { id: d.id, ...d.data() };
};

export const subscribeToActiveCategories = (callback, onError) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }

  const q = query(collection(db, 'categories'), where('isActive', '==', true));

  return onSnapshot(
    q,
    (snapshot) => {
      const items = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      callback(items);
    },
    (err) => {
      console.error('Error subscribing to categories:', err);
      if (onError) onError(err);
    }
  );
};
