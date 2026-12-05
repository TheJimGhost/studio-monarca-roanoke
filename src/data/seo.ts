import { STUDIO } from "./studio";

export function buildStructuredData(
  siteOrigin: string,
  pathname: string,
  title: string,
  description: string
) {
  const canonical = `${siteOrigin}${pathname}`;

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "BarberShop",
        "@id": `${siteOrigin}/#barbershop`,
        name: STUDIO.name,
        alternateName: STUDIO.shortName,
        legalName: STUDIO.legalName,
        description,
        url: siteOrigin,
        image: `${siteOrigin}/og-image.jpg`,
        priceRange: "$$",
        telephone: STUDIO.phoneE164,
        address: {
          "@type": "PostalAddress",
          streetAddress: STUDIO.street,
          addressLocality: STUDIO.city,
          addressRegion: STUDIO.state,
          postalCode: STUDIO.zip,
          addressCountry: "US",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: STUDIO.lat,
          longitude: STUDIO.lng,
        },
        hasMap: STUDIO.mapsUrl,
        openingHoursSpecification: [
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Saturday"],
            opens: "08:00",
            closes: "19:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Friday",
            opens: "08:00",
            closes: "20:00",
          },
          {
            "@type": "OpeningHoursSpecification",
            dayOfWeek: "Sunday",
            opens: "09:00",
            closes: "17:00",
          },
        ],
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: STUDIO.rating,
          reviewCount: String(STUDIO.reviewCount),
        },
        amenityFeature: [
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible entrance", value: true },
          { "@type": "LocationFeatureSpecification", name: "Wheelchair accessible parking lot", value: true },
          { "@type": "LocationFeatureSpecification", name: "Good for kids", value: true },
          { "@type": "LocationFeatureSpecification", name: "Restroom", value: true },
        ],
      },
      {
        "@type": "WebPage",
        "@id": `${canonical}#webpage`,
        url: canonical,
        name: title,
        description,
        about: { "@id": `${siteOrigin}/#barbershop` },
      },
    ],
  };
}
