'use client';

import { Analytics, ConsentBanner } from '@chirag127/consent';
import { PRIVACY_URL } from '@/lib/site';

/** Consent banner plus analytics. Cloudflare Web Analytics is cookieless; GA4, Clarity, PostHog only after consent. */
export function Consent() {
  const posthogKey = process.env.NEXT_PUBLIC_POSTHOG_KEY;
  const posthogHost = process.env.NEXT_PUBLIC_POSTHOG_HOST;
  return (
    <>
      <ConsentBanner privacyHref={PRIVACY_URL} />
      <Analytics
        cloudflareToken={process.env.NEXT_PUBLIC_CF_BEACON_TOKEN}
        ga4Id={process.env.NEXT_PUBLIC_GA4_ID}
        clarityId={process.env.NEXT_PUBLIC_CLARITY_ID}
        posthog={posthogKey && posthogHost ? { key: posthogKey, host: posthogHost } : undefined}
      />
    </>
  );
}
