export type SitePageId = "home" | "about" | "services" | "works" | "contact";

export type SiteRouteSlug = "home" | "about" | "services" | "contact" | "our-works";

export type SitePageConfig = {
  slug: SiteRouteSlug;
  pageId: SitePageId;
  path: string;
  title: string;
  description: string;
  heroVideo?: boolean;
};

export const sitePages: Record<SiteRouteSlug, SitePageConfig> = {
  home: {
    slug: "home",
    pageId: "home",
    path: "/",
    title: "HJMH Innovations | Printing & Branding in Abuja",
    description:
      "Discover professional printing, production and branding solutions for individuals, businesses and organisations in Abuja.",
    heroVideo: true,
  },
  about: {
    slug: "about",
    pageId: "about",
    path: "/about",
    title: "About Us | HJMH Innovations Limited",
    description:
      "Learn about HJMH Innovations, our mission, vision and commitment to quality, reliability and innovation.",
  },
  services: {
    slug: "services",
    pageId: "services",
    path: "/services",
    title: "Printing & Branding Services | HJMH Innovations",
    description:
      "Explore digital printing, large-format printing, signage, corporate stationery, branded merchandise and promotional materials.",
  },
  contact: {
    slug: "contact",
    pageId: "contact",
    path: "/contact",
    title: "Contact Us | HJMH Innovations Limited",
    description:
      "Visit HJMH Innovations Limited at Suite B1, SHM Complex, Mabushi, Abuja, to discuss your printing or branding project.",
  },
  "our-works": {
    slug: "our-works",
    pageId: "works",
    path: "/our-works",
    title: "Our Works | HJMH Innovations Limited",
    description:
      "Explore examples of our printing and branding work, from business stationery and postcards to exhibition banners and signage.",
  },
};