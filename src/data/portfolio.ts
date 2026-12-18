export type ProjectLink = {
  label: string;
  url: string;
};

export type Role = {
  title: string;
  period: string;
  location?: string;
  achievements: string[];
  technologies: string[];
};

export type Experience = {
  company: string;
  kind: string;
  roles: Role[];
};

export type Project = {
  name: string;
  description: string;
  technologies: string[];
  repositories: ProjectLink[];
  liveSite?: string;
};

export type Recommendation = {
  quote: string;
  author: string;
  role: string;
  profileUrl: string;
};

export const experiences: Experience[] = [
  {
    company: "quatrodois",
    kind: "Full-time",
    roles: [
      {
        title: "Junior Full-Stack Developer",
        period: "Dec 2025 — Dec 2026",
        location: "Remote, Brazil",
        achievements: [
          "Build and evolve digital products used by more than 5 million people and supporting around 100,000 monthly sales in the cosmetics, fragrance, and personal care sectors.",
          "Develop cross-platform mobile apps with React Native and web applications with Next.js and React, backed by Node.js, TypeScript, Prisma, tRPC, and PlanetScale/MySQL.",
          "Support reliability through unit and integration tests, code and architecture reviews, CI/CD pipelines, and environment monitoring.",
        ],
        technologies: [
          "React Native",
          "Next.js",
          "React",
          "Tailwind",
          "Node.js",
          "TypeScript",
          "Prisma",
          "tRPC",
          "MySQL",
        ],
      },
    ],
  },
  {
    company: "Suite Place",
    kind: "Full-time",
    roles: [
      {
        title: "Junior Full-Stack Developer",
        period: "Jan 2025 — Aug 2025",
        achievements: [
          "Designed a scalable Next.js and React frontend architecture that reduced page load times by 25% on an ecommerce platform.",
          "Integrated Stripe payments and Google Maps geolocation into critical platform workflows.",
          "Built and maintained REST APIs with Node.js, SST, and AWS services including Lambda, S3, DynamoDB, and SES.",
        ],
        technologies: [
          "Next.js",
          "React",
          "Node.js",
          "Stripe",
          "Google Maps",
          "AWS",
          "SST",
        ],
      },
      {
        title: "Full-Stack Developer Freelancer",
        period: "Sep 2024 — Jan 2025",
        location: "Palmas, Brazil",
        achievements: [
          "Contributed to dashboards, lead-generation features, and bug fixes across web products.",
          "Worked with the development team in agile ceremonies to improve delivery quality and predictability.",
        ],
        technologies: ["React", "Next.js", "Node.js", "AWS"],
      },
    ],
  },
  {
    company: "Conceito Máximo Tecnologia",
    kind: "Part-time",
    roles: [
      {
        title: "Junior Full-Stack Developer",
        period: "Aug 2024 — Jan 2025",
        location: "Cajazeiras, Brazil",
        achievements: [
          "Created reusable components and hooks for React and React Native applications, accelerating new feature development by 20%.",
          "Collaborated in a Scrum team on an education management system and developed its NestJS REST backend.",
        ],
        technologies: [
          "React",
          "React Native",
          "NestJS",
          "Node.js",
          "TypeScript",
          "REST",
        ],
      },
    ],
  },
  {
    company: "Loopis Jr.",
    kind: "Volunteer work",
    roles: [
      {
        title: "Project Director",
        period: "Jan 2024 — Sep 2024",
        location: "Cajazeiras, Brazil",
        achievements: [
          "Led requirements analysis through direct client relationships and created detailed project plans, aligning teams around responsibilities and quality standards.",
          "Supported professional development through training opportunities and regular performance reviews with constructive feedback.",
          "Created a more efficient agile team structure that delivered more than five white-label software products.",
        ],
        technologies: [
          "Project management",
          "Requirements analysis",
          "Leadership",
          "Agile delivery",
        ],
      },
      {
        title: "Consultant",
        period: "Nov 2022 — Dec 2023",
        location: "Cajazeiras, Brazil",
        achievements: [
          "Managed active and passive prospecting with companies and clients as part of the commercial team.",
          "Built web projects with agile teams using HTML, CSS, JavaScript, TypeScript, React, and Next.js.",
          "Created project design templates in Figma.",
        ],
        technologies: [
          "HTML",
          "CSS",
          "JavaScript",
          "TypeScript",
          "React",
          "Next.js",
          "Figma",
        ],
      },
    ],
  },
];

export const projects: Project[] = [
  {
    name: "ATS Pro",
    description:
      "An open-source résumé builder that scores ATS compatibility, tailors content to job descriptions with AI, and exports to Word and PDF. It includes authentication, user-owned API keys, rate limiting, and installable PWA support.",
    technologies: [
      "React",
      "TypeScript",
      "Hono",
      "tRPC",
      "Drizzle",
      "MySQL",
      "AI SDK",
      "PWA",
    ],
    repositories: [
      { label: "Repository", url: "https://github.com/ndbzika/ATS-Pro" },
    ],
  },
  {
    name: "EcoAlerta",
    description:
      "A mobile platform for reporting environmental incidents. The Expo app supports maps, location and image capture, while the REST API handles authentication, uploads and geospatial data with PostGIS.",
    technologies: [
      "React Native",
      "Expo",
      "TypeScript",
      "Express",
      "Prisma",
      "PostgreSQL",
      "PostGIS",
      "JWT",
      "Redis",
    ],
    repositories: [
      {
        label: "App repository",
        url: "https://github.com/Cabereca/EcoAlerta-App",
      },
      {
        label: "API repository",
        url: "https://github.com/Cabereca/EcoAlerta",
      },
    ],
  },
  {
    name: "CrimeAlert",
    description:
      "A web platform for creating and browsing police incident reports, with authentication and map-based location features.",
    technologies: [
      "JavaScript",
      "TypeScript",
      "Node.js",
      "Express",
      "JWT",
      "MongoDB",
      "PostgreSQL",
      "OpenStreetMap",
    ],
    repositories: [
      { label: "Repository", url: "https://github.com/Cabereca/CrimeAlert" },
    ],
    liveSite: "https://crimealert.surge.sh/",
  },
  {
    name: "Ecommerce Template",
    description:
      "A storefront frontend built with Next.js and React, using typed form flows, schema validation, and a component-based UI as the foundation for ecommerce experiences.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "React Hook Form",
      "Zod",
      "Tailwind CSS",
    ],
    repositories: [
      {
        label: "Repository",
        url: "https://github.com/ndbzika/ecommerce-template",
      },
    ],
  },
  {
    name: "Accommodo",
    description:
      "A hotel management system for reservations, guests, rooms, and staff. A Next.js frontend connects to a layered Spring Boot REST API with PostgreSQL persistence.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "TanStack Query",
      "Java",
      "Spring Boot",
      "PostgreSQL",
    ],
    repositories: [
      {
        label: "Frontend repository",
        url: "https://github.com/ndbzika/accommodo-frontend",
      },
      {
        label: "API repository",
        url: "https://github.com/ndbzika/Accommodo-API",
      },
    ],
  },
  {
    name: "Notes App",
    description:
      "A full-stack notes application backed by an Express API with JWT authentication, password hashing, and Prisma data access.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Express",
      "Prisma",
      "JWT",
      "bcrypt",
    ],
    repositories: [
      {
        label: "App repository",
        url: "https://github.com/ndbzika/notes-app",
      },
      {
        label: "API repository",
        url: "https://github.com/ndbzika/NotesAppApi",
      },
    ],
  },
  {
    name: "IP Address Tracker",
    description:
      "A responsive IP and domain tracker that displays location details on an interactive map, built as a Frontend Mentor solution.",
    technologies: [
      "React",
      "TypeScript",
      "Styled Components",
      "Axios",
      "Leaflet",
      "Vite",
    ],
    repositories: [
      {
        label: "Repository",
        url: "https://github.com/ndbzika/ip-address-tracker",
      },
    ],
    liveSite: "https://ip-adress-tracker-lac.vercel.app/",
  },
  {
    name: "Book Finder",
    description:
      "A book search experience that returns author and publication details, with typed API handling and automated tests.",
    technologies: [
      "React",
      "TypeScript",
      "Vite",
      "Tailwind CSS",
      "Zod",
      "Vitest",
    ],
    repositories: [
      { label: "Repository", url: "https://github.com/ndbzika/book-finder" },
    ],
  },
];

export const skillGroups = [
  {
    title: "Web and mobile",
    skills: [
      "React",
      "Next.js",
      "React Native",
      "TypeScript",
      "JavaScript",
      "HTML and CSS",
    ],
  },
  {
    title: "Backend and data",
    skills: [
      "Node.js",
      "NestJS",
      "Express",
      "Prisma",
      "tRPC",
      "REST APIs",
      "MySQL",
      "PostgreSQL",
    ],
  },
  {
    title: "Cloud and delivery",
    skills: [
      "AWS Lambda",
      "DynamoDB",
      "S3",
      "SES",
      "SST",
      "CI/CD",
      "Docker",
      "Git",
    ],
  },
  {
    title: "Quality and practices",
    skills: [
      "React Testing Library",
      "Test-Driven Development",
      "Unit and integration testing",
      "Clean Code",
      "SOLID",
      "Scrum",
    ],
  },
];

export const recommendations: Recommendation[] = [
  {
    quote:
      "Flávio is a developer who stands out for his agility and technical rigor. Working together, I saw firsthand how quickly he learns new technologies and turns complex requirements into consistent deliveries with React Native, Next.js, and Prisma ORM. His clear, proactive communication also makes a real difference in the team's day-to-day work, keeping everyone aligned.",
    author: "Gustavo Mantovani",
    role: "Staff Software Engineer and Technical Leader",
    profileUrl: "https://www.linkedin.com/in/candido-gustavo",
  },
  {
    quote:
      "I had the opportunity to follow Flávio's deliveries at Suite Place and can say he is a professional you can trust. In addition to his technical quality and commitment to deadlines, he stood out for proactively learning whatever was needed to meet our project goals. He had excellent synergy with the team, always collaborating and contributing valuable input to technical decisions. He is a dedicated professional of integrity who honors his commitments. I recommend him without reservation!",
    author: "João Zorzetti",
    role: "Senior Full-Stack Software Engineer",
    profileUrl: "https://www.linkedin.com/in/jovi-tsx",
  },
  {
    quote:
      "While working with Flávio Henrique at Suite Place, I got to know an extremely dedicated, collaborative professional with strong technical expertise. His ability to work as a full-stack developer, combining knowledge of different technologies with attention to detail, made a real difference in our projects. Beyond his technical skills, Flávio consistently stood out for his proactivity, willingness to share knowledge, and positive approach to challenges. He undoubtedly adds value to any development team, and I highly recommend him.",
    author: "Douglas Silva Araújo",
    role: "Junior Full-Stack Developer",
    profileUrl:
      "https://www.linkedin.com/in/douglas-silva-ara%C3%BAjo-ba3336204",
  },
];

export const socialLinks = {
  github: "https://github.com/ndbzika",
  linkedin: "https://www.linkedin.com/in/flaviohenriquedev",
  email: "flaviohenriquefc@gmail.com",
};
