export const SITE = {
  name: "Prism Digital",
  tagline: "Building Brands. Creating Impact.",
  phone: "+91 7878660746",
  phoneRaw: "917878660746",
  email: "bharatsancheti.work@gmail.com",
  location: "India",
  url: "https://prismdigital.agency",
};

export const WHATSAPP_MESSAGE = "Hi Prism Digital, I want to discuss my business.";

export const whatsappLink = (message: string = WHATSAPP_MESSAGE) =>
  `https://wa.me/${SITE.phoneRaw}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Why Us", href: "#why-us" },
  { label: "Process", href: "#process" },
  { label: "Work", href: "#portfolio" },
  { label: "Packages", href: "#packages" },
  { label: "Contact", href: "#contact" },
];

export type SpectrumColor =
  | "amber"
  | "orange"
  | "coral"
  | "magenta"
  | "violet"
  | "blue"
  | "teal"
  | "green";

export const SPECTRUM_COLORS: SpectrumColor[] = [
  "amber",
  "orange",
  "coral",
  "magenta",
  "violet",
  "blue",
  "teal",
  "green",
];

export const SPECTRUM_HEX: Record<SpectrumColor, string> = {
  amber:   "#D4AF37",
  orange:  "#C9A84C",
  coral:   "#E8C96A",
  magenta: "#C9A84C",
  violet:  "#D4AF37",
  blue:    "#C9A84C",
  teal:    "#A8893C",
  green:   "#D4AF37",
};

export interface Service {
  title: string;
  description: string;
  icon: string;
  color: SpectrumColor;
}

export const SERVICES: Service[] = [
  {
    title: "Brand Identity",
    description:
      "Logos, color systems and voice that make your business instantly recognizable and impossible to ignore.",
    icon: "Gem",
    color: "amber",
  },
  {
    title: "Website Development",
    description:
      "Fast, conversion-focused websites engineered to turn visitors into paying customers, not just page views.",
    icon: "MonitorSmartphone",
    color: "orange",
  },
  {
    title: "Landing Pages",
    description:
      "High-converting single pages built for a single job: capturing leads for your next campaign or launch.",
    icon: "Layout",
    color: "coral",
  },
  {
    title: "Social Media Management",
    description:
      "Consistent, on-brand content calendars that keep your audience engaged and your feed always active.",
    icon: "Share2",
    color: "magenta",
  },
  {
    title: "Content Creation",
    description:
      "Scroll-stopping graphics, reels and copy crafted to match your brand's tone across every platform.",
    icon: "PenTool",
    color: "violet",
  },
  {
    title: "Video Editing",
    description:
      "Punchy, platform-ready edits that hold attention in the first three seconds and keep it to the last.",
    icon: "Clapperboard",
    color: "blue",
  },
  {
    title: "SEO",
    description:
      "Technical and on-page optimisation that moves your business up the rankings where buyers are searching.",
    icon: "TrendingUp",
    color: "teal",
  },
  {
    title: "Performance Marketing",
    description:
      "Data-driven campaigns built around one metric that matters: return on every rupee you spend.",
    icon: "Rocket",
    color: "green",
  },
  {
    title: "Google Ads",
    description:
      "Search and display campaigns tuned continuously to lower your cost per lead while raising quality.",
    icon: "Search",
    color: "amber",
  },
  {
    title: "Meta Ads",
    description:
      "Facebook and Instagram funnels built to find your ideal customer and follow them through to purchase.",
    icon: "AtSign",
    color: "coral",
  },
  {
    title: "Lead Generation",
    description:
      "End-to-end funnels, from first click to booked call, so your pipeline never runs dry.",
    icon: "Users",
    color: "blue",
  },
];

export interface Feature {
  title: string;
  description: string;
  icon: string;
}

export const WHY_FEATURES: Feature[] = [
  {
    title: "Creative Strategy",
    description: "Every project starts with a plan built around your goals, not a generic template.",
    icon: "Lightbulb",
  },
  {
    title: "Fast Delivery",
    description: "Streamlined workflows mean your brand goes live in days, not months.",
    icon: "Zap",
  },
  {
    title: "Premium Design",
    description: "Every pixel is considered, so your brand looks as good as it performs.",
    icon: "Sparkles",
  },
  {
    title: "Growth Focused",
    description: "We measure success in leads and revenue, never just likes and impressions.",
    icon: "LineChart",
  },
  {
    title: "Affordable Pricing",
    description: "Agency-grade output without the agency-sized invoice.",
    icon: "Wallet",
  },
  {
    title: "Dedicated Support",
    description: "A real team on WhatsApp, ready when you have a question or a new idea.",
    icon: "Headset",
  },
  {
    title: "Result Driven",
    description: "We report on numbers that matter to your business, in plain language.",
    icon: "Target",
  },
  {
    title: "No Lock-In Contracts",
    description: "We earn your trust every month with results, not a signature on a contract.",
    icon: "ShieldCheck",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: "01",
    title: "Discover",
    description: "We study your business, your market and your customers to find where the growth is hiding.",
  },
  {
    step: "02",
    title: "Strategy",
    description: "We build a channel plan mapped to your budget, timeline and goals, with no guesswork.",
  },
  {
    step: "03",
    title: "Execute",
    description: "Our team designs, builds and launches across every channel your strategy calls for.",
  },
  {
    step: "04",
    title: "Scale",
    description: "We track what works, cut what doesn't, and reinvest into the channels driving results.",
  },
];

export interface Package {
  name: string;
  price: string;
  recommended?: boolean;
  features: string[];
}

export const PACKAGES: Package[] = [
  {
    name: "Starter",
    price: "₹10,000",
    features: [
      "Brand Setup",
      "Landing Page",
      "Social Media Setup",
      "Basic SEO",
      "WhatsApp Button",
    ],
  },
  {
    name: "Growth",
    price: "₹20,000",
    recommended: true,
    features: [
      "Business Website",
      "Social Media Management",
      "Content Strategy",
      "SEO",
      "Monthly Report",
    ],
  },
  {
    name: "Premium",
    price: "₹35,000+",
    features: [
      "Complete Branding",
      "Premium Website",
      "SEO",
      "Performance Marketing",
      "Social Media Management",
      "Lead Generation",
    ],
  },
];

export interface PortfolioItem {
  title: string;
  category: "Website" | "Branding" | "Social Media";
  color: SpectrumColor;
  description: string;
}

export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    title: "Aarna Interiors",
    category: "Website",
    color: "amber",
    description: "A premium interior design studio site with a booking-ready quote funnel.",
  },
  {
    title: "Vantage Fitness",
    category: "Branding",
    color: "coral",
    description: "Full identity system for a boutique fitness studio, from logo to gym signage.",
  },
  {
    title: "Kora Skincare",
    category: "Social Media",
    color: "magenta",
    description: "A six-month content system that tripled a skincare brand's engagement rate.",
  },
  {
    title: "Northfield Realty",
    category: "Website",
    color: "blue",
    description: "A listings-driven real estate platform with integrated lead capture.",
  },
  {
    title: "Studio Ember",
    category: "Branding",
    color: "orange",
    description: "Identity and packaging design for a specialty coffee roaster's national launch.",
  },
  {
    title: "Loop Fashion Co.",
    category: "Social Media",
    color: "teal",
    description: "Reels-first strategy that turned a fashion label into a category name to know.",
  },
];

export interface WebsiteProject {
  name: string;
  url: string;
  description: string;
  color: SpectrumColor;
}

export const WEBSITE_PROJECTS: WebsiteProject[] = [
  {
    name: "Nimbus Learning",
    url: "https://www.nimbuslearning.tech",
    description:
      "A clean, modern website built for Nimbus Learning to bring their ed-tech offering online.",
    color: "blue",
  },
  {
    name: "Chitra Stone",
    url: "https://www.chitrastone.com",
    description:
      "A premium showcase website for Chitra Stone's catalogue, built to turn browsers into inquiries.",
    color: "amber",
  },
  {
    name: "Ledger Orbit",
    url: "https://www.ledgerorbit.tech",
    description:
      "A sharp, professional website built to establish Ledger Orbit's online presence.",
    color: "violet",
  },
];

export interface VideoProject {
  title: string;
  driveId: string;
  category: string;
  color: SpectrumColor;
}

export const VIDEO_PROJECTS: VideoProject[] = [
  {
    title: "Chitra Stone — Event edit",
    driveId: "1TZnpZgV-YjGK5_yZsl2Vr8Pp2JtlNVdJ",
    category: "Chitra Stone",
    color: "amber",
  },
  {
    title: "Chitra Stone — Product Reel",
    driveId: "10n9Y9Ooi3S9HGDUlCOemDRBCMYuXDxnH",
    category: "Chitra Stone",
    color: "orange",
  },
  {
    title: "Chitra Stone — Feb Highlight",
    driveId: "1v_tLimpWS3EEJVC53OYnyxOHOx7g7qmz",
    category: "Chitra Stone",
    color: "coral",
  },
  {
    title: "Tech Ki Baat — Overnight Charging",
    driveId: "103HP2P8SYxHbpUA44IVkHHbzAc5YYPfT",
    category: "Tech Ki Baat",
    color: "teal",
  },
  {
    title: "Tech Ki Baat — App Permissions Explained",
    driveId: "1BL0q0zJ40TYcvDwnQXCfx3nW42w6CEIV",
    category: "Tech Ki Baat",
    color: "blue",
  },
  {
    title: "Tech Ki Baat — Episode 1.1",
    driveId: "1WSkQwk3RJm_z_tRX4Llsd1zROLChWSBO",
    category: "Tech Ki Baat",
    color: "violet",
  },
  {
    title: "Tech Ki Baat — Double Top Strategy",
    driveId: "1sxpqOlSsmYIGgYgHYDJA2ANYNOaPDJwQ",
    category: "Tech Ki Baat",
    color: "green",
  },
  {
    title: "AI Seminar Recap",
    driveId: "1cYSIUsOL4w60YqUVSrNgMAiYZcsczLCY",
    category: "Reels & Highlights",
    color: "magenta",
  },
  {
    title: "IPL Highlights — LSG vs RR",
    driveId: "1U3NSfaz8EJM35svAmq-RdbiCvWbLJKB_",
    category: "Reels & Highlights",
    color: "blue",
  },
  
  {
    title: "Food Vlogger Edit",
    driveId: "1dM8j9RzO9aDaRV75evGJ-H2AyO95zF0q",
    category: "Reels & Highlights",
    color: "amber",
  },
];

export interface Testimonial {
  name: string;
  role: string;
  quote: string;
  color: SpectrumColor;
}

export const TESTIMONIALS: Testimonial[] = [
  {
    name: "Rohan Mehta",
    role: "Founder, Aarna Interiors",
    quote:
      "Prism Digital rebuilt our entire online presence in three weeks. Inquiries doubled within the first month of launch.",
    color: "amber",
  },
  {
    name: "Simran Kaur",
    role: "Owner, Vantage Fitness",
    quote:
      "They didn't just design a logo, they gave our studio a full identity that our members actually talk about.",
    color: "coral",
  },
  {
    name: "Aditya Rao",
    role: "Director, Northfield Realty",
    quote:
      "Our cost per lead dropped by half after they took over our ad accounts. Reporting is clear and honest every month.",
    color: "blue",
  },
  {
    name: "Neha Bhandari",
    role: "Founder, Kora Skincare",
    quote:
      "The content calendar alone was worth the investment. Our engagement rate tripled in under six months.",
    color: "magenta",
  },
  {
    name: "Karan Sharma",
    role: "CEO, Studio Ember",
    quote:
      "Fast, professional and genuinely invested in our growth. Prism feels like an in-house team, not a vendor.",
    color: "teal",
  },
];

export interface FAQItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "How long does a typical project take?",
    answer:
      "Most landing pages launch within 5-7 days. Full websites and branding projects typically take 2-4 weeks depending on scope, and we agree on a timeline before any work begins.",
  },
  {
    question: "Do I need to know anything technical to work with you?",
    answer:
      "No. We handle strategy, design, development and reporting end to end. You focus on running your business, we handle everything digital.",
  },
  {
    question: "Can I upgrade my package later?",
    answer:
      "Yes, all packages are built to grow with you. Most clients start with Starter or Growth and move up as their business scales.",
  },
  {
    question: "Do you work with businesses outside India?",
    answer:
      "Yes, while we're based in India, we work with clients globally across time zones through WhatsApp, calls and email.",
  },
  {
    question: "What's included in the monthly report?",
    answer:
      "Traffic, leads, ad performance and social growth, explained in plain language with clear recommendations for the month ahead, not just raw numbers.",
  },
  {
    question: "How do I get started?",
    answer:
      "Tap any 'Book Free Call' or WhatsApp button on this page. We'll reply within a few hours to understand your business and recommend the right package.",
  },
];

export interface Stat {
  value: number;
  suffix: string;
  label: string;
}

export const STATS: Stat[] = [
  { value: 120, suffix: "+", label: "Projects Delivered" },
  { value: 60, suffix: "+", label: "Happy Clients" },
  { value: 4, suffix: "x", label: "Avg. Lead Growth" },
  { value: 98, suffix: "%", label: "Client Retention" },
];

export interface CaseStudy {
  industry: string;
  title: string;
  summary: string;
  tags: string[];
  color: SpectrumColor;
  metrics: { label: string; value: string }[];
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    industry: "Interior Design",
    title: "Aarna Interiors — Fully Booked Within 60 Days",
    summary:
      "A premium interior studio with almost no online presence came to us needing a website that could actually convert quote requests.",
    tags: ["Website", "SEO", "Lead Gen"],
    color: "amber",
    metrics: [
      { label: "Inquiries", value: "+118%" },
      { label: "Avg. Deal Size", value: "₹2.4L" },
      { label: "Page Speed", value: "96/100" },
    ],
  },
  {
    industry: "Fitness & Wellness",
    title: "Vantage Fitness — A Brand Members Talk About",
    summary:
      "We rebuilt Vantage's identity from the logo up, then extended it across signage, merchandise and every touchpoint members see.",
    tags: ["Branding", "Social Media"],
    color: "coral",
    metrics: [
      { label: "New Members", value: "+64%" },
      { label: "Engagement", value: "3.1x" },
      { label: "Retention", value: "+22%" },
    ],
  },
  {
    industry: "Real Estate",
    title: "Northfield Realty — Half The Cost Per Lead",
    summary:
      "Northfield's ad accounts were burning budget with little to show for it. We rebuilt the funnel around qualified, ready-to-move leads.",
    tags: ["Google Ads", "Meta Ads", "Website"],
    color: "blue",
    metrics: [
      { label: "Cost Per Lead", value: "-52%" },
      { label: "Qualified Leads", value: "+80%" },
      { label: "ROAS", value: "5.2x" },
    ],
  },
];

export interface Industry {
  name: string;
  icon: string;
}

export const INDUSTRIES: Industry[] = [
  { name: "Real Estate", icon: "Home" },
  { name: "Healthcare", icon: "HeartPulse" },
  { name: "Fashion & Retail", icon: "Shirt" },
  { name: "Food & Hospitality", icon: "UtensilsCrossed" },
  { name: "Fitness & Wellness", icon: "Dumbbell" },
  { name: "Education", icon: "GraduationCap" },
  { name: "Technology", icon: "Cpu" },
  { name: "Finance", icon: "Landmark" },
  { name: "Interior & Home", icon: "Sofa" },
  { name: "Automotive", icon: "Car" },
  { name: "Beauty & Skincare", icon: "Sparkle" },
  { name: "Professional Services", icon: "Briefcase" },
];

export const PLATFORMS: string[] = [
  "Google Ads",
  "Meta Ads",
  "Google Analytics",
  "Search Console",
  "SEMrush",
  "Instagram",
  "LinkedIn Ads",
  "WordPress",
  "Shopify",
  "Mailchimp",
  "Canva",
  "Google Maps",
];
