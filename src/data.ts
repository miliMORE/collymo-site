export const EMAIL = 'collinsmilimo47@gmail.com';
export const GITHUB = 'https://github.com/miliMORE';
export const LINKEDIN = 'https://www.linkedin.com/in/collins-milimo-90a136284/';

export type Role = {
  when: string;
  title: string;
  org: string;
  orgHref?: string;
  points: string[];
};

/** Split a duty line so verdictethics.com is a real link, wording unchanged. */
export function rolePoint(text: string): { text: string; href?: string }[] {
  const label = 'verdictethics.com';
  if (!text.includes(label)) return [{ text }];
  const chunks = text.split(label);
  const out: { text: string; href?: string }[] = [];
  chunks.forEach((chunk, i) => {
    if (chunk) out.push({ text: chunk });
    if (i < chunks.length - 1) out.push({ text: label, href: 'https://verdictethics.com' });
  });
  return out;
}

export const ROLES: Role[] = [
  { when: 'Present', title: 'Developer', org: 'Internet Congress', orgHref: 'https://internetcongress.org',
    points: ['Builds web platforms for clients, including VERDICT, a research ethics review platform (verdictethics.com)'] },
  { when: 'Feb 2025 – present', title: 'Data Coordinator', org: 'Victoria Biomedical Research Institute (VIBRI)',
    points: ['Oversees data collection quality control, data entry, query resolution and statistical analysis, with performance reports','Generates statistical follow-up and monitoring reports','Designs and maintains data collection forms and study-specific source documents','Manages database backups and study filing systems','Documents data cleaning, standardisation and analysis procedures','Builds participant visit schedules and planners','Site visits to troubleshoot data issues'] },
  { when: 'Jan 2024 – Feb 2025', title: 'Regulatory Affairs Officer', org: 'KEMRI - Butere',
    points: ['Regulatory documentation and submissions under Good Clinical Practice and applicable guidelines','Liaison with ethics committees, sponsors and investigators for study approvals','Timelines, communication and documentation for submissions and audit preparation'] },
  { when: 'Sep 2021 – Feb 2025', title: 'Data Clerk', org: 'KEMRI - Butere',
    points: ['Data entry, validation and digitisation on Phase 1 to 4 clinical trials and validation studies','Document control, organisation and archiving'] },
];

export const SYSTEMS: { name: string; detail: string }[] = [
  { name: 'Oracle Clinical One', detail: 'electronic data capture; visit and form completeness checks' },
  { name: 'STATA', detail: 'statistical reports and analysis' },
  { name: 'SQL', detail: 'data cleaning, standardisation and reporting' },
  { name: 'Excel', detail: 'visit trackers, workbooks and statistical reports' },
  { name: 'Python', detail: 'software for research and operations teams, including Django applications' },
  { name: 'EDC UI automation', detail: 'scripts to retrieve or track entries in EDC systems' },
  { name: 'Word', detail: 'source-document worksheets, SOPs and other clinical documents' },
  { name: 'REDCap Cloud', detail: 'CRF mapping for REDCap Cloud' },
];

export const COMPETENCIES: string[] = [
  'Data collection quality control',
  'Query resolution',
  'Source document worksheets and study-specific form design',
  'Participant visit trackers and planners',
  'Standard operating procedures (SOPs)',
  'Regulatory submissions',
  'Liaison with monitors, sponsors, investigators and ethics committees',
  'Audit preparation',
];

export const CLINICAL_CREDENTIALS: { heading: string; items: string[] }[] = [
  { heading: 'Education', items: [
    'BSc Mathematics, University of Nairobi, 2017–2021',
    'Mobile Software Development & Entrepreneurship Program (MIT), eMobilis Mobile Technology Institute, May 2017',
  ] },
  { heading: 'Short courses', items: [
    'Modern Records Management, University of Nairobi, Department of Library & Information Science, Oct 2022',
  ] },
  { heading: 'CITI Program', items: [
    'Good Clinical Practice Course, CITI Program, Jul 2021',
    'Good Clinical Practice Course Refresher, CITI Program, Jun 2025, valid through Jun 2028',
    'Human Subjects Protection Training, CITI Program, Jun 2025, valid through Jun 2028',
    'Biomedical Responsible Conduct of Research, CITI Program, Feb 2025',
    'Big Data and Data Science Research Ethics, CITI Program, Jun 2025',
  ] },
];

// 13 studies from the CV, summarised. No protocol codes, sponsors or product names.
export const STUDY_GROUPS = [
  { type: 'Vaccine trials', studies: [
    { phase: 'Phase 2b', title: 'Tuberculosis vaccine efficacy, safety and immunogenicity', who: 'Adolescents and adults aged 14–45' },
    { phase: 'Phase 3', title: 'Tuberculosis vaccine prophylactic efficacy, safety and immunogenicity', who: 'Adolescents and adults' },
    { phase: 'Phase 2/3', title: 'Bivalent typhoid and paratyphoid A conjugate vaccine', who: 'Infants aged 9–12 months' },
    { phase: 'Phase 3', title: 'Respiratory syncytial virus (RSV) vaccine', who: 'Infants and toddlers' },
    { phase: 'Phase 3', title: 'Measles, mumps and rubella (MMR) vaccine non-inferiority', who: 'Children aged 9–11 months' },
    { phase: 'Phase 3', title: 'Adjuvanted recombinant protein COVID-19 vaccines', who: 'Adults 18+' },
    { phase: 'Phase not stated', title: 'Infant combination vaccine on the national immunisation schedule', who: 'Infants' },
  ] },
  { type: 'Sickle cell disease therapeutics', studies: [
    { phase: 'Phase 1', title: 'Single and multiple ascending dose safety and pharmacokinetics', who: 'Healthy volunteers and people with sickle cell disease' },
    { phase: 'Phase 2/3', title: 'Efficacy and safety of an investigational therapy', who: 'People with sickle cell disease' },
    { phase: 'Phase 3', title: 'Reducing vaso-occlusive crises', who: 'Adolescents and adults' },
    { phase: 'Phase 4', title: 'Treatment of leg ulcers', who: 'People with sickle cell disease' },
  ] },
  { type: 'Infectious disease: treatment', studies: [
    { phase: 'Phase not stated', title: 'Clearance of high-risk human papillomavirus (HPV)', who: 'Randomised, placebo-controlled' },
  ] },
  { type: 'Diagnostics validation', studies: [
    { phase: 'Non-interventional', title: 'Clinical validation of a scanner for detecting HIV, tuberculosis and malaria', who: 'Validation study' },
  ] },
];

export type Project = {
  slug: string;
  name: string;
  tag: string;
  tags: string[];
  blurb: string;
  stack: string[];
  outcome?: string;
  /** In-app case study. */
  href?: string;
  /** Public marketing page. Shown as a small "Visit site" link. */
  site?: { href: string; label: string };
  /** Public repository. Shown as a small link, same style as `site`. */
  repo?: { href: string; label: string };
  shot?: { name: string; url: string; alt: string };
};

export const PROJECTS: Project[] = [
  { slug: 'verdict', name: 'VERDICT', tag: 'Internet Congress', tags: ['client'], blurb: 'Built at Internet Congress: a platform for research ethics and scientific review committees, covering submissions, reviews, meetings, decisions and verifiable approval letters. Stack: Next.js, TypeScript, Prisma and PostgreSQL.', shot: { name: 'verdict-home', url: 'verdictethics.com', alt: 'The VERDICT marketing site home page' }, stack: ['Next.js','TypeScript','Prisma','PostgreSQL'], site: { href: 'https://verdictethics.com', label: 'verdictethics.com' } },
  { slug: 'shelfcast', name: 'ShelfCast', tag: 'SaaS', tags: ['saas'], blurb: 'A personal project that turns ebooks you already own into private, downloadable audiobooks. Upload an owned EPUB or text-layer PDF; a background worker converts it with text-to-speech, and the audio stays private to your account. Stack: Next.js, TypeScript, Prisma, PostgreSQL and Docker.', shot: { name: 'shelfcast-home', url: 'ShelfCast (local demo)', alt: 'The ShelfCast landing page' }, stack: ['Next.js','TypeScript','Prisma','PostgreSQL','Docker'], href: '/projects/shelfcast' },
  { slug: 'salary-survey', name: 'Public-service salary survey platform', tag: 'Client work', tags: ['client'], blurb: 'Built for a client: a county public-service salary and remuneration survey platform in Django. It supports questionnaires, catalogues, document attachments and workflows, role-based accounts, reports, workbook exports and an administrator audit trail. Client name withheld.', stack: ['Python','Django','openpyxl'] },
  { slug: 'fee-ledger', name: 'School fee & M-Pesa ledger', tag: 'Client work', tags: ['client'], blurb: 'Built for a client: a Django system for student fee structures, payments, a ledger, bank and M-Pesa import batches, expenses and budgets, with role-based staff access. Client name withheld.', stack: ['Python','Django'] },
  { slug: 'lreg', name: 'LReg', tag: 'SaaS', tags: ['saas'], blurb: 'A Flask and SQLite registry for the LCAF programme, covering learners, facilitators, schedules, attendance, schedule export and audit-friendly utilities.', stack: ['Flask','SQLite'], repo: { href: 'https://github.com/miliMORE/LReg', label: 'GitHub' } },
  { slug: 'daybook', name: 'DayBook', tag: 'SaaS', tags: ['saas'], blurb: 'A private-by-default log for habits, books, activities and routines, with follow requests and no comments or likes. Stack: Next.js, Prisma and PostgreSQL.', stack: ['Next.js','Prisma','PostgreSQL'], site: { href: 'https://daybook.collymo.com', label: 'daybook.collymo.com' } },
  { slug: 'patient-support', name: 'Patient support platform for a health non-profit', tag: 'Client work', tags: ['client'], blurb: 'Built for a client: visit tracking for a patient community. Stack: Django, PostgreSQL and Redis. Client name withheld; no public link.', stack: ['Django','PostgreSQL','Redis'] },
];
