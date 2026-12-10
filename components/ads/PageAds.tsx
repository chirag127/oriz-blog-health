'use client';

// One in-page ad slot below the article. Sensitive pages (frontmatter sensitive: true) render nothing at all:
// no AdsProvider, so the AdSense script is never requested on that page. AI output never appears on this
// site (no runtime AI), so there is nothing else to exclude.
import { AdSlot, AdsProvider } from '@chirag127/ads';

export interface PageAdsProps {
  readonly sensitive: boolean;
}

const ENABLED = process.env.NEXT_PUBLIC_ADS_ENABLED;
const CLIENT = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;
const SLOT = process.env.NEXT_PUBLIC_ADSENSE_SLOT_INPAGE ?? '';

export function PageAds({ sensitive }: PageAdsProps) {
  if (sensitive) return null;
  return (
    <AdsProvider enabled={ENABLED} client={CLIENT}>
      <AdSlot slot={SLOT} />
    </AdsProvider>
  );
}
