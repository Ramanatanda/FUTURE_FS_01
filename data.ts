import { Certification, Project, SkillCategory, TimelineEvent } from './types';

export const PERSONAL_DETAILS = {
  name: 'Robenus',
  fullName: 'Robenus Regasa',
  email: 'regasarobenus08@gmail.com',
  phone: '+251994395750',
  title: 'Full-Stack Developer | AI Enthusiast',
  bio: 'Building future-ready web architectures and intelligent interactive tools with precision engineering and dynamic design aesthetics.',
  headline: 'creating better future.',
  github: 'https://github.com',
  linkedin: 'https://linkedin.com',
};

export const CERTIFICATIONS: Certification[] = [
  {
    id: 'cert-1',
    name: 'Android Developer Fundamentals',
    issuer: 'Google Developer Certification Partners',
    date: '2023',
    credentialUrl: 'https://credentials.example.com/android-developer-fundamentals',
    category: 'Core Programming',
  },
  {
    id: 'cert-2',
    name: 'Global Chapters - Programming Fundamentals',
    issuer: 'Global Chapters - Udacity',
    date: 'May 14, 2026',
    credentialUrl: 'https://confirm.udacity.com/lp/b70827b0-6e6b-4504-9a50-fbb34e4b27fd',
    category: 'Core Programming',
  },
  {
    id: 'cert-3',
    name: 'Vibe Coding in Production',
    issuer: 'NSK Ai',
    date: 'May 20, 2026',
    credentialUrl: 'https://verify.theudaraproject.org/3af396ca-0344-4d9a-8551-6c6532e3944a',
    image: '/src/assets/images/vibe_coding_cert_1780511308792.png',
    category: 'AI Certificate',
  },
  {
    id: 'cert-4',
    name: 'Global Chapters - AI Fundamentals',
    issuer: 'Global Chapters - Udacity',
    date: 'May 11, 2026',
    credentialUrl: 'https://confirm.udacity.com/lp/be5b13f9-504a-4aa3-b725-10bb550faa9a',
    category: 'AI Certificate',
  },
  {
    id: 'cert-5',
    name: 'Data Fundamentals',
    issuer: 'Global Chapters - Udacity',
    date: 'May 30, 2026',
    credentialUrl: 'https://confirm.udacity.com/lp/31af2b5d-51d5-4a57-9907-52a4c2e18f46',
    image: '/src/assets/images/udacity_data_fundamentals_cert_1780510452674.png',
    category: 'Data & Science',
  },
  {
    id: 'cert-6',
    name: 'The Udara Project',
    issuer: 'NSK Ai',
    date: 'May 20, 2026',
    credentialUrl: 'https://verify.theudaraproject.org/3eaa470c-9179-485e-9454-66f24e08a510',
    image: '/src/assets/images/udara_project_cert_1780510994835.png',
    category: 'AI Certificate',
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-1',
    title: 'Natural Science Study Helper',
    description: 'An interactive, multi-subject learning portal with responsive biological charts, 3D chemical diagrams, and conversational AI tutoring guidance.',
    longDescription: 'A comprehensive academic study helper designed to make natural sciences intuitive. It integrates dynamic SVG periodic tables, cell biology interactive models, and simulated physics vectors. Leveraging server-side AI, students can query complex formulas and receive real-time detailed step-by-step explanations.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'D3.js', 'Express', 'Gemini API'],
    category: 'AI & ML',
    image: '/src/assets/images/science_helper_t_1780505186739.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 'proj-2',
    title: 'Smart Irrigation IoT System',
    description: 'A telemetry-driven agricultural irrigation platform optimizing water consumption through real-time soil analysis and forecast predictive models.',
    longDescription: 'An end-to-end full-stack agricultural management dashboard that charts multi-sensor soil humidity, temperature, and transpiration coefficients. Deployed with real-time WebSockets, developers can trigger remote micro-valves manually or configure AI-guided automation schedules minimizing water waste.',
    techStack: ['React', 'Node.js', 'Express', 'TypeScript', 'WebSockets', 'Recharts', 'Tailwind CSS'],
    category: 'Full-Stack',
    image: '/src/assets/images/irrigation_t_1780505204471.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 'proj-3',
    title: 'Space Suit Design Workspace',
    description: 'A modular aeronautical modeling dashboard visualizing layer-shielding, safety telemetry indices, and metabolic consumption algorithms.',
    longDescription: 'A premium concept design system and blueprint mapping platform for extravehicular life support systems. Designers can customize structural plate composites, simulate oxygen depletion dynamics relative to body temperatures, and visualize layout metrics within a high-contrast futuristic viewport.',
    techStack: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'D3.js Visualization'],
    category: 'Design',
    image: '/src/assets/images/spacesuit_t_1780505222157.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://example.com',
    featured: true,
  },
  {
    id: 'proj-4',
    title: 'The Udara Project',
    description: 'An AI-focused workshop series and technology initiative exploring generative AI, interactive agents, and multi-agent systems deployment.',
    longDescription: 'Collaborating directly with NSK Ai, The Udara Project provides advanced learning and laboratory modules. Undergoing a series of intense lectures and programming challenges on modern architectures, final achievements were validated with a perfect score of 98% on the ultimate assessment matrix.',
    techStack: ['AI Engineering', 'Vibe Coding', 'NSK Ai Framework', 'Agent Architectures'],
    category: 'AI & ML',
    image: '/src/assets/images/udara_project_cert_1780510994835.png',
    githubUrl: 'https://github.com',
    liveUrl: 'https://verify.theudaraproject.org/3eaa470c-9179-485e-9454-66f24e08a510',
    featured: true,
  }
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    title: 'Frontend & Assembly',
    iconName: 'Layout',
    skills: [
      { name: 'TypeScript / ESNext', level: 95 },
      { name: 'React (Hooks & Context)', level: 92 },
      { name: 'Tailwind CSS 4.0 / UI', level: 95 },
      { name: 'Framer Motion / Motion', level: 88 },
      { name: 'D3.js Visualization', level: 78 }
    ]
  },
  {
    title: 'Backend Systems & API',
    iconName: 'Cpu',
    skills: [
      { name: 'Node.js / Express', level: 90 },
      { name: 'REST / GraphQL Enpoints', level: 92 },
      { name: 'WebSockets & Real-time', level: 85 },
      { name: 'Firebase / SQLite', level: 80 }
    ]
  },
  {
    title: 'AI & Generative Stack',
    iconName: 'Sparkles',
    skills: [
      { name: 'Google GenAI SDK (Gemini)', level: 95 },
      { name: 'Prompt Design & Chaining', level: 96 },
      { name: 'Agentic RAG Workflows', level: 88 },
      { name: 'AI System Integration', level: 94 }
    ]
  }
];

export const TIMELINE: TimelineEvent[] = [
  {
    id: 't-1',
    year: '2023 - Present',
    title: 'High School Student',
    companyOrSchool: "Gelan Boy's Boarding School",
    description: 'Currently a Grade 11 Natural Science student enjoying academic highlights, computer science foundations, and creative sciences.',
    type: 'education'
  },
  {
    id: 't-2',
    year: '2016 - 2023',
    title: 'Elementary Student',
    companyOrSchool: 'Asco Progress Academy',
    description: 'Completed elementary studies and successfully joined competitive boarding high school streams.',
    type: 'education'
  }
];
