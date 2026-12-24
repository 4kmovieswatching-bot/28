'use client';

import { useEffect, useRef, useState } from 'react';

// An <img> that shows `fallback` if the picture cannot load. It also catches images that
// failed before React attached the onError handler (a plain onError can miss those).
export default function SafeImage({ src, alt, className, fallback }) {
  const ref = useRef(null);
  const [ok, setOk] = useState(true);
  useEffect(() => {
    setOk(true);
    const el = ref.current;
    if (el && el.complete && el.naturalWidth === 0) setOk(false);
  }, [src]);
  if (!ok || !src) return fallback;
  return <img ref={ref} src={src} alt={alt} loading="lazy" onError={() => setOk(false)} className={className} />;
}
