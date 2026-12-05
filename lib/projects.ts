export type ProjectCategory = 'website' | 'app';

export interface Project
{
    id: string;
    title: string;
    oneLiner: string;
    role: string;
    year: string;
    stack: string[];
    blurb: string;
    category: ProjectCategory | ProjectCategory[];
    images: string[];
    liveUrl?: string;
    googlePlayUrl?: string;
    appStoreUrl?: string;
    featured: boolean;
}

export const projects: Project[] = [
    {
        id: 'glowmind-crm',
        title: 'Glowmind CRM',
        oneLiner: 'An operating system for a marketing agency — sales to delivery to finance.',
        role: 'Primary frontend developer, one of two backend developers',
        year: '2026',
        stack: [
            'ASP.NET Core (.NET 10)',
            'PostgreSQL',
            'Modular monolith',
            'QuestPDF',
            'xUnit',
            'Next.js 16',
            'TanStack Query',
            'Vitest',
            'Playwright',
        ],
        blurb:
            "A platform that runs a whole marketing agency: the sales pipeline, proposals, contracts with e-signature, production boards, a publishing calendar, finance and an executive dashboard, in Arabic (RTL) and English. The pieces are wired together: winning a deal creates the client, and signing a contract invoices it, settles the sales rep's commission and generates the deliverables for each billing period. I built most of the 68-route frontend, with a typed OpenAPI client and a BFF auth layer so tokens never reach the browser, tested with 650+ Vitest tests and Playwright end-to-end runs. The backend is a modular monolith with 400+ endpoints and 1,500+ tests, where every module owns its own database schema and PostgreSQL row-level security keeps each tenant's data apart. There I built the Clients, Production, Contracts and Finance modules, Arabic/English PDFs with QuestPDF, and an AES-256-GCM vault for client credentials.",
        category: 'app',
        images: [
            '/images/projects/glowmind-crm/glowmind-crm-1.jpg',
            '/images/projects/glowmind-crm/glowmind-crm-2.jpg',
            '/images/projects/glowmind-crm/glowmind-crm-3.jpg',
            '/images/projects/glowmind-crm/glowmind-crm-4.jpg',
            '/images/projects/glowmind-crm/glowmind-crm-5.jpg',
            '/images/projects/glowmind-crm/glowmind-crm-6.jpg',
        ],
        featured: true,
    },
    {
        id: 'al-amal-crm',
        title: 'Al-Amal CRM',
        oneLiner: 'Multi-company CRM and double-entry accounting for a holding group.',
        role: 'Sole developer — backend and frontend',
        year: '2026',
        stack: [
            'ASP.NET Core (.NET 10)',
            'PostgreSQL',
            'EF Core',
            'MediatR (CQRS)',
            'xUnit',
            'Next.js 16',
            'TypeScript',
            'next-intl',
        ],
        blurb:
            'CRM and accounting for a holding group and its companies: clients, projects, tasks, payroll, invoicing, expenses and consolidated financial reports, in Arabic (RTL) and English. I built it alone, backend and frontend. The API is multi-tenant: every request names its company, every company-owned record is filtered automatically, and each company gets its own chart of accounts, picked by its line of business. Invoices, payments, expenses and salaries all post to a double-entry ledger whose entries can be reversed but never edited; an issued invoice can only be withdrawn, and its number is never reused. On top of the ledger sit the trial balance, income statement and balance sheet, plus group-wide reports that add up every company. Past records come in through an Excel import with a dry run that writes nothing, then an all-or-nothing commit that can be reverted. Invoices download as English or Arabic PDFs. The API has 102 endpoints in vertical-slice CQRS, covered by 1,100+ integration tests against throwaway PostgreSQL databases; the frontend has 1,600+ tests.',
        category: 'app',
        images: [
            '/images/projects/al-amal-crm/al-amal-crm-1.jpg',
            '/images/projects/al-amal-crm/al-amal-crm-2.jpg',
            '/images/projects/al-amal-crm/al-amal-crm-3.jpg',
            '/images/projects/al-amal-crm/al-amal-crm-4.jpg',
            '/images/projects/al-amal-crm/al-amal-crm-5.jpg',
            '/images/projects/al-amal-crm/al-amal-crm-6.jpg',
        ],
        featured: true,
    },
    {
        id: 'social-ai-assistant',
        title: 'Social Media AI Assistant',
        oneLiner: 'An AI agent that answers Facebook and Instagram DMs and comments — and takes orders.',
        role: 'Built the AI agent, webhooks and dashboard pages',
        year: '2026',
        stack: [
            'ASP.NET Core (.NET 10)',
            'PostgreSQL',
            'Anthropic & OpenAI SDKs',
            'Hangfire',
            'SignalR',
            'Meta Graph API',
            'Next.js 16',
            'TypeScript',
        ],
        blurb:
            "A platform where businesses connect their Facebook and Instagram accounts and an AI agent answers their messages and comments: it looks up products and delivery, takes orders, and hands the chat to a person when it should. I built the agent to be model-agnostic, running on Claude or OpenAI-compatible models behind one interface, with tool calling for product search, delivery info, orders and handover. Before a reply goes out it is checked: a price the tools didn't return, or a promise the business can't keep, sends the reply to a review queue instead. Reviewers mark answers right or wrong, and a fix can become a knowledge-base entry or a regression test that runs every night. The whole reply, tools included, is held to a timeout that fits Meta's reply window, and messages sent in quick succession are answered together. Every run's tokens, latency and cost are tracked per model and per day. I also built the AI-assistant and auto-reply pages, the Instagram and Messenger webhooks, and migrated the API from SQL Server to PostgreSQL. The inbox updates live over SignalR, in Arabic (RTL) and English.",
        category: 'app',
        images: [
            '/images/projects/social-ai-assistant/social-ai-assistant-1.jpg',
            '/images/projects/social-ai-assistant/social-ai-assistant-2.jpg',
            '/images/projects/social-ai-assistant/social-ai-assistant-3.jpg',
            '/images/projects/social-ai-assistant/social-ai-assistant-4.jpg',
            '/images/projects/social-ai-assistant/social-ai-assistant-5.jpg',
            '/images/projects/social-ai-assistant/social-ai-assistant-6.jpg',
        ],
        featured: true,
    },
    {
        id: 'dar-menu',
        title: 'Dar Menu',
        oneLiner: 'QR digital-menu SaaS — a menu builder, six live designs, a subdomain per restaurant.',
        role: 'Sole developer — backend and frontend',
        year: '2026',
        stack: [
            'Next.js 16 (PWA)',
            'TypeScript',
            'ASP.NET Core (.NET 10)',
            'Clean Architecture',
            'PostgreSQL',
            'Cloudflare R2',
        ],
        blurb:
            "A QR digital-menu SaaS for restaurants, built alone and launched in production in about a week. Owners sign in with a WhatsApp code, build their menu in a PWA, and pick one of six designs in a live editor that previews every change with their own dishes and logo; the guest page, the owner's preview and the design thumbnails all render from the same React components. Each restaurant gets its own subdomain, and printed QR codes point to a short code that never changes, so renaming the restaurant or switching menus never means reprinting. A library of free-licence dish photos is converted to WebP with thumbnails, and picking a common dish name suggests a matching photo. Guests see a menu only while it is published and its owner's subscription is active; public menus are cached and cleared on every edit. Visitor counts are privacy-friendly: each phone counts once a day. Behind it is a 92-endpoint .NET API with Clean Architecture and Cloudflare R2 image storage. Fully bilingual, Arabic RTL and English.",
        category: ['website', 'app'],
        images: [
            '/images/projects/dar-menu/dar-menu-1.jpg',
            '/images/projects/dar-menu/dar-menu-2.jpg',
            '/images/projects/dar-menu/dar-menu-3.jpg',
            '/images/projects/dar-menu/dar-menu-4.jpg',
            '/images/projects/dar-menu/dar-menu-5.jpg',
        ],
        liveUrl: 'https://darmenu.com',
        featured: true,
    },
    {
        id: 'balsam',
        title: 'Balsam',
        oneLiner: 'Charitable medical ERP — 110+ pages, 20+ business domains.',
        role: 'Led a team of five, end to end',
        year: '2026',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'TanStack Query'],
        blurb:
            'A 110+ page bilingual enterprise platform for a charitable medical institution, unifying patient management, medical operations, inventory, and multi-level financial control. At QmindTech I led a team of five end to end — client communication, task assignment, delivery scheduling — and architected the full frontend. A unified role-aware dashboard spans 20+ business domains, governed by a custom RBAC system enforcing granular screen- and action-level permissions across roles. A multi-level financial control system covers receivables, expenses, financial periods, and cash and inventory movement.',
        category: 'website',
        images: [
            '/images/projects/balsam/balsam-bg.png',
            '/images/projects/balsam/balsam-2.png',
            '/images/projects/balsam/balsam.jpg',
            '/images/projects/balsam/balsam-3.png',
            '/images/projects/balsam/balsam-4.png',
        ],
        featured: true,
    },
    {
        id: 'financial-archive',
        title: 'Aleppo Directorate of Finance',
        oneLiner:
            'Government document registry — 11 domains, 40+ granular permissions.',
        role: 'Project lead — entire frontend + Windows scanner bridge',
        year: '2025',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', '.NET', 'WIA / COM', 'WiX'],
        blurb:
            'A bilingual (Arabic/English, RTL) records system for a government ministry-of-finance directorate, digitizing the full lifecycle of official documents — drafting, routing, courier delivery, replies, and archival — replacing a paper-based process across 11 feature domains. At QmindTech I led the project and independently built the entire frontend. The system runs on a bitmask-based RBAC engine with 40+ granular permissions enforced both server- and client-side. Dynamic multi-party document forms carry conditional validation and an embedded rich-text editor; virtualized tables handle thousands of records. The system runs air-gapped, and documents can be filled in from encrypted QR codes. So staff can scan straight from the browser, I also wrote a Windows scanner bridge in .NET (WIA/COM) that talks to office scanners, with a self-updater and a WiX installer. Deployed to production as an internal government system.',
        category: 'website',
        images: [
            '/images/projects/financial-archive/financial-archive-1.jpeg',
            '/images/projects/financial-archive/financial-archive-2.png',
            '/images/projects/financial-archive/financial-archive-bg.png',
            '/images/projects/financial-archive/financial-archive.jpg',
        ],
        featured: true,
    },
    {
        id: 'lightotp',
        title: 'LightOTP',
        oneLiner: "Syria's first WhatsApp OTP verification SaaS — Meta partner.",
        role: 'Sole frontend developer, backend contributor',
        year: '2026',
        stack: ['Next.js', 'React', 'TypeScript', 'ASP.NET Core', 'PostgreSQL', 'Meta Cloud API'],
        blurb:
            "A developer-facing SaaS for sending OTP codes over WhatsApp via API — Syria's first WhatsApp OTP provider and a Meta partner. Live in production as a commercial product with paying business customers. At QmindTech I built the entire frontend — the API-key dashboard, subscription and balance system, traffic analytics, and admin tools — with client and admin dashboards in a single codebase, role-based routing, an encrypted session layer with token refresh, and full English/Arabic localization with RTL. On the .NET backend I built the WhatsApp message-template lifecycle on the Meta Graph API, atomic credit billing with refunds, Google Sign-In, and per-caller rate limits.",
        category: 'website',
        images: [
            '/images/projects/light-otp/light-otp-bg.png',
            '/images/projects/light-otp/light-otp-1.jpeg',
            '/images/projects/light-otp/light-otp-2.png',
            '/images/projects/light-otp/light-otp-3.png',
            '/images/projects/light-otp/light-otp-4.png',
            '/images/projects/light-otp/light-otp.jpg',
        ],
        liveUrl: 'https://lightotp.com',
        featured: true,
    },
    {
        id: 'motora',
        title: 'Motora',
        oneLiner:
            'Multilingual car marketplace with real-time chat and notifications.',
        role: 'Frontend developer',
        year: '2025',
        stack: [
            'Next.js',
            'React',
            'TypeScript',
            'Tailwind',
            'SignalR',
            'next-intl',
        ],
        blurb:
            'The web platform for Motora, a multilingual car marketplace for the Syrian automotive market — the web counterpart to its native iOS and Android apps. Buyers search and filter listings, message sellers in real time, and manage their own listings; sellers get public profiles and listing pages. At QmindTech I built deep faceted vehicle search with dependent make/model dropdowns, multi-criteria filtering, and persistable saved searches. Real-time buyer–seller chat and push notifications run over SignalR with presence indicators, unread tracking, and automatic reconnection. Edge middleware handles locale routing, auth guards, and JWT refresh-token rotation, keeping server-rendered pages consistent with fresh auth state. A full authentication suite and a support-ticketing system with its own chat interface live in the same codebase.',
        category: ['website', 'app'],
        images: [
            '/images/projects/motora/motora-bg.jpg',
            '/images/projects/motora/motora.png',
            '/images/projects/motora/motora-app.png',
            '/images/projects/motora/motora-banner.jpg',
        ],
        liveUrl: 'https://motora-platform.com',
        googlePlayUrl:
            'https://play.google.com/store/apps/details?id=com.qmindtech.motora',
        appStoreUrl: 'https://apps.apple.com/de/app/motora-car-market/id6746699823',
        featured: true,
    },
    {
        id: 'al-amal-group',
        title: 'Al-Amal Group',
        oneLiner: 'Trilingual corporate site with an interactive 3D hero.',
        role: 'Sole frontend developer',
        year: '2025',
        stack: [
            'Next.js',
            'React',
            'TypeScript',
            'Three.js',
            'React Three Fiber',
            'GSAP',
        ],
        blurb:
            'A corporate marketing site for Al-Amal Group, a Syrian-German investment group spanning logistics, tech, finance, and automotive. Trilingual (English / Arabic / German) with full RTL switching for Arabic. At QmindTech, as sole frontend developer, I built an interactive 3D hero with Three.js and React Three Fiber — a GSAP-animated 3D logo with a layered entrance timeline and continuous idle motion, performance-tuned with adaptive resolution and GPU hints. Locale routing covers all three languages with SEO metadata, hreflang alternates, and Open Graph cards. The 3D scene is lazy-loaded so it never blocks initial paint, sections stay server-rendered, and every locale is statically exported to pre-rendered HTML for fast CDN delivery.',
        category: 'website',
        images: [
            '/images/projects/al-amal-group/al-amal-group-bg.jpeg',
            '/images/projects/al-amal-group/al-amal-group.png',
        ],
        liveUrl: 'https://amalgroup.de/',
        featured: true,
    },
    {
        id: 'qmind-hr-app',
        title: 'QMind HR',
        oneLiner: 'HR & attendance — web and cross-platform desktop via Tauri.',
        role: 'Sole frontend developer',
        year: '2025',
        stack: ['React', 'TypeScript', 'Tauri', 'Tailwind', 'TanStack Query'],
        blurb:
            'An HR and workforce-attendance management application, delivered as both a web app and a cross-platform desktop app via Tauri — managing employees, departments, attendance records, overtime, and automated salary calculation, with attendance data sourced from a biometric fingerprint device. Bilingual Arabic/English. At QmindTech, as sole frontend developer, I built the full interface for both targets from a single codebase. Role-based access control runs on a declarative permission system (Admin and Department Manager roles). The typed service and server-state layer is built on TanStack Query — parallel data fetching, response normalization, and timezone handling — with a reusable Radix-based component system and virtualized data tables for large employee lists.',
        category: 'app',
        images: [
            '/images/projects/qmind-hr-app/qmind-hr-bg.jpeg',
            '/images/projects/qmind-hr-app/qmind-hr-2.jpeg',
            '/images/projects/qmind-hr-app/qmind-hr-app.webp',
            '/images/projects/qmind-hr-app/qmind-hr-1.jpeg',
        ],
        featured: true,
    },
    {
        id: 'faaliyah',
        title: 'Faaliyah',
        oneLiner:
            'Syria Ministry of Culture events platform — 14+ cities, bilingual.',
        role: 'Team lead + frontend developer',
        year: '2025',
        stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'TanStack Query'],
        blurb:
            "The official digital platform for Syria's Ministry of Culture, where citizens discover cultural and artistic events across 14+ cities. At QmindTech I led the team and built the frontend for both surfaces — the public website and the admin dashboard. The public platform is bilingual (Arabic/English, fully RTL-aware), server-rendered, SEO-optimized, with URL-driven search, filter, and pagination so filtered views are shareable and bookmarkable. The companion admin dashboard lets Ministry staff manage events, news, locations, and categories — full CRUD across 7 modules with reusable TanStack data tables (sorting, bulk actions, inline editing). Complex bilingual forms keep Arabic and English tabs in sync with validation, plus a custom drag-and-drop image uploader with preview and validation. Secure session authentication includes proactive token refresh with multi-tab coordination so concurrent tabs don't collide on refresh. The architecture is server-first with a layered service pattern and uniform error handling.",
        category: ['website', 'app'],
        images: [
            '/images/projects/faaliyah/faaliyah-dashboard.jpg',
            '/images/projects/faaliyah/faaliyah-main.png',
            '/images/projects/faaliyah/faaliyah-2.png',
            '/images/projects/faaliyah/faaliyah-app.webp',
            '/images/projects/faaliyah/faaliyah.jpg',
        ],
        liveUrl: 'https://events.moc.gov.sy',
        featured: true,
    },
];

export function getProjectById(id: string): Project | undefined
{
    return projects.find((p) => p.id === id);
}

export function getThumbnail(project: Project): string
{
    return project.images[0] ?? '';
}

export function getFeaturedProjects(): Project[]
{
    return projects.filter((p) => p.featured);
}
