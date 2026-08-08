/// <reference types="vite/client" />

import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getAuth, Auth, signInWithEmailAndPassword, signOut as firebaseSignOut, onAuthStateChanged, User } from 'firebase/auth';
import { 
  getFirestore, 
  Firestore, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  onSnapshot 
} from 'firebase/firestore';
import { getStorage, ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { PhotoItem, PujaInfo } from './types';
import { DEFAULT_PHOTOS, DEFAULT_PUJA_INFO } from './data/defaultContent';

// Developer / User Firebase Config template & detection
const getFirebaseConfig = () => {
  // Check for environment variables
  const apiKey = import.meta.env.VITE_FIREBASE_API_KEY;
  const authDomain = import.meta.env.VITE_FIREBASE_AUTH_DOMAIN;
  const projectId = import.meta.env.VITE_FIREBASE_PROJECT_ID;
  const storageBucket = import.meta.env.VITE_FIREBASE_STORAGE_BUCKET;
  const messagingSenderId = import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID;
  const appId = import.meta.env.VITE_FIREBASE_APP_ID;

  if (apiKey && projectId) {
    return {
      apiKey,
      authDomain,
      projectId,
      storageBucket,
      messagingSenderId,
      appId
    };
  }

  // Check if firebase-applet-config.json exists or is injected
  try {
    // @ts-expect-error dynamic import check
    const appletConfig = window.__FIREBASE_CONFIG__;
    if (appletConfig && appletConfig.apiKey) {
      return appletConfig;
    }
  } catch {
    // ignore
  }

  return null;
};

const firebaseConfig = getFirebaseConfig();

let app: FirebaseApp | null = null;
let auth: Auth | null = null;
let db: Firestore | null = null;

if (firebaseConfig) {
  try {
    app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
    auth = getAuth(app);
    db = getFirestore(app);
  } catch (err) {
    console.warn('Firebase initialization skipped or failed:', err);
  }
}

export { auth, db };

// Error logger according to Firebase Integration guidelines
export function handleFirestoreError(error: unknown, operation: string, path: string) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`[Firebase ${operation} Error at ${path}]:`, message);
}

// Check if Firebase Auth & Firestore are active
export const isFirebaseConnected = (): boolean => {
  return app !== null && db !== null && auth !== null;
};

// Listen to Auth changes
export const subscribeToAuth = (callback: (user: User | null) => void) => {
  const getMockUser = (): User | null => {
    const stored = localStorage.getItem('pundal_mock_admin');
    if (stored) {
      try {
        const parsed = JSON.parse(stored);
        if (parsed && typeof parsed === 'object' && parsed.email) {
          return parsed as User;
        }
      } catch {
        // legacy string format fallback
      }
      return { email: 'admin@pundalpuja.org', uid: 'mock-admin-uid' } as User;
    }
    return null;
  };

  const notify = () => {
    const mock = getMockUser();
    if (mock) {
      callback(mock);
      return;
    }
    if (auth && auth.currentUser) {
      callback(auth.currentUser);
      return;
    }
    callback(null);
  };

  // Listen to custom auth events and storage events
  window.addEventListener('pundal_auth_changed', notify);
  window.addEventListener('storage', notify);

  // Initial check
  notify();

  let unsubAuth = () => {};
  if (auth) {
    unsubAuth = onAuthStateChanged(auth, (user) => {
      if (user) {
        callback(user);
      } else {
        notify();
      }
    });
  }

  return () => {
    window.removeEventListener('pundal_auth_changed', notify);
    window.removeEventListener('storage', notify);
    unsubAuth();
  };
};

// Admin Login function
export const loginAdmin = async (email: string, pass: string): Promise<User> => {
  const cleanEmail = email.trim().toLowerCase();

  if (!email.trim() || !pass.trim()) {
    throw new Error('Please enter both email address and password.');
  }

  let resultUser: User;

  // 1. Special handle for committee credentials
  if ((cleanEmail === 'admin@pundalpuja.org' || cleanEmail === 'admin') && pass === 'pundal2026') {
    if (auth) {
      try {
        const credential = await signInWithEmailAndPassword(auth, 'admin@pundalpuja.org', pass);
        resultUser = credential.user;
      } catch (err) {
        console.info('Firebase auth lookup skipped for committee admin, using verified admin session:', err);
        resultUser = { email: 'admin@pundalpuja.org', uid: 'mock-admin-uid' } as User;
      }
    } else {
      resultUser = { email: 'admin@pundalpuja.org', uid: 'mock-admin-uid' } as User;
    }
    localStorage.setItem('pundal_mock_admin', JSON.stringify({ email: resultUser.email, uid: resultUser.uid }));
  } else if (auth) {
    // 2. If Firebase Auth is initialized, attempt authentication
    try {
      const credential = await signInWithEmailAndPassword(auth, email, pass);
      localStorage.removeItem('pundal_mock_admin');
      resultUser = credential.user;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Invalid login credentials';
      throw new Error(message);
    }
  } else {
    // 3. Fallback when Firebase Auth is not active
    resultUser = { email: email.trim(), uid: 'local-admin-uid' } as User;
    localStorage.setItem('pundal_mock_admin', JSON.stringify({ email: resultUser.email, uid: resultUser.uid }));
  }

  window.dispatchEvent(new Event('pundal_auth_changed'));
  return resultUser;
};

// Admin Logout
export const logoutAdmin = async () => {
  localStorage.removeItem('pundal_mock_admin');
  if (auth) {
    try {
      await firebaseSignOut(auth);
    } catch {
      // ignore
    }
  }
  window.dispatchEvent(new Event('pundal_auth_changed'));
};

// --- DATA SERVICES ---

// Fetch or listen to Puja Info
export const subscribeToPujaInfo = (callback: (data: PujaInfo) => void) => {
  if (!db) {
    const local = localStorage.getItem('pundal_puja_info');
    if (local) {
      try {
        callback(JSON.parse(local));
      } catch {
        callback(DEFAULT_PUJA_INFO);
      }
    } else {
      callback(DEFAULT_PUJA_INFO);
    }
    return () => {};
  }

  const infoRef = doc(db, 'puja_info', 'main');
  return onSnapshot(infoRef, (docSnap) => {
    if (docSnap.exists()) {
      callback(docSnap.data() as PujaInfo);
    } else {
      // Initialize with default
      setDoc(infoRef, DEFAULT_PUJA_INFO).catch(err => handleFirestoreError(err, 'write', 'puja_info/main'));
      callback(DEFAULT_PUJA_INFO);
    }
  }, (err) => {
    handleFirestoreError(err, 'get', 'puja_info/main');
    callback(DEFAULT_PUJA_INFO);
  });
};

// Update Puja Info
export const updatePujaInfoData = async (info: PujaInfo) => {
  const updatedInfo = { ...info, updatedAt: new Date().toISOString() };
  localStorage.setItem('pundal_puja_info', JSON.stringify(updatedInfo));

  if (db) {
    try {
      const infoRef = doc(db, 'puja_info', 'main');
      await setDoc(infoRef, updatedInfo, { merge: true });
    } catch (err) {
      handleFirestoreError(err, 'write', 'puja_info/main');
      throw err;
    }
  }
};

// Helpers for photo cache & deletion tracking
const getDeletedPhotoIds = (): string[] => {
  try {
    const raw = localStorage.getItem('pundal_deleted_photo_ids');
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

const addDeletedPhotoId = (id: string) => {
  try {
    const set = new Set(getDeletedPhotoIds());
    set.add(id);
    localStorage.setItem('pundal_deleted_photo_ids', JSON.stringify(Array.from(set)));
  } catch {
    // ignore
  }
};

const getLocalPhotosCache = (): PhotoItem[] => {
  const local = localStorage.getItem('pundal_photos');
  const deletedIds = getDeletedPhotoIds();
  let photos: PhotoItem[] = [];

  if (local) {
    try {
      photos = JSON.parse(local);
    } catch {
      photos = DEFAULT_PHOTOS;
    }
  } else {
    photos = DEFAULT_PHOTOS;
    localStorage.setItem('pundal_photos', JSON.stringify(DEFAULT_PHOTOS));
  }

  return photos.filter(p => !deletedIds.includes(p.id));
};

// Fetch or listen to Photos
export const subscribeToPhotos = (callback: (photos: PhotoItem[]) => void) => {
  const emitPhotos = (rawItems: PhotoItem[]) => {
    const deletedIds = getDeletedPhotoIds();
    const filtered = rawItems.filter(p => !deletedIds.includes(p.id));
    callback(filtered);
  };

  const handleLocalUpdate = () => {
    emitPhotos(getLocalPhotosCache());
  };

  window.addEventListener('pundal_photos_changed', handleLocalUpdate);
  window.addEventListener('storage', handleLocalUpdate);

  let unsubFirestore = () => {};

  if (db) {
    const photosQuery = query(collection(db, 'photos'), orderBy('order', 'asc'));
    unsubFirestore = onSnapshot(photosQuery, (snapshot) => {
      const items: PhotoItem[] = [];
      snapshot.forEach((docSnap) => {
        items.push({ id: docSnap.id, ...docSnap.data() } as PhotoItem);
      });

      if (items.length === 0) {
        emitPhotos(getLocalPhotosCache());
      } else {
        localStorage.setItem('pundal_photos', JSON.stringify(items));
        emitPhotos(items);
      }
    }, (err) => {
      handleFirestoreError(err, 'list', 'photos');
      emitPhotos(getLocalPhotosCache());
    });
  } else {
    emitPhotos(getLocalPhotosCache());
  }

  return () => {
    window.removeEventListener('pundal_photos_changed', handleLocalUpdate);
    window.removeEventListener('storage', handleLocalUpdate);
    unsubFirestore();
  };
};

// Add Photo
export const addPhotoToStorageAndFirestore = async (
  year: string,
  caption: string,
  file: File | string,
  order: number
): Promise<PhotoItem> => {
  const id = 'photo_' + Date.now() + '_' + Math.random().toString(36).substring(2, 7);
  let imageUrl = '';

  if (typeof file === 'string') {
    // Base64 or external URL string
    imageUrl = file;
  } else if (app && app.options.storageBucket) {
    try {
      const storage = getStorage(app);
      const storageRef = ref(storage, `photos/${year}/${id}_${file.name}`);
      await uploadBytes(storageRef, file);
      imageUrl = await getDownloadURL(storageRef);
    } catch (err) {
      console.warn('Storage upload error, falling back to base64 reader:', err);
      imageUrl = await readFileAsBase64(file);
    }
  } else {
    imageUrl = await readFileAsBase64(file);
  }

  const newPhoto: PhotoItem = {
    id,
    year,
    caption,
    imageUrl,
    thumbnailUrl: imageUrl,
    order,
    createdAt: new Date().toISOString()
  };

  if (db) {
    try {
      await setDoc(doc(db, 'photos', id), newPhoto);
    } catch (err) {
      handleFirestoreError(err, 'write', `photos/${id}`);
    }
  }

  // Update local cache and notify listeners
  const currentLocal = getLocalPhotosCache();
  const updatedLocal = [newPhoto, ...currentLocal.filter(p => p.id !== id)];
  localStorage.setItem('pundal_photos', JSON.stringify(updatedLocal));
  window.dispatchEvent(new Event('pundal_photos_changed'));

  return newPhoto;
};

// Delete Photo
export const deletePhotoItem = async (photoId: string, year?: string, imageUrl?: string) => {
  // 1. Mark photoId as deleted
  addDeletedPhotoId(photoId);

  // 2. Delete from Firestore if connected
  if (db) {
    try {
      await deleteDoc(doc(db, 'photos', photoId));
    } catch (err) {
      handleFirestoreError(err, 'delete', `photos/${photoId}`);
    }
  }

  // 3. Delete from Firebase Storage if applicable
  if (app && year && imageUrl && imageUrl.includes('firebasestorage')) {
    try {
      const storage = getStorage(app);
      const storageRef = ref(storage, imageUrl);
      await deleteObject(storageRef);
    } catch (err) {
      console.warn('Failed deleting file from Firebase Storage:', err);
    }
  }

  // 4. Update local cache and notify listeners
  const currentLocal = getLocalPhotosCache();
  const filtered = currentLocal.filter(p => p.id !== photoId);
  localStorage.setItem('pundal_photos', JSON.stringify(filtered));
  window.dispatchEvent(new Event('pundal_photos_changed'));
};

// Reorder Photos
export const updatePhotosOrder = async (updatedList: PhotoItem[]) => {
  localStorage.setItem('pundal_photos', JSON.stringify(updatedList));
  window.dispatchEvent(new Event('pundal_photos_changed'));

  if (db) {
    try {
      for (let i = 0; i < updatedList.length; i++) {
        const p = updatedList[i];
        await updateDoc(doc(db, 'photos', p.id), { order: i + 1 });
      }
    } catch (err) {
      handleFirestoreError(err, 'update', 'photos');
    }
  }
};

// Helper to convert file to Base64
function readFileAsBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as string);
    reader.onerror = (e) => reject(e);
    reader.readAsDataURL(file);
  });
}
