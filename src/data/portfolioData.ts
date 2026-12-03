export type Category =
  | "All"
  | "AI Automation"
  | "Data & Research"
  | "Software Dev"
  | "Graphic Design";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<Category, "All">;
  featured?: boolean;
  badge: string;
  summary: string;
  impact: string;
  techStack: string[];
  accentGradient: string;
  imageUrl?: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface AgensiSkill {
  slug: string;
  name: string;
  status: "Published" | "In Development";
  storeUrl: string;
  tagline: string;
  deliverables: string[];
  accentColor: string;
}

export const PROFILE_LINKS = {
  github: "https://github.com/Danielnanshak1998",
  agensiCreatorHandle: "daniel-emmanuel",
  brandName: "DanovaAnalytics",
  location: "Jos, Plateau State, Nigeria",
  email: "danovaanalytics@gmail.com",
};

export const PROJECTS: ProjectItem[] = [
  {
    id: "opspulse-ai",
    title: "OpsPulse AI — Operational & E-Commerce Intelligence",
    category: "Data & Research",
    featured: true,
    badge: "Flagship AI Analytics",
    summary:
      "Conversational business intelligence and operational diagnostics platform powered by Gemini AI, PandasAI, and Streamlit. Transforms raw sales, margin, and CSV datasets into instant executive visual insights.",
    impact: "Eliminates manual spreadsheet bottlenecks for SMEs & analysts",
    techStack: ["Python", "Streamlit", "PandasAI", "Google Gemini API", "Plotly"],
    accentGradient: "from-cyan-500 to-blue-600",
    liveUrl: "https://danielnanshak1998-opspulse-ai-app-cokai3.streamlit.app",
    repoUrl: "https://github.com/Danielnanshak1998/opspulse-ai",
  },
  {
    id: "orderpilot-ng",
    title: "OrderPilot — SME Order & Storefront SaaS",
    category: "Software Dev",
    featured: true,
    badge: "Live SaaS Product",
    summary:
      "End-to-end small business order tracking, inventory workflow, and store onboarding web application designed for fast mobile and desktop operations.",
    impact: "Streamlined order fulfillment & customer tracking for local merchants",
    techStack: ["Next.js", "TypeScript", "Google AI Studio", "Tailwind CSS"],
    accentGradient: "from-emerald-500 to-teal-600",
    liveUrl: "https://orderpilot-ng.ai.studio",
    repoUrl: "https://github.com/Danielnanshak1998/orderpilot-ng",
  },
  {
    id: "webhook-engine",
    title: "Resilient E-Commerce Webhook & Queue Engine",
    category: "AI Automation",
    featured: true,
    badge: "Backend Infrastructure",
    summary:
      "Fault-tolerant event processing engine built with idempotency keys, exponential retry backoff, and dead-letter queue recovery to guarantee zero dropped commerce transactions.",
    impact: "Stress-tested under high concurrency for zero data loss",
    techStack: ["Node.js", "PostgreSQL", "REST Webhooks", "Queue Architecture"],
    accentGradient: "from-amber-500 to-orange-600",
    repoUrl: "https://github.com/Danielnanshak1998",
  },
  {
    id: "lank-ai",
    title: "LANK AI — Voice-Enabled Full-Stack AI Assistant",
    category: "Software Dev",
    badge: "Collaborative Build",
    summary:
      "Interactive AI assistant web platform featuring real-time voice microphone capture, auto-speak audio synthesis, and persistent cloud database conversation history.",
    impact: "Hands-free multimodal AI interaction on web & mobile",
    techStack: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "Vercel"],
    accentGradient: "from-violet-600 to-indigo-600",
    repoUrl: "https://github.com/Danielnanshak1998/lank-ai-interpreter",
  },
  {
    id: "csv-cleaning-studio",
    title: "Interactive CSV Data-Cleaning & Visual Studio",
    category: "Data & Research",
    badge: "Open Source Tool",
    summary:
      "Browser-based data wrangling dashboard that automates missing-value imputation, schema validation, outlier detection, and instant multi-chart exports.",
    impact: "Cuts exploratory data preparation time by over 70%",
    techStack: ["Python", "Pandas", "Streamlit", "Data Visualization"],
    accentGradient: "from-sky-500 to-indigo-600",
    imageUrl: "/assets/data-analyst-portfolio-2026.png",
    repoUrl: "https://github.com/Danielnanshak1998/product-analytics-dashboard",
  },
  {
    id: "research-automation-pipeline",
    title: "Automated Research Questionnaire & Triage Pipeline",
    category: "AI Automation",
    badge: "No-Code + Code Hybrid",
    summary:
      "Automated end-to-end survey collection, structured validation, instant alert routing, and live spreadsheet synchronization for field and institutional research.",
    impact: "Zero-touch data ingestion from respondent form to analysis sheet",
    techStack: ["Make.com", "n8n", "Tally Forms", "Google Sheets API"],
    accentGradient: "from-rose-500 to-pink-600",
  },
  {
    id: "africa-health-dataset",
    title: "15-Nation African Health Indicators Longitudinal Study",
    category: "Data & Research",
    badge: "Empirical Research",
    summary:
      "Harmonized multi-year health & rehabilitation indicator dataset (2018–2023) synthesized from World Bank, WHO, and UNICEF repositories for cross-country policy benchmarking.",
    impact: "6-year standardized dataset across 15 African nations",
    techStack: ["WHO / World Bank Data", "Statistical Analysis", "Python", "Excel"],
    accentGradient: "from-teal-500 to-emerald-600",
  },
  {
    id: "plateau-event-hub",
    title: "Plateau Event Hub — Jos Community Discovery Platform",
    category: "Software Dev",
    badge: "Regional Platform",
    summary:
      "Centralized digital hub connecting residents and visitors in Jos, Plateau State with curated cultural, tech, and social events.",
    impact: "Unified event discovery & promoter visibility across Jos",
    techStack: ["Full-Stack Web", "Responsive UI", "Event Ticketing"],
    accentGradient: "from-orange-500 to-red-600",
  },
  {
    id: "luxe-by-riri-branding",
    title: "Luxe by RiRi — Full Brand Identity & Product Suite",
    category: "Graphic Design",
    badge: "Brand Identity",
    summary:
      "Complete visual identity overhaul, luxury typography system, packaging mockups, and high-converting social campaign flyers for a fashion and fragrance brand.",
    impact: "Elevated brand positioning & cohesive visual storytelling",
    techStack: ["Brand Strategy", "Logo Design", "Product Mockups", "Social Media"],
    accentGradient: "from-fuchsia-600 to-purple-700",
    imageUrl: "/assets/luxe-brand-social.jpg",
  },
  {
    id: "shol-hangout-campaign",
    title: "SHOL Hangout Plateau — Cultural Food Festival Campaign",
    category: "Graphic Design",
    badge: "Event Visuals",
    summary:
      "High-energy promotional flyers, venue directional visuals, and digital countdown creatives for a flagship cultural food experience in Jos.",
    impact: "Drove strong local audience engagement & event turnout",
    techStack: ["Campaign Art Direction", "Print & Digital Flyers", "Typography"],
    accentGradient: "from-amber-500 to-red-500",
    imageUrl: "/assets/shol-hangout.jpg",
  },
  {
    id: "kwarafa-brand-identity",
    title: "Kwarafa — Brand Logo & Visual Mark",
    category: "Graphic Design",
    badge: "Logo Design",
    summary:
      "Custom brand mark and identity artwork crafted for Kwarafa with bold geometry and high-contrast visual balance.",
    impact: "Distinctive brand emblem ready for digital & print use",
    techStack: ["Logo Design", "Visual Identity", "Canva"],
    accentGradient: "from-emerald-500 to-teal-600",
    imageUrl: "/assets/kwarafa-logo.jpg",
  },
  {
    id: "liam-hair-campaigns",
    title: "Liam's Hair — Promo & Discount Flyer Suite",
    category: "Graphic Design",
    badge: "Marketing Creatives",
    summary:
      "Promotional WhatsApp and discount flyers designed to highlight service offers and drive direct customer inquiries.",
    impact: "Clear promotional hierarchy tailored for mobile sharing",
    techStack: ["Flyer Design", "Promo Graphics", "Social Marketing"],
    accentGradient: "from-amber-500 to-orange-600",
    imageUrl: "/assets/liam-hair-discount-flyer.jpg",
  },
  {
    id: "global-mental-health-analysis",
    title: "Global Mental Health — Cross-Country Analysis",
    category: "Data & Research",
    badge: "Public Health Data",
    summary:
      "Country-by-country empirical analysis examining global mental health patterns, indicators, and comparative insights.",
    impact: "Structured multi-country breakdown for research & policy context",
    techStack: ["Data Analysis", "Public Health", "Statistical Insights"],
    accentGradient: "from-teal-500 to-cyan-600",
    imageUrl: "https://raw.githubusercontent.com/Danielnanshak1998/global-mental-health-analysis/main/global_mental_health.png",
    repoUrl: "https://github.com/Danielnanshak1998/global-mental-health-analysis",
  },
  {
    id: "nigeria-food-crisis-analysis",
    title: "Nigeria Food Crisis — State-by-State Analysis",
    category: "Data & Research",
    badge: "Food Security Data",
    summary:
      "State-by-state spreadsheet and analytical review of acute food insecurity trends and regional pressure points across Nigeria.",
    impact: "Clear state-level comparison for rapid situational assessment",
    techStack: ["Excel Analytics", "Data Wrangling", "Food Security Data"],
    accentGradient: "from-amber-500 to-orange-600",
    imageUrl: "https://raw.githubusercontent.com/Danielnanshak1998/nigeria-food-crisis-analysis/main/dashboard-nigerian-food-crisis.png",
    repoUrl: "https://github.com/Danielnanshak1998/nigeria-food-crisis-analysis",
  },
  {
    id: "poultry-farm-analysis",
    title: "Poultry Farm Operations — 8-Month Profitability Analysis",
    category: "Data & Research",
    badge: "Agribusiness Analytics",
    summary:
      "Operational and financial data analysis of 8 months of poultry farm records covering costs, output, and profitability.",
    impact: "Actionable farm unit-economics & margin visibility",
    techStack: ["Data Analysis", "Profitability Audit", "Agribusiness"],
    accentGradient: "from-emerald-500 to-lime-600",
    repoUrl: "https://github.com/Danielnanshak1998/poultry-farm-analysis",
  },
];

export const AGENSI_SKILLS: AgensiSkill[] = [
  {
    slug: "sme-ops-margin-auditor",
    name: "Sme Ops Margin Auditor",
    status: "Published",
    storeUrl: "https://agensi.io/skills/sme-ops-margin-auditor",
    tagline:
      "Clean messy sales spreadsheets and find exactly where your business is losing profit with deterministic margin and unit-economics auditing.",
    deliverables: [
      "Structured SKILL.md execution & audit protocol",
      "Deterministic Python margin & leakage audit script",
      "Executive action rubric & pricing recommendations",
    ],
    accentColor: "border-emerald-500",
  },
  {
    slug: "order-cashflow-leak-detector",
    name: "Order Cashflow Leak Detector",
    status: "Published",
    storeUrl: "https://agensi.io/skills/order-cashflow-leak-detector",
    tagline:
      "Find exactly where your business is losing cash to fees, refunds, and discounts with a prioritized recovery plan.",
    deliverables: [
      "SKILL.md agent activation rules, reconciliation workflow & guardrails",
      "scripts/cashflow_leak_audit.py — Zero-dependency Python CLI for CSV & JSON",
      "references/leak_benchmark_rubric.md — Severity bands & repeat-rate targets",
    ],
    accentColor: "border-cyan-500",
  },
];