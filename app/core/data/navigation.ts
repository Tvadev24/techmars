/**
 * Single source of truth for site navigation. The header mega-menu, the mobile
 * drawer, and the footer all read from here so a new service page only has to
 * be added once.
 */

export type NavLink = {
  label: string;
  href: string;
  /** Shown in the mega menu only. Keep to one short line. */
  description?: string;
  /** Lucide icon name, resolved in `NavIcon`. */
  icon?: string;
};

export type NavGroup = {
  label: string;
  /** `mega` renders the two-column panel; `list` renders a compact dropdown. */
  layout: "mega" | "list";
  /** Promo rail shown on the right of a mega panel. */
  feature?: { title: string; description: string; href: string; cta: string };
  links: NavLink[];
};

export const PRODUCT_LINKS: NavLink[] = [
  {
    label: "Techmars Freight",
    href: "/products/techmars-freight",
    description: "AI-native Freight Operating System.",
    icon: "ship",
  },
  {
    label: "Techmars WMS",
    href: "/products/nxt-wms",
    description: "Autonomous warehouse management system.",
    icon: "layers",
  },
  {
    label: "Techmars Courier Express",
    href: "/products/courier-express",
    description: "Multicarrier shipping and RTO defense.",
    icon: "truck",
  },
  {
    label: "Techmars Sales & Finance",
    href: "/products/nxt-sales-finance",
    description: "CRM, billing, and accounting suite.",
    icon: "landmark",
  },
];

export const SERVICE_LINKS: NavLink[] = [
  {
    label: "Mobile App Development",
    href: "/services/mobile",
    description: "Native and cross-platform apps built to ship and scale.",
    icon: "smartphone",
  },
  {
    label: "Web App Development",
    href: "/services/web",
    description: "Performant web platforms and internal tooling.",
    icon: "globe",
  },
  {
    label: "AI & ML Solutions",
    href: "/services/ai",
    description: "Models, agents, and pipelines wired into your product.",
    icon: "sparkles",
  },
  {
    label: "UI/UX Design",
    href: "/services/design",
    description: "Research-led interfaces and design systems.",
    icon: "pen-tool",
  },
  {
    label: "Blockchain Development",
    href: "/services/blockchain",
    description: "Contracts, wallets, and audited on-chain systems.",
    icon: "link",
  },
  {
    label: "DevOps & Cloud",
    href: "/services/devops",
    description: "CI/CD, observability, and cost-aware infrastructure.",
    icon: "server",
  },
  {
    label: "Digital Marketing",
    href: "/services/digital-marketing",
    description: "Performance growth, SEO, and data-led acquisition.",
    icon: "trending-up",
  },
  {
    label: "Cyber Security",
    href: "/services/cyber-security",
    description: "Zero-trust defense, VAPT audits, and compliance.",
    icon: "shield-check",
  },
  {
    label: "SAP Solutions",
    href: "/services/sap",
    description: "S/4HANA implementation, integration, and custom Fiori apps.",
    icon: "database",
  },
];

export const TECHNOLOGY_LINKS: NavLink[] = [
  { label: "React Native", href: "/technology/react-native", description: "Cross-platform mobile apps with native performance.", icon: "atom" },
  { label: "Flutter", href: "/technology/flutter", description: "Multi-platform iOS, Android, and web apps from one codebase.", icon: "layers" },
  { label: "iOS (Swift)", href: "/technology/ios", description: "High-performance native iOS applications.", icon: "apple" },
  { label: "Android (Kotlin)", href: "/technology/android", description: "Modern native Android apps built for scale.", icon: "bot" },
  { label: "Node.js", href: "/technology/nodejs", description: "Scalable backend services, REST APIs, and microservices.", icon: "hexagon" },
  { label: "Next.js", href: "/technology/nextjs", description: "Full-stack React applications and SSR web platforms.", icon: "triangle" },
];

export const INDUSTRY_LINKS: NavLink[] = [
  { label: "Manufacturing", href: "/industries/manufacturing", description: "Smart MES, Industrial IoT, and plant floor telemetry.", icon: "factory" },
  { label: "Professional Services", href: "/industries/professional-services", description: "Practice management, client portals, and billing automation.", icon: "briefcase" },
  { label: "Healthcare", href: "/industries/healthcare", description: "HIPAA-compliant medical and health tech systems.", icon: "heart-pulse" },
  { label: "Fintech", href: "/industries/fintech", description: "PCI-DSS compliant banking, payments, and financial software.", icon: "landmark" },
  { label: "E-Commerce", href: "/industries/ecommerce", description: "High-conversion storefronts, inventory, and checkout engines.", icon: "shopping-bag" },
  { label: "Logistics", href: "/industries/logistics", description: "Fleet tracking, WMS, freight OS, and supply chain tech.", icon: "truck" },
];

export const COMPANY_LINKS: NavLink[] = [
  { label: "About Us", href: "/about", description: "Our business-first approach & leadership.", icon: "compass" },
  { label: "Insights", href: "/insights", description: "Perspectives for business & technology leaders.", icon: "file-text" },
  { label: "Careers", href: "/career", description: "Open engineering roles & culture.", icon: "users" },
  { label: "Contact", href: "/contact", description: "Talk to an engineer, not a form.", icon: "mail" },
];

export const NAV_GROUPS: NavGroup[] = [
  {
    label: "Products",
    layout: "mega",
    links: PRODUCT_LINKS,
    feature: {
      title: "Techmars Enterprise Suite",
      description:
        "AI-native Operating Systems for Freight, Warehouse, Courier & Financial operations.",
      href: "/products/techmars-freight",
      cta: "Explore Suite",
    },
  },
  {
    label: "Services",
    layout: "mega",
    links: SERVICE_LINKS,
    feature: {
      title: "Start with a technical audit",
      description:
        "A review of your architecture, delivery pipeline, and roadmap risk — with a costed plan at the end.",
      href: "/contact",
      cta: "Book an audit",
    },
  },
  {
    label: "Company",
    layout: "mega",
    links: COMPANY_LINKS,
    feature: {
      title: "Enterprise Software Engineering",
      description:
        "Fourteen years of designing, modernizing, and scaling mission-critical systems for startups and enterprises.",
      href: "/about",
      cta: "Know about us",
    },
  },
  {
    label: "Industries",
    layout: "mega",
    links: INDUSTRY_LINKS,
    feature: {
      title: "Industry Specific Solutions",
      description:
        "Tailored software engineering across Healthcare, Fintech, Logistics, and E-Commerce.",
      href: "/contact",
      cta: "Learn more",
    },
  },
];

export type ContactChannel = { label: string; href: string };

export type Office = {
  city: string;
  country: string;
  /** Optional legal entity name for the office. */
  entity?: string;
  /** Full street address. Omitted for offices where only the city is published. */
  address?: string;
  /** Optional office-specific phone number. */
  phone?: ContactChannel;
  /** Google Maps query string. Only the office shown on the contact map needs one. */
  mapQuery?: string;
  /** The office whose address and map represent the company by default. */
  primary?: boolean;
};

/** Head office address — referenced directly so CONTACT_DETAILS.address stays a string. */
const HQ_ADDRESS = "Osman Plaza, 1st Floor, Masab Tank, Hyderabad 500028";

export const CONTACT_PHONES: ContactChannel[] = [
  { label: "+91 9030622902", href: "tel:+919030622902" },
  { label: "+91 8977867800", href: "tel:+918977867800" },
  { label: "+971 55 637 8646", href: "tel:+971556378646" },
];

export const CONTACT_EMAILS: ContactChannel[] = [
  { label: "info@techmarsservices.com", href: "mailto:info@techmarsservices.com" },
  { label: "support@techmarsservices.com", href: "mailto:support@techmarsservices.com" },
  { label: "mumbai@techmarsservices.com", href: "mailto:mumbai@techmarsservices.com" },
];

export const OFFICES: Office[] = [
  {
    city: "Hyderabad",
    country: "India",
    address: HQ_ADDRESS,
    mapQuery: "Osman Plaza, Masab Tank, Hyderabad 500028",
    primary: true,
  },
  {
    city: "Mumbai",
    country: "India",
    address: "P/205, Gokul Garden, Thakur Complex, Kandivali (E), Mumbai 400101",
    mapQuery: "Gokul Garden, Thakur Complex, Kandivali East, Mumbai 400101",
  },
  {
    city: "Ajman",
    country: "UAE",
    entity: "Techmars Services LLC",
    address: "Ajman Free Zone",
    phone: { label: "+971 55 637 8646", href: "tel:+971556378646" },
  },
  { city: "Delaware", country: "USA" },
];

/** Single-slot contact details for the header, footer and structured data. */
export const CONTACT_DETAILS = {
  phone: CONTACT_PHONES[0].label,
  phoneHref: CONTACT_PHONES[0].href,
  email: CONTACT_EMAILS[0].label,
  emailHref: CONTACT_EMAILS[0].href,
  address: HQ_ADDRESS,
  hours: "Mon–Fri, 10:30 AM – 7:30 PM IST",
} as const;
