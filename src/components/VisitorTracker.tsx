'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function VisitorTracker() {
  const pathname = usePathname();

  useEffect(() => {
    const track = async () => {
      try {
        await fetch('/api/track-visit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            ip: 'tracked',
            device: navigator.userAgent?.includes('Mobile') ? 'Mobile' : 'Desktop',
            browser: navigator.userAgent?.includes('Chrome') ? 'Chrome' 
              : navigator.userAgent?.includes('Firefox') ? 'Firefox'
              : navigator.userAgent?.includes('Safari') ? 'Safari'
              : 'Unknown',
            path: pathname,
          }),
        });
      } catch {}
    };

    // Wait a moment to ensure page load is registered
    const timeout = setTimeout(track, 500);
    return () => clearTimeout(timeout);
  }, [pathname]);

  return null;
}
