
export type Project = {
  slug: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  role: string;
  technologies: string[];
  features: string[];
  highlights: string[];
  contribution: string;
  context: string;
};

export const projects: Project[] = [
  {
    slug: "human-medical-labs",
    number: "01",
    title: "Human Medical Labs",
    category: "Healthcare Website",
    shortDescription:
      "A modern healthcare website experience designed to present laboratory services, information, and patient-focused resources.",
    overview:
      "Human Medical Labs is a healthcare website project with a broad collection of pages and reusable interface components. The experience brings together laboratory services, information about the organization, appointment-related content, and educational resources.",
    role: "Main Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Lucide React",
      "React Icons",
      "Swiper",
      "ApexCharts",
    ],
    features: [
      "Healthcare-focused homepage and navigation",
      "Laboratory service presentation",
      "Appointment-related pages and interface sections",
      "Team and organization information",
      "Blog and educational content pages",
      "Reusable sections and UI components",
      "Responsive page layouts",
    ],
    highlights: [
      "Multi-page application structure using Next.js App Router",
      "Reusable components for consistent page experiences",
      "Interactive interface elements and animations",
      "A range of local visual assets integrated into the website",
    ],
    contribution:
      "Worked as the main developer on the website implementation, including its page structure, reusable components, interface development, and integration of frontend functionality.",
    context:
      "Developed as part of work associated with Milestone Institute. The project is presented here to demonstrate my frontend development contribution, not to claim ownership of the organization or its business results.",
  },
  {
    slug: "umbrella-erp",
    number: "02",
    title: "Umbrella ERP",
    category: "Business & ERP Website",
    shortDescription:
      "A business-focused website presenting consulting services, operational solutions, and ERP readiness.",
    overview:
      "Umbrella ERP is a multi-page business website built around business consulting and digital transformation themes. Its content presents areas such as strategic planning, operational improvement, financial planning, organizational development, and ERP readiness.",
    role: "Main Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Lucide React",
    ],
    features: [
      "Business-focused landing page",
      "Consulting and service presentation",
      "Company and organizational information",
      "Pricing and service pages",
      "Blog interface",
      "Consultation-related page",
      "Reusable sections and responsive layouts",
    ],
    highlights: [
      "Multi-page structure using Next.js App Router",
      "Motion-based interface details",
      "Reusable content sections and cards",
      "Visual presentation of business services and solutions",
    ],
    contribution:
      "Worked as the main developer on the frontend implementation, including page composition, reusable components, styling, and interactive interface elements.",
    context:
      "Developed in the context of work associated with Milestone Institute. The descriptions reflect the website's content and implementation, not independently verified business outcomes.",
  },
  {
    slug: "my-radiant-project",
    number: "03",
    title: "MyRadiant Project",
    category: "SaaS Interface Concept",
    shortDescription:
      "A dashboard-oriented web interface exploring modern SaaS layouts, product presentation, and interactive frontend components.",
    overview:
      "MyRadiantProject is a frontend recreation based on a Tailwind Studio reference. The project explores a SaaS-style website experience through product presentation, pricing layouts, dashboard-related visuals, and reusable interface components.",
    role: "Frontend Developer",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "Lucide React",
    ],
    features: [
      "Product-style landing page",
      "Dashboard visual presentation",
      "Reusable feature and content sections",
      "Partner logo presentation",
      "Blog, company, pricing, and services pages",
      "Responsive page composition",
    ],
    highlights: [
      "Reusable React component architecture",
      "Animated interface elements",
      "Structured multi-page application",
      "Dashboard-oriented visual presentation",
    ],
    contribution:
      "Worked as the main developer on the frontend implementation, focusing on page layouts, reusable components, styling, and interface interactions.",
    context:
      "This project is a frontend recreation based on a Tailwind Studio reference, not an original product design. It is presented to demonstrate my implementation skills, component-based development, responsive layouts, and interface styling.",
  },
];
