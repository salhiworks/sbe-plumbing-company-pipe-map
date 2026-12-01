// The words, photos and choices the owner edits in the dashboard
// (/admin/ → Website). Every field has a default, so the website is complete
// before anything is edited — and every default is true of any plumbing
// company: no business name, no town, no claim, no registration number (the
// demo's Bore & Bend and Nottingham words are in demo.ts). Bounded on purpose: the
// owner changes content, never the layout. Field ids are permanent — rename a
// label, never an id. See CUSTOMIZE.md for what each section controls.
import { defineSiteContent } from '@profitstudio/service-business-engine';
import { ACCENTS, DEFAULT_ACCENT } from './palette';

export const siteContent = defineSiteContent({
  sections: [
    {
      id: 'brand',
      label: 'Brand',
      description: 'Your logo and the accent colour of buttons and links. The business name, phone and email are in Settings.',
      fields: [
        { id: 'brand.logo', type: 'image', label: 'Logo', default: null, aspect: 'wide, transparent background', help: 'Optional. A wide PNG or WebP on a transparent background, at least 400 px wide. Without one, the business name is set as the wordmark.' },
        { id: 'brand.accent', type: 'color', label: 'Accent colour', default: DEFAULT_ACCENT, options: [...ACCENTS], help: 'Buttons and links. Every choice keeps text readable.' },
        { id: 'brand.descriptor', type: 'text', label: 'What you do, in a few words', default: 'Plumbing', maxLength: 40, required: true, help: 'Shown beside your name in the header.' },
      ],
    },
    {
      id: 'home',
      label: 'Home page — top',
      fields: [
        { id: 'home.eyebrow', type: 'text', label: 'Line above the headline', default: 'Plumbing for homes', maxLength: 60, help: 'For example your trade and your town.' },
        { id: 'home.headline', type: 'text', label: 'Headline', default: 'Plumbing, *properly routed.*', maxLength: 70, required: true, help: 'Put a word or two between *asterisks* to set them in copper.' },
        { id: 'home.intro', type: 'longText', label: 'Introduction', default: 'Repairs, bathrooms, kitchens, hot water, drains and re-piping — the leak found before anything is replaced, the work explained in plain words.', maxLength: 300 },
        { id: 'home.heroImage', type: 'image', label: 'Main photo', default: null, aspect: '4:3', help: 'Landscape, at least 1600 px wide: your own work. Without one, the bundled demonstration photograph is shown.' },
        { id: 'home.primaryCta', type: 'text', label: 'Main button', default: 'Request a quote', maxLength: 30, required: true, help: 'Opens the request form.' },
        { id: 'home.secondaryLabel', type: 'text', label: 'Second link', default: 'Find the problem on the pipe map', maxLength: 40 },
        { id: 'home.secondaryLink', type: 'link', label: 'Second link goes to', default: '#pipe-map', allow: ['path', 'anchor'] },
      ],
    },
    {
      id: 'safety',
      label: 'Safety notice',
      description: 'The yellow notice on the home page, the request page and the contact page. A request form is not an emergency line: keep it honest. Check the gas emergency number for your country.',
      fields: [
        { id: 'safety.show', type: 'toggle', label: 'Show the safety notice', default: true },
        { id: 'safety.title', type: 'text', label: 'Title', default: 'Not an emergency line', maxLength: 50 },
        { id: 'safety.water', type: 'longText', label: 'Water', default: 'Water escaping? Turn off your stopcock (main water valve) first — it is often under the kitchen sink or where the water pipe comes into the house. Then phone a plumber.', maxLength: 300 },
        { id: 'safety.gas', type: 'longText', label: 'Gas', default: 'Smell gas? Don’t use switches or flames. Open doors and windows, leave the building and call the National Gas Emergency Service on 0800 111 999.', maxLength: 300, help: 'Great Britain’s number. In Northern Ireland it is 0800 002 001; elsewhere, use your country’s gas emergency number.' },
      ],
    },
    {
      id: 'map',
      label: 'Pipe map',
      description: 'The map of a home’s water system on the home page: each fixture links to the request form with the right service chosen.',
      fields: [
        { id: 'map.show', type: 'toggle', label: 'Show the pipe map', default: true },
        { id: 'map.title', type: 'text', label: 'Title', default: 'Where’s the problem?', maxLength: 60 },
        { id: 'map.intro', type: 'longText', label: 'Introduction', default: 'Every home runs on three lines: cold water from the main, hot water from the cylinder or boiler, and waste to the drain. Choose the stop nearest the problem and the request form starts there.', maxLength: 300 },
      ],
    },
    {
      id: 'homeSections',
      label: 'Home page — sections',
      fields: [
        { id: 'home.servicesTitle', type: 'text', label: 'Services: title', default: 'What we do', maxLength: 60 },
        { id: 'home.servicesIntro', type: 'longText', label: 'Services: introduction', default: 'Six kinds of plumbing work, from one dripping tap to a whole house of new pipework.', maxLength: 300 },
        { id: 'home.workTitle', type: 'text', label: 'Projects: title', default: 'Jobs, start to finish', maxLength: 60 },
        { id: 'home.workIntro', type: 'longText', label: 'Projects: introduction', default: 'Bathrooms, kitchens, cylinders and pipework.', maxLength: 300 },
        { id: 'process.title', type: 'text', label: 'How a quote works: title', default: 'How a quote works', maxLength: 60 },
        {
          id: 'process.steps',
          type: 'list',
          label: 'How a quote works: steps',
          itemLabel: 'Step',
          maxItems: 5,
          fields: [
            { id: 'title', type: 'text', label: 'Step', default: '', maxLength: 60, required: true },
            { id: 'body', type: 'longText', label: 'Explanation', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'You describe the job', body: 'Which part of the home, what you can see or hear, and how to reach you. It takes a few minutes and commits you to nothing.' },
            { title: 'We ask or we look', body: 'We reply the way you asked: a question or two, a request for photos by email, or a time to visit.' },
            { title: 'You get a written quotation', body: 'What we found, what we propose, the materials and the price — to read in your own time.' },
            { title: 'You decide', body: 'Work is booked only when you accept the quotation. Until then nothing is agreed and nothing is owed.' },
          ],
        },
        { id: 'home.closingTitle', type: 'text', label: 'Closing: title', default: 'Tell us what’s going on.', maxLength: 60 },
        { id: 'home.closingBody', type: 'longText', label: 'Closing: text', default: 'A request is not a booking and not a call-out. It starts the conversation, and you decide once you have the quotation.', maxLength: 300 },
      ],
    },
    {
      id: 'about',
      label: 'About page',
      fields: [
        { id: 'about.title', type: 'text', label: 'Title', default: 'Plumbers who explain the job.', maxLength: 80, required: true },
        { id: 'about.intro', type: 'longText', label: 'Introduction', default: 'We plumb homes: repairs, bathrooms, kitchens, hot water, drains and new pipework. We would rather find the cause once than fix the symptom twice.', maxLength: 400 },
        { id: 'about.body', type: 'longText', label: 'Text', default: 'Most of plumbing is finding out. Where does the water come from, which way does the pipe run, why does this drain block every winter? We take the time to answer that before we quote, and we tell you what we found.\n\nWe protect floors, keep the water off for as short a time as we can, and show you where your stopcock is before we leave.', maxLength: 2000 },
        { id: 'about.image', type: 'image', label: 'Photo', default: null, aspect: '4:3', help: 'Without one, the bundled demonstration photograph is shown.' },
        {
          id: 'about.principles',
          type: 'list',
          label: 'How we work',
          itemLabel: 'Principle',
          maxItems: 4,
          fields: [
            { id: 'title', type: 'text', label: 'Title', default: '', maxLength: 50, required: true },
            { id: 'body', type: 'longText', label: 'Text', default: '', maxLength: 300 },
          ],
          default: [
            { title: 'Find the cause', body: 'A damp patch is a symptom. We trace it back before we suggest replacing anything.' },
            { title: 'Say what it involves', body: 'Floorboards up, water off, other trades needed: you hear it in the quotation, not on the day.' },
            { title: 'Leave it tidy', body: 'Dust sheets down, old fittings taken away, and the room left as we found it.' },
          ],
        },
        {
          id: 'about.registrations',
          type: 'longText',
          label: 'Registrations and memberships',
          default: '',
          maxLength: 600,
          help: 'Optional, and only what you really hold — for example your gas registration number if you work on gas. Leave it empty to hide it.',
        },
      ],
    },
    {
      id: 'areas',
      label: 'Service areas page',
      description: 'The list of areas itself is in Settings → Service areas.',
      fields: [
        { id: 'areas.title', type: 'text', label: 'Title', default: 'Where we work', maxLength: 60, required: true },
        { id: 'areas.intro', type: 'longText', label: 'Introduction', default: 'If your street is not listed, ask anyway — we will tell you straight away whether we can help.', maxLength: 400 },
        { id: 'areas.image', type: 'image', label: 'Photo', default: null, aspect: '16:9', help: 'Without one, the bundled demonstration photograph is shown.' },
      ],
    },
    {
      id: 'contact',
      label: 'Contact page',
      description: 'Your phone number, email and address are in Settings → Business details.',
      fields: [
        { id: 'contact.intro', type: 'longText', label: 'Introduction', default: 'The quickest way to a quotation is the request form. For anything else, call or email.', maxLength: 300 },
        { id: 'contact.hours', type: 'text', label: 'When you answer', default: '', maxLength: 80, help: 'Optional, e.g. “Monday to Friday, 8 am to 5 pm”. Leave empty to hide it. Never promise hours you don’t keep.' },
      ],
    },
    {
      id: 'faq',
      label: 'Questions and answers',
      fields: [
        { id: 'faq.title', type: 'text', label: 'Title', default: 'Questions', maxLength: 60 },
        {
          id: 'faq.items',
          type: 'list',
          label: 'Questions',
          itemLabel: 'Question',
          maxItems: 8,
          fields: [
            { id: 'question', type: 'text', label: 'Question', default: '', maxLength: 120, required: true },
            { id: 'answer', type: 'longText', label: 'Answer', default: '', maxLength: 600 },
          ],
          default: [
            { question: 'Is sending a request the same as booking?', answer: 'No. The form asks for a quotation. Nothing is booked until you have read the written quotation and accepted it.' },
            { question: 'Can I use the form for an emergency?', answer: 'No — nobody watches it around the clock. If water is escaping, turn off your stopcock and phone a plumber. If you smell gas, leave the building and call the gas emergency number.' },
            { question: 'Where is my stopcock?', answer: 'Usually under the kitchen sink, sometimes in a downstairs toilet, a cupboard by the front door or under the stairs. There may also be one outside, under a small cover near the boundary. Turn it clockwise to close it.' },
            { question: 'Can I send photos?', answer: 'The form does not take attachments. If photos would help, we ask in our reply, and you can email them.' },
            { question: 'Do you work on gas boilers?', answer: 'Gas work must be done by a registered gas engineer. If your job involves gas, we say so in our reply and tell you who does that part.' },
          ],
        },
      ],
    },
    {
      id: 'privacy',
      label: 'Privacy page',
      description: 'Check this text against how you actually handle requests before you publish.',
      fields: [
        {
          id: 'privacy.body',
          type: 'longText',
          label: 'Text',
          maxLength: 5000,
          default:
            'When you send a request through this website, we receive what you enter: your name, your email address and/or phone number, the area (and postcode, if you give it), your answers about the job and any description. We use them only to reply to you and to prepare a quotation.\n\nYour request is stored in this website’s own database, which only the owners of the business can open after signing in. It is never sold or used for advertising.\n\nThis website does not use advertising or tracking cookies, and the request form does not save what you type in your browser.\n\nIf you email us photos, we use them only to understand the job and delete them when they are no longer needed.\n\nWe keep requests for as long as we need them to reply, to quote and to keep basic business records, then delete them. To see, correct or delete what we hold about you, contact us using the details on the Contact page.',
        },
      ],
    },
    {
      id: 'footer',
      label: 'Footer',
      fields: [
        { id: 'footer.note', type: 'text', label: 'Short line', default: 'Plumbing for homes.', maxLength: 80 },
        { id: 'footer.legal', type: 'text', label: 'Legal line', default: '', maxLength: 160, help: 'Optional, e.g. your company name and registration number. Leave empty to hide it.' },
        { id: 'footer.instagram', type: 'link', label: 'Instagram address', default: '', allow: ['https'], help: 'Optional: https://www.instagram.com/…' },
        { id: 'footer.ownerLink', type: 'toggle', label: 'Show “Owner sign-in” in the footer', default: true },
      ],
    },
    {
      id: 'seo',
      label: 'Search engines',
      fields: [
        { id: 'seo.description', type: 'longText', label: 'Home page description', default: 'Plumbing for homes: repairs and leaks, bathroom and kitchen plumbing, hot water cylinders, drains and re-piping. Request a written quotation online.', maxLength: 300, help: 'What search results show under your name: one or two plain sentences.' },
      ],
    },
  ],
});

export default siteContent;
