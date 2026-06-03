export const NAV_ITEMS = [
  { label: "About Us", href: "#about" },
  {
    label: "Accessibility",
    href: "#services",
    children: [
      { label: "Accessibility Testing", description: "Digital inclusion and compliance with global standards.", href: "#services" },
      { label: "Website Remediation", description: "Fix issues at the source for truly inclusive content.", href: "#services" },
      { label: "Accessibility Consulting", description: "Expert guidance for compliance and inclusion.", href: "#services" },
    ],
  },
  { label: "Compliances", href: "#compliances" },
  { label: "Services", href: "#services" },
  { label: "Resources", href: "#blogs" },
] as const;

export const HERO_STATS = [
  { value: "1.3B", label: "people worldwide live with disabilities" },
  { value: "70%", label: "of websites fail basic accessibility tests" },
  { value: "4,500+", label: "digital accessibility lawsuits in the U.S. (2023)" },
  { value: "12%", label: "higher conversion on accessible websites" },
] as const;

export const CERTIFICATIONS = [
  { title: "IAAP Certified", subtitle: "International Association of Accessibility Professionals" },
  { title: "DHS Certified", subtitle: "U.S. Department of Homeland Security" },
  { title: "ISO 9001:2015", subtitle: "Quality Management System" },
  { title: "ISO/IEC 27001:2022", subtitle: "Information Security Management" },
] as const;

export const SERVICES = [
  { title: "Accessibility Testing", description: "Ensure digital inclusion and compliance with globally recognized accessibility standards." },
  { title: "Website Remediation", description: "Fix accessibility issues at the source and make your digital content truly inclusive." },
  { title: "User Experience Testing", description: "Deliver inclusive interactions through real-world usability testing." },
  { title: "Design Review", description: "Craft inclusive interfaces with accessible visual design." },
  { title: "Document Remediation", description: "Ensure your digital documents are readable and inclusive for all." },
  { title: "Accessible Web Development", description: "Build inclusive, compliant, and user-friendly websites for all." },
] as const;

export const INDUSTRIES = [
  "E-Learning & Education",
  "E-Commerce & Retail",
  "Banking & Finance",
  "Healthcare & Telemedicine",
  "Government & Public Sector",
  "Travel & Hospitality",
  "SaaS & Enterprise",
  "Media & Entertainment",
] as const;

export const MILESTONES = [
  { value: "500+", label: "Clients Worldwide" },
  { value: "1000+", label: "Projects Delivered" },
  { value: "120+", label: "Team Of Experts" },
] as const;

export const WHY_CHOOSE = [
  { title: "Comprehensive Testing Expertise", description: "From Accessibility & Usability to Security & Performance Testing, we ensure flawless digital experiences." },
  { title: "End-to-End Development", description: "Website & mobile solutions designed for accessibility, scalability, and seamless UX." },
  { title: "Multi-Channel Support", description: "Call, chat, and email support for reliable assistance and uninterrupted operations." },
  { title: "Industry Compliance", description: "Aligned with WCAG, Section 508, ADA, EAA, and RPwD Act requirements." },
] as const;

export const TESTIMONIALS = [
  {
    quote: "Ally made the process simple, structured, and effective. They identified critical issues we hadn't even noticed.",
    name: "Dr. M. Sadiq Sait",
    role: "Founder & CEO",
  },
  {
    quote: "What sets them apart is their commitment to involving people with disabilities in testing—solutions that are practical and genuinely inclusive.",
    name: "Eduardo Meza Etienne",
    role: "Chief Accessibility Officer",
  },
  {
    quote: "Over five years they have consistently exceeded expectations with a deep commitment to meaningful, inclusive experiences.",
    name: "Catherine Nasije",
    role: "Digital Accessibility SME",
  },
] as const;

export const BLOGS = [
  { date: "May 25, 2026", title: "From Policy to Practice: A Timeline of SEBI's Accessibility Circulars", excerpt: "India's financial ecosystem is rapidly becoming digital-first..." },
  { date: "May 25, 2026", title: "Accessible PDFs vs Native HTML: Which Is Better?", excerpt: "Imagine trying to read your bank statement with a screen reader..." },
  { date: "May 25, 2026", title: "The Rise of Accessibility Lawsuits", excerpt: "Digital accessibility has evolved from a checkbox into a core business requirement..." },
] as const;

export const LEADERSHIP = [
  { name: "Himanshu Singh", role: "Founder & CEO", expertise: "WCAG Auditing, Compliance, Digital Inclusion" },
  { name: "Neha Gupta", role: "Chief Accessibility Officer", expertise: "WCAG 2.1, Section 508, ARIA" },
  { name: "Himanshi Chahal", role: "Chief Marketing Officer", expertise: "Marketing Strategy & Business Expansion" },
  { name: "Ashok Purohit", role: "Delivery Head", expertise: "Project Management & Process Optimization" },
] as const;

export const COMPLIANCES = ["WCAG", "ADA", "Section 508", "EAA", "ACA", "RPwD Act 2016"] as const;

export const CLIENT_LOGOS = ["Hovr", "York", "Maryland", "HVU", "Habitat", "Bazelon", "Tamman", "Allyant"] as const;
