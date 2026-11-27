import type { AskQaItem, SkillCategory, SkillCategoryId } from '../data/portfolioData';

export interface ContactFormValues {
  name: string;
  email: string;
  message: string;
}

export interface ContactFormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function lerp(start: number, end: number, factor: number): number {
  return start + (end - start) * factor;
}

export function computeTiltAngles(
  relX: number,
  relY: number,
  maxDeg = 7,
): { rotateX: number; rotateY: number } {
  const clampedX = Math.max(-0.5, Math.min(0.5, relX));
  const clampedY = Math.max(-0.5, Math.min(0.5, relY));
  return {
    rotateX: Number((-clampedY * 2 * maxDeg).toFixed(2)),
    rotateY: Number((clampedX * 2 * maxDeg).toFixed(2)),
  };
}

export function filterSkillCategories(
  categories: SkillCategory[],
  activeCategory: SkillCategoryId,
): SkillCategory[] {
  if (activeCategory === 'all') {
    return categories;
  }
  return categories.filter((category) => category.id === activeCategory);
}

export function countVisibleSkills(categories: SkillCategory[]): number {
  return categories.reduce((sum, category) => sum + category.items.length, 0);
}

export function resolveAskAnswer(query: string, items: AskQaItem[]): string {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return 'Pick one of the suggested questions below or ask about my projects, skills, internship, or education.';
  }

  let bestMatch: AskQaItem | null = null;
  let bestScore = 0;

  for (const item of items) {
    if (item.question.toLowerCase() === normalized) {
      return item.answer;
    }

    let score = 0;
    for (const keyword of item.keywords) {
      if (normalized.includes(keyword.toLowerCase())) {
        score += 1;
      }
    }

    if (score > bestScore) {
      bestScore = score;
      bestMatch = item;
    }
  }

  if (bestMatch && bestScore > 0) {
    return bestMatch.answer;
  }

  return "Great question! I'm Ayesha Naaz, a B.Tech CSE graduate (9.92 / 10 CGPA) building full-stack web apps and AI tools with React.js, Node.js, TypeScript, Python, and LangGraph. Try asking about my tech stack, projects, or internships.";
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactForm(values: ContactFormValues): ContactFormErrors {
  const errors: ContactFormErrors = {};
  const trimmedName = values.name.trim();
  const trimmedEmail = values.email.trim();
  const trimmedMessage = values.message.trim();

  if (trimmedName.length < 2) {
    errors.name = 'Please enter your name (at least 2 characters).';
  }

  if (!trimmedEmail) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (trimmedMessage.length < 10) {
    errors.message = 'Please enter a message (at least 10 characters).';
  }

  return errors;
}

export function hasContactErrors(errors: ContactFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function buildMailtoFallbackUrl(
  recipient: string,
  values: ContactFormValues,
): string {
  const subject = `New portfolio message from ${values.name.trim()}`;
  const body = `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`;
  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function formatResumePlainText(data: {
  name: string;
  title: string;
  email: string;
  githubHandle: string;
  linkedinHandle: string;
  education: Array<{
    degree: string;
    institution: string;
    period: string;
    score: string;
    scoreLabel: string;
  }>;
  experiences: Array<{
    role: string;
    organization: string;
    period: string;
    highlights: string[];
  }>;
  projects: Array<{
    title: string;
    summary: string;
    technologies: string[];
  }>;
  skillCategories: Array<{
    title: string;
    items: string[];
  }>;
}): string {
  const lines: string[] = [
    data.name.toUpperCase(),
    data.title,
    `Email: ${data.email} | GitHub: ${data.githubHandle} | LinkedIn: ${data.linkedinHandle}`,
    '',
    'EDUCATION',
    ...data.education.map(
      (edu) =>
        `${edu.degree} — ${edu.institution} (${edu.period}) · ${edu.scoreLabel}: ${edu.score}`,
    ),
    '',
    'EXPERIENCE',
    ...data.experiences.flatMap((exp) => [
      `${exp.organization} — ${exp.role} (${exp.period})`,
      ...exp.highlights.map((item) => `- ${item}`),
    ]),
    '',
    'PROJECTS',
    ...data.projects.flatMap((proj) => [
      `${proj.title} [${proj.technologies.join(', ')}]`,
      `  ${proj.summary}`,
    ]),
    '',
    'TECHNICAL SKILLS',
    ...data.skillCategories.map((cat) => `${cat.title}: ${cat.items.join(', ')}`),
  ];

  return lines.join('\n');
}
