import { SITE_DOMAIN, LOCAL_BUSINESS_SCHEMA, FAQ_SCHEMA, generateArticleSchema, generateBreadcrumbSchema } from '../data/seoData';
import { BLOG_POSTS } from '../data/blogData';
import { SERVICES_DATA } from '../data/servicesData';

export interface PageSeoConfig {
  title: string;
  description: string;
  canonicalUrl: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  ogType: string;
  twitterCard: string;
  twitterTitle: string;
  twitterDescription: string;
  twitterImage: string;
  jsonLd?: object[];
}

// Single easy-to-change branded 1200x630 share image value
export const DEFAULT_OG_IMAGE = 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=1200&auto=format&fit=crop';

export const PAGE_SHARE_IMAGES = {
  home: DEFAULT_OG_IMAGE,
  services: DEFAULT_OG_IMAGE,
  documents: DEFAULT_OG_IMAGE,
  branches: DEFAULT_OG_IMAGE,
  reviews: DEFAULT_OG_IMAGE,
  company: DEFAULT_OG_IMAGE,
  blog: DEFAULT_OG_IMAGE,
  faq: DEFAULT_OG_IMAGE
};

const SERVICE_SEO_META: Record<string, { title: string; description: string }> = {
  'family-visa': {
    title: 'Family Visa Services in Sharjah | Smart Life',
    description: 'Apply for a new or renewed UAE family visa with Smart Life. We check your documents and handle the typing and filing in Sharjah.'
  },
  'tourist-visit-visa': {
    title: 'UAE Tourist and Visit Visa in Sharjah | Smart Life',
    description: 'Get a UAE tourist or visit visa through Smart Life. Document checklist, typing and application support in Sharjah.'
  },
  'labour-visa': {
    title: 'Labour Visa and MoHRE Contracts | Smart Life',
    description: 'Labour visa applications and MoHRE contract typing for companies and employees in Sharjah. Message us to confirm your documents.'
  },
  'indian-passport-renewal': {
    title: 'Indian Passport Renewal in Sharjah | Smart Life',
    description: 'Renew your Indian passport in the UAE with a clear document checklist and step-by-step help from Smart Life in Sharjah.'
  },
  'certificate-attestation': {
    title: 'MOFA Certificate Attestation in Sharjah | Smart Life',
    description: 'Degree, marriage, birth and commercial certificate attestation, including MOFA and embassy attestation, at Smart Life in Sharjah.'
  },
  'emirates-id-typing': {
    title: 'Emirates ID Typing in Sharjah | Smart Life',
    description: 'Emirates ID new, renewal and replacement typing and filing in Sharjah. Message Smart Life to confirm the documents you need.'
  },
  'company-setup-pro': {
    title: 'Company Setup and PRO Services Sharjah | Smart Life',
    description: 'Business setup paperwork and PRO support for new and existing companies in Sharjah. Talk to the Smart Life team.'
  },
  'saudi-visa-typing': {
    title: 'Saudi Visa Typing in Sharjah | Smart Life',
    description: 'Saudi visa application typing for UAE residents, with a document checklist and support from Smart Life in Sharjah.'
  },
  'police-clearance-certificate': {
    title: 'Police Clearance Certificate Help | Smart Life',
    description: 'Help applying for a police clearance certificate in Sharjah, with a document check before you apply. Smart Life Typing Services.'
  }
};

const GUIDE_SEO_META: Record<string, { title: string; description: string }> = {
  'sharjah-family-visa-renewal-guide': {
    title: 'Family Visa Renewal in Sharjah: Step by Step',
    description: 'How to renew a UAE family visa in Sharjah: the documents you need, the steps, and how Smart Life can help.'
  },
  'uae-certificate-attestation-guide': {
    title: 'UAE Certificate Attestation Guide | Smart Life',
    description: 'A simple guide to UAE certificate attestation: MOFA steps, documents needed and processing time, from Smart Life.'
  },
  'indian-passport-renewal-uae-consular-guide': {
    title: 'Indian Passport Renewal in the UAE: Full Guide',
    description: 'Indian passport renewal in the UAE explained: documents, appointment steps and tips from the Smart Life team in Sharjah.'
  },
  'mohre-labour-contract-rules-uae': {
    title: 'MoHRE Labour Contract Rules in the UAE | Smart Life',
    description: 'Understand MoHRE labour contract rules in the UAE: what the contract must include and how Smart Life can type and file it.'
  }
};

export function getSeoConfigForPage(pageKey: string, articleSlug?: string): PageSeoConfig {
  const baseUrl = SITE_DOMAIN;

  let pageData: {
    title: string;
    description: string;
    canonicalUrl: string;
    ogType?: string;
    jsonLd?: object[];
  };

  switch (pageKey) {
    case 'home':
      pageData = {
        title: 'Best Typing Center in Sharjah | Smart Life Typing Services',
        description: 'Looking for the best typing center in Sharjah? Visit Smart Life for UAE visa, Emirates ID and typing services in Abu Shagara & Al Majaz 1.',
        canonicalUrl: `${baseUrl}/`,
        ogType: 'website',
        jsonLd: [
          LOCAL_BUSINESS_SCHEMA,
          generateBreadcrumbSchema([{ name: 'Home', url: `${baseUrl}/` }])
        ]
      };
      break;

    case 'services':
      pageData = {
        title: 'Government & Typing Services in Sharjah | Smart Life',
        description: 'Explore family visa, tourist visa, Emirates ID, attestation, passport renewal and PRO services at Smart Life Typing Services.',
        canonicalUrl: `${baseUrl}/services/`,
        ogType: 'website',
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "GovernmentService",
            "name": "Smart Life Government Typing Services Sharjah",
            "serviceType": "Visa & Documentation Processing",
            "provider": {
              "@type": "LocalBusiness",
              "name": "Smart Life Typing Services Sharjah"
            },
            "areaServed": "Sharjah & All Emirates, UAE"
          },
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Services', url: `${baseUrl}/services/` }
          ])
        ]
      };
      break;

    case 'service-detail': {
      const targetService = SERVICES_DATA.find(s => s.id === articleSlug) || SERVICES_DATA[0];
      const serviceMeta = SERVICE_SEO_META[targetService.id];
      const serviceTitle = serviceMeta ? serviceMeta.title : `${targetService.title} | Smart Life`;
      const serviceDesc = serviceMeta ? serviceMeta.description : targetService.shortDesc;
      const serviceUrl = `${baseUrl}/services/${targetService.id}/`;

      pageData = {
        title: serviceTitle,
        description: serviceDesc,
        canonicalUrl: serviceUrl,
        ogType: 'service',
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "GovernmentService",
            "name": `${targetService.title} Sharjah`,
            "serviceType": targetService.categoryLabel || "Government Typing Service",
            "description": targetService.shortDesc,
            "provider": {
              "@type": "LocalBusiness",
              "name": "Smart Life Typing Services Sharjah"
            },
            "areaServed": "Sharjah & All UAE Emirates"
          },
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Services', url: `${baseUrl}/services/` },
            { name: targetService.title, url: serviceUrl }
          ])
        ]
      };
      break;
    }

    case 'branches':
      pageData = {
        title: 'Smart Life Branches: Abu Shagara and Al Majaz 1',
        description: 'Find Smart Life Typing Services in Abu Shagara and Al Majaz 1, Sharjah. See addresses, opening hours and how to contact each branch.',
        canonicalUrl: `${baseUrl}/branches/`,
        ogType: 'place',
        jsonLd: [
          LOCAL_BUSINESS_SCHEMA,
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Branches', url: `${baseUrl}/branches/` }
          ])
        ]
      };
      break;

    case 'branch-abu-shagara':
      pageData = {
        title: 'Typing Center in Abu Shagara, Sharjah | Smart Life',
        description: 'Smart Life at Mirza Building, Shop 3, Abu Shagara. Visa, Emirates ID, attestation and passport help. Message us on WhatsApp.',
        canonicalUrl: `${baseUrl}/branches/abu-shagara/`,
        ogType: 'place',
        jsonLd: [
          LOCAL_BUSINESS_SCHEMA,
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Branches', url: `${baseUrl}/branches/` },
            { name: 'Abu Shagara Main Branch', url: `${baseUrl}/branches/abu-shagara/` }
          ])
        ]
      };
      break;

    case 'branch-al-majaz':
      pageData = {
        title: 'Typing Center in Al Majaz, Sharjah | Smart Life',
        description: 'Smart Life at Safeer Building, Al Majaz 1, near Majaz Waterfront. Visa, Emirates ID and attestation help in Sharjah.',
        canonicalUrl: `${baseUrl}/branches/al-majaz/`,
        ogType: 'place',
        jsonLd: [
          LOCAL_BUSINESS_SCHEMA,
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Branches', url: `${baseUrl}/branches/` },
            { name: 'Al Majaz Branch', url: `${baseUrl}/branches/al-majaz/` }
          ])
        ]
      };
      break;

    case 'reviews':
      pageData = {
        title: 'Customer Reviews | Smart Life Typing Services',
        description: 'Read what customers say about Smart Life Typing Services in Sharjah. 4.9 stars on Google from over 200 reviews.',
        canonicalUrl: `${baseUrl}/reviews/`,
        ogType: 'website',
        jsonLd: [
          {
            "@context": "https://schema.org",
            "@type": "AggregateRating",
            "itemReviewed": {
              "@type": "LocalBusiness",
              "name": "Smart Life Typing Services Sharjah",
              "image": DEFAULT_OG_IMAGE,
              "telephone": "+971-55-158-5570"
            },
            "ratingValue": "4.9",
            "reviewCount": "240",
            "bestRating": "5"
          },
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Reviews', url: `${baseUrl}/reviews/` }
          ])
        ]
      };
      break;

    case 'company':
      pageData = {
        title: 'About Smart Life Typing Services, Sharjah',
        description: 'Meet Smart Life Typing Services, a Sharjah team helping individuals, families and businesses with UAE government services.',
        canonicalUrl: `${baseUrl}/company/`,
        ogType: 'website',
        jsonLd: [
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'About Us', url: `${baseUrl}/company/` }
          ])
        ]
      };
      break;

    case 'blog':
      pageData = {
        title: 'UAE Visa and Documentation Guides | Smart Life',
        description: 'Step-by-step guides on UAE family visas, attestation, passport renewal and MoHRE contracts from Smart Life Typing Services.',
        canonicalUrl: `${baseUrl}/guides/`,
        ogType: 'website',
        jsonLd: [
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Guides', url: `${baseUrl}/guides/` }
          ])
        ]
      };
      break;

    case 'blog-article': {
      const article = BLOG_POSTS.find(p => p.slug === articleSlug) || BLOG_POSTS[0];
      const articleUrl = `${baseUrl}/guides/${article.slug}/`;
      const guideMeta = GUIDE_SEO_META[article.slug];
      const articleTitle = guideMeta ? guideMeta.title : `${article.title} | Smart Life`;
      const articleDesc = guideMeta ? guideMeta.description : article.summary;

      pageData = {
        title: articleTitle,
        description: articleDesc,
        canonicalUrl: articleUrl,
        ogType: 'article',
        jsonLd: [
          generateArticleSchema(article),
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Guides', url: `${baseUrl}/guides/` },
            { name: article.title, url: articleUrl }
          ])
        ]
      };
      break;
    }

    case 'faq':
      pageData = {
        title: 'FAQs: UAE Visa and Typing Services | Smart Life',
        description: 'Answers to common questions about UAE visas, Emirates ID, attestation and passport renewal at Smart Life Typing Services.',
        canonicalUrl: `${baseUrl}/faq/`,
        ogType: 'website',
        jsonLd: [
          FAQ_SCHEMA,
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'FAQ', url: `${baseUrl}/faq/` }
          ])
        ]
      };
      break;

    case 'privacy':
      pageData = {
        title: 'Privacy Policy | Smart Life Typing Services',
        description: 'How Smart Life Typing Services collects and uses your information. Read our privacy policy.',
        canonicalUrl: `${baseUrl}/privacy-policy/`,
        ogType: 'website',
        jsonLd: [
          generateBreadcrumbSchema([
            { name: 'Home', url: `${baseUrl}/` },
            { name: 'Privacy Policy', url: `${baseUrl}/privacy-policy/` }
          ])
        ]
      };
      break;

    default:
      pageData = {
        title: 'Best Typing Center in Sharjah | Smart Life Typing Services',
        description: 'Looking for the best typing center in Sharjah? Visit Smart Life for UAE visa, Emirates ID and typing services in Abu Shagara & Al Majaz 1.',
        canonicalUrl: `${baseUrl}/`,
        ogType: 'website'
      };
      break;
  }

  return {
    title: pageData.title,
    description: pageData.description,
    canonicalUrl: pageData.canonicalUrl,
    ogTitle: pageData.title,
    ogDescription: pageData.description,
    ogImage: DEFAULT_OG_IMAGE,
    ogType: pageData.ogType || 'website',
    twitterCard: 'summary_large_image',
    twitterTitle: pageData.title,
    twitterDescription: pageData.description,
    twitterImage: DEFAULT_OG_IMAGE,
    jsonLd: pageData.jsonLd
  };
}

// Applies metadata dynamically to document head tags
export function updateDomMetadata(config: PageSeoConfig) {
  if (typeof document === 'undefined') return;

  // 1. Page Title
  document.title = config.title;

  // Helper to set or create meta tag
  const setMeta = (attrName: string, attrVal: string, contentVal: string) => {
    let tag = document.querySelector(`meta[${attrName}="${attrVal}"]`);
    if (!tag) {
      tag = document.createElement('meta');
      tag.setAttribute(attrName, attrVal);
      document.head.appendChild(tag);
    }
    tag.setAttribute('content', contentVal);
  };

  // Helper to set or create link tag
  const setLink = (relVal: string, hrefVal: string) => {
    let link = document.querySelector(`link[rel="${relVal}"]`);
    if (!link) {
      link = document.createElement('link');
      link.setAttribute('rel', relVal);
      document.head.appendChild(link);
    }
    link.setAttribute('href', hrefVal);
  };

  // 2. Standard Meta Tags
  setMeta('name', 'description', config.description);
  setLink('canonical', config.canonicalUrl);

  // 3. OpenGraph Tags (Page-Specific)
  setMeta('property', 'og:title', config.ogTitle);
  setMeta('property', 'og:description', config.ogDescription);
  setMeta('property', 'og:image', config.ogImage);
  setMeta('property', 'og:url', config.canonicalUrl);
  setMeta('property', 'og:type', config.ogType);
  setMeta('property', 'og:site_name', 'Smart Life Typing Services Sharjah');

  // 4. Twitter Card Tags (Page-Specific)
  setMeta('name', 'twitter:card', config.twitterCard);
  setMeta('name', 'twitter:title', config.twitterTitle);
  setMeta('name', 'twitter:description', config.twitterDescription);
  setMeta('name', 'twitter:image', config.twitterImage);

  // 5. Remove meta keywords from DOM if present
  const metaKeywords = document.querySelector('meta[name="keywords"]');
  if (metaKeywords) {
    metaKeywords.remove();
  }

  // 6. Dynamic JSON-LD Scripts
  const existingDynamicLds = document.querySelectorAll('script[data-seo-dynamic="true"]');
  existingDynamicLds.forEach(el => el.remove());

  if (config.jsonLd && config.jsonLd.length > 0) {
    config.jsonLd.forEach((schemaObj, idx) => {
      const script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-seo-dynamic', 'true');
      script.id = `seo-dynamic-schema-${idx}`;
      script.text = JSON.stringify(schemaObj);
      document.head.appendChild(script);
    });
  }
}
