export type NavLink = { label: string; href: string; desc?: string };
export type NavItem = { label: string; href: string; children?: NavLink[] };

export const mainNav: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Products",
    href: "/products",
    children: [
      { label: "Structural Simulation Platform", href: "/products", desc: "3D frame analysis in the browser" },
      { label: "Capabilities", href: "/products#capabilities", desc: "What is available today" },
      { label: "Analysis types", href: "/products#analysis", desc: "Static, modal, time history" },
      { label: "Roadmap", href: "/products#roadmap", desc: "What is planned next" },
    ],
  },
  {
    label: "Solutions",
    href: "/solutions",
    children: [
      { label: "Structural analysis", href: "/solutions#structural" },
      { label: "Seismic analysis", href: "/solutions#seismic" },
      { label: "Material analysis", href: "/solutions#material" },
      { label: "Structural optimization", href: "/solutions#optimization" },
      { label: "Research and education", href: "/solutions#education" },
    ],
  },
  {
    label: "Industries",
    href: "/industries",
    children: [
      { label: "Civil engineering", href: "/industries#civil" },
      { label: "Construction and infrastructure", href: "/industries#infrastructure" },
      { label: "Hydropower", href: "/industries#hydropower" },
      { label: "Geotechnical engineering", href: "/industries#geotechnical" },
      { label: "Mechanical engineering", href: "/industries#mechanical" },
      { label: "Academic research", href: "/industries#academic" },
    ],
  },
  { label: "Technology", href: "/technology" },
  {
    label: "Resources",
    href: "/resources",
    children: [
      { label: "Knowledge center", href: "/resources" },
      { label: "Technical articles", href: "/resources?category=article" },
      { label: "Simulation tutorials", href: "/resources?category=tutorial" },
      { label: "Documentation", href: "/resources?category=docs" },
      { label: "Release notes", href: "/resources?category=release" },
      { label: "FAQs", href: "/resources#faq" },
    ],
  },
  { label: "Pricing", href: "/pricing" },
  { label: "Company", href: "/about" },
];

export const footerNav: { title: string; links: NavLink[] }[] = [
  {
    title: "Company",
    links: [
      { label: "About us", href: "/about" },
      { label: "Leadership", href: "/about#team" },
      { label: "Careers", href: "/about#careers" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Products",
    links: [
      { label: "Structural simulation", href: "/products" },
      { label: "Simulation technology", href: "/technology" },
      { label: "Plans and pricing", href: "/pricing" },
      { label: "Product documentation", href: "/resources?category=docs" },
    ],
  },
  {
    title: "Solutions",
    links: [
      { label: "Structural engineering", href: "/solutions#structural" },
      { label: "Infrastructure", href: "/industries#infrastructure" },
      { label: "Energy", href: "/industries#hydropower" },
      { label: "Research and education", href: "/solutions#education" },
    ],
  },
  {
    title: "Resources",
    links: [
      { label: "Blog", href: "/resources" },
      { label: "Technical articles", href: "/resources?category=article" },
      { label: "Documentation", href: "/resources?category=docs" },
      { label: "FAQs", href: "/resources#faq" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Privacy policy", href: "/privacy" },
      { label: "Terms of service", href: "/terms" },
      { label: "Cookie policy", href: "/cookies" },
    ],
  },
];