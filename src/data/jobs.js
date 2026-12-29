/**
 * Phase 1 Demo Job Portal Listings
 * Clearly marked mock opportunities; replace with verified partner postings or API in Phase 3.
 */
export const JOB_CATEGORIES = [
  'All',
  'Software & Data',
  'Engineering & Operations',
  'Business & Strategy',
  'Product & Design',
  'Research',
];

export const EMPLOYMENT_TYPES = [
  'All',
  'Internship',
  'Full-time',
  'Graduate Trainee',
  'Remote',
];

export const JOB_LOCATIONS = [
  'All',
  'Dhaka',
  'Chattogram',
  'Remote',
  'Hybrid',
];

export const JOBS = [
  {
    id: 'job-01',
    title: 'Software Engineering Intern',
    organization: 'Demo Tech Global',
    category: 'Software & Data',
    type: 'Internship',
    location: 'Dhaka',
    workMode: 'Hybrid',
    deadline: '2027-01-31',
    postedDate: '2026-12-18',
    stipendOrSalary: 'BDT 25,000 / mo (Demo)',
    experience: 'Final-year or 3rd-year students',
    summary:
      'Join a product engineering squad building web APIs, dashboards, and automated testing pipelines over a 16-week paid internship.',
    requirements: [
      'Solid fundamentals in JavaScript, Python, or Java',
      'Familiarity with Git workflows and relational databases',
      'Strong collaborative communication and curiosity to learn',
    ],
    responsibilities: [
      'Build and ship small features alongside a senior mentor',
      'Participate in code reviews and sprint planning',
      'Document endpoints and write reliable unit tests',
    ],
    applyUrl: '#demo-apply',
    isDemo: true,
  },
  {
    id: 'job-02',
    title: 'Management Trainee Officer — Operations',
    organization: 'Demo Consumer Goods Ltd.',
    category: 'Business & Strategy',
    type: 'Graduate Trainee',
    location: 'Dhaka',
    workMode: 'On-site',
    deadline: '2027-02-10',
    postedDate: '2026-12-15',
    stipendOrSalary: 'Competitive Package (Demo)',
    experience: 'Fresh graduates (Batch ’20 / ’21)',
    summary:
      'An 18-month rotational leadership program spanning supply chain planning, plant operations, and commercial strategy.',
    requirements: [
      'B.Sc. in Engineering (IPE, ME, EEE, CE) or related field',
      'Demonstrated campus leadership or case-competition experience',
      'Structured analytical problem-solving skills',
    ],
    responsibilities: [
      'Rotate across three core operational business units',
      'Deliver measurable process-improvement capstone projects',
      'Present monthly insights to senior leadership',
    ],
    applyUrl: '#demo-apply',
    isDemo: true,
  },
  {
    id: 'job-03',
    title: 'Junior Civil & Structural Engineer',
    organization: 'Demo Urban Consultants',
    category: 'Engineering & Operations',
    type: 'Full-time',
    location: 'Chattogram',
    workMode: 'On-site',
    deadline: '2027-02-05',
    postedDate: '2026-12-12',
    stipendOrSalary: 'BDT 45,000 – 60,000 (Demo)',
    experience: '0–2 years experience',
    summary:
      'Contribute to structural analysis, site inspections, and sustainable urban infrastructure deliverables across Chattogram.',
    requirements: [
      'B.Sc. in Civil Engineering',
      'Working proficiency with AutoCAD and ETABS',
      'Attention to safety, drawing standards, and documentation',
    ],
    responsibilities: [
      'Assist senior engineers with modeling and calculation packages',
      'Prepare technical reports and coordinate with site teams',
      'Attend weekly client design reviews',
    ],
    applyUrl: '#demo-apply',
    isDemo: true,
  },
  {
    id: 'job-04',
    title: 'UI/UX & Brand Design Associate',
    organization: 'Demo Studio Collective',
    category: 'Product & Design',
    type: 'Remote',
    location: 'Remote',
    workMode: 'Remote',
    deadline: '2027-01-25',
    postedDate: '2026-12-20',
    stipendOrSalary: 'BDT 35,000 / mo (Demo)',
    experience: 'Portfolio required',
    summary:
      'Collaborate with product managers and frontend engineers to craft clean, responsive interfaces and design systems from anywhere.',
    requirements: [
      'Strong Figma prototyping and component-system fluency',
      'Portfolio showcasing 2–3 real or academic UX projects',
      'Clear written communication for async remote teamwork',
    ],
    responsibilities: [
      'Design web flows, mobile screens, and design tokens',
      'Conduct lightweight usability tests and iterate rapidly',
      'Hand off annotated specs cleanly to engineering',
    ],
    applyUrl: '#demo-apply',
    isDemo: true,
  },
  {
    id: 'job-05',
    title: 'Power Systems Graduate Engineer',
    organization: 'Demo Energy Systems',
    category: 'Engineering & Operations',
    type: 'Graduate Trainee',
    location: 'Chattogram',
    workMode: 'On-site',
    deadline: '2027-02-22',
    postedDate: '2026-12-10',
    stipendOrSalary: 'Competitive Package (Demo)',
    experience: 'Fresh graduates in EEE / ME',
    summary:
      'Hands-on track focused on grid reliability, renewable integration studies, and industrial power distribution commissioning.',
    requirements: [
      'B.Sc. in Electrical & Electronic or Mechanical Engineering',
      'Interest in renewable energy, SCADA, or power quality',
      'Willingness to travel across regional project sites',
    ],
    responsibilities: [
      'Support testing and commissioning schedules',
      'Monitor generation data and prepare reliability reports',
      'Coordinate preventive maintenance with technicians',
    ],
    applyUrl: '#demo-apply',
    isDemo: true,
  },
  {
    id: 'job-06',
    title: 'Data Analytics Research Assistant',
    organization: 'Demo AI Labs',
    category: 'Research',
    type: 'Internship',
    location: 'Hybrid',
    workMode: 'Hybrid',
    deadline: '2027-02-14',
    postedDate: '2026-12-19',
    stipendOrSalary: 'BDT 20,000 / mo (Demo)',
    experience: 'Undergraduate / recent graduate',
    summary:
      'Work alongside applied researchers exploring forecasting models, dataset curation, and clear data storytelling.',
    requirements: [
      'Proficiency in Python (pandas, scikit-learn) and SQL',
      'Solid grasp of probability, statistics, and experimentation',
      'Experience documenting reproducible notebooks',
    ],
    responsibilities: [
      'Clean and validate multi-source benchmark datasets',
      'Run baseline experiments and plot clear visual comparisons',
      'Co-author concise internal research briefs',
    ],
    applyUrl: '#demo-apply',
    isDemo: true,
  },
];
