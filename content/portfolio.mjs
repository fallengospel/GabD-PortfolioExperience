/*
  All portfolio content lives here. After editing, rebuild the pages:

      node scripts/build.mjs

  That regenerates index.html and every page in /work/ from this file.

  Privacy rule: never put a client's name, logo, people, emails or IDs in text,
  file names, alt text or screenshots. Describe clients generically.
*/

export const person = {
  name: "Gabriel Dominic Amores",
  short: "Gab Amores",
  identity: "Product manager who designs.",
  // One line under the identity: role, level, where, and the range behind it.
  line: "Mid-level Project / Product Manager and first in-house UX/UI designer at DX Form PH. Former front-end developer.",
  location: "Cebu, Philippines",
  timezone: "GMT+8",
  availability: "Open to remote roles",
  email: "amores_dominic@yahoo.com",
  linkedin: "https://www.linkedin.com/in/gabriel-a-543373145/",
  site: "https://fallengospel.github.io/GabD-PortfolioExperience/",
  resumePdf: "assets/Gabriel-Dominic-Amores-Resume.pdf"
};

/* Proof strip under the hero. Only verified counts from the work itself. */
export const proof = [
  { value: "5 yrs", label: "in product teams, since 2021" },
  { value: "7", label: "product redesigns and systems at DX Form" },
  { value: "230+", label: "UX and accessibility issues logged in audits" },
  { value: "63", label: "components in the design system I started" }
];

/* The T: one deep skill, a broad bar of supporting ones. */
export const shape = {
  deep: { label: "Product & project management", note: "Leading teams, clients and delivery since 2023" },
  broad: [
    { key: "ux", label: "UX/UI design", note: "Audits, flows, design systems" },
    { key: "fe", label: "Front-end", note: "React, React Native, Vue" },
    { key: "pm", label: "Delivery", note: "Standups, testing, handoff" },
    { key: "client", label: "Client lead", note: "Main point of contact" },
    { key: "ai", label: "AI-assisted", note: "Prototypes and apps" }
  ]
};

/* Career path, newest last, drawn as steps. Discipline drives the color. */
export const path = [
  { year: "2021", role: "Front-end developer", org: "DX Form PH", kind: "fe", line: "Built web and mobile apps with React, React Native and Vue." },
  { year: "2023", role: "Junior project manager", org: "DX Form PH", kind: "pm", line: "Ran standups, testing and the developer OJT program." },
  { year: "2025", role: "UX/UI designer", org: "Talleco, remote", kind: "ux", line: "Research to high-fidelity UI, design systems and handoff." },
  { year: "2026", role: "Product manager + design lead", org: "DX Form PH", kind: "pm", line: "Lead teams and clients; first in-house UX/UI designer." }
];

export const experience = [
  { when: "May 2026 – now", role: "Project / Product Manager (Mid Level)", org: "DX Form PH", type: "Full-time · On-site, Cebu", kind: "pm",
    line: "Lead cross-functional teams and client relationships; define features; lead UI/UX across the product portfolio; started the DX Design System." },
  { when: "Apr 2025 – Apr 2026", role: "UX/UI Designer", org: "Talleco", type: "Full-time · Remote", kind: "ux",
    line: "Research, wireframes, high-fidelity UI and developer handoff; design systems; usability evaluations; presented decisions to stakeholders." },
  { when: "May 2023 – Oct 2024", role: "Junior Project Manager", org: "DX Form PH", type: "Full-time · On-site", kind: "pm",
    line: "Weekly standups across web and mobile projects, release testing, task planning with team leads, OJT program and developer bootcamps." },
  { when: "Nov 2021 – May 2023", role: "Junior Front-End Developer", org: "DX Form PH", type: "Full-time · Hybrid", kind: "fe",
    line: "Web and mobile apps in an agile team: JavaScript, React, React Native, Vue, Hasura GraphQL, MongoDB." },
  { when: "Jan – Dec 2021", role: "Graphic Designer", org: "Fiverr", type: "Freelance · Remote", kind: "ux",
    line: "Album covers across music genres in Canva and GIMP." },
  { when: "Apr – Jun 2018", role: "GIS Mapper (Intern)", org: "Bureau of Internal Revenue, Calbayog", type: "Internship", kind: "other",
    line: "Barangay maps in Manifold GIS: establishments, commercial areas, land and water boundaries." }
];

export const education = {
  when: "2014 – 2019",
  degree: "BS Computer Science",
  school: "Northwest Samar State University, Calbayog City",
  line: "Thesis: a mobile app that used the Elo rating system to assess students' skills by area."
};

export const skills = [
  { key: "pm", title: "Plan and lead", items: ["Product management", "Project planning", "Client communication", "Prioritization", "Release testing", "Developer training"] },
  { key: "ux", title: "Design", items: ["UX audits (WCAG 2.2 AA)", "Flows and state design", "Wireframes to high-fidelity UI", "Design systems and tokens", "Usability evaluation", "Developer handoff"] },
  { key: "fe", title: "Build", items: ["JavaScript", "HTML and CSS", "React and React Native", "Vue", "Hasura GraphQL", "MongoDB"] },
  { key: "ai", title: "Tools", items: ["Figma", "Claude and AI prototyping", "GitHub and GitLab", "VS Code", "Canva and GIMP", "Manifold GIS"] }
];

/* Filters on the work section. */
export const filters = [
  { key: "all", label: "All work" },
  { key: "pm", label: "Product & delivery" },
  { key: "ux", label: "UX audits & redesigns" },
  { key: "system", label: "Design systems" }
];

/*
  Case studies. Each one becomes /work/<slug>.html with the same template.
  roles: filter keys. metrics: shown on the card (first two) and the page.
  decisions: before/after are optional; image is optional.
*/
export const cases = [
  {
    slug: "dx-design-system",
    code: "SYS",
    name: "DX Design System",
    client: "DX Form PH, my own initiative",
    year: "2026",
    type: "Design system",
    platform: "Figma, React, web docs",
    role: "Started it; design lead",
    roles: ["system", "ux", "pm"],
    outcome: "One design system any client brand can use, without a Figma seat",
    summary: "DX Form builds products for many clients, each with its own brand. As the first in-house UX/UI designer I started a shared design system, and built it so the whole team can use it, not only the one person with a Figma license.",
    metrics: [
      { value: "63", label: "components, designed and coded" },
      { value: "12", label: "themes: 3 brands × 4 color modes" },
      { value: "567", label: "design tokens" },
      { value: "1", label: "paid Figma seat for the whole team" }
    ],
    hero: { src: "assets/img/work/dx-design-system-home.webp", alt: "DX Design System documentation home: 'Build DXFORM products in any brand', an install command and sample stat cards." },
    problem: "Every client product needs its own look but the same kinds of screens: tables, forms, dashboards, dialogs. Without a shared system each project redraws them and accessibility depends on who remembers it. And we had one paid Figma seat, so developers had no Dev Mode: no token names, no code snippets.",
    decisions: [
      { t: "Make the website the handoff, not Dev Mode", d: "Everything a developer needs moved out of Figma onto a public docs site. Every component has a live example, code, props and accessibility notes, and installs with one command.",
        before: "Developers guess names and spacing from screenshots.", after: "Every component page: preview, install, code, accessibility.",
        image: { src: "assets/img/work/dx-design-system-button.webp", alt: "The Button component page with a live preview, an install command and usage code.", caption: "The same page layout for all 63 components." } },
      { t: "Four layers of tokens, so a new brand is one setting", d: "Colors go from raw palette to brand to purpose to component. Designers and components only use the purpose layer, so one switch re-skins everything: 3 brands, 4 color modes and 2 densities, all contrast-checked.",
        before: "A new client brand means recoloring every screen.", after: "A new brand is one set of values; every component follows.",
        image: { src: "assets/img/work/dx-design-system-customize.webp", alt: "The docs in dark mode with the Customize panel: brand, density, high contrast and dark mode switches.", caption: "One panel changes brand, density, contrast and theme." } },
      { t: "Let the build keep Figma and code in step", d: "Figma, tokens and code share one version number. Every build checks that each Figma component has a spec, code and a live example, and runs keyboard and accessibility tests.",
        before: "The design file and the code slowly drift apart.", after: "A missing piece fails the build and names the fix.",
        image: { src: "assets/img/work/dx-design-system-governance.webp", alt: "Governance page: ownership tiers, request-to-release steps and health checks.", caption: "Who owns what, and how a request becomes a release." } },
      { t: "Write for AI assistants as well as people", d: "Developers already code with AI, so the system gives them a plain-text index, Markdown for every page and a rules file a project adds with one command. Their AI then reaches for DX components and tokens instead of raw colors.",
        before: "AI tools invent components and hard-code colors.", after: "Assistants read the same docs and rules as people.",
        image: { src: "assets/img/work/dx-design-system-ai-patterns.webp", alt: "AI patterns page: an AI answer that shows sources, confidence and feedback controls.", caption: "AI patterns: say it's AI, show sources, keep people in control." } }
    ],
    ai: "I use Claude to run the release audit and to help write code and docs. I decide what goes in the system and what ships.",
    results: "Version 3.2. Its own checks report Figma and code in step for all 63 components and every WCAG 2.2 and contrast check passing. It's already used in client work: a payments screen in the construction budget redesign was rebuilt only from DX Design System parts. Adoption isn't measured yet; Figma's usage analytics needs a higher plan.",
    live: "https://dx-design-system.vercel.app/",
    gallery: [
      { src: "assets/img/work/dx-design-system-tokens.webp", alt: "Token explorer listing token tiers from primitive palette to component tokens.", caption: "Token explorer." },
      { src: "assets/img/work/dx-design-system-themes.webp", alt: "Themes page showing one card in light, dark and high-contrast modes.", caption: "Every theme, side by side." }
    ]
  },
  {
    slug: "call-center-queue",
    code: "NVQS",
    name: "Non-voice queueing system",
    client: "Call-center tool for a healthcare company (confidential)",
    year: "2026",
    type: "UX audit and redesign",
    platform: "Internal web app",
    role: "UX audit, redesign, developer notes",
    roles: ["ux"],
    outcome: "Cut opening a request from 4 steps to 1 for call-center agents",
    summary: "Agents approve healthcare requests that arrive by chat, email and portal. I audited all 22 screens against the brandbook and WCAG 2.2 AA, logged 52 findings, then redesigned the flow so it stays the same but takes fewer steps.",
    metrics: [
      { value: "4 → 1", label: "steps to open a request" },
      { value: "52", label: "findings, 12 high severity" },
      { value: "0 px", label: "scroll to reach the decision (was 1,150)" },
      { value: "5.03:1", label: "contrast on the hold button (was 1.53:1)" }
    ],
    hero: { src: "assets/img/work/nvqs-after-approval.webp", alt: "Redesigned approval workspace: request details, procedures with a total checked against the member's limit, a reference side panel and a pinned decision bar." },
    beforeAfter: {
      before: { src: "assets/img/work/nvqs-before-approval.webp", alt: "Original approval page: a long page with small text and decision buttons far below." },
      after: { src: "assets/img/work/nvqs-after-approval.webp", alt: "Redesigned approval workspace with everything on one screen and a pinned decision bar." }
    },
    problem: "Agents work a live queue under time targets. The old screens made them copy an ID between dialogs, open pop-ups that covered the request they were judging, and scroll 1,150 px to reach Approve. Most text was 9.5–11 px with low contrast.",
    decisions: [
      { t: "Start from the row", d: "Every row in the queue now has its own Start button.", before: "4 steps: copy ID, open dialog, paste, start.", after: "1 step: Start on the row." },
      { t: "Keep the request in view", d: "Four blocking pop-ups became one side panel with real tabs. The member's benefit limit sits next to the total.", before: "Pop-ups hide the request.", after: "Side panel; request stays visible." },
      { t: "Pin the decision", d: "The decision bar is pinned, and Approve shows a short summary first so nobody confirms blind.", before: "Decision 1,150 px down; blind confirm.", after: "Pinned bar; summary before approving." },
      { t: "Make it readable", d: "Nothing under 11 px, every text pair at 4.5:1 or better, one spelling for the request ID, sentence case and no shouting copy.", before: "9.5 px labels at 3.47:1.", after: "11 px minimum, 4.5:1 minimum." }
    ],
    ai: "Screens drafted with AI assistance from my findings and flows. The audit, priorities and final layouts are mine.",
    results: "Same flow, fewer steps: the redesign removes the copy-paste loop, the modal that hid the request, the toggle that hid procedures and the long scroll. The changes are in the developer handoff; production results aren't measured yet.",
    gallery: [
      { src: "assets/img/work/nvqs-fewer-steps-table.webp", alt: "Table of agent tasks comparing old and new steps.", caption: "What got shorter, task by task." }
    ]
  },
  {
    slug: "construction-budget",
    code: "BMS",
    name: "Construction budget monitoring system",
    client: "Budget tool for construction teams (confidential)",
    year: "2026",
    type: "UX audit and redesign",
    platform: "Web app",
    role: "UX audit, redesign, components",
    roles: ["ux", "system"],
    outcome: "Made a construction budget tool's numbers add up, and fixed all 28 audit issues",
    summary: "A tool that tracks project budgets from groundwork to turnover. Its screens disagreed with themselves: progress said 8.7% while most of the budget was spent. I audited it, found 28 issues including 3 critical, and resolved every one in the redesign.",
    metrics: [
      { value: "28/28", label: "audit issues resolved" },
      { value: "3", label: "critical issues fixed" },
      { value: "1 → 3", label: "long payment form split into steps" },
      { value: "30+", label: "components built from an unconnected brandbook" }
    ],
    hero: { src: "assets/img/work/construction-budget-after.webp", alt: "Redesigned dashboard with four stat cards, a labelled spending chart, a 'needs attention' list and a projects table." },
    beforeAfter: {
      before: { src: "assets/img/work/construction-budget-before.webp", alt: "Original dashboard with six equal tiles, a donut chart and a top-projects list." },
      after: { src: "assets/img/work/construction-budget-after.webp", alt: "Redesigned dashboard leading with what needs attention." }
    },
    problem: "Project teams couldn't trust the numbers: progress and spending disagreed, and reports showed more spent than the whole budget. A guest account had admin rights, a delete icon sat on every row, and a 1,600 px payment form put Save at the top.",
    decisions: [
      { t: "One formula everywhere", d: "Spent ÷ budget on every bar, card and report, with totals that reconcile.", before: "8.7% progress, 78% spent.", after: "One number, everywhere." },
      { t: "Make risky actions deliberate", d: "Delete moved into a menu and needs the project name typed. Role changes need a reason; outside users start as Viewers.", before: "Delete on every row; guest with admin rights.", after: "Typed confirmation; role change with a reason." },
      { t: "Break the long form into steps", d: "Payment entry became three steps that change with the payment method and show the budget impact before saving.", before: "One 1,600 px form, Save at the top.", after: "Three steps with a review.",
        image: { src: "assets/img/work/construction-budget-payment-steps.webp", alt: "Three-step add-payment flow ending in a review with the budget impact.", caption: "Details, method, review." } },
      { t: "Connect the brand to the screens", d: "The brandbook had no components behind it. I built 30+, and the payments screen was later rebuilt only from DX Design System parts.", before: "0 components, 0 variables.", after: "30+ components; DX system compatible.",
        image: { src: "assets/img/work/construction-budget-dx-system.webp", alt: "Payments list rebuilt from DX Design System components.", caption: "The same screen, from the DX Design System." } }
    ],
    ai: "Screens drafted with AI assistance from my audit and flows. Every finding and fix was mine to decide and check.",
    results: "All 28 findings are marked resolved in the redesign, each linked to the screen that fixes it. The redesign covers about 20 screens and 30 dialogs built from components, with 'what changed' and accessibility notes on every page."
  },
  {
    slug: "farmer-to-financing",
    code: "DWR",
    name: "Farmer to financing",
    client: "Agri-fintech platform for smallholder farmers (confidential)",
    year: "2026",
    type: "Product design and demo",
    platform: "Web app and mobile field app",
    role: "Product design, clickable demo",
    roles: ["pm", "ux"],
    outcome: "Showed a farmer's path from harvest to bank loan in one 31-screen demo",
    summary: "Rice farmers often sell right after harvest at the year's lowest price because they have nowhere safe to store grain and no cash to wait. This platform stores the grain, issues a digital receipt and lets the farmer borrow against it. I designed the flows and a demo that follows one farmer from sign-up to a loan.",
    metrics: [
      { value: "5 days", label: "deposit to cash, in the demo story" },
      { value: "31", label: "screens in the clickable demo" },
      { value: "13 → 6", label: "landing page sections" },
      { value: "51", label: "open questions, each with a proposed default" }
    ],
    hero: { src: "assets/img/work/agri-fintech-receipt.webp", alt: "An issued digital warehouse receipt with the grain's value, a progress stepper and an endorsement log." },
    problem: "Four kinds of users (field staff, warehouse operators, bank officers and farmers) had to trust one receipt. The flows crossed organizations, and many rules weren't decided yet.",
    decisions: [
      { t: "Lead with a person, not a feature list", d: "The demo has four chapters: onboard the farmer, set up the warehouse, issue the receipt, release the loan. Each shows who acts and what they need.",
        image: { src: "assets/img/work/agri-fintech-journey.webp", alt: "Demo cover with a farmer persona and a four-step journey to a bank loan.", caption: "One farmer, four chapters." } },
      { t: "Research before redrawing", d: "For warehouse management I annotated the live screen, compared how other tools handle storage locations, and wrote six decisions and six open questions before designing." },
      { t: "Agree the rules first", d: "Before drawing field-staff attendance, the team agreed what to flag: shifts over 8 hours, GPS worse than 100 m, sync more than a day late." },
      { t: "Speak the farmer's language", d: "The landing page went from 13 sections to 6, in plain Filipino instead of finance jargon, with a Cebuano switch.", before: "13 sections, finance jargon.", after: "6 sections, plain Filipino, Cebuano switch." }
    ],
    ai: "Screens drafted with AI assistance from my flows. The research, rules and decisions were agreed with the team and written down by me.",
    results: "About 160 screens across web and a mobile field app, 17 email templates, and a presentable demo with a step navigator for live walkthroughs."
  },
  {
    slug: "paybridge",
    code: "PB",
    name: "PayBridge",
    client: "Earned-wage-access product by DX Form PH",
    year: "2026",
    type: "Product design across five surfaces",
    platform: "Web, mobile, marketing site",
    role: "Product design, audits, design ops",
    roles: ["pm", "ux"],
    outcome: "Rewrote one product's promise for four audiences, and found 120 issues across its site and app",
    summary: "PayBridge lets employees get pay they've already earned before payday, for a flat fee and no interest. It has an admin console, an HR portal, an employee web app, a mobile app and a marketing site. I reorganized the design file around roles, audited the website and the employee app, and rewrote the promise in plain words.",
    metrics: [
      { value: "120", label: "issues found: 48 site, 72 app" },
      { value: "62", label: "new screens to close gaps" },
      { value: "13 → 9", label: "design file pages; 349 frames archived" },
      { value: "5", label: "surfaces: admin, HR, web, mobile, site" }
    ],
    hero: { src: "assets/img/work/paybridge-landing.webp", alt: "PayBridge landing page: 'Your pay, on your schedule', the flat fee and buttons for employers and employees." },
    problem: "The site only spoke to HR, the product was called different things in different places, it made claims we couldn't verify, and the design file had grown to 13 pages and 349 old frames.",
    decisions: [
      { t: "Say it the same way everywhere", d: "It's a cash advance, never a loan, and the fee is shown before anyone confirms.",
        image: { src: "assets/img/work/paybridge-request.webp", alt: "Employee web app: choosing an amount with the fee shown before confirming.", caption: "The fee, before you confirm." } },
      { t: "Check every claim", d: "We removed a regulator badge we couldn't verify and replaced vague promises with the five checks that happen before every payout.", before: "Unverified badge, vague promises.", after: "Five plain checks before every payout." },
      { t: "Give each audience its own door", d: "Employees got their own path, and the page shows the real app instead of describing it.", before: "HR-only pitch.", after: "Separate paths for employers and employees." },
      { t: "Make the file easy to work in", d: "13 pages became 9, 349 old frames went to an archive, and one table shows every feature for every role, with an open-items list for the PM.", before: "13 pages, 349 old frames.", after: "9 pages, a feature × role table." }
    ],
    ai: "AI-generated photography is disclosed on the site. Screens were drafted with AI assistance; the audit, copy and structure are mine.",
    results: "62 new screens closed gaps in sign-in, onboarding and payroll across web and mobile. The website moved from v2 to v3 with a rewritten headline, clear pricing and an employee path.",
    gallery: [
      { src: "assets/img/work/paybridge-mobile-request.webp", alt: "Mobile app cash advance request, ready to submit.", caption: "The same request on mobile." }
    ]
  },
  {
    slug: "employee-payment-portal",
    code: "EMP",
    name: "Employee payment-request portal",
    client: "Internal tool for a healthcare company (confidential)",
    year: "2026",
    type: "Redesign and developer handoff",
    platform: "Internal web app",
    role: "Flow mapping, redesign, handoff",
    roles: ["ux", "pm"],
    outcome: "Replaced three conflicting status lists with one, in an 80-screen handoff",
    summary: "Employees request cash advances and reimbursements, four kinds of approvers move them along, and accounting pays them out. I turned an AI-generated prototype and the old developer page into an 80-screen handoff file, organized by role and flow, with a note under every screen.",
    metrics: [
      { value: "3 → 1", label: "status lists (11, 10 and 7 statuses)" },
      { value: "80", label: "screens, each with developer notes" },
      { value: "9 → 1", label: "login screens, routed by role" },
      { value: "24 → 1", label: "confirmation screens into one dialog" }
    ],
    hero: { src: "assets/img/work/employee-portal-home.webp", alt: "Employee home with a returned-request banner and two requests tracked in five steps." },
    problem: "The old system had grown by copying: nine login screens, 24 confirmation screens and three different status lists, one with a typo. Employees had no home of their own; they saw admin numbers.",
    decisions: [
      { t: "One list of statuses", d: "Each status now has one database key, one label and one owner for the next step.",
        image: { src: "assets/img/work/employee-portal-status-flow.webp", alt: "Diagram of a payment request's statuses with returned and cancelled paths.", caption: "Every status, and who moves it." } },
      { t: "Answer the employee's real question", d: "Their home page answers 'where is my money?' in five plain steps.", before: "Admin KPIs on the employee home.", after: "Five-step tracker per request." },
      { t: "Merge what was copied", d: "One sign-in routes by role; one dialog pattern handles every stage action.", before: "9 logins, 24 confirm screens.", after: "1 sign-in, 1 dialog pattern." },
      { t: "Design what was missing", d: "Forgot password, locked account, invitation set-up, expired session and no access didn't exist before." }
    ],
    ai: "Started from an AI-generated prototype (Claude Design). I compared it with the old system screen by screen and designed the missing flows.",
    results: "A gap report lists 13 items covered, 6 completed and 7 newly designed, plus 8 open questions for stakeholders before build."
  },
  {
    slug: "budget-management",
    code: "BUD",
    name: "Budget management system",
    client: "Internal tool for a healthcare company (confidential)",
    year: "2026",
    type: "Redesign and developer handoff",
    platform: "Web app, tablet and mobile",
    role: "Redesign mapping, gap design, handoff",
    roles: ["ux", "pm"],
    outcome: "Turned about 190 duplicate frames into 115 clear screens, and overruled the AI where it was wrong",
    summary: "A yearly budget cycle: open a fiscal year, allocate to departments, plan, approve, publish, then match purchases to budget lines. I compared the old file with an AI-generated redesign screen by screen and recorded what happened to each one, and why.",
    metrics: [
      { value: "190 → 115", label: "frames to unique screens" },
      { value: "55", label: "new screens that closed gaps" },
      { value: "2", label: "features the AI dropped, brought back" },
      { value: "27", label: "old-to-new mapping decisions" }
    ],
    hero: { src: "assets/img/work/healthcare-budget-old-to-new.webp", alt: "Table mapping every old screen to its new version with a reason for each." },
    problem: "About 110 of the old file's 190 frames were near-copies. An AI-generated redesign looked cleaner, but it had quietly dropped features finance relied on.",
    decisions: [
      { t: "Count the duplicates", d: "Every old screen got a fate: merged, rebuilt, redesigned, replaced, removed, new or kept.", before: "~190 frames, ~110 near-copies.", after: "115 unique screens." },
      { t: "Overrule the prototype when it's wrong", d: "The AI redesign had dropped procurement monitoring and cost-versus-quantity tracking. Finance needed both, so they came back." },
      { t: "Look for the root cause", d: "A failed delivery in the sample data traced back to missing department and cost-center set-up, so that screen was designed too." },
      { t: "Remove a step nobody needed", d: "Approving a budget now makes it active.", before: "Approve, then Activate.", after: "Approve makes it active.",
        image: { src: "assets/img/work/healthcare-budget-approvals.webp", alt: "Management approval queue sorted by days waiting with overdue flags.", caption: "One approver, one queue." } }
    ],
    ai: "Built from an AI-generated prototype (Claude Design). I kept 60 of its screens, designed 55 more, and brought back what it had dropped.",
    results: "115 screens across every module, with tablet and mobile layouts, error and empty states, and six open questions recorded for stakeholders."
  }
];

/* After-hours builds: small products made with AI from my own ideas. */
export const playground = [
  { name: "PM Assistant", what: "A research workspace for product managers: ask, collect evidence, find patterns, decide.", status: "live", url: "https://pm-assistant-app-delta.vercel.app/",
    image: { src: "assets/img/work/pm-assistant.webp", alt: "PM Assistant dashboard with a four-step research path." } },
  { name: "Lucid", what: "Structured UX/UI audits from screenshots, each finding traced to a standard such as WCAG 2.2.", status: "login", note: "Demo login on request", url: "https://lucid-kaiba-corp.vercel.app/",
    image: { src: "assets/img/work/lucid.webp", alt: "Lucid criteria database listing Nielsen's heuristics." } },
  { name: "BotikaBantay", what: "Compare medicine prices across pharmacies and check codes against FDA-registered products.", status: "live", url: "https://web-eight-xi-tc0dhj19wa.vercel.app/",
    image: { src: "assets/img/work/botikabantay.webp", alt: "BotikaBantay home with a medicine search." } },
  { name: "Hopamine", what: "A gentle walking app: real steps move a companion along a storybook trail. No streaks.", status: "live", url: "https://hopamine.vercel.app/",
    image: { src: "assets/img/work/hopamine.webp", alt: "Hopamine home with an illustrated companion on a trail." } },
  { name: "SALPAK", what: "A marketplace for pre-loved items: free to list, no commission, meet in public.", status: "live", url: "https://bai-and-sil.vercel.app/",
    image: { src: "assets/img/work/salpak.webp", alt: "SALPAK home page in navy and gold with a search bar." } },
  { name: "Stride Strength", what: "Preview coming soon.", status: "private", note: "Private for now", url: null, image: null }
];
