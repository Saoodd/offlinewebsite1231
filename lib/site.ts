// Everything a visitor reads lives here, so copy changes never touch the layout.
export const site = {
  name: "Offline",
  tagline: "Life happens offline.",
  description: "Bringing people, brands, and experiences together.",
  status: "Coming Soon",
  location: "United Arab Emirates",
  instagramUrl: "https://www.instagram.com/offlineuae/",
  // Used for canonical links, Open Graph and the sitemap once a domain is connected.
  url:
    process.env.NEXT_PUBLIC_SITE_URL ||
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  colors: { navy: "#1D2B4F", sand: "#EFE9DF" },
} as const;
