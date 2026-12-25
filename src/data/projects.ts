export const profile = {
  name: 'Sachi Singh',
  initials: 'SS',
  title: 'Business Intelligence & Data Analyst',
  location: 'Las Vegas, NV',
  email: 'sachisingh0301@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/sac01',
  githubUrl: 'https://github.com/sachisingh',
  resumeUrl: '/Sachi_Singh_Resume.pdf',
  summary:
    'BI and Data Analyst with 4+ years of experience, building AI-powered dashboards and self-serve analytics on a governed Snowflake semantic layer.',
  stats: [
    { value: '$6.1M+', label: 'Annual impact' },
    { value: '4+', label: 'Years experience' },
    { value: '30M+', label: 'User platform' },
  ],
};

export interface Project {
  id: string;
  title: string;
  description: string;
  stat: { value: string; label: string };
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  dashboards?: { title: string; src: string }[];
  highlights: string[];
  category: 'data-science' | 'analytics' | 'engineering';
}

export const projects: Project[] = [
  {
    id: 'electricity-forecasting',
    title: 'U.S. Electricity Efficiency Forecasting & Analytics',
    description: 'State- and fuel-level efficiency analysis of EIA records, with SQL queries and a Tableau dashboard over data stored in AWS S3.',
    stat: { value: '4.34M+', label: 'EIA records' },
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
    stat: { value: '36%', label: 'Better prediction accuracy' },
    techStack: ['Python', 'Machine Learning', 'Tableau'],
    highlights: [
      'Designed Random Forest and Neural Network regression models',
      'Improved prediction accuracy by 36%'
    ],
    category: 'data-science'
  },
  {
    id: 'hpv-trends',
    title: 'Global Analysis of HPV Trends and Strategies for Prevention',
    description: 'Four interactive Tableau dashboards on HPV vaccination, screening, incidence and mortality, built with a team of four from CDC and HPV Information Centre data.',
    stat: { value: '528K', label: 'People tested' },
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
    stat: { value: '736', label: 'Survey responses' },
    techStack: ['Tableau', 'Excel', 'Data Cleaning'],
    dashboards: [
      { title: 'Age & listening habits', src: '/images/projects/music-age.png' }
    ],
    highlights: [
      'Compared 16 music genres across age groups and streaming services',
      '545 of 736 respondents said music improved their mental health'
    ],
    category: 'analytics'
  }
];

export const skills = {
  languages: ['SQL', 'Python', 'R'],
  libraries: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'PySpark', 'XGBoost', 'Git', 'Jira', 'Agile', 'Scrum'],
  visualization: ['Tableau', 'Tableau Prep', 'Power BI (DAX, Power Query)', 'Excel (VBA, Power Query)', 'Looker Studio', 'Microsoft Office'],
  cloud: ['Snowflake', 'PostgreSQL', 'MySQL', 'SQLite', 'MongoDB', 'BigQuery', 'AWS (S3, EC2, Redshift, Lambda)'],
  ai: ['LLMs', 'Generative AI', 'AI Agents', 'Prompt Engineering', 'NLQ', 'RAG', 'Claude', 'Claude Code', 'ChatGPT', 'GitHub Copilot', 'Cursor', 'Gemini']
};

export const experience = [
  {
    title: 'Business Intelligence Analyst',
    company: 'Skillz Inc.',
    location: 'Las Vegas, NV',
    period: 'Jan 2026 - Present',
    highlights: [
      'Lifted lapsed-player reactivation by 12% through targeted offers validated with A/B and hypothesis testing',
      'Built a self-serve AI analytics platform that answers natural-language questions and generates weekly reports via Claude, cutting BI dependency by ~25% across 100+ stakeholders',
      'Drove $250K+ in annual platform savings through Snowflake optimization, pipeline redesign and automated Tableau governance, freeing 40+ hours/month',
      'Delivered a single source of truth for leadership KPIs with 20+ Tableau dashboards on certified data sources',
      'Consolidated 5 data sources and reconciled 20 months of ledger data into a unified financial reporting dataset, supporting quarterly SEC 10-Q reporting'
    ]
  },
  {
    title: 'Analytics & AI Consultant',
    company: 'Business Intelligence Group',
    location: 'Champaign, IL',
    period: 'Aug 2025 - Dec 2025',
    highlights: [
      'Evaluated 65K+ annual in-flight medical events and benchmarked 4 major airlines to inform a 6-phase product roadmap for a South Korean digital health client',
      'Assessed AI feasibility for in-flight health monitoring, recommending models and devices projected to cut diversions by 25–35% and save airlines $3–5M annually'
    ]
  },
  {
    title: 'Data Analyst',
    company: 'Capgemini',
    location: 'Mumbai, MH',
    period: 'Jul 2021 - Aug 2024',
    highlights: [
      'Reduced churn by 8% for a U.S. telecom client by analyzing 2M+ customer records to identify key churn drivers',
      'Led a cross-functional team of 5 to design a Snowflake data architecture, reducing query response time by 30% and enabling analysis that identified $300K in annual savings',
      'Automated financial reporting with Power BI and Excel VBA, improving data accuracy by 40% and saving 1,500+ hours annually',
      'Owned the migration of 100+ legacy Excel reports to AWS and Power BI, with dashboards loading 75% faster for 500+ daily users and infrastructure costs down 25%',
      'Optimized Python and SQL ETL pipelines processing 10M+ records, reducing execution time by 35% and moving reporting from daily to hourly refreshes'
    ]
  }
];

export const education = [
  {
    school: 'University of Illinois Urbana-Champaign',
    degree: 'Master of Science in Information Management',
    period: 'Aug 2024 - May 2026',
    gpa: '4.0'
  },
  {
    school: 'University of Mumbai',
    degree: 'Bachelor of Engineering in Electronics and Telecommunication',
    period: 'Aug 2017 - Jun 2021',
    gpa: '3.5'
  }
];
