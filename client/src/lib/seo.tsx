import { useEffect } from "react";

interface SEOProps {
  title?: string;
  description?: string;
  keywords?: string;
  image?: string;
  url?: string;
  type?: string;
  noIndex?: boolean;
}

export default function SEO({
  title = "Jungle Journeys Mobile Safaris | EMT-Led Botswana Safaris",
  description = "Mobile safaris across Okavango, Chobe, Moremi & more—personally led by a licensed Advanced EMT for unmatched safety and authentic bush experiences.",
  keywords = "Botswana safari, mobile safari, EMT-led safari, Okavango Delta, Chobe National Park, Moremi Game Reserve, authentic safari experience",
  image = "https://images.unsplash.com/photo-1547036967-23d11aacaee0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&h=630",
  url,
  type = "website",
  noIndex = false,
}: SEOProps) {
  useEffect(() => {
    // Set page title
    document.title = title;

    // Set or update meta tags
    const setMetaTag = (name: string, content: string, property = false) => {
      const attribute = property ? 'property' : 'name';
      let tag = document.querySelector(`meta[${attribute}="${name}"]`);
      
      if (!tag) {
        tag = document.createElement('meta');
        tag.setAttribute(attribute, name);
        document.head.appendChild(tag);
      }
      
      tag.setAttribute('content', content);
    };

    // Basic meta tags
    setMetaTag('description', description);
    setMetaTag('keywords', keywords);
    
    if (noIndex) {
      setMetaTag('robots', 'noindex, nofollow');
    } else {
      setMetaTag('robots', 'index, follow');
    }

    // Open Graph tags
    setMetaTag('og:title', title, true);
    setMetaTag('og:description', description, true);
    setMetaTag('og:type', type, true);
    setMetaTag('og:image', image, true);
    
    if (url) {
      setMetaTag('og:url', url, true);
    }

    // Twitter Card tags
    setMetaTag('twitter:card', 'summary_large_image');
    setMetaTag('twitter:title', title);
    setMetaTag('twitter:description', description);
    setMetaTag('twitter:image', image);

    // Structured data for tourism business
    const structuredData = {
      "@context": "https://schema.org",
      "@type": ["TouristTrip", "LocalBusiness"],
      "name": "Jungle Journeys Mobile Safaris",
      "description": description,
      "provider": {
        "@type": "LocalBusiness",
        "name": "Jungle Journeys Mobile Safaris",
        "address": {
          "@type": "PostalAddress",
          "addressLocality": "Maun",
          "addressCountry": "BW"
        },
        "telephone": "+267 76986450",
        "url": "https://www.junglejourneys.co.bw",
        "email": "info@junglejourneys.co.bw"
      },
      "touristType": "Safari Enthusiasts",
      "itinerary": [
        {
          "@type": "Place",
          "name": "Okavango Delta"
        },
        {
          "@type": "Place", 
          "name": "Chobe National Park"
        },
        {
          "@type": "Place",
          "name": "Moremi Game Reserve"
        }
      ]
    };

    // Add or update structured data script
    let structuredDataScript = document.querySelector('script[type="application/ld+json"]#structured-data');
    
    if (!structuredDataScript) {
      structuredDataScript = document.createElement('script');
      (structuredDataScript as HTMLScriptElement).type = 'application/ld+json';
      structuredDataScript.id = 'structured-data';
      document.head.appendChild(structuredDataScript);
    }
    
    structuredDataScript.textContent = JSON.stringify(structuredData);

    // Breadcrumb structured data (if URL is provided)
    if (url) {
      const breadcrumbData = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": [
          {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": "https://www.junglejourneys.co.bw/"
          }
        ]
      };

      // Add current page to breadcrumb if not home
      if (url !== "https://www.junglejourneys.co.bw/") {
        breadcrumbData.itemListElement.push({
          "@type": "ListItem",
          "position": 2,
          "name": title.split(" | ")[0],
          "item": url
        });
      }

      let breadcrumbScript = document.querySelector('script[type="application/ld+json"]#breadcrumb-data');
      
      if (!breadcrumbScript) {
        breadcrumbScript = document.createElement('script');
        (breadcrumbScript as HTMLScriptElement).type = 'application/ld+json';
        breadcrumbScript.id = 'breadcrumb-data';
        document.head.appendChild(breadcrumbScript);
      }
      
      breadcrumbScript.textContent = JSON.stringify(breadcrumbData);
    }

  }, [title, description, keywords, image, url, type, noIndex]);

  return null;
}
