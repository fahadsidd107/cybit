export type Entry = {
  name: string;
  slug: string;
  summary: string;
  lab: string;
  steps: string[];
};
function entries(data: string): Entry[] {
  return data.split("\n").map((line) => {
    const [name, summary, lab, flow] = line.split("|");
    return {
      name,
      slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
      summary,
      lab,
      steps: flow.split(";"),
    };
  });
}
export const services =
  entries(`Website development|Make a business easy to find, understand and contact on any screen.|Property|Content map;Responsive pages;Migration and redirects
Frontend engineering|Replace inconsistent screens with a reusable, accessible component library.|Analytics|Interaction design;Typed components;Browser checks
Backend engineering|Keep data consistent across systems that update the same records.|Logistics|Schema design;Authenticated APIs;Queue monitoring
Full-stack development|Connect a customer interface to the operational tools behind it.|Desk|Account flows;Service layer;Operator dashboard
Mobile|Give customers a short path from discovery to a confirmed booking.|Mobile|Device navigation;Booking API;Notifications
Enterprise software|Connect employee and customer workflows without sharing private records.|ERP|Access matrix;Document portal;Reports
ERP|Reconcile purchasing, stock and sales across departments.|ERP|Supplier records;Procurement approvals;Inventory ledger
CRM|Give each enquiry an owner and a clear next action.|CRM|Contact import;Opportunity pipeline;Follow-up reports
Shopify|Move a product catalogue online with a checkout the shop can maintain.|Commerce|Theme setup;Product migration;Payment handoff
WordPress|Make routine publishing possible without a developer on every edit.|Property|Custom theme;Editor blocks;Plugin review
E-commerce|Keep prices and stock aligned from the storefront through fulfilment.|Commerce|Product catalogue;Cart and checkout;Order tracking
API integrations|Replace duplicate entry with reliable exchanges between tools.|Flow|Contract mapping;Webhook handling;Retry policy
AI and automation|Reduce repetitive document review while keeping decisions with people.|Flow|Source selection;Document extraction;Review queue
Blockchain and Web3|Make public network activity understandable without exposing private keys.|Chain|Read-only connection;Transaction indexing;Network view
SaaS and MVP|Test a product idea with the smallest useful end-to-end workflow.|Desk|Tenant model;Account setup;Subscription flow
Cloud and DevOps|Make releases repeatable and give teams a way back if a deploy fails.|Analytics|Container build;Release pipeline;Monitoring
UI and UX|Identify where people hesitate before committing to a full build.|Mobile|Journey mapping;Interactive prototype;Usability checks
Quality assurance|Find regressions in the journeys customers rely on most.|Desk|Risk review;Automated tests;Release report
Bug fixing|Isolate crashes and broken user flows with a reproducible case.|Desk|Reproduction;Targeted patch;Regression test
Maintenance|Keep a working system reliable as dependencies and content change.|Desk|Update plan;Backup checks;Support log
Technical SEO and performance|Make pages easier to crawl and faster to use on slower connections.|Analytics|Rendering audit;Metadata and sitemap;Performance budget
Digital marketing technology|Understand which campaigns lead to useful enquiries.|Analytics|Landing pages;Consent controls;Conversion reports
Domain and hosting|Move a site without losing its public address or disrupting email.|Flow|DNS inventory;TLS setup;Cutover and rollback
Consulting and outsourcing|Choose a practical architecture or add engineering capacity for a release.|Flow|Feasibility review;Technical roadmap;Delivery handover`);
export const solutions =
  entries(`Booking|Let customers reserve an available resource without a phone call.|Reserve|Check capacity;Hold a slot;Confirm booking
Appointments|Match a request to an available specialist.|Reserve|Select service;Choose specialist;Schedule visit
Restaurant ordering|Pass table orders directly to the kitchen.|Dine|Choose dishes;Send ticket;Mark ready
Hotel reservations|Prevent conflicting stays with shared room availability.|Reserve|Select dates;Allocate room;Confirm stay
Inventory|Know when available stock falls below demand.|ERP|Receive delivery;Allocate units;Trigger reorder
Customer relationships|See which opportunities need attention today.|CRM|Capture lead;Assign owner;Plan follow-up
Employee management|Make responsibility and handovers explicit.|ERP|Add employee;Assign role;Approve request
Dashboards|See the numbers behind an operational change.|Analytics|Connect sources;Compare periods;Inspect records
Customer portals|Give each client private access to their work.|Desk|Invite client;Share update;Collect feedback
Payments|Reconcile orders with an external payment provider.|Commerce|Create order;Hosted checkout;Reconcile status
Marketplaces|Coordinate product listings across sellers.|Commerce|Review listing;Route sale;Track fulfilment
Documents|Keep review comments tied to the correct version.|Desk|Upload draft;Request review;Archive approval
Learning|Help learners resume where they left off.|Mobile|Enrol learner;Deliver lesson;Save progress
Property|Help buyers narrow a shortlist and book viewings.|Property|Filter by location;Compare listings;Enquire
Logistics|Show operations teams where an order is delayed.|Logistics|Dispatch shipment;Record checkpoints;Confirm arrival
Subscriptions|Keep access aligned with the billing cycle.|Mobile|Choose plan;Renew access;Manage cancellation
Reporting and workflow automation|Turn repeatable checks into traceable decisions.|Flow|Detect change;Check condition;Route exception
Modernization|Replace fragile software while keeping daily operations moving.|Flow|Map dependencies;Migrate incrementally;Validate parity`);
export const industries =
  entries(`Healthcare|Reduce scheduling calls while limiting the data requested at booking.|Reserve|Find appointment;Request visit;Confirm slot
Hospitality|Coordinate room availability across front desk and online requests.|Reserve|Search dates;Assign room;Check in
Restaurants|Avoid missing modifications when orders reach the kitchen.|Dine|Read menu;Specify preferences;Route order
Retail and e-commerce|Keep online inventory consistent with store sales.|Commerce|Reserve item;Record sale;Adjust stock
Real estate|Reduce time spent matching buyers to suitable listings.|Property|Capture criteria;Build shortlist;Request viewing
Logistics and transport|Catch delayed shipments before customers need to call.|Logistics|Plan route;Track exceptions;Update recipient
Education|Unify course enrolment and learner progress.|Mobile|Select course;Enrol;Resume lesson
Fintech|Trace discrepancies between transaction records.|Analytics|Import records;Flag differences;Review exceptions
Professional services|Keep proposals connected to the original client brief.|CRM|Qualify enquiry;Define scope;Share proposal
Manufacturing|Prevent production delays caused by missing materials.|ERP|Count components;Check demand;Approve purchase
Construction|Keep site requests visible to purchasing teams.|ERP|Submit request;Approve spend;Track delivery
Tourism|Manage capacity across tours and departure times.|Reserve|Choose tour;Check spaces;Reserve places
Fitness and wellness|Make class availability easy to check on a phone.|Mobile|Browse sessions;Reserve spot;Manage attendance
Beauty|Match service duration with staff availability.|Reserve|Choose treatment;Find stylist;Book slot
Startups|Learn which part of a first release deserves investment.|Analytics|Define outcome;Release pilot;Review usage
SMEs|Replace disconnected spreadsheets with a shared record.|CRM|Import contacts;Assign work;Track outcomes
Enterprises|Connect teams without giving everyone the same permissions.|Flow|Map ownership;Route approval;Record decision
Agencies|Coordinate client requests across several delivery teams.|Desk|Log brief;Assign specialist;Review delivery`);
export const technologies =
  entries(`React|Compose reusable interfaces for frequently changing screens. State ownership needs careful planning.|CRM|Define components;Model state;Test interactions
Next.js|Deliver server-rendered public content alongside interactive tools. Cache boundaries need explicit design.|Property|Plan routes;Render content;Refresh on edit
TypeScript|Check data contracts during development. External inputs still need runtime validation.|Flow|Define types;Validate inputs;Compile
Node.js|Handle concurrent network requests efficiently. Long CPU tasks need separate workers.|Desk|Receive request;Run service;Return result
PostgreSQL|Protect linked business records with constraints and transactions. Schema changes require migrations.|ERP|Model records;Index queries;Verify backups
Docker|Package applications for repeatable deployment. Persistent data needs separate storage.|Logistics|Build image;Configure runtime;Check health
Three.js|Render interactive 3D models in the browser. Low-power devices need lighter alternatives.|Chain|Create geometry;Light scene;Measure frame time
Payload|Let editors publish structured content. New block types require engineering work.|Commerce|Define schema;Assign permissions;Publish revision
JavaScript|Add interactions to browser pages. Critical content should remain available during startup.|Mobile|Render markup;Bind events;Update state
HTML|Give documents a meaningful structure. Dynamic updates require additional logic.|Property|Outline content;Mark up sections;Check semantics
CSS|Adapt typography and layouts to each screen. Complex effects require device testing.|Mobile|Set tokens;Compose layout;Check breakpoints
GitHub Actions|Run checks before release. Sensitive deployment permissions must stay isolated.|Flow|Trigger run;Test build;Review outcome
Vue|Connect forms to reactive state with compact components. Shared state still needs boundaries.|CRM|Model fields;Bind inputs;Check updates
Angular|Structure large applications around typed services and templates. Conventions add initial setup.|ERP|Define services;Compose views;Test routing
Nuxt|Render Vue pages on the server for discoverable storefronts. Cache policy affects stock freshness.|Commerce|Set routes;Load products;Invalidate cache
Svelte|Compile reactive interfaces into small updates. Check library support for specialized widgets.|Desk|Declare state;Compile components;Profile updates
Astro|Publish fast content pages with interactive islands. Cross-island state needs extra coordination.|Property|Choose static content;Add islands;Measure load
Tailwind CSS|Apply shared design tokens through utility classes. Repeated patterns need component boundaries.|Mobile|Define tokens;Style views;Check breakpoints
Redux|Track state changes across complex interfaces. Small forms may need less structure.|CRM|Define actions;Reduce state;Inspect transitions
Zustand|Share selected interface state across views. Keep sensitive data out of persisted stores.|Commerce|Create store;Select cart;Update quantity
Express|Build lightweight HTTP endpoints around middleware. Validation and permissions must be explicit.|Desk|Route request;Validate input;Send response
NestJS|Organize backend features into injectable modules. Extra abstractions can slow small prototypes.|ERP|Define module;Inject service;Guard endpoint
Java|Build long-running typed services on the JVM. Runtime memory and startup need planning.|Logistics|Model shipment;Compile service;Profile runtime
Spring Boot|Connect Java services to persistence and monitoring. Review defaults before production.|ERP|Configure data;Implement transaction;Check health
Go|Handle concurrent network operations with lightweight routines. Bound concurrency to protect downstream systems.|Logistics|Read updates;Process concurrently;Limit workers
Gin|Map Go HTTP routes through middleware and handlers. Domain rules remain application responsibilities.|Reserve|Route booking;Check payload;Return slot
Rust|Control low-level memory use with compile-time ownership checks. Complex lifetimes require design work.|Chain|Parse data;Check ownership;Benchmark processing
Python|Automate data processing with a broad library ecosystem. CPU-intensive work needs careful scheduling.|Analytics|Read dataset;Transform values;Verify totals
Django|Develop database-backed applications with integrated administration. Custom workflows may need dedicated screens.|Property|Model listings;Configure admin;Publish views
Flask|Expose focused Python services with minimal setup. Larger systems need explicit conventions.|Flow|Register route;Run action;Report outcome
FastAPI|Validate typed API payloads and generate documentation. Blocking calls can stall async handlers.|Reserve|Define schema;Check availability;Document response
React Native|Share mobile interface logic across platforms. Platform permissions and native modules need device tests.|Mobile|Build screen;Connect native features;Test devices
PWA|Offer an installable web experience with cached resources. Offline actions need conflict handling.|Mobile|Define manifest;Cache resources;Sync changes
MongoDB|Store varied documents close to their read shape. Cross-document consistency requires planning.|Property|Model listing;Index fields;Query inventory
MySQL|Maintain structured business data with relational constraints. Index choices affect write costs.|ERP|Define tables;Protect relationships;Analyze queries
Redis|Cache frequently requested values and manage short-lived state. Expiration can return stale information.|Reserve|Choose keys;Set expiry;Refresh availability
Firebase|Synchronize application data with managed backend services. Review access rules and usage costs.|Mobile|Configure access;Subscribe to updates;Test isolation
REST|Expose resource-oriented HTTP interfaces. Compound screens may require several requests.|Commerce|Identify resources;Define methods;Test responses
GraphQL|Fetch related objects in a client-defined shape. Limit query depth and verify access per field.|Property|Define schema;Resolve fields;Limit query cost
gRPC|Connect internal services through typed binary messages. Browser clients may require a gateway.|Logistics|Describe contract;Generate clients;Stream events
WebSockets|Keep a connection open for live updates. Reconnects need a way to recover missed messages.|Desk|Open session;Deliver event;Resume safely
Kafka|Replay event streams across independent consumers. Partition strategy determines ordering guarantees.|Analytics|Partition events;Consume records;Track offsets
RabbitMQ|Distribute queued tasks to background workers. Handlers should tolerate repeated delivery.|Flow|Publish work;Process task;Acknowledge result
Webhooks|Notify another system when an event occurs. Verify signatures and handle duplicates.|Flow|Receive event;Verify signature;Record delivery
Microservices|Separate independently changing business domains. Distributed tracing and deployment add overhead.|ERP|Define boundary;Version contract;Observe dependencies
Kubernetes|Schedule and scale container workloads. Cluster operation requires dedicated capacity and expertise.|Logistics|Define workloads;Set resource limits;Monitor rollout
AWS|Combine managed compute, storage and messaging. Review permissions and metered usage before provisioning.|Flow|Map workload;Scope access;Estimate usage
GCP|Run managed workloads and analytics pipelines. Regional availability and data movement affect cost.|Analytics|Choose region;Plan pipeline;Review usage
GitLab|Connect repository reviews with delivery pipelines. Protect secrets and runner permissions.|Flow|Review changes;Run checks;Approve release
Jenkins|Coordinate customized build and deployment jobs. Plugins and worker hosts require maintenance.|Flow|Define pipeline;Run workers;Collect artifacts
Linux|Operate servers with configurable process and network controls. Security patches need a regular schedule.|Desk|Configure services;Restrict access;Review logs
Terraform|Version infrastructure changes as declarative configuration. Protect state and inspect plans before applying.|Flow|Declare resources;Review changes;Reconcile state
Shopify|Launch a managed storefront with integrated checkout. Confirm platform and app fees for the required workflow.|Commerce|Model products;Configure storefront;Test checkout
WordPress|Give editors control over structured site content. Plugins and themes require ongoing maintenance.|Property|Model content;Build templates;Review updates
WooCommerce|Add a store to a WordPress site. Extension compatibility needs testing during updates.|Commerce|Configure products;Model shipping;Test orders
Sanity|Share structured editorial content across channels. Preview and publishing need explicit integration.|Property|Define schema;Edit records;Render content
Playwright|Exercise complete user journeys in real browsers. Keep data isolated to prevent flaky tests.|Reserve|Create fixture;Run booking;Check confirmation
Jest|Test JavaScript modules with controlled dependencies. Mocks can miss real integration behavior.|CRM|Arrange fixtures;Run action;Assert changes
Vitest|Run fast unit tests with Vite-compatible transforms. Browser behavior still needs separate checks.|Analytics|Load fixture;Run calculation;Compare totals
React Testing Library|Check components through user-facing controls. Simulated DOM tests cannot verify real layout.|Mobile|Render screen;Interact by label;Assert outcome
Prometheus|Track service metrics and alert on trends. Unbounded label values increase storage demand.|Analytics|Expose metrics;Collect samples;Define alerts
Grafana|Display telemetry across multiple data sources. Dashboard quality depends on consistent instrumentation.|Analytics|Connect sources;Build panels;Validate queries
Loki|Search application logs by stream labels. Scrub personal information before ingestion.|Desk|Filter logs;Label streams;Inspect incidents
Tempo|Trace requests across distributed services. Sampling can hide infrequent failures.|Flow|Propagate context;Collect spans;Inspect trace
Mimir|Store Prometheus metrics across multiple tenants. Capacity planning must account for retention.|Analytics|Separate tenants;Ingest samples;Review retention
OpenTelemetry|Instrument requests with vendor-neutral traces and metrics. Control collection overhead and data exposure.|Flow|Add spans;Filter attributes;Export telemetry
Sentry|Group application errors with release context. Remove sensitive values before sending diagnostics.|Desk|Capture exception;Group reports;Verify fix
WebGL|Render accelerated graphics in the browser. Always provide a path for devices without a graphics context.|Chain|Create context;Draw geometry;Test fallback
GLSL|Compute surface shading and visual effects on the GPU. Precision and performance vary by device.|Chain|Define uniforms;Compile shader;Inspect output
Motion|Animate interface state and layout changes. Respect reduced motion and keyboard focus.|Mobile|Define states;Animate changes;Test reduced motion
GSAP|Coordinate complex animation timelines. Dispose of timelines when views are removed.|Flow|Sequence transitions;Synchronize timing;Clean up
Blockchain|Inspect shared transaction history and network events. Public records can expose sensitive information.|Chain|Read block;Inspect event;Check confirmation
Solidity|Describe contract interfaces and on-chain behavior. Production contracts need independent security review.|Chain|Inspect interface;Simulate calls;Check events
OpenAI|Integrate model-assisted text workflows with human review. Outputs can be inaccurate and usage is metered.|Desk|Minimize inputs;Draft response;Review output
Gemini|Process multimodal inputs for supervised workflows. Review privacy, costs and output quality before use.|Flow|Prepare inputs;Request extraction;Validate results
MCP|Expose bounded tools and resources to model clients. Authorization must be enforced for every operation.|Flow|Describe tools;Check permissions;Review results`);
export const labs =
  "Commerce Reserve ERP CRM Property Analytics Flow Mobile Chain Dine Logistics Desk".split(
    " ",
  );
export const labUrl = (lab: string) => "/labs/cybit-" + lab.toLowerCase();
export const work = labs.map((name) => ({
  name: "CYBIT " + name,
  slug: "cybit-" + name.toLowerCase(),
  lab: name,
  summary:
    services.find((s) => s.lab === name)?.summary ??
    "Explore this workflow with fictional data.",
  steps: solutions.find((s) => s.lab === name)?.steps ?? [
    "Browse",
    "Inspect",
    "Explore",
  ],
}));
export const catalogues = {
  services,
  solutions,
  industries,
  technologies,
  work,
};
export const sections: Record<string, string> = {
  services: "Services",
  solutions: "Solutions",
  industries: "Industries",
  technologies: "Technologies",
  work: "Concept work",
  about: "About CYBIT",
  team: "Our founder",
  process: "How we work",
  "engagement-models": "Engagement models",
  pricing: "Indicative pricing",
  "project-estimator": "Project estimator",
  "solution-finder": "Solution finder",
  "digital-assessment": "Digital maturity assessment",
  insights: "Insights",
  faq: "Frequently asked questions",
  search: "Search CYBIT",
  status: "Service status",
  "privacy-policy": "Privacy notice",
  "terms-of-service": "Terms of service",
  "cookie-policy": "Cookie notice",
  legal: "Legal information",
};
export const faq = [
  [
    "Can you work on an existing system?",
    "Yes. Start with the issue, the impact and steps to reproduce it. Please leave out passwords and private customer data.",
  ],
  [
    "What does a project cost?",
    "A one-page site starts at an indicative $300. Scope, integrations and maintenance affect the final proposal.",
  ],
  [
    "How do we get started?",
    "Send a brief describing the problem, who uses the software and your target timeline. We’ll review scope together before work starts.",
  ],
  [
    "Can you support the product after launch?",
    "Support can cover monitoring, updates and repairs. We agree coverage and response expectations in writing.",
  ],
];
export const stages = [
  [
    "Discover",
    "Bring a real example of the problem. We map the user journey and constraints.",
  ],
  [
    "Define",
    "Agree priorities, acceptance criteria and scope in a written brief.",
  ],
  ["Design", "Review flows and prototypes with the people who will use them."],
  [
    "Engineer",
    "Build in increments and demonstrate working software for feedback.",
  ],
  ["Validate", "Test critical paths together against the agreed criteria."],
  ["Launch", "Approve the release plan, backups and handover before cutover."],
  [
    "Evolve",
    "Use feedback and measured performance to prioritize improvements.",
  ],
];
export const pricing: [string, number][] = [
  ["One-page website", 300],
  ["Small business website", 500],
  ["Professional website", 700],
  ["Corporate website", 1000],
  ["Shopify", 500],
  ["WordPress", 400],
  ["Custom commerce", 1000],
];
