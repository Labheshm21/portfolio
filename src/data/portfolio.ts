export const profile = {
  name: 'Labhesh Mahajan',
  email: 'labheshmahajan01@gmail.com',
  github: 'https://github.com/Labheshm21',
  linkedin: 'https://www.linkedin.com/in/labheshmahajan/',
  resume: '/Labhesh-Mahajan-Resume.pdf',
};

export interface CaseStudy {
  id: string;
  name: string;
  category: 'Project' | 'Professional';
  discipline: string;
  summary: string;
  metric: string;
  metricLabel: string;
  stack: string[];
  flow: string[];
  problem: string;
  implementation: string;
  decisions: string;
  tradeoffs: string;
  outcomes: string[];
  source?: string;
  website?: string;
  demo?: string;
  recognition?: string[];
}

export const caseStudies: CaseStudy[] = [
  {
    id: 'carecall', name: 'CareCall AI', category: 'Project', discipline: 'VOICE AI / API ENGINEERING',
    summary: 'Turning a conversation into a completed appointment. A voice agent that books, cancels, and checks availability.',
    metric: '3', metricLabel: 'end-to-end appointment workflows',
    stack: ['Python', 'Vapi', 'FastAPI', 'SQLAlchemy', 'SQLite'],
    flow: ['Voice request', 'Vapi tool call', 'FastAPI', 'Appointment DB'],
    problem: 'Connect natural-language appointment requests to dependable, persistent scheduling operations across booking, cancellation, and availability lookup.',
    implementation: 'Built an LLM voice appointment agent using Vapi tool calls, FastAPI endpoints, and a SQLAlchemy/SQLite backend. Validated five typed data contracts and three REST endpoints.',
    decisions: 'Kept spoken intent, API validation, and database operations as distinct parts of the workflow. Typed contracts define how a tool request becomes a backend operation.',
    tradeoffs: 'Routing, request schemas, date handling, and database matching each introduced integration failures. Debugging live webhook traces made these failures visible. SQLite keeps persistence straightforward for this project; it is not evidence of a high-concurrency deployment.',
    outcomes: ['Three workflows: booking, cancellation, and availability lookup.', 'Five typed data contracts and three REST endpoints validated.', 'Resolved integration failures across four areas of the voice-to-database workflow.'],
    source: 'https://github.com/Labheshm21/healthcare_voice', demo: 'https://youtu.be/QhTO2faiuPQ',
  },
  {
    id: 'twinly', name: 'Twinly for Windows', category: 'Project', discipline: 'DESKTOP AGENTS / OPEN SOURCE',
    summary: 'An AI assistant with real-world tools. Contributions spanning Notion CRM automation, phone calls, and failure diagnostics.',
    metric: 'Email → CRM', metricLabel: 'automated contact extraction and synchronization',
    stack: ['C#', '.NET', 'Electron', 'React', 'xUnit'],
    flow: ['Email', 'Agent tools', 'Policy checks', 'Notion CRM'],
    problem: 'Enable a desktop AI assistant to act across external services, including contact management and phone calls, with clear controls and diagnosable failures.',
    implementation: 'Automated email-to-CRM contact extraction and synchronization with a Notion CRM agent. Implemented authentication, policy controls, tool schemas, and xUnit tests. Added Google Voice call loops and phone-gateway integration in C#/.NET.',
    decisions: 'Used explicit tool schemas and policy controls for external actions. Structured logging supports diagnosis of call failures, while xUnit tests cover the integration work.',
    tradeoffs: 'External services add authentication requirements and multiple failure boundaries. The work combines action controls with diagnostics; no success-rate or latency benchmark is claimed for these contributions.',
    outcomes: ['Contact extraction and synchronization with Notion CRM.', 'Phone-call controls, Google Voice integration, and structured failure logging.', 'Authentication, policy controls, tool schemas, and xUnit tests implemented.'],
    source: 'https://github.com/OjasMishra32/WindowsTwinly', website: 'https://www.twinly.tech/',
    recognition: ['Z Fellows · September 2026 cohort', 'Ranked in the top 10% of YC applicants'],
  },
  {
    id: 'incidentpilot', name: 'IncidentPilot', category: 'Project', discipline: 'SRE / HUMAN-IN-THE-LOOP AI',
    summary: 'From scattered operational signals to a controlled response. Incident context and human-approved rollback in one workflow.',
    metric: '6', metricLabel: 'sources of operational context',
    stack: ['Next.js', 'TypeScript', 'MCP', 'REST APIs'],
    flow: ['Operational signals', 'MCP context', 'Human approval', 'Rollback'],
    problem: 'Correlate alerts, logs, metrics, deployments, runbooks, and customer impact so an incident-response workflow can connect a failure to a recent deployment.',
    implementation: 'Built an SRE platform using Next.js, TypeScript, MCP, and REST APIs. Implemented deployment validation, rollback tooling, recovery monitoring, and post-incident reporting.',
    decisions: 'Kept a human approval step before rollback. Connected operational context to recent deployments instead of treating each alert as an isolated signal.',
    tradeoffs: 'Human review adds a deliberate control point before a consequential action. The four-minute mitigation figure is a target demonstrated in a reproducible simulation, not a measured production incident result.',
    outcomes: ['Six operational sources brought into one incident context.', 'A faulty deployment identified in a reproducible simulation.', 'Human-approved rollback workflow designed around a four-minute mitigation target.'],
    source: 'https://github.com/Labheshm21/IncidentPiolt',
  },
  {
    id: 'sqe', name: 'Production AI agents', category: 'Professional', discipline: 'SQE.IO / APPLIED AI',
    summary: 'Reusable agent infrastructure for internal business workflows, with retrieval and evaluation built into the engineering process.',
    metric: '+29%', metricLabel: 'agent task completion',
    stack: ['Python', 'LangChain', 'FastAPI', 'RAG', 'FAISS'],
    flow: ['Workflow request', 'Agent + tools', 'RAG / FAISS', 'Evaluation'],
    problem: 'Automate internal workflows with agents that complete multi-step tasks while keeping responses grounded in relevant information.',
    implementation: 'Built production Python and LangChain agents using multi-step reasoning, prompt orchestration, and tool-driven actions. Created a reusable FastAPI platform with shared service patterns and REST APIs for additional agents.',
    decisions: 'Standardized agent development around reusable APIs. Evaluated task completion and response groundedness, using RAG and FAISS to improve the quality of agent responses.',
    tradeoffs: 'A completed workflow and a grounded response are different measures of quality. Evaluating both helps avoid optimizing for plausible responses that do not finish the task. The challenge is to improve task execution and response quality together.',
    outcomes: ['29% increase in agent task completion.', '36% reduction in unsupported responses.', 'Reusable FastAPI services and APIs for additional agents.'],
  },
  {
    id: 're', name: 'Financial data infrastructure', category: 'Professional', discipline: 'RE PROTOCOL / BACKEND SYSTEMS',
    summary: 'Making fragmented financial data usable for AI-assisted risk analysis across more than $90 million in tracked assets.',
    metric: '$90M+', metricLabel: 'in tracked assets supported by the data pipelines',
    stack: ['GraphQL', 'Data pipelines', 'Reconciliation', 'GitHub Actions'],
    flow: ['APIs + services', 'Normalize', 'Reconcile', 'Risk analysis'],
    problem: 'Bring data from GraphQL APIs and external services into asset-processing systems with consistent inputs for AI-assisted risk analysis.',
    implementation: 'Built ingestion pipelines, normalization, reconciliation, and time-series reconstruction. Automated testing and application delivery through GitHub Actions CI/CD.',
    decisions: 'Addressed data consistency before downstream analysis. Reconciliation and time-series reconstruction made information from different sources more coherent.',
    tradeoffs: 'The engineering challenge was consistency across external sources, not simply fetching data. Normalization and reconciliation add processing work, but support more reliable analysis. The asset figure describes tracked assets, not assets personally managed.',
    outcomes: ['30% improvement in input-data consistency.', 'Pipelines supporting $90M+ in tracked assets.', '50% reduction in deployment overhead through automated testing and delivery.'],
  },
  {
    id: 'closetmate', name: 'Computer vision that fits', category: 'Professional', discipline: 'CLOSET MATE / COMPUTER VISION',
    summary: 'A virtual try-on prototype with better image-processing performance and lower inference latency, built with a team of three.',
    metric: '−28%', metricLabel: 'P95 inference latency',
    stack: ['OpenCV', 'Pose estimation', 'AWS Lambda', 'RDS', 'S3', 'CloudWatch'],
    flow: ['User image', 'Pose + segments', 'Garment overlay', 'Try-on result'],
    problem: 'Align garments with user images across different clothing styles while keeping the image-processing and inference workflow responsive.',
    implementation: 'Built an AI virtual try-on prototype using OpenCV, pose estimation, and garment segmentation. Optimized background removal, landmark detection, resizing, and garment overlays using an AWS Lambda, RDS, S3, and CloudWatch stack.',
    decisions: 'Worked across image-processing stages and cloud inference, rather than treating response time as a model-only issue. Led three developers through implementation.',
    tradeoffs: 'Alignment quality and processing speed both matter to a try-on experience. The documented 62% alignment accuracy is a prototype result across 96+ clothing styles, not a claim of photorealistic fit or production-level visual accuracy.',
    outcomes: ['62% alignment accuracy across 96+ clothing styles.', '35% less image-processing time across 2,000+ user images.', '28% lower P95 inference latency while leading three developers.'],
  },
  {
    id: 'venturly', name: 'Venturly', category: 'Professional', discipline: 'FOUNDER & LEAD ENGINEER / 0 → 1',
    summary: 'A milestone-based startup funding platform, taken from idea to pilot onboarding and cloud deployment.',
    metric: '10', metricLabel: 'startup teams in pilot onboarding',
    stack: ['React', 'Node.js', 'Go', 'PostgreSQL', 'AWS'],
    flow: ['Funding milestone', 'Application API', 'Transaction model', 'Audit trail'],
    problem: 'Build structured investment workflows that connect startup milestones to traceable funding flows and disbursements.',
    implementation: 'Launched the platform using React, Node.js, and Go. Built escrow-style PostgreSQL transaction models and deployed services to AWS through automated CI/CD.',
    decisions: 'Used milestone-based funding and auditable transaction models. Validated product feasibility through pilot onboarding and investor demonstrations with early-stage startup teams.',
    tradeoffs: 'A funding workflow needs traceability as well as responsive APIs. Building from zero also meant balancing platform implementation with product validation through pilot teams. The pilots tested feasibility; they did not establish product-market fit.',
    outcomes: ['Product feasibility validated with 10 early-stage startup teams.', 'Sub-150 ms API latency reported for deployed services.', '$5,000 WPI I3 Lab grant and a $500 Best Prototype & Poster prize.'],
  },
];

export const experiences = [
  { company: 'SQE.io', role: 'Software Engineer Intern', period: 'Oct 2025 – Jul 2026', location: 'San Francisco, CA', caseId: 'sqe', summary: 'Production AI agents, a reusable FastAPI platform, and evaluations for task success and grounded responses.', outcome: '+29% task completion · −36% unsupported responses' },
  { company: 'Cover Re · Re Protocol', role: 'Software Engineer Intern', period: 'Dec 2025 – Mar 2026', location: 'San Francisco, CA', caseId: 're', summary: 'Financial data ingestion and reconciliation for AI-assisted risk analysis, with automated testing and delivery.', outcome: '$90M+ tracked assets · +30% data consistency' },
  { company: 'Closet Mate', role: 'Software Engineer Intern', period: 'Jun 2025 – Dec 2025', location: 'Worcester, MA', caseId: 'closetmate', summary: 'Computer vision, image-processing optimization, and AWS inference performance while leading three developers.', outcome: '−28% P95 inference latency · −35% processing time' },
  { company: 'Venturly', role: 'Founder & Lead Engineer', period: 'Mar 2025 – Dec 2025', location: 'Worcester, MA', caseId: 'venturly', summary: 'Took a milestone-based funding platform from concept to pilot onboarding, with traceable transactions and AWS deployment.', outcome: '10 pilot startup teams · $5,000 grant' },
];

export const awards = [
  ['01', '1st place', 'RAG the City', 'RAG architecture & technical innovation · Red Hat / Open Accelerator · 2026'],
  ['02', '$5,000', 'WPI I3 Lab grant', 'Secured for Venturly · 2025'],
  ['03', 'Best prototype', 'WPI I3 Lab', 'Prototype & poster presentation · $500 prize · 2025'],
  ['04', '3rd place', 'Colibre Hackathon', 'Worcester Polytechnic Institute · 2024'],
  ['05', '2nd place', 'National-Level Ideathon', 'GSsoc · 2021'],
];

export const skillGroups = [
  ['AI & agents', ['LangChain', 'LangGraph', 'RAG', 'FAISS', 'MCP', 'OpenAI SDK', 'Gemini SDK', 'Agent evaluation', 'Agent observability']],
  ['Languages', ['Python', 'TypeScript', 'JavaScript', 'C#', 'Java', 'Go', 'SQL']],
  ['Application systems', ['FastAPI', 'React', 'React Native', 'Next.js', 'Node.js', '.NET', 'Electron', 'Spring Boot', 'REST', 'GraphQL', 'WebSockets']],
  ['Data & infrastructure', ['AWS', 'Docker', 'GitHub Actions', 'PostgreSQL', 'MySQL', 'MongoDB', 'Redis', 'DynamoDB', 'ChromaDB', 'xUnit']],
] as const;

export const notes = [
  { id: 'agent-quality', category: 'AGENT ENGINEERING', title: 'A response is not a completed task.', summary: 'Why task completion and groundedness belong in the same evaluation loop.', caseId: 'sqe',
    paragraphs: ['An agent can produce a fluent response and still fail to do what the user asked. Task completion and response groundedness answer different questions: did the workflow finish, and was the response supported by the available information?', 'At SQE.io, the work combined Python and LangChain agents, a reusable FastAPI platform, and RAG with FAISS. Evaluation tracked both task completion and groundedness. The documented outcomes were a 29% increase in completion and 36% fewer unsupported responses.', 'A practical evaluation approach is to inspect the final workflow state alongside the response. A tool invocation alone does not establish that the intended action succeeded. Keep the evidence for each metric separate so improvements remain interpretable.'] },
  { id: 'voice-boundaries', category: 'API DESIGN', title: 'The hard part starts after the tool call.', summary: 'Following a voice request across schemas, dates, and database operations.', caseId: 'carecall',
    paragraphs: ['Voice-agent reliability depends on more than interpreting a sentence. A spoken request has to cross a tool interface, match an API schema, represent dates consistently, and select the right database record.', 'CareCall AI connects Vapi tool calls to FastAPI and SQLAlchemy/SQLite. The implementation validated five typed contracts and three REST endpoints. Webhook traces exposed failures in routing, schemas, date handling, and database matching.', 'For this kind of integration, investigate each boundary separately. Confirm the selected tool, inspect the request payload, and check the resulting persistent state. These are useful diagnostic steps even when the conversational response sounds correct.'] },
  { id: 'rollback-control', category: 'SYSTEM RELIABILITY', title: 'Keep a human in the rollback loop.', summary: 'Connecting incident context to action without removing the approval boundary.', caseId: 'incidentpilot',
    paragraphs: ['An incident-response assistant needs enough context to connect symptoms to a likely change. Alerts, logs, metrics, deployments, runbooks, and customer impact each contribute a different part of that picture.', 'IncidentPilot correlates those six sources through an MCP-enabled workflow and links failures to recent deployments. Rollback is deliberately gated by human approval, with deployment validation and recovery monitoring around the action.', 'The four-minute mitigation target belongs to a reproducible simulation. It should not be confused with a measured production recovery time. Keeping the target and the evidence distinct makes the design easier to evaluate and its limits easier to understand.'] },
];
