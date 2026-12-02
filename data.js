/*
  ATWorks site content. Edit this file to update the website; index.html renders everything from it.

  - contactEmail: where requirement forms go. Until you set it, the form opens the visitor's email app instead.
    After setting it, the first form submission triggers a one-time activation email from FormSubmit.
  - whatsapp: digits only with country code (e.g. "919876543210"), or "" to hide the WhatsApp button.
  - projects: newest first. "slug" becomes the shareable link (atworks.co.in/#work/<slug>).
    "image" is optional: a path like "img/bulkaroma.png" (put the file next to index.html) or a full URL.
*/
window.ATWORKS = {
  contactEmail: "",
  publicEmail: "hello@atworks.co.in",
  whatsapp: "",

  team: [
    { name: "Tanishq", role: "Co-founder · Developer", initials: "T" },
    { name: "Anirudh", role: "Co-founder · Developer", initials: "A" }
  ],

  services: [
    // exe: the card's title-bar label. icon: any Lucide icon name, see https://lucide.dev/icons
    { id: "landing",   exe: "LANDING.EXE",  icon: "rocket",           title: "Landing Pages",      text: "A fast single page that explains what you do and turns visitors into enquiries." },
    { id: "business",  exe: "BUSINESS.EXE", icon: "store",            title: "Business Websites",  text: "Multi-page sites for shops, clinics, cafés and startups, built to look right on every phone." },
    { id: "portfolio", exe: "FOLIO.EXE",    icon: "palette",          title: "Portfolios",         text: "Show off your work, whether you are a photographer, artist, student or professional." },
    { id: "webapp",    exe: "WEBAPP.EXE",   icon: "layout-dashboard", title: "Web Apps",           text: "Dashboards, booking systems, trackers and tools with logins and a real database." },
    { id: "redesign",  exe: "FIX.EXE",      icon: "wrench",           title: "Redesign & Fixes",   text: "Give an old or broken site a modern look, better speed and working forms." },
    { id: "launch",    exe: "LAUNCH.EXE",   icon: "globe",            title: "Domain & Hosting",   text: "We connect your domain, set up hosting and SSL, and keep the site online." }
  ],

  projects: [
    {
      slug: "atworks",
      title: "ATWorks Studio Site",
      year: 2026,
      tags: ["Landing Page", "Animation"],
      summary: "This website: a studio portal with a live particle swarm, 3D cards and a requirements form.",
      details: "Built from scratch in plain HTML, CSS and JavaScript, with no framework, so it loads instantly. Content comes from a single data file, so new projects appear without touching the layout.",
      stack: ["HTML", "CSS", "JavaScript", "Vercel"],
      link: "https://atworks.co.in",
      image: ""
    }
    // Add more projects by copying the block above.
  ],

  // capsules in the scrolling strip under the services carousel
  technologies: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS", "Node.js",
                 "Vercel", "Firebase", "MongoDB", "PostgreSQL", "Express", "Supabase", "Git", "Figma"],

  budgets: ["Under ₹10k", "₹10k – ₹25k", "₹25k – ₹50k", "₹50k+", "Not sure yet"],
  timelines: ["ASAP (under 2 weeks)", "2 – 4 weeks", "1 – 2 months", "Flexible"]
};
