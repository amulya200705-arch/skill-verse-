/* ==========================================================================
   SkillVerse – Core Application Logic (skillverse.js)
   Features: SPA Navigation, LocalStorage Persistence, 12-Question Discovery
   Quiz, 6 Skill Assessments, 12 Careers, Interactive Roadmaps, Resource Hub,
   Project Generator, Gamification Badges, Smart Recommendations & Global Search
   ========================================================================== */

"use strict";

// ==========================================================================
// 1. MASTER DATASETS (Careers, Quiz, Skill Tests, Resources, Projects, Badges)
// ==========================================================================

const CAREERS_DATA = [
  {
    id: "fullstack",
    title: "Full Stack Developer",
    domain: "development",
    icon: "fa-layer-group",
    shortDesc: "Build complete end-to-end web applications covering responsive user interfaces, APIs, and databases.",
    techSkills: ["HTML5 & CSS3", "JavaScript (ES6+)", "React / Next.js", "Node.js & Express", "SQL & MongoDB", "Git & REST APIs"],
    softSkills: ["Problem Solving", "System Thinking", "Time Management", "Team Collaboration"],
    tools: ["VS Code", "GitHub", "Postman", "Docker", "PostgreSQL", "Vercel"],
    responsibilities: [
      "Design and develop responsive frontend components and interactive workflows.",
      "Architect secure RESTful/GraphQL backend services and database schemas.",
      "Integrate third-party APIs, authentication, and automated testing.",
      "Deploy, monitor, and optimize full-stack production web applications."
    ],
    futureScope: "High demand across startups, SaaS companies, and enterprise digital teams with strong progression toward Tech Lead or Solutions Architect.",
    roadmap: [
      { title: "Stage 1: HTML5 and Modern CSS3", desc: "Master semantic markup, Flexbox, CSS Grid, responsive layouts, and accessibility." },
      { title: "Stage 2: Core JavaScript (ES6+)", desc: "Learn DOM manipulation, async/await, Fetch API, closures, and modular JS." },
      { title: "Stage 3: Git and GitHub Workflows", desc: "Practice version control, branching, pull requests, and collaborative code reviews." },
      { title: "Stage 4: Frontend Framework Development", desc: "Build component-driven SPAs with state management and client-side routing." },
      { title: "Stage 5: Backend Development & APIs", desc: "Create server-side logic, authentication (JWT), and REST APIs using Node.js/Express." },
      { title: "Stage 6: Database Management", desc: "Design relational (PostgreSQL/MySQL) and NoSQL (MongoDB) schemas and queries." },
      { title: "Stage 7: Build Real-World Full-Stack Projects", desc: "Ship 2–3 deployed capstone apps with authentication, CRUD, and cloud hosting." },
      { title: "Stage 8: Portfolio & Placement Preparation", desc: "Practice DSA fundamentals, system design basics, and mock technical interviews." }
    ]
  },
  {
    id: "frontend",
    title: "Frontend Developer",
    domain: "development",
    icon: "fa-code",
    shortDesc: "Craft fast, accessible, and visually engaging user interfaces for modern web applications.",
    techSkills: ["HTML5", "CSS3 / Tailwind", "JavaScript / TypeScript", "React / Vue", "Web Accessibility (WCAG)", "Performance Optimization"],
    softSkills: ["Attention to Detail", "Visual Empathy", "Cross-Team Communication", "Curiosity"],
    tools: ["VS Code", "Chrome DevTools", "Figma", "Vite", "Git", "Lighthouse"],
    responsibilities: [
      "Translate UI/UX wireframes into pixel-accurate, responsive web interfaces.",
      "Optimize bundle sizes, Core Web Vitals, and cross-browser compatibility.",
      "Build reusable component libraries and interactive state flows.",
      "Ensure keyboard accessibility and screen-reader friendliness."
    ],
    futureScope: "Continuous demand as web apps become richer; clear growth into Senior UI Engineer, Design Systems Lead, or Full Stack Developer.",
    roadmap: [
      { title: "Stage 1: Semantic HTML & Accessibility", desc: "Structure accessible documents using ARIA roles and semantic tags." },
      { title: "Stage 2: Advanced CSS & Responsive Systems", desc: "Master Grid, Flexbox, animations, CSS variables, and mobile-first design." },
      { title: "Stage 3: Deep JavaScript & Browser APIs", desc: "Understand event loop, closures, LocalStorage, and Fetch API." },
      { title: "Stage 4: TypeScript & Modern Tooling", desc: "Add static typing and learn Vite, npm, and linting workflows." },
      { title: "Stage 5: Modern UI Framework Mastery", desc: "Build scalable component architectures, hooks, and routing." },
      { title: "Stage 6: Web Performance & Testing", desc: "Audit Core Web Vitals and write unit/integration component tests." }
    ]
  },
  {
    id: "backend",
    title: "Backend Developer",
    domain: "development",
    icon: "fa-server",
    shortDesc: "Engineer scalable server architectures, databases, security layers, and high-throughput APIs.",
    techSkills: ["Node.js / Python / Java", "SQL & NoSQL Databases", "REST & GraphQL APIs", "Authentication & Security", "Caching (Redis)", "Linux & Networking"],
    softSkills: ["Logical Reasoning", "Analytical Rigor", "Reliability", "Documentation"],
    tools: ["Postman", "PostgreSQL", "Docker", "Redis", "Git", "AWS / Linux CLI"],
    responsibilities: [
      "Design resilient server-side APIs and microservices.",
      "Model efficient database tables, indexes, and transaction workflows.",
      "Implement role-based access control, encryption, and rate limiting.",
      "Debug latency bottlenecks and ensure high system uptime."
    ],
    futureScope: "Essential backbone of every digital platform with lucrative paths into Distributed Systems and Principal Engineering.",
    roadmap: [
      { title: "Stage 1: Programming Language Mastery", desc: "Gain fluency in Python, Java, Go, or Node.js for server scripting." },
      { title: "Stage 2: HTTP, Networking & Linux Basics", desc: "Understand DNS, HTTP methods, status codes, SSH, and terminal commands." },
      { title: "Stage 3: Relational & NoSQL Databases", desc: "Master SQL joins, indexing, normalization, and MongoDB document modeling." },
      { title: "Stage 4: RESTful API Design & Auth", desc: "Build clean endpoints with JWT, OAuth2, validation, and error handling." },
      { title: "Stage 5: Caching, Queues & Containers", desc: "Implement Redis caching, background workers, and Docker containers." },
      { title: "Stage 6: Cloud Deployment & Monitoring", desc: "Deploy APIs to cloud VMs/containers with logging and automated CI/CD." }
    ]
  },
  {
    id: "uiux",
    title: "UI/UX Designer",
    domain: "design-product",
    icon: "fa-pen-nib",
    shortDesc: "Research user needs and design intuitive, aesthetically refined digital product experiences.",
    techSkills: ["Wireframing & Prototyping", "Design Systems", "User Research & Personas", "Usability Testing", "Typography & Color Theory", "Interaction Design"],
    softSkills: ["User Empathy", "Visual Storytelling", "Active Listening", "Constructive Critique"],
    tools: ["Figma", "FigJam", "Adobe XD", "Maze", "Notion", "Miro"],
    responsibilities: [
      "Conduct user interviews, competitive audits, and journey mapping.",
      "Create low-fidelity wireframes and interactive high-fidelity Figma prototypes.",
      "Maintain scalable design tokens, typography scales, and component kits.",
      "Run usability tests and iterate designs based on user feedback."
    ],
    futureScope: "Rapidly expanding across product startups and consultancies as user experience becomes a primary competitive advantage.",
    roadmap: [
      { title: "Stage 1: Design Fundamentals & Visual Hierarchy", desc: "Study layout grids, typography, contrast, spacing, and color psychology." },
      { title: "Stage 2: UX Research & Information Architecture", desc: "Learn user personas, empathy maps, user flows, and card sorting." },
      { title: "Stage 3: Wireframing & Prototyping in Figma", desc: "Master auto-layout, components, variants, and interactive transitions." },
      { title: "Stage 4: Design Systems & Accessibility", desc: "Build reusable UI kits adhering to WCAG contrast and touch-target rules." },
      { title: "Stage 5: Usability Testing & Iteration", desc: "Conduct moderated/unmoderated user tests and synthesize insights." },
      { title: "Stage 6: UX Case Study Portfolio", desc: "Publish 3 end-to-end case studies showcasing problem-to-solution thinking." }
    ]
  },
  {
    id: "data-analyst",
    title: "Data Analyst",
    domain: "data-ai",
    icon: "fa-chart-pie",
    shortDesc: "Transform raw business datasets into actionable insights, dashboards, and strategic reports.",
    techSkills: ["SQL Querying", "Excel / Spreadsheets", "Python (Pandas/NumPy)", "Data Visualization", "Statistical Analysis", "Data Cleaning"],
    softSkills: ["Business Acumen", "Clear Storytelling", "Critical Thinking", "Attention to Accuracy"],
    tools: ["SQL", "Power BI", "Tableau", "Microsoft Excel", "Python", "Jupyter Notebook"],
    responsibilities: [
      "Extract, clean, and validate structured data from multiple sources.",
      "Identify trends, anomalies, and KPI drivers through exploratory analysis.",
      "Build interactive executive dashboards in Power BI or Tableau.",
      "Present clear data-backed recommendations to non-technical stakeholders."
    ],
    futureScope: "Every industry—finance, healthcare, e-commerce, edtech—relies on data analysts for daily decision-making.",
    roadmap: [
      { title: "Stage 1: Advanced Excel & Data Literacy", desc: "Master pivot tables, XLOOKUP, data cleaning, and descriptive statistics." },
      { title: "Stage 2: SQL for Data Analysis", desc: "Write complex joins, CTEs, window functions, and aggregations." },
      { title: "Stage 3: Python for Data Wrangling", desc: "Use Pandas, NumPy, and Matplotlib to automate data cleaning and EDA." },
      { title: "Stage 4: BI Dashboards (Power BI / Tableau)", desc: "Design interactive visual reports with DAX/calculated fields." },
      { title: "Stage 5: Statistics & A/B Testing", desc: "Understand distributions, correlation, hypothesis testing, and KPI framing." },
      { title: "Stage 6: End-to-End Analytics Portfolio", desc: "Publish domain case studies (e.g., Retail Sales, Customer Churn)." }
    ]
  },
  {
    id: "data-scientist",
    title: "Data Scientist",
    domain: "data-ai",
    icon: "fa-microscope",
    shortDesc: "Build predictive models, statistical experiments, and machine learning pipelines to solve complex problems.",
    techSkills: ["Python & R", "Machine Learning", "Probability & Statistics", "Feature Engineering", "SQL & Big Data", "Model Evaluation"],
    softSkills: ["Scientific Mindset", "Hypothesis Framing", "Executive Communication", "Persistence"],
    tools: ["Python", "Scikit-learn", "Jupyter", "Pandas", "SQL", "MLflow"],
    responsibilities: [
      "Formulate business challenges as measurable predictive or classification tasks.",
      "Engineer meaningful features and train supervised/unsupervised ML models.",
      "Validate models rigorously to prevent overfitting and bias.",
      "Collaborate with engineering teams to deploy scoring pipelines."
    ],
    futureScope: "Strong long-term demand in fintech, healthcare analytics, logistics optimization, and recommendation systems.",
    roadmap: [
      { title: "Stage 1: Python & Scientific Stack", desc: "Master Python, NumPy, Pandas, and data visualization libraries." },
      { title: "Stage 2: Mathematics & Applied Statistics", desc: "Build strong foundations in linear algebra, calculus, and probability." },
      { title: "Stage 3: SQL & Data Engineering Basics", desc: "Query large datasets and build clean preprocessing pipelines." },
      { title: "Stage 4: Supervised & Unsupervised ML", desc: "Master regression, trees, ensembles, clustering, and Scikit-learn." },
      { title: "Stage 5: Feature Engineering & Validation", desc: "Learn cross-validation, hyperparameter tuning, and ROC/F1 metrics." },
      { title: "Stage 6: Capstone Predictive Modeling", desc: "Deploy an end-to-end prediction service with explainable insights." }
    ]
  },
  {
    id: "ai-engineer",
    title: "Artificial Intelligence Engineer",
    domain: "data-ai",
    icon: "fa-brain",
    shortDesc: "Design, fine-tune, and deploy deep learning, NLP, computer vision, and generative AI applications.",
    techSkills: ["Python", "Deep Learning (PyTorch)", "NLP & LLMs", "RAG & Vector Databases", "Model Deployment", "API Integration"],
    softSkills: ["Rapid Learning", "Ethical Judgment", "Systems Engineering", "Research Synthesis"],
    tools: ["PyTorch", "Hugging Face", "LangChain", "FastAPI", "Docker", "CUDA / Cloud GPUs"],
    responsibilities: [
      "Build intelligent applications powered by neural networks and foundation models.",
      "Implement Retrieval-Augmented Generation (RAG) and semantic search pipelines.",
      "Optimize model inference latency, cost, and accuracy.",
      "Evaluate AI outputs for safety, hallucination reduction, and reliability."
    ],
    futureScope: "One of the fastest-growing engineering specializations globally across enterprise automation and consumer apps.",
    roadmap: [
      { title: "Stage 1: Python & Software Engineering Foundations", desc: "Write clean, modular Python with Git, APIs, and virtual environments." },
      { title: "Stage 2: Machine Learning & Neural Networks", desc: "Understand gradient descent, backpropagation, and PyTorch tensors." },
      { title: "Stage 3: Deep Learning Specializations", desc: "Explore CNNs for vision and Transformers for natural language." },
      { title: "Stage 4: LLMs, Prompting & RAG Systems", desc: "Build embeddings pipelines, vector search, and grounded LLM workflows." },
      { title: "Stage 5: Model Serving & MLOps", desc: "Wrap models in FastAPI microservices and containerize with Docker." },
      { title: "Stage 6: Production AI Portfolio", desc: "Ship domain-focused AI assistants or multimodal classification apps." }
    ]
  },
  {
    id: "cybersecurity",
    title: "Cybersecurity Analyst",
    domain: "infra-security",
    icon: "fa-shield-halved",
    shortDesc: "Protect networks, cloud infrastructure, and applications against cyber threats and vulnerabilities.",
    techSkills: ["Network Security", "Linux Administration", "Vulnerability Assessment", "SIEM & Log Analysis", "Web App Security (OWASP)", "Incident Response"],
    softSkills: ["Ethical Integrity", "Calm Under Pressure", "Investigative Mindset", "Clear Reporting"],
    tools: ["Wireshark", "Nmap", "Burp Suite", "Kali Linux", "Splunk", "Metasploit"],
    responsibilities: [
      "Monitor security alerts, network traffic, and system logs for anomalies.",
      "Conduct vulnerability scans and web application penetration assessments.",
      "Respond to security incidents and document root-cause remediation.",
      "Enforce least-privilege access policies and security awareness."
    ],
    futureScope: "Critical shortage of skilled defenders worldwide ensures resilient career stability across banking, defense, and cloud firms.",
    roadmap: [
      { title: "Stage 1: Computer Networks & Protocols", desc: "Master TCP/IP, OSI model, DNS, HTTP/HTTPS, VPNs, and firewalls." },
      { title: "Stage 2: Operating Systems & Linux Security", desc: "Learn Linux CLI, permissions, processes, and Windows Active Directory." },
      { title: "Stage 3: Core Security & Cryptography", desc: "Understand hashing, TLS, PKI, IAM, and threat modeling." },
      { title: "Stage 4: Web Security & OWASP Top 10", desc: "Practice identifying XSS, SQLi, CSRF, and broken authentication safely." },
      { title: "Stage 5: Defensive Monitoring & SIEM", desc: "Analyze packet captures with Wireshark and logs in SIEM tools." },
      { title: "Stage 6: Capture-The-Flag (CTF) & Certifications", desc: "Build lab writeups on TryHackMe/Hack The Box and prep for Security+." }
    ]
  },
  {
    id: "cloud-engineer",
    title: "Cloud Engineer",
    domain: "infra-security",
    icon: "fa-cloud",
    shortDesc: "Architect, automate, and manage scalable cloud infrastructure and CI/CD delivery pipelines.",
    techSkills: ["AWS / Azure / GCP", "Linux & Bash Scripting", "Docker & Kubernetes", "Infrastructure as Code (Terraform)", "CI/CD Pipelines", "Cloud Networking"],
    softSkills: ["Automation Mindset", "Cross-Functional Teamwork", "Ownership", "Structured Troubleshooting"],
    tools: ["AWS", "Docker", "Kubernetes", "Terraform", "GitHub Actions", "Prometheus"],
    responsibilities: [
      "Provision and manage secure cloud compute, storage, and VPC networks.",
      "Automate application build, test, and deployment pipelines.",
      "Containerize workloads and orchestrate clusters for high availability.",
      "Optimize cloud resource utilization, backups, and disaster recovery."
    ],
    futureScope: "High compensation and strong demand as organizations modernize infrastructure onto multi-cloud environments.",
    roadmap: [
      { title: "Stage 1: Linux, Bash & Networking", desc: "Master shell scripting, systemd, SSH, subnets, and load balancers." },
      { title: "Stage 2: Core Cloud Platform (AWS/Azure)", desc: "Learn IAM, EC2/VMs, S3 storage, VPCs, and managed databases." },
      { title: "Stage 3: Containerization with Docker", desc: "Write efficient Dockerfiles and manage multi-container apps." },
      { title: "Stage 4: CI/CD Automation", desc: "Build automated test and deployment workflows with GitHub Actions." },
      { title: "Stage 5: Infrastructure as Code (Terraform)", desc: "Provision reproducible cloud environments declaratively." },
      { title: "Stage 6: Kubernetes & Observability", desc: "Orchestrate containers and configure metrics/alerting dashboards." }
    ]
  },
  {
    id: "mobile-dev",
    title: "Mobile App Developer",
    domain: "development",
    icon: "fa-mobile-screen-button",
    shortDesc: "Create smooth, responsive native and cross-platform mobile applications for Android and iOS.",
    techSkills: ["Flutter / React Native", "Kotlin / Swift", "Mobile UI Patterns", "REST API & Offline Storage", "Push Notifications", "App Store Deployment"],
    softSkills: ["Product Polish", "User-Centric Thinking", "Debugging Patience", "Adaptability"],
    tools: ["Android Studio", "Xcode", "Flutter", "React Native", "Firebase", "Postman"],
    responsibilities: [
      "Develop intuitive mobile screens with fluid navigation and gestures.",
      "Integrate device features like camera, GPS, biometrics, and local caching.",
      "Optimize battery usage, memory footprint, and offline reliability.",
      "Publish and maintain releases on Google Play Store and Apple App Store."
    ],
    futureScope: "Mobile-first consumer behavior across India and globally keeps mobile engineers in steady demand.",
    roadmap: [
      { title: "Stage 1: Programming Fundamentals (Dart / JS / Kotlin)", desc: "Master object-oriented and asynchronous programming concepts." },
      { title: "Stage 2: Mobile Layouts & Navigation", desc: "Build responsive screens, lists, tabs, and adaptive layouts." },
      { title: "Stage 3: State Management & Architecture", desc: "Organize app state cleanly across complex multi-screen flows." },
      { title: "Stage 4: APIs, Auth & Local Persistence", desc: "Connect REST backends, Firebase auth, and SQLite/Hive offline storage." },
      { title: "Stage 5: Device Hardware & Performance", desc: "Integrate maps, notifications, and profile frame rendering speed." },
      { title: "Stage 6: App Packaging & Store Release", desc: "Generate signed builds and publish a complete portfolio app." }
    ]
  },
  {
    id: "game-dev",
    title: "Game Developer",
    domain: "development",
    icon: "fa-gamepad",
    shortDesc: "Combine programming, physics, 3D math, and interactive storytelling to build playable games.",
    techSkills: ["C# / C++", "Unity / Unreal Engine", "2D & 3D Mathematics", "Game Physics & AI", "Animation & Audio", "Performance Profiling"],
    softSkills: ["Creative Imagination", "Iterative Prototyping", "Collaboration with Artists", "Resilience"],
    tools: ["Unity", "Unreal Engine", "Blender", "Visual Studio", "Git LFS", "FMOD"],
    responsibilities: [
      "Implement core gameplay mechanics, player controls, and camera systems.",
      "Program enemy AI behaviors, collision physics, and level progression.",
      "Optimize frame rates, shaders, and asset memory across target devices.",
      "Playtest mechanics continuously to refine game feel and fun."
    ],
    futureScope: "Expanding across mobile gaming, indie studios, AR/VR simulations, and interactive educational experiences.",
    roadmap: [
      { title: "Stage 1: C# or C++ Programming", desc: "Master classes, vectors, events, and object pooling." },
      { title: "Stage 2: Game Engine Basics (Unity/Godot)", desc: "Learn scenes, prefabs, physics bodies, lighting, and UI canvases." },
      { title: "Stage 3: Game Math & Physics", desc: "Apply vectors, quaternions, raycasting, and collision detection." },
      { title: "Stage 4: Gameplay Systems & Enemy AI", desc: "Build state machines, pathfinding, inventory, and save systems." },
      { title: "Stage 5: Polish, Audio & Optimization", desc: "Add particle effects, sound cues, and profile frame timing." },
      { title: "Stage 6: Ship Playable Mini-Games", desc: "Publish 2–3 complete games on itch.io to showcase mechanics." }
    ]
  },
  {
    id: "product-manager",
    title: "Product Manager",
    domain: "design-product",
    icon: "fa-chess-queen",
    shortDesc: "Define product vision, prioritize features, and align engineering, design, and business teams.",
    techSkills: ["Product Strategy", "User Story & PRD Writing", "Agile & Scrum", "Product Analytics", "Wireframing Basics", "Market & Competitor Research"],
    softSkills: ["Leadership Without Authority", "Structured Communication", "Decision Making", "Customer Empathy"],
    tools: ["Jira", "Notion", "Figma", "Mixpanel / GA4", "Miro", "Productboard"],
    responsibilities: [
      "Identify high-impact user problems through customer interviews and data.",
      "Write clear Product Requirement Documents (PRDs) and prioritize backlogs.",
      "Collaborate daily with designers and engineers during sprint execution.",
      "Measure feature adoption, retention, and business outcomes post-launch."
    ],
    futureScope: "High-visibility leadership track ideal for students who enjoy bridging technology, design, and business strategy.",
    roadmap: [
      { title: "Stage 1: Product Thinking & User Empathy", desc: "Learn how to diagnose user pain points and define value propositions." },
      { title: "Stage 2: Market Research & Competitive Teardowns", desc: "Analyze successful apps, pricing models, and user onboarding flows." },
      { title: "Stage 3: Wireframing & PRDs", desc: "Write crisp user stories, acceptance criteria, and low-fidelity flows." },
      { title: "Stage 4: Agile Execution & Prioritization", desc: "Master RICE/MoSCoW frameworks, sprint planning, and trade-offs." },
      { title: "Stage 5: Product Metrics & Experimentation", desc: "Track activation, retention, funnels, and A/B test outcomes." },
      { title: "Stage 6: Product Case Portfolio", desc: "Build product teardown decks and a 0-to-1 MVP specification." }
    ]
  }
];

// 12-Question Career Discovery Quiz (Deterministic Weighted Scoring)
const DISCOVERY_QUIZ_QUESTIONS = [
  {
    category: "Interests",
    q: "When you visit a website or mobile app, what immediately catches your attention?",
    options: [
      { text: "How smooth, colorful, and intuitive the layout and buttons feel", weights: { uiux: 4, frontend: 3, "mobile-dev": 2 } },
      { text: "How fast it loads, handles logins, and processes complex actions behind the scenes", weights: { backend: 4, fullstack: 3, "cloud-engineer": 2 } },
      { text: "How the platform recommends content or predicts what users want next", weights: { "data-scientist": 4, "ai-engineer": 4, "data-analyst": 2 } },
      { text: "Whether user data is protected and how the business monetizes the product", weights: { cybersecurity: 4, "product-manager": 3 } }
    ]
  },
  {
    category: "Problem-Solving",
    q: "Which type of challenge sounds most satisfying to solve?",
    options: [
      { text: "Building a complete working web or mobile application from scratch", weights: { fullstack: 4, "mobile-dev": 3, frontend: 2 } },
      { text: "Finding hidden patterns in a messy spreadsheet of 50,000 rows", weights: { "data-analyst": 4, "data-scientist": 3 } },
      { text: "Tracking down a system vulnerability and fortifying defenses", weights: { cybersecurity: 4, "cloud-engineer": 2, backend: 2 } },
      { text: "Designing an interactive 3D world or physics-driven gameplay mechanic", weights: { "game-dev": 5, frontend: 1 } }
    ]
  },
  {
    category: "Creativity",
    q: "How do you prefer to express your creativity?",
    options: [
      { text: "Sketching interfaces, choosing typography, and crafting user journeys", weights: { uiux: 5, frontend: 2 } },
      { text: "Inventing game worlds, interactive animations, and visual stories", weights: { "game-dev": 4, frontend: 3, uiux: 2 } },
      { text: "Designing clean system architectures and automating repetitive workflows", weights: { "cloud-engineer": 4, backend: 3, fullstack: 2 } },
      { text: "Brainstorming new product features and pitching solutions to real problems", weights: { "product-manager": 5, uiux: 2 } }
    ]
  },
  {
    category: "Technical Interests",
    q: "Which technical subject excites you the most right now?",
    options: [
      { text: "Neural networks, chatbots, computer vision, and intelligent automation", weights: { "ai-engineer": 5, "data-scientist": 3 } },
      { text: "Modern web frameworks, APIs, and full-stack software engineering", weights: { fullstack: 4, frontend: 3, backend: 3 } },
      { text: "Cloud servers, Linux terminals, containers, and ethical hacking", weights: { "cloud-engineer": 4, cybersecurity: 4 } },
      { text: "Charts, business KPIs, SQL queries, and statistical forecasting", weights: { "data-analyst": 4, "data-scientist": 3, "product-manager": 2 } }
    ]
  },
  {
    category: "Working Style",
    q: "What kind of team role do you naturally step into during college group projects?",
    options: [
      { text: "The Coordinator: defining scope, timelines, and presenting the final demo", weights: { "product-manager": 5, "data-analyst": 2 } },
      { text: "The Builder: writing the core logic, connecting databases, and fixing bugs", weights: { fullstack: 4, backend: 4, "mobile-dev": 2 } },
      { text: "The Designer: making sure the screens, slides, and user flow look polished", weights: { uiux: 4, frontend: 4 } },
      { text: "The Analyst/Tester: validating data accuracy, edge cases, and security", weights: { cybersecurity: 3, "data-analyst": 3, "data-scientist": 2 } }
    ]
  },
  {
    category: "Analytical Thinking",
    q: "How comfortable are you with mathematics, probability, and statistics?",
    options: [
      { text: "I love math and enjoy applying probability/linear algebra to models", weights: { "data-scientist": 5, "ai-engineer": 4, "game-dev": 2 } },
      { text: "I enjoy practical numbers, percentages, and business metrics", weights: { "data-analyst": 4, "product-manager": 3 } },
      { text: "I prefer logical coding and architecture over heavy statistical math", weights: { fullstack: 3, backend: 3, "cloud-engineer": 3, "mobile-dev": 3 } },
      { text: "I prefer visual aesthetics, human psychology, and qualitative feedback", weights: { uiux: 5, frontend: 2 } }
    ]
  },
  {
    category: "Communication",
    q: "Which communication task feels most natural to you?",
    options: [
      { text: "Interviewing users and aligning engineers and designers around a roadmap", weights: { "product-manager": 5, uiux: 3 } },
      { text: "Translating complex numbers into clear visual charts for decision-makers", weights: { "data-analyst": 5, "data-scientist": 2 } },
      { text: "Writing clean technical documentation and API specifications", weights: { backend: 3, "cloud-engineer": 3, cybersecurity: 3 } },
      { text: "Showing interactive prototypes or playable demos to get quick feedback", weights: { frontend: 3, "mobile-dev": 3, "game-dev": 3 } }
    ]
  },
  {
    category: "Platform Preference",
    q: "Where do you want your future work to live?",
    options: [
      { text: "In web browsers used by millions every day", weights: { frontend: 4, fullstack: 4, uiux: 2 } },
      { text: "On smartphones in people's pockets (Android & iOS)", weights: { "mobile-dev": 5, uiux: 2 } },
      { text: "In cloud data centers, security operations, and backend engines", weights: { "cloud-engineer": 4, backend: 4, cybersecurity: 3 } },
      { text: "Inside AI models, analytics engines, or interactive gaming worlds", weights: { "ai-engineer": 4, "data-scientist": 3, "game-dev": 3 } }
    ]
  },
  {
    category: "Strengths",
    q: "Pick the personal strength your friends or classmates compliment you on most:",
    options: [
      { text: "Eye for clean aesthetics, layout balance, and user-friendliness", weights: { uiux: 4, frontend: 4 } },
      { text: "Persistence when debugging tricky code until everything runs smoothly", weights: { fullstack: 3, backend: 3, "mobile-dev": 3, "game-dev": 2 } },
      { text: "Curiosity to ask 'why?' and back every argument with evidence", weights: { "data-analyst": 4, "data-scientist": 4, "product-manager": 2 } },
      { text: "Caution, thoroughness, and spotting risks others overlook", weights: { cybersecurity: 5, "cloud-engineer": 3 } }
    ]
  },
  {
    category: "Learning Style",
    q: "If given a free weekend to learn something new, what would you pick?",
    options: [
      { text: "Build and deploy a full-stack web app with authentication", weights: { fullstack: 5, backend: 2, frontend: 2 } },
      { text: "Train an AI image classifier or build a custom RAG chatbot", weights: { "ai-engineer": 5, "data-scientist": 3 } },
      { text: "Solve Capture-The-Flag (CTF) security challenges in a Linux lab", weights: { cybersecurity: 5, "cloud-engineer": 2 } },
      { text: "Redesign a popular app in Figma and conduct user usability tests", weights: { uiux: 5, "product-manager": 2 } }
    ]
  },
  {
    category: "Infrastructure vs Interface",
    q: "Which statement resonates more with how you think?",
    options: [
      { text: "The user interface IS the product—clarity and delight matter most", weights: { frontend: 4, uiux: 4, "mobile-dev": 3 } },
      { text: "Reliability, scalability, and automation behind the curtain matter most", weights: { "cloud-engineer": 5, backend: 4 } },
      { text: "Data and intelligence make products smarter over time", weights: { "data-scientist": 4, "ai-engineer": 4, "data-analyst": 3 } },
      { text: "Strategy, prioritization, and solving the right customer problem matter most", weights: { "product-manager": 5 } }
    ]
  },
  {
    category: "Career Vision",
    q: "What kind of impact do you want your future career to create?",
    options: [
      { text: "Ship consumer web/mobile products that people love using daily", weights: { fullstack: 3, "mobile-dev": 4, frontend: 3, "product-manager": 2 } },
      { text: "Pioneer next-generation intelligent systems powered by data & AI", weights: { "ai-engineer": 4, "data-scientist": 4 } },
      { text: "Keep digital infrastructure fast, resilient, and safe from cyber attacks", weights: { cybersecurity: 4, "cloud-engineer": 4 } },
      { text: "Craft memorable interactive games or human-centered design systems", weights: { "game-dev": 4, uiux: 4 } }
    ]
  }
];

// 6 Skill Assessment Tests
const SKILL_TESTS_DATA = [
  {
    id: "programming",
    title: "Programming Fundamentals",
    icon: "fa-code",
    desc: "Test your grasp of variables, control flow, arrays, functions, and time complexity.",
    improvementTip: "Practice dry-running loops and solving beginner array/string problems on LeetCode or HackerRank.",
    questions: [
      { q: "What is the time complexity of binary search on a sorted array of n elements?", opts: ["O(n)", "O(log n)", "O(n log n)", "O(1)"], ans: 1 },
      { q: "In JavaScript, what does `typeof null` evaluate to?", opts: ["'null'", "'undefined'", "'object'", "'number'"], ans: 2 },
      { q: "Which data structure follows the Last-In, First-Out (LIFO) principle?", opts: ["Queue", "Stack", "Linked List", "Hash Map"], ans: 1 },
      { q: "What is the output of `console.log(2 + '2')` in JavaScript?", opts: ["4", "'22'", "NaN", "TypeError"], ans: 1 },
      { q: "Which HTTP method is conventionally used to update an existing resource partially?", opts: ["GET", "POST", "PATCH", "DELETE"], ans: 2 }
    ]
  },
  {
    id: "logic",
    title: "Logical Reasoning",
    icon: "fa-puzzle-piece",
    desc: "Measure pattern recognition, deductive reasoning, and algorithmic sequence analysis.",
    improvementTip: "Break complex statements into truth tables and trace sequence differences step by step.",
    questions: [
      { q: "Find the next number in the sequence: 2, 6, 12, 20, 30, ?", opts: ["38", "40", "42", "44"], ans: 2 },
      { q: "If all Servers are Computers, and some Computers are Cloud Nodes, which must be true?", opts: ["All Servers are Cloud Nodes", "All Computers are Servers", "Some Computers are Servers", "No Servers are Cloud Nodes"], ans: 2 },
      { q: "A clock shows 3:15. What is the angle between the hour and minute hands?", opts: ["0°", "7.5°", "15°", "30°"], ans: 1 },
      { q: "If CODE is written as DPEF, how is DATA written?", opts: ["EBUB", "CZSZ", "EBUA", "DBUB"], ans: 0 },
      { q: "Five developers sit in a row. A is left of B, C is right of B, D is left of A. Who is in the middle?", opts: ["A", "B", "C", "D"], ans: 0 }
    ]
  },
  {
    id: "creativity",
    title: "Creativity & Design Thinking",
    icon: "fa-palette",
    desc: "Evaluate user-centered ideation, visual hierarchy, and divergent thinking skills.",
    improvementTip: "Study everyday apps and redesign one cluttered screen focusing on contrast and clarity.",
    questions: [
      { q: "What is the primary purpose of creating low-fidelity wireframes before visual styling?", opts: ["To pick brand colors", "To validate layout, hierarchy, and user flow quickly", "To write production CSS", "To finalize font licensing"], ans: 1 },
      { q: "In UI design, what does 'visual hierarchy' achieve?", opts: ["Uses as many fonts as possible", "Guides the user's eye to the most important actions first", "Hides navigation menus", "Fills all white space"], ans: 1 },
      { q: "During the 'Ideate' phase of Design Thinking, what is the best practice?", opts: ["Reject unusual ideas immediately", "Generate a wide quantity of diverse solutions before filtering", "Write the final code", "Focus only on budget cuts"], ans: 1 },
      { q: "Why is generous white space (negative space) valuable in modern interfaces?", opts: ["It reduces cognitive load and improves readability", "It forces users to scroll more", "It slows page rendering", "It replaces buttons"], ans: 0 },
      { q: "Which accessibility practice ensures text is readable for users with low vision?", opts: ["Using light grey text on white", "Maintaining strong foreground-to-background color contrast", "Removing focus outlines", "Using tiny 10px body text"], ans: 1 }
    ]
  },
  {
    id: "communication",
    title: "Professional Communication",
    icon: "fa-comments",
    desc: "Assess clarity in technical explanation, stakeholder alignment, and teamwork.",
    improvementTip: "Practice summarizing complex technical topics in 3 bullet points: Problem, Action, Outcome.",
    questions: [
      { q: "When explaining a technical delay to a non-technical stakeholder, what is best?", opts: ["Use deep server jargon", "State the impact clearly, the root cause simply, and the revised timeline", "Avoid mentioning it until launch", "Blame another teammate"], ans: 1 },
      { q: "What makes a Git commit message or code review comment effective?", opts: ["Writing 'fixed stuff'", "Explaining why the change was made clearly and constructively", "Using all caps", "Leaving it blank"], ans: 1 },
      { q: "Active listening during a user interview primarily involves:", opts: ["Interrupting to pitch your solution", "Asking open-ended questions and paraphrasing to confirm understanding", "Checking notifications", "Reading from a rigid script only"], ans: 1 },
      { q: "In a presentation, how should you structure a data insight?", opts: ["Show raw database tables only", "Lead with the key takeaway, then show supporting visual evidence", "Read every word off the slide", "Skip the conclusion"], ans: 1 },
      { q: "When disagreeing with a teammate's architecture choice, the healthiest approach is:", opts: ["Compare trade-offs objectively using project requirements", "Escalate immediately without discussing", "Refuse to review their code", "Agree silently and rewrite it later"], ans: 0 }
    ]
  },
  {
    id: "problem-solving",
    title: "Structured Problem-Solving",
    icon: "fa-lightbulb",
    desc: "Benchmark root-cause debugging, decomposition, and edge-case analysis.",
    improvementTip: "Always reproduce an issue reliably and isolate variables before attempting random fixes.",
    questions: [
      { q: "A web page suddenly stops saving user preferences after a deployment. What is step 1?", opts: ["Rewrite the entire frontend", "Reproduce the bug and inspect browser console/network errors", "Delete the database", "Change the CSS theme"], ans: 1 },
      { q: "What does 'decomposition' mean in computational problem-solving?", opts: ["Deleting old code", "Breaking a large complex problem into smaller, manageable sub-problems", "Compressing images", "Merging all files into one"], ans: 1 },
      { q: "You have 8 identical-looking coins, and 1 is slightly heavier. Using a balance scale, what is the minimum weighings needed to guarantee finding it?", opts: ["1", "2", "3", "4"], ans: 1 },
      { q: "When optimizing a slow application, where should you focus first?", opts: ["Guessing which function is slow", "Profiling to find the single biggest bottleneck", "Renaming variables", "Changing the UI font"], ans: 1 },
      { q: "Why should developers test 'edge cases' (e.g., empty input, zero, max length)?", opts: ["Because most unexpected crashes happen at boundary conditions", "Only to increase test count", "Edge cases never happen in production", "To slow down releases"], ans: 0 }
    ]
  },
  {
    id: "analytical",
    title: "Analytical Thinking",
    icon: "fa-chart-line",
    desc: "Test metric interpretation, correlation vs. causation, and data-driven judgment.",
    improvementTip: "Always check sample sizes, baseline rates, and confounding variables before drawing conclusions.",
    questions: [
      { q: "An app's daily signups rose 40%, but 7-day retention dropped by half. What does this indicate?", opts: ["The product is completely healthy", "Acquisition is working, but onboarding or core value isn't retaining users", "Servers are too fast", "Nothing needs attention"], ans: 1 },
      { q: "Ice cream sales and sunglasses sales rise together in summer. This is an example of:", opts: ["Causation", "Correlation driven by a shared seasonal factor", "Data corruption", "Negative variance"], ans: 1 },
      { q: "Which metric best represents the typical value when a dataset has extreme outliers?", opts: ["Mean (Average)", "Median", "Maximum", "Range"], ans: 1 },
      { q: "In an A/B test, why do we split users randomly into Control and Variant groups?", opts: ["To save server memory", "To eliminate selection bias and isolate the effect of the change", "To confuse users", "To avoid collecting metrics"], ans: 1 },
      { q: "If a conversion funnel has 1,000 visitors, 400 signups, and 100 purchases, what is the signup-to-purchase rate?", opts: ["10%", "25%", "40%", "4%"], ans: 1 }
    ]
  }
];

// Curated Learning Resources (Genuine External Links)
const RESOURCES_DATA = [
  {
    id: "res-1",
    title: "MDN Web Docs – Complete Web Development",
    category: "Documentation",
    careerTag: "Full Stack & Frontend",
    platform: "Mozilla MDN (External)",
    desc: "Authoritative documentation and structured tutorials for HTML5, CSS3, JavaScript, and Web APIs.",
    url: "https://developer.mozilla.org/en-US/docs/Learn"
  },
  {
    id: "res-2",
    title: "freeCodeCamp – Full Stack Curriculum",
    category: "Free Courses",
    careerTag: "Full Stack Developer",
    platform: "freeCodeCamp.org (External)",
    desc: "Interactive project-based certifications covering Responsive Web Design, JS Algorithms, and Backend APIs.",
    url: "https://www.freecodecamp.org/learn/"
  },
  {
    id: "res-3",
    title: "CS50's Introduction to Computer Science",
    category: "Free Courses",
    careerTag: "Software & Backend",
    platform: "Harvard / edX (External)",
    desc: "World-renowned foundational course teaching algorithmic thinking, C, Python, SQL, and web engineering.",
    url: "https://cs50.harvard.edu/x/"
  },
  {
    id: "res-4",
    title: "Traversy Media – Web Dev Tutorials",
    category: "YouTube Channels",
    careerTag: "Full Stack & Frontend",
    platform: "YouTube (External)",
    desc: "Practical crash courses and end-to-end project builds across modern JavaScript, React, and Node.js.",
    url: "https://www.youtube.com/@TraversyMedia"
  },
  {
    id: "res-5",
    title: "Kaggle Learn – Micro-Courses & Datasets",
    category: "Free Courses",
    careerTag: "Data Science & AI",
    platform: "Kaggle (External)",
    desc: "Hands-on notebooks for Python, Pandas, SQL, Data Visualization, and Machine Learning.",
    url: "https://www.kaggle.com/learn"
  },
  {
    id: "res-6",
    title: "LeetCode – Coding Interview Practice",
    category: "Coding Practice",
    careerTag: "Software Engineering",
    platform: "LeetCode (External)",
    desc: "Curated algorithmic and data structure problems with company tags and discussion solutions.",
    url: "https://leetcode.com/problemset/"
  },
  {
    id: "res-7",
    title: "Figma Learn – UI/UX Design Guides",
    category: "Documentation",
    careerTag: "UI/UX Designer",
    platform: "Figma Official (External)",
    desc: "Step-by-step guides on wireframing, auto-layout, components, prototyping, and design systems.",
    url: "https://help.figma.com/hc/en-us/categories/360002051613"
  },
  {
    id: "res-8",
    title: "PortSwigger Web Security Academy",
    category: "Coding Practice",
    careerTag: "Cybersecurity Analyst",
    platform: "PortSwigger (External)",
    desc: "Free interactive labs covering SQL injection, XSS, CSRF, authentication flaws, and web defense.",
    url: "https://portswigger.net/web-security"
  },
  {
    id: "res-9",
    title: "Frontend Mentor – Real-World UI Challenges",
    category: "Project Guides",
    careerTag: "Frontend & UI/UX",
    platform: "Frontend Mentor (External)",
    desc: "Build real-world web interfaces from professional design specs to strengthen your GitHub portfolio.",
    url: "https://www.frontendmentor.io/challenges"
  },
  {
    id: "res-10",
    title: "Tech Interview Handbook",
    category: "Interview Prep",
    careerTag: "All Tech Roles",
    platform: "TechInterviewHandbook (External)",
    desc: "Structured study plans, resume checklists, behavioral frameworks, and algorithm cheat sheets.",
    url: "https://www.techinterviewhandbook.org/"
  },
  {
    id: "res-11",
    title: "StatQuest with Josh Starmer",
    category: "YouTube Channels",
    careerTag: "Data Scientist & AI",
    platform: "YouTube (External)",
    desc: "Clear, visual explanations of statistics, machine learning algorithms, and neural network concepts.",
    url: "https://www.youtube.com/@statquest"
  },
  {
    id: "res-12",
    title: "AWS Skill Builder – Cloud Foundations",
    category: "Free Courses",
    careerTag: "Cloud Engineer",
    platform: "AWS Training (External)",
    desc: "Official cloud computing fundamentals covering compute, storage, IAM security, and architecture.",
    url: "https://explore.skillbuilder.aws/"
  }
];

// Project Idea Bank across 6 Categories
const PROJECT_IDEAS_BANK = [
  {
    id: "proj-1",
    category: "Web Development",
    difficulty: "Beginner",
    title: "Personal Expense & Student Budget Tracker",
    desc: "Build an interactive web app where students categorize daily expenses, set monthly hostel/commute budgets, and visualize spending trends with dynamic charts.",
    tech: ["HTML5", "CSS3", "Vanilla JavaScript", "LocalStorage", "Chart.js"],
    skills: ["DOM Manipulation", "State Persistence", "Form Validation", "Data Visualization"]
  },
  {
    id: "proj-2",
    category: "Web Development",
    difficulty: "Intermediate",
    title: "Campus Lost & Found Portal with Smart Filters",
    desc: "Create a community portal allowing students to post lost/found items with location tags, status badges, search filtering, and claim verification.",
    tech: ["React / JS", "Node.js", "Express", "MongoDB / Firebase"],
    skills: ["CRUD APIs", "Search & Filtering", "Authentication", "Responsive UI"]
  },
  {
    id: "proj-3",
    category: "Web Development",
    difficulty: "Advanced",
    title: "Real-Time Collaborative Study Room & Kanban Board",
    desc: "Engineer a multi-user study workspace featuring drag-and-drop task boards, Pomodoro timers, and live markdown note sharing.",
    tech: ["TypeScript", "Next.js / React", "WebSockets", "PostgreSQL"],
    skills: ["Real-Time Sync", "Complex State Management", "Database Modeling", "Deployment"]
  },
  {
    id: "proj-4",
    category: "Artificial Intelligence",
    difficulty: "Beginner",
    title: "Smart Study Note Summarizer & Flashcard Generator",
    desc: "Build a tool that takes lecture notes or articles and generates concise bullet summaries and Q&A revision flashcards.",
    tech: ["Python", "NLP / LLM API", "HTML/JS Frontend"],
    skills: ["Prompt Engineering", "Text Preprocessing", "API Integration"]
  },
  {
    id: "proj-5",
    category: "Artificial Intelligence",
    difficulty: "Intermediate",
    title: "Syllabus-Grounded Academic Q&A Assistant (RAG)",
    desc: "Create a Retrieval-Augmented Generation assistant that answers student questions strictly from uploaded PDF lecture notes with page citations.",
    tech: ["Python", "LangChain", "FAISS / ChromaDB", "FastAPI"],
    skills: ["Embeddings", "Vector Search", "Context Grounding", "REST APIs"]
  },
  {
    id: "proj-6",
    category: "Data Science",
    difficulty: "Beginner",
    title: "Student Placement & Skill Trend Exploratory Analysis",
    desc: "Analyze anonymized campus placement datasets to uncover correlations between internships, project counts, CGPA, and role offers.",
    tech: ["Python", "Pandas", "Matplotlib", "Seaborn", "Jupyter"],
    skills: ["Data Cleaning", "Exploratory Data Analysis", "Statistical Storytelling"]
  },
  {
    id: "proj-7",
    category: "Data Science",
    difficulty: "Intermediate",
    title: "Telecom & SaaS Customer Churn Prediction Dashboard",
    desc: "Train a classification model to identify at-risk subscribers and display churn probability drivers in an interactive dashboard.",
    tech: ["Python", "Scikit-learn", "SQL", "Streamlit / Power BI"],
    skills: ["Feature Engineering", "Classification Metrics", "Executive Reporting"]
  },
  {
    id: "proj-8",
    category: "Cybersecurity",
    difficulty: "Beginner",
    title: "Password Entropy Analyzer & Breach Exposure Checker",
    desc: "Develop a client-side security utility that calculates password strength, estimates crack time, and educates users on passphrase hygiene.",
    tech: ["JavaScript", "Web Crypto API", "HTML5/CSS3"],
    skills: ["Information Entropy", "Client-Side Security", "UX Security Feedback"]
  },
  {
    id: "proj-9",
    category: "Cybersecurity",
    difficulty: "Intermediate",
    title: "Automated HTTP Security Header & Vulnerability Scanner",
    desc: "Write a Python CLI/web scanner that audits target URLs for missing CSP, HSTS, X-Frame-Options headers and generates remediation reports.",
    tech: ["Python", "Requests", "OWASP Guidelines", "JSON/HTML Reporting"],
    skills: ["HTTP Protocol Security", "OWASP Top 10", "Security Auditing"]
  },
  {
    id: "proj-10",
    category: "App Development",
    difficulty: "Beginner",
    title: "Offline-First Habit & Lecture Attendance Tracker",
    desc: "Build a sleek cross-platform mobile app that tracks subject-wise attendance percentages and alerts students before dropping below 75%.",
    tech: ["Flutter / React Native", "SQLite / Hive", "Local Notifications"],
    skills: ["Mobile Layouts", "Offline Storage", "State Management"]
  },
  {
    id: "proj-11",
    category: "App Development",
    difficulty: "Intermediate",
    title: "Campus Shuttle & Event Discovery Mobile App",
    desc: "Create a student companion app displaying live campus shuttle schedules, club events, and one-tap RSVP reminders.",
    tech: ["Flutter / React Native", "Firebase Auth & Firestore", "Maps API"],
    skills: ["Cloud Sync", "Mobile Navigation", "Push Notifications"]
  },
  {
    id: "proj-12",
    category: "UI/UX Design",
    difficulty: "Beginner",
    title: "Accessible College Library & Book Reservation Redesign",
    desc: "Conduct student user interviews and redesign a cluttered university library portal into a clean, WCAG-compliant mobile & desktop prototype.",
    tech: ["Figma", "FigJam", "WCAG Contrast Checker"],
    skills: ["User Research", "Wireframing", "Design Systems", "Usability Testing"]
  },
  {
    id: "proj-13",
    category: "UI/UX Design",
    difficulty: "Intermediate",
    title: "FinTech Micro-Savings App Case Study for Students",
    desc: "Design an end-to-end onboarding flow, goal-setting interface, and interactive prototype helping college students automate weekly savings.",
    tech: ["Figma", "Interactive Prototyping", "Maze Usability Testing"],
    skills: ["Information Architecture", "Micro-Interactions", "UX Case Study Writing"]
  }
];

// Achievement Badges Definitions
const BADGES_DATA = [
  { id: "first-quiz", title: "First Quiz Completed", desc: "Complete the Career Discovery Quiz", icon: "fa-compass" },
  { id: "skill-explorer", title: "Skill Explorer", desc: "Complete at least 1 Skill Assessment", icon: "fa-gauge-high" },
  { id: "roadmap-starter", title: "Roadmap Starter", desc: "Complete your first roadmap stage", icon: "fa-route" },
  { id: "learning-champion", title: "Learning Champion", desc: "Complete 5+ roadmap stages or daily goals", icon: "fa-crown" },
  { id: "project-builder", title: "Project Builder", desc: "Save a generated project idea", icon: "fa-hammer" },
  { id: "career-explorer", title: "Career Explorer", desc: "Explore 3+ careers or save favorites", icon: "fa-binoculars" }
];

// ==========================================================================
// 2. APPLICATION STATE & LOCALSTORAGE PERSISTENCE
// ==========================================================================

const STORAGE_KEY = "skillverse_student_state_v1";

const DEFAULT_STATE = {
  theme: "light",
  profile: {
    name: "Aarav Sharma",
    degree: "B.Tech Computer Science",
    year: "2nd Year",
    targetCareerId: "fullstack",
    bio: "Exploring full-stack development and building portfolio projects this semester."
  },
  quizResult: null, // { topMatches: [{id, score, pct, reason}], completedAt }
  skillScores: {}, // { programming: { score, total, pct, date }, ... }
  roadmapProgress: {}, // { fullstack: [0, 1], ... }
  favoriteCareers: ["fullstack"],
  recentCareers: ["fullstack", "ai-engineer"],
  savedResources: ["res-1", "res-2"],
  savedProjects: [],
  dailyGoals: [
    { id: 1, text: "Complete the Career Discovery Quiz", done: false },
    { id: 2, text: "Review Stage 1 of my target career roadmap", done: false }
  ],
  streak: { count: 1, lastActiveDate: new Date().toDateString() },
  unlockedBadges: [],
  notifications: [
    { id: "n1", text: "Welcome to SkillVerse! Take the Career Discovery Quiz to find your top 3 matches.", time: "Just now", unread: true },
    { id: "n2", text: "Benchmark your coding & logic skills in the Skill Assessments tab.", time: "Today", unread: true },
    { id: "n3", text: "Tip: Bookmark resources and check off roadmap stages to unlock achievement badges.", time: "Today", unread: true }
  ]
};

let appState = loadState();

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_STATE);
    const parsed = JSON.parse(raw);
    return {
      ...structuredClone(DEFAULT_STATE),
      ...parsed,
      profile: { ...DEFAULT_STATE.profile, ...(parsed.profile || {}) }
    };
  } catch (err) {
    console.warn("Could not read LocalStorage, using default state.", err);
    return structuredClone(DEFAULT_STATE);
  }
}

function saveState() {
  try {
    updateStreak();
    evaluateBadges();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (err) {
    console.error("Failed to save state:", err);
  }
}

function updateStreak() {
  const today = new Date().toDateString();
  if (appState.streak.lastActiveDate !== today) {
    const yesterday = new Date(Date.now() - 86400000).toDateString();
    appState.streak.count = appState.streak.lastActiveDate === yesterday ? appState.streak.count + 1 : 1;
    appState.streak.lastActiveDate = today;
  }
}

function evaluateBadges() {
  const unlocked = new Set(appState.unlockedBadges);

  if (appState.quizResult) unlocked.add("first-quiz");
  if (Object.keys(appState.skillScores).length >= 1) unlocked.add("skill-explorer");

  const totalRoadmapStages = Object.values(appState.roadmapProgress).reduce((sum, arr) => sum + arr.length, 0);
  if (totalRoadmapStages >= 1) unlocked.add("roadmap-starter");

  const completedGoals = appState.dailyGoals.filter(g => g.done).length;
  if (totalRoadmapStages + completedGoals >= 5) unlocked.add("learning-champion");

  if (appState.savedProjects.length >= 1) unlocked.add("project-builder");
  if (appState.recentCareers.length >= 3 || appState.favoriteCareers.length >= 2) unlocked.add("career-explorer");

  // Notify if a new badge was just earned
  unlocked.forEach(badgeId => {
    if (!appState.unlockedBadges.includes(badgeId)) {
      const badge = BADGES_DATA.find(b => b.id === badgeId);
      if (badge) {
        showToast(`🏆 Badge Unlocked: ${badge.title}!`);
        pushNotification(`Achievement Unlocked: "${badge.title}" — ${badge.desc}`);
      }
    }
  });

  appState.unlockedBadges = Array.from(unlocked);
}

function pushNotification(text) {
  appState.notifications.unshift({
    id: "n-" + Date.now(),
    text,
    time: "Just now",
    unread: true
  });
  if (appState.notifications.length > 10) appState.notifications.pop();
  renderNotifications();
}

function showToast(message) {
  const container = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = "toast";
  toast.textContent = message;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = "0";
    setTimeout(() => toast.remove(), 300);
  }, 3200);
}

// ==========================================================================
// 3. NAVIGATION, THEME, NOTIFICATIONS & GLOBAL SEARCH
// ==========================================================================

function navigateTo(viewId) {
  const validViews = ["home", "dashboard", "quiz", "assessments", "careers", "roadmap", "resources", "projects"];
  if (!validViews.includes(viewId)) viewId = "home";

  document.querySelectorAll(".page-view").forEach(sec => sec.classList.remove("active"));
  const targetSection = document.getElementById(`view-${viewId}`);
  if (targetSection) targetSection.classList.add("active");

  document.querySelectorAll(".nav-link").forEach(link => {
    link.classList.toggle("active", link.dataset.nav === viewId);
  });

  // Close mobile menu & dropdowns
  document.getElementById("nav-links").classList.remove("open");
  document.getElementById("notif-panel").classList.add("hidden");
  document.getElementById("global-search-results").classList.add("hidden");

  // Refresh dynamic views on visit
  if (viewId === "dashboard") renderDashboard();
  if (viewId === "roadmap") renderRoadmapView();
  if (viewId === "careers") renderCareersGrid();
  if (viewId === "resources") renderResourcesGrid();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  const icon = document.getElementById("theme-icon");
  if (icon) {
    icon.className = theme === "dark" ? "fa-solid fa-sun" : "fa-solid fa-moon";
  }
  appState.theme = theme;
}

function renderNotifications() {
  const listEl = document.getElementById("notif-list");
  const badgeEl = document.getElementById("notif-badge");
  const unreadCount = appState.notifications.filter(n => n.unread).length;

  badgeEl.textContent = unreadCount;
  badgeEl.style.display = unreadCount > 0 ? "grid" : "none";

  listEl.innerHTML = appState.notifications.map(n => `
    <li class="${n.unread ? "unread" : ""}">
      <div>${n.text}</div>
      <small>${n.time}</small>
    </li>
  `).join("");
}

function setupGlobalSearch() {
  const input = document.getElementById("global-search-input");
  const dropdown = document.getElementById("global-search-results");

  input.addEventListener("input", () => {
    const query = input.value.trim().toLowerCase();
    if (!query) {
      dropdown.classList.add("hidden");
      return;
    }

    const results = [];

    CAREERS_DATA.forEach(c => {
      if (c.title.toLowerCase().includes(query) || c.techSkills.some(s => s.toLowerCase().includes(query))) {
        results.push({ type: "Career", label: c.title, action: () => { navigateTo("careers"); openCareerModal(c.id); } });
      }
    });

    SKILL_TESTS_DATA.forEach(t => {
      if (t.title.toLowerCase().includes(query)) {
        results.push({ type: "Skill Test", label: t.title, action: () => { navigateTo("assessments"); startSkillTest(t.id); } });
      }
    });

    RESOURCES_DATA.forEach(r => {
      if (r.title.toLowerCase().includes(query) || r.category.toLowerCase().includes(query)) {
        results.push({ type: "Resource", label: r.title, action: () => navigateTo("resources") });
      }
    });

    if (results.length === 0) {
      dropdown.innerHTML = `<div class="search-result-item"><span>No matching careers, tests, or resources found.</span></div>`;
    } else {
      dropdown.innerHTML = results.slice(0, 7).map((item, idx) => `
        <div class="search-result-item" data-search-idx="${idx}">
          <span>${item.label}</span>
          <span class="search-result-type">${item.type}</span>
        </div>
      `).join("");

      dropdown.querySelectorAll(".search-result-item[data-search-idx]").forEach(el => {
        el.addEventListener("click", () => {
          const idx = Number(el.dataset.searchIdx);
          results[idx].action();
          input.value = "";
          dropdown.classList.add("hidden");
        });
      });
    }
    dropdown.classList.remove("hidden");
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".global-search-wrapper")) {
      dropdown.classList.add("hidden");
    }
  });
}

// ==========================================================================
// 4. HOMEPAGE POPULAR CAREERS & FAQ ACCORDION
// ==========================================================================

function renderHomePopularCareers() {
  const container = document.getElementById("home-popular-careers");
  const featured = CAREERS_DATA.slice(0, 4);

  container.innerHTML = featured.map(c => `
    <div class="career-card">
      <div class="icon-box purple"><i class="fa-solid ${c.icon}"></i></div>
      <h3>${c.title}</h3>
      <p class="muted-text">${c.shortDesc}</p>
      <div class="tag-cloud">
        ${c.techSkills.slice(0, 3).map(s => `<span class="skill-tag">${s}</span>`).join("")}
      </div>
      <button class="btn btn-outline btn-sm" onclick="openCareerModal('${c.id}')">Explore Path</button>
    </div>
  `).join("");
}

function setupFAQAccordion() {
  document.querySelectorAll(".faq-question").forEach(btn => {
    btn.addEventListener("click", () => {
      const item = btn.parentElement;
      item.classList.toggle("open");
    });
  });
}

// ==========================================================================
// 5. CAREER DISCOVERY QUIZ MODULE (12 QUESTIONS + SCORING LOGIC)
// ==========================================================================

let quizState = {
  currentIndex: 0,
  answers: new Array(DISCOVERY_QUIZ_QUESTIONS.length).fill(null)
};

function setupQuizModule() {
  const startBtn = document.getElementById("start-quiz-btn");
  const prevBtn = document.getElementById("quiz-prev-btn");
  const nextBtn = document.getElementById("quiz-next-btn");
  const retakeBtn = document.getElementById("retake-quiz-btn");

  startBtn.addEventListener("click", () => {
    quizState.currentIndex = 0;
    quizState.answers = new Array(DISCOVERY_QUIZ_QUESTIONS.length).fill(null);
    document.getElementById("quiz-intro-card").classList.add("hidden");
    document.getElementById("quiz-results-card").classList.add("hidden");
    document.getElementById("quiz-active-card").classList.remove("hidden");
    renderQuizQuestion();
  });

  prevBtn.addEventListener("click", () => {
    if (quizState.currentIndex > 0) {
      quizState.currentIndex--;
      renderQuizQuestion();
    }
  });

  nextBtn.addEventListener("click", () => {
    if (quizState.answers[quizState.currentIndex] === null) return;
    if (quizState.currentIndex < DISCOVERY_QUIZ_QUESTIONS.length - 1) {
      quizState.currentIndex++;
      renderQuizQuestion();
    } else {
      calculateAndShowQuizResults();
    }
  });

  retakeBtn.addEventListener("click", () => {
    document.getElementById("quiz-results-card").classList.add("hidden");
    document.getElementById("quiz-intro-card").classList.remove("hidden");
  });

  // If user already completed quiz previously, display saved results immediately
  if (appState.quizResult && appState.quizResult.topMatches) {
    renderSavedQuizResults();
  }
}

function renderQuizQuestion() {
  const idx = quizState.currentIndex;
  const total = DISCOVERY_QUIZ_QUESTIONS.length;
  const item = DISCOVERY_QUIZ_QUESTIONS[idx];

  document.getElementById("quiz-question-counter").textContent = `Question ${idx + 1} of ${total}`;
  document.getElementById("quiz-category-tag").textContent = item.category;
  document.getElementById("quiz-progress-bar").style.width = `${Math.round(((idx + 1) / total) * 100)}%`;
  document.getElementById("quiz-question-text").textContent = item.q;

  const optionsContainer = document.getElementById("quiz-options-container");
  optionsContainer.innerHTML = item.options.map((opt, oIdx) => `
    <button type="button" class="option-btn ${quizState.answers[idx] === oIdx ? "selected" : ""}" data-opt="${oIdx}">
      <strong>${String.fromCharCode(65 + oIdx)}.</strong>
      <span>${opt.text}</span>
    </button>
  `).join("");

  optionsContainer.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      quizState.answers[idx] = Number(btn.dataset.opt);
      renderQuizQuestion();
    });
  });

  document.getElementById("quiz-prev-btn").disabled = idx === 0;
  const nextBtn = document.getElementById("quiz-next-btn");
  nextBtn.disabled = quizState.answers[idx] === null;
  nextBtn.innerHTML = idx === total - 1
    ? `See My Career Matches <i class="fa-solid fa-sparkles"></i>`
    : `Next Question <i class="fa-solid fa-arrow-right"></i>`;
}

function calculateAndShowQuizResults() {
  // Initialize scores for every career
  const scores = {};
  CAREERS_DATA.forEach(c => { scores[c.id] = 0; });

  // Accumulate weighted points from selected answers
  quizState.answers.forEach((selectedOptIdx, qIdx) => {
    if (selectedOptIdx === null) return;
    const weights = DISCOVERY_QUIZ_QUESTIONS[qIdx].options[selectedOptIdx].weights;
    Object.entries(weights).forEach(([careerId, pts]) => {
      if (scores[careerId] !== undefined) {
        scores[careerId] += pts;
      }
    });
  });

  const maxPossible = Math.max(...Object.values(scores), 1);

  const ranked = CAREERS_DATA
    .map(c => {
      const raw = scores[c.id];
      const matchPct = Math.min(98, Math.max(62, Math.round((raw / maxPossible) * 95)));
      return {
        id: c.id,
        score: raw,
        pct: matchPct,
        reason: `Your answers showed strong alignment with ${c.title.toLowerCase()} workflows, including ${c.softSkills[0].toLowerCase()} and ${c.techSkills[0]}.`
      };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 3);

  appState.quizResult = {
    topMatches: ranked,
    completedAt: new Date().toLocaleDateString()
  };
  appState.profile.targetCareerId = ranked[0].id;
  saveState();
  showToast("Career Discovery Quiz completed! Top matches updated.");
  renderSavedQuizResults();
}

function renderSavedQuizResults() {
  document.getElementById("quiz-intro-card").classList.add("hidden");
  document.getElementById("quiz-active-card").classList.add("hidden");
  document.getElementById("quiz-results-card").classList.remove("hidden");

  const container = document.getElementById("quiz-top-matches");
  container.innerHTML = appState.quizResult.topMatches.map((match, rankIdx) => {
    const career = CAREERS_DATA.find(c => c.id === match.id);
    if (!career) return "";
    return `
      <div class="match-result-card">
        <div class="career-card-top">
          <span class="pill-small">#${rankIdx + 1} Match • ${match.pct}% Fit</span>
          <i class="fa-solid ${career.icon}" style="color: var(--primary); font-size: 1.3rem;"></i>
        </div>
        <h3>${career.title}</h3>
        <p class="muted-text">${match.reason}</p>
        <div>
          <strong style="font-size:0.82rem;">Key Skills Needed:</strong>
          <div class="tag-cloud" style="margin-top:0.4rem;">
            ${career.techSkills.slice(0, 4).map(s => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
        <div class="career-card-actions">
          <button class="btn btn-primary btn-sm" onclick="openCareerModal('${career.id}')">Explore Career</button>
          <button class="btn btn-outline btn-sm" onclick="selectRoadmapAndGo('${career.id}')">View Roadmap</button>
        </div>
      </div>
    `;
  }).join("");
}

// ==========================================================================
// 6. SKILL ASSESSMENT MODULE (6 INTERACTIVE TESTS)
// ==========================================================================

let activeTestSession = null;

function renderAssessmentHub() {
  const grid = document.getElementById("assessment-hub-grid");
  grid.innerHTML = SKILL_TESTS_DATA.map(test => {
    const saved = appState.skillScores[test.id];
    return `
      <div class="feature-card">
        <div class="career-card-top">
          <div class="icon-box blue"><i class="fa-solid ${test.icon}"></i></div>
          ${saved ? `<span class="pill-small">Last Score: ${saved.pct}%</span>` : `<span class="skill-tag">5 Questions</span>`}
        </div>
        <h3>${test.title}</h3>
        <p>${test.desc}</p>
        <div style="margin-top: 1.25rem;">
          <button class="btn btn-primary btn-sm" onclick="startSkillTest('${test.id}')">
            <i class="fa-solid fa-play"></i> ${saved ? "Retake Test" : "Start Test"}
          </button>
        </div>
      </div>
    `;
  }).join("");
}

function startSkillTest(testId) {
  const test = SKILL_TESTS_DATA.find(t => t.id === testId);
  if (!test) return;

  activeTestSession = {
    test,
    currentQ: 0,
    userAnswers: new Array(test.questions.length).fill(null)
  };

  document.getElementById("assessment-hub-grid").classList.add("hidden");
  document.getElementById("assessment-result-box").classList.add("hidden");
  document.getElementById("assessment-runner").classList.remove("hidden");
  document.getElementById("test-runner-title").textContent = test.title;

  renderActiveTestQuestion();
}

function renderActiveTestQuestion() {
  const { test, currentQ, userAnswers } = activeTestSession;
  const total = test.questions.length;
  const qObj = test.questions[currentQ];

  document.getElementById("test-progress-fill").style.width = `${Math.round(((currentQ + 1) / total) * 100)}%`;
  document.getElementById("test-question-text").textContent = `Q${currentQ + 1}. ${qObj.q}`;

  // Question navigation pills
  const navContainer = document.getElementById("test-question-nav");
  navContainer.innerHTML = test.questions.map((_, idx) => `
    <button type="button" class="q-pill ${idx === currentQ ? "current" : ""} ${userAnswers[idx] !== null ? "answered" : ""}" data-qidx="${idx}">
      ${idx + 1}
    </button>
  `).join("");

  navContainer.querySelectorAll(".q-pill").forEach(pill => {
    pill.addEventListener("click", () => {
      activeTestSession.currentQ = Number(pill.dataset.qidx);
      renderActiveTestQuestion();
    });
  });

  // Options list
  const optsList = document.getElementById("test-options-list");
  optsList.innerHTML = qObj.opts.map((opt, idx) => `
    <button type="button" class="option-btn ${userAnswers[currentQ] === idx ? "selected" : ""}" data-aidx="${idx}">
      <strong>${String.fromCharCode(65 + idx)}.</strong>
      <span>${opt}</span>
    </button>
  `).join("");

  optsList.querySelectorAll(".option-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      activeTestSession.userAnswers[currentQ] = Number(btn.dataset.aidx);
      renderActiveTestQuestion();
    });
  });

  document.getElementById("test-prev-btn").disabled = currentQ === 0;
  document.getElementById("test-next-btn").classList.toggle("hidden", currentQ === total - 1);
  document.getElementById("test-submit-btn").classList.toggle("hidden", currentQ !== total - 1);
}

function setupSkillAssessmentEvents() {
  document.getElementById("exit-test-btn").addEventListener("click", () => {
    document.getElementById("assessment-runner").classList.add("hidden");
    document.getElementById("assessment-result-box").classList.add("hidden");
    document.getElementById("assessment-hub-grid").classList.remove("hidden");
  });

  document.getElementById("test-prev-btn").addEventListener("click", () => {
    if (activeTestSession && activeTestSession.currentQ > 0) {
      activeTestSession.currentQ--;
      renderActiveTestQuestion();
    }
  });

  document.getElementById("test-next-btn").addEventListener("click", () => {
    if (activeTestSession && activeTestSession.currentQ < activeTestSession.test.questions.length - 1) {
      activeTestSession.currentQ++;
      renderActiveTestQuestion();
    }
  });

  document.getElementById("test-submit-btn").addEventListener("click", () => {
    if (!activeTestSession) return;
    const { test, userAnswers } = activeTestSession;

    if (userAnswers.includes(null)) {
      showToast("Please answer all questions before submitting the test.");
      return;
    }

    let correct = 0;
    test.questions.forEach((q, idx) => {
      if (userAnswers[idx] === q.ans) correct++;
    });

    const pct = Math.round((correct / test.questions.length) * 100);
    appState.skillScores[test.id] = {
      score: correct,
      total: test.questions.length,
      pct,
      date: new Date().toLocaleDateString()
    };
    saveState();

    let feedback = "Strong command! You are ready for intermediate real-world challenges in this domain.";
    if (pct < 60) {
      feedback = "Foundational stage. Focus on core concepts and guided practice exercises to build confidence.";
    } else if (pct < 80) {
      feedback = "Good working grasp! Reviewing edge cases and practicing applied problems will push you to mastery.";
    }

    const resultBox = document.getElementById("assessment-result-box");
    resultBox.innerHTML = `
      <div class="center-text">
        <span class="pill-badge"><i class="fa-solid fa-award"></i> ${test.title} Result</span>
        <h2 style="font-size:2.4rem; margin: 0.5rem 0;">${pct}% (${correct} /${test.questions.length})</h2>
        <p style="margin-bottom: 1rem;"><strong>Performance Feedback:</strong> ${feedback}</p>
        <div class="card-panel" style="background: var(--bg-subtle); text-align:left; margin: 1.25rem 0;">
          <h4><i class="fa-solid fa-lightbulb" style="color:var(--warning);"></i> Suggested Area for Improvement</h4>
          <p class="muted-text" style="margin-top:0.35rem;">${test.improvementTip}</p>
        </div>
        <div class="center-cta">
          <button class="btn btn-outline" onclick="backToAssessmentHub()">Back to All Skill Tests</button>
          <button class="btn btn-primary" data-nav="dashboard">View Updated Dashboard</button>
        </div>
      </div>
    `;

    document.getElementById("assessment-runner").classList.add("hidden");
    resultBox.classList.remove("hidden");
    showToast(`${test.title} score (${pct}%) saved to your profile!`);
  });
}

function backToAssessmentHub() {
  document.getElementById("assessment-result-box").classList.add("hidden");
  document.getElementById("assessment-hub-grid").classList.remove("hidden");
  renderAssessmentHub();
}

// ==========================================================================
// 7. CAREER EXPLORATION MODULE (12 CAREERS + SEARCH/FILTER + DETAIL MODAL)
// ==========================================================================

let careerFilterState = { domain: "all", query: "" };

function renderCareersGrid() {
  const grid = document.getElementById("careers-grid");
  const filtered = CAREERS_DATA.filter(c => {
    const matchesDomain = careerFilterState.domain === "all" || c.domain === careerFilterState.domain;
    const q = careerFilterState.query.toLowerCase();
    const matchesQuery = !q ||
      c.title.toLowerCase().includes(q) ||
      c.shortDesc.toLowerCase().includes(q) ||
      c.techSkills.some(s => s.toLowerCase().includes(q)) ||
      c.tools.some(t => t.toLowerCase().includes(q));
    return matchesDomain && matchesQuery;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card-panel center-text" style="grid-column: 1 / -1;"><h3>No matching careers found</h3><p class="muted-text">Try clearing your search term or switching domain filters.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(c => {
    const isFav = appState.favoriteCareers.includes(c.id);
    return `
      <div class="career-card">
        <div class="career-card-top">
          <div class="icon-box purple"><i class="fa-solid ${c.icon}"></i></div>
          <button class="fav-btn ${isFav ? "active" : ""}" onclick="toggleFavoriteCareer('${c.id}')" title="Save to Favorites" aria-label="Save ${c.title} to favorites">
            <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i>
          </button>
        </div>
        <h3>${c.title}</h3>
        <p class="muted-text">${c.shortDesc}</p>
        <div>
          <small style="font-weight:600; color:var(--text-light);">Core Technical Skills:</small>
          <div class="tag-cloud" style="margin-top:0.35rem;">
            ${c.techSkills.slice(0, 4).map(s => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
        <div>
          <small style="font-weight:600; color:var(--text-light);">Key Tools:</small>
          <div class="tag-cloud" style="margin-top:0.35rem;">
            ${c.tools.slice(0, 3).map(t => `<span class="skill-tag">${t}</span>`).join("")}
          </div>
        </div>
        <div class="career-card-actions">
          <button class="btn btn-primary btn-sm" onclick="openCareerModal('${c.id}')">Explore Career</button>
          <button class="btn btn-outline btn-sm" onclick="selectRoadmapAndGo('${c.id}')">Roadmap</button>
        </div>
      </div>
    `;
  }).join("");
}

function setupCareerFilters() {
  document.getElementById("career-search-input").addEventListener("input", (e) => {
    careerFilterState.query = e.target.value;
    renderCareersGrid();
  });

  document.querySelectorAll("#career-domain-filters .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#career-domain-filters .filter-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      careerFilterState.domain = btn.dataset.domain;
      renderCareersGrid();
    });
  });
}

function toggleFavoriteCareer(careerId) {
  const idx = appState.favoriteCareers.indexOf(careerId);
  const career = CAREERS_DATA.find(c => c.id === careerId);
  if (idx === -1) {
    appState.favoriteCareers.push(careerId);
    showToast(`Saved "${career.title}" to favorite careers.`);
  } else {
    appState.favoriteCareers.splice(idx, 1);
    showToast(`Removed "${career.title}" from favorites.`);
  }
  saveState();
  renderCareersGrid();
}

function openCareerModal(careerId) {
  const career = CAREERS_DATA.find(c => c.id === careerId);
  if (!career) return;

  // Track recently explored careers
  appState.recentCareers = [careerId, ...appState.recentCareers.filter(id => id !== careerId)].slice(0, 5);
  saveState();

  const isFav = appState.favoriteCareers.includes(career.id);
  const modalBody = document.getElementById("career-modal-content");

  modalBody.innerHTML = `
    <div style="display:flex; align-items:center; gap:1rem; margin-bottom:1rem;">
      <div class="icon-box purple" style="margin:0;"><i class="fa-solid ${career.icon}"></i></div>
      <div>
        <span class="pill-small">Career Blueprint</span>
        <h2 id="modal-career-title">${career.title}</h2>
      </div>
    </div>
    <p style="margin-bottom:1.25rem; color:var(--text-muted);">${career.shortDesc}</p>

    <div class="grid-3" style="grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap:1rem; margin-bottom:1.25rem;">
      <div class="card-panel" style="padding:1rem;">
        <h4>Technical Skills</h4>
        <div class="tag-cloud" style="margin-top:0.5rem;">
          ${career.techSkills.map(s => `<span class="skill-tag">${s}</span>`).join("")}
        </div>
      </div>
      <div class="card-panel" style="padding:1rem;">
        <h4>Soft Skills</h4>
        <div class="tag-cloud" style="margin-top:0.5rem;">
          ${career.softSkills.map(s => `<span class="skill-tag">${s}</span>`).join("")}
        </div>
      </div>
      <div class="card-panel" style="padding:1rem;">
        <h4>Tools & Technologies</h4>
        <div class="tag-cloud" style="margin-top:0.5rem;">
          ${career.tools.map(t => `<span class="skill-tag">${t}</span>`).join("")}
        </div>
      </div>
    </div>

    <div class="card-panel" style="padding:1.1rem; margin-bottom:1rem; background:var(--bg-subtle);">
      <h4>Core Responsibilities</h4>
      <ul style="list-style: disc; padding-left: 1.25rem; margin-top:0.5rem; color:var(--text-muted); font-size:0.92rem;">
        ${career.responsibilities.map(r => `<li style="margin-bottom:0.35rem;">${r}</li>`).join("")}
      </ul>
    </div>

    <div class="card-panel" style="padding:1.1rem; margin-bottom:1.5rem;">
      <h4>Future Opportunities & Career Scope</h4>
      <p style="margin-top:0.4rem; color:var(--text-muted); font-size:0.92rem;">${career.futureScope}</p>
    </div>

    <div style="display:flex; gap:0.75rem; flex-wrap:wrap;">
      <button class="btn btn-primary" onclick="closeCareerModal(); selectRoadmapAndGo('${career.id}')">
        <i class="fa-solid fa-route"></i> Follow Learning Roadmap
      </button>
      <button class="btn btn-outline" onclick="setAsTargetCareer('${career.id}')">
        <i class="fa-solid fa-bullseye"></i> Set as Target Career
      </button>
      <button class="btn btn-outline" onclick="toggleFavoriteCareer('${career.id}'); openCareerModal('${career.id}')">
        <i class="fa-${isFav ? "solid" : "regular"} fa-heart"></i> ${isFav ? "Favorited" : "Save to Favorites"}
      </button>
    </div>
  `;

  document.getElementById("career-detail-modal").classList.remove("hidden");
}

function closeCareerModal() {
  document.getElementById("career-detail-modal").classList.add("hidden");
}

function setAsTargetCareer(careerId) {
  appState.profile.targetCareerId = careerId;
  saveState();
  const career = CAREERS_DATA.find(c => c.id === careerId);
  showToast(`Target career updated to ${career.title}!`);
}

// ==========================================================================
// 8. PERSONALIZED INTERACTIVE ROADMAP MODULE
// ==========================================================================

let selectedRoadmapCareerId = appState.profile.targetCareerId || "fullstack";

function selectRoadmapAndGo(careerId) {
  selectedRoadmapCareerId = careerId;
  navigateTo("roadmap");
}

function setupRoadmapModule() {
  const selectEl = document.getElementById("roadmap-career-select");
  selectEl.innerHTML = CAREERS_DATA.map(c => `<option value="${c.id}">${c.title}</option>`).join("");

  selectEl.addEventListener("change", () => {
    selectedRoadmapCareerId = selectEl.value;
    renderRoadmapView();
  });

  document.getElementById("save-roadmap-btn").addEventListener("click", () => {
    saveState();
    showToast("Roadmap progress saved to LocalStorage!");
  });

  document.getElementById("reset-roadmap-btn").addEventListener("click", () => {
    if (confirm("Reset all completed stages for this career roadmap?")) {
      appState.roadmapProgress[selectedRoadmapCareerId] = [];
      saveState();
      renderRoadmapView();
      showToast("Roadmap progress reset.");
    }
  });
}

function renderRoadmapView() {
  const selectEl = document.getElementById("roadmap-career-select");
  if (!CAREERS_DATA.some(c => c.id === selectedRoadmapCareerId)) {
    selectedRoadmapCareerId = "fullstack";
  }
  selectEl.value = selectedRoadmapCareerId;

  const career = CAREERS_DATA.find(c => c.id === selectedRoadmapCareerId);
  const completedIndices = appState.roadmapProgress[career.id] || [];
  const totalStages = career.roadmap.length;
  const completedCount = completedIndices.length;
  const pct = Math.round((completedCount / totalStages) * 100);

  document.getElementById("roadmap-stage-summary").textContent = `${completedCount} of${totalStages} Stages Completed`;
  document.getElementById("roadmap-pct-label").textContent = `${pct}%`;
  document.getElementById("roadmap-main-progress").style.width = `${pct}%`;

  const timeline = document.getElementById("roadmap-timeline");
  timeline.innerHTML = career.roadmap.map((stage, idx) => {
    const isDone = completedIndices.includes(idx);
    return `
      <div class="roadmap-stage-card ${isDone ? "completed" : ""}">
        <div>
          <span class="pill-small">${isDone ? "Completed" : "Pending"}</span>
          <h3 style="margin: 0.45rem 0 0.35rem;">${stage.title}</h3>
          <p class="muted-text" style="font-size:0.92rem;">${stage.desc}</p>
        </div>
        <label class="stage-check-label">
          <input type="checkbox" ${isDone ? "checked" : ""} onchange="toggleRoadmapStage('${career.id}',${idx})" />
          <span>${isDone ? "Completed" : "Mark Done"}</span>
        </label>
      </div>
    `;
  }).join("");
}

function toggleRoadmapStage(careerId, stageIdx) {
  if (!appState.roadmapProgress[careerId]) {
    appState.roadmapProgress[careerId] = [];
  }
  const arr = appState.roadmapProgress[careerId];
  const pos = arr.indexOf(stageIdx);
  if (pos === -1) {
    arr.push(stageIdx);
  } else {
    arr.splice(pos, 1);
  }
  saveState();
  renderRoadmapView();
}

// ==========================================================================
// 9. LEARNING RESOURCE HUB (SEARCH, CATEGORY FILTERS & BOOKMARKS)
// ==========================================================================

let resourceFilterState = { category: "all", query: "" };

function renderResourcesGrid() {
  const grid = document.getElementById("resources-grid");
  const filtered = RESOURCES_DATA.filter(r => {
    const catMatch = resourceFilterState.category === "all" || r.category === resourceFilterState.category;
    const q = resourceFilterState.query.toLowerCase();
    const qMatch = !q ||
      r.title.toLowerCase().includes(q) ||
      r.desc.toLowerCase().includes(q) ||
      r.careerTag.toLowerCase().includes(q);
    return catMatch && qMatch;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `<div class="card-panel center-text" style="grid-column: 1 / -1;"><h3>No resources match your filter</h3><p class="muted-text">Try another category or keyword.</p></div>`;
    return;
  }

  grid.innerHTML = filtered.map(r => {
    const isBookmarked = appState.savedResources.includes(r.id);
    return `
      <div class="feature-card" style="display:flex; flex-direction:column;">
        <div class="career-card-top">
          <span class="pill-small">${r.category}</span>
          <button class="fav-btn ${isBookmarked ? "active" : ""}" onclick="toggleBookmarkResource('${r.id}')" title="Bookmark Resource">
            <i class="fa-${isBookmarked ? "solid" : "regular"} fa-bookmark"></i>
          </button>
        </div>
        <h3 style="margin-top:0.75rem;">${r.title}</h3>
        <p style="margin:0.5rem 0 0.85rem;">${r.desc}</p>
        <div style="margin-top:auto;">
          <small style="display:block; color:var(--text-light); margin-bottom:0.75rem;">
            <i class="fa-solid fa-tag"></i> ${r.careerTag} •${r.platform}
          </small>
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm" style="width:100%;">
            Visit External Resource <i class="fa-solid fa-arrow-up-right-from-square"></i>
          </a>
        </div>
      </div>
    `;
  }).join("");
}

function setupResourceFilters() {
  document.getElementById("resource-search-input").addEventListener("input", (e) => {
    resourceFilterState.query = e.target.value;
    renderResourcesGrid();
  });

  document.querySelectorAll("#resource-category-filters .filter-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("#resource-category-filters .filter-pill").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      resourceFilterState.category = btn.dataset.category;
      renderResourcesGrid();
    });
  });
}

function toggleBookmarkResource(resId) {
  const idx = appState.savedResources.indexOf(resId);
  if (idx === -1) {
    appState.savedResources.push(resId);
    showToast("Resource bookmarked to your dashboard!");
  } else {
    appState.savedResources.splice(idx, 1);
    showToast("Bookmark removed.");
  }
  saveState();
  renderResourcesGrid();
}

// ==========================================================================
// 10. PROJECT IDEA GENERATOR MODULE
// ==========================================================================

let currentGeneratedProject = null;

function setupProjectGenerator() {
  const genBtn = document.getElementById("generate-project-btn");
  genBtn.addEventListener("click", generateNewProjectIdea);

  // Generate an initial idea on load
  generateNewProjectIdea();
  renderSavedProjects();
}

function generateNewProjectIdea() {
  const category = document.getElementById("project-category-select").value;
  const difficulty = document.getElementById("project-difficulty-select").value;

  let pool = PROJECT_IDEAS_BANK.filter(p => p.category === category);
  if (difficulty !== "All") {
    const diffFiltered = pool.filter(p => p.difficulty === difficulty);
    if (diffFiltered.length > 0) pool = diffFiltered;
  }

  // Pick a project different from the currently shown one if possible
  if (pool.length > 1 && currentGeneratedProject) {
    pool = pool.filter(p => p.id !== currentGeneratedProject.id);
  }

  const chosen = pool[Math.floor(Math.random() * pool.length)];
  currentGeneratedProject = chosen;

  const isSaved = appState.savedProjects.some(p => p.id === chosen.id);
  const display = document.getElementById("generated-project-display");

  display.innerHTML = `
    <div class="project-showcase-card">
      <div class="career-card-top" style="margin-bottom:0.75rem;">
        <div>
          <span class="pill-small">${chosen.category}</span>
          <span class="skill-tag" style="margin-left:0.4rem;">Difficulty: ${chosen.difficulty}</span>
        </div>
        <button class="btn btn-primary btn-sm" onclick="saveGeneratedProject('${chosen.id}')">
          <i class="fa-${isSaved ? "solid" : "regular"} fa-bookmark"></i> ${isSaved ? "Saved to Portfolio List" : "Save Project Idea"}
        </button>
      </div>
      <h2>${chosen.title}</h2>
      <p style="margin:0.75rem 0 1.25rem; color:var(--text-muted);">${chosen.desc}</p>
      <div class="grid-3" style="grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap:1rem;">
        <div>
          <strong style="font-size:0.85rem;">Technologies Required:</strong>
          <div class="tag-cloud" style="margin-top:0.4rem;">
            ${chosen.tech.map(t => `<span class="skill-tag">${t}</span>`).join("")}
          </div>
        </div>
        <div>
          <strong style="font-size:0.85rem;">Skills You Will Learn:</strong>
          <div class="tag-cloud" style="margin-top:0.4rem;">
            ${chosen.skills.map(s => `<span class="skill-tag">${s}</span>`).join("")}
          </div>
        </div>
      </div>
    </div>
  `;
}

function saveGeneratedProject(projId) {
  const proj = PROJECT_IDEAS_BANK.find(p => p.id === projId);
  if (!proj) return;

  if (!appState.savedProjects.some(p => p.id === proj.id)) {
    appState.savedProjects.push(proj);
    saveState();
    showToast(`Saved "${proj.title}" to your project list!`);
    generateNewProjectIdea();
    renderSavedProjects();
  } else {
    showToast("This project is already in your saved list.");
  }
}

function removeSavedProject(projId) {
  appState.savedProjects = appState.savedProjects.filter(p => p.id !== projId);
  saveState();
  renderSavedProjects();
  showToast("Removed project from saved list.");
}

function renderSavedProjects() {
  const grid = document.getElementById("saved-projects-grid");
  if (appState.savedProjects.length === 0) {
    grid.innerHTML = `<div class="card-panel" style="grid-column: 1 / -1;"><p class="muted-text">No saved projects yet. Generate an idea above and click "Save Project Idea" to build your project backlog.</p></div>`;
    return;
  }

  grid.innerHTML = appState.savedProjects.map(p => `
    <div class="feature-card">
      <div class="career-card-top">
        <span class="pill-small">${p.category} •${p.difficulty}</span>
        <button class="text-btn" onclick="removeSavedProject('${p.id}')" title="Remove"><i class="fa-solid fa-trash"></i></button>
      </div>
      <h4 style="margin:0.65rem 0 0.4rem;">${p.title}</h4>
      <p style="font-size:0.85rem;">${p.desc}</p>
    </div>
  `).join("");
}

// ==========================================================================
// 11. STUDENT DASHBOARD, SMART RECOMMENDATIONS & PROFILE EDITING
// ==========================================================================

function renderDashboard() {
  const { profile } = appState;
  const targetCareer = CAREERS_DATA.find(c => c.id === profile.targetCareerId) || CAREERS_DATA[0];

  // Avatar initials & welcome header
  const initials = profile.name
    .split(" ")
    .map(w => w[0])
    .join("")
    .toUpperCase()
    .slice(0, 2) || "ST";

  document.getElementById("dash-avatar").textContent = initials;
  document.getElementById("dash-welcome-title").textContent = `Welcome back, ${profile.name}!`;
  document.getElementById("dash-user-meta").innerHTML = `${profile.degree} (${profile.year}) • Target: <strong>${targetCareer.title}</strong>`;

  // KPI 1: Roadmap progress across target career
  const completedStages = (appState.roadmapProgress[targetCareer.id] || []).length;
  const totalStages = targetCareer.roadmap.length;
  const roadmapPct = Math.round((completedStages / totalStages) * 100);
  document.getElementById("stat-roadmap-pct").textContent = `${roadmapPct}%`;
  document.getElementById("stat-milestones-count").textContent = `${completedStages}/${totalStages} stages in${targetCareer.title}`;

  // KPI 2: Skill assessments taken
  const scoresList = Object.values(appState.skillScores);
  document.getElementById("stat-tests-taken").textContent = `${scoresList.length} /${SKILL_TESTS_DATA.length}`;
  if (scoresList.length > 0) {
    const avg = Math.round(scoresList.reduce((s, item) => s + item.pct, 0) / scoresList.length);
    document.getElementById("stat-avg-score").textContent = `Avg Score: ${avg}%`;
  } else {
    document.getElementById("stat-avg-score").textContent = "Avg Score: --";
  }

  // KPI 3 & 4: Streak & Badges
  document.getElementById("stat-streak").textContent = `${appState.streak.count} Day${appState.streak.count > 1 ? "s" : ""}`;
  document.getElementById("stat-badges-count").textContent = `${appState.unlockedBadges.length} /${BADGES_DATA.length}`;

  // Render Smart Rule-Based Recommendations
  renderSmartRecommendations(targetCareer, completedStages);

  // Render Skills Overview Bars
  const skillsContainer = document.getElementById("dash-skills-overview");
  skillsContainer.innerHTML = SKILL_TESTS_DATA.map(test => {
    const res = appState.skillScores[test.id];
    const pct = res ? res.pct : 0;
    return `
      <div class="skill-bar-row">
        <div class="skill-bar-top">
          <span>${test.title}</span>
          <span>${res ? `${pct}%` : "Not tested yet"}</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" style="width:${pct}%;"></div>
        </div>
      </div>
    `;
  }).join("");

  // Render Daily Goals
  renderDailyGoals();

  // Render Badges Grid
  const badgesGrid = document.getElementById("badges-grid");
  badgesGrid.innerHTML = BADGES_DATA.map(b => {
    const isUnlocked = appState.unlockedBadges.includes(b.id);
    return `
      <div class="badge-card ${isUnlocked ? "unlocked" : ""}">
        <i class="fa-solid ${b.icon}"></i>
        <h4>${b.title}</h4>
        <p>${b.desc}</p>
      </div>
    `;
  }).join("");

  // Render Recommended / Saved Careers
  const careersList = document.getElementById("dash-careers-list");
  const recommendedIds = appState.quizResult
    ? appState.quizResult.topMatches.map(m => m.id)
    : appState.favoriteCareers;

  if (recommendedIds.length === 0) {
    careersList.innerHTML = `<p class="muted-text">Take the Career Discovery Quiz or favorite careers to see them here.</p>`;
  } else {
    careersList.innerHTML = recommendedIds.map(id => {
      const c = CAREERS_DATA.find(item => item.id === id);
      if (!c) return "";
      return `
        <div class="compact-item">
          <div>
            <strong>${c.title}</strong>
            <div style="font-size:0.78rem; color:var(--text-light);">${c.techSkills.slice(0, 3).join(", ")}</div>
          </div>
          <button class="btn btn-outline btn-sm" onclick="openCareerModal('${c.id}')">Details</button>
        </div>
      `;
    }).join("");
  }

  // Render Recently Explored Careers
  const recentEl = document.getElementById("dash-recent-careers");
  recentEl.innerHTML = appState.recentCareers.map(id => {
    const c = CAREERS_DATA.find(item => item.id === id);
    if (!c) return "";
    return `
      <div class="compact-item">
        <span><i class="fa-solid ${c.icon}" style="color:var(--primary); margin-right:0.4rem;"></i> ${c.title}</span>
        <button class="text-btn" onclick="selectRoadmapAndGo('${c.id}')">Roadmap →</button>
      </div>
    `;
  }).join("");

  // Render Saved Resources & Projects
  const savedEl = document.getElementById("dash-saved-items");
  const bookmarkedObjs = RESOURCES_DATA.filter(r => appState.savedResources.includes(r.id));
  if (bookmarkedObjs.length === 0 && appState.savedProjects.length === 0) {
    savedEl.innerHTML = `<p class="muted-text">No bookmarked resources or projects yet.</p>`;
  } else {
    savedEl.innerHTML = [
      ...bookmarkedObjs.slice(0, 3).map(r => `
        <div class="compact-item">
          <span><i class="fa-solid fa-bookmark" style="color:var(--primary); margin-right:0.4rem;"></i> ${r.title}</span>
          <a href="${r.url}" target="_blank" rel="noopener noreferrer" class="text-btn">Open ↗</a>
        </div>
      `),
      ...appState.savedProjects.slice(0, 2).map(p => `
        <div class="compact-item">
          <span><i class="fa-solid fa-lightbulb" style="color:var(--warning); margin-right:0.4rem;"></i> Project: ${p.title}</span>
          <button class="text-btn" data-nav="projects">View →</button>
        </div>
      `)
    ].join("");
  }
}

function renderSmartRecommendations(targetCareer, completedStages) {
  const recs = [];

  // Rule 1: If quiz not taken yet
  if (!appState.quizResult) {
    recs.push({
      tag: "Career Discovery",
      title: "Take the 12-Question Career Quiz",
      desc: "Unlock personalized top-3 role matches based on your strengths and interests.",
      btnLabel: "Start Quiz",
      action: () => navigateTo("quiz")
    });
  } else {
    recs.push({
      tag: "Next Roadmap Step",
      title: completedStages < targetCareer.roadmap.length
        ? targetCareer.roadmap[completedStages].title
        : `${targetCareer.title} Roadmap Completed!`,
      desc: completedStages < targetCareer.roadmap.length
        ? targetCareer.roadmap[completedStages].desc
        : "You completed every stage! Build a capstone project to showcase your mastery.",
      btnLabel: "Open Roadmap",
      action: () => selectRoadmapAndGo(targetCareer.id)
    });
  }

  // Rule 2: Lowest skill score or untested skill
  const untested = SKILL_TESTS_DATA.find(t => !appState.skillScores[t.id]);
  if (untested) {
    recs.push({
      tag: "Skill Benchmark",
      title: `Assess Your ${untested.title}`,
      desc: "Complete a quick 5-question diagnostic to identify strengths and improvement areas.",
      btnLabel: "Take Test",
      action: () => { navigateTo("assessments"); startSkillTest(untested.id); }
    });
  } else {
    const lowestEntry = Object.entries(appState.skillScores).sort((a, b) => a[1].pct - b[1].pct)[0];
    const lowestTest = SKILL_TESTS_DATA.find(t => t.id === lowestEntry[0]);
    recs.push({
      tag: "Skill Growth Focus",
      title: `Strengthen ${lowestTest.title} (${lowestEntry[1].pct}%)`,
      desc: lowestTest.improvementTip,
      btnLabel: "Practice Now",
      action: () => navigateTo("resources")
    });
  }

  // Rule 3: Project recommendation
  recs.push({
    tag: "Hands-On Portfolio",
    title: "Generate a Capstone Project Idea",
    desc: `Turn your ${targetCareer.title} skills into a real-world portfolio project.`,
    btnLabel: "Generate Idea",
    action: () => navigateTo("projects")
  });

  const grid = document.getElementById("smart-recommendations-grid");
  grid.innerHTML = recs.map((r, idx) => `
    <div class="feature-card" style="padding:1.25rem;">
      <span class="pill-small">${r.tag}</span>
      <h4 style="margin:0.6rem 0 0.4rem;">${r.title}</h4>
      <p style="font-size:0.85rem; margin-bottom:1rem;">${r.desc}</p>
      <button class="btn btn-primary btn-sm" data-rec-idx="${idx}">${r.btnLabel}</button>
    </div>
  `).join("");

  grid.querySelectorAll("button[data-rec-idx]").forEach(btn => {
    btn.addEventListener("click", () => {
      recs[Number(btn.dataset.recIdx)].action();
    });
  });
}

// Daily Goals CRUD
function renderDailyGoals() {
  const list = document.getElementById("daily-goals-list");
  const doneCount = appState.dailyGoals.filter(g => g.done).length;
  document.getElementById("goals-counter").textContent = `${doneCount}/${appState.dailyGoals.length} Done`;

  if (appState.dailyGoals.length === 0) {
    list.innerHTML = `<p class="muted-text">No goals added for today yet.</p>`;
    return;
  }

  list.innerHTML = appState.dailyGoals.map(g => `
    <li class="${g.done ? "completed" : ""}">
      <label class="goal-left" style="cursor:pointer;">
        <input type="checkbox" ${g.done ? "checked" : ""} onchange="toggleDailyGoal(${g.id})" />
        <span>${g.text}</span>
      </label>
      <button class="text-btn" onclick="deleteDailyGoal(${g.id})" aria-label="Delete goal"><i class="fa-solid fa-xmark"></i></button>
    </li>
  `).join("");
}

function toggleDailyGoal(id) {
  const goal = appState.dailyGoals.find(g => g.id === id);
  if (goal) goal.done = !goal.done;
  saveState();
  renderDashboard();
}

function deleteDailyGoal(id) {
  appState.dailyGoals = appState.dailyGoals.filter(g => g.id !== id);
  saveState();
  renderDashboard();
}

function setupDashboardInteractions() {
  // Add Goal Form
  document.getElementById("add-goal-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const input = document.getElementById("new-goal-input");
    const text = input.value.trim();
    if (!text) return;
    appState.dailyGoals.push({ id: Date.now(), text, done: false });
    input.value = "";
    saveState();
    renderDashboard();
    showToast("Daily learning goal added!");
  });

  // Profile Edit Modal
  const interestSelect = document.getElementById("profile-career-interest");
  interestSelect.innerHTML = CAREERS_DATA.map(c => `<option value="${c.id}">${c.title}</option>`).join("");

  document.getElementById("open-profile-modal-btn").addEventListener("click", () => {
    document.getElementById("profile-name").value = appState.profile.name;
    document.getElementById("profile-degree").value = appState.profile.degree;
    document.getElementById("profile-year").value = appState.profile.year;
    document.getElementById("profile-career-interest").value = appState.profile.targetCareerId;
    document.getElementById("profile-bio").value = appState.profile.bio || "";
    document.getElementById("err-profile-name").textContent = "";
    document.getElementById("err-profile-degree").textContent = "";
    document.getElementById("profile-edit-modal").classList.remove("hidden");
  });

  const closeProfileModal = () => document.getElementById("profile-edit-modal").classList.add("hidden");
  document.getElementById("close-profile-modal").addEventListener("click", closeProfileModal);
  document.getElementById("cancel-profile-btn").addEventListener("click", closeProfileModal);

  document.getElementById("profile-edit-form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameVal = document.getElementById("profile-name").value.trim();
    const degreeVal = document.getElementById("profile-degree").value.trim();
    let valid = true;

    if (nameVal.length < 2) {
      document.getElementById("err-profile-name").textContent = "Please enter at least 2 characters for your name.";
      valid = false;
    } else {
      document.getElementById("err-profile-name").textContent = "";
    }

    if (degreeVal.length < 2) {
      document.getElementById("err-profile-degree").textContent = "Please enter your degree or branch.";
      valid = false;
    } else {
      document.getElementById("err-profile-degree").textContent = "";
    }

    if (!valid) return;

    appState.profile = {
      name: nameVal,
      degree: degreeVal,
      year: document.getElementById("profile-year").value,
      targetCareerId: document.getElementById("profile-career-interest").value,
      bio: document.getElementById("profile-bio").value.trim()
    };
    selectedRoadmapCareerId = appState.profile.targetCareerId;
    saveState();
    closeProfileModal();
    renderDashboard();
    showToast("Student profile updated!");
  });

  // Clear All Progress with Confirmation
  document.getElementById("clear-all-progress-btn").addEventListener("click", () => {
    if (confirm("Are you sure you want to clear all saved quiz results, skill scores, roadmaps, and badges? This cannot be undone.")) {
      localStorage.removeItem(STORAGE_KEY);
      appState = structuredClone(DEFAULT_STATE);
      saveState();
      renderDashboard();
      renderCareersGrid();
      renderResourcesGrid();
      renderAssessmentHub();
      showToast("All progress has been reset to defaults.");
    }
  });
}

// ==========================================================================
// 12. INITIALIZATION ON DOM CONTENT LOADED
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  // Apply saved theme
  applyTheme(appState.theme);

  // Theme toggle button
  document.getElementById("theme-toggle-btn").addEventListener("click", () => {
    const nextTheme = appState.theme === "dark" ? "light" : "dark";
    applyTheme(nextTheme);
    saveState();
  });

  // Mobile menu toggle
  document.getElementById("mobile-menu-btn").addEventListener("click", () => {
    document.getElementById("nav-links").classList.toggle("open");
  });

  // Notifications toggle
  document.getElementById("notif-toggle-btn").addEventListener("click", () => {
    document.getElementById("notif-panel").classList.toggle("hidden");
  });

  document.getElementById("mark-notifs-read").addEventListener("click", () => {
    appState.notifications.forEach(n => { n.unread = false; });
    saveState();
    renderNotifications();
  });

  // Global navigation handler for all [data-nav] elements
  document.body.addEventListener("click", (e) => {
    const navTrigger = e.target.closest("[data-nav]");
    if (navTrigger) {
      e.preventDefault();
      navigateTo(navTrigger.dataset.nav);
    }
  });

  // Modal close handlers
  document.getElementById("close-career-modal").addEventListener("click", closeCareerModal);
  document.getElementById("career-detail-modal").addEventListener("click", (e) => {
    if (e.target.id === "career-detail-modal") closeCareerModal();
  });

  // Back to Top button
  const backToTopBtn = document.getElementById("back-to-top-btn");
  window.addEventListener("scroll", () => {
    backToTopBtn.classList.toggle("hidden", window.scrollY < 350);
  });
  backToTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  // Initialize all modules
  renderNotifications();
  setupGlobalSearch();
  renderHomePopularCareers();
  setupFAQAccordion();
  setupQuizModule();
  renderAssessmentHub();
  setupSkillAssessmentEvents();
  setupCareerFilters();
  renderCareersGrid();
  setupRoadmapModule();
  renderRoadmapView();
  setupResourceFilters();
  renderResourcesGrid();
  setupProjectGenerator();
  setupDashboardInteractions();
  renderDashboard();
});