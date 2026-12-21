import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { Trips } from "@/components/sections/Trips";
import { WhyUs } from "@/components/sections/WhyUs";
import { ImageBanner } from "@/components/sections/ImageBanner";
import { CTA } from "@/components/sections/CTA";
import { siteConfig } from "@/lib/site";
import { extractCategories, getTrips } from "@/lib/trips";

export default async function HomePage() {
  const trips = await getTrips();
  const categories = extractCategories(trips);
 
  const minPrice =
    trips.length > 0 ? Math.min(...trips.map((t) => t.adultPrice)) : 20;
  const maxPrice =
    trips.length > 0 ? Math.max(...trips.map((t) => t.adultPrice)) : 200;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${siteConfig.url}/#website`,
        url: siteConfig.url,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": `${siteConfig.url}/#organization` },
      },
      {
        "@type": "WebPage",
        "@id": `${siteConfig.url}/#webpage`,
        url: siteConfig.url,
        name: siteConfig.title,
        description: siteConfig.description,
        inLanguage: "en",
        isPartOf: { "@id": `${siteConfig.url}/#website` },
        about: { "@id": `${siteConfig.url}/#organization` },
        breadcrumb: { "@id": `${siteConfig.url}/#breadcrumb` },
        mainEntity: { "@id": `${siteConfig.url}/#trips` },
        primaryImageOfPage: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/images/sections/hero.webp`,
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${siteConfig.url}/#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: siteConfig.name,
            item: siteConfig.mainSite,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Hurghada Desert Safaris & Excursions",
            item: siteConfig.url,
          },
        ],
      },
      {
        "@type": "TravelAgency",
        "@id": `${siteConfig.url}/#organization`,
        name: siteConfig.name,
        url: siteConfig.url,
        parentOrganization: {
          "@type": "Organization",
          name: siteConfig.name,
          url: siteConfig.mainSite,
        },
        logo: {
          "@type": "ImageObject",
          url: `${siteConfig.url}/brand/logo.png`,
        },
        image: `${siteConfig.url}/images/sections/hero.webp`,
        description: siteConfig.description,
        telephone: siteConfig.contact.phoneDisplay,
        email: siteConfig.contact.email,
        priceRange: `€${minPrice} - €${maxPrice}`,
        currenciesAccepted: "EUR",
        areaServed: {
          "@type": "City",
          name: "Hurghada",
          containedInPlace: {
            "@type": "Country",
            name: "Egypt",
          },
        },
        address: {
          "@type": "PostalAddress",
          streetAddress: "Al Kawthar Omar Ibn AlKhattab Street Building 136",
          addressLocality: "Hurghada",
          addressRegion: "Red Sea Governorate",
          addressCountry: "EG",
        },
        geo: {
          "@type": "GeoCoordinates",
          latitude: siteConfig.contact.geo.latitude,
          longitude: siteConfig.contact.geo.longitude,
        },
        hasMap: siteConfig.contact.mapsUrl,
        contactPoint: {
          "@type": "ContactPoint",
          telephone: siteConfig.contact.phoneDisplay,
          email: siteConfig.contact.email,
          contactType: "reservations",
          availableLanguage: ["English"],
        },
        sameAs: [
          ...siteConfig.socials.map((s) => s.href),
          siteConfig.contact.mapsUrl,
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${siteConfig.url}/#trips`,
        name: "Safari Hurghada Trips & Excursions",
        numberOfItems: trips.length,
        itemListElement: trips.map((trip, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "TouristTrip",
            name: trip.title,
            description: trip.shortDescription,
            image: trip.images,
            touristType: trip.category,
            provider: { "@id": `${siteConfig.url}/#organization` },
            offers: {
              "@type": "Offer",
              price: trip.adultPrice,
              priceCurrency: trip.currency,
              availability: "https://schema.org/InStock",
              url: `${siteConfig.url}/#trips`,
            },
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Header />
      <main className="flex-1">
        <Hero />
        <Trips trips={trips} categories={categories} />
        <WhyUs />
        <ImageBanner />
        <CTA />
      </main>
      <Footer />
    </>
  );
}
