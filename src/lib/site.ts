export const siteConfig = {
  name: "Safari Hurghada",
  tagline: "Excursions & Desert Tours",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trips.safarihurghada.net",
  mainSite: "https://safarihurghada.net",
  apiBaseUrl: "https://hurghadsfariback.premiumasp.net/",
  title: "Safari Hurghada — Desert Safaris, Red Sea Excursions & Egypt Tours",
  description:
    "Book top-rated Hurghada desert safaris, quad biking, snorkeling islands, diving, water sports, and Luxor & Cairo day tours directly with Safari Hurghada. Best-price guarantee and instant WhatsApp booking.",
  keywords: [
    "Safari Hurghada",
    "Hurghada desert safari",
    "Hurghada quad biking",
    "Hurghada excursions",
    "Red Sea tours",
    "Hurghada snorkeling trips",
    "Hurghada diving",
    "Hurghada horse riding",
    "Luxor day trip from Hurghada",
    "Cairo day trip from Hurghada",
    "Hurghada parasailing",
    "Egypt tours from Hurghada",
  ],
  contact: {
    phoneDisplay: "+20 109 946 6832",
    phoneHref: "tel:+201099466832",
    secondaryPhoneDisplay: "+20 127 954 6106",
    secondaryPhoneHref: "tel:+201279546106",
    whatsappNumber: "201099466832",
    email: "Info@safarihurghada.net",
    secondaryEmail: "Safariihurghada@gmail.com",
    address: "Al Kawthar Omar Ibn AlKhattab Street Building 136, Hurghada, Red Sea, Egypt",
    mapsUrl: "https://maps.app.goo.gl/CZ6HquhdrCaNMAMF7?g_st=aw",
    geo: {
      latitude: 27.2236544,
      longitude: 33.816576,
    },
  },
  socials: [
    {
      name: "Facebook",
      href: "https://www.facebook.com/SafariHurghada/",
      icon: "facebook",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/safarihurghada/?igshid=YmMyMTA2M2Y=",
      icon: "instagram",
    },
    {
      name: "TripAdvisor",
      href: "https://ar.tripadvisor.com/Attraction_Review-g27118717-d34383266-Reviews-Safarihurghada-Hurghada_1_Hurghada_Red_Sea_and_Sinai.html",
      icon: "tripadvisor",
    },
    {
      name: "Tour Guide Profile",
      href: "https://theguide.tab.travel/hub/qvvlf/safari-hurghada/",
      icon: "globe",
    },
  ],
  nav: [
    { label: "Trips", href: "#trips" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Experience", href: "#experience" },
    { label: "Contact", href: "#contact" },
  ],
} as const;

export type SocialIcon = (typeof siteConfig.socials)[number]["icon"];
