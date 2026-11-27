import test from 'node:test';
import assert from 'node:assert/strict';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import {
  buildMailtoFallbackUrl,
  computeTiltAngles,
  countVisibleSkills,
  filterSkillCategories,
  formatResumePlainText,
  hasContactErrors,
  lerp,
  resolveAskAnswer,
  validateContactForm,
} from './portfolioLogic';

test('lerp interpolates smoothly between endpoints', () => {
  assert.equal(lerp(0, 100, 0.2), 20);
  assert.equal(lerp(50, 50, 0.5), 50);
  assert.equal(lerp(10, 30, 0), 10);
});

test('computeTiltAngles clamps tilt within [-maxDeg, maxDeg]', () => {
  const center = computeTiltAngles(0, 0, 8);
  assert.deepEqual(center, { rotateX: 0, rotateY: 0 });

  const corner = computeTiltAngles(1, -1, 8);
  assert.deepEqual(corner, { rotateX: 8, rotateY: 8 });
});

test('filterSkillCategories returns all 7 categories with unique skills', () => {
  const result = filterSkillCategories(PORTFOLIO_DATA.skillCategories, 'all');
  assert.equal(result.length, 7);
  const allSkills = result.flatMap((category) => category.items);
  assert.equal(countVisibleSkills(result), allSkills.length);
  assert.equal(new Set(allSkills).size, allSkills.length);
  assert.equal(allSkills.length, 37);
});

test('filterSkillCategories filters to specific categories including AI & GenAI Integration, AI-Powered Development, and Familiar (Basics)', () => {
  const backend = filterSkillCategories(
    PORTFOLIO_DATA.skillCategories,
    'backend-databases',
  );
  assert.equal(backend.length, 1);
  assert.equal(backend[0]?.title, 'Backend & Databases');
  assert.deepEqual(backend[0]?.items, [
    'Node.js',
    'Express.js',
    'Flask',
    'REST APIs',
    'JWT',
    'MongoDB',
    'SQL',
    'Supabase',
  ]);

  const aiGenai = filterSkillCategories(
    PORTFOLIO_DATA.skillCategories,
    'ai-genai',
  );
  assert.equal(aiGenai.length, 1);
  assert.equal(aiGenai[0]?.title, 'AI & GenAI Integration');
  assert.deepEqual(aiGenai[0]?.items, [
    'LangGraph',
    'Gemini AI',
    'LLM API Integration',
    'Prompt Engineering',
    'AI Workflows',
  ]);

  const aiDev = filterSkillCategories(
    PORTFOLIO_DATA.skillCategories,
    'ai-dev',
  );
  assert.equal(aiDev.length, 1);
  assert.equal(aiDev[0]?.title, 'AI-Powered Development');
  assert.deepEqual(aiDev[0]?.items, [
    'Google AI Studio',
    'ChatGPT',
    'Claude',
    'Gemini',
    'Lovable',
    'AI-Assisted Development',
  ]);
  assert.equal(
    aiDev[0]?.items.filter((item) => item === 'Google AI Studio').length,
    1,
  );

  const familiar = filterSkillCategories(
    PORTFOLIO_DATA.skillCategories,
    'familiar',
  );
  assert.equal(familiar.length, 1);
  assert.equal(familiar[0]?.title, 'Familiar (Basics)');
  assert.deepEqual(familiar[0]?.items, [
    'Data Structures & Algorithms',
    'Machine Learning',
    'Scikit-learn',
    'OCR',
  ]);
});

test('resolveAskAnswer matches curated questions, projects query, keywords, and fallback cleanly', () => {
  const studies = resolveAskAnswer('Tell me about your studies', PORTFOLIO_DATA.askQa);
  assert.ok(studies.includes('9.92 / 10'));
  assert.ok(studies.includes('98.2%'));

  const projects = resolveAskAnswer('Tell me about your projects', PORTFOLIO_DATA.askQa);
  assert.ok(projects.includes('CardioVascular'));
  assert.ok(projects.includes('SkillPilot'));

  const keyword = resolveAskAnswer(
    'What did you do during your Infosys internship?',
    PORTFOLIO_DATA.askQa,
  );
  assert.ok(keyword.includes('Infosys Springboard'));
  assert.ok(keyword.includes('LangGraph'));

  const fallback = resolveAskAnswer('What is your favorite color?', PORTFOLIO_DATA.askQa);
  assert.ok(fallback.includes('Ayesha Naaz'));
  assert.equal(
    /fastapi|sqlite/i.test(JSON.stringify(PORTFOLIO_DATA)),
    false,
  );
});

test('validateContactForm catches empty and invalid fields', () => {
  const emptyErrors = validateContactForm({ name: '', email: '', message: '' });
  assert.equal(hasContactErrors(emptyErrors), true);
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.message);
});

test('validateContactForm passes for valid submissions', () => {
  const validErrors = validateContactForm({
    name: 'Recruiter Name',
    email: 'recruiter@company.com',
    message: 'Would love to connect about an AI engineering role.',
  });
  assert.equal(hasContactErrors(validErrors), false);
});

test('buildMailtoFallbackUrl encodes recipient, subject, and body properly', () => {
  const url = buildMailtoFallbackUrl('aishaanaazz@gmail.com', {
    name: 'Hiring Team',
    email: 'team@company.com',
    message: 'Hello Ayesha!',
  });
  assert.ok(url.startsWith('mailto:aishaanaazz@gmail.com?subject='));
  assert.ok(url.includes(encodeURIComponent('New portfolio message from Hiring Team')));
  assert.ok(url.includes(encodeURIComponent('Hello Ayesha!')));
});

test('formatResumePlainText includes exact requested credentials without fabrication', () => {
  const txt = formatResumePlainText({
    name: PORTFOLIO_DATA.profile.name,
    title: PORTFOLIO_DATA.profile.title,
    email: PORTFOLIO_DATA.contact.email,
    githubHandle: PORTFOLIO_DATA.contact.githubHandle,
    linkedinHandle: PORTFOLIO_DATA.contact.linkedinHandle,
    education: PORTFOLIO_DATA.education,
    experiences: PORTFOLIO_DATA.experiences,
    projects: PORTFOLIO_DATA.projects,
    skillCategories: PORTFOLIO_DATA.skillCategories,
  });

  assert.ok(txt.includes('AYESHA NAAZ'));
  assert.ok(txt.includes('9.92 / 10'));
  assert.ok(txt.includes('98.2%'));
  assert.ok(txt.includes('Streevia'));
  assert.ok(txt.includes('Prompt Engineer & AI Content Creator'));
  assert.ok(txt.includes('October 2026 – Present'));
  assert.ok(txt.includes('Infosys Springboard'));
  assert.ok(txt.includes('November 2025 – January 2026'));
  assert.ok(txt.includes('Poditivity Connect'));
  assert.ok(txt.includes('June 2024 – August 2024'));
  assert.ok(txt.includes('Smart Restaurant Management SaaS'));
  assert.ok(txt.includes('CardioVascular: Heart Disease Prediction System'));
  assert.ok(txt.includes('SkillPilot: Full-Stack Learning & Career Platform'));
});

test('projects map to their exact live application URLs and uploaded screenshots', () => {
  const byId = Object.fromEntries(PORTFOLIO_DATA.projects.map((p) => [p.id, p]));
  assert.equal(
    byId['smart-restaurant-saas']?.liveDemoUrl,
    'https://smart-restaurant-saas-mu.vercel.app/',
  );
  assert.equal(
    byId['smart-restaurant-saas']?.previewImage,
    '/assets/aistudio/image_3213ccef.png',
  );
  assert.equal(
    byId['skillpilot']?.liveDemoUrl,
    'https://skill-pilot-eta.vercel.app/',
  );
  assert.equal(
    byId['skillpilot']?.previewImage,
    '/assets/aistudio/image_c75eea8a.png',
  );
  assert.equal(
    byId['cardiovascular']?.liveDemoUrl,
    'https://cardiovascular-71ty.onrender.com/',
  );
  assert.equal(
    byId['cardiovascular']?.previewImage,
    '/assets/aistudio/image_6ff5cb8a.png',
  );
  assert.equal(
    byId['smart-restaurant-saas']?.githubUrl,
    'https://github.com/Aiysha-naaz/smart-restaurant-saas',
  );
  assert.equal(
    byId['cardiovascular']?.githubUrl,
    'https://github.com/Aiysha-naaz/CardioVascular',
  );
  assert.equal(
    byId['skillpilot']?.githubUrl,
    'https://github.com/Aiysha-naaz/SkillPilot',
  );
  for (const project of PORTFOLIO_DATA.projects) {
    assert.ok(project.githubUrl.startsWith('https://github.com/Aiysha-naaz/'));
    assert.equal(project.githubUrl.includes('[PASTE'), false);
  }
  assert.ok((byId['smart-restaurant-saas']?.previewWidth ?? 0) > 0);
  assert.ok((byId['smart-restaurant-saas']?.previewHeight ?? 0) > 0);
});

test('aiBuiltProjects is empty until AI-built projects are added', () => {
  assert.ok(Array.isArray(PORTFOLIO_DATA.aiBuiltProjects));
  assert.equal(PORTFOLIO_DATA.aiBuiltProjects.length, 0);
});


