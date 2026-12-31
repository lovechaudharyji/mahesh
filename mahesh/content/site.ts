export const site = {
  name: "Positronics Innovation Pvt. Ltd.",
  shortName: "Positronics Innovation",
  tagline: "Transforming Waste, Powering the Future.",
  description:
    "Positronics Innovation delivers advanced plasma gasification technology for waste-to-energy, waste-to-hydrogen and high-value resource recovery.",
  url: "https://www.positronicsinnovation.com",
  address: {
    lines: [
      "P-184, Suren Sarkar Road",
      "Samrat Apartments, Ground Floor",
      "Kolkata – 700010",
      "India",
    ],
    locality: "Kolkata",
    region: "West Bengal",
    postalCode: "700010",
    country: "India",
  },
  /**
   * Contact channels are intentionally left configurable.
   * Provide real values through environment variables — never hardcode invented details.
   */
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "",
  phone: process.env.NEXT_PUBLIC_CONTACT_PHONE ?? "",
  social: {
    linkedin: process.env.NEXT_PUBLIC_SOCIAL_LINKEDIN ?? "",
    x: process.env.NEXT_PUBLIC_SOCIAL_X ?? "",
    youtube: process.env.NEXT_PUBLIC_SOCIAL_YOUTUBE ?? "",
  },
} as const;

export type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string; description?: string }[];
};

export const primaryNav: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  {
    label: "Technology",
    href: "/technology",
    children: [
      { label: "Plasma Gasification", href: "/technology#plasma-gasification", description: "Ultra-high-temperature waste conversion" },
      { label: "Plasma Energy System", href: "/technology#ppes", description: "Integrated waste-to-value platform" },
      { label: "Process Flow", href: "/technology#process-flow", description: "Five-stage intake to recovery" },
    ],
  },
  { label: "Products", href: "/products" },
  { label: "Contact", href: "/contact" },
];

export const headerCta = { label: "Discuss Your Project", href: "/contact#enquiry" };
