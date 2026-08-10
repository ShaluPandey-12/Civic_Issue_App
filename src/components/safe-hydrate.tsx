'use client';

import { useState, useEffect } from 'react';

// Renders its children only after hydration so server-rendered and
// client-rendered output can never disagree (dates and times formatted
// from absolute timestamps differ between the server and client).
export function SafeHydrate({ children }: { children: React.ReactNode }) {
  const [isHydrated, setIsHydrated] = useState(false);
  useEffect(() => {
    setIsHydrated(true);
  }, []);
  return isHydrated ? <>{children}</> : null;
}
