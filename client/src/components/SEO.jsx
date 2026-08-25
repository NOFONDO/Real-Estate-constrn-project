import { Helmet } from 'react-helmet-async';

export default function SEO({ title, description, canonical, image }) {
  const fullTitle = title ? `${title} | SCHALOM Construction & Real Estate` : 'SCHALOM Construction & Real Estate Company';
  const desc = description || 'SCHALOM Construction & Real Estate Company   residential and commercial construction, property development and real-estate solutions in Cameroon.';

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={desc} />
      {canonical && <link rel="canonical" href={canonical} />}
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={desc} />
      <meta property="og:type" content="website" />
      {image && <meta property="og:image" content={image} />}
    </Helmet>
  );
}
