/*
  ATWorks site content. Edit this file to update the website; the React components render everything from it.

  - contactEmail: where requirement forms go. Until you set it, the form opens the visitor's email app instead.
    After setting it, the first form submission triggers a one-time activation email from FormSubmit.
  - whatsapp: digits only with country code (e.g. "919876543210"), or "" to hide the WhatsApp button.
  - services[].group: filter label in "What's included".
  - services[].includes: the "What's included" list; a service without one is left out of that section.
  - projects: newest first. "slug" becomes the shareable link (atworks.co.in/#work/<slug>).
    "image" is optional: a path like "img/bulkaroma.png" (put the file in public/img/) or a full URL.
*/
// ---- prices (INR): change them here and the whole site follows ----
const pricing = {
  tiers: [
    { id: "portfolio", name: "Portfolio / Landing Page", launch: "₹6,000", regular: "₹12,000",
      headline: "One page, online", text: "A single page that shows who you are.",
      includes: ["1 page"] },
    { id: "business", name: "Business Website", launch: "₹12,000", regular: "₹22,000", recommended: true,
      headline: "Your business, online", text: "Room for your services and enquiries.",
      includes: ["Up to 5 pages", "Contact form"] },
    { id: "webapp", name: "Web App", launch: "from ₹30,000", regular: "₹60,000",
      headline: "Software that works", text: "For when users need to log in and get things done.",
      includes: ["Login", "Database", "One core workflow"], note: "Quoted after written scope." }
  ],
  // listed on every plan card, after its own items
  shared: ["2 revision rounds", "30 days of bug fixes"],
  addon: { name: "Maintenance", price: "₹1,000/month", priceNote: "for the first 3 clients, then ₹2,000/month",
           text: "Small edits, up to 3 hours per month." },
  terms: [
    "50% advance, 50% before going live.",
    "2 revision rounds and 30 days of bug fixes included. New features cost extra.",
    "Client pays for domain, hosting and paid APIs.",
    "Launch prices are for the first 3 clients, in exchange for a testimonial and permission to showcase the work."
  ]
};

export default {
  pricing,

  contactEmail: "",
  siteUrl: "https://atworks.co.in",   // used in the contact vCard/QR
  publicEmail: "atworks101@gmail.com",
  whatsapp: "917799770617",
  // shown in the contact window and footer; leave "" to hide
  location: "",
  hours: "",

  services: [
    // exe: the card's title-bar label. icon: a Lucide icon name; a new one also needs adding to src/components/Icon.jsx
    { id: "landing", group: "Websites",   exe: "LANDING.EXE",  icon: "rocket",           title: "Landing Pages",      text: "A fast single page that explains what you do and turns visitors into enquiries.",
      includes: ["One page with your offer", "Contact or enquiry button", "Works on phones", "Goes live on your domain"] },
    { id: "business", group: "Websites",  exe: "BUSINESS.EXE", icon: "store",            title: "Business Websites",  text: "Multi-page sites for shops, clinics, cafés and startups, built to look right on every phone.",
      includes: ["Multiple pages", "Contact form", "WhatsApp button", "Works on phones"] },
    { id: "portfolio", group: "Websites", exe: "FOLIO.EXE",    icon: "palette",          title: "Portfolios",         text: "Show off your work, whether you are a photographer, artist, student or professional.",
      includes: ["Project gallery", "About section", "Shareable links", "Works on phones"] },
    { id: "webapp", group: "Apps",    exe: "WEBAPP.EXE",   icon: "layout-dashboard", title: "Web Apps",           text: "Dashboards, booking systems, trackers and tools with logins and a real database.",
      includes: ["Logins", "Database", "Dashboard", "Bookings or tracking as needed"] },
    { id: "redesign", group: "Websites",  exe: "FIX.EXE",      icon: "wrench",           title: "Redesign & Fixes",   text: "Give an old or broken site a modern look, better speed and working forms.",
      includes: ["Fresh design", "Speed improvements", "Fixing broken forms", "Mobile layout"] },
    { id: "launch", group: "After launch",    exe: "LAUNCH.EXE",   icon: "globe",            title: "Domain & Hosting",   text: "We connect your domain, set up hosting and SSL, and keep the site online.",
      includes: ["Domain connection", "Hosting setup", "SSL", "Keeping the site online"] }
  ],

  projects: [
    {
      slug: "atworks",
      title: "ATWorks Studio Site",
      year: 2026,
      tags: ["Landing Page", "Animation"],
      summary: "This website: a studio portal with a live particle swarm, 3D cards and a requirements form.",
      details: "Built with React and Tailwind CSS, bundled with Vite into a fast static site. Content comes from a single data file, so new projects appear without touching the layout.",
      stack: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
      link: "https://atworks.co.in",
      image: ""
    }
    // Add more projects by copying the block above.
  ],

  // capsules in the scrolling strip under the services carousel
  technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js",
                 "Vercel", "Firebase", "MongoDB", "PostgreSQL", "Express", "Supabase", "Git", "Figma"],

  // client quotes: { quote, name, role (optional) }. Real ones only; the section stays hidden while empty.
  testimonials: [],

  faq: [
    { q: "How do we start?", a: "Fill in the requirements form on this page or message us on WhatsApp. Tell us what you need, your budget and your timeline. We ask a few follow-up questions, then agree on the scope and a quote." },
    { q: "How much does it cost?", a: `Launch prices start at ${pricing.tiers[0].launch} for a one page site (regular price ${pricing.tiers[0].regular}). A business website of up to 5 pages with a contact form is ${pricing.tiers[1].launch}. A web app with login and a database is ${pricing.tiers[2].launch}, quoted after a written scope. You pay 50% in advance and 50% before going live, and you pay for your own domain, hosting and any paid APIs. Launch prices are for the first 3 clients.` },
    { q: "How long does it take?", a: "It depends on the size of the project. Pick your timeline in the requirements form (as soon as possible, 2 to 4 weeks, 1 to 2 months, or flexible) and we confirm what is realistic when we send the quote." },
    { q: "Can I see it before it goes live?", a: "Yes. You get preview links while we build, so you can see the site before it goes live and tell us what to change. Every plan includes 2 revision rounds." },
    { q: "Will it work on phones?", a: "Yes. Every website we build is made to work on phones, tablets and desktops, and working on phones is part of what each website service includes." },
    { q: "Do you handle domain and hosting?", a: "Yes. We connect your domain, set up hosting and SSL, and keep the site online. You pay for the domain and hosting yourself; the setup is done by us." },
    { q: "What happens after launch?", a: `Every plan includes 30 days of bug fixes after launch. After that you can add ${pricing.addon.name} at ${pricing.addon.price} ${pricing.addon.priceNote}: ${pricing.addon.text.toLowerCase()} New features are quoted separately.` }
  ],

  budgets: ["Under ₹10k", "₹10k – ₹25k", "₹25k – ₹50k", "₹50k+", "Not sure yet"],
  timelines: ["ASAP (under 2 weeks)", "2 – 4 weeks", "1 – 2 months", "Flexible"]
};
