export interface Lesson {
  id: string;
  title: string;
  duration: string;
  youtubeId: string;
  youtubeChannelUrl: string;
  youtubeChannelName: string;
  summary: string;
  keyTakeaways: string[];
  resources: { name: string; url: string; type: "pdf" | "figma" | "doc" | "sheet" }[];
}

export interface CohortWeek {
  weekNumber: number;
  title: string;
  theme: string;
  description: string;
  unlockSchedule: string; // e.g. "Unlocked" or "Unlocks next Monday at 9:00 AM WAT"
  isUnlockedByDefault: boolean;
  assignment: {
    title: string;
    description: string;
    deliverable: string;
  };5
  lessons: Lesson[];
}

export interface PMCohortCourse {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  instructor: {
    name: string;
    role: string;
    channelName: string;
    channelUrl: string;
    avatarUrl: string;
  };
  overview: string;
  durationWeeks: number;
  totalHours: number;
  currentCohort: {
    name: string;
    startDate: string;
    activeWeek: number;
  };
  pricing: {
    basic: {
      priceKobo: number;
      name: string;
      features: string[];
    };
    certifiedPro: {
      priceKobo: number;
      name: string;
      features: string[];
    };
  };
  weeks: CohortWeek[];
}

export const pmCohortCourse: PMCohortCourse = {
  id: "pm-bootcamp-v2",
  title: "Product Management Masterclass: From Idea to Scaled Product",
  slug: "product-management-masterclass",
  tagline: "4-Week Cohort-Based Practical Product Management with YouTube Integration",
  instructor: {
    name: "Ayodeji",
    role: "Lead Product Manager & Educator",
    channelName: "Ayodeji Product & Tech",
    channelUrl: "https://www.youtube.com/@AyodejiTech",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&h=200&q=80",
  },
  overview:
    "A rigorous, 4-week cohort for aspiring and transitioning Product Managers. Every week releases on Monday. Watch structured video classes via YouTube, submit practical PRDs, participate in peer teardowns, and build a verified portfolio to get hired.",
  durationWeeks: 4,
  totalHours: 24,
  currentCohort: {
    name: "Cohort Alpha (Nov/Dec 2026)",
    startDate: "2026-11-23",
    activeWeek: 1, // Week 1 is active, Weeks 2, 3, 4 locked
  },
  pricing: {
    basic: {
      priceKobo: 0,
      name: "Basic Cohort (Free)",
      features: [
        "Full access to 4 weeks of weekly video classes",
        "Community study group access",
        "Weekly assignment prompts",
        "Public teardowns in Community",
      ],
    },
    certifiedPro: {
      priceKobo: 3500000, // 35,000 NGN
      name: "Certified Pro Track",
      features: [
        "All Basic Cohort features",
        "Verifiable tamper-proof Certificate of Completion",
        "Direct 1-on-1 mentor PRD review & feedback",
        "Guaranteed placement into a LearnByte Labs team project",
        "Direct referral to hiring partners in Careers",
      ],
    },
  },
  weeks: [
    {
      weekNumber: 1,
      title: "Foundations of Product Management & Problem Discovery",
      theme: "The PM Mindset & User Research",
      description:
        "Understand the core PM role, differentiate product vs project management, master customer discovery interviews, and write your first Product Requirements Document (PRD).",
      unlockSchedule: "Unlocked (Active Now)",
      isUnlockedByDefault: true,
      assignment: {
        title: "1-Page Product Discovery & Problem Statement",
        description: "Identify a real friction in payments or e-learning in Africa, conduct 2 user interviews, and write a structured 1-page PRD.",
        deliverable: "Google Doc or Notion PRD link",
      },
      lessons: [
        {
          id: "pm-1-1",
          title: "1.1 What is Product Management & The PM Triad",
          duration: "24 mins",
          youtubeId: "dQw4w9WgXcQ", // Replaceable with instructor's exact YouTube video ID
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "Explore the intersection of Business, UX, and Technology. What makes a great Product Manager vs an average one.",
          keyTakeaways: [
            "PM owns the 'Why' and 'What'; engineering owns the 'How'.",
            "The difference between feature factories and outcome-driven teams.",
            "Building deep empathy for end users in African markets.",
          ],
          resources: [
            { name: "PRD Starter Template (Google Doc)", url: "#", type: "doc" },
            { name: "PM Mindset Framework Cheatsheet", url: "#", type: "pdf" },
          ],
        },
        {
          id: "pm-1-2",
          title: "1.2 User Research & Customer Discovery Frameworks",
          duration: "32 mins",
          youtubeId: "dQw4w9WgXcQ",
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "How to formulate open-ended interview questions, run Mom Test interviews, and uncover genuine user pain points.",
          keyTakeaways: [
            "Never ask users 'Would you use this feature?'; ask about past behavior.",
            "Synthesizing qualitative feedback into persona maps.",
            "Identifying high-frequency, high-pain problems.",
          ],
          resources: [
            { name: "The Mom Test Interview Script Guide", url: "#", type: "pdf" },
            { name: "Customer Persona Mapping Canvas", url: "#", type: "figma" },
          ],
        },
        {
          id: "pm-1-3",
          title: "1.3 Defining the MVP & Writing Your First PRD",
          duration: "28 mins",
          youtubeId: "dQw4w9WgXcQ",
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "Step-by-step breakdown of an industry-standard PRD: Objective, User Stories, Non-functional Requirements, and Success Metrics.",
          keyTakeaways: [
            "A PRD is a living alignment document, not a bureaucratic rulebook.",
            "Defining constraints clearly for design and engineering.",
            "Scoping down to the smallest testable slice of value.",
          ],
          resources: [
            { name: "Production-Ready PRD Template", url: "#", type: "doc" },
          ],
        },
      ],
    },
    {
      weekNumber: 2,
      title: "Product Strategy, Roadmapping & Metrics",
      theme: "Prioritization & Data-Informed Decisions",
      description:
        "Define your North Star Metric, master RICE and MoSCoW prioritization, and build an outcome-based product roadmap.",
      unlockSchedule: "Unlocks Next Monday at 9:00 AM WAT",
      isUnlockedByDefault: false,
      assignment: {
        title: "Product Backlog Prioritization with RICE Matrix",
        description: "Take a raw backlog of 10 feature requests and score them using the RICE model to create an executive roadmap.",
        deliverable: "RICE Matrix Spreadsheet",
      },
      lessons: [
        {
          id: "pm-2-1",
          title: "2.1 North Star Metrics, OKRs & KPI Hierarchies",
          duration: "30 mins",
          youtubeId: "dQw4w9WgXcQ",
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "How to select a North Star Metric that measures true customer value without encouraging perverse incentives.",
          keyTakeaways: [
            "Lagging vs leading indicators.",
            "Connecting team sprint goals to company revenue and retention.",
          ],
          resources: [{ name: "Metric Hierarchy Blueprint", url: "#", type: "pdf" }],
        },
        {
          id: "pm-2-2",
          title: "2.2 Prioritization Frameworks: RICE, Kano & MoSCoW",
          duration: "26 mins",
          youtubeId: "dQw4w9WgXcQ",
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "How to say 'No' with data. Calculating Reach, Impact, Confidence, and Effort.",
          keyTakeaways: [
            "Eliminating executive pet projects objectively.",
            "Calibrating confidence levels from user feedback.",
          ],
          resources: [{ name: "Automated RICE Scoring Sheet", url: "#", type: "sheet" }],
        },
      ],
    },
    {
      weekNumber: 3,
      title: "Product Design, Wireframing & Agile Execution",
      theme: "Working with Designers & Engineers",
      description:
        "Learn UI/UX wireframing principles in Figma, how to run 2-week agile sprints, and instrument product analytics.",
      unlockSchedule: "Unlocks Monday, Dec 8 at 9:00 AM WAT",
      isUnlockedByDefault: false,
      assignment: {
        title: "Figma Low-Fidelity User Flow & Sprint Backlog",
        description: "Design a 4-screen onboarding flow and write user stories with clear acceptance criteria.",
        deliverable: "Figma link + User story tickets",
      },
      lessons: [
        {
          id: "pm-3-1",
          title: "3.1 PM Figma Essentials: Wireframes & User Flows",
          duration: "35 mins",
          youtubeId: "dQw4w9WgXcQ",
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "Build low-fidelity interactive wireframes to validate user flow before developer handover.",
          keyTakeaways: ["Wireframing for clarity rather than visual polish."],
          resources: [{ name: "Figma Mobile Wireframe UI Kit", url: "#", type: "figma" }],
        },
      ],
    },
    {
      weekNumber: 4,
      title: "Go-To-Market, Launch & Career Portfolio",
      theme: "Launching & Landing PM Roles",
      description:
        "Craft GTM strategies, execute product launches, run A/B testing experiments, and prepare your PM capstone portfolio.",
      unlockSchedule: "Unlocks Monday, Dec 15 at 9:00 AM WAT",
      isUnlockedByDefault: false,
      assignment: {
        title: "Final Capstone Presentation & Portfolio Deck",
        description: "Present your end-to-end product case study to mentors and peers during Demo Day.",
        deliverable: "Slide Deck + Portfolio Link",
      },
      lessons: [
        {
          id: "pm-4-1",
          title: "4.1 Go-To-Market (GTM) Strategy & Product Launch",
          duration: "38 mins",
          youtubeId: "dQw4w9WgXcQ",
          youtubeChannelUrl: "https://www.youtube.com/@AyodejiTech",
          youtubeChannelName: "Ayodeji Product & Tech",
          summary: "Acquisition channels, product-led growth (PLG), pricing tactics, and launch day execution.",
          keyTakeaways: ["Launch is a beginning, not an ending."],
          resources: [{ name: "GTM Launch Checklist", url: "#", type: "pdf" }],
        },
      ],
    },
  ],
};

