import fs from "fs";
import path from "path";
import { JobOpening, JobApplication, CareersDataStore, JobStatus, ApplicationStatus } from "@/types/careers";

const DATA_DIR = path.join(process.cwd(), "src", "data");
const DATA_FILE = path.join(DATA_DIR, "careers-data.json");

const INITIAL_JOBS: JobOpening[] = [
  {
    id: "senior-fullstack",
    title: "Senior Full-Stack Web Architect",
    department: "Engineering",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "3+ Years",
    salary: "$90,000 - $130,000",
    summary:
      "Architect bespoke digital flagships, high-velocity Next.js 15 applications, and headless commerce engines for global luxury and tech clients.",
    responsibilities: [
      "Develop ultra-responsive web applications using Next.js 15, React 19, TypeScript, and Tailwind CSS.",
      "Implement edge APIs, micro-interactions, dynamic animations, and headless CMS integrations.",
      "Achieve 95+ Google Lighthouse scores across performance, accessibility, and SEO.",
      "Collaborate directly with our art director to translate haute couture design files into pixel-perfect reality.",
    ],
    requirements: [
      "Proven track record building high-performance web applications with Next.js & TypeScript.",
      "Deep understanding of modern CSS, responsive layouts, web vitals, and browser performance.",
      "Familiarity with animation libraries (Framer Motion, GSAP) and 3D web fundamentals (Three.js/WebGL) is a major plus.",
      "Strong aesthetic sensibility and extreme attention to detail.",
    ],
    status: "active",
    createdAt: "2026-01-15T10:00:00.000Z",
    updatedAt: "2026-01-15T10:00:00.000Z",
  },
  {
    id: "creative-3d-frontend",
    title: "Creative Frontend & 3D Web Developer",
    department: "Engineering",
    location: "Remote",
    type: "Full-Time / Contract",
    experience: "2+ Years",
    salary: "$85,000 - $120,000",
    summary:
      "Craft immersive digital experiences with Three.js, WebGL shader transitions, interactive 3D viewports, and kinetic typography.",
    responsibilities: [
      "Build interactive 3D hero canvasses, product visualizers, and scroll-bound cinematic scenes.",
      "Write custom GLSL shaders, manage scene lighting, materials, and optimize render loops for 60fps mobile execution.",
      "Pair with UI designers to produce award-worthy digital experiences (Awwwards / FWA tier).",
      "Benchmark rendering budgets to ensure swift initial load times across all devices.",
    ],
    requirements: [
      "Demonstrated portfolio of interactive WebGL / Three.js / React Three Fiber work.",
      "Strong grasp of linear algebra, shader math, and real-time 3D asset optimization (GLTF/Draco).",
      "Mastery of Framer Motion, GSAP ScrollTrigger, and canvas state management.",
    ],
    status: "active",
    createdAt: "2026-01-18T10:00:00.000Z",
    updatedAt: "2026-01-18T10:00:00.000Z",
  },
  {
    id: "lead-ui-designer",
    title: "Lead Brand & UI/UX Designer",
    department: "Design",
    location: "Hybrid / On-Site",
    type: "Full-Time",
    experience: "3+ Years",
    salary: "$80,000 - $115,000",
    summary:
      "Establish visual identities, typography hierarchies, and luxury digital monographs for visionary founders and world-class brands.",
    responsibilities: [
      "Lead art direction for client branding, web layouts, and interactive design systems.",
      "Create high-fidelity interactive prototypes in Figma with micro-interactions and transitions.",
      "Design bespoke editorial layouts, serif/sans typographic pairings, and visual style guides.",
      "Conduct creative reviews and maintain design fidelity alongside frontend developers.",
    ],
    requirements: [
      "Exceptional portfolio demonstrating editorial, luxury, and digital design excellence.",
      "Mastery of Figma, Auto-layout, design tokens, and prototyping workflows.",
      "Deep passion for modern typography, grid theory, whitespace, and visual storytelling.",
    ],
    status: "active",
    createdAt: "2026-01-20T10:00:00.000Z",
    updatedAt: "2026-01-20T10:00:00.000Z",
  },
  {
    id: "meta-ads-specialist",
    title: "Meta Ads & Performance Growth Lead",
    department: "Growth",
    location: "Remote / Hybrid",
    type: "Full-Time",
    experience: "2+ Years",
    salary: "$75,000 - $110,000 + Performance Bonuses",
    summary:
      "Engineer high-ROAS paid acquisition ecosystems across Meta (Facebook & Instagram), executing algorithmic audience targeting and creative testing.",
    responsibilities: [
      "Manage high-budget client ad spends with aggressive return-on-ad-spend (ROAS) targets.",
      "Develop predictive creative testing matrices, script video hooks, and optimize static carousel copy.",
      "Configure and audit Meta Pixel, Conversions API (CAPI), and server-side tracking pipelines.",
      "Analyze full-funnel conversion attribution and deliver weekly actionable intelligence reports.",
    ],
    requirements: [
      "Proven history of scaling monthly ad spend past $50k+ while sustaining strong ROAS.",
      "Expertise in Meta Ads Manager, CAPI, Lookalike modeling, and creative fatigue diagnosis.",
      "Data-fluent, analytical mindset with sharp creative intuition for high-converting hooks.",
    ],
    status: "active",
    createdAt: "2026-01-22T10:00:00.000Z",
    updatedAt: "2026-01-22T10:00:00.000Z",
  },
  {
    id: "commercial-cinematographer",
    title: "Commercial Photographer & Cinematographer",
    department: "Media",
    location: "Studio / On-Location",
    type: "Full-Time / Project",
    experience: "2+ Years",
    salary: "$70,000 - $95,000",
    summary:
      "Direct, photograph, and produce studio-grade commercial product imagery and documentary brand films that elevate client presence.",
    responsibilities: [
      "Plan and execute high-concept studio product photography and commercial lifestyle shoots.",
      "Operate cinema camera rigs, set lighting (continuous/strobe), and direct talent on location.",
      "Post-process RAW imagery in Capture One / Photoshop and grade 4K footage in DaVinci Resolve.",
      "Collaborate with the creative team to build captivating reels, brand teasers, and campaign stills.",
    ],
    requirements: [
      "Compelling reel/portfolio showcasing commercial product photography and cinematic video.",
      "Proficiency with studio lighting setups, color accuracy workflows, and high-end camera bodies.",
      "Strong mastery of DaVinci Resolve, Lightroom, Photoshop, and audio mastering.",
    ],
    status: "active",
    createdAt: "2026-01-25T10:00:00.000Z",
    updatedAt: "2026-01-25T10:00:00.000Z",
  },
  {
    id: "social-content-strategist",
    title: "Editorial Content & Social Media Strategist",
    department: "Growth",
    location: "Hybrid / Remote",
    type: "Full-Time",
    experience: "1-3 Years",
    salary: "$60,000 - $80,000",
    summary:
      "Curate the voice and digital presence of high-end brands through evocative copy, viral short-form narratives, and luxury social aesthetics.",
    responsibilities: [
      "Formulate monthly multi-channel content roadmaps for luxury and technology clients.",
      "Script, edit, and post engaging short-form reels/TikToks showcasing products and behind-the-scenes.",
      "Write elegant, evocative brand captions aligned with luxury atelier editorial tone.",
      "Track engagement metrics, follower growth, and community discussions.",
    ],
    requirements: [
      "Background in social media management for design, tech, fashion, or luxury brands.",
      "Exceptional English copywriting skills with a polished, intelligent vocabulary.",
      "Hands-on ability to edit fast, engaging video content (CapCut / Premiere / After Effects).",
    ],
    status: "active",
    createdAt: "2026-01-28T10:00:00.000Z",
    updatedAt: "2026-01-28T10:00:00.000Z",
  },
];

const INITIAL_APPLICATIONS: JobApplication[] = [
  {
    id: "APP-2026-A101",
    jobId: "senior-fullstack",
    jobTitle: "Senior Full-Stack Web Architect",
    fullName: "Aria Sterling",
    email: "aria.sterling@gmail.com",
    phone: "+1 (555) 349-8812",
    portfolio: "https://ariasterling.dev",
    experience: "4 Years",
    coverNote: "I have architected high-throughput Next.js 15 e-commerce sites and luxury editorial portfolios with Three.js shaders. I admire Anrika's atelier aesthetic and want to lead web performance for your high-fashion clients.",
    status: "reviewing",
    adminNotes: "Outstanding GitHub and portfolio. Schedule technical conversation for next Tuesday.",
    createdAt: "2026-02-01T14:30:00.000Z",
  },
  {
    id: "APP-2026-B204",
    jobId: "lead-ui-designer",
    jobTitle: "Lead Brand & UI/UX Designer",
    fullName: "Marcus Laurent",
    email: "marcus.laurent@designstudio.io",
    phone: "+44 20 7946 0918",
    portfolio: "https://readymag.com/marcuslaurent",
    experience: "5 Years",
    coverNote: "Former art director for European haute couture magazines. I specialize in bespoke serif typography, grid experiments, and interactive Figma systems.",
    status: "shortlisted",
    adminNotes: "Editorial eye is top 1%. Ready for portfolio walkthrough interview.",
    createdAt: "2026-02-04T09:15:00.000Z",
  },
];

function readData(): CareersDataStore {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }

    if (!fs.existsSync(DATA_FILE)) {
      const initialStore: CareersDataStore = {
        jobs: INITIAL_JOBS,
        applications: INITIAL_APPLICATIONS,
      };
      fs.writeFileSync(DATA_FILE, JSON.stringify(initialStore, null, 2), "utf8");
      return initialStore;
    }

    const fileContent = fs.readFileSync(DATA_FILE, "utf8");
    const parsed = JSON.parse(fileContent);
    return {
      jobs: parsed.jobs || INITIAL_JOBS,
      applications: parsed.applications || [],
    };
  } catch (error) {
    console.error("Error reading careers data store:", error);
    return {
      jobs: INITIAL_JOBS,
      applications: INITIAL_APPLICATIONS,
    };
  }
}

function writeData(data: CareersDataStore): boolean {
  try {
    if (!fs.existsSync(DATA_DIR)) {
      fs.mkdirSync(DATA_DIR, { recursive: true });
    }
    fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), "utf8");
    return true;
  } catch (error) {
    console.error("Error writing careers data store:", error);
    return false;
  }
}

// ---------------- JOB METHODS ---------------- //

export function getJobs(includeInactive = false): JobOpening[] {
  const store = readData();
  if (includeInactive) {
    return store.jobs;
  }
  return store.jobs.filter((j) => j.status === "active");
}

export function getJobById(id: string): JobOpening | undefined {
  const store = readData();
  return store.jobs.find((j) => j.id === id);
}

export function createJob(jobData: Omit<JobOpening, "id" | "createdAt" | "updatedAt">): JobOpening {
  const store = readData();
  const slug = jobData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

  const id = `${slug}-${Math.random().toString(36).substring(2, 6)}`;
  const now = new Date().toISOString();

  const newJob: JobOpening = {
    ...jobData,
    id,
    createdAt: now,
    updatedAt: now,
  };

  store.jobs.unshift(newJob);
  writeData(store);
  return newJob;
}

export function updateJob(id: string, updates: Partial<JobOpening>): JobOpening | null {
  const store = readData();
  const index = store.jobs.findIndex((j) => j.id === id);
  if (index === -1) return null;

  store.jobs[index] = {
    ...store.jobs[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };

  writeData(store);
  return store.jobs[index];
}

export function deleteJob(id: string): boolean {
  const store = readData();
  const initialLength = store.jobs.length;
  store.jobs = store.jobs.filter((j) => j.id !== id);
  if (store.jobs.length === initialLength) return false;

  writeData(store);
  return true;
}

// ---------------- APPLICATION METHODS ---------------- //

export function getApplications(filterStatus?: ApplicationStatus): JobApplication[] {
  const store = readData();
  if (filterStatus) {
    return store.applications.filter((a) => a.status === filterStatus);
  }
  return store.applications;
}

export function createApplication(
  appData: Omit<JobApplication, "id" | "createdAt" | "status">
): JobApplication {
  const store = readData();
  const year = new Date().getFullYear();
  const randomSuffix = Math.random().toString(36).substring(2, 6).toUpperCase();
  const id = `APP-${year}-${randomSuffix}`;

  const newApplication: JobApplication = {
    ...appData,
    id,
    status: "new",
    adminNotes: "",
    createdAt: new Date().toISOString(),
  };

  store.applications.unshift(newApplication);
  writeData(store);
  return newApplication;
}

export function updateApplication(
  id: string,
  updates: { status?: ApplicationStatus; adminNotes?: string }
): JobApplication | null {
  const store = readData();
  const index = store.applications.findIndex((a) => a.id === id);
  if (index === -1) return null;

  store.applications[index] = {
    ...store.applications[index],
    ...updates,
  };

  writeData(store);
  return store.applications[index];
}

export function deleteApplication(id: string): boolean {
  const store = readData();
  const initialLength = store.applications.length;
  store.applications = store.applications.filter((a) => a.id !== id);
  if (store.applications.length === initialLength) return false;

  writeData(store);
  return true;
}
