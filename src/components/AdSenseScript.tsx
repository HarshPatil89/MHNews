import Script from "next/script";

const client = process.env.NEXT_PUBLIC_ADSENSE_CLIENT;

/**
 * Loads the AdSense script when NEXT_PUBLIC_ADSENSE_CLIENT is set (e.g. ca-pub-xxxxxxxx).
 * Add your publisher ID in .env.local after AdSense approval.
 */
export function AdSenseScript() {
  if (!client) return null;
  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${client}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
