import { useEffect, useState, type ImgHTMLAttributes } from 'react';

interface SafeImageProps extends ImgHTMLAttributes<HTMLImageElement> {
  readonly fallbackSrc?: string;
}

const DEFAULT_FALLBACK = '/pawora-video-poster-1.jpg';

export function SafeImage({
  src,
  fallbackSrc = DEFAULT_FALLBACK,
  alt = 'PAWORA Pet Enrichment',
  onError,
  ...rest
}: SafeImageProps) {
  const [resolvedSrc, setResolvedSrc] = useState<string>(src ?? fallbackSrc);

  useEffect(() => {
    setResolvedSrc(src ?? fallbackSrc);
  }, [src, fallbackSrc]);

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      onError={(event) => {
        if (resolvedSrc !== fallbackSrc) {
          setResolvedSrc(fallbackSrc);
        }
        onError?.(event);
      }}
      {...rest}
    />
  );
}
