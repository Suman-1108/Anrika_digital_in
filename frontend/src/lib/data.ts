import { ShowcaseMediaItem, ProcessStep, PillarItem } from "@/types";
export { SERVICES_DATA } from "@/data/services-data";
export { PORTFOLIO_DATA } from "@/data/portfolio-data";

export const SHOWCASE_MEDIA_DATA: ShowcaseMediaItem[] = [
  {
    id: "film-01",
    title: "Light & Resonance — Luxury Brand Film",
    category: "Commercial Cinema",
    duration: "01:24",
    resolution: "4K DCI Cinema",
    thumbnail: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop",
    description: "A sensorial exploration of craftsmanship, captured with vintage prime lenses under warm dawn light to evoke timeless brand prestige.",
    tags: ["Direction", "Cinematography", "Sound Design", "Color Grading"],
  },
  {
    id: "film-02",
    title: "Precision In Motion — Timepiece Commercial",
    category: "Product Cinematography",
    duration: "00:45",
    resolution: "8K Red Helium",
    thumbnail: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?q=80&w=1200&auto=format&fit=crop",
    description: "High-speed macro capture detailing intricate mechanical movements, fluid light reflections, and tactile metallic textures.",
    tags: ["High-Speed Phantom", "Macro Optics", "Studio Staging"],
  },
  {
    id: "film-03",
    title: "Organic Essence — Editorial Stills & Motion",
    category: "Product & Campaign",
    duration: "00:30",
    resolution: "Ultra-HD Pro",
    thumbnail: "https://images.unsplash.com/photo-1556228720-195a672e8a03?q=80&w=1200&auto=format&fit=crop",
    description: "Warm cream backgrounds, soft natural shadows, and organic botanicals celebrating pure minimalist beauty products.",
    tags: ["Studio Lighting", "Art Direction", "Motion Retouch"],
  },
  {
    id: "film-04",
    title: "The Urban Vanguard — High-Energy Campaign",
    category: "Social Advertising",
    duration: "00:15",
    resolution: "9:16 Social Master",
    thumbnail: "https://images.unsplash.com/photo-1517841905240-472988babdf9?q=80&w=1200&auto=format&fit=crop",
    description: "Kinetic pacing, rhythmic sound design, and bold typography designed specifically to halt scrolling feeds on Instagram and Meta.",
    tags: ["Meta Ad Creative", "Pacing & Cut", "Dynamic Typography"],
  },
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    number: "01",
    title: "Discover",
    subtitle: "Insight & Diagnosis",
    description: "We immerse ourselves in your business ecosystem, decode your audience psychology, audit competitors, and define measurable milestones.",
    details: [
      "Stakeholder Discovery Workshop",
      "Audience Segmentation & Persona Mapping",
      "Competitive Digital Benchmark",
      "Brand Positioning Architecture",
    ],
  },
  {
    number: "02",
    title: "Strategize",
    subtitle: "Architecture & Creative Direction",
    description: "We craft an actionable roadmap combining visual art direction, technology stack selection, conversion funnels, and editorial guidelines.",
    details: [
      "Creative Moodboards & Typography Systems",
      "Full-Funnel Meta Ad Strategy",
      "Information Architecture & Wireframes",
      "Content Production Schedule",
    ],
  },
  {
    number: "03",
    title: "Create",
    subtitle: "Production & Engineering",
    description: "Our studio brings the vision alive: code engineered with modern precision, cinema cameras rolling in studio, and magnetic ad creatives designed.",
    details: [
      "Next.js Development & 3D Integration",
      "Studio Photography & Commercial Film",
      "High-Converting Copywriting",
      "Interactive Prototyping & Motion",
    ],
  },
  {
    number: "04",
    title: "Launch",
    subtitle: "Orchestration & Rollout",
    description: "We orchestrate a seamless deployment with automated tests, conversion API verification, pixel diagnostics, and coordinated marketing pushes.",
    details: [
      "Lighthouse & Cross-Browser QA",
      "Meta Ads Campaign Launch & Scaling",
      "Technical SEO & Indexing Setup",
      "Zero-Downtime Server Deployment",
    ],
  },
  {
    number: "05",
    title: "Grow",
    subtitle: "Optimization & Expansion",
    description: "Post-launch velocity: continuous creative refreshes, data-backed conversion rate optimization, algorithmic testing, and sustainable brand dominance.",
    details: [
      "Weekly Attribution & ROAS Analysis",
      "Dynamic A/B Testing & Iteration",
      "Ongoing Organic Search Acceleration",
      "Strategic Quarterly Evolutions",
    ],
  },
];

export const PILLARS_DATA: PillarItem[] = [
  {
    number: "01",
    title: "Creative-First Approach",
    description: "We never settle for sterile agency templates. Every layout, color nuance, and headline is crafted like a gallery monograph to captivate attention.",
    highlight: "Editorial Distinction",
  },
  {
    number: "02",
    title: "Technology-Driven Solutions",
    description: "Built on high-performance frameworks (Next.js, Three.js, React), ensuring instantaneous load speeds, silky fluidity, and rock-solid reliability.",
    highlight: "Modern Engineering",
  },
  {
    number: "03",
    title: "Strategic Digital Marketing",
    description: "Meta advertising, algorithmic bidding, and audience testing engineered strictly around real business return on investment rather than vanity metrics.",
    highlight: "Measurable Impact",
  },
  {
    number: "04",
    title: "Quality Content Production",
    description: "In-house cinema cameras, studio lighting, macro optics, and skilled art directors creating broadcast-caliber photography and commercial films.",
    highlight: "Cinematic Standards",
  },
  {
    number: "05",
    title: "Client-Focused Execution",
    description: "Transparent collaboration, dedicated creative directors, and rapid turnaround cycles that keep you informed, empowered, and ahead of deadlines.",
    highlight: "Dedicated Partnership",
  },
  {
    number: "06",
    title: "End-to-End Digital Services",
    description: "From code to cinema, from paid advertising to technical SEO: one synchronized partner delivering an integrated, premium digital ecosystem.",
    highlight: "Holistic Ecosystem",
  },
];

export const TESTIMONIALS_DATA = [
  {
    id: "testimonial-01",
    quote:
      "Anrika Digital Innovation elevated our digital presence with clear patient-focused communication, responsive web engineering, and dependable campaign coordination.",
    author: "Digital & Outreach Desk",
    title: "Healthcare Communications",
    brand: "Velammal Hospital, Chennai",
    year: "2026",
    category: "Digital Presence & Web Engineering",
  },
  {
    id: "testimonial-02",
    quote:
      "Partnering with Anrika brought structure, speed, and sharp visual storytelling to our brand growth initiatives. Every deliverable was executed cleanly on schedule.",
    author: "Strategy & Operations Team",
    title: "Corporate Partnership",
    brand: "Capestargix Company",
    year: "2026",
    category: "Brand Strategy & Performance",
  },
  {
    id: "testimonial-03",
    quote:
      "From high-impact festive creatives to audience-targeted Meta campaigns, Anrika Digital Innovation helped Red Crackers reach new customers with standout promotional visuals.",
    author: "Brand & Promotions Team",
    title: "Commercial Campaigns",
    brand: "Red Crackers",
    year: "2026",
    category: "Creative Advertising & Meta Ads",
  },
];

