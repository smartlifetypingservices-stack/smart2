import { BRANCHES_DATA } from './branchesData';
import { FAQS_DATA } from './faqsData';
import { SERVICES_DATA } from './servicesData';
import { BLOG_POSTS, BlogPost } from './blogData';
import { ServiceItem } from '../types';

export const SITE_DOMAIN = 'https://smartlifetypingservices.com';

export const SOCIAL_SAME_AS = [
  'https://www.instagram.com/smart_life_services/',
  'https://www.facebook.com/smartlifetyping'
];

export const ORGANIZATION_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_DOMAIN}/#organization`,
  "name": "Smart Life Typing Services",
  "url": `${SITE_DOMAIN}/`,
  "logo": `${SITE_DOMAIN}/images/clients/logo-Black.png`,
  "sameAs": SOCIAL_SAME_AS
};

export const WEBSITE_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_DOMAIN}/#website`,
  "name": "Smart Life Typing Services",
  "url": `${SITE_DOMAIN}/`,
  "publisher": {
    "@id": `${SITE_DOMAIN}/#organization`
  }
};

const MAIN_BRANCH_ENTITY = {
  "@type": "LocalBusiness",
  "@id": `${SITE_DOMAIN}/branches/abu-shagara/#localbusiness`,
  "name": "Smart Life Typing Services",
  "alternateName": "Smart Life Typing Sharjah",
  "url": `${SITE_DOMAIN}/branches/abu-shagara/`,
  "logo": `${SITE_DOMAIN}/images/clients/logo-Black.png`,
  "description": "Trusted UAE-based typing, visa, photo studio, and government services provider in Abu Shagara, Sharjah. Specialized in Family Visa, Medical Fitness, Emirates ID, SEWA, MoHRE, Attestation, and Indian Passport services.",
  "telephone": "+971551585570",
  "sameAs": SOCIAL_SAME_AS,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Mirza Building, Shop No 3, Bu Shaghara, Hay Al Qasimiah",
    "addressLocality": "Sharjah",
    "addressRegion": "Sharjah",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 25.3352176,
    "longitude": 55.3924718
  },
  "hasMap": "https://www.google.com/maps?cid=5983699994531769075",
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "148",
    "bestRating": "5",
    "worstRating": "1"
  },
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"],
      "opens": "09:00",
      "closes": "23:00"
    }
  ],
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Sharjah"
  },
  "priceRange": "$$"
};

// Al Majaz shop number, telephone, opening hours and hasMap are [FILL] and omitted until provided.
const AL_MAJAZ_BRANCH_ENTITY = {
  "@type": "LocalBusiness",
  "@id": `${SITE_DOMAIN}/branches/al-majaz/#localbusiness`,
  "name": "Smart Life Typing Services - Al Majaz 1",
  "url": `${SITE_DOMAIN}/branches/al-majaz/`,
  "sameAs": SOCIAL_SAME_AS,
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Safeer Building, Al Majaz 1",
    "addressLocality": "Sharjah",
    "addressRegion": "Sharjah",
    "addressCountry": "AE"
  },
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 25.342803,
    "longitude": 55.3862164
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "4.9",
    "reviewCount": "92",
    "bestRating": "5",
    "worstRating": "1"
  },
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Sharjah"
  }
};

export const MAIN_BRANCH_SCHEMA = {
  "@context": "https://schema.org",
  ...MAIN_BRANCH_ENTITY
};

export const AL_MAJAZ_BRANCH_SCHEMA = {
  "@context": "https://schema.org",
  ...AL_MAJAZ_BRANCH_ENTITY
};

export const LOCAL_BUSINESS_SCHEMA = {
  "@context": "https://schema.org",
  "@graph": [
    MAIN_BRANCH_ENTITY,
    AL_MAJAZ_BRANCH_ENTITY
  ]
};

export const FAQ_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": FAQS_DATA.map(faq => ({
    "@type": "Question",
    "name": faq.question,
    "acceptedAnswer": {
      "@type": "Answer",
      "text": faq.answer
    }
  }))
};

export function generateArticleSchema(post: BlogPost) {
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "headline": post.title,
    "description": post.summary,
    "articleSection": post.category,
    "author": {
      "@type": "Organization",
      "name": post.author,
      "url": `${SITE_DOMAIN}/`
    },
    "publisher": {
      "@type": "Organization",
      "name": "Smart Life Typing Services",
      "url": `${SITE_DOMAIN}/`,
      "logo": {
        "@type": "ImageObject",
        "url": `${SITE_DOMAIN}/images/clients/logo-Black.png`
      }
    },
    "mainEntityOfPage": {
      "@type": "WebPage",
      "@id": `${SITE_DOMAIN}/guides/${post.slug}/`
    },
    "about": {
      "@type": "GovernmentService",
      "name": post.category,
      "areaServed": "Sharjah, UAE"
    },
    "abstract": post.keyTakeaways.join(" "),
    "inLanguage": "en-AE"
  };
}

export function generateServiceSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_DOMAIN}/services/${service.id}/#service`,
    "name": service.title,
    "serviceType": service.categoryLabel || "Government Typing & Documentation",
    "description": service.shortDesc,
    "url": `${SITE_DOMAIN}/services/${service.id}/`,
    "provider": {
      "@type": "Organization",
      "@id": `${SITE_DOMAIN}/#organization`,
      "name": "Smart Life Typing Services",
      "url": `${SITE_DOMAIN}/`
    },
    "areaServed": [
      { "@type": "AdministrativeArea", "name": "Sharjah" },
      { "@type": "Country", "name": "United Arab Emirates" }
    ]
  };
}

export function generateServiceFaqSchema(service: ServiceItem) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": `Can I apply for ${service.title} completely online?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes! You can send your clear document scans directly to our WhatsApp. Our team will handle the typing and email/WhatsApp you the official application receipt."
        }
      },
      {
        "@type": "Question",
        "name": `How long does approval take for ${service.title}?`,
        "acceptedAnswer": {
          "@type": "Answer",
          "text": `Standard official processing time is ${service.processingTime}. Express processing options are available upon request.`
        }
      }
    ]
  };
}

export function generateArticleFaqSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Can I complete this typing process online?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes, send your scanned documents directly to Smart Life Typing via WhatsApp for online verification and typing."
        }
      },
      {
        "@type": "Question",
        "name": "How long does approval take in Sharjah?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Standard processing takes 24 to 48 hours for ICP residence permits and 1 to 3 working days for MoFA attestations."
        }
      }
    ]
  };
}

export function generateBreadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    "itemListElement": items.map((item, index) => ({
      "@type": "ListItem",
      "position": index + 1,
      "name": item.name,
      "item": item.url
    }))
  };
}

export function generateXmlSitemap(dynamicServices?: ServiceItem[], dynamicBlogs?: BlogPost[]): string {
  const currentDate = new Date().toISOString().split('T')[0];
  const servicesList = dynamicServices && dynamicServices.length > 0 ? dynamicServices : SERVICES_DATA;
  const blogsList = dynamicBlogs && dynamicBlogs.length > 0 ? dynamicBlogs : BLOG_POSTS;

  let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
  xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;

  // Main Landing Pages
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/services/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/branches/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/reviews/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/company/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/guides/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/faq/</loc>\n  </url>\n`;
  xml += `  <url>\n    <loc>${SITE_DOMAIN}/privacy-policy/</loc>\n  </url>\n`;

  // Branches
  BRANCHES_DATA.forEach(branch => {
    const slug = branch.slug || (branch.id === 'main-branch' ? 'abu-shagara' : 'al-majaz');
    xml += `  <url>\n    <loc>${SITE_DOMAIN}/branches/${slug}/</loc>\n  </url>\n`;
  });

  // Dynamic Service Deep Linking URLs
  servicesList.forEach(service => {
    xml += `  <url>\n    <loc>${SITE_DOMAIN}/services/${service.id}/</loc>\n  </url>\n`;
  });

  // Blog Guides Articles
  blogsList.forEach(post => {
    xml += `  <url>\n    <loc>${SITE_DOMAIN}/guides/${post.slug}/</loc>\n  </url>\n`;
  });

  xml += `</urlset>`;
  return xml;
}

export function generateRobotsTxt(): string {
  return `User-agent: *
Allow: /
Disallow: /private/
Disallow: /admin/

# GEO & Local Search Targeted Sitemap
Sitemap: ${SITE_DOMAIN}/sitemap.xml
`;
}
