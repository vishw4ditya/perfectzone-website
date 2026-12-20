import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from 'firebase/firestore';
import { db, isFirebaseConfigured } from './firebase';

export const ENQUIRY_STATUSES = [
  'New',
  'Contacted',
  'In Progress',
  'Completed',
  'Cancelled',
];

export const subscribeToEnquiries = (callback) => {
  if (!isFirebaseConfigured || !db) {
    callback([]);
    return () => {};
  }
  return onSnapshot(
    collection(db, 'enquiries'),
    (snap) => {
      const items = snap.docs
        .map((d) => ({ id: d.id, ...d.data() }))
        .sort((a, b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
      callback(items);
    },
    (err) => console.error('Enquiries error:', err)
  );
};

export const updateEnquiryStatus = async (id, status) => {
  await updateDoc(doc(db, 'enquiries', id), { status });
};

export const deleteEnquiry = async (id) => {
  await deleteDoc(doc(db, 'enquiries', id));
};
