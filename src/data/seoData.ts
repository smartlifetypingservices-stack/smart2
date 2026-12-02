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

// Al Majaz opening hours remain omitted until client provides them.
const AL_MAJAZ_BRANCH_ENTITY = {
  "@type": "LocalBusiness",
  "@id": `${SITE_DOMAIN}/branches/al-majaz/#localbusiness`,
  "name": "Smart Life Typing Services - Al Majaz 1",
  "url": `${SITE_DOMAIN}/branches/al-majaz/`,
  // TODO confirm with client
  "telephone": "+971502290133",
  "hasMap": "https://www.google.com/maps/place/SMART+LIFE+TYPING+SERVICES+-+BRANCH+1/@25.3437728,55.3846082,18.04z/data=!4m6!3m5!1s0xae4e7806e3eb6b89:0x506f351958411fb!8m2!3d25.342803!4d55.3862164!16s%2Fg%2F11zgfgll6r",
  "sameAs": SOCIAL_SAME_AS,
  "address": {
    "@type": "PostalAddress",
    // TODO confirm with client
    "streetAddress": "Safeer Building, Shop No. 2, Al Majaz 1",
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

  const addUrl = (loc: string) => {
    xml += `  <url>\n    <loc>${loc}</loc>\n    <lastmod>${currentDate}</lastmod>\n  </url>\n`;
  };

  // Main Landing Pages
  addUrl(`${SITE_DOMAIN}/`);
  addUrl(`${SITE_DOMAIN}/services/`);
  addUrl(`${SITE_DOMAIN}/branches/`);
  addUrl(`${SITE_DOMAIN}/reviews/`);
  addUrl(`${SITE_DOMAIN}/company/`);
  addUrl(`${SITE_DOMAIN}/guides/`);
  addUrl(`${SITE_DOMAIN}/faq/`);
  addUrl(`${SITE_DOMAIN}/privacy-policy/`);

  // Branches
  BRANCHES_DATA.forEach(branch => {
    const slug = branch.slug || (branch.id === 'main-branch' ? 'abu-shagara' : 'al-majaz');
    addUrl(`${SITE_DOMAIN}/branches/${slug}/`);
  });

  // Dynamic Service Deep Linking URLs
  servicesList.forEach(service => {
    addUrl(`${SITE_DOMAIN}/services/${service.id}/`);
  });

  // Blog Guides Articles
  blogsList.forEach(post => {
    addUrl(`${SITE_DOMAIN}/guides/${post.slug}/`);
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
