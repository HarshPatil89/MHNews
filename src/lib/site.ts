export const site = {
  name: "Meridian Journal",
  tagline: "Ideas, guides, and stories for curious readers",
  description:
    "Meridian Journal publishes thoughtful articles on productivity, wellness, technology, and everyday life. Clear writing, practical tips, and a calm reading experience.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com",
  contactEmail: "hello@example.com",
  author: "Meridian Editorial",
} as const;
