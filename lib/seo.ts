import { contentUpdated } from "./generated/content-updated";

export const siteConfig = {
  name: "Manvendra Rajpoot",
  shortName: "Manvendra",
  jobTitle: "Software Engineer",
  // Full résumé headline — used for OG image, hero, and rich phrasing.
  roleline: "Software Engineer · Backend Systems · AI & Cloud",
  // Condensed headline for the <title> tag, which search engines truncate
  // around 60 characters — `roleline` plus the name would blow past that.
  roleShort: "Software Engineer (Backend & AI)",
  tagline:
    "Software engineer building scalable, secure, AI-powered systems and robust APIs.",
  description:
    "Manvendra Rajpoot is a software engineer specializing in backend systems, robust API design, AI automation, and cloud engineering. He builds scalable, secure, multi-tenant systems with Python, Django, DRF, FastAPI, PostgreSQL, Redis, Docker, and Kubernetes. Explore projects, experience, and get in touch.",
  url: "https://www.rajpoot.dev",
  ogImage: "/opengraph-image",
  email: "manvendra@rajpoot.dev",
  locale: "en_US",
  language: "en",
  location: {
    city: "Jaipur",
    region: "Rajasthan",
    country: "India",
    countryCode: "IN",
  },
  // OG card uses the spec field name "twitter"; the profile URL is on x.com.
  twitter: "@AlzyWelzy",
  twitterUrl: "https://x.com/AlzyWelzy",
  github: "https://github.com/AlzyWelzy",
  linkedin: "https://linkedin.com/in/AlzyWelzy",
  instagram: "https://www.instagram.com/alzywelzyy/",
  facebook: "https://www.facebook.com/AlzyWelzyy",
  // Blog lives on its own subdomain.
  blog: "https://blog.rajpoot.dev",
  // Current employer + education — single source for JSON-LD structured data
  // so it can't drift from the experience timeline's prose.
  employer: {
    name: "CloudTechTiq",
    url: "https://cloudtechtiq.com/",
  },
  education: ["Jain University", "Bundelkhand University"],
  // Job-search status rendered as the hero badge. Flip `open` to false to hide
  // it entirely (no markup rendered); edit `label` to change the wording.
  availability: {
    open: true,
    label: "Open to software engineering roles",
  },
  // Drives sitemap `lastmod` and JSON-LD `dateModified`. Derived from the last
  // git commit that touched actual content (see scripts/sync-build-meta.mjs)
  // rather than build time or a hand-bumped constant — redeploys don't churn
  // the freshness signal, and nobody has to remember to update it.
  lastUpdated: contentUpdated,
  // Highlighted stack used in the OG image card.
  ogTags: ["Python", "Django", "FastAPI", "PostgreSQL", "Docker", "Kubernetes"],
  // A concise, distinct set. The keywords meta is not a ranking signal for
  // Google, so permuted name/role variants only add payload.
  keywords: [
    "Manvendra Rajpoot",
    "Software Engineer",
    "Backend Engineer",
    "Backend Developer",
    "Python Developer",
    "Django Developer",
    "FastAPI Developer",
    "API Developer",
    "AI Automation Developer",
    "Cloud Engineer",
    "DevOps Engineer",
    "SaaS Developer",
    "Software Engineer India",
    "rajpoot.dev",
  ],
} as const;

export type SiteConfig = typeof siteConfig;
