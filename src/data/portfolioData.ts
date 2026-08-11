import { Project, TechItem, Service, BlogPost } from '../types';

export const PERSONAL_INFO = {
  name: "Kazi Sadikuzzaman",
  title: "Engineering Excellence in Full-Stack Development",
  headline: "Engineering Excellence in Full-Stack Development.",
  bio: "I build scalable, high-performance web applications with a focus on clean architecture and seamless user experiences. Specializing in robust backends and intuitive frontends.",
  email: "devsadiq84@gmail.com",
  phone: "+8801906812017",
  whatsapp: "https://wa.me/8801906812017",
  github: "https://github.com",
  linkedin: "https://linkedin.com",
  avatarUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDdRNJjyqlkNi_oHYz0GhqDLVx5HG9tmPPdJ5U1KGc5xZ-8EXU8OEf4lxRVbaM14R6XvzoweYKxDBpE1ne2Vb5-78RkcSmCVDuz_7wsMMOeL0RTaq7Pwtk0FKWtjQHHBJx5ilZG_oA7ZXpCttQdoHDDsBBSz2BNmlfiawYplzRrvXWRuqhpXP26W2OPOpYCFQoQJEA-S7SZyOwT4bHgTpenLYtSbdWP3lxJeVO9DQPsmJ6lRv_2cXRTTwGfgAxUXZ4cX20",
  availableForHire: true,
};

export const PROJECTS: Project[] = [
  {
    id: "fintech-wallet",
    title: "FinTech Mobile Wallet",
    category: "Mobile",
    shortDescription: "High-performance React Native application with real-time biometric authentication and complex state management. Optimized for low-latency transactions.",
    fullDescription: "A enterprise-grade fintech mobile platform engineered for secure multi-currency payments, biometric encryption, offline ledger synchronization, and sub-second payment processing APIs.",
    tags: ["React Native", "Node.js", "Express", "Biometric Auth", "Redis"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxLhbp5sXH4H1ntcY_mgJw-vW8KOjQGV3IGpEtFwA3FEgFh9x-HybQtquRzLBIzF6nJdyM8yszeRD9QOPzqA_UdkB9OnlJFexkT7pxi_ggIyCSpdo3M_seap-1m6YbinW800kb87GLN3YbfclGu_cb_Hco78t-W4KjjriKlxtzE-BChNogP1eoIMSs1bR3eL8FdydSDd92su5f87_jRDQr0uNYfVkksGJKb6Urjm0sgE0sFMy3Xh7IVENRWtC9Vc6iRk4",
    colSpanDesktop: 8,
    iconName: "Smartphone",
    metrics: [
      { label: "Transaction Speed", value: "<150ms" },
      { label: "Active Users", value: "250K+" },
      { label: "Security Score", value: "A+ ISO27001" }
    ],
    highlights: [
      "End-to-end encrypted payload transport using AES-256 GCM",
      "Biometric key vault integration with iOS Keychain & Android Keystore",
      "Real-time push notifications via WebSockets & Firebase FCM",
      "Sub-200ms API response time under 10,000 requests/sec peak load"
    ],
    architectureSummary: "React Native client communicating with Node.js microservices through gRPC and REST gateways, backed by PostgreSQL and Redis cluster."
  },
  {
    id: "saas-landing",
    title: "SaaS Landing Platform",
    category: "UI/UX",
    shortDescription: "A highly conversion-optimized corporate platform utilizing server-side rendering for superior SEO and initial load times.",
    fullDescription: "Designed and engineered a high-converting corporate web app featuring dynamic theme engines, localized content distribution, interactive ROI calculators, and seamless lead generation workflows.",
    tags: ["Next.js", "Tailwind CSS", "TypeScript", "SSR"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuChMPqGYiqowM518cSowt5qmE9TG2F-18sxOPmNYWaSZ_0NG2U-USImlbDHgcrxwgL13DVpWEHAzsX5aFv1bXJhC0h_N2bTBei8SXnl9Ehhz8Sy5o_Ud-DAbew969bmqlzzkn-zq3glmPZwu16deQRQem0EOUqU0Zk_dpsDX7_qDun-UMa6ozcNOzuP6lgTZpdDxjhTAjHmypMk8Xl71mIiSXipRmgcThBNzp9As2jB0U9gL3Kzp3cU2i8wfqXrk2ZbiNw",
    colSpanDesktop: 4,
    iconName: "Globe",
    metrics: [
      { label: "Lighthouse Score", value: "99 / 100" },
      { label: "Conversion Rate", value: "+34%" },
      { label: "Load Time", value: "0.6s" }
    ],
    highlights: [
      "Edge-side server rendering with Vercel / Cloudflare Workers",
      "Dynamic responsive layouts with custom Tailwind design tokens",
      "Automated lead sync to HubSpot and CRM webhooks",
      "Accessibility WCAG 2.1 AA compliant across all screens"
    ],
    architectureSummary: "Static + SSR Next.js architecture with incremental static regeneration (ISR) and headless API content management."
  },
  {
    id: "ecommerce-headless",
    title: "E-Commerce Architecture",
    category: "Full-Stack",
    shortDescription: "A robust, scalable custom WordPress/WooCommerce hybrid headless setup. Designed to handle high-traffic spikes during flash sales with a completely bespoke frontend interacting with WP REST API.",
    fullDescription: "Bespoke headless WooCommerce store built for rapid product discovery, instant shopping cart synchronization, custom checkout gateways, and automated inventory sync with external ERP systems.",
    tags: ["Headless WP", "Vue.js", "Redis", "PHP", "REST API"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDx3J-b57jyyCKg0Nxg9iuH30Q6uTu-CeSfr_fI6HKo17_Dohpu7WWVLBTIyMHQ2t97rBPMDgr62KDYzSzsO9aGxACTpVWjzngUpLxDc_vTpPz6GoG9c-2o-2HMOeSSponEbKWlYpLbM0uUqb8597YaWoGEb_nqmOvWJGwZqnu7GYm-EQs8JWyOtxNLNC7PRFwod4tO251xvBABhHHifdgCH6wwmgXmH-nPjze5nO_RRM4jZVZsNloLGLgYlGuZa18aCm0",
    colSpanDesktop: 12,
    iconName: "LayoutDashboard",
    metrics: [
      { label: "Flash Sale Throughput", value: "15,000 req/min" },
      { label: "Database Load Reduced", value: "-78%" },
      { label: "Page Speed", value: "0.8s" }
    ],
    highlights: [
      "Custom REST API & GraphQL query cache layer powered by Redis",
      "Zero-downtime inventory update queues using RabbitMQ/Redis Streams",
      "Bespoke single-page Vue 3 storefront with instantaneous filtering",
      "Seamless integration with Stripe, PayPal, and local Mobile Banking APIs"
    ],
    architectureSummary: "Headless WordPress / PHP API backend decoupling business logic from a lightweight Vue 3 + Tailwind CSS progressive web app."
  },
  {
    id: "cabinet-orthodontie",
    title: "Cabinet Orthodontie Portal",
    category: "WordPress",
    shortDescription: "Modern medical practice website and patient portal with appointment booking, online consultation requests, and bilingual accessibility.",
    fullDescription: "A responsive medical showcase site tailored for a healthcare clinic featuring multi-step appointment request funnels, patient testimonials, localized interactive maps, and HIPAA-compliant data routing.",
    tags: ["WordPress", "PHP", "Tailwind CSS", "Medical Portal"],
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCxLhbp5sXH4H1ntcY_mgJw-vW8KOjQGV3IGpEtFwA3FEgFh9x-HybQtquRzLBIzF6nJdyM8yszeRD9QOPzqA_UdkB9OnlJFexkT7pxi_ggIyCSpdo3M_seap-1m6YbinW800kb87GLN3YbfclGu_cb_Hco78t-W4KjjriKlxtzE-BChNogP1eoIMSs1bR3eL8FdydSDd92su5f87_jRDQr0uNYfVkksGJKb6Urjm0sgE0sFMy3Xh7IVENRWtC9Vc6iRk4",
    colSpanDesktop: 8,
    iconName: "Server",
    metrics: [
      { label: "Patient Appointments", value: "+120%/mo" },
      { label: "Mobile Score", value: "100/100" }
    ],
    highlights: [
      "Custom WordPress Gutenberg blocks designed specifically for clinic services",
      "Automated SMS & Email notification triggers for patient appointments",
      "Multilingual support (English & French) with zero performance overhead"
    ],
    architectureSummary: "Custom PHP theme architecture built on WordPress core with sanitized REST API forms and automated CRM webhooks."
  }
];

export const TECH_STACK: TechItem[] = [
  {
    id: "html5",
    name: "HTML5",
    category: "Frontend",
    iconName: "Code",
    description: "Semantic markup, accessibility (ARIA), modern web APIs, SEO structure.",
    proficiency: 98,
    yearsExperience: 7
  },
  {
    id: "css3",
    name: "CSS3",
    category: "Frontend",
    iconName: "Palette",
    description: "Flexbox, Grid, CSS animations, custom properties, responsive design.",
    proficiency: 95,
    yearsExperience: 7
  },
  {
    id: "javascript",
    name: "JavaScript",
    category: "Frontend",
    iconName: "Zap",
    description: "ES6+, Async/Await, Closures, DOM manipulation, Web APIs, Event Loop.",
    proficiency: 96,
    yearsExperience: 6
  },
  {
    id: "php",
    name: "PHP",
    category: "Backend",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvYwk3FyHBbR5R30_bXCeh9JfvWSbn56M0RWmqEN52cbEGpFBcjGJsWM0QG0jhVea0oJnNCf2pWLnxuyDvuSIEe0g6gric-pdtUXQxS2l7Cgk_hLet5zzhwPmR8cP8JNeRJXrTaPwOQoXas5nmjLsqNNbKoj_smV2BHmPQjaDuWJCrTMq3NKkoKEFqPqGdviKjIzgXCfbD-dYEk4R_eVr7rjIDAflQQjjz2B3PU96Z8UShfQ4vnO6Y_TXIO",
    description: "Object-oriented PHP 8+, custom plugin creation, REST APIs, Laravel.",
    proficiency: 92,
    yearsExperience: 6
  },
  {
    id: "wordpress",
    name: "WordPress",
    category: "CMS",
    image: "https://lh3.googleusercontent.com/aida/AP1WRLvcCMnc8TlT5GfwUjgX9q62uAnLXyEmYEdFa52UyR9FyNJnByslxBRqn0cjldudd0u5CU64aB3LH0VgLpM8tmSmydyMd9Q76IIWkWsyU9SfjZgrZBLas8pgoYLCNq8qDY2LTEzIq3NQbEjnE0kssX2D8y51YYLhUEtaTaD8vY4cNOeKTeuXUf9oQ3AqRGaO7EL2Bq70DzDXuB1MPRZoo3AhHsAPBRWs5sV6CRlooKnXcICiXZzpfR1ewIJU",
    description: "Headless WP, custom theme development, WooCommerce, API hooks, security hardening.",
    proficiency: 94,
    yearsExperience: 6
  },
  {
    id: "react",
    name: "React / React Native",
    category: "Frontend",
    iconName: "Layers",
    description: "Hooks, Context API, Redux/Zustand, state optimization, component architecture.",
    proficiency: 94,
    yearsExperience: 5
  },
  {
    id: "nodejs",
    name: "Node.js & Express",
    category: "Backend",
    iconName: "Server",
    description: "RESTful endpoints, middleware, authentication JWT/OAuth, stream pipelines.",
    proficiency: 90,
    yearsExperience: 5
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "Frontend",
    iconName: "Layout",
    description: "Utility-first design systems, custom configuration, dark mode, component extraction.",
    proficiency: 98,
    yearsExperience: 5
  },
  {
    id: "database",
    name: "PostgreSQL & MySQL",
    category: "Database",
    iconName: "Database",
    description: "Schema modeling, query optimization, indexing, ORMs (Prisma, Drizzle, Sequelize).",
    proficiency: 88,
    yearsExperience: 5
  },
  {
    id: "git",
    name: "Git & CI/CD",
    category: "DevOps",
    iconName: "GitBranch",
    description: "Version control, GitHub Actions, Cloud Run, Docker containers, automated deployments.",
    proficiency: 89,
    yearsExperience: 5
  }
];

export const SERVICES: Service[] = [
  {
    id: "web-dev",
    title: "Web Development",
    description: "Custom, responsive, and scalable web applications built from scratch with clean code standards.",
    iconName: "Globe",
    details: [
      "Full-Stack SPA & SSR React Applications",
      "Responsive Layouts with High-Contrast Dark & Light Themes",
      "Lighthouse 95+ Performance & Core Web Vitals Optimization",
      "Cross-browser compatibility & Mobile First Design"
    ],
    estimatedDelivery: "1-3 weeks"
  },
  {
    id: "backend-arch",
    title: "Backend Architecture",
    description: "Robust API design, database management, microservices, and secure server-side logic.",
    iconName: "Server",
    details: [
      "RESTful & GraphQL API Development (Express / Node.js / PHP)",
      "Database Schema Design & Query Optimization (SQL / MongoDB)",
      "JWT / OAuth2 Biometric Authentication & Role Access",
      "Rate limiting, Caching (Redis), and Webhooks"
    ],
    estimatedDelivery: "2-4 weeks"
  },
  {
    id: "cms-integration",
    title: "CMS & Integration",
    description: "WordPress customization, Headless WP architecture, and third-party API integrations.",
    iconName: "Integration",
    details: [
      "Custom WordPress Theme & Gutenberg Block Development",
      "Headless WooCommerce + Vue/React Frontends",
      "Third-Party Payment Gateways (Stripe, WhatsApp, Local Payments)",
      "Automated Migration, Backup & Security Hardening"
    ],
    estimatedDelivery: "1-2 weeks"
  }
];

export const BLOG_POSTS: BlogPost[] = [
  {
    id: "scalable-apis",
    title: "Building Scalable APIs with Node.js & Express",
    excerpt: "Learn how to architect robust backend systems that can handle growth, spikes in traffic, and clean error handling.",
    category: "Backend",
    date: "Aug 2026",
    readTime: "5 min read",
    tags: ["Node.js", "Express", "Architecture", "REST API"],
    content: `
### Key Principles for Scalable API Design

When engineering production-ready backends, scalability is built into the foundation—not tacked on as an afterthought. Here is how I structure Node.js & Express services:

#### 1. Decoupled Controller and Service Layers
Never put database queries directly inside route handlers. Separate route parsing, business logic, and database access into clean modules:

\`\`\`typescript
// routes/userRoute.ts
router.get('/users/:id', userController.getUserById);

// controllers/userController.ts
export const getUserById = async (req: Request, res: Response) => {
  const user = await userService.fetchUser(req.params.id);
  res.json({ success: true, data: user });
};
\`\`\`

#### 2. Redis Caching Layer
For high-frequency read endpoints, wrap database calls with a Redis cache key with automatic expiration (TTL):

\`\`\`typescript
const cachedData = await redis.get(cacheKey);
if (cachedData) return JSON.parse(cachedData);
\`\`\`

#### 3. Structured Logging & Rate Limiting
Always enforce rate limiters to shield against DDoS and keep response times under 150ms.
    `
  },
  {
    id: "mastering-tailwind",
    title: "Mastering Tailwind CSS v4 for Enterprise UI",
    excerpt: "Tips and tricks for rapidly building beautiful UIs with utility classes while maintaining clean component boundaries.",
    category: "Frontend",
    date: "Jul 2026",
    readTime: "4 min read",
    tags: ["Tailwind CSS", "CSS", "Design Systems", "UI/UX"],
    content: `
### Elevating UI Development with Utility Classes

Tailwind CSS enables rapid UI iteration without context-switching between stylesheets.

#### 1. Mathematical Spacing & Padding
Container outer padding must always equal or exceed internal child padding. Standardize on key spatial increments (8px, 16px, 24px, 32px).

#### 2. Glassmorphism & Tonal Layering
In dark mode, layered translucent surfaces with subtle 1px border highlights create natural depth without muddy drop shadows:

\`\`\`html
<div class="bg-surface-container/40 backdrop-blur-md border border-primary/10 hover:border-primary/40 transition-all">
  Card Content
</div>
\`\`\`
    `
  },
  {
    id: "headless-wordpress",
    title: "Optimizing Headless WordPress with REST API & Redis",
    excerpt: "How to decouple WordPress content management from the frontend for sub-second page loads.",
    category: "CMS & Performance",
    date: "Jun 2026",
    readTime: "6 min read",
    tags: ["WordPress", "PHP", "Headless", "Redis"],
    content: `
### Why Go Headless with WordPress?

WordPress remains the world's most popular CMS for content editors, but standard PHP monolithic rendering can struggle under heavy traffic spikes.

By using WordPress strictly as a Headless CMS backend and consuming data via WP REST API or GraphQL in a React/Vue frontend, you achieve:
- **0.5s Page Load Speeds**
- **Enhanced Security** (Backend hidden behind CDN)
- **Rich Interactive UI Capabilities**
    `
  }
];
