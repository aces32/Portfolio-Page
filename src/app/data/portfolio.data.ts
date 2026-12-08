/*
 * All site content lives here. Edit this file to update the portfolio.
 * Source: "Sulaimon Buari CV - Germany" (latest CV) with detail from the Master CV.
 * Numbers are copied exactly from the CV — don't round them.
 */
import { CaseStudy, Certification, Degree, Domain, Metric, Profile, Role, SkillGroup } from './portfolio.models';

export const PROFILE: Profile = {
  name: 'Sulaimon Buari',
  title: 'Software Developer',
  headline: '.NET · C# · TypeScript · Azure',
  location: 'Munich, Germany',
  email: 'buarisulaimon@gmail.com',
  linkedin: 'https://www.linkedin.com/in/buari-sulaimon-9907ba136',
  calendly: 'https://calendly.com/sulaimonbuari/introduction-meeting',
  // Copy of "Sulaimon Buari CVs/Sulaimon Buari CV - Germany.pdf". Replace this file when the CV changes.
  cv: '/cv/', // in-site viewer page (renders the PDF so it opens in every browser)
  cvPdf: '/assets/Sulaimon-Buari-CV.pdf',
  cvFileName: 'Sulaimon-Buari-CV.pdf',
  languages: 'English (native) · German (A2)',
  residence: 'Permanent residence, Germany',
};

export const METRICS: Metric[] = [
  { value: '1M+', label: 'transactions a day', note: '.NET Core, Azure & Elasticsearch services at GTBank' },
  { value: '10,000+', label: 'corporate clients', note: 'served by GAPS, the payment system I led' },
  { value: '500,000+', label: 'loan applications a year', note: 'processed by QuickCredit' },
  { value: '9+', label: 'years shipping software', note: 'since 2017, Lagos → Munich' },
];

export const DOMAINS: Record<Domain, string> = {
  banking: 'Banking & payments',
  insurance: 'Insurance',
  media: 'Media & streaming',
  industrial: 'Industrial',
  maritime: 'Maritime',
};

export const EXPERIENCE: Role[] = [
  {
    company: 'ATS Life Sciences Systems', place: 'Munich, Germany', role: 'Software Developer',
    date: '08/2025 — present', domain: 'industrial', current: true,
    // Kept deliberately general (NDA): don't name specific products or features here.
    summary: 'Full-stack industrial software for life-science manufacturing.',
    bullets: [
      'Build and maintain full-stack industrial software for life-science manufacturing.',
      'Develop TypeScript frontends for engineers and stakeholders.',
      'Turn machine-level requirements into software with controls, electrical and systems engineers across several countries.',
      'Contribute to CI/CD pipelines and Git workflows for reliable releases in a regulated industry.',
    ],
    tech: ['TypeScript', 'Git', 'CI/CD'],
  },
  {
    company: 'Appsfactory', place: 'Munich, Germany', role: 'Software Developer',
    date: '2022 — 06/2025', domain: 'media',
    summary: 'Client applications, live-streaming and video-on-demand events, and infrastructure automation.',
    bullets: [
      'Built client applications in Java, C#, .NET, MongoDB and Azure across 6+ agile teams, including an inventory automation that cut stock errors by 40%.',
      'Automated infrastructure with Terraform, Pulumi and Ansible Tower, improving application reliability.',
      'Delivered live-streaming and video-on-demand events for media clients; set coding standards and shaped architecture.',
    ],
    tech: ['C#', '.NET', 'Java', 'Azure', 'MongoDB', 'Terraform', 'Pulumi', 'Ansible Tower'],
  },
  {
    company: 'Bank of Industry', place: 'Lagos, Nigeria', role: 'Software Developer',
    date: '2021 — 2022', domain: 'banking',
    summary: "Loan Portal, Internet Banking and the bank's move to Azure.",
    bullets: [
      "Built the bank's Loan Portal and Internet Banking with .NET Core and Azure, raising user engagement by 25%.",
      'Helped move core systems to Azure, cutting downtime by 30% and improving scalability by 40%.',
      'Built automated CI/CD pipelines in Azure DevOps, reducing errors in production releases.',
    ],
    tech: ['.NET Core', 'C#', 'Azure', 'Azure DevOps', 'CI/CD'],
  },
  {
    company: 'Thynk Software / RightShip', place: 'Gozo, Malta · freelance', role: 'Software Developer (freelance)',
    date: '2021 — 2022', domain: 'maritime',
    summary: 'Maritime platform redesign.',
    bullets: ['Redesigned the RightShip landing and How-To pages with Aurelia, .NET, Azure and SQL Server.'],
    tech: ['Aurelia', '.NET', 'Azure', 'SQL Server'],
  },
  {
    company: 'Allianz Nigeria', place: 'Lagos, Nigeria', role: 'Software Developer',
    date: '2021', domain: 'insurance',
    summary: 'Claims processing, policy management and every financial integration.',
    bullets: [
      'Maintained and improved claims-processing and policy-management systems, reducing turnaround times.',
      'Owned all financial integrations in C# and .NET, ensuring data accuracy for enterprise applications.',
      'Delivered solutions in C#, MSSQL and Azure for internal stakeholders and cross-functional teams.',
    ],
    tech: ['C#', '.NET', 'MSSQL', 'Azure'],
  },
  {
    company: 'Guaranty Trust Bank Plc', place: 'Lagos, Nigeria', role: 'Software Developer',
    date: '2017 — 2021', domain: 'banking',
    summary: 'Corporate payments, SME lending and high-volume transaction services.',
    bullets: [
      'Led development of GAPS, the automated payment system for 10,000+ corporate clients, cutting processing time by 40%.',
      'Built and launched QuickCredit, a loan platform with eligibility checks, approvals and real-time tracking (500,000+ applications/year).',
      'Built .NET Core, Azure and Elasticsearch services handling 1M+ transactions a day, improving response times by 30%.',
      'Onboarded and trained new developers and updated the Tech Academy C# curriculum.',
    ],
    tech: ['C#', '.NET Core', 'Azure', 'Elasticsearch', 'MSSQL', 'REST', 'SOAP'],
  },
];

export const WORK: CaseStudy[] = [
  {
    ns: 'GTBank.Payments', name: 'GAPS', metric: '10,000+', metricLabel: 'corporate clients',
    text: "GTBank's automated payment system — corporate internet banking for vendor, supplier and payroll payments. I led its development and cut processing time by 40%.",
    tags: ['C#', '.NET', 'MSSQL', 'Payments'],
  },
  {
    ns: 'GTBank.Lending', name: 'QuickCredit', metric: '500,000+', metricLabel: 'applications a year',
    text: 'A loan platform with eligibility checks, approvals and real-time tracking. Built, launched and maintained.',
    tags: ['.NET', 'Workflows', 'Lending'],
  },
  {
    ns: 'GTBank.Transactions', name: 'High-volume services', metric: '1M+', metricLabel: 'transactions a day',
    text: '.NET Core, Azure and Elasticsearch services behind the bank’s transaction flow, with response times improved by 30%.',
    tags: ['.NET Core', 'Azure', 'Elasticsearch'],
  },
  {
    ns: 'BOI.Cloud', name: 'Azure modernisation', metric: '−30%', metricLabel: 'downtime',
    text: "Helped move Bank of Industry's core systems to Azure, with CI/CD pipelines in Azure DevOps. Scalability improved by 40%.",
    tags: ['Azure', 'Azure DevOps', 'CI/CD'],
  },
  {
    ns: 'Appsfactory.Inventory', name: 'Inventory automation', metric: '−40%', metricLabel: 'stock errors',
    text: 'An inventory automation for a client platform, built across Java, C#, .NET, MongoDB and Azure.',
    tags: ['.NET', 'MongoDB', 'Azure'],
  },
];

export const SKILLS: SkillGroup[] = [
  { ns: 'Languages', items: ['C#', 'TypeScript', 'JavaScript', 'Java', 'SQL'] },
  { ns: 'Frameworks', items: ['.NET', '.NET Core', 'Entity Framework Core', 'Dapper', 'Angular', 'Spring Boot', 'WPF'] },
  { ns: 'Cloud.DevOps', items: ['Azure', 'Azure DevOps', 'Docker', 'Kubernetes', 'Terraform', 'Pulumi', 'Ansible'] },
  { ns: 'Data', items: ['MSSQL', 'PostgreSQL', 'MongoDB', 'Elasticsearch'] },
  { ns: 'Architecture', items: ['Microservices', 'REST', 'SOAP', 'gRPC', 'RabbitMQ'] },
  { ns: 'SourceControl', items: ['Git', 'GitHub', 'Bitbucket'] },
];

export const CERTIFICATIONS: Certification[] = [
  { name: 'Microsoft Certified: Azure Developer Associate (AZ-204)', by: 'Microsoft', featured: true },
  { name: 'Kubernetes hands-on lab', by: 'KodeKloud' },
];

export const EDUCATION: Degree[] = [
  { degree: 'M.Sc. Oil and Gas Management', school: 'South America University · Delaware, USA', date: '2017', note: 'Full scholarship' },
  { degree: 'B.Sc. Electronics and Computer Engineering', school: 'Lagos State University · Nigeria', date: '2011 — 2015', note: 'Second Class Upper' },
];
