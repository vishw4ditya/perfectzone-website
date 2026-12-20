import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { doc, getDoc } from 'firebase/firestore';
import { auth, db, isFirebaseConfigured } from './firebase';

export const verifyAdminAccount = async (uid) => {
  if (!db || !uid) return null;
  const adminRef = doc(db, 'admins', uid);
  const snap = await getDoc(adminRef);
  if (!snap.exists()) return null;
  const data = snap.data();
  if (data.isActive === false) return null;
  const isAuthorized = data.role === 'perfect' || data.isActive === true;
  if (!isAuthorized) return null;
  return { uid: snap.id, ...data };
};

export const loginAdmin = async (email, password) => {
  if (!isFirebaseConfigured || !auth) {
    throw new Error('Firebase is not configured. Check dashboard/.env.');
  }
  const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
  const profile = await verifyAdminAccount(cred.user.uid);
  if (!profile) {
    await signOut(auth);
    throw new Error(
      'Access denied. This account is not an active PerfectZone administrator.'
    );
  }
  return { user: cred.user, adminProfile: profile };
};

export const logoutAdmin = async () => {
  if (!auth) return;
  await signOut(auth);
};

export const subscribeToAuth = (callback) => {
  if (!isFirebaseConfigured || !auth) {
    callback(null);
    return () => {};
  }

  return onAuthStateChanged(auth, async (user) => {
    if (!user) {
      callback(null);
      return;
    }
    try {
      const profile = await verifyAdminAccount(user.uid);
      if (!profile) {
        await signOut(auth);
        callback(null);
        return;
      }
      callback({ user, adminProfile: profile });
    } catch (err) {
      console.error('Admin verification failed:', err);
      callback(null);
    }
  });
};
