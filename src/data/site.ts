// Everything you'll want to edit lives in this file.
// Lines marked TODO are placeholders until the real details are ready.

export const site = {
  name: 'Your Name', // TODO: the name to show on the site
  role: 'AI Automation Specialist',
  availability: 'Open to projects and roles',
  description:
    'AI Automation Specialist building n8n workflows and AI assistants for online businesses: social media posting, invoice processing and customer replies.',
  subline:
    'I build n8n workflows and AI assistants that post to your pages, read your invoices and answer your customers, so you can focus on selling.',
  url: 'https://example.com', // TODO: your domain, e.g. https://yourname.com
  email: '', // TODO: public contact email (used by the email link and the form fallback)
  bookingUrl: '', // TODO: Cal.com or Calendly link for the free call
  linkedinUrl: '', // TODO: your LinkedIn profile
  githubUrl: 'https://github.com/Leilajenelle',
  resumeUrl: '', // TODO: e.g. '/resume.pdf' after adding the file to /public
  photo: '/images/portrait-placeholder.svg', // TODO: replace with your professional photo
  location: 'Philippines · working with clients worldwide', // TODO: check
};

export type Service = {
  name: string;
  description: string;
  includes: string[];
  php: number;
  usd: number;
  unit?: string;
  note?: string;
};

// Suggested starting prices. Each currency is priced on its own, not converted.
export const services: Service[] = [
  {
    name: 'Social media auto-posting',
    description:
      'Facebook posts published on schedule from a Google Sheets calendar, with AI captions in your brand voice.',
    includes: [
      'Content calendar template',
      'AI captions in English, Tagalog or Taglish',
      'Text, photo and album posts',
      'Every post and error logged in your sheet',
    ],
    php: 8000,
    usd: 150,
    note: 'TikTok available as an add-on',
  },
  {
    name: 'Invoice and bookkeeping automation',
    description:
      'Invoices that arrive by email are read by AI and added to a Google Sheets ledger, organised for tax filing.',
    includes: [
      'Reads PDFs and phone photos',
      'Supplier, TIN, VAT and totals extracted',
      'Skips anything that is not an invoice',
      'Philippine receipt types supported',
    ],
    php: 10000,
    usd: 200,
  },
  {
    name: 'AI customer replies',
    description:
      'Comments, messages or emails sorted and answered by AI in your tone, with you approving what goes out.',
    includes: [
      'Facebook comments, Messenger or Gmail',
      'Urgent messages flagged for you',
      'Draft replies for one-tap approval',
      'Answers based on your own FAQ',
    ],
    php: 8000,
    usd: 150,
  },
];

export const extras: Service[] = [
  {
    name: 'Automation audit',
    description: 'A 45-minute call and a 1-page plan of what to automate first. Credited to any build.',
    includes: [],
    php: 1500,
    usd: 30,
  },
  {
    name: 'Monthly care plan',
    description: 'Monitoring, fixes and small changes to your automations.',
    includes: [],
    php: 2500,
    usd: 50,
    unit: '/ month',
  },
];

export const process = [
  { title: 'Discover', text: 'A free call to map the task and what it costs you today.' },
  { title: 'Design', text: 'A simple diagram of the workflow, agreed before anything is built.' },
  { title: 'Build and test', text: 'The automation, tested with your real data and edge cases.' },
  { title: 'Hand over', text: 'A walkthrough video, written docs and 2 weeks of support.' },
];

export const toolGroups = [
  { name: 'Automation', items: ['n8n', 'Webhooks', 'HTTP / REST APIs', 'Facebook Graph API'] },
  { name: 'AI', items: ['Claude', 'Gemini', 'Gemini Vision', 'ChatGPT', 'Prompt design', 'Data extraction'] },
  { name: 'Apps', items: ['Gmail', 'Google Sheets', 'Facebook Pages', 'Pancake', 'Telegram'] },
];

export const softSkills = ['Process mapping', 'Clear documentation', 'Client communication'];

// TODO: add real dates, courses and certificates.
export const experience = [
  {
    when: 'Now',
    title: 'AI Automation Specialist',
    text: 'Building n8n and AI workflows for online businesses, starting with the Luna Elisse boutique.',
  },
  {
    when: 'Before',
    title: 'Online business operations',
    text: 'Handled invoices, tax filing, and Facebook and TikTok posting: the work I now automate.',
  },
  {
    when: 'Learning',
    title: 'Courses and certificates',
    text: 'TODO: add n8n, AI or prompt-engineering courses here.',
  },
];

// Shown on the homepage once there are at least 2.
export const testimonials: { quote: string; name: string; role: string }[] = [];
