export interface EducationItem {
  id: string;
  degree: string;
  specialization?: string;
  institution: string;
  location: string;
  period: string;
  highlights: string[];
  photos?: string[];
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  location?: string;
  period?: string;
  periodNote?: string;
  badge?: string;
  responsibilities: string[];
  skillsHighlighted: string[];
  certificateUrl?: string;
  certificateLabel?: string;
  secondaryCertificateUrl?: string;
  secondaryCertificateLabel?: string;
}

export interface SkillCategory {
  id: string;
  title: string;
  accent: "purple" | "blue" | "cyan" | "emerald";
  description: string;
  skills: string[];
}

export type ProjectCategory =
  | "All"
  | "Data Analytics"
  | "Machine Learning"
  | "Deep Learning"
  | "Generative AI"
  | "NLP"
  | "RAG & AI Agents"
  | "API & Backend";

export interface ProjectItem {
  id: string;
  title: string;
  categories: Exclude<ProjectCategory, "All">[];
  problemStatement: string;
  technologies: string[];
  contribution: string;
  methodology: string;
  results: string;
  githubUrl: string;
  liveDemoUrl?: string;
  accent: "purple" | "blue" | "cyan";
}

export interface GalleryPhoto {
  id: string;
  src: string;
  title: string;
  caption: string;
  group: "Sheryians P-23" | "MBA — Bansal Institute";
  tag: string;
}

export interface CertificateItem {
  id: string;
  organization: string;
  title: string;
  subtitle: string;
  completionDate: string;
  fileUrl: string;
  fileType: "image" | "pdf";
  verifiedNote: string;
}

export const PERSONAL_INFO = {
  name: "Fayza Khan",
  shortHandle: "fayza@genai-lab",
  title: "Data Analyst | Data Science Enthusiast | GenAI Explorer",
  resumeHeadline: "Data Analyst | Data Science | Business & Finance Analytics",
  location: "Bhopal, Madhya Pradesh, India",
  email: "fayzakhan172@gmail.com",
  linkedin: "https://www.linkedin.com/in/fayza-khan-b44b3b360",
  github: "https://github.com/fayzakhan172-sys",
  resumeUrl: "/resume/Fayza-Khan-Resume.pdf",
  portraitUrl: "/images/fayza-portrait.jpg",
  objective:
    "Combining Data Analytics, Artificial Intelligence, Machine Learning, and Business Understanding to solve real-world problems.",
  identityTagline:
    "From Commerce and Business Operations to Data Analytics, Data Science, and Generative AI.",
  aboutParagraphs: [
    "My journey began in Commerce and Computer Applications, followed by an MBA in Human Resource Management & Banking and Finance — grounding me in how businesses operate, measure performance, and serve customers.",
    "Across roles in customer support, supplier coordination, and international e-commerce payment operations, I worked closely with real operational data, SLA/TAT metrics, Shopify workflows, and payment dispute investigations.",
    "Driven by curiosity for deeper problem-solving, I transitioned into Data Analytics, Data Science, and Generative AI — completing intensive Data Science training (P-23 Batch at Sheryians Coding School) and a 6-month Paid Data Analyst Internship at Sriyaan Technologies, where I worked on large datasets (~1M rows), SQL analytics, Power BI dashboards, Machine Learning, NLP, and GenAI tooling.",
  ],
  aboutHighlights: [
    {
      label: "Analytical Thinking",
      detail: "Data cleaning, EDA, statistical correlation, and turning raw ~1M-row datasets into clear insights.",
    },
    {
      label: "Business Understanding",
      detail: "B.Com + MBA (HRM & Banking/Finance) combined with real-world e-commerce and client operations.",
    },
    {
      label: "Technical Learning",
      detail: "Python, SQL, Power BI, Scikit-learn, Deep Learning, NLP, LangChain, LangGraph, and FastAPI.",
    },
    {
      label: "Problem Solving",
      detail: "End-to-end execution from root-cause payment investigation to ML classification models.",
    },
  ],
};

export const EDUCATION: EducationItem[] = [
  {
    id: "mba-bansal",
    degree: "MBA (Master of Business Administration)",
    specialization: "Human Resource Management & Banking and Finance",
    institution: "Bansal Institute of Research & Technology",
    location: "Bhopal, Madhya Pradesh",
    period: "2024 – 2026",
    highlights: [
      "Dual focus on Human Resource Management and Banking & Finance.",
      "Bridged business strategy, financial reasoning, and data-driven decision making.",
      "Participated in Deeksharambh 2026 and campus cohort activities.",
    ],
    photos: [
      "/images/mba/mba-group-1.jpg",
      "/images/mba/mba-deeksharambh.jpg",
      "/images/mba/mba-faculty-group.jpg",
    ],
  },
  {
    id: "bcom-geetanjali",
    degree: "B.Com (Computer Applications)",
    specialization: "Commerce & Computer Applications",
    institution: "Government Geetanjali Girls College",
    location: "Bhopal, Madhya Pradesh",
    period: "2021 – 2024",
    highlights: [
      "Built a strong foundation in accounting, commerce, and computer applications.",
      "Developed early interest in structured data, databases, and business software.",
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sriyaan-technologies",
    company: "Sriyaan Technologies Pvt. Ltd.",
    role: "Data Analyst Intern (Paid)",
    location: "Remote",
    period: "May 2026 – Oct 2026",
    periodNote: "Completed • 6 Months • Issued 31 October 2026",
    badge: "Verified Internship",
    responsibilities: [
      "Cleaned, transformed, and validated datasets (including a ~1 million-row dataset) using Python, Pandas, and NumPy to prepare analysis-ready data.",
      "Performed Exploratory Data Analysis (EDA) to identify patterns, trends, and data-quality issues; documented findings in Jupyter Notebook.",
      "Wrote MySQL queries (filtering, joins, aggregation) to extract and analyze data for business questions.",
      "Built Power BI dashboards and Excel reports summarizing key metrics for business reporting.",
      "Created Matplotlib and Seaborn visualizations and applied descriptive statistics and correlation analysis to support data-driven insights.",
    ],
    skillsHighlighted: ["Python", "Pandas", "NumPy", "MySQL", "Power BI", "Excel", "EDA"],
    certificateUrl: "/certificates/sriyaan-experience-certificate.pdf",
    certificateLabel: "View Experience Certificate",
  },
  {
    id: "technotask",
    company: "TechnoTask Business Solutions",
    role: "Customer Support Executive / Supplier Support Executive",
    location: "Bhopal, India",
    period: "August 2022 – September 2024",
    badge: "Client & Supplier Support",
    responsibilities: [
      "Handled customer and supplier support across email and chat channels with professionalism and clarity.",
      "Resolved supplier-related queries and managed issue resolution and escalation workflows.",
      "Monitored Service Level Agreements (SLA) and Turnaround Time (TAT) metrics consistently.",
      "Coordinated with internal cross-functional teams to deliver timely solutions and maintain strong customer relationships.",
    ],
    skillsHighlighted: ["Client Management", "Supplier Support", "SLA & TAT", "Escalation Handling", "Team Coordination"],
  },
  {
    id: "ecom-birds",
    company: "Ecom Birds",
    role: "E-commerce Operations / E Commerce Support Representative",
    location: "Bhopal, India",
    period: "22 November 2024 – 20 September 2025",
    badge: "E-Commerce Ops",
    responsibilities: [
      "Managed Shopify product listings, catalog accuracy, and ongoing product and store updates.",
      "Handled end-to-end order management, customer delivery tracking, and refund processing workflows.",
      "Maintained and updated customer records, worked with spreadsheets, and verified Customer Service team updates.",
      "Coordinated customer and client communication and supported payment-related and backend operations.",
    ],
    skillsHighlighted: ["Shopify", "Order Management", "Spreadsheets", "Delivery Tracking", "Client Communication"],
    certificateUrl: "/certificates/ecombirds-experience-letter.pdf",
    certificateLabel: "View Experience Letter",
  },
  {
    id: "gg-commerce",
    company: "GG Commerce (GG E-commerce LLC)",
    role: "E-commerce Operations / Customer Support Executive",
    location: "Bhopal, India",
    period: "7 November 2025 – 31 January 2026",
    periodNote: "Fixed-Term Contract Completed • Issued 02 Feb 2026",
    badge: "International Payments & Ops",
    responsibilities: [
      "Managed e-commerce business operations and international client communication over email and Slack.",
      "Handled international payment coordination, including PayPal dispute handling and Airwallex payment operations.",
      "Validated transaction records and refunds to deliver accurate dispute resolutions and resolve order-related concerns.",
      "Maintained high customer satisfaction under pressure while analyzing recurring operational issues to improve efficiency.",
    ],
    skillsHighlighted: ["PayPal Disputes", "Airwallex", "International Clients", "Payment Reconciliation", "Customer Support"],
    certificateUrl: "/certificates/gg-commerce-experience-letter.pdf",
    certificateLabel: "View Experience Letter",
    secondaryCertificateUrl: "/certificates/gg-commerce-relieving-letter.pdf",
    secondaryCertificateLabel: "View Relieving Letter",
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    title: "Programming",
    accent: "cyan",
    description: "Core languages for querying, transforming, and automating analytical workflows.",
    skills: ["Python", "SQL", "MySQL"],
  },
  {
    id: "data-analytics",
    title: "Data Analytics & Statistics",
    accent: "blue",
    description: "Preparing large-scale datasets and extracting statistically grounded insights.",
    skills: [
      "Pandas",
      "NumPy",
      "Data Cleaning",
      "Data Transformation",
      "Exploratory Data Analysis (EDA)",
      "Descriptive Statistics",
      "Correlation Analysis",
      "Variance & Standard Deviation",
      "Hypothesis Testing Basics",
    ],
  },
  {
    id: "data-viz",
    title: "Data Visualization & BI",
    accent: "purple",
    description: "Executive dashboards and clear visual storytelling for business stakeholders.",
    skills: ["Power BI", "Excel", "Matplotlib", "Seaborn", "Dashboards", "Business Reporting"],
  },
  {
    id: "ml-dl",
    title: "Machine Learning & Deep Learning",
    accent: "cyan",
    description: "Predictive modeling, classification pipelines, and neural network architectures.",
    skills: ["Machine Learning", "Scikit-learn", "Deep Learning (DL)", "ANN", "CNN", "LSTM"],
  },
  {
    id: "genai-nlp",
    title: "Generative AI & NLP",
    accent: "purple",
    description: "Modern LLM orchestration, retrieval pipelines, and natural language processing.",
    skills: [
      "Generative AI (GenAI)",
      "Prompt Engineering",
      "NLP",
      "LangChain",
      "LangGraph",
      "RAG",
      "LLMs",
      "AI Agents",
      "Groq API",
    ],
  },
  {
    id: "backend-tools",
    title: "Backend & Deployment Tools",
    accent: "emerald",
    description: "APIs, interactive ML apps, notebooks, and version-controlled engineering.",
    skills: [
      "FastAPI",
      "REST APIs",
      "Python Backend Development",
      "Streamlit",
      "Jupyter Notebook",
      "Google Colab",
      "VS Code",
      "Git",
      "GitHub",
    ],
  },
];

export const PROJECT_CATEGORIES: ProjectCategory[] = [
  "All",
  "Data Analytics",
  "Machine Learning",
  "Deep Learning",
  "Generative AI",
  "NLP",
  "RAG & AI Agents",
  "API & Backend",
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "fake-job-detector",
    title: "Fake Job Detector",
    categories: ["Machine Learning", "NLP"],
    problemStatement:
      "Online job portals often contain fraudulent job postings that put applicants at risk of scams and data theft.",
    technologies: ["Python", "NLP", "Scikit-learn", "TF-IDF", "Streamlit"],
    contribution:
      "Cleaned and analyzed job posting datasets, engineered TF-IDF text features, trained and compared classification models, and built an interactive Streamlit web interface.",
    methodology:
      "Applied text preprocessing, vectorization via TF-IDF, model comparison across multiple classifiers, and evaluation using accuracy, precision, and recall metrics.",
    results:
      "Delivered an interactive web app where users can paste any job description and receive an instant real-vs-fake prediction.",
    githubUrl: "https://github.com/fayzakhan172-sys",
    accent: "purple",
  },
  {
    id: "netflix-eda",
    title: "Netflix Data Cleaning & Analysis",
    categories: ["Data Analytics"],
    problemStatement:
      "Raw streaming catalog datasets contain missing values, inconsistent formats, and hidden content distribution trends.",
    technologies: ["Python", "Pandas", "NumPy", "Matplotlib", "Seaborn"],
    contribution:
      "Executed end-to-end data cleaning, handled missing/malformed entries, and built visual EDA charts to surface catalog insights.",
    methodology:
      "Standardized release years, ratings, genres, and country fields in Pandas, followed by univariate and bivariate visual analysis.",
    results:
      "Uncovered clear patterns in Movies vs. TV Shows growth, top producing regions, and rating distributions.",
    githubUrl: "https://github.com/fayzakhan172-sys",
    accent: "cyan",
  },
  {
    id: "sentiment-analysis",
    title: "Sentiment Analysis",
    categories: ["NLP", "Machine Learning"],
    problemStatement:
      "Manual review of customer feedback and text data does not scale when businesses need fast sentiment signals.",
    technologies: ["Python", "NLP", "Machine Learning", "Scikit-learn"],
    contribution:
      "Built an NLP preprocessing and classification pipeline to categorize text sentiment using supervised machine learning.",
    methodology:
      "Performed tokenization, noise removal, feature extraction, and supervised classifier training for multi-sample text evaluation.",
    results:
      "Automated sentiment classification pipeline capable of predicting positive/negative text polarity consistently.",
    githubUrl: "https://github.com/fayzakhan172-sys",
    accent: "blue",
  },
  {
    id: "power-bi-reporting",
    title: "Power BI Dashboards & Business Reporting",
    categories: ["Data Analytics"],
    problemStatement:
      "Stakeholders need consolidated, visual KPI summaries rather than fragmented raw spreadsheets.",
    technologies: ["Power BI", "Excel", "Business Reporting", "Data Modeling"],
    contribution:
      "Designed interactive Power BI dashboards and structured Excel summary reports aligned with business metrics.",
    methodology:
      "Modeled clean analytical tables, crafted KPI cards and trend visuals, and organized drill-down views for decision makers.",
    results:
      "Streamlined business reporting so teams can monitor key operational and analytical indicators at a glance.",
    githubUrl: "https://github.com/fayzakhan172-sys",
    accent: "purple",
  },
  {
    id: "sql-data-analysis",
    title: "SQL Data Analysis",
    categories: ["Data Analytics"],
    problemStatement:
      "Relational business datasets require structured querying to answer ad-hoc analytical questions accurately.",
    technologies: ["SQL", "MySQL", "Joins", "Aggregations"],
    contribution:
      "Wrote analytical SQL queries covering multi-table joins, filtering, grouping, and aggregation logic.",
    methodology:
      "Translated business questions into structured relational queries to extract, summarize, and verify key metrics.",
    results:
      "Produced repeatable query workflows for fast insight extraction from relational tables.",
    githubUrl: "https://github.com/fayzakhan172-sys",
    accent: "cyan",
  },
  {
    id: "python-app-systems",
    title: "Python Application Projects",
    categories: ["API & Backend"],
    problemStatement:
      "Core record-keeping workflows like banking transactions, student admissions, and seat bookings need reliable structured logic.",
    technologies: ["Python", "Modular Programming", "Data Structures"],
    contribution:
      "Developed three structured Python systems: Bank Management System, Student Admission Management System, and Book My Seat System.",
    methodology:
      "Designed modular Python workflows handling record creation, validation, transaction tracking, and booking state updates.",
    results:
      "Built practical end-to-end CLI/application systems demonstrating clean Python logic for real-world operational use cases.",
    githubUrl: "https://github.com/fayzakhan172-sys",
    accent: "blue",
  },
];

export const SHERYIANS_JOURNEY = {
  heading: "10 Months of Learning, Growth & Memories",
  subheading: "People Who Made My Learning Journey Special",
  institute: "Sheryians Coding School",
  batch: "P-23 Batch",
  domain: "Data Science Domain",
  duration: "March 24, 2026 – December 19, 2026",
  highlights: [
    "Completed intensive 10-month Data Science bootcamp training in Python, Data Science, MySQL, Machine Learning, Deep Learning, and Generative AI.",
    "Learned side-by-side with supportive batchmates and mentors who turned complex algorithms and debugging sessions into unforgettable classroom memories.",
    "Celebrated our P-23 growth journey together—moving from foundational Python syntax to building real ML, NLP, and GenAI applications.",
  ],
  conceptsLearned: [
    "Python & Data Structures",
    "MySQL & Relational Queries",
    "Pandas, NumPy & EDA",
    "Statistics & Hypothesis Testing",
    "Machine Learning & Scikit-learn",
    "ANN, CNN, LSTM & NLP",
    "LLMs, RAG, LangChain & AI Agents",
  ],
};

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "p23-1",
    src: "/images/sheryians/p23-class-1.jpg",
    title: "P-23 Data Science Batch & Mentors",
    caption:
      "Sheryians Coding School P-23 classroom memory—standing together in front of the smartboard after an inspiring session.",
    group: "Sheryians P-23",
    tag: "Classroom & Mentors",
  },
  {
    id: "p23-2",
    src: "/images/sheryians/p23-class-2.jpg",
    title: "Sheryians P-23 Squad Celebration",
    caption:
      "People who made my 10-month Data Science learning journey unforgettable—laughter, teamwork, and shared milestones.",
    group: "Sheryians P-23",
    tag: "Batchmates",
  },
  {
    id: "mba-1",
    src: "/images/mba/mba-group-1.jpg",
    title: "Bansal Institute MBA Cohort",
    caption:
      "With classmates and faculty at Bansal Group of Institutes during our MBA journey in Bhopal.",
    group: "MBA — Bansal Institute",
    tag: "MBA Cohort",
  },
  {
    id: "mba-2",
    src: "/images/mba/mba-deeksharambh.jpg",
    title: "Deeksharambh 2026 Celebration",
    caption:
      "High energy and cohort spirit at the Deeksharambh 2026 event at Bansal Institute of Research & Technology.",
    group: "MBA — Bansal Institute",
    tag: "Deeksharambh 2026",
  },
  {
    id: "mba-3",
    src: "/images/mba/mba-faculty-group.jpg",
    title: "MBA Batch & Faculty Mentors",
    caption:
      "Formal cohort photograph with our respected MBA faculty members at Bansal Institute, Bhopal.",
    group: "MBA — Bansal Institute",
    tag: "Faculty & Peers",
  },
];

export const CERTIFICATES: CertificateItem[] = [
  {
    id: "sheryians-cert",
    organization: "Sheryians Coding School",
    title: "Certificate of Excellence — Python with Data Science and MySQL",
    subtitle: "Bootcamp Training (Mar 24, 2026 – Dec 19, 2026) • Signed by Harsh Sharma, Director",
    completionDate: "22 December 2026",
    fileUrl: "/certificates/sheryians-certificate.jpg",
    fileType: "image",
    verifiedNote: "QR Verified Certificate",
  },
  {
    id: "sriyaan-cert",
    organization: "Sriyaan Technologies Pvt. Ltd.",
    title: "Data Analyst Internship Experience Certificate",
    subtitle: "Paid Data Analyst Intern (Remote • May 2026 – Oct 2026) • Signed by Ramakant Yadav, Director",
    completionDate: "31 October 2026",
    fileUrl: "/certificates/sriyaan-experience-certificate.pdf",
    fileType: "pdf",
    verifiedNote: "Official Experience Letter",
  },
  {
    id: "gg-experience-cert",
    organization: "GG E-commerce LLC",
    title: "Job Experience Letter — Customer Support Executive",
    subtitle: "Fixed-term contract (7 Nov 2025 – 31 Jan 2026) • Signed by Yash Kandpal, CEO",
    completionDate: "02 February 2026",
    fileUrl: "/certificates/gg-commerce-experience-letter.pdf",
    fileType: "pdf",
    verifiedNote: "Verified Experience Letter",
  },
  {
    id: "gg-relieving-cert",
    organization: "GG E-commerce LLC",
    title: "Relieving Letter — Customer Support Executive",
    subtitle: "Completed contract (7 Nov 2025 – 31 Jan 2026) • Signed by Yash Kandpal, CEO",
    completionDate: "02 February 2026",
    fileUrl: "/certificates/gg-commerce-relieving-letter.pdf",
    fileType: "pdf",
    verifiedNote: "Official Relieving Letter",
  },
  {
    id: "ecombirds-cert",
    organization: "Ecombirds",
    title: "Experience Letter — E Commerce Support Representative",
    subtitle: "Tenure: 22 Nov 2024 – 20 Sep 2025 • Signed by Purna Tripathi (CEO) & Parul Singh (HR)",
    completionDate: "20 September 2025",
    fileUrl: "/certificates/ecombirds-experience-letter.pdf",
    fileType: "pdf",
    verifiedNote: "Verified Experience Letter",
  },
];

export const BEYOND_WORK = [
  {
    title: "Bridging Business & AI",
    description:
      "Having studied Commerce and an MBA in HRM & Banking and Finance, I naturally look at every dataset and AI workflow through real business outcomes.",
  },
  {
    title: "Continuous Learner",
    description:
      "From mastering SQL joins and Power BI KPIs to exploring LangChain, LangGraph, RAG, and AI Agents, I actively stay curious about emerging technologies.",
  },
  {
    title: "Collaborative & People-First",
    description:
      "Years of client communication, international payment coordination, and learning alongside my P-23 batchmates taught me empathy, clarity, and teamwork.",
  },
  {
    title: "Creative Problem Solver",
    description:
      "Whether organizing messy operational workflows or designing interactive ML tools like Fake Job Detector, I enjoy turning ambiguity into clean structure.",
  },
];
