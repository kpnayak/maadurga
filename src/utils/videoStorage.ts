// IndexedDB helper to save and load user-uploaded hero video files reliably
const DB_NAME = 'PundalPujaMediaDB';
const STORE_NAME = 'videos';

export function openVideoDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, 1);
    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => reject(request.error);
  });
}

export async function saveHeroVideoBlob(file: File): Promise<string> {
  const db = await openVideoDB();
  return new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    const request = store.put(file, 'customHeroVideo');
    request.onsuccess = () => {
      const url = URL.createObjectURL(file);
      resolve(url);
    };
    request.onerror = () => reject(request.error);
  });
}

export async function getHeroVideoBlobUrl(): Promise<string | null> {
  try {
    const db = await openVideoDB();
    return new Promise((resolve) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const request = store.get('customHeroVideo');
      request.onsuccess = () => {
        const result = request.result;
        if (result && result instanceof Blob) {
          resolve(URL.createObjectURL(result));
        } else {
          resolve(null);
        }
      };
      request.onerror = () => resolve(null);
    });
  } catch {
    return null;
  }
}

export async function clearCustomHeroVideo(): Promise<void> {
  try {
    const db = await openVideoDB();
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const store = tx.objectStore(STORE_NAME);
    store.delete('customHeroVideo');
  } catch (e) {
    console.warn('Error clearing video DB:', e);
  }
}
