import React, { useState, useEffect } from 'react';
import { ImageOff } from 'lucide-react';

export default function BlurImage({
  src,
  alt = 'Foto Tokoh Terkenal',
  blurAmount = 25,
  isRevealed = false,
  wikiTitle = ''
}) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [resolvedSrc, setResolvedSrc] = useState(src || '');
  const [fallbackTried, setFallbackTried] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setHasError(false);
    setIsLoading(true);
    setResolvedSrc(src || '');
    setFallbackTried(false);

    const resolveImage = async () => {
      if (src) return;
      const title = String(wikiTitle || alt || '').trim();
      if (!title) {
        if (!cancelled) {
          setIsLoading(false);
          setHasError(true);
        }
        return;
      }
      try {
        const response = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&format=json&formatversion=2&prop=pageimages&piprop=thumbnail&pithumbsize=600&redirects=1&titles=${encodeURIComponent(
            title.replace(/ /g, '_')
          )}&origin=*`,
          { headers: { Accept: 'application/json' } }
        );
        if (response.ok) {
          const data = await response.json();
          const imageUrl = data?.query?.pages?.[0]?.thumbnail?.source;
          if (imageUrl && !cancelled) {
            setResolvedSrc(imageUrl);
            setIsLoading(true);
            setHasError(false);
            return;
          }
        }
      } catch {
        // Fallback ke pencarian di bawah
      }
      try {
        const response = await fetch(
          `https://en.wikipedia.org/w/api.php?action=query&generator=search&gsrsearch=${encodeURIComponent(
            title
          )}&gsrnamespace=0&gsrlimit=1&prop=pageimages&piprop=thumbnail&pithumbsize=600&format=json&origin=*`,
          { headers: { Accept: 'application/json' } }
        );
        if (response.ok) {
          const data = await response.json();
          const pages = Object.values(data?.query?.pages || {});
          const imageUrl = pages[0]?.thumbnail?.source;
          if (imageUrl && !cancelled) {
            setResolvedSrc(imageUrl);
            setIsLoading(true);
            setHasError(false);
            return;
          }
        }
      } catch {
        // Tampilkan fallback jika gagal
      }
      if (!cancelled) {
        setIsLoading(false);
        setHasError(true);
      }
    };

    resolveImage();
    return () => {
      cancelled = true;
    };
  }, [src, alt, wikiTitle]);

  const handleImageError = async () => {
    setIsLoading(false);
    if (!fallbackTried && alt) {
      setFallbackTried(true);
      try {
        const title = String(wikiTitle || alt).replace(/^Ir\.\s*/i, '').trim();
        const response = await fetch(
          `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(
            title.replace(/ /g, '_')
          )}`,
          { headers: { Accept: 'application/json' } }
        );
        if (response.ok) {
          const data = await response.json();
          const fallbackUrl = data?.thumbnail?.source || data?.originalimage?.source;
          if (fallbackUrl && fallbackUrl !== resolvedSrc) {
            setResolvedSrc(fallbackUrl);
            setIsLoading(true);
            setHasError(false);
            return;
          }
        }
      } catch {
        // Biarkan fallback tampil
      }
    }
    setHasError(true);
  };

  return (
    <div
      style={{
        position: 'relative',
        width: '100%',
        aspectRatio: '3 / 4',
        borderRadius: '10px',
        overflow: 'hidden',
        background: '#0b0912',
        border: isRevealed
          ? '1.5px solid #10b981'
          : '1px solid rgba(168, 85, 247, 0.5)'
      }}
    >
      {isLoading && !hasError && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            background: 'linear-gradient(90deg, #120d1d 25%, #221836 50%, #120d1d 75%)',
            backgroundSize: '200% 100%',
            animation: 'shimmer 1.5s infinite linear',
            zIndex: 1
          }}
        >
          <style>{`
            @keyframes shimmer {
              0% { background-position: -200% 0; }
              100% { background-position: 200% 0; }
            }
          `}</style>
        </div>
      )}

      {!hasError && resolvedSrc ? (
        <img
          src={resolvedSrc}
          alt={isRevealed ? alt : 'Misteri Tokoh'}
          onLoad={() => setIsLoading(false)}
          onError={handleImageError}
          style={{
            width: '100%',
            height: '100%',
            objectFit: 'cover',
            objectPosition: 'top center',
            filter: `blur(${blurAmount}px)`,
            transform: isRevealed ? 'scale(1)' : 'scale(1.06)',
            transition: 'filter 0.45s ease-out, transform 0.6s ease-out',
            display: 'block',
            userSelect: 'none',
            pointerEvents: 'none'
          }}
        />
      ) : (
        <div
          style={{
            width: '100%',
            height: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '1rem',
            textAlign: 'center',
            color: '#9ca3af'
          }}
        >
          <ImageOff size={26} />
          <span style={{ fontSize: '0.78rem', marginTop: '0.4rem' }}>
            {isRevealed ? alt : 'Gambar belum tersedia'}
          </span>
        </div>
      )}
    </div>
  );
}