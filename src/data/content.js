// Text checklist used on project pages. The /cert-blogs page now leads with
// certificate proofs instead of repeating this list.
export const CERTIFICATIONS = [
  { issuer: "ALX", title: "Introduction to AI and Data Literacy" },
  { issuer: "Coursera", title: "Machine Learning" },
  { issuer: "ALX", title: "Front-End Web Development" },
  { issuer: "GDG On Campus AASTU", title: "Backend — Node.js, Express.js & MongoDB" },
  { issuer: "ALX", title: "Professional Front-End Development" },
  { issuer: "ALX", title: "Freelance Academy" },
  { issuer: "FreeCodeCamp", title: "Responsive Web Design & DSA with JavaScript" },
];

// Every proof image added to /public/certificates. Certificate proofs and the
// rest of the visual record are grouped so /cert-blogs can separate them.
export const CREDENTIALS = [
  {
    group: "certificate",
    issuer: "ALX",
    title: "Professional Front-End Development",
    caption: "4-month software engineering programme · 18 Dec 2025",
    src: "/certificates/alx-professional-frontend.jpg",
    alt: "ALX Professional Front-End Development certificate",
  },
  {
    group: "certificate",
    issuer: "ALX",
    title: "Front-End Web Development",
    caption: "4-month software engineering programme · 21 Jan 2026",
    src: "/certificates/alx-frontend-web-development.jpg",
    alt: "ALX Front-End Web Development certificate",
  },
  {
    group: "certificate",
    issuer: "ALX",
    title: "Freelance Academy",
    caption: "4-week Ventures programme · 6 Dec 2025",
    src: "/certificates/alx-freelance-academy.jpg",
    alt: "ALX Freelancer Academy certificate",
  },
  {
    group: "certificate",
    issuer: "GDG On Campus AASTU",
    title: "Node.js & Express.js Track",
    caption: "Mentorship programme · Nov 2025 – Apr 2026",
    src: "/certificates/gdg-node-express-track.jpg",
    alt: "GDG AASTU Node.js and Express.js track certificate",
  },
  {
    group: "certificate",
    issuer: "SNV Corps · ALX Digital Bridge",
    title: "Accessibility Hackathon 2026",
    caption: "Certificate of participation",
    src: "/certificates/accessibility-hackathon-2026.jpg",
    alt: "Accessibility Hackathon 2026 participation certificate",
  },
  {
    group: "certificate",
    issuer: "SWENETIX Tech",
    title: "Full Stack Internship",
    caption: "Restaurant Management System · Aug – Oct 2026",
    src: "/certificates/swenetix-internship.jpg",
    alt: "SWENETIX Tech internship certificate",
  },
  {
    group: "certificate",
    issuer: "GDG On Campus AASTU",
    title: "Hackathon — 1st place",
    caption: "Web development category",
    src: "/certificates/gdg-hackathon-first-place.jpg",
    alt: "GDG AASTU hackathon first place certificate",
  },
  {
    group: "other",
    issuer: "GDG On Campus AASTU",
    title: "Tech Fest",
    caption: "Chapter tech fest",
    src: "/certificates/gdg-tech-fest.jpg",
    alt: "GDG AASTU Tech Fest photo",
  },
  {
    group: "other",
    issuer: "GDG On Campus AASTU",
    title: "Community programmes",
    caption: "Chapter activities",
    src: "/certificates/gdg-community.jpg",
    alt: "GDG AASTU community programme photo",
  },
  {
    group: "other",
    issuer: "GDG On Campus AASTU",
    title: "Hackathon presentation",
    src: "/certificates/credential-scan-01.jpg",
    alt: "GDG AASTU hackathon presentation proof",
  },
  {
    group: "other",
    issuer: "STARK Hackathon",
    title: "Community",
    caption: "Community connection",
    src: "/certificates/credential-scan-02.jpg",
    alt: "STARK Hackathon community proof",
  },
  {
    group: "other",
    issuer: "SWENETIX Tech",
    title: "Final project presentation",
    caption: "Presented our final project of what we worked on",
    src: "/certificates/note-good-afternoon.jpg",
    alt: "SWENETIX final project presentation proof",
  },
];

export const CERTIFICATE_PROOFS = CREDENTIALS.filter((item) => item.group === "certificate");
export const OTHER_PROOFS = CREDENTIALS.filter((item) => item.group === "other");

// Placeholder posts — replace title/excerpt/status and add href when a post is published.
export const BLOG_POSTS = [
  {
    title: "Designing real-time systems that stay calm under load",
    excerpt:
      "Notes from building live bidding with Socket.io rooms, optimistic UI and a clean transaction trail.",
    topic: "Engineering",
    status: "Planned",
  },
  {
    title: "Local-first drafts: why IndexedDB belongs in a CV builder",
    excerpt:
      "How CV Studio keeps work on the device, syncs only when you want, and survives a dropped connection.",
    topic: "Product",
    status: "Planned",
  },
  {
    title: "From sketch to production: the Cheretanet auction platform",
    excerpt:
      "A four-stage walkthrough of layout, hierarchy, interface details and the deploy that made it real.",
    topic: "Case study",
    status: "Planned",
  },
];
