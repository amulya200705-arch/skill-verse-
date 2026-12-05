
/* =========================================
   SKILLVERSE — INTERACTIVE APPLICATION
========================================= */

/* ---------- STORAGE ---------- */

const STORAGE_KEY = "skillverse_data_v1";

const defaultData = {
  goals: [],
  projects: [],
  sessions: [],
  skills: {},
  roadmaps: {},
  notifications: [],
  activities: [],
  xp: 0,
  quizResult: null
};

function loadData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return { ...defaultData, ...(saved || {}) };
  } catch (error) {
    return { ...defaultData };
  }
}

let data = loadData();

function saveData() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, character => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  })[character]);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  if (!toast) return;

  toast.textContent = message;
  toast.classList.add("show");

  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => {
    toast.classList.remove("show");
  }, 2600);
}

function todayString() {
  const date = new Date();
  const offset = date.getTimezoneOffset();
  return new Date(date.getTime() - offset * 60000)
    .toISOString()
    .split("T")[0];
}

function formatDate(value) {
  if (!value) return "No date";
  const date = new Date(value + "T00:00:00");
  return date.toLocaleDateString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric"
  });
}

/* ---------- CAREER DATA ---------- */

const careers = [
  {
    id: "fullstack",
    name: "Full Stack Developer",
    category: "Technology",
    icon: "💻",
    description: "Build complete web applications by working with both frontend and backend technologies.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Node.js", "Databases"],
    details: "Full Stack Developers create user interfaces, develop server-side functionality and connect applications to databases.",
    tasks: ["Create websites and web applications", "Develop APIs", "Connect databases", "Test and maintain applications"],
    roadmap: [
      ["Web Foundations", "Learn HTML, CSS and how websites work."],
      ["JavaScript", "Understand variables, functions, arrays and DOM."],
      ["Frontend Development", "Build interactive interfaces using a framework."],
      ["Backend Development", "Learn server-side programming and APIs."],
      ["Database Skills", "Understand SQL, data storage and database operations."],
      ["Full Stack Project", "Build and deploy a complete web application."]
    ]
  },
  {
    id: "frontend",
    name: "Frontend Developer",
    category: "Technology",
    icon: "🎨",
    description: "Create beautiful, accessible and interactive experiences for website users.",
    skills: ["HTML", "CSS", "JavaScript", "React", "Responsive Design", "Git"],
    details: "Frontend Developers transform designs into working websites and focus on user experience, accessibility and performance.",
    tasks: ["Develop website layouts", "Build interactive components", "Improve responsive design", "Connect frontend to APIs"],
    roadmap: [
      ["HTML Foundations", "Learn page structure and semantic HTML."],
      ["CSS Design", "Practice layouts, flexbox, grid and responsive design."],
      ["JavaScript", "Add dynamic behaviour and interactivity."],
      ["Modern Framework", "Explore React or another frontend framework."],
      ["API Integration", "Fetch and display data from APIs."],
      ["Portfolio Projects", "Create and publish polished web projects."]
    ]
  },
  {
    id: "backend",
    name: "Backend Developer",
    category: "Technology",
    icon: "⚙️",
    description: "Build the server-side systems that power applications and manage data.",
    skills: ["JavaScript", "Node.js", "Python", "APIs", "SQL", "Security"],
    details: "Backend Developers build application logic, APIs, authentication systems and database connections.",
    tasks: ["Develop APIs", "Manage databases", "Implement authentication", "Maintain server-side applications"],
    roadmap: [
      ["Programming Basics", "Learn a programming language thoroughly."],
      ["Server Fundamentals", "Understand requests, responses and servers."],
      ["Backend Framework", "Explore Node.js and Express."],
      ["Database Concepts", "Learn SQL and data modelling."],
      ["Authentication", "Understand secure login and access control."],
      ["Backend Project", "Build and deploy an API-based application."]
    ]
  },
  {
    id: "datascientist",
    name: "Data Scientist",
    category: "Data",
    icon: "📊",
    description: "Discover patterns in data and use analysis to support better decisions.",
    skills: ["Python", "Statistics", "SQL", "Data Analysis", "Machine Learning"],
    details: "Data Scientists combine programming, statistics and analytical thinking to explore data and build predictive models.",
    tasks: ["Clean and prepare data", "Analyze datasets", "Build predictive models", "Communicate findings"],
    roadmap: [
      ["Python Basics", "Learn Python syntax and programming fundamentals."],
      ["Mathematics", "Study statistics and probability."],
      ["Data Analysis", "Explore data using suitable Python libraries."],
      ["SQL", "Learn to query and manage structured data."],
      ["Machine Learning", "Understand basic machine learning concepts."],
      ["Data Project", "Analyze a dataset and present your findings."]
    ]
  },
  {
    id: "uiux",
    name: "UI/UX Designer",
    category: "Design",
    icon: "🖌️",
    description: "Design intuitive digital experiences that are useful, accessible and enjoyable.",
    skills: ["Figma", "Wireframing", "Prototyping", "Research", "Visual Design"],
    details: "UI/UX Designers study user needs and create layouts, prototypes and interfaces for digital products.",
    tasks: ["Research user needs", "Create wireframes", "Design interfaces", "Test user experiences"],
    roadmap: [
      ["Design Foundations", "Understand colour, typography and visual hierarchy."],
      ["User Research", "Learn how to identify user needs."],
      ["Wireframing", "Create simple page and app layouts."],
      ["Figma", "Practice digital interface design."],
      ["Prototyping", "Build interactive design prototypes."],
      ["Case Study", "Present a complete design project."]
    ]
  },
  {
    id: "cybersecurity",
    name: "Cybersecurity Analyst",
    category: "Technology",
    icon: "🔐",
    description: "Help protect computer systems, networks and information from digital threats.",
    skills: ["Networking", "Operating Systems", "Security Basics", "Python", "Risk Analysis"],
    details: "Cybersecurity Analysts help organizations understand security risks, monitor systems and improve protection.",
    tasks: ["Review security alerts", "Understand system vulnerabilities", "Support security policies", "Document risks"],
    roadmap: [
      ["Computer Basics", "Understand hardware, software and operating systems."],
      ["Networking", "Learn networking fundamentals."],
      ["Security Foundations", "Study basic security principles."],
      ["Linux Basics", "Understand command-line environments."],
      ["Security Tools", "Explore defensive security concepts and tools."],
      ["Learning Project", "Document a safe security-awareness project."]
    ]
  },
  {
    id: "aiml",
    name: "AI / ML Engineer",
    category: "Technology",
    icon: "🤖",
    description: "Develop software systems that use artificial intelligence and machine learning.",
    skills: ["Python", "Mathematics", "Machine Learning", "Data", "Problem Solving"],
    details: "AI and ML Engineers work with data, algorithms and software to build intelligent applications.",
    tasks: ["Prepare datasets", "Experiment with models", "Evaluate model performance", "Integrate models into applications"],
    roadmap: [
      ["Python", "Learn programming fundamentals."],
      ["Mathematics", "Build a foundation in statistics and linear algebra."],
      ["Data Handling", "Learn how to prepare and explore data."],
      ["Machine Learning", "Understand algorithms and model evaluation."],
      ["AI Applications", "Explore practical AI use cases."],
      ["AI Project", "Build a small responsible AI application."]
    ]
  },
  {
    id: "businessanalyst",
    name: "Business Analyst",
    category: "Business",
    icon: "📈",
    description: "Connect business needs with technology and help improve processes.",
    skills: ["Communication", "Excel", "SQL", "Analysis", "Documentation"],
    details: "Business Analysts understand problems, collect requirements and help teams make informed decisions.",
    tasks: ["Gather requirements", "Analyze business processes", "Prepare reports", "Communicate with stakeholders"],
    roadmap: [
      ["Business Basics", "Understand organizations and business processes."],
      ["Communication", "Practice clear documentation and presentations."],
      ["Excel", "Learn spreadsheets and data organization."],
      ["SQL Basics", "Understand data queries."],
      ["Analysis", "Learn requirement and process analysis."],
      ["Case Study", "Document a sample business improvement project."]
    ]
  },
  {
    id: "cloud",
    name: "Cloud Engineer",
    category: "Technology",
    icon: "☁️",
    description: "Work with cloud platforms and infrastructure to support modern applications.",
    skills: ["Networking", "Linux", "Cloud Basics", "Security", "Scripting"],
    details: "Cloud Engineers help design, configure and maintain cloud-based infrastructure and services.",
    tasks: ["Understand cloud services", "Manage infrastructure", "Monitor applications", "Support deployment"],
    roadmap: [
      ["IT Foundations", "Understand computers and networking."],
      ["Linux", "Learn operating-system fundamentals."],
      ["Cloud Concepts", "Study cloud computing models."],
      ["Cloud Platform", "Explore a cloud learning environment."],
      ["Deployment", "Understand application hosting."],
      ["Cloud Project", "Deploy a small learning application."]
    ]
  }
];

/* ---------- NAVIGATION ---------- */

const pageTitles = {
  dashboard: "Dashboard",
  quiz: "Career Discovery",
  careers: "Career Explorer",
  skills: "Skill Intelligence",
  roadmaps: "Learning Roadmaps",
  planner: "Study Planner",
  goals: "Goals & Habits",
  achievements: "Achievements",
  portfolio: "My Portfolio",
  compare: "Career Comparison",
  assistant: "Career Assistant",
  notifications: "Notifications"
};

function navigateTo(pageId) {
  const page = document.getElementById(pageId);
  if (!page) return;

  document.querySelectorAll(".page").forEach(item => {
    item.classList.remove("active");
  });

  page.classList.add("active");

  document.querySelectorAll(".nav-item[data-page]").forEach(button => {
    button.classList.toggle("active", button.dataset.page === pageId);
  });

  document.getElementById("pageName").textContent = pageTitles[pageId] || "Workspace";
  document.getElementById("topHeading").textContent =
    pageId === "dashboard" ? "Your learning universe" : pageTitles[pageId];

  document.getElementById("sidebar").classList.remove("open");

  window.scrollTo({ top: 0, behavior: "smooth" });
}

document.querySelectorAll(".nav-item[data-page]").forEach(button => {
  button.addEventListener("click", () => navigateTo(button.dataset.page));
});

document.querySelectorAll("[data-go]").forEach(button => {
  button.addEventListener("click", () => navigateTo(button.dataset.go));
});

document.getElementById("menuButton").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.addEventListener("click", event => {
  const sidebar = document.getElementById("sidebar");
  const menu = document.getElementById("menuButton");

  if (
    window.innerWidth <= 850 &&
    sidebar.classList.contains("open") &&
    !sidebar.contains(event.target) &&
    !menu.contains(event.target)
  ) {
    sidebar.classList.remove("open");
  }
});

/* ---------- DARK MODE ---------- */

const themeToggle = document.getElementById("themeToggle");

if (localStorage.getItem("skillverse_theme") === "dark") {
  document.body.classList.add("dark-mode");
  document.getElementById("themeIcon").textContent = "☀";
}

themeToggle.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");

  const dark = document.body.classList.contains("dark-mode");
  localStorage.setItem("skillverse_theme", dark ? "dark" : "light");
  document.getElementById("themeIcon").textContent = dark ? "☀" : "☾";
});

/* ---------- XP AND LEVEL SYSTEM ---------- */

const levels = [
  { name: "Explorer", xp: 0 },
  { name: "Learner", xp: 100 },
  { name: "Builder", xp: 250 },
  { name: "Achiever", xp: 500 },
  { name: "Innovator", xp: 850 },
  { name: "Visionary", xp: 1300 }
];

function currentLevel() {
  let level = levels[0];

  for (const item of levels) {
    if (data.xp >= item.xp) level = item;
  }

  return level;
}

function addXP(amount, reason) {
  data.xp += amount;

  addActivity(reason);
  addNotification("Experience earned", `You earned ${amount} XP for ${reason.toLowerCase()}.`);

  saveData();
  renderDashboard();
  renderAchievements();
}

function renderLevel() {
  const level = currentLevel();
  const index = levels.indexOf(level);
  const next = levels[index + 1];

  document.getElementById("statXP").textContent = data.xp + " XP";
  document.getElementById("statLevel").textContent = `Level ${index + 1} · ${level.name}`;
  document.getElementById("levelNumber").textContent = String(index + 1).padStart(2, "0");
  document.getElementById("levelTitle").textContent = level.name;
  document.getElementById("levelDescription").textContent =
    next ? `${next.xp - data.xp} XP until your next level.` : "You've reached the highest level!";

  const progress = next
    ? ((data.xp - level.xp) / (next.xp - level.xp)) * 100
    : 100;

  document.getElementById("xpProgress").style.width = `${progress}%`;
  document.getElementById("xpCaption").textContent =
    next ? `${data.xp - level.xp} / ${next.xp - level.xp} XP earned in this level` : "Maximum level reached";

  document.getElementById("achievementLevel").textContent =
    `Level ${index + 1} · ${level.name}`;
  document.getElementById("achievementXP").textContent =
    `${data.xp} experience points earned`;
}

/* ---------- ACTIVITIES AND NOTIFICATIONS ---------- */

function addActivity(message) {
  data.activities.unshift({
    message,
    date: new Date().toISOString()
  });

  data.activities = data.activities.slice(0, 15);
  saveData();
}

function addNotification(title, message) {
  data.notifications.unshift({
    id: Date.now() + Math.random(),
    title,
    message,
    date: new Date().toISOString()
  });

  data.notifications = data.notifications.slice(0, 30);
  saveData();

  renderNotifications();
}

function renderActivities() {
  const container = document.getElementById("dashboardActivity");

  if (!data.activities.length) {
    container.innerHTML = `<p class="empty-text">Your activities will appear here as you use SkillVerse.</p>`;
    return;
  }

  container.innerHTML = data.activities.slice(0, 5).map(item => `
    <div class="activity-item">
      <div class="activity-icon">✦</div>
      <div>
        <strong>${escapeHTML(item.message)}</strong>
        <small>${new Date(item.date).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short"
        })}</small>
      </div>
    </div>
  `).join("");
}

function renderNotifications() {
  const container = document.getElementById("notificationList");

  if (!data.notifications.length) {
    container.innerHTML = `<p class="empty-text">No notifications yet. Your updates will appear here.</p>`;
    return;
  }

  container.innerHTML = data.notifications.map(item => `
    <div class="notification-item">
      <span>✦</span>
      <div>
        <strong>${escapeHTML(item.title)}</strong>
        <p>${escapeHTML(item.message)}</p>
        <small>${new Date(item.date).toLocaleString("en-IN", {
          dateStyle: "medium",
          timeStyle: "short"
        })}</small>
      </div>
    </div>
  `).join("");
}

document.getElementById("clearNotifications").addEventListener("click", () => {
  data.notifications = [];
  saveData();
  renderNotifications();
  showToast("Notifications cleared.");
});

document.getElementById("topNotificationButton").addEventListener("click", () => {
  navigateTo("notifications");
});

/* ---------- DASHBOARD ---------- */

function renderDashboard() {
  const completedGoals = data.goals.filter(goal => goal.completed).length;
  const totalRoadmapSteps = Object.values(data.roadmaps)
    .reduce((total, steps) => total + steps.length, 0);
  const completedRoadmapSteps = Object.values(data.roadmaps)
    .reduce((total, steps) => total + steps.filter(Boolean).length, 0);

  const roadmapProgress = totalRoadmapSteps
    ? Math.round(completedRoadmapSteps / totalRoadmapSteps * 100)
    : 0;

  document.getElementById("statGoals").textContent = completedGoals;
  document.getElementById("statProjects").textContent = data.projects.length;
  document.getElementById("statRoadmap").textContent = roadmapProgress + "%";

  const weekStart = new Date();
  weekStart.setHours(0, 0, 0, 0);
  weekStart.setDate(weekStart.getDate() - ((weekStart.getDay() + 6) % 7));

  const weeklyGoals = data.goals.filter(goal =>
    goal.completed &&
    goal.completedAt &&
    new Date(goal.completedAt) >= weekStart
  ).length;

  document.getElementById("weeklyCompleted").textContent = weeklyGoals;

  const weeklyTarget = 5;
  document.getElementById("weeklyProgress").style.width =
    Math.min(weeklyGoals / weeklyTarget * 100, 100) + "%";

  renderLevel();
  renderActivities();
}

/* ---------- CAREER EXPLORER ---------- */

function renderCareers() {
  const search = document.getElementById("careerSearch").value.toLowerCase();
  const category = document.getElementById("careerFilter").value;

  const filtered = careers.filter(career => {
    const matchesCategory = category === "all" || career.category === category;
    const searchable = [
      career.name,
      career.category,
      career.description,
      ...career.skills
    ].join(" ").toLowerCase();

    return matchesCategory && searchable.includes(search);
  });

  const container = document.getElementById("careerGrid");

  if (!filtered.length) {
    container.innerHTML = `<p class="empty-text">No matching careers found. Try another search.</p>`;
    return;
  }

  container.innerHTML = filtered.map(career => `
    <article class="career-card">
      <div class="career-card-top">
        <div class="career-emoji">${career.icon}</div>
        <span class="category-tag">${career.category}</span>
      </div>
      <h3>${career.name}</h3>
      <p>${career.description}</p>
      <div class="skill-tags">
        ${career.skills.slice(0, 4).map(skill =>
          `<span class="skill-tag">${skill}</span>`
        ).join("")}
      </div>
      <button class="text-button" data-career-detail="${career.id}">Explore career →</button>
    </article>
  `).join("");

  container.querySelectorAll("[data-career-detail]").forEach(button => {
    button.addEventListener("click", () => showCareerDetail(button.dataset.careerDetail));
  });
}

function showCareerDetail(id) {
  const career = careers.find(item => item.id === id);
  if (!career) return;

  const container = document.getElementById("careerDetail");

  container.innerHTML = `
    <div class="detail-card">
      <div class="career-card-top">
        <div class="career-emoji">${career.icon}</div>
        <span class="category-tag">${career.category}</span>
      </div>
      <h2>${career.name}</h2>
      <p>${career.details}</p>
      <h3>Typical responsibilities</h3>
      <div class="skill-tags">
        ${career.tasks.map(task => `<span class="skill-tag">${task}</span>`).join("")}
      </div>
      <h3>Important skills</h3>
      <div class="skill-tags">
        ${career.skills.map(skill => `<span class="skill-tag">${skill}</span>`).join("")}
      </div>
      <button class="primary-button" id="careerRoadmapButton">View learning roadmap →</button>
    </div>
  `;

  document.getElementById("careerRoadmapButton").addEventListener("click", () => {
    document.getElementById("roadmapCareer").value = id;
    renderRoadmap();
    navigateTo("roadmaps");
  });

  container.scrollIntoView({ behavior: "smooth", block: "start" });
}

document.getElementById("careerSearch").addEventListener("input", renderCareers);
document.getElementById("careerFilter").addEventListener("change", renderCareers);

/* ---------- CAREER QUIZ ---------- */

const quizQuestions = [
  {
    question: "Which activity sounds most interesting to you?",
    options: [
      ["Building websites and applications", "fullstack", "💻"],
      ["Designing creative interfaces", "uiux", "🎨"],
      ["Finding patterns in information", "datascientist", "📊"],
      ["Understanding digital security", "cybersecurity", "🔐"]
    ]
  },
  {
    question: "What type of problem would you enjoy solving?",
    options: [
      ["A technical programming problem", "backend", "⚙️"],
      ["A design and user experience problem", "uiux", "🖌️"],
      ["A data and analysis problem", "datascientist", "📈"],
      ["A business process problem", "businessanalyst", "📋"]
    ]
  },
  {
    question: "Which skill would you like to develop?",
    options: [
      ["Programming", "fullstack", "💻"],
      ["Visual creativity", "frontend", "🎨"],
      ["Mathematics and analysis", "aiml", "🧠"],
      ["Communication and planning", "businessanalyst", "💬"]
    ]
  },
  {
    question: "Which project would you choose?",
    options: [
      ["A complete web application", "fullstack", "🌐"],
      ["A mobile or website interface design", "uiux", "📱"],
      ["An intelligent data application", "aiml", "🤖"],
      ["A secure digital system", "cybersecurity", "🛡️"]
    ]
  },
  {
    question: "What kind of work environment interests you?",
    options: [
      ["Creating software products", "frontend", "🧩"],
      ["Working with data and research", "datascientist", "🔎"],
      ["Managing technology infrastructure", "cloud", "☁️"],
      ["Understanding people and business needs", "businessanalyst", "🤝"]
    ]
  },
  {
    question: "Which subject would you explore further?",
    options: [
      ["Programming and algorithms", "backend", "💻"],
      ["Design and creativity", "uiux", "🎨"],
      ["Artificial intelligence", "aiml", "🤖"],
      ["Networks and security", "cybersecurity", "🔐"]
    ]
  },
  {
    question: "Which strength describes your preferred approach?",
    options: [
      ["Building and experimenting", "fullstack", "🛠️"],
      ["Planning and visualizing", "uiux", "✨"],
      ["Investigating and analyzing", "datascientist", "📊"],
      ["Organizing and communicating", "businessanalyst", "📚"]
    ]
  },
  {
    question: "What would make a project feel rewarding?",
    options: [
      ["Seeing a complete application work", "fullstack", "🚀"],
      ["Creating an intuitive design", "uiux", "🎨"],
      ["Discovering a useful insight", "datascientist", "💡"],
      ["Improving system reliability", "cloud", "☁️"]
    ]
  }
];

let quizIndex = 0;
let quizAnswers = [];

function renderQuiz() {
  const question = quizQuestions[quizIndex];
  const content = document.getElementById("quizContent");
  const percent = Math.round(quizIndex / quizQuestions.length * 100);

  document.getElementById("quizCounter").textContent =
    `Question ${quizIndex + 1} of ${quizQuestions.length}`;
  document.getElementById("quizPercent").textContent = `${percent}% completed`;
  document.getElementById("quizProgress").style.width = percent + "%";

  content.innerHTML = `
    <h2 class="quiz-question">${question.question}</h2>
    <div class="quiz-options">
      ${question.options.map((option, index) => `
        <button class="quiz-option ${quizAnswers[quizIndex] === option[1] ? "selected" : ""}"
          data-option="${index}">
          <span class="option-icon">${option[2]}</span>
          ${option[0]}
        </button>
      `).join("")}
    </div>
    <div class="quiz-controls">
      <button class="secondary-button" id="quizBack" ${quizIndex === 0 ? "disabled" : ""}>← Back</button>
      <button class="primary-button" id="quizNext">
        ${quizIndex === quizQuestions.length - 1 ? "See my results →" : "Next question →"}
      </button>
    </div>
  `;

  content.querySelectorAll("[data-option]").forEach(button => {
    button.addEventListener("click", () => {
      const option = question.options[Number(button.dataset.option)];
      quizAnswers[quizIndex] = option[1];
      renderQuiz();
    });
  });

  document.getElementById("quizBack").addEventListener("click", () => {
    if (quizIndex > 0) {
      quizIndex--;
      renderQuiz();
    }
  });

  document.getElementById("quizNext").addEventListener("click", () => {
    if (!quizAnswers[quizIndex]) {
      showToast("Please select an answer first.");
      return;
    }

    if (quizIndex < quizQuestions.length - 1) {
      quizIndex++;
      renderQuiz();
    } else {
      showQuizResults();
    }
  });
}

function showQuizResults() {
  const scores = {};

  quizAnswers.forEach(id => {
    scores[id] = (scores[id] || 0) + 1;
  });

  const sorted = Object.entries(scores).sort((a, b) => b[1] - a[1]);
  const results = sorted.slice(0, 3).map(([id, score]) => ({
    career: careers.find(item => item.id === id),
    score
  })).filter(item => item.career);

  data.quizResult = results.map(item => item.career.id);
  saveData();

  const content = document.getElementById("quizContent");

  content.innerHTML = `
    <div class="quiz-result">
      <div class="empty-illustration">✦</div>
      <h2 class="quiz-question">Your career discovery results</h2>
      <p class="empty-text">Based on your answers, here are some career paths you may enjoy exploring.</p>
      <div class="career-grid">
        ${results.map((item, index) => `
          <article class="career-card">
            <div class="career-emoji">${item.career.icon}</div>
            <span class="category-tag">${index === 0 ? "Top match" : "Suggested path"}</span>
            <h3>${item.career.name}</h3>
            <p>${item.career.description}</p>
            <button class="text-button" data-result-career="${item.career.id}">Explore →</button>
          </article>
        `).join("")}
      </div>
      <button class="secondary-button" id="restartQuiz" style="margin-top:20px">Retake quiz</button>
    </div>
  `;

  document.getElementById("quizProgress").style.width = "100%";
  document.getElementById("quizPercent").textContent = "100% completed";

  content.querySelectorAll("[data-result-career]").forEach(button => {
    button.addEventListener("click", () => {
      navigateTo("careers");
      showCareerDetail(button.dataset.resultCareer);
    });
  });

  document.getElementById("restartQuiz").addEventListener("click", () => {
    quizIndex = 0;
    quizAnswers = [];
    renderQuiz();
  });

  addXP(50, "completing the career discovery quiz");
  renderDashboard();
}

/* ---------- SKILL ANALYZER ---------- */

function populateCareerSelects() {
  const options = careers.map(career =>
    `<option value="${career.id}">${career.name}</option>`
  ).join("");

  document.getElementById("skillCareer").innerHTML = options;
  document.getElementById("roadmapCareer").innerHTML = options;
  document.getElementById("compareOne").innerHTML = options;
  document.getElementById("compareTwo").innerHTML = options;

  document.getElementById("compareTwo").value = "uiux";

  renderSkillInputs();
  renderRoadmap();
}

function renderSkillInputs() {
  const career = careers.find(item =>
    item.id === document.getElementById("skillCareer").value
  );

  if (!career) return;

  const saved = data.skills[career.id] || {};
  const container = document.getElementById("skillInputs");

  container.innerHTML = career.skills.map(skill => `
    <div class="skill-input-item">
      <label>
        ${skill}
        <span id="skillValue-${career.skills.indexOf(skill)}">${saved[skill] || 3}/5</span>
      </label>
      <input type="range" min="1" max="5" value="${saved[skill] || 3}"
        data-skill="${escapeHTML(skill)}">
      <small>1 = Beginner · 5 = Confident</small>
    </div>
  `).join("");

  container.querySelectorAll("[data-skill]").forEach(input => {
    input.addEventListener("input", () => {
      const index = career.skills.indexOf(input.dataset.skill);
      document.getElementById(`skillValue-${index}`).textContent = input.value + "/5";
    });
  });
}

document.getElementById("skillCareer").addEventListener("change", renderSkillInputs);

document.getElementById("analyzeButton").addEventListener("click", () => {
  const career = careers.find(item =>
    item.id === document.getElementById("skillCareer").value
  );

  const values = {};
  document.querySelectorAll("#skillInputs [data-skill]").forEach(input => {
    values[input.dataset.skill] = Number(input.value);
  });

  data.skills[career.id] = values;
  saveData();

  const average = Object.values(values).reduce((sum, value) => sum + value, 0) /
    career.skills.length;

  const strong = Object.entries(values).filter(([, value]) => value >= 4);
  const improve = Object.entries(values).filter(([, value]) => value <= 2);

  document.getElementById("analysisResult").innerHTML = `
    <article class="analysis-card">
      <h3>Your skill overview</h3>
      <div class="weekly-number">${Math.round(average * 20)}%</div>
      <p class="empty-text">Average self-assessment score for ${career.name}.</p>
      <div class="progress-track"><div class="progress-fill" style="width:${average * 20}%"></div></div>
    </article>
    <article class="analysis-card">
      <h3>Your strengths</h3>
      <div class="skill-tags">
        ${strong.length
          ? strong.map(([name]) => `<span class="skill-tag">${escapeHTML(name)}</span>`).join("")
          : "<span class='empty-text'>Keep practising to identify your strengths.</span>"}
      </div>
      <h3 style="margin-top:20px">Skills to develop</h3>
      <div class="skill-tags">
        ${improve.length
          ? improve.map(([name]) => `<span class="skill-tag">${escapeHTML(name)}</span>`).join("")
          : "<span class='empty-text'>Great work! Keep building your skills.</span>"}
      </div>
    </article>
  `;

  renderSkillChart(career.skills, values);
  addXP(20, "completing a skill analysis");
  showToast("Your skill analysis is ready!");
});

function renderSkillChart(skills, values) {
  const width = 440;
  const height = 300;
  const centerX = width / 2;
  const centerY = 135;
  const radius = 100;
  const count = skills.length;

  function point(index, scale) {
    const angle = (Math.PI * 2 * index / count) - Math.PI / 2;
    return [
      centerX + Math.cos(angle) * radius * scale,
      centerY + Math.sin(angle) * radius * scale
    ];
  }

  const rings = [0.2, 0.4, 0.6, 0.8, 1].map(scale => {
    const points = skills.map((_, i) => point(i, scale).join(",")).join(" ");
    return `<polygon points="${points}" fill="none" stroke="var(--border)" stroke-width="1"/>`;
  }).join("");

  const axes = skills.map((skill, i) => {
    const end = point(i, 1);
    const label = point(i, 1.28);
    return `
      <line x1="${centerX}" y1="${centerY}" x2="${end[0]}" y2="${end[1]}" stroke="var(--border)"/>
      <text x="${label[0]}" y="${label[1]}" text-anchor="middle" font-size="10" fill="currentColor">${escapeHTML(skill)}</text>
    `;
  }).join("");

  const valuesPolygon = skills.map((skill, i) =>
    point(i, (values[skill] || 1) / 5).join(",")
  ).join(" ");

  document.getElementById("skillRadar").innerHTML = `
    <svg viewBox="0 0 ${width} ${height}" width="100%" role="img"
      aria-label="Radar chart showing your self-assessed skills">
      ${rings}
      ${axes}
      <polygon points="${valuesPolygon}" fill="#9277ef" fill-opacity="0.25"
        stroke="#8065e9" stroke-width="2"/>
    </svg>
  `;
}

/* ---------- LEARNING ROADMAP ---------- */

function renderRoadmap() {
  const id = document.getElementById("roadmapCareer").value;
  const career = careers.find(item => item.id === id);

  if (!career) return;

  const completed = data.roadmaps[id] || [];
  const count = completed.filter(Boolean).length;
  const percent = Math.round(count / career.roadmap.length * 100);

  document.getElementById("roadmapContent").innerHTML = `
    <div class="roadmap-overview">
      <div class="panel-heading">
        <div>
          <span class="eyebrow">YOUR LEARNING JOURNEY</span>
          <h3>${career.name} Roadmap</h3>
        </div>
        <strong>${percent}%</strong>
      </div>
      <p class="empty-text">${count} of ${career.roadmap.length} milestones completed.</p>
      <div class="progress-track"><div class="progress-fill" style="width:${percent}%"></div></div>
    </div>
    <div class="roadmap-list">
      ${career.roadmap.map((step, index) => `
        <div class="roadmap-step ${completed[index] ? "completed" : ""}">
          <div class="roadmap-marker">${completed[index] ? "✓" : index + 1}</div>
          <div>
            <h4>${step[0]}</h4>
            <p>${step[1]}</p>
            <button class="secondary-button" data-roadmap-step="${index}">
              ${completed[index] ? "Mark as incomplete" : "Mark as completed"}
            </button>
          </div>
        </div>
      `).join("")}
    </div>
  `;

  document.querySelectorAll("[data-roadmap-step]").forEach(button => {
    button.addEventListener("click", () => {
      const step = Number(button.dataset.roadmapStep);

      if (!data.roadmaps[id]) data.roadmaps[id] = [];

      const wasCompleted = Boolean(data.roadmaps[id][step]);
      data.roadmaps[id][step] = !wasCompleted;

      saveData();
      renderRoadmap();
      renderDashboard();

      if (!wasCompleted) {
        addXP(15, `completing the ${career.name} roadmap milestone`);
        showToast("Roadmap milestone completed!");
      } else {
        showToast("Milestone marked incomplete.");
      }
    });
  });
}

document.getElementById("roadmapCareer").addEventListener("change", renderRoadmap);

/* ---------- STUDY PLANNER ---------- */

document.getElementById("sessionDate").min = todayString();

document.getElementById("sessionForm").addEventListener("submit", event => {
  event.preventDefault();

  const session = {
    id: Date.now(),
    title: document.getElementById("sessionTitle").value.trim(),
    subject: document.getElementById("sessionSubject").value.trim(),
    date: document.getElementById("sessionDate").value,
    duration: Number(document.getElementById("sessionDuration").value),
    time: document.getElementById("sessionTime").value
  };

  if (!session.title || !session.subject || !session.date || !session.time) {
    showToast("Please complete all session details.");
    return;
  }

  if (session.date < todayString()) {
    showToast("Choose today or a future date.");
    return;
  }

  data.sessions.push(session);
  saveData();

  addActivity(`Added study session: ${session.title}`);
  addNotification("Study session added", `${session.title} is scheduled for ${formatDate(session.date)}.`);

  renderSessions();
  event.target.reset();
  document.getElementById("sessionDate").min = todayString();
  showToast("Study session added!");
  addXP(10, "planning a study session");
});

function renderSessions() {
  const container = document.getElementById("sessionList");

  const sessions = [...data.sessions].sort((a, b) =>
    (a.date + a.time).localeCompare(b.date + b.time)
  );

  if (!sessions.length) {
    container.innerHTML = `<p class="empty-text">No study sessions yet. Add your first session above.</p>`;
    return;
  }

  container.innerHTML = sessions.map(session => `
    <div class="session-item">
      <div class="session-date">
        ${new Date(session.date + "T00:00:00").getDate()}
        <small>${new Date(session.date + "T00:00:00").toLocaleDateString("en-IN", { month: "short" })}</small>
      </div>
      <div class="session-item-content">
        <strong>${escapeHTML(session.title)}</strong>
        <p>${escapeHTML(session.subject)} · ${escapeHTML(session.time)} · ${session.duration} min</p>
      </div>
      <button data-delete-session="${session.id}" aria-label="Delete session">✕</button>
    </div>
  `).join("");

  container.querySelectorAll("[data-delete-session]").forEach(button => {
    button.addEventListener("click", () => {
      data.sessions = data.sessions.filter(item =>
        item.id !== Number(button.dataset.deleteSession)
      );

      saveData();
      renderSessions();
      showToast("Study session removed.");
    });
  });
}

/* ---------- GOALS ---------- */

document.getElementById("goalForm").addEventListener("submit", event => {
  event.preventDefault();

  const title = document.getElementById("goalInput").value.trim();
  const dueDate = document.getElementById("goalDate").value;

  if (!title || !dueDate) return;

  if (dueDate < todayString()) {
    showToast("Choose today or a future deadline.");
    return;
  }

  data.goals.push({
    id: Date.now(),
    title,
    dueDate,
    completed: false,
    completedAt: null
  });

  saveData();
  addActivity(`Created goal: ${title}`);
  addNotification("New goal created", `Your goal "${title}" has been added.`);

  renderGoals();
  renderDashboard();
  event.target.reset();

  showToast("Your goal has been added!");
});

function renderGoals() {
  const container = document.getElementById("goalList");
  const completed = data.goals.filter(goal => goal.completed).length;
  const total = data.goals.length;
  const percent = total ? Math.round(completed / total * 100) : 0;

  document.getElementById("goalProgressText").textContent =
    `${completed} of ${total} completed`;
  document.getElementById("goalPercent").textContent = percent + "%";
  document.getElementById("goalProgressBar").style.width = percent + "%";

  if (!total) {
    container.innerHTML = `<p class="empty-text">Your goals will appear here. Add one to get started!</p>`;
    return;
  }

  container.innerHTML = data.goals.map(goal => `
    <div class="goal-item ${goal.completed ? "completed" : ""}">
      <input type="checkbox" data-goal-check="${goal.id}"
        ${goal.completed ? "checked" : ""} aria-label="Complete goal">
      <div class="goal-item-content">
        <strong>${escapeHTML(goal.title)}</strong>
        <small>Due: ${formatDate(goal.dueDate)}</small>
      </div>
      <button class="delete-button" data-delete-goal="${goal.id}" aria-label="Delete goal">×</button>
    </div>
  `).join("");

  container.querySelectorAll("[data-goal-check]").forEach(input => {
    input.addEventListener("change", () => {
      const goal = data.goals.find(item =>
        item.id === Number(input.dataset.goalCheck)
      );

      if (!goal) return;

      goal.completed = input.checked;
      goal.completedAt = input.checked ? new Date().toISOString() : null;

      saveData();
      renderGoals();
      renderDashboard();

      if (goal.completed) {
        addXP(25, "completing a personal goal");
        addNotification("Goal completed!", `Well done! You completed "${goal.title}".`);
        showToast("Goal completed! +25 XP");
      }
    });
  });

  container.querySelectorAll("[data-delete-goal]").forEach(button => {
    button.addEventListener("click", () => {
      data.goals = data.goals.filter(item =>
        item.id !== Number(button.dataset.deleteGoal)
      );

      saveData();
      renderGoals();
      renderDashboard();
      showToast("Goal deleted.");
    });
  });
}

/* ---------- ACHIEVEMENTS ---------- */

const achievementDefinitions = [
  {
    title: "First Steps",
    icon: "🌱",
    description: "Create your first personal goal.",
    condition: () => data.goals.length >= 1
  },
  {
    title: "Goal Getter",
    icon: "🎯",
    description: "Complete three goals.",
    condition: () => data.goals.filter(item => item.completed).length >= 3
  },
  {
    title: "Project Creator",
    icon: "💻",
    description: "Add your first portfolio project.",
    condition: () => data.projects.length >= 1
  },
  {
    title: "Career Explorer",
    icon: "🧭",
    description: "Complete the career discovery quiz.",
    condition: () => Boolean(data.quizResult)
  },
  {
    title: "Skill Builder",
    icon: "📚",
    description: "Complete your first skill analysis.",
    condition: () => Object.keys(data.skills).length >= 1
  },
  {
    title: "Roadmap Rookie",
    icon: "🗺️",
    description: "Complete your first roadmap milestone.",
    condition: () => Object.values(data.roadmaps).some(steps => steps.some(Boolean))
  },
  {
    title: "Planner Pro",
    icon: "📅",
    description: "Create three study sessions.",
    condition: () => data.sessions.length >= 3
  },
  {
    title: "XP Collector",
    icon: "⭐",
    description: "Earn 100 experience points.",
    condition: () => data.xp >= 100
  },
  {
    title: "Big Achiever",
    icon: "🏆",
    description: "Earn 500 experience points.",
    condition: () => data.xp >= 500
  }
];

function renderAchievements() {
  const container = document.getElementById("achievementGrid");

  container.innerHTML = achievementDefinitions.map(item => {
    const unlocked = item.condition();

    return `
      <article class="achievement-card ${unlocked ? "" : "locked"}">
        <div class="achievement-badge">${unlocked ? item.icon : "🔒"}</div>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
        <span class="category-tag">${unlocked ? "Unlocked" : "Locked"}</span>
      </article>
    `;
  }).join("");

  renderLevel();
}

/* ---------- PORTFOLIO ---------- */

document.getElementById("projectForm").addEventListener("submit", event => {
  event.preventDefault();

  const name = document.getElementById("projectName").value.trim();
  const category = document.getElementById("projectCategory").value;
  const stack = document.getElementById("projectStack").value.trim();
  const description = document.getElementById("projectDescription").value.trim();
  const link = document.getElementById("projectLink").value.trim();

  if (!name) return;

  if (link) {
    try {
      const parsed = new URL(link);
      if (!["http:", "https:"].includes(parsed.protocol)) throw new Error();
    } catch {
      showToast("Please enter a valid project URL.");
      return;
    }
  }

  data.projects.push({
    id: Date.now(),
    name,
    category,
    stack,
    description,
    link
  });

  saveData();
  addActivity(`Added portfolio project: ${name}`);
  addNotification("Project added", `${name} has been added to your portfolio.`);

  renderProjects();
  renderDashboard();
  renderAchievements();
  event.target.reset();

  addXP(20, "adding a portfolio project");
  showToast("Project added to your portfolio!");
});

function renderProjects() {
  const container = document.getElementById("projectGrid");

  if (!data.projects.length) {
    container.innerHTML = `<p class="empty-text">Your projects will appear here. Add your first project!</p>`;
    return;
  }

  container.innerHTML = data.projects.map(project => `
    <article class="career-card project-card">
      <div class="project-banner">✦</div>
      <span class="category-tag">${escapeHTML(project.category)}</span>
      <h3>${escapeHTML(project.name)}</h3>
      <p class="project-description">${escapeHTML(project.description || "A project in progress.")}</p>
      <div class="skill-tags">
        ${escapeHTML(project.stack || "Skills not added").split(",").map(skill =>
          `<span class="skill-tag">${escapeHTML(skill.trim())}</span>`
        ).join("")}
      </div>
      <div class="project-links">
        ${project.link
          ? `<a href="${escapeHTML(project.link)}" target="_blank" rel="noopener noreferrer">View project ↗</a>`
          : "<span class='empty-text'>No link added</span>"}
        <button class="delete-button" data-delete-project="${project.id}" aria-label="Delete project">×</button>
      </div>
    </article>
  `).join("");

  container.querySelectorAll("[data-delete-project]").forEach(button => {
    button.addEventListener("click", () => {
      data.projects = data.projects.filter(item =>
        item.id !== Number(button.dataset.deleteProject)
      );

      saveData();
      renderProjects();
      renderDashboard();
      renderAchievements();
      showToast("Project removed.");
    });
  });
}

/* ---------- CAREER COMPARISON ---------- */

document.getElementById("compareButton").addEventListener("click", () => {
  const first = careers.find(item =>
    item.id === document.getElementById("compareOne").value
  );

  const second = careers.find(item =>
    item.id === document.getElementById("compareTwo").value
  );

  if (!first || !second) return;

  if (first.id === second.id) {
    showToast("Please select two different careers.");
    return;
  }

  const rows = [
    ["Category", first.category, second.category],
    ["Career focus", first.description, second.description],
    ["Important skills", first.skills.join(", "), second.skills.join(", ")],
    ["Typical responsibilities", first.tasks.join("; "), second.tasks.join("; ")]
  ];

  document.getElementById("comparisonResult").innerHTML = `
    <table class="comparison-table">
      <thead>
        <tr><th>Feature</th><th>${first.icon} ${first.name}</th><th>${second.icon} ${second.name}</th></tr>
      </thead>
      <tbody>
        ${rows.map(row => `
          <tr>
            <th>${row[0]}</th>
            <td>${escapeHTML(row[1])}</td>
            <td>${escapeHTML(row[2])}</td>
          </tr>
        `).join("")}
      </tbody>
    </table>
    <p class="empty-text">Both paths offer different opportunities. Explore their skills and learning requirements before choosing a direction.</p>
  `;
});

/* ---------- CAREER ASSISTANT ---------- */

function assistantReply(message) {
  const text = message.toLowerCase();

  if (text.includes("web developer") || text.includes("website") || text.includes("frontend")) {
    return "To explore web development, start with HTML, CSS and JavaScript. Then practise building responsive websites. After that, explore a frontend framework, APIs and backend basics. Add your projects to your portfolio as you learn.";
  }

  if (text.includes("skill") || text.includes("learn")) {
    return "Start by choosing a career direction. Learn its foundational skills one at a time, practise through small projects and review your progress regularly. You can use the Skill Intelligence section to assess your current skills.";
  }

  if (text.includes("portfolio") || text.includes("project")) {
    return "A good student portfolio can include your introduction, technical skills, projects, project descriptions and links to working demos or code repositories. Focus on explaining what you built and what you learned.";
  }

  if (text.includes("data") || text.includes("scientist")) {
    return "For data-related careers, explore Python, statistics, SQL and data visualization. Practise with beginner-friendly datasets and explain your findings through small projects.";
  }

  if (text.includes("design") || text.includes("ui") || text.includes("ux")) {
    return "For UI/UX design, explore colour, typography, layouts, wireframes and user research. Practise using a design tool and build a few case studies explaining your design decisions.";
  }

  if (text.includes("cyber") || text.includes("security")) {
    return "Cybersecurity learning begins with computer fundamentals, networking, operating systems and security principles. Focus on responsible, defensive learning and legal practice environments.";
  }

  if (text.includes("roadmap") || text.includes("plan")) {
    return "Choose a career in Learning Roadmaps to see a sequence of milestones. Break each milestone into smaller learning tasks, practise regularly and update your progress.";
  }

  if (text.includes("java") || text.includes("programming")) {
    return "For programming, begin with variables, data types, conditions, loops, functions and arrays. Practise writing small programs, understand the logic and gradually build projects.";
  }

  if (text.includes("internship") || text.includes("job")) {
    return "Prepare by strengthening your fundamentals, building projects, maintaining a clear portfolio and practising communication. Review internship descriptions carefully and apply only through legitimate opportunities.";
  }

  if (text.includes("hello") || text.includes("hi")) {
    return "Hello! What would you like to explore today: career options, technical skills, project ideas or learning roadmaps?";
  }

  return "That's an interesting question! Start by exploring the Career Explorer and Learning Roadmaps sections. You can also use Skill Intelligence to identify areas to practise. I'm a rule-based demo assistant, so my answers are limited to the topics built into this project.";
}

function sendChatMessage(message) {
  const container = document.getElementById("chatMessages");

  const userBubble = document.createElement("div");
  userBubble.className = "chat-bubble user-message";
  userBubble.textContent = message;
  container.appendChild(userBubble);

  const replyBubble = document.createElement("div");
  replyBubble.className = "chat-bubble assistant-message";
  replyBubble.textContent = assistantReply(message);
  container.appendChild(replyBubble);

  container.scrollTop = container.scrollHeight;
}

document.getElementById("chatForm").addEventListener("submit", event => {
  event.preventDefault();

  const input = document.getElementById("chatInput");
  const message = input.value.trim();

  if (!message) return;

  sendChatMessage(message);
  input.value = "";
});

document.querySelectorAll("[data-prompt]").forEach(button => {
  button.addEventListener("click", () => {
    sendChatMessage(button.dataset.prompt);
  });
});

/* ---------- INITIALIZATION ---------- */

function initializeApp() {
  document.getElementById("todayDate").textContent =
    new Date().toLocaleDateString("en-IN", {
      weekday: "short",
      day: "numeric",
      month: "short",
      year: "numeric"
    });

  populateCareerSelects();
  renderCareers();
  renderQuiz();
  renderSessions();
  renderGoals();
  renderProjects();
  renderAchievements();
  renderNotifications();
  renderDashboard();

  document.getElementById("sessionDate").value = todayString();
  document.getElementById("goalDate").min = todayString();
}

initializeApp();
