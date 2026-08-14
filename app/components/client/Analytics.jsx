'use client';

import { useEffect } from 'react';
import ReactGA from 'react-ga4';

export default function Analytics() {
  useEffect(() => {
    const gaId = process.env.NEXT_PUBLIC_GA_ID;

    if (!gaId) {
      return;
    }

    const timeoutId = setTimeout(() => {
      ReactGA.initialize(gaId);
      ReactGA.send({ hitType: 'pageview', page: '/', title: 'Home' });
    }, 100);

    return () => clearTimeout(timeoutId);
  }, []);

  return null;
}
