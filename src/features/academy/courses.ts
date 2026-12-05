export interface AcademyCourse {
  id: string;
  title: string;
  slug: string;
  description: string;
  instructor: string;
  lessonsCount: number;
  hours: number;
  priceKobo: number;
  level: string;
  badge: string;
  outcomes: string[];
}

export const academyCourses: AcademyCourse[] = [
  {
    id: "1",
    title: "Full-Stack Next.js 15 & Supabase Engineering",
    slug: "fullstack-nextjs-supabase",
    description: "Build production apps with Next.js App Router, PostgreSQL RLS, TypeScript, and payment integrations.",
    instructor: "Babajide Adeyemi",
    lessonsCount: 34,
    hours: 22,
    priceKobo: 3500000,
    level: "Intermediate",
    badge: "Bestseller",
    outcomes: ["Build full-stack apps with the Next.js App Router", "Model data and protect it with PostgreSQL Row Level Security", "Ship a typed application with authentication and payments"],
  },
  {
    id: "2",
    title: "Cloud Infrastructure & DevOps with GCP & Terraform",
    slug: "cloud-devops-gcp-terraform",
    description: "Deploy scalable cloud architecture on Google Cloud with repeatable infrastructure and CI/CD pipelines.",
    instructor: "Chioma Okonkwo",
    lessonsCount: 28,
    hours: 18,
    priceKobo: 4500000,
    level: "Advanced",
    badge: "New",
    outcomes: ["Provision cloud infrastructure with Terraform", "Package and deploy services with Docker", "Set up a CI/CD workflow for a cloud application"],
  },
  {
    id: "3",
    title: "Modern React & Design Systems Architecture",
    slug: "modern-react-design-systems",
    description: "Create accessible React interfaces with reusable components, design tokens, and a consistent visual system.",
    instructor: "Ayodeji Peters",
    lessonsCount: 20,
    hours: 14,
    priceKobo: 0,
    level: "All Levels",
    badge: "Free",
    outcomes: ["Build reusable React components", "Use design tokens to keep an interface consistent", "Add accessible interactions and responsive layouts"],
  },
];
