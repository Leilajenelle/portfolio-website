// Everything you are likely to edit lives in this file.
// Text marked SAMPLE is a stand-in: replace it with your own before you share the site.

export const site = {
  logo: 'LJC - AI AUTOMATION SPECIALIST', // top left corner
  name: 'Leila Jenelle',
  role: 'AI Automation Specialist',
  tagline: 'From doing the busywork to building what does it.',
  subline: "Tell me what drains your day. I'll build a way out.",
  location: 'Philippines',
  email: 'leilajenelle67@gmail.com',
  // These stay hidden while they are ''.
  linkedin: '', // e.g. 'https://www.linkedin.com/in/your-name'
  facebook: '', // e.g. 'https://www.facebook.com/your-page'
  tiktok: '', // e.g. 'https://www.tiktok.com/@your-name'
  booking: '', // e.g. 'https://calendly.com/your-name'
  resume: '', // put the PDF in the public folder, then write '/its-file-name.pdf'
};

export const sections = [
  { label: 'Home', href: '#main' },
  { label: 'About Me', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Pricing', href: '#pricing' },
  { label: 'Contact', href: '#contact' },
];

// The main button books a call. Until there is a booking link, it goes to the contact form.
export const mainAction = site.booking ? { label: 'Book a Call', href: site.booking } : { label: 'Get in Touch', href: '#contact' };

// The bar under your photo.
export const stats = [
  { big: '3 Years', small: 'In Business and Media Team', icon: 'medal' },
  { big: 'Worked With', small: 'Multiple Clients and Business Owners', icon: 'people' },
  { big: 'Available', small: 'Full-Time and Working With Clients Worldwide', icon: 'phone' },
];

export const reasons = [
  'I have done this work by hand, so I know the steps.',
  'I use the apps you already have.',
  'I plan where a person should check the result.',
  'I explain workflows in plain words.',
  'I can repair automations you already use.',
];

// role and dates stay hidden while they are ''.
// logo: the business's logo file in src/assets/logos (e.g. luna-elisse.png). Until it's there, a dashed spot shows instead.
export const experience = [
  { company: 'Luna Elisse Online Shop - Clothing Business', logo: 'luna-elisse', role: '', dates: '', text: 'Building Automations, Running Ads, Invoices and Tax Filing, Plus Facebook and TikTok Posting.' },
  { company: 'Tranzzie Eyeglasses - Optical Clinic', logo: 'tranzzie', role: '', dates: '', text: 'Facebook and TikTok Posting.' },
];

// Your pictures go in src/assets with the "picture" name, e.g. project-1.jpg.
// tools: the apps used. A tool shows its logo if src/assets/logos has it (e.g. google-sheets.svg), its name always.
export const projects = [
  {
    title: 'Facebook Auto-Posting',
    client: 'Client: Luna Elisse Online Shop',
    picture: 'project-1',
    sample: 'project-posting',
    // Shows the whole picture (not cropped), and it opens bigger when clicked.
    whole: true,
    // Each step: [the bold start, the explanation after it]. Shown as numbered steps.
    how: [
      ['You plan.', 'Add each post to a simple Google Sheet calendar: product details, photos, date and time. Mark it "Ready."'],
      ['The system checks.', 'Every 15 minutes, it looks for a post that is due.'],
      ['AI writes the caption.', "If you've written your own, it uses yours."],
      ['It reviews the post.', 'It checks that the caption includes the price and that the photos work.'],
      ['It publishes to Facebook.', 'It can post text only, one photo or up to 10 photos.'],
      ['It reports back.', 'Your sheet shows "Posted" with the link, or "Failed" with the reason.'],
    ],
    tools: ['n8n', 'Google Sheets', 'Gemini', 'Facebook'],
    result: 'The result: Prepare a week of posts in one sitting, keep your page active, and spend more time serving customers.',
  },
  {
    title: 'AI Invoice Processing',
    client: 'Client: Luna Elisse Online Shop',
    picture: 'project-2',
    sample: 'project-invoice',
    // Shows the whole picture (not cropped), and it opens bigger when clicked.
    whole: true,
    // Each step: [the bold start, the explanation after it]. Shown as numbered steps.
    how: [
      ['An invoice arrives by email.', 'The system spots service invoice emails in your Gmail inbox that have a PDF or photo attached.'],
      ['AI reads it.', 'It works with PDF files and JPG or PNG photos.'],
      ['It picks out the key details.', 'This includes the supplier, TIN, date and VAT amounts.'],
      ['It filters the files.', "Attachments that aren't invoices are skipped."],
      ['It records everything.', 'The details are neatly formatted and added as a new row in your Google Sheet.'],
    ],
    tools: ['n8n', 'Gmail', 'Gemini', 'Google Sheets'],
    result: 'The result: Less encoding, organized records and easier bookkeeping.',
  },
  {
    title: 'AI Lead Management',
    client: 'Client: Luna Elisse Online Shop',
    picture: 'project-3',
    sample: 'project-glasses',
    // Shows the whole picture (not cropped), and it opens bigger when clicked.
    whole: true,
    // Each step: [the bold start, the explanation after it, and if needed a list of choices under it].
    how: [
      ['A lead comes in.', 'Inquiries are collected from your lead form, website and email.'],
      ['The system cleans the list.', 'Repeat entries are skipped.'],
      ['AI reads and scores each one.', "It rates how promising the lead is and ignores messages that aren't real inquiries."],
      ['Every real lead is saved.', 'The details go into one Google Sheet.'],
      ['The right action happens.', '', [
        'Hot or qualified: your sales team is alerted by email and Telegram.',
        'Unclear: a person is asked to check.',
        'Not ready yet: the lead stays in the sheet for later.',
      ]],
      ['Replies and reminders are prepared.', 'For email leads, a reply is drafted for you to review and send. Every day at 9 AM, you get a reminder about leads nobody has contacted.'],
    ],
    tools: ['n8n', 'Gmail', 'Gemini', 'Google Sheets', 'Telegram'],
    result: 'Know which leads to call first, and stop losing track of the rest.',
  },
];

// The 8 social media posts in Project Works: what each picture shows (read aloud to blind visitors).
// The picture goes in src/assets as work-1.jpg, work-2.jpg… An empty one says "Social media post" and its number.
export const works = [
  'Tranzzie Eyeglasses Facebook post about progressive lenses',
  'Tranzzie Eyeglasses Facebook post about photochromic lenses, indoors and outdoors',
  'Tranzzie Eyeglasses Facebook post for a Buy 1 Take 1 sale',
  'Tranzzie Eyeglasses post about photochromic lenses with blue light protection',
  'Luna Elisse Online Shop post: a guide to choosing loose, baggy, skinny or balloon pants',
  'Luna Elisse Online Shop post: a peek at pants in six colors, asking which is yours',
  'Luna Elisse Online Shop post: Cargo Season, Uniqlo and GU cargo pants',
  'Luna Elisse Online Shop post: Pants Trivia, four fun facts about pants',
];

// "logo" is the file name in src/assets/logos (without the ending). A tool with no logo file yet
// shows its name in letters instead: add e.g. src/assets/logos/ghl.png and it appears.
export const skills = [
  { name: 'Claude', kind: 'AI tool', logo: 'claude' },
  { name: 'ChatGPT', kind: 'AI tool', logo: 'chatgpt' },
  { name: 'Gemini', kind: 'AI tool', logo: 'gemini' },
  { name: 'n8n', kind: 'Automation tool', logo: 'n8n' },
  { name: 'GHL', kind: 'Automation tool', logo: 'ghl' },
  { name: 'Make', kind: 'Automation tool', logo: 'make' },
  { name: 'Zapier', kind: 'Automation tool', logo: 'zapier' },
];

// PRICES: write amounts the way you want them shown, e.g. '$150' or '₱8,000'.
// Anything left as '' shows "Ask for a quote".
export const hourlyRate = '';

export const services = [
  { title: 'Social Media Automation', text: 'Captions written and posts published from a sheet you plan in.', from: '', picture: 'service-1', sample: 'service-social' },
  { title: 'Invoice Automation', text: 'Invoices read from your email and saved to a spreadsheet you can check.', from: '', picture: 'service-2', sample: 'service-invoice' },
  { title: 'Custom Workflows', text: 'The apps you already use, connected so a repeated task runs by itself.', from: '', picture: 'service-3', sample: 'service-custom' },
  { title: 'Workflow Repairs', text: 'Automations that break or do half the job, found and fixed.', from: '', picture: 'service-4', sample: 'service-repair' },
];

export const packages = [
  { name: 'One Workflow', price: '$130 per project', note: 'The price may vary depending on the project.', includes: ['One task automated from start to finish', 'Tested with your own examples', 'A short guide to how it runs'] },
  { name: 'Several Workflows', price: '', includes: ['Everything in One Workflow, for each task', 'Workflows that pass details to each other', 'A walkthrough once it is all running'] },
  { name: 'Monthly Support', price: '', includes: ['Regular checks that your workflows still run', 'Repairs when a connected app changes', 'Small changes when your process changes'] },
];

// PAGES AND ACCOUNTS (in Project Works): the pages you handle, in the same order as their pictures
// (src/assets/page-1.png, page-2.png: the top of each profile, down to the followers). Clicking one opens it bigger.
export const pages = [
  { name: 'Luna.Elisse Online Shop on TikTok' },
  { name: 'Tranzzie Eyeglasses on Facebook' },
];
