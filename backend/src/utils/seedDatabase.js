const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const User = require("../models/User");
const Service = require("../models/Service");
const Project = require("../models/Project");
const Career = require("../models/Career");
const JobApplication = require("../models/JobApplication");
const Contact = require("../models/Contact");
const Testimonial = require("../models/Testimonial");
const Setting = require("../models/Setting");

const INITIAL_SERVICES = [
  {
    slug: "web-development",
    number: "01",
    title: "Website Development",
    subtitle: "High-Performance Digital Architecture",
    description:
      "Bespoke digital flagships engineered with modern frameworks, micro-interactions, responsive ergonomics, and high conversion velocity.",
    items: [
      "Business Websites",
      "E-commerce Development",
      "Landing Pages",
      "Custom Web Applications",
      "Website Maintenance",
    ],
    features: [
      "Next.js & React App Architecture",
      "Headless CMS & E-Commerce Integration",
      "Mobile-First Responsive Design",
      "Lighthouse 95+ Performance Tuning",
      "Subtle 3D & Micro-Animations",
    ],
    iconName: "Code2",
    badge: "ENGINEERING",
    order: 1,
  },
  {
    slug: "meta-ads",
    number: "02",
    title: "Meta Ads & Performance",
    subtitle: "High-ROI Algorithmic Targeting",
    description:
      "Precision-driven Facebook and Instagram paid ad ecosystems built on predictive creative testing, conversion API tracking, and revenue scaling.",
    items: [
      "Facebook Advertising",
      "Instagram Advertising",
      "Lead Generation",
      "Campaign Management",
      "Audience Targeting",
    ],
    features: [
      "Custom Pixel & CAPI Implementation",
      "A/B Dynamic Creative Testing",
      "Retargeting & Lookalike Funnels",
      "ROAS-Driven Budget Allocation",
      "Real-Time Attribution Analytics",
    ],
    iconName: "Target",
    badge: "PERFORMANCE",
    order: 2,
  },
  {
    slug: "photo-video",
    number: "03",
    title: "Photography & Videography",
    subtitle: "Cinematic Visual Storytelling",
    description:
      "Studio-grade commercial imagery, product cinematography, and documentary-style brand narratives capturing the tactile soul of your products.",
    items: [
      "Product Photography",
      "Commercial Photography",
      "Promotional Videos",
      "Corporate Videos",
      "Event Coverage",
    ],
    features: [
      "4K / 8K Cinema Camera Workflows",
      "Creative Art Direction & Lighting",
      "Professional Sound Design & Color Grade",
      "Macro & Studio Product Staging",
      "Multi-Format Social Video Cuts",
    ],
    iconName: "Camera",
    badge: "CINEMA & PRODUCTION",
    order: 3,
  },
  {
    slug: "creative-ads",
    number: "04",
    title: "Creative Advertising",
    subtitle: "Disruptive Brand Expressions",
    description:
      "Compelling creative campaigns that command attention, evoke emotion, and imprint lasting brand authority across physical and digital touchpoints.",
    items: [
      "Brand Advertising",
      "Advertising Campaigns",
      "Promotional Creatives",
      "Banner Design",
      "Marketing Materials",
    ],
    features: [
      "Conceptual Copywriting & Art Direction",
      "Multi-Channel Campaign Toolkits",
      "Motion Graphics & 3D Key Art",
      "High-Impact Billboard & Print Art",
      "Conversion-Optimized Ad Assets",
    ],
    iconName: "Sparkles",
    badge: "CREATIVE DIRECTION",
    order: 4,
  },
  {
    slug: "social-media",
    number: "05",
    title: "Social Media Management",
    subtitle: "Organic Authority & Community",
    description:
      "Cohesive aesthetic curation, algorithmically tuned short-form content, and daily brand engagement transforming followers into loyal advocates.",
    items: [
      "Instagram Management",
      "Facebook Management",
      "Social Media Content",
      "Content Planning",
      "Brand Engagement",
    ],
    features: [
      "Editorial Grid & Aesthetic Design",
      "Reels & TikTok Production Direction",
      "Community Outreach & Direct Engagement",
      "Monthly Content Calendars",
      "Audience Sentiment & Growth Reports",
    ],
    iconName: "Share2",
    badge: "COMMUNITY & GROWTH",
    order: 5,
  },
  {
    slug: "seo-strategy",
    number: "06",
    title: "SEO & Digital Strategy",
    subtitle: "Dominant Search Visibility",
    description:
      "End-to-end technical SEO, semantic keyword dominance, and high-level digital positioning ensuring your brand ranks at the top of market intent.",
    items: [
      "Search Engine Optimization",
      "Google Business Profile",
      "Website Optimization",
      "Keyword Research",
      "Digital Growth Strategy",
    ],
    features: [
      "Technical Core Web Vitals Audits",
      "Local Search & Map Pack Dominance",
      "High-Intent Keyword Roadmaps",
      "Authority Link Strategy",
      "Omni-Channel Strategic Blueprints",
    ],
    iconName: "TrendingUp",
    badge: "STRATEGY & DISCOVERY",
    order: 6,
  },
];

const INITIAL_TESTIMONIALS = [
  {
    quote:
      "Anrika Digital Innovation elevated our digital presence with clear patient-focused communication, responsive web engineering, and dependable campaign coordination.",
    author: "Digital & Outreach Desk",
    title: "Healthcare Communications",
    brand: "Velammal Hospital, Chennai",
    year: "2026",
    category: "Digital Presence & Web Engineering",
    order: 1,
  },
  {
    quote:
      "Partnering with Anrika brought structure, speed, and sharp visual storytelling to our brand growth initiatives. Every deliverable was executed cleanly on schedule.",
    author: "Strategy & Operations Team",
    title: "Corporate Partnership",
    brand: "Capestargix Company",
    year: "2026",
    category: "Brand Strategy & Performance",
    order: 2,
  },
  {
    quote:
      "From high-impact festive creatives to audience-targeted Meta campaigns, Anrika Digital Innovation helped Red Crackers reach new customers with standout promotional visuals.",
    author: "Brand & Promotions Team",
    title: "Commercial Campaigns",
    brand: "Red Crackers",
    year: "2026",
    category: "Creative Advertising & Meta Ads",
    order: 3,
  },
];

async function seedInitialData() {
  try {
    // 1. Seed default Super Admin if zero users exist (never exposes credentials)
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      const adminEmail = (process.env.ADMIN_EMAIL || "admin@anrika.co.in").trim().toLowerCase();
      const initialPassword =
        (process.env.ADMIN_PASSWORD || process.env.ADMIN_PASSCODE || "").trim() || "Anrika@2026!";

      await User.create({
        name: "Anrika Super Admin",
        email: adminEmail,
        password: initialPassword,
        role: "super_admin",
      });
      console.log("[Seed] Default Super Admin account initialized.");
    }

    // 2. Seed Services if empty
    if ((await Service.countDocuments()) === 0) {
      await Service.insertMany(INITIAL_SERVICES);
      console.log("[Seed] Seeded initial Services collection.");
    }

    // 3. Seed Testimonials if empty
    if ((await Testimonial.countDocuments()) === 0) {
      await Testimonial.insertMany(INITIAL_TESTIMONIALS);
      console.log("[Seed] Seeded initial Testimonials collection.");
    }

    // 3b. Seed Projects if empty
    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany([
        {
          slug: "aura-haute",
          title: "Aura Haute Joaillerie",
          category: "web",
          categoryLabel: "Website Development",
          client: "Aura High Atelier",
          year: "2026",
          description:
            "An experiential editorial e-commerce platform combining 3D product viewports, silky micro-transitions, and bespoke gold-accented typography for a high jewelry atelier.",
          image: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=1200&auto=format&fit=crop",
          aspectRatio: "portrait",
          deliverables: ["Next.js Flagship Store", "Interactive 3D Jewelry Viewer", "Bespoke Editorial Typography"],
          metrics: "+148% Avg. Session Duration",
          accentColor: "#722F37",
          featured: true,
        },
        {
          slug: "botanica-living",
          title: "Botanica Living Concept",
          category: "ads",
          categoryLabel: "Meta Ads & Performance",
          client: "Botanica Organics",
          year: "2026",
          description:
            "Holistic organic wellness campaign featuring botanical motion assets, automated lookalike funnels, and high-converting carousel ads across Instagram & Meta.",
          image: "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?q=80&w=1200&auto=format&fit=crop",
          aspectRatio: "landscape",
          deliverables: ["Meta Ads Creative Suite", "Dynamic Video Retargeting", "Custom Landing Page Flow"],
          metrics: "4.8x ROAS Initial Testing",
          accentColor: "#342A29",
          featured: true,
        },
        {
          slug: "kinetic-velocity",
          title: "Kinetic Velocity Film",
          category: "photo-video",
          categoryLabel: "Photography & Videography",
          client: "Kinetic Athletics",
          year: "2026",
          description:
            "Cinematic commercial series shot on anamorphic lenses showcasing high-performance urban athletic apparel with dynamic high-speed lighting and immersive sound.",
          image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?q=80&w=1200&auto=format&fit=crop",
          aspectRatio: "landscape",
          deliverables: ["Commercial Hero Film (60s)", "6x Social Cutdowns", "Macro Fabric Stills"],
          metrics: "Over 850k Organic Views",
          accentColor: "#722F37",
          featured: true,
        },
      ]);
      console.log("[Seed] Seeded initial Projects collection.");
    }

    // 4. Import official initial careers-data.json (Telecaller & CRM Executive) cleanly
    const LEGACY_DEMO_JOB_IDS = [
      "senior-fullstack",
      "creative-3d-frontend",
      "lead-ui-designer",
      "meta-ads-specialist",
      "commercial-cinematographer",
      "social-content-strategist",
    ];
    const LEGACY_DEMO_APP_IDS = ["APP-2026-A101", "APP-2026-B204"];

    await Career.deleteMany({ legacyId: { $in: LEGACY_DEMO_JOB_IDS } });
    await JobApplication.deleteMany({ applicationCode: { $in: LEGACY_DEMO_APP_IDS } });

    const careersJsonPath = path.resolve(__dirname, "../../../frontend/src/data/careers-data.json");
    if (fs.existsSync(careersJsonPath)) {
      const raw = JSON.parse(fs.readFileSync(careersJsonPath, "utf-8"));
      if (Array.isArray(raw.jobs) && (await Career.countDocuments()) === 0) {
        await Career.insertMany(
          raw.jobs.map((j) => ({
            legacyId: j.id,
            slug: j.slug || j.id,
            title: j.title,
            department: j.department,
            location: j.location || "Remote / Onsite",
            workModes: Array.isArray(j.workModes) && j.workModes.length ? j.workModes : ["Remote", "Onsite"],
            type: j.type || "Full-time",
            experience: j.experience || "Freshers may apply",
            salary: j.salary || "",
            summary: j.summary,
            responsibilities: j.responsibilities || [],
            requirements: j.requirements || [],
            preferredSkills: j.preferredSkills || [],
            status: j.status || "active",
            createdAt: j.createdAt ? new Date(j.createdAt) : new Date(),
            updatedAt: j.updatedAt ? new Date(j.updatedAt) : new Date(),
          }))
        );
        console.log(`[Seed] Seeded ${raw.jobs.length} official career openings from careers-data.json.`);
      }
    }

    // 5. Preserve any existing records from legacy `Anrika_invo` database without modifying it
    try {
      const legacyDb = mongoose.connection.useDb("Anrika_invo", { useCache: true }).db;
      const collections = await legacyDb.listCollections().toArray();
      const names = new Set(collections.map((c) => c.name));

      if (names.has("inquiries") && (await Contact.countDocuments()) === 0) {
        const legacyInquiries = await legacyDb.collection("inquiries").find().toArray();
        for (const doc of legacyInquiries) {
          if (!doc.email || !doc.name) continue;
          const code = doc.inquiryCode || `ADI-LEGACY-${String(doc._id).slice(-5).toUpperCase()}`;
          await Contact.updateOne(
            { inquiryCode: code },
            {
              $setOnInsert: {
                inquiryCode: code,
                name: doc.name,
                email: doc.email,
                phone: doc.phone || "",
                company: doc.company || "",
                service: doc.service || "General Inquiry",
                description: doc.description || "Migrated inquiry",
                status: doc.status || "new",
              },
            },
            { upsert: true }
          );
        }
        if (legacyInquiries.length > 0) {
          console.log(`[Seed] Copied ${legacyInquiries.length} inquiries from legacy database.`);
        }
      }

      if (names.has("applications")) {
        const legacyApps = await legacyDb.collection("applications").find().toArray();
        for (const app of legacyApps) {
          if (!app.email || !app.fullName) continue;
          const code = app.id || app.applicationCode || `APP-LEGACY-${String(app._id).slice(-5).toUpperCase()}`;
          await JobApplication.updateOne(
            { applicationCode: code },
            {
              $setOnInsert: {
                applicationCode: code,
                jobId: app.jobId || "general-application",
                jobTitle: app.jobTitle || "Application",
                fullName: app.fullName,
                email: app.email,
                phone: app.phone || "",
                portfolio: app.portfolio || "Not specified",
                experience: app.experience || "Not specified",
                coverNote: app.coverNote || "",
                resumeUrl: app.resumeUrl || "",
                resumeName: app.resumeName || "",
                status: app.status || "new",
                adminNotes: app.adminNotes || "",
              },
            },
            { upsert: true }
          );
        }
      }
    } catch {
      // Legacy database optional; continue cleanly
    }

    // 6. Seed default Studio Settings
    if ((await Setting.countDocuments()) === 0) {
      await Setting.create({
        key: "studio_info",
        value: {
          name: "ANRIKA DIGITAL INNOVATION",
          supportEmail: "support@anrika.co.in",
          phone: "+91 78459 85551",
          established: "2026",
        },
        description: "Core studio configuration",
      });
    }
  } catch (err) {
    console.warn("[Seed] Non-fatal seed warning:", err.message);
  }
}

module.exports = { seedInitialData };
