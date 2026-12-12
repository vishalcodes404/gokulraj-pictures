'use client';

import { useEffect, useState } from 'react';

const DB_NAME = 'gp_media_db_v1';
const STORE_NAME = 'media';
const IDB_PREFIX = 'idb://';

export const MAX_PHOTO_BYTES = 50 * 1024 * 1024; // 50 MB
export const MAX_VIDEO_BYTES = 100 * 1024 * 1024; // 100 MB

const objectUrlCache = new Map<string, string>();

function openMediaDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === 'undefined' || !('indexedDB' in window)) {
      reject(new Error('IndexedDB is not available'));
      return;
    }
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME);
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error || new Error('Failed to open media DB'));
  });
}

/**
 * Stores a File/Blob byte-for-byte in IndexedDB with zero compression or downscaling.
 * Returns an `idb://...` reference string.
 */
export async function saveMediaFile(file: File, kind: 'image' | 'video'): Promise<string> {
  const maxBytes = kind === 'video' ? MAX_VIDEO_BYTES : MAX_PHOTO_BYTES;
  const maxLabel = kind === 'video' ? '100 MB' : '50 MB';
  if (file.size > maxBytes) {
    throw new Error(`File exceeds maximum ${maxLabel} limit (${(file.size / (1024 * 1024)).toFixed(1)} MB).`);
  }

  const key = `media-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
  const db = await openMediaDb();
  await new Promise<void>((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).put(file, key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('Failed to save media'));
  });

  const idbUrl = `${IDB_PREFIX}${key}`;
  const blobUrl = URL.createObjectURL(file);
  objectUrlCache.set(idbUrl, blobUrl);
  return idbUrl;
}

export async function resolveMediaUrl(src: string): Promise<string> {
  if (!src || !src.startsWith(IDB_PREFIX)) return src;
  const cached = objectUrlCache.get(src);
  if (cached) return cached;

  const key = src.slice(IDB_PREFIX.length);
  try {
    const db = await openMediaDb();
    const blob = await new Promise<Blob | undefined>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const req = tx.objectStore(STORE_NAME).get(key);
      req.onsuccess = () => resolve(req.result as Blob | undefined);
      req.onerror = () => reject(req.error);
    });
    if (!blob) return '';
    const blobUrl = URL.createObjectURL(blob);
    objectUrlCache.set(src, blobUrl);
    return blobUrl;
  } catch {
    return '';
  }
}

export function useResolvedMediaUrl(src: string): string {
  const [resolved, setResolved] = useState<string>(() => {
    if (!src) return '';
    if (!src.startsWith(IDB_PREFIX)) return src;
    return objectUrlCache.get(src) || '';
  });

  useEffect(() => {
    if (!src) {
      setResolved('');
      return;
    }
    if (!src.startsWith(IDB_PREFIX)) {
      setResolved(src);
      return;
    }
    const cached = objectUrlCache.get(src);
    if (cached) {
      setResolved(cached);
      return;
    }
    let cancelled = false;
    resolveMediaUrl(src).then((url) => {
      if (!cancelled) setResolved(url);
    });
    return () => {
      cancelled = true;
    };
  }, [src]);

  return resolved;
}
