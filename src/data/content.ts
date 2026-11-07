import {
  Project,
  Experience,
  Education,
  Achievement,
  TechStack,
  Certificate,
} from "@/types";

export const personalInfo = {
  name: "Juan Putra Omartio",
  title: "Full Stack Developer",
  age: 18,
  birthDate: "June 14, 2008",
  birthPlace: "Jakarta, Indonesia",
  email: "jpomartio08@gmail.com",
  phone: "0896-9266-0562",
  location: "Bekasi, Indonesia",
  summary:
    "Passionate 18-year-old Full Stack Developer crafting production-ready applications with modern tech stacks. Specialized in React ecosystem, Node.js, and scalable database architecture.",
  social: {
    linkedin: "https://www.linkedin.com/in/juan-putra-omartio-b1782a403",
    github: "https://github.com/JuanPutra14",
    instagram: "https://www.instagram.com/jujuonee",
  },
};

export const experiences: Experience[] = [
  {
    id: 1,
    role: "Full Stack Developer Intern",
    company: "PT ANTARESTAR OUTDOOR",
    period: "April 2025 - October 2025",
    description:
      "Developed and maintained ERP system (Accel ERP), implemented new features including inventory management and sales tracking modules. Optimized database queries and collaborated with cross-functional teams.",
  },
  {
    id: 2,
    role: "Secretary Committee",
    company: "Karang Taruna Independence Day",
    period: "2024",
    description:
      "Managed documentation, coordinated events, and handled administrative tasks for the Independence Day celebration committee.",
  },
];

export const education: Education[] = [
  {
    id: 1,
    school: "UNIVERSITAS BINA SARANA INFORMATIKA",
    level: "S1 INFORMATIKA — FAKULTAS TEKNIK DAN INFORMATIKA",
    period: "2026 - PRESENT",
  },
  {
    id: 2,
    school: "SMKN 5 Kota Bekasi",
    level: "Vocational High School - Software Engineering (RPL)",
    period: "2023 - 2026",
  },
  {
    id: 3,
    school: "SMPN 38 Kota Bekasi",
    level: "Junior High School",
    period: "2020 - 2023",
  },
  {
    id: 4,
    school: "SDN Perwira 6",
    level: "Elementary School",
    period: "2014 - 2020",
  },
];

export const achievements: Achievement[] = [
  {
    id: 1,
    title: "Internship Certificate",
    detail: "Very Good (90/100) - PT ANTARESTAR OUTDOOR",
    year: "2025",
  },
  {
    id: 2,
    title: "Competency Certification",
    detail: "Very Competent (98/100) - Software Engineering (RPL)",
    year: "2025",
  },
];

export const projects: Project[] = [
  {
    id: 1,
    title: "SIPRESI",
    description:
      "Student Achievement & Violation Management System. Comprehensive web app for tracking student achievements and disciplinary records.",
    tech: ["React.js", "Golang", "MySQL", "Tailwind CSS"],
  },
  {
    id: 2,
    title: "Accel ERP",
    description:
      "Enterprise Resource Planning for PT ANTARESTAR OUTDOOR. Managed inventory, sales tracking, and reporting modules with real-time analytics.",
    tech: ["React.js", "Node.js", "MySQL", "Express.js", "Typescript"],
  },
  {
    id: 3,
    title: "Es Teler Don Juan",
    description:
      "Company profile website for a local beverage business with product showcase, ordering system, and responsive mobile-first design.",
    tech: ["React.js", "Tailwind CSS", "TypeScript"],
  },
  {
    id: 4,
    title: "Field Book",
    description:
      "Sports field booking platform with scheduling, payment integration, and real-time availability tracking.",
    tech: ["Golang", "MySQL", "Next.js", "Tailwind CSS"],
  },
  {
    id: 5,
    title: "Todo List",
    description:
      "Feature-rich task management app with categories, priorities, deadlines, and progress tracking with data persistence.",
    tech: ["React.js", "TypeScript", "Tailwind CSS"],
  },
  {
    id: 6,
    title: "borrowing tools",
    description:
      "Feature-rich school equipment borrowing web application with item categories, loan management, return tracking, borrowing history, and real-time data persistence.",
    tech: ["Golang", "HTML", "Tailwind CSS"],
  },
  {
    id: 7,
    title: "Clip Generate",
    description:
      "Built a video clip generation system that automatically identifies and extracts the best moments from videos, adds synchronized subtitles, and exports shareable clips.",
    tech: ["Golang", "Python", "API - Gemini"],
  },
  {
    id: 8,
    title: "System POS (Point Of Sales)",
    description:
      "Developed a Point of Sales (POS) system for managing transactions, inventory, and sales reporting.",
    tech: ["Golang", "React.Js", "Tailwind CSS", "PostgreSql"],
  },
  {
    id: 9,
    title: "Trash Bank",
    description:
      "Developed a Trash Bank management system for managing waste deposits, customer accounts, transactions, and balance tracking.",
    tech: [
      "Golang",
      "React.Js",
      "Tailwind CSS",
      "PostgreSql",
      "event driven(outbox pattern)",
      "Elastic Search",
      "Redis",
    ],
  },
  {
    id: 10,
    title: "Lapor Ruta",
    description:
      "Developed a facility damage reporting website that allows users to report damaged facilities and helps administrators manage and track reported issues.",
    tech: [
      "Node.Js",
      "Javascript",
      "React.Js",
      "Tailwind CSS",
      "PostgreSql",
      "Socket.io",
    ],
  },
  {
    id: 11,
    title: "Tumpuk Karbo",
    description:
      "Developed a food business website to showcase Tumpuk Karbo, a sandwich brand offering delicious sandwiches made with fresh ingredients.",
    tech: ["React.Js", "Tailwind CSS"],
  },
  {
    id: 12,
    title: "Expense Budget Visualizer",
    description:
      "Developed a personal expense tracking website to record expenses, monitor spending, and visualize budget usage for better financial management.",
    tech: ["HTML", "CSS", "JavaScript"],
  },
];
export const certificates: Certificate[] = [
  {
    id: 1,
    title: "Internship Certificate",
    issuer: "PT ANTARESTAR OUTDOOR",
    date: "2025",
    description:
      "Certificate of internship completion as an FullStack Developer at PT ANTARESTAR OUTDOOR, with a Very Good score of 90/100.",
    image: "/images/certificates/serti-pkl.webp",
  },
  {
    id: 2,
    title: "Software Engineering Competency",
    issuer: "SMKN 5 Kota Bekasi",
    date: "2025",
    description:
      "Software Engineering competency certification with a Very Competent score of 98/100, demonstrating the successful development of an equipment borrowing application.",
    image: "/images/certificates/serti-ujikom.webp",
  },
  {
    id: 3,
    title: "Coding Camp Software Engineer",
    issuer: "Coding Camp",
    date: "2026",
    description:
      "Certificate of participation in the Coding Camp Software Engineer program, demonstrating participation in software engineering learning and development activities.",
    image: "/images/certificates/serti-coding-camp.webp",
  },
  {
    id: 4,
    title: "Participant Web Development",
    issuer: "HIMATIK, Politeknik Negeri Jakarta",
    date: "2026",
    description:
      "Certificate of participation in a Web Development event organized by HIMATIK, Politeknik Negeri Jakarta, as a participant.",
    image: "/images/certificates/serti-itechno.webp",
  },
  {
    id: 5,
    title: "Participant Entrepreneurship Seminar",
    issuer: "Entrepreneurship Seminar",
    date: "2026",
    description:
      "Certificate of participation in an Entrepreneurship Seminar, gaining insights into entrepreneurship, business development, and entrepreneurial mindset.",
    image: "/images/certificates/serti-entre-seminar.webp",
  },
];

export const techStacks: TechStack[] = [
  {
    category: "Languages",
    items: ["JavaScript", "TypeScript", "Golang", "SQL", "Python"],
  },
  {
    category: "Frontend",
    items: ["React.js", "Next.js", "Tailwind CSS", "HTML/CSS"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express.js", "REST API", "Golang"],
  },
  {
    category: "Database",
    items: ["MySQL", "PostgreSQL", "Redis"],
  },
  {
    category: "Tools",
    items: [
      "VS Code",
      "Git",
      "GitHub",
      "Postman",
      "Docker",
      "Laragon",
      "Supabase",
    ],
  },
];
