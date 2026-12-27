export const baseUrl = 'https://prompttechies.in';

export const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "EducationalOrganization"],
  "@id": `${baseUrl}/#organization`,
  "name": "Prompt Techies",
  "alternateName": ["PROMPTTECHIES PRIVATE LIMITED", "PromptTechies"],
  "legalName": "PROMPTTECHIES PRIVATE LIMITED",
  "url": baseUrl,
  "email": "prompttechies@gmail.com",
  "telephone": "+91-8008087702",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Flat No. 304, Plot No. 155 & 156, Sai Lakshmi Residency, IDPL Colony, Bachupally",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500090",
    "addressCountry": "IN"
  },
  "areaServed": "IN",
  "knowsAbout": ["Artificial Intelligence", "Generative AI", "Machine learning", "Prompt engineering", "Full-stack web development", "AI workshops for colleges", "Hackathons", "Internships", "Placement training", "Startup incubation"],
  "logo": `${baseUrl}/logo.jpg`,
  "image": `${baseUrl}/og-image.jpg`,
  "description": "Prompt Techies is a Hyderabad-based edtech startup that helps students learn AI and modern technology by building real projects, through hackathons, AI bootcamps, workshops, campus chapters and startup programs for students and colleges across India.",
  "foundingLocation": "India",
  "award": ["MSME Registered Company"],
  "sameAs": [
    "https://www.instagram.com/prompt_techies",
    "https://www.linkedin.com/company/prompt-techies/",
    "https://twitter.com/prompttechies",
    "https://github.com/prompttechies-del"
  ],
  "contactPoint": {
    "@type": "ContactPoint",
    "contactType": "customer service",
    "email": "prompttechies@gmail.com",
    "telephone": "+91-8008087702",
    "areaServed": "IN",
    "availableLanguage": ["English"]
  },
  "founder": [
    {
      "@type": "Person",
      "name": "Saahil Zameer Shaik",
      "jobTitle": "Founder & CEO"
    },
    {
      "@type": "Person",
      "name": "Mohammad Suhana",
      "jobTitle": "Co-Founder"
    }
  ]
};

export const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${baseUrl}/#website`,
  "name": "Prompt Techies",
  "alternateName": "PROMPTTECHIES PRIVATE LIMITED",
  "url": baseUrl,
  "inLanguage": "en-IN",
  "publisher": { "@id": `${baseUrl}/#organization` }
};

export const localBusinessSchema = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${baseUrl}/#localbusiness`,
  "name": "Prompt Techies",
  "alternateName": "PROMPTTECHIES PRIVATE LIMITED",
  "legalName": "PROMPTTECHIES PRIVATE LIMITED",
  "parentOrganization": { "@id": `${baseUrl}/#organization` },
  "email": "prompttechies@gmail.com",
  "image": `${baseUrl}/og-image.jpg`,
  "url": baseUrl,
  "telephone": "+91-8008087702",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Flat No. 304, Plot No. 155 & 156, Sai Lakshmi Residency, IDPL Colony, Bachupally",
    "addressLocality": "Hyderabad",
    "addressRegion": "Telangana",
    "postalCode": "500090",
    "addressCountry": "IN"
  }
};

export const courseSchema = {
  "@context": "https://schema.org",
  "@type": "Course",
  "name": "Advanced AI & Generative AI Training",
  "description": "Learn Generative AI, Machine Learning, and Prompt Engineering through practical developer workshops.",
  "provider": {
    "@type": "Organization",
    "name": "Prompt Techies",
    "sameAs": baseUrl
  }
};

export const saahilSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Saahil Zameer Shaik",
  "jobTitle": "Founder & Chief Executive Officer (CEO)",
  "worksFor": { "@id": `${baseUrl}/#organization` },
  "url": `${baseUrl}/about#saahil-zameer`,
  "image": `${baseUrl}/saahil.jpg`,
  "description": "Saahil founded Prompt Techies with the vision of building cutting-edge AI products and developer tools. He leads the company's long-term strategy, product vision, enterprise partnerships, and corporate growth."
};

export const suhanaSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Mohammad Suhana",
  "jobTitle": "Co-Founder",
  "worksFor": { "@id": `${baseUrl}/#organization` },
  "url": `${baseUrl}/about#mohammad-suhana`,
  "image": `${baseUrl}/suhana.jpg`,
  "description": "Mohammad Suhana works closely with the CEO to shape the company's strategic direction and expand its global market presence."
};

export const amarnadhSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Amarnadh Reddy Nanubala",
  "jobTitle": "Chief Technology Officer (CTO)",
  "worksFor": { "@id": `${baseUrl}/#organization` },
  "url": `${baseUrl}/about#amarnadh-reddy`,
  "image": `${baseUrl}/amarnadh.jpg`,
  "description": "Amarnadh leads the technology vision of Prompt Techies, overseeing product architecture, cloud engineering, and AI initiatives."
};

export const meghanaSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Meghana Thipanni",
  "jobTitle": "Chief Operating Officer (COO)",
  "worksFor": { "@id": `${baseUrl}/#organization` },
  "url": `${baseUrl}/about#meghana-thipanni`,
  "image": `${baseUrl}/meghana.jpg`,
  "description": "Meghana manages the day-to-day operations of Prompt Techies, ensuring seamless execution across software products, client services, and enterprise partnerships."
};

export const prabhasSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Prabhas Banavath",
  "jobTitle": "Chief Marketing Officer (CMO)",
  "worksFor": { "@id": `${baseUrl}/#organization` },
  "url": `${baseUrl}/about#prabhas-banavath`,
  "image": `${baseUrl}/prabhas.jpg`,
  "description": "Prabhas drives the global marketing and brand strategy of Prompt Techies, leading product growth and digital campaigns."
};

export const ananyaSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  "name": "Nomula Ananya Reddy",
  "jobTitle": "Chief Brand & Business Officer (CBBO)",
  "worksFor": { "@id": `${baseUrl}/#organization` },
  "url": `${baseUrl}/about#ananya-reddy`,
  "image": `${baseUrl}/ananya.jpg`,
  "description": "Ananya leads Prompt Techies' brand identity and business development initiatives, securing key enterprise and partner relationships."
};

export const allPeopleSchemas = [
  saahilSchema,
  suhanaSchema,
  amarnadhSchema,
  meghanaSchema,
  prabhasSchema,
  ananyaSchema
];

export const generateBreadcrumbSchema = (items: { name: string; item: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": items.map((breadcrumb, index) => ({
    "@type": "ListItem",
    "position": index + 1,
    "name": breadcrumb.name,
    "item": `${baseUrl}${breadcrumb.item}`
  }))
});

export const generateWebPageSchema = (name: string, description: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "WebPage",
  "name": name,
  "description": description,
  "url": `${baseUrl}${url}`,
  "inLanguage": "en-IN",
  "isPartOf": { "@id": `${baseUrl}/#website` },
  "publisher": { "@id": `${baseUrl}/#organization` }
});

/** Article schema for guides, written and published by the organisation itself. */
export const generateGuideSchema = (headline: string, description: string, path: string, datePublished: string, dateModified: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": headline,
  "description": description,
  "image": [`${baseUrl}/og-image.jpg`],
  "datePublished": datePublished,
  "dateModified": dateModified,
  "inLanguage": "en-IN",
  "author": { "@type": "Organization", "@id": `${baseUrl}/#organization`, "name": "Prompt Techies", "url": baseUrl },
  "publisher": { "@id": `${baseUrl}/#organization` },
  "mainEntityOfPage": `${baseUrl}${path}`
});

export const generateEventSchema = (name: string, description: string, startDate: string, endDate: string, locationName: string, url: string, image: string) => ({
  "@context": "https://schema.org",
  "@type": "Event",
  "name": name,
  "description": description,
  "startDate": startDate,
  "endDate": endDate,
  "eventAttendanceMode": "https://schema.org/OfflineEventAttendanceMode",
  "eventStatus": "https://schema.org/EventScheduled",
  "location": {
    "@type": "Place",
    "name": locationName,
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Hyderabad",
      "addressRegion": "Telangana",
      "addressCountry": "IN"
    }
  },
  "image": [image],
  "organizer": {
    "@type": "Organization",
    "name": "Prompt Techies",
    "url": baseUrl
  },
  "url": `${baseUrl}${url}`
});

export const generateArticleSchema = (headline: string, description: string, image: string, datePublished: string, authorName: string, url: string) => ({
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": headline,
  "description": description,
  "image": [image],
  "datePublished": datePublished,
  "author": {
    "@type": "Person",
    "name": authorName
  },
  "publisher": {
    "@type": "Organization",
    "name": "Prompt Techies",
    "logo": {
      "@type": "ImageObject",
      "url": `${baseUrl}/og-image.jpg`
    }
  },
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": `${baseUrl}${url}`
  }
});

export const softwareApplicationSchema = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  "name": "Prompt Techies Innovation Platform",
  "operatingSystem": "Web",
  "applicationCategory": "EducationalApplication",
  "offers": {
    "@type": "Offer",
    "price": "0",
    "priceCurrency": "USD"
  }
};


/** Service schema with a catalogue of offers, used on the landing pages. */
export const generateServiceSchema = (
  name: string,
  description: string,
  path: string,
  serviceType: string,
  offers: { name: string; description: string }[],
  audience?: string,
) => ({
  "@context": "https://schema.org",
  "@type": "Service",
  "@id": `${baseUrl}${path}#service`,
  "name": name,
  "description": description,
  "serviceType": serviceType,
  "url": `${baseUrl}${path}`,
  "provider": { "@id": `${baseUrl}/#organization` },
  "areaServed": [
    { "@type": "City", "name": "Hyderabad" },
    { "@type": "State", "name": "Telangana" },
    { "@type": "Country", "name": "India" }
  ],
  ...(audience ? { "audience": { "@type": "Audience", "audienceType": audience } } : {}),
  "hasOfferCatalog": {
    "@type": "OfferCatalog",
    "name": name,
    "itemListElement": offers.map((o) => ({
      "@type": "Offer",
      "itemOffered": { "@type": "Service", "name": o.name, "description": o.description }
    }))
  }
});
