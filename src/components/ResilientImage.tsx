import {useState} from 'react';

interface ResilientImageProps {
  src: string;
  fallbackSrc: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async' | 'auto';
  fetchPriority?: 'high' | 'low' | 'auto';
  fallbackClassName?: string;
}

export function ResilientImage({
  src,
  fallbackSrc,
  alt,
  className = '',
  loading = 'eager',
  decoding = 'async',
  fetchPriority = 'auto',
  fallbackClassName = 'bg-gradient-to-br from-[#f88bb8] via-[#f1b8d8] to-[#dfcde2]',
}: ResilientImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [exhausted, setExhausted] = useState(false);

  const handleError = () => {
    if (currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
    } else {
      setExhausted(true);
    }
  };

  if (exhausted) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full ${fallbackClassName}`}
      />
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={loading}
      decoding={decoding}
      fetchPriority={fetchPriority}
      onError={handleError}
      className={className}
    />
  );
}
