'use client';

import { useResolvedMediaUrl } from '@/src/lib/mediaDb';

export function ResolvedImg({
  src,
  alt,
  className,
  loading,
  decoding,
  draggable,
}: {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  draggable?: boolean;
}) {
  const url = useResolvedMediaUrl(src);
  if (!url) return null;
  return (
    <img
      src={url}
      alt={alt}
      loading={loading}
      decoding={decoding}
      draggable={draggable}
      className={className}
    />
  );
}
