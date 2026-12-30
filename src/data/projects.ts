export const profile = {
  name: 'Sachi Singh',
  initials: 'SS',
  title: 'Business Intelligence & Data Analyst',
  location: 'Las Vegas, NV',
  email: 'sachisingh0301@gmail.com',
  githubUrl: 'https://github.com/sachisingh',
  linkedinUrl: 'https://www.linkedin.com/in/sac01',
  photoUrl: '/images/sachi-singh.jpg',
  resumeUrl: '/Sachi_Singh_Resume.pdf',
  summary:
    'BI and Data Analyst with 4+ years of experience in SQL reporting, executive dashboards and AI-powered self-serve analytics across gaming, telecom, finance and healthcare.',
  currently:
    "I'm a Business Intelligence Analyst at Skillz, where I turn data into decisions. Before that, I worked with clients across several industries at Capgemini. I have a master's in Information Management from UIUC and",
  availability: "I'm open to full-time roles.",
};

// Biggest impact is Sachi's own wording; the other figures come from the resume
export const answers: {
  question: string;
  query: string;
  headline: string;
  details: { label: string; value: string; percent?: number }[];
}[] = [
  {
    question: 'Biggest impact',
    query: `SELECT annual_impact, scale
FROM   sachi.career
WHERE  industry = 'telecom'
ORDER BY annual_impact DESC
LIMIT  1;`,
    headline: '$30M+ annual impact',
    details: [
      { label: 'Where', value: 'Customer churn, retention, cost savings' },
      { label: 'Scale', value: 'A US telecom company with 100M+ customers' },
      { label: 'Example', value: 'Identified promotional leakage and retention optimization opportunities' },
    ],
  },
  {
    question: 'AI work',
    query: `SELECT built, users, result
FROM   sachi.projects
WHERE  tool = 'Claude'
  AND  type = 'self-serve';`,
    headline: '~25% less reliance on BI',
    details: [
      { label: 'Built', value: 'Self-serve analytics platform with Claude' },
      { label: 'Used by', value: '100+ stakeholders' },
      { label: 'Result', value: 'Up to 90% faster insights for senior leadership' },
    ],
  },
  {
    question: 'Cost savings',
    query: `SELECT SUM(savings) AS saved
FROM   sachi.projects
WHERE  client = 'Fortune 500'
GROUP BY year;`,
    headline: '$2.3M+ saved a year',
    details: [
      { label: 'How', value: 'Snowflake optimization, pipeline redesign and automated Tableau governance' },
      { label: 'Cut', value: '25% of infrastructure costs by moving to AWS' },
      { label: 'Client', value: 'A Fortune 500 company' },
    ],
  },
  {
    question: 'Speed',
    query: `SELECT metric, gain_pct
FROM   sachi.improvements
WHERE  company = 'Capgemini'
ORDER BY gain_pct DESC;`,
    headline: 'Dashboards load 75% faster',
    details: [
      { label: 'Dashboards', value: '75% faster loading', percent: 75 },
      { label: 'Pipelines', value: '35% less run time', percent: 35 },
      { label: 'Queries', value: '30% less response time', percent: 30 },
    ],
  },
  {
    question: 'Why hire me?',
    query: `SELECT industries,
       education,
       skills
FROM   sachi.profile
WHERE  experience >= 4;`,
    headline: '4+ years in BI and data',
    details: [
      { label: 'Industries', value: 'Gaming, telecom, finance, healthcare' },
      { label: 'Education', value: "Master's in Information Management, UIUC" },
      { label: 'Skills', value: 'Snowflake, SQL, Power BI, Tableau, Claude, Claude Code' },
    ],
  },
];

// Figures come from the resume, except $30M+ (see answers)
export const services: {
  title: string;
  result: string;
  description: string;
  tools: string[];
}[] = [
  {
    title: 'SQL Analysis',
    result: '$30M+ yearly impact on promos and churn',
    description:
      'Queries across millions of records that show what changed, why it changed and what to do next.',
    tools: ['SQL', 'Python', 'Snowflake', 'PostgreSQL', 'BigQuery', 'Redshift'],
  },
  {
    title: 'Executive Dashboards',
    result: '20+ dashboards for leadership',
    description:
      'Clear views of the business for leaders, including multiple dashboards built with Claude.',
    tools: ['Tableau', 'Power BI', 'DAX', 'Looker Studio', 'Excel', 'Claude'],
  },
  {
    title: 'Reporting Automation',
    result: '1,500+ hours saved a year',
    description:
      'Manual spreadsheets replaced by reports that run on their own, many automated with AI.',
    tools: ['Python', 'ETL', 'Power Query', 'Excel VBA', 'AWS', 'Claude', 'Generative AI'],
  },
  {
    title: 'KPI Design',
    result: '12% more lapsed players back',
    description:
      'Metric definitions unified across teams, with KPIs calculated from databases and tracked for revenue growth and customer retention.',
    tools: ['SQL', 'Cohort analysis', 'Scenario analysis', 'Churn analysis', 'Forecasting', 'A/B testing'],
  },
  {
    title: 'Data Quality',
    result: '5 data sources unified into 1',
    description:
      'Scattered sources cleaned, matched and reconciled into numbers everyone can trust.',
    tools: ['SQL', 'Pandas', 'Tableau Prep', 'Reconciliation', 'Governance'],
  },
  {
    title: 'Stakeholder Reporting',
    result: '~25% less reliance on BI',
    description:
      'Business questions turned into plain answers through clear reports and AI self-serve tools.',
    tools: ['Claude', 'Claude Code', 'LLMs', 'Natural language queries'],
  },
];

export interface Project {
  id: string;
  title: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  dashboards?: { title: string; src: string }[];
  highlights: string[];
  category: 'data-science' | 'analytics' | 'engineering';
}

export const projects: Project[] = [
  {
    id: 'hpv-trends',
    title: 'Global Analysis of HPV Trends and Strategies for Prevention',
    description: 'Four interactive Tableau dashboards on HPV vaccination, screening, incidence and mortality, built with a team of four from CDC and HPV Information Centre data.',
    techStack: ['Python', 'Tableau', 'Tableau Prep', 'Excel'],
    dashboards: [
      { title: 'Incidence & mortality', src: '/images/projects/hpv-trends.jpg' },
      { title: 'U.S. coverage', src: '/images/projects/hpv-usa-coverage.jpg' },
      { title: 'Prevention', src: '/images/projects/hpv-prevention.jpg' },
      { title: 'Under-15s', src: '/images/projects/hpv-under-15.png' }
    ],
    highlights: [
      'Cleaned and combined global indicators covering 40 countries',
      'Showed that first-dose coverage for boys trailed girls in 5 of the 6 countries compared'
    ],
    category: 'analytics'
  },
  {
    id: 'music-mental-health',
    title: 'Analysis of Mental Health Based on Music',
    description: 'Tableau dashboards exploring how genre, age and listening time relate to self-reported anxiety, depression, insomnia and OCD. I worked on the data cleaning, analysis and dashboards for this group project.',
    techStack: ['Tableau', 'Excel', 'Data Cleaning'],
    dashboards: [
      { title: 'Age & listening habits', src: '/images/projects/music-age.png' }
    ],
    highlights: [
      'Compared 16 music genres across age groups and streaming services',
      '545 of 736 respondents said music improved their mental health'
    ],
    category: 'analytics'
  },
  {
    id: 'electricity-forecasting',
    title: 'U.S. Electricity Efficiency Forecasting & Analytics',
    description: 'State- and fuel-level efficiency analysis of EIA records, with SQL queries and a Tableau dashboard over data stored in AWS S3.',
    techStack: ['Python', 'SQL', 'Tableau', 'AWS S3'],
    highlights: [
      'Analyzed 4.34M+ records by state and fuel type',
      'Benchmarked 4 ML forecasting models using RMSE, MAE and Bias'
    ],
    category: 'data-science'
  },
  {
    id: 'conagra-meat-substitutes',
    title: 'Data-Driven Strategy for Conagra’s Meat Substitutes Category',
    description: 'Regression models in Python to optimize Conagra’s meat-alternatives strategy, with findings presented in Tableau.',
    techStack: ['Python', 'Machine Learning', 'Tableau'],
    highlights: [
      'Designed Random Forest and Neural Network regression models',
      'Improved prediction accuracy by 36%'
    ],
    category: 'data-science'
  },
  {
    id: 'sentiment-analysis',
    title: 'Sentiment Analysis Project in R',
    description: 'Lexicon-based sentiment analysis of Amazon reviews in R, published in IJSREM (ISSN 2582-3930) in April 2021.',
    techStack: ['R', 'janeaustenr', 'Sentiment Analysis', 'Word Clouds'],
    highlights: [
      'Scored review sentiment with lexicon-based methods and the janeaustenr package',
      'Turned the results into word clouds that are easy to read'
    ],
    category: 'data-science'
  },
  {
    id: 'parkinsons-detection',
    title: 'Early Detection of Parkinson’s Disease Using Machine Learning Models',
    description: 'Machine learning models that predict early Parkinson’s disease from patient data, using engineered statistical features and normalized records.',
    techStack: ['Machine Learning', 'XGBoost', 'Random Forest', 'SVM'],
    highlights: [
      'Reached 94.87% detection accuracy with XGBoost',
      'Outperformed Random Forest, SVM, KNN and Decision Tree'
    ],
    category: 'data-science'
  }
];

// Same five groups as the resume, plus the tools in use today
export const skills = {
  languages: ['SQL', 'Python', 'R', 'Java', 'C++'],
  visualization: ['Power BI (DAX, Power Query)', 'Tableau', 'Tableau Prep', 'Excel (VBA, Power Query)', 'Looker Studio', 'Microsoft Office'],
  cloud: ['Snowflake', 'MySQL', 'AWS (S3, EC2, Redshift, Lambda)', 'BigQuery', 'PostgreSQL', 'SQLite', 'MongoDB'],
  ai: ['Claude', 'Claude Code', 'Generative AI', 'LLMs', 'AI Agents', 'Prompt Engineering', 'RAG', 'NLQ', 'ChatGPT', 'GitHub Copilot', 'Cursor', 'Gemini'],
  libraries: ['Pandas', 'NumPy', 'Scikit-learn', 'XGBoost', 'PySpark', 'Matplotlib', 'Seaborn', 'Git', 'Jira', 'Agile', 'Scrum'],
  now: ['Tableau', 'Snowflake', 'SQL', 'Claude', 'Claude Code', 'Git', 'Confluence']
};

// **text** in a highlight shows in bold
export const experience: {
  title: string;
  company: string;
  location: string;
  period: string;
  logo?: string;
  tools: string[];
  highlights: string[];
}[] = [
  {
    title: 'Business Intelligence Analyst',
    company: 'Skillz Inc.',
    location: 'Las Vegas, NV',
    period: 'Jan 2026 - Present',
    logo: '/images/skillz.png',
    tools: ['SQL', 'Python', 'Snowflake', 'Tableau', 'Claude', 'LLMs'],
    highlights: [
      '**Lifted lapsed-player reactivation by 12%** through targeted offers validated with A/B and hypothesis testing',
      'Built a **self-serve AI analytics platform** that answers natural-language questions and generates weekly reports via Claude, cutting BI dependency by ~25% across 100+ stakeholders'
    ]
  },
  {
    title: 'Analytics & AI Consultant',
    company: 'Business Intelligence Group',
    location: 'Champaign, IL',
    period: 'Aug 2025 - Dec 2025',
    logo: '/images/big.png',
    tools: ['SQL', 'Tableau', 'Power BI', 'Python'],
    highlights: [
      'Evaluated **65K+ annual in-flight medical events** and benchmarked 4 major airlines to inform a 6-phase product roadmap for a South Korean digital health client',
      'Assessed AI feasibility for in-flight health monitoring, recommending models and devices projected to cut diversions by 25–35% and **save airlines $3–5M annually**'
    ]
  },
  {
    title: 'Course Assistant',
    company: 'iSchool at Illinois',
    location: 'Champaign, IL',
    period: 'Aug 2025 - Dec 2025',
    logo: '/images/ischool.png',
    tools: ['SQL', 'Tableau', 'Power BI', 'SAP', 'ETL'],
    highlights: [
      'Supported coursework evaluation for **IS 525: Data Warehousing and Business Intelligence**',
      'Covered data warehousing concepts, ETL processes and BI platforms such as Tableau, Power BI and SAP'
    ]
  },
  {
    title: 'Data Analyst',
    company: 'Capgemini',
    location: 'Mumbai, MH',
    period: 'Jul 2021 - Aug 2024',
    logo: '/images/capgemini.png',
    tools: ['SQL', 'Python', 'Snowflake', 'Power BI', 'AWS', 'Excel VBA'],
    highlights: [
      '**Reduced churn by 8%** for a U.S. telecom client by analyzing 2M+ customer records to identify key churn drivers',
      'Owned the migration of 100+ legacy Excel reports to AWS and Power BI, with **dashboards loading 75% faster** for 500+ daily users and infrastructure costs down 25%'
    ]
  },
  {
    title: 'Data Analyst Intern',
    company: 'Diesel Locomotive Works',
    location: 'India',
    period: 'Jan 2021 - Jun 2021',
    tools: ['Python', 'SQL', 'Tableau', 'Excel VBA', 'SCADA'],
    highlights: [
      'Improved data extraction, transformation and visualization for **10,000+ locomotives** using Python, Excel and Tableau, streamlining scheduling workflows by 20%',
      'Streamlined data workflows with Python, SQL and SCADA, **reducing repetitive tasks by 60%** and improving real-time system monitoring'
    ]
  }
];

export const education: {
  school: string;
  degree: string;
  period: string;
  gpa: string;
  logo: string;
  highlights: string[];
  courses: string[];
}[] = [
  {
    school: 'University of Illinois Urbana-Champaign',
    degree: 'Master of Science in Information Management',
    period: 'Aug 2024 - May 2026',
    gpa: '4.0',
    logo: '/images/ischool.png',
    highlights: [
      'Phi Kappa Phi honor society, top 10% of graduate students',
      'Course Assistant for Data Warehousing and Business Intelligence',
      'Analytics & AI Consultant with Business Intelligence Group (BIG)'
    ],
    courses: ['Data Warehousing & BI', 'Database Design', 'Methods of Data Science', 'Cloud Machine Learning', 'Applied Business Research']
  },
  {
    school: 'University of Mumbai',
    degree: 'Bachelor of Engineering in Electronics and Telecommunication',
    period: 'Aug 2017 - Jun 2021',
    gpa: '3.5',
    logo: '/images/mumbai.png',
    highlights: [
      'Published a research paper on sentiment analysis in IJSREM',
      'Technical Head of the IEEE Student Committee',
      'Member of Unnat Bharat Abhiyan, a national rural development program'
    ],
    courses: ['Database Management Systems', 'Image Processing & Machine Vision', 'Data Compression & Encryption', 'Java Programming']
  }
];
