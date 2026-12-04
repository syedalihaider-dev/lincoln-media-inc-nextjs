// Sybrid product launches — the homepage "Sybrid launches" chapter (Home/Launches) and one internal
// page per launch at /launches/<slug> (components/Launches, app/launches/[slug]).
//
// Source of truth: the launch images already in this repo (public/assets/work) and the product pages on
// Sybrid's own site, used for research only. Module names, feature lists and figures are Sybrid's;
// nothing here is invented. NEVER link visitors to Sybrid's external site — every launch link is internal.
import syvox from "@public/assets/work/syvox.jpg";
import syhox from "@public/assets/work/syhox.jpg";
import sydesk from "@public/assets/work/sydesk.jpg";
import syforce from "@public/assets/work/syforce.jpg";
import syshield from "@public/assets/work/syshield.jpg";
import sybridLogo from "@public/images/sybrid/logo.png";
// Sybrid's own artwork, lifted cleanly from the large Sybrid partner banner in this repo (assets/partners):
// the full lockup with its wordmark in white for navy (as Sybrid's own site uses on dark), and the
// standalone icon in its red. Sybrid publishes these only as small rasters (37–183 px).
import sybridLogoWhite from "@public/images/sybrid/logo-white.png";
import sybridIcon from "@public/images/sybrid/icon.png";

export const LAUNCHES_PATH = "/launches";
export const LAUNCHES_ANCHOR = "/#launches"; // the homepage chapter that lists every launch
export const launchPath = (slug) => `${LAUNCHES_PATH}/${slug}`;

export const SYBRID = {
  name: "Sybrid",
  logo: sybridLogo,
  logoWhite: sybridLogoWhite,
  icon: sybridIcon,
  // From Sybrid's own description: a technology solutions company since 2008, part of the Lakson Group
  about: "Sybrid is a technology solutions company, part of the Lakson Group, building integrated business solutions for organisations since 2008.",
};

/*
 * Each launch:
 *   slug, name, kind (category), tags, tone (accent used only for small highlights on its page)
 *   headline, summary (homepage + hero), intro (about paragraphs), facts (dl), modules, reasons
 *   image + alt (each launch's one visual: 1200×750, shown whole — never cropped)
 *   seo { title, description }
 */
export const SYBRID_LAUNCHES = [
  {
    slug: "syvox",
    name: "SYVOX 2.0",
    kind: "Unified communications platform",
    tags: ["Contact center", "Omni-channel", "AI automation"],
    tone: "#5b7bff",
    headline: "One platform. Every conversation.",
    summary: "A cloud-ready unified communications platform for enterprises, BPOs and contact centers — voice, customer engagement, omni-channel communication and AI-powered automation, managed through a single interface.",
    intro: [
      "SYVOX 2.0 combines telephony, CRM, omni-channel engagement and AI-driven automation into one scalable ecosystem, built for intelligent customer communication.",
      "It deploys the way an operation needs it — cloud, on-premises, private cloud or multi-tenant — and is organized into four modules, SV1 to SV4, each focused on one part of communication, engagement, efficiency and automation.",
    ],
    facts: [
      { k: "Modules", v: "Four — SV1 to SV4" },
      { k: "Built for", v: "Enterprises, BPOs and contact centers" },
      { k: "Deployment", v: "Cloud, on-premises, private cloud, multi-tenant" },
    ],
    modulesTitle: "Four modules, one ecosystem",
    modules: [
      { code: "SV1", name: "IP Telephony", text: "High-performance inbound and outbound communication with intelligent IVR, predictive dialers, WebRTC softphones and real-time monitoring.", items: ["Inbound & outbound PSTN/SIP calling", "Multi-level IVR & intelligent routing", "Predictive, auto & robo dialers", "Call recording & live monitoring", "Browser-based WebRTC softphone", "Real-time dashboards"] },
      { code: "SV2", name: "Next Gen CRM", text: "Customer profiles, interactions, tickets, workflows and activity tracking in one CRM environment, integrated with voice and digital channels.", items: ["Customer 360° view", "Call-to-case mapping", "Unified interaction history", "Configurable workflows & dashboards", "Ticket & activity management", "API-ready integrations"] },
      { code: "SV3", name: "Omni-Channel", text: "Customer communication across voice and digital channels, handled through one unified agent interface.", items: ["Unified agent inbox", "Intelligent routing & SLA management", "Centralized queue handling", "Cross-channel analytics & reporting"] },
      { code: "SV4", name: "AI-Powered Features", text: "AI automation for intelligent customer interaction management across voice and digital channels.", items: ["Speech-to-text transcription", "Sentiment analysis", "Voice bots & AI chatbots", "NLU-driven IVR", "Intent detection", "AI-generated interaction insights"] },
    ],
    reasons: [
      "Telephony, CRM, omni-channel engagement and AI automation on one platform",
      "Cloud-ready, scalable architecture — private cloud, on-premises, multi-tenant or dedicated",
      "Real-time visibility through centralized dashboards, monitoring, reporting and analytics",
      "API-first integration with CRM, ERP and third-party systems",
    ],
    image: syvox,
    alt: "SYVOX SV1 IP Telephony Module: an agent on a headset beside a live call dashboard and a live call window",
    seo: {
      title: "SYVOX 2.0 — Unified Communications Platform by Sybrid",
      description: "SYVOX 2.0 by Sybrid: a cloud-ready unified communications platform bringing IP telephony, CRM, omni-channel engagement and AI automation together for enterprises, BPOs and contact centers.",
    },
  },
  {
    slug: "syhox",
    name: "SYHOX",
    kind: "Cloud IP PBX",
    tags: ["IP PBX", "Secure cloud", "Call centers"],
    tone: "#36e4d0",
    headline: "Replacing traditional proprietary hardware.",
    summary: "An IP-PBX hosted on a secure cloud platform for call centers of any size — PABX capabilities and controls without an exorbitant investment in equipment or operational expertise.",
    intro: [
      "SYHOX is designed for organizations operating a call center, regardless of size and capacity. Hosted on a secure cloud platform, it can extend its services to virtually any IP network, with connectivity for IP phones and softphones.",
      "Its stable infrastructure supports a 99 percent uptime SLA, and with round-the-clock support Sybrid takes responsibility for voice system operations, maintenance and routing. SYHOX was the subject of a 2017 MoU between Sybrid and RapidCompute.",
    ],
    facts: [
      { k: "Uptime SLA", v: "99 percent" },
      { k: "Built for", v: "Call centers, SMEs and enterprises" },
      { k: "Connectivity", v: "IP phones and softphones" },
    ],
    modulesTitle: "Inside SYHOX",
    modules: [
      { code: "01", name: "The dashboard", text: "Complete system details in a single window: status, counts and voicemail, with every extension and ring group visible.", items: ["System status & voicemail", "Extension & ring-group monitoring", "Call detail records against ASR & ALOC", "Find, download & play recordings"] },
      { code: "02", name: "Call handling", text: "The everyday controls a call center runs on.", items: ["Auto attendants", "Call holding & forwarding", "Conference calls", "Extension-to-extension dialing", "Music on hold"] },
      { code: "03", name: "Routing & numbers", text: "How calls arrive and move through the system.", items: ["Custom dial plan", "DID & DIOD", "DTMF", "Blacklist"] },
      { code: "04", name: "Records & control", text: "Oversight, reporting and access, configured per organization.", items: ["Call recording", "CDRs & reports", "Voicemail & interactive voice recording", "Operator panel", "Role-based access control"] },
    ],
    reasons: [
      "Automates call centers while minimizing hardware expenditure",
      "Data analytics and reporting that surface issues in real time",
      "Customizable to each organization — suited to SMEs and enterprises",
      "Round-the-clock support for operations, maintenance and routing",
    ],
    image: syhox,
    alt: "SYHOX launch visual: a messaging interface on a tablet with dashboard panels",
    seo: {
      title: "SYHOX — Cloud IP PBX for Call Centers by Sybrid",
      description: "SYHOX by Sybrid: an IP-PBX hosted on a secure cloud platform, giving call centers of any size PABX capabilities, a 99% uptime SLA and round-the-clock support without proprietary hardware.",
    },
  },
  {
    slug: "sydesk",
    name: "SYDESK",
    kind: "Helpdesk & ticketing system",
    tags: ["Helpdesk", "Asset management", "Complaints"],
    tone: "#ff5d5d",
    headline: "Seamless customer care, ticket by ticket.",
    summary: "A helpdesk management system that runs customer care operations — asset, complaint and service management in one comprehensive, customizable ticketing system.",
    intro: [
      "SYDESK tackles ticket resolution time with a comprehensive, customizable ticketing system. Efficiency, accuracy, tracking and reporting features add up to faster resolution, valuable insights and higher customer satisfaction.",
      "It automates three parts of customer care operations — ticket management, reporting and optimization — so representatives can manage and resolve customer issues on time, and reports and analytics keep daily and weekly objectives on track.",
    ],
    facts: [
      { k: "Covers", v: "Asset, complaint and service management" },
      { k: "Mobile", v: "Android and iOS apps" },
      { k: "Integrates with", v: "Billing, CRM, CMS and third-party tools" },
    ],
    modulesTitle: "What SYDESK has to offer",
    modules: [
      { code: "01", name: "Help desk automation", text: "Tickets created and dispatched without manual sorting.", items: ["Auto ticket generation from email", "Ticket dispatch rules using workflow", "Email ticketing & outgoing SMTP"] },
      { code: "02", name: "Escalation rules", text: "Service levels applied where they belong.", items: ["SLA plans per ticket, client or department", "Multiple SLA plans", "Business hours & holiday schedules", "Ticket lock for agents"] },
      { code: "03", name: "Ticket control", text: "Every ticket shaped to the way a team works.", items: ["Custom status, type & priority", "Custom labels, tags & flags", "Custom ticket filters", "Private ticket & client notes", "Time tracking"] },
      { code: "04", name: "Knowledge & communication", text: "What the team learns, kept and shared.", items: ["Internal knowledge base", "Suggestions for staff & client portal", "Internal chat forum", "Notifications & alerts"] },
    ],
    reasons: [
      "Handles complaints and queries within the shortest response time",
      "Notifies operators so customers get feedback at every stage",
      "Analytics and reporting build a knowledge base for the future",
      "Integrates with billing, CRM and CMS systems through APIs",
    ],
    image: sydesk,
    alt: "SYDESK ticket dashboard on a desktop monitor beside its sign-in screen on a laptop",
    seo: {
      title: "SYDESK — Helpdesk & Ticketing System by Sybrid",
      description: "SYDESK by Sybrid: a customizable helpdesk and ticketing system for asset, complaint and service management, with SLA escalation, a knowledge base, mobile apps and CRM integration.",
    },
  },
  {
    slug: "syforce",
    name: "SyForce",
    kind: "AI human capital management",
    tags: ["HCM", "Hiring", "Performance"],
    tone: "#7b5bff",
    headline: "Let's build better workforces.",
    summary: "An AI-powered human capital management system for the whole employee lifecycle — from hiring and onboarding to performance and offboarding — in one centralized platform.",
    intro: [
      "SyForce is an enterprise human capital management solution built to replace fragmented HR systems and manual spreadsheets, helping growing businesses streamline people operations, improve workforce visibility and strengthen employee engagement.",
      "Structured workflows, live dashboards, self-service tools and integrated planning run across eight connected modules — one for each stage of the employee journey, from organization planning to exit.",
    ],
    facts: [
      { k: "Modules", v: "Eight, fully integrated" },
      { k: "Built for", v: "Growing businesses and organizations hiring at scale" },
      { k: "Support", v: "Pre- and post-sales implementation" },
    ],
    modulesTitle: "Eight modules, one employee journey",
    modules: [
      { code: "01", name: "Organization Structure", text: "A clear, scalable workforce framework.", items: ["Business units", "Departments", "Positions", "Organization chart", "Reporting hierarchy"] },
      { code: "02", name: "Staff Planning & Budgeting", text: "Workforce growth planned and HR budgets controlled.", items: ["Headcount planning", "Budget tracking", "Department approvals", "Resource forecasting"] },
      { code: "03", name: "Talent Acquisition", text: "The complete recruitment lifecycle, structured.", items: ["ATS setup", "Career page", "Candidate pipeline", "Interview scheduling", "Offer management"] },
      { code: "04", name: "Candidate Onboarding", text: "First days as structured, welcoming journeys.", items: ["Onboarding checklists", "Document management", "Learning paths", "Employee induction"] },
      { code: "05", name: "Performance Management", text: "KPIs, appraisals and feedback cycles in one place.", items: ["KPI tracking", "Skill assessments", "360-degree feedback", "Appraisals"] },
      { code: "06", name: "Employee Self-Service", text: "Employees handle their own requests without waiting on HR.", items: ["Profile management", "Leave requests", "Payslip access", "E-signatures"] },
      { code: "07", name: "Exit Management", text: "Every departure handled professionally and systematically.", items: ["Separation requests", "Clearance checklists", "Exit interviews", "Final settlements"] },
      { code: "08", name: "Time Management", text: "Attendance and working hours across departments and shifts.", items: ["Attendance tracking", "Shift scheduling", "Leave management", "Compliance reporting"] },
    ],
    reasons: [
      "Automates repetitive HR processes with structured workflows",
      "Integrated modules keep employee data connected in real time",
      "A centralized dashboard plus employee self-service",
      "Hiring, performance and exits tracked on one platform",
    ],
    image: syforce,
    alt: "SyForce Organization Structure screen: departments, positions, employees and employees by department",
    seo: {
      title: "SyForce — AI Human Capital Management by Sybrid",
      description: "SyForce by Sybrid: an AI-powered human capital management system with eight integrated modules covering organization structure, hiring, onboarding, performance, self-service, time and exits.",
    },
  },
  {
    slug: "syshield",
    name: "SyShield",
    kind: "AI compliance readiness",
    tags: ["Risk", "Compliance", "Governance"],
    tone: "#2fd08f",
    headline: "One platform. Continuous compliance.",
    summary: "An AI-powered, risk-driven compliance readiness platform that brings governance, risk management, controls and compliance together in one place for modern enterprises.",
    intro: [
      "SyShield continuously identifies, assesses, monitors and governs risk while keeping enterprises compliant across multiple regulatory and industry frameworks — with real-time visibility from one unified platform.",
      "Built on a modular, metadata-driven architecture with AI-assisted intelligence, it lets organizations assess risks once, reuse controls and evidence across frameworks, and stay audit-ready as requirements change.",
    ],
    facts: [
      { k: "Modules", v: "Eight, integrated" },
      { k: "Architecture", v: "Modular, metadata-driven, AI-assisted" },
      { k: "Approach", v: "Assess once, reuse controls and evidence across frameworks" },
    ],
    modulesTitle: "From governance to decisions",
    modules: [
      { code: "01", name: "Governance Foundation", text: "The framework, structure and accountability model.", items: ["Organization hierarchy", "Role management (RBAC)", "Segregation of duties", "Risk appetite configuration"] },
      { code: "02", name: "Business Context", text: "Processes, assets, applications and dependencies, in one register.", items: ["Business process catalogue", "Asset registers", "Cloud & vendor management", "Data classification"] },
      { code: "03", name: "Risk Intelligence", text: "Enterprise risks identified, assessed and prioritized.", items: ["Enterprise risk register", "AI-assisted risk identification", "Risk scoring", "Risk heat maps"] },
      { code: "04", name: "Unified Control Management", text: "Controls and reusable evidence, without duplicated effort.", items: ["Master control library", "Control testing", "Evidence management", "Continuous control monitoring"] },
      { code: "05", name: "Compliance Readiness", text: "Compliance measured continuously across frameworks.", items: ["Multi-framework mapping", "Gap analysis", "Compliance scorecards", "Statement of Applicability"] },
      { code: "06", name: "Treatment & Remediation", text: "Corrective actions planned and tracked to deadline.", items: ["Risk treatment planning", "Corrective actions", "SLA monitoring", "Progress monitoring"] },
      { code: "07", name: "Continuous Assurance", text: "Ongoing audit readiness through reviews and validation.", items: ["Internal audit management", "Findings management", "CAPA management", "Evidence validation"] },
      { code: "08", name: "Intelligence & Decision Support", text: "Real-time visibility for executives.", items: ["Executive dashboards", "Predictive analytics", "KPI & trend monitoring", "Board & regulatory reporting"] },
    ],
    reasons: [
      "Governance, risk, controls and compliance in one intelligent platform",
      "Risks assessed once; controls and evidence reused across frameworks",
      "Continuously audit-ready as requirements evolve",
      "Executive visibility through AI-powered dashboards",
    ],
    image: syshield,
    alt: "SyShield Executive Risk Dashboard: total assets, critical assets, residual risks and active controls",
    seo: {
      title: "SyShield — AI Compliance Readiness Platform by Sybrid",
      description: "SyShield by Sybrid: an AI-powered, risk-driven compliance readiness platform uniting governance, risk intelligence, unified controls and continuous assurance across multiple frameworks.",
    },
  },
].map((l) => ({ ...l, path: launchPath(l.slug) }));

export const LAUNCH_PATHS = SYBRID_LAUNCHES.map((l) => l.path);
export const getLaunch = (slug) => SYBRID_LAUNCHES.find((l) => l.slug === slug);
