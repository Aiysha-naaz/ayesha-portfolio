export type SkillCategoryId =
  | 'all'
  | 'languages-core'
  | 'frontend'
  | 'backend-databases'
  | 'ai-genai'
  | 'ai-dev'
  | 'tools-deployment'
  | 'familiar';

export interface SkillCategory {
  id: Exclude<SkillCategoryId, 'all'>;
  title: string;
  subtitle: string;
  items: string[];
}

export interface ProjectItem {
  id: string;
  index: string;
  categoryLabel: string;
  title: string;
  summary: string;
  details: string[];
  technologies: string[];
  previewVariant: 'restaurant' | 'cardiovascular' | 'skillpilot';
  previewImage: string;
  previewAlt: string;
  previewPosition: string;
  previewWidth: number;
  previewHeight: number;
  githubUrl: string;
  liveDemoUrl: string;
}

export interface AiBuiltProjectItem {
  id: string;
  tag: string;
  title: string;
  summary: string;
  toolUsed: string;
  buildTime: string;
  fixedByHand: string;
  technologies: string[];
  liveDemoUrl: string;
  githubUrl: string;
}

export interface ExperienceItem {
  id: string;
  role: string;
  organization: string;
  employmentType: 'Professional Experience' | 'Virtual Internship' | 'Internship';
  period: string;
  location?: string;
  projectTitle: string;
  summary: string;
  highlights: string[];
  technologies: string[];
}

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  period: string;
  score: string;
  scoreLabel: string;
}

export interface AchievementItem {
  id: string;
  category: string;
  items: string[];
}

export interface AskQaItem {
  id: string;
  question: string;
  answer: string;
  keywords: string[];
}

export interface MarqueeTechItem {
  name: string;
  color: string;
  path: string;
}

export interface ContactLinks {
  email: string;
  location: string;
  linkedinUrl: string;
  linkedinHandle: string;
  githubUrl: string;
  githubHandle: string;
}

export const PORTFOLIO_DATA = {
  profile: {
    monogram: 'AN',
    name: 'Ayesha Naaz',
    title: 'AI + Full-Stack Developer',
    heroTag: 'AI + Full-Stack Developer · GenAI Systems',
    availability: 'Open to opportunities',
    heroIntro: 'Where creativity meets technology.',
  },
  navLinks: [
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Built with AI', href: '#built-with-ai', id: 'built-with-ai' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Experience', href: '#experience', id: 'experience' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Ask me', href: '#ask', id: 'ask' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ],
  marqueeRowOne: [
    {
      name: 'React.js',
      color: '#61DAFB',
      path: 'M14.23 12.004a2.236 2.236 0 0 1-2.235 2.236 2.236 2.236 0 0 1-2.236-2.236 2.236 2.236 0 0 1 2.235-2.236 2.236 2.236 0 0 1 2.236 2.236zm2.648-10.69c-1.346 0-3.107.96-4.888 2.622-1.78-1.653-3.542-2.602-4.887-2.602-.41 0-.783.093-1.106.278-1.375.793-1.683 3.264-.973 6.365C1.98 8.917 0 10.42 0 12.004c0 1.59 1.99 3.097 5.043 4.03-.704 3.113-.39 5.588.988 6.38.32.187.69.275 1.102.275 1.345 0 3.107-.96 4.888-2.624 1.78 1.654 3.542 2.603 4.887 2.603.41 0 .783-.09 1.106-.275 1.374-.792 1.683-3.263.973-6.365C22.02 15.096 24 13.59 24 12.004c0-1.59-1.99-3.097-5.043-4.032.704-3.11.39-5.587-.988-6.38-.318-.184-.688-.277-1.092-.278z',
    },
    {
      name: 'Python',
      color: '#4B8BBE',
      path: 'M11.858 0c-.978.005-1.913.088-2.736.234C6.7.662 6.26 1.558 6.26 3.21v2.182h5.725v.727H4.111c-1.664 0-3.121 1-3.577 2.903-.526 2.181-.549 3.542 0 5.82.407 1.694 1.379 2.902 3.043 2.902h1.969v-2.616c0-1.89 1.635-3.557 3.576-3.557h5.72c1.591 0 2.862-1.31 2.862-2.91v-5.45c0-1.553-1.309-2.718-2.863-2.977A18 18 0 0 0 11.858 0zm6.56 6.119v2.543c0 1.971-1.671 3.63-3.577 3.63H9.122c-1.566 0-2.862 1.34-2.862 2.91v5.452c0 1.551 1.349 2.464 2.862 2.91 1.813.532 3.55.628 5.72 0 1.44-.418 2.862-1.258 2.862-2.91V18.47h-5.719v-.727h8.582c1.664 0 2.284-1.16 2.862-2.903.598-1.793.573-3.518 0-5.819-.41-1.656-1.196-2.903-2.862-2.903z',
    },
    {
      name: 'TypeScript',
      color: '#3178C6',
      path: 'M1.125 0C.502 0 0 .502 0 1.125v21.75C0 23.498.502 24 1.125 24h21.75c.623 0 1.125-.502 1.125-1.125V1.125C24 .502 23.498 0 22.875 0zm17.363 9.75c.612 0 1.154.037 1.627.111a6.38 6.38 0 0 1 1.306.34v2.458a3.95 3.95 0 0 0-.643-.361 5.093 5.093 0 0 0-.717-.26 5.453 5.453 0 0 0-1.426-.2c-.3 0-.573.028-.819.086a2.1 2.1 0 0 0-.623.242c-.17.104-.3.229-.393.374a.888.888 0 0 0-.14.49c0 .196.053.373.156.529.104.156.252.304.443.444s.423.276.696.41c.273.135.582.274.926.416.47.197.892.407 1.266.628.374.222.695.473.963.753.268.279.472.598.614.957.142.359.214.776.214 1.253 0 .657-.125 1.21-.373 1.656a3.033 3.033 0 0 1-1.012 1.085 4.38 4.38 0 0 1-1.487.596c-.566.12-1.163.18-1.79.18a9.916 9.916 0 0 1-1.84-.164 5.544 5.544 0 0 1-1.512-.493v-2.63c.503.35 1.053.61 1.65.778.596.167 1.163.251 1.7.251.34 0 .643-.033.908-.098.265-.066.49-.162.677-.29.186-.127.328-.282.426-.463a1.26 1.26 0 0 0 .148-.62c0-.23-.058-.435-.175-.617a1.81 1.81 0 0 0-.487-.49 4.55 4.55 0 0 0-.744-.43 13.4 13.4 0 0 0-.962-.428c-.456-.195-.863-.401-1.22-.618a3.85 3.85 0 0 1-.91-.753 2.98 2.98 0 0 1-.576-.965 3.63 3.63 0 0 1-.202-1.259c0-.59.123-1.106.37-1.547.246-.441.58-.81 1.003-1.108.423-.297.912-.521 1.466-.672a6.684 6.684 0 0 1 1.76-.226zm-11.988.241h7.5v2.16h-2.505v8.285H9.005V12.15H6.5z',
    },
    {
      name: 'Node.js',
      color: '#5FA04E',
      path: 'M11.998 24c-.321 0-.641-.084-.922-.247l-2.936-1.737c-.438-.245-.224-.332-.08-.383.585-.203.703-.25 1.328-.604.065-.037.151-.023.218.017l2.256 1.339c.082.045.197.045.272 0l8.795-5.076c.082-.047.134-.141.134-.238V6.921c0-.099-.053-.192-.137-.242l-8.791-5.072c-.081-.047-.189-.047-.271 0L3.075 6.68c-.085.049-.139.145-.139.241v10.15c0 .097.054.189.139.235l2.409 1.392c1.307.654 2.108-.116 2.108-.89V7.787c0-.142.114-.253.256-.253h1.115c.139 0 .255.112.255.253v10.021c0 1.745-.95 2.745-2.604 2.745-.508 0-.909 0-2.026-.551L2.28 18.675c-.57-.329-.922-.945-.922-1.604V6.921c0-.659.353-1.275.922-1.603l8.795-5.082c.557-.315 1.296-.315 1.848 0l8.794 5.082c.57.329.924.944.924 1.603v10.15c0 .659-.354 1.273-.924 1.604l-8.794 5.078C12.643 23.916 12.324 24 11.998 24z',
    },
    {
      name: 'MongoDB',
      color: '#47A248',
      path: 'M17.193 9.555c-1.264-5.58-4.252-7.414-4.573-8.115-.28-.394-.53-.954-.735-1.44-.036.495-.055.685-.523 1.184-.723.566-4.438 3.682-4.74 10.02-.282 5.912 4.27 9.435 4.888 9.884l.07.05A73.49 73.49 0 0 1 11.91 24h.481c.114-1.032.284-2.056.51-3.07.417-.296.604-.463.85-.693a11.342 11.342 0 0 0 3.639-8.464c.01-.814-.103-1.662-.197-2.218z',
    },
    {
      name: 'LangGraph',
      color: '#2dd4bf',
      path: 'M13.796 0a6.93 6.93 0 0 0-4.91 2.019L5.451 5.455l3.273 3.27 3.432-3.432a2.284 2.284 0 0 1 3.277 0 2.28 2.28 0 0 1 0 3.275L12 12.001l3.273 3.273 3.433-3.435c2.692-2.692 2.692-7.127 0-9.82A6.92 6.92 0 0 0 13.796 0m-5.07 8.728-3.433 3.434c-2.692 2.693-2.692 7.126 0 9.819A6.92 6.92 0 0 0 10.203 24a6.93 6.93 0 0 0 4.911-2.02l3.432-3.432-3.271-3.272-3.433 3.433a2.284 2.284 0 0 1-3.277 0 2.28 2.28 0 0 1 0-3.276L12 12z',
    },
    {
      name: 'Flask',
      color: '#f4edfa',
      path: 'M10.773 2.878c-.013 1.434.322 4.624.445 5.734l-8.558 3.83c-.56-.959-.98-2.304-1.237-3.38l-.06.027c-.205.09-.406.053-.494-.088l-.831-1.524c-.058-.105-.05-.252.024-.392a.78.78 0 0 1 .358-.331l9.824-4.207c.146-.064.299-.063.4.004.106.062.127.128.13.327zm.68 7c.523 1.97.675 2.412.832 2.818l-7.263 3.7a19.35 19.35 0 0 1-1.81-2.83l8.24-3.689zm12.432 8.786h.003c.283.402-.047.657-.153.698l-.947.37c.037.125.035.319-.217.414l-.736.287c-.229.09-.398-.059-.42-.2l-.025-.125c-4.427 1.784-7.94 1.685-10.696.647-1.981-.745-3.576-1.983-4.846-3.379l6.948-3.54c.721 1.431 1.586 2.454 2.509 3.178 2.086 1.638 4.415 1.712 5.793 1.563l-.047-.233c-.015-.077.007-.135.086-.165l.734-.288a.302.302 0 0 1 .342.086l.748-.288a.306.306 0 0 1 .341.086l.583.89z',
    },
    {
      name: 'Tailwind CSS',
      color: '#06B6D4',
      path: 'M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.337 6.182 14.976 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.337 13.382 8.976 12 6.001 12z',
    },
  ] satisfies MarqueeTechItem[],
  marqueeRowTwo: [
    {
      name: 'JavaScript (ES6+)',
      color: '#F7DF1E',
      path: 'M0 0h24v24H0V0zm22.034 18.276c-.175-1.095-.888-2.015-3.003-2.873-.736-.345-1.554-.585-1.797-1.14-.091-.33-.105-.51-.046-.705.15-.646.915-.84 1.515-.66.39.12.75.42.976.9 1.034-.676 1.034-.676 1.755-1.125-.27-.42-.404-.601-.586-.78-.63-.705-1.469-1.065-2.834-1.034l-.705.089c-.676.165-1.32.525-1.71 1.005-1.14 1.291-.811 3.541.569 4.471 1.365 1.02 3.361 1.244 3.616 2.205.24 1.17-.87 1.545-1.966 1.41-.811-.18-1.26-.586-1.755-1.336l-1.83 1.051c.21.48.45.689.81 1.109 1.74 1.756 6.09 1.666 6.871-1.004.029-.09.24-.705.074-1.65z',
    },
    {
      name: 'Express.js',
      color: '#f4edfa',
      path: 'M12.262 16.666h1.146l6.975-9.325H19.22zm9.778 1.441v.004l-4.334-5.706-.557.74 4.873 6.682H.945V4.173h9.505l5.026 6.7.574-.772-4.374-5.928H0v17.544h24z',
    },
    {
      name: 'Git',
      color: '#F05032',
      path: 'M13.09 23.549a1.54 1.54 0 0 1-2.18 0L.451 13.089a1.54 1.54 0 0 1 0-2.179l7.191-7.19 2.733 2.733a1.85 1.85 0 0 0 .964 2.326v6.66a1.849 1.849 0 1 0 1.54 0V8.957l2.508 2.508a1.85 1.85 0 1 0 1.09-1.09l-2.634-2.634a1.85 1.85 0 0 0-2.378-2.377L8.73 2.63 10.91.451a1.54 1.54 0 0 1 2.179 0l10.459 10.46a1.54 1.54 0 0 1 0 2.179z',
    },
    {
      name: 'Vercel',
      color: '#f4edfa',
      path: 'M24 22.525H0l12-21.05 12 21.05z',
    },
    {
      name: 'REST APIs',
      color: '#f472b6',
      path: 'M4 6h16v2H4V6zm0 5h10v2H4v-2zm12 0h4v6h-4v-6zM4 16h10v2H4v-2z',
    },
  ] satisfies MarqueeTechItem[],
  about: {
    headingStart: 'A developer who turns ideas into ',
    headingAccent: 'products',
    headingEnd: '.',
    paragraphs: [
      "I'm a Computer Science graduate (9.92 CGPA) who enjoys turning ideas into functional software products. I work across full-stack development, using React, Node.js and Python to build web applications from the ground up.",
      "I also explore how AI can make products more useful, whether it's integrating LLMs, building intelligent workflows or using AI-powered development tools to bring ideas to life. I enjoy experimenting, solving problems and taking an idea from concept to a working application.",
    ],
    stats: [
      { value: '9.92', label: 'B.Tech CSE CGPA' },
      { value: '30%', label: 'API latency cut at Infosys' },
      { value: 'MERN', label: 'Full-stack architecture' },
    ],
  },
  skillCategories: [
    {
      id: 'languages-core',
      title: 'Languages & Core',
      subtitle: 'Core languages & web foundations',
      items: ['Python', 'JavaScript (ES6+)', 'TypeScript', 'HTML5', 'CSS3'],
    },
    {
      id: 'frontend',
      title: 'Frontend Development',
      subtitle: 'Modern React interfaces, state & UI',
      items: ['React.js', 'Redux', 'Tailwind CSS', 'Streamlit'],
    },
    {
      id: 'backend-databases',
      title: 'Backend & Databases',
      subtitle: 'APIs, auth & relational/document persistence',
      items: [
        'Node.js',
        'Express.js',
        'Flask',
        'REST APIs',
        'JWT',
        'MongoDB',
        'SQL',
        'Supabase',
      ],
    },
    {
      id: 'ai-genai',
      title: 'AI & GenAI Integration',
      subtitle: 'Integrating LLMs & intelligent workflows into apps',
      items: [
        'LangGraph',
        'Gemini AI',
        'LLM API Integration',
        'Prompt Engineering',
        'AI Workflows',
      ],
    },
    {
      id: 'ai-dev',
      title: 'AI-Powered Development',
      subtitle: 'AI tools used to build, iterate & ship software',
      items: [
        'Google AI Studio',
        'ChatGPT',
        'Claude',
        'Gemini',
        'Lovable',
        'AI-Assisted Development',
      ],
    },
    {
      id: 'tools-deployment',
      title: 'Tools & Deployment',
      subtitle: 'Version control, API testing & cloud hosting',
      items: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render'],
    },
    {
      id: 'familiar',
      title: 'Familiar (Basics)',
      subtitle: 'Working knowledge, still building depth',
      items: ['Data Structures & Algorithms', 'Machine Learning', 'Scikit-learn', 'OCR'],
    },
  ] satisfies SkillCategory[],
  experiences: [
    {
      id: 'ai-content-prompt-engineer',
      role: 'Prompt Engineer & AI Content Creator',
      organization: 'Streevia',
      employmentType: 'Professional Experience',
      period: 'October 2026 – Present',
      projectTitle: 'AI-Powered Content Creation & Creative Workflows',
      summary:
        'Driving AI-powered content creation, structured prompt engineering, and brand-focused creative workflows across modern AI tools.',
      highlights: [
        'Build and refine AI-powered content creation pipelines across AI tools to support fast-moving startup initiatives.',
        'Design structured prompt engineering frameworks for consistent, reliable, and adaptable creative outputs.',
        'Streamline creative workflows to generate brand-focused content tailored to product positioning and audience tone.',
      ],
      technologies: [
        'Prompt Engineering',
        'AI Content Creation',
        'AI Tools',
        'Creative Workflows',
        'Brand Content',
      ],
    },
    {
      id: 'infosys-springboard',
      role: 'AI Virtual Internship',
      organization: 'Infosys Springboard',
      employmentType: 'Virtual Internship',
      period: 'November 2025 – January 2026',
      location: 'Remote',
      projectTitle: 'AI-Powered Gmail Assistant',
      summary:
        'Built an AI-powered Gmail assistant using LLMs, LangChain, and LangGraph featuring automated email triage, backend API routing, and human-in-the-loop review controls.',
      highlights: [
        'Built backend API routing and stateful agent workflows for an AI-powered Gmail assistant using LLMs, LangChain, and LangGraph.',
        'Implemented automated email triage alongside human-in-the-loop manual override controls so users can review and approve AI decisions before execution.',
        'Optimized asynchronous API endpoints, improving backend responsiveness and cutting latency by 30%.',
      ],
      technologies: [
        'LLMs',
        'LangChain',
        'LangGraph',
        'AI Gmail Assistant',
        'REST APIs',
      ],
    },
    {
      id: 'poditivity-connect',
      role: 'Web Development Intern',
      organization: 'Poditivity Connect',
      employmentType: 'Internship',
      period: 'June 2024 – August 2024',
      projectTitle: 'Digital Library Platform for Students',
      summary:
        'Built a responsive digital library platform for students with login authentication, pagination, client-side search, and multi-category sorting.',
      highlights: [
        'Built a responsive, mobile-first Digital Library Platform for Students with login authentication and paginated content browsing.',
        'Added client-side search filtering and multi-category sorting so students can find resources quickly.',
        'Used DOM manipulation and optimized asset loading to keep the platform fast.',
      ],
      technologies: ['HTML5', 'CSS3', 'Vanilla JavaScript', 'Responsive Design'],
    },
  ] satisfies ExperienceItem[],
  projects: [
    {
      id: 'smart-restaurant-saas',
      index: '01',
      categoryLabel: 'Multi-Tenant SaaS · MERN + OCR',
      title: 'Smart Restaurant Management SaaS',
      summary:
        'Multi-tenant restaurant SaaS with QR-code ordering and AI/OCR-assisted menu setup, replacing manual order-taking and slow onboarding.',
      details: [
        'Multi-tenant restaurant SaaS with QR-code ordering and AI/OCR-assisted menu setup, replacing manual order-taking and slow onboarding.',
        'Full order lifecycle (kitchen → waiter → automatic inventory and profit tracking) with tiered subscriptions and analytics dashboards, scalable across multiple restaurants.',
      ],
      technologies: ['TypeScript', 'React', 'Node.js', 'MongoDB', 'Tailwind CSS'],
      previewVariant: 'restaurant',
      previewImage: '/assets/aistudio/image_3213ccef.png',
      previewAlt: 'Smart Restaurant Management SaaS live application preview',
      previewPosition: 'object-center',
      previewWidth: 1566,
      previewHeight: 772,
      githubUrl: 'https://github.com/Aiysha-naaz/smart-restaurant-saas',
      liveDemoUrl: 'https://smart-restaurant-saas-mu.vercel.app/',
    },
    {
      id: 'cardiovascular',
      index: '02',
      categoryLabel: 'Machine Learning · Healthcare AI',
      title: 'CardioVascular: Heart Disease Prediction System',
      summary:
        'Trained a Scikit-learn model to predict heart disease risk from clinical inputs (age, BP, cholesterol, symptoms) with a JSON-based weighted scoring system identifying the specific disease type.',
      details: [
        'Trained a Scikit-learn model to predict heart disease risk from clinical inputs (age, BP, cholesterol, symptoms), then built a JSON-based weighted scoring system that identifies the specific disease type when risk is detected, going beyond binary yes/no prediction.',
        'Built the full Flask app with auto-generated visual graphs and downloadable PDF health reports, deployed live on Render.',
      ],
      technologies: ['Python', 'Flask', 'Scikit-learn', 'Pandas', 'Matplotlib'],
      previewVariant: 'cardiovascular',
      previewImage: '/assets/aistudio/image_6ff5cb8a.png',
      previewAlt: 'CardioVascular Heart Disease Prediction System live application preview',
      previewPosition: 'object-[18%_center]',
      previewWidth: 1788,
      previewHeight: 805,
      githubUrl: 'https://github.com/Aiysha-naaz/CardioVascular',
      liveDemoUrl: 'https://cardiovascular-71ty.onrender.com/',
    },
    {
      id: 'skillpilot',
      index: '03',
      categoryLabel: 'Full-Stack Platform · MERN + JWT',
      title: 'SkillPilot: Full-Stack Learning & Career Platform',
      summary:
        'Platform unifying course access, study resources and internship/job opportunities in one hub, with JWT auth, bcrypt password hashing and role-based access separating User/Admin dashboards.',
      details: [
        'Platform unifying course access, study resources and internship/job opportunities in one hub, with JWT auth, bcrypt password hashing and role-based access separating User/Admin dashboards.',
        'Production REST API (Node/Express/MongoDB Atlas) on Render, with the React frontend live on Vercel.',
      ],
      technologies: ['MERN Stack', 'JWT', 'MongoDB Atlas', 'Tailwind CSS'],
      previewVariant: 'skillpilot',
      previewImage: '/assets/aistudio/image_c75eea8a.png',
      previewAlt: 'SkillPilot Full-Stack Learning & Career Platform live application preview',
      previewPosition: 'object-[10%_top]',
      previewWidth: 1867,
      previewHeight: 802,
      githubUrl: 'https://github.com/Aiysha-naaz/SkillPilot',
      liveDemoUrl: 'https://skill-pilot-eta.vercel.app/',
    },
  ] satisfies ProjectItem[],
  // Add AI-assisted project entries here later using AiBuiltProjectItem fields (id, tag, title, summary, toolUsed, buildTime, fixedByHand, technologies, liveDemoUrl, githubUrl).
  aiBuiltProjects: [] as AiBuiltProjectItem[],
  education: [
    {
      id: 'btech-cse',
      degree: 'B.Tech in Computer Science Engineering',
      institution: 'Chaitanya Deemed To Be University, Warangal',
      period: '2022 – 2026',
      score: '9.92 / 10',
      scoreLabel: 'CGPA',
    },
    {
      id: 'intermediate-mpc',
      degree: 'Intermediate (MPC)',
      institution: 'Kakatiya Junior College for Girls, Warangal',
      period: '2020 – 2022',
      score: '98.2%',
      scoreLabel: 'Percentage',
    },
  ] satisfies EducationItem[],
  achievements: [
    {
      id: 'certifications',
      category: 'Certifications',
      items: [
        'Pragati Path To Future (Infosys Springboard)',
        'Python Development (IBM)',
        'RDBMS (IBM)',
        'Accenture Software Engineering Simulation',
      ],
    },
    {
      id: 'hackathons',
      category: 'Hackathons',
      items: [
        'World Record Participant, Google Developers Community Agentathon',
        'Participant, IBM National Hackathon',
      ],
    },
    {
      id: 'leadership',
      category: 'Leadership',
      items: [
        'Technical Organizer for "Full Stack Frenzy" at TechnoVista (200+ attendees), managing operations and designing problem statements for competitive rounds',
      ],
    },
  ] satisfies AchievementItem[],
  askQa: [
    {
      id: 'build',
      question: 'What can you build?',
      answer:
        'I build full-stack web applications with the MERN stack, Python, and Flask, and integrate AI into them with Gemini AI and LangGraph workflows. I also use AI tools to build and ship products quickly, deployed on Vercel and Render.',
      keywords: ['build', 'make', 'create', 'apps', 'saas', 'ocr', 'capabilities'],
    },
    {
      id: 'projects',
      question: 'Tell me about your projects',
      answer:
        'My three featured projects are: (1) Smart Restaurant Management SaaS—a multi-tenant MERN + TypeScript platform with QR ordering, AI/OCR menu setup, and kitchen-to-profit tracking; (2) CardioVascular—a Flask + Scikit-learn heart disease prediction system with weighted disease-type scoring, visual graphs, and downloadable PDF health reports on Render; and (3) SkillPilot—a MERN + JWT learning and career hub with User/Admin dashboards deployed on Vercel and Render.',
      keywords: ['project', 'projects', 'restaurant', 'cardiovascular', 'heart', 'skillpilot'],
    },
    {
      id: 'stack',
      question: "What's your tech stack?",
      answer:
        'I work with Python, JavaScript, TypeScript, HTML5, and CSS3; React.js, Redux, Tailwind CSS, and Streamlit; Node.js, Express.js, Flask, REST APIs, JWT, MongoDB, SQL, and Supabase; LangGraph, Gemini AI, LLM API integration, and prompt engineering; plus Git, GitHub, Postman, Vercel, and Render. I am familiar with the basics of DSA, machine learning, Scikit-learn, and OCR.',
      keywords: ['stack', 'skills', 'tech', 'tools', 'languages', 'frameworks', 'python', 'react'],
    },
    {
      id: 'internship',
      question: 'Tell me about your internship',
      answer:
        'At Infosys Springboard (Nov 2025 – Jan 2026, AI Internship), I built backend API routing for an Automated AI Email Assistant integrated with Gmail using LangGraph and Gemini AI, added human-in-the-loop manual override controls, and cut endpoint latency by 30%. Earlier at Poditivity Connect (Jun 2024 – Aug 2024, Web Development), I built a responsive Digital Library Platform for Students with login auth, pagination, client-side search, and multi-category sorting.',
      keywords: ['internship', 'internships', 'infosys', 'poditivity', 'experience', 'email', 'work'],
    },
    {
      id: 'education',
      question: 'Tell me about your studies',
      answer:
        'I completed my B.Tech in Computer Science Engineering at Chaitanya Deemed To Be University, Warangal (2022 – 2026) with a 9.92 / 10 CGPA, after scoring 98.2% in Intermediate (MPC) at Kakatiya Junior College for Girls, Warangal (2020 – 2022).',
      keywords: ['education', 'degree', 'college', 'university', 'cgpa', 'studies', 'btech', 'mpc'],
    },
    {
      id: 'availability',
      question: 'Are you open to work?',
      answer:
        'Yes! I am open to AI and full-stack software engineering roles where I can ship end-to-end applications and practical AI systems.',
      keywords: ['open', 'hire', 'job', 'role', 'available', 'availability', 'opportunity'],
    },
  ] satisfies AskQaItem[],
  contact: {
    headingStart: "Let's build something ",
    headingAccent: 'meaningful.',
    supportingText:
      "I'm open to AI and full-stack developer roles, as well as meaningful collaborations. Send me a message and I'll get back to you.",
    email: 'aishaanaazz@gmail.com',
    location: 'Hyderabad, Telangana',
    linkedinUrl: 'https://www.linkedin.com/in/ayesha-naaz-5207a5320/',
    linkedinHandle: 'linkedin.com/in/ayesha-naaz-5207a5320',
    githubUrl: 'https://github.com/Aiysha-naaz',
    githubHandle: 'github.com/Aiysha-naaz',
  } satisfies ContactLinks & {
    headingStart: string;
    headingAccent: string;
    supportingText: string;
  },
};
