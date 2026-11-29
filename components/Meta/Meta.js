import Head from "next/head";
import { METADATA } from "../../constants";

const Meta = () => (
  <Head>
    <title>{METADATA.title}</title>
    <meta name="description" content={METADATA.description} />
    <meta name="keywords" content={METADATA.keywords} />
    <meta name="robots" content="index,follow" />
    <meta httpEquiv="Content-Type" content="text/html; charset=utf-8" />
    <meta name="language" content={METADATA.language} />
    <meta name="author" content={METADATA.author} />
    <meta name="theme-color" content={METADATA.themeColor} />
    <meta httpEquiv="content-language" content="en" />
    {METADATA.siteUrl && <link rel="canonical" href={METADATA.siteUrl} />}

    {/* Open Graph / Facebook */}
    <meta property="og:locale" content="en_US" />
    <meta property="og:type" content="website" />
    <meta property="og:title" content={METADATA.title} />
    <meta property="og:description" content={METADATA.description} />
    {METADATA.image && <meta property="og:image" content={METADATA.image} />}
    {METADATA.siteUrl && <meta property="og:url" content={METADATA.siteUrl} />}
    <meta property="og:site_name" content={METADATA.title} />

    {/* Twitter */}
    <meta name="twitter:card" content="summary_large_image" />
    <meta name="twitter:title" content={METADATA.title} />
    <meta name="twitter:description" content={METADATA.description} />
    {METADATA.twitterHandle && (
      <meta name="twitter:site" content={METADATA.twitterHandle} />
    )}
    {METADATA.twitterHandle && (
      <meta name="twitter:creator" content={METADATA.twitterHandle} />
    )}
    {METADATA.siteUrl && (
      <meta name="twitter:url" content={METADATA.siteUrl} />
    )}
    {METADATA.image && <meta name="twitter:image" content={METADATA.image} />}

    <link rel="icon" type="image/svg+xml" href="/logo.svg" />
    <link rel="apple-touch-icon" href="/logo.svg" />
    <meta name="msapplication-TileColor" content="#7000FF" />
    <link rel="manifest" href="/manifest.json" />

    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "Person",
          name: METADATA.author,
          ...(METADATA.siteUrl ? { url: METADATA.siteUrl } : {}),
          jobTitle: "Software Developer | AI/ML Enthusiast",
          address: {
            "@type": "PostalAddress",
            addressLocality: "Bengaluru",
            addressCountry: "India",
          },
          sameAs: [
            "https://github.com/varuns1602-D",
            "https://linkedin.com/in/varun-s-180a5934b",
          ],
        }),
      }}
    />
  </Head>
);

export default Meta;
