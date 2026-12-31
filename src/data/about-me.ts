// What the "Ask about my work" assistant is allowed to know: only what the site already says.
import { profile, featured, volunteer, more, jobs, education, skills } from './site';
import { caseStudies } from './caseStudies';
import { builds, consultations, organizations, recommendations } from './volunteering';

const project = (p: (typeof featured)[number]) =>
  `- ${p.name}: ${p.summary} Built with ${p.stack.join(', ')}.${p.links.map((l) => ` ${l.label}: ${l.href}`).join('')}${p.caseStudy ? ` Case study: ${p.caseStudy}` : ''}`;

export const facts = `
BASICS
${profile.name}, ${profile.title}, ${profile.location}. More than three years of professional experience. Authorized to work in the U.S. without visa sponsorship.
Email: ${profile.email}. Book a 30-minute call: ${profile.booking}. GitHub: ${profile.github}. LinkedIn: ${profile.linkedin}. Resume: ${profile.resume}

JOBS
${jobs.map((j) => `- ${j.role} at ${j.company} (${j.place}), ${j.dates}. ${j.points.join(' ')}`).join('\n')}

EDUCATION
${education.map((e) => `- ${e.degree}, ${e.school}, ${e.dates}`).join('\n')}

TOOLS
${Object.entries(skills).map(([k, v]) => `- ${k}: ${v}`).join('\n')}

PROJECTS (page: /work)
${[...featured, ...volunteer, ...more].map(project).join('\n')}

CASE STUDIES
${caseStudies.map((c) => `${c.name}: ${c.sections.map((s) => s.text.join(' ')).join(' ')}`).join('\n')}

VOLUNTEERING (page: /volunteering), ${organizations} organizations
${builds.map((b) => `- ${b.org} (${b.when}): ${b.title}. ${b.text}`).join('\n')}
Free consultations: ${consultations.map((c) => `${c.org} (${c.topic})`).join('; ')}
Recommendations: ${recommendations.map((r) => `“${r.text}” ${r.name}, ${r.about}`).join(' ')}

WRITING (page: /writing)
More than 250 short posts, mostly about TypeScript, Node.js, React and databases.
`.trim();
