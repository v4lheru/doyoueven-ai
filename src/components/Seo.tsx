import { degree, certifications } from '@/data/speaking';
import { Helmet } from 'react-helmet-async';
import { markdownPath, origin, trail, type Page } from '@/data/site';
import { servicesSchema } from '@/data/homeSchema';
const companyId = origin + '/#organization';
const company = {
  '@type': 'Organization',
  '@id': companyId,
  name: 'doyoueven.ai',
  alternateName: 'DYE',
  url: origin + '/',
  logo: origin + '/logos/dye.svg',
  contactPoint: { '@type': 'ContactPoint', contactType: 'Inquiries', url: origin + '/contact' },
  founder: {
    '@type': 'Person',
    name: 'Uroš Pešić',
    '@id': origin + '/about#founder',
    image: origin + '/speaking/uros-pesic.png',
    url: origin + '/about',
    sameAs: ['https://www.linkedin.com/in/pesicuros/', 'https://github.com/v4lheru'],
  },
};
function schema(page: Page) {
  const url = origin + page.path;
  const pageId = url + '#webpage';
  const graph: Record<string, unknown>[] = [
    company,
    {
      '@type': 'WebSite',
      '@id': origin + '/#website',
      name: 'doyoueven.ai',
      url: origin + '/',
      publisher: { '@id': companyId },
    },
    {
      '@type': page.type === 'Article' ? 'WebPage' : (page.type ?? 'WebPage'),
      '@id': pageId,
      url,
      name: page.title,
      description: page.description,
      inLanguage: 'en',
      isPartOf: { '@id': origin + '/#website' },
    },
  ];
  if (page.path === '/')
    graph.push({ ...servicesSchema, '@context': undefined, provider: { '@id': companyId } });
  else
    graph.push({
      '@type': 'BreadcrumbList',
      itemListElement: trail(page).map((item, index) => ({
        '@type': 'ListItem',
        position: index + 1,
        name: item.label,
        item: origin + item.path,
      })),
    });
  if (page.path === '/speaking')
    graph.push({
      '@type': 'Person',
      '@id': origin + '/about#founder',
      name: 'Uroš Pešić',
      url: origin + '/about',
      jobTitle: 'AI Workflow Architect',
      alumniOf: { '@type': 'CollegeOrUniversity', name: degree.school },
      hasCredential: [
        { '@type': 'EducationalOccupationalCredential', name: degree.name, credentialCategory: 'Degree' },
        ...certifications.map(([name]) => ({
          '@type': 'EducationalOccupationalCredential',
          name,
          credentialCategory: 'Certificate',
        })),
      ],
      knowsAbout: ['Workflow automation', 'AI engineering', 'AI for data analysts'],
      mainEntityOfPage: { '@id': pageId },
    });
  if (page.service)
    graph.push({
      '@type': 'Service',
      provider: { '@id': companyId },
      name: page.label,
      serviceType: page.service,
      url,
      description: page.description,
      mainEntityOfPage: { '@id': pageId },
    });
  if (page.type === 'Article')
    graph.push({
      '@type': 'Article',
      headline: page.label,
      description: page.description,
      mainEntityOfPage: { '@id': pageId },
      author: { '@id': companyId },
      publisher: { '@id': companyId },
      image: origin + '/og-preview.jpg',
    });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
export default function Seo({ page }: { page: Page }) {
  const { title, description, path } = page;
  const url = origin + path;
  const found = path !== '/404';
  const speaker = path === '/speaking';
  const image = origin + (speaker ? '/speaking/dsc-25.webp' : '/og-preview.jpg');
  const alt = speaker
    ? 'Uroš Pešić presenting at DSC Europe'
    : 'doyoueven.ai, applied AI and automation studio';
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta name="robots" content={found ? 'index,follow,max-image-preview:large' : 'noindex,follow'} />
      {found && <link rel="canonical" href={url} />}
      {found && <link rel="alternate" type="text/markdown" href={origin + markdownPath(page)} />}
      <meta property="og:image" content={image} />
      <meta property="og:image:width" content={speaker ? '1320' : '1200'} />
      <meta property="og:image:height" content={speaker ? '882' : '630'} />
      <meta property="og:image:alt" content={alt} />
      <meta name="twitter:image" content={image} />
      <meta name="twitter:image:alt" content={alt} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content={page.type === 'Article' ? 'article' : 'website'} />
      <meta property="og:url" content={url} />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
      {found && <script type="application/ld+json">{schema(page)}</script>}
    </Helmet>
  );
}
