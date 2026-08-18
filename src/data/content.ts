/**
 * CMS-ready content layer.
 *
 * Every collection below is a plain typed array so it can later be replaced
 * by a headless CMS / database fetch without touching the UI components.
 * Entries flagged with `isPlaceholder: true` are editable stand-ins and MUST
 * be replaced with verified department information before being treated as
 * official. Never publish invented facts on this website.
 */

export const PLACEHOLDER_NOTE =
  "Information will be updated by the department.";

/* ---------------------------------- Stats --------------------------------- */

export interface Stat {
  label: string;
  value: string;
  numericValue?: number;
  suffix?: string;
  verified: boolean;
}

export const stats: Stat[] = [
  {
    label: "Program Established",
    value: "2023–24",
    verified: true,
  },
  {
    label: "Initial Intake",
    value: "60",
    numericValue: 60,
    verified: true,
  },
];

/** Editable placeholders for future verified statistics (CMS-managed). */
export const upcomingStats: Stat[] = [
  { label: "Faculty Members", value: "—", verified: false },
  { label: "Students", value: "—", verified: false },
  { label: "Laboratories", value: "—", verified: false },
  { label: "Research Projects", value: "—", verified: false },
  { label: "Industry Collaborations", value: "—", verified: false },
  { label: "Publications", value: "—", verified: false },
  { label: "Student Achievements", value: "—", verified: false },
];

/* ------------------------------- Why AI & DS ------------------------------ */

export interface WhyCard {
  title: string;
  description: string;
  icon: string; // icon key resolved in the UI
}

export const whyCards: WhyCard[] = [
  {
    title: "Artificial Intelligence",
    description:
      "Learn how intelligent systems, AI models and autonomous technologies are developed.",
    icon: "brain",
  },
  {
    title: "Machine Learning",
    description:
      "Build predictive models and intelligent applications using real-world datasets.",
    icon: "network",
  },
  {
    title: "Data Science",
    description:
      "Transform large datasets into meaningful insights and business decisions.",
    icon: "chart",
  },
  {
    title: "Deep Learning",
    description:
      "Explore neural networks, computer vision and advanced AI techniques.",
    icon: "layers",
  },
  {
    title: "Data Analytics",
    description:
      "Use statistics, visualization and analytical techniques to solve real-world problems.",
    icon: "analytics",
  },
  {
    title: "Intelligent Applications",
    description:
      "Develop AI-powered solutions for healthcare, agriculture, finance, education, industry and society.",
    icon: "spark",
  },
];

/* -------------------------------- Faculty --------------------------------- */

export type FacultyDesignation =
  | "Professor"
  | "Associate Professor"
  | "Assistant Professor";

export interface FacultyMember {
  id: string;
  name: string;
  designation: FacultyDesignation | string;
  qualification: string;
  specialization: string[];
  email: string;
  linkedin?: string;
  publications?: string;
  photo?: string;
  isPlaceholder: boolean;
}

export const facultyFilters = [
  "Professor",
  "Associate Professor",
  "Assistant Professor",
  "AI",
  "Machine Learning",
  "Data Science",
  "Computer Vision",
  "NLP",
  "Data Analytics",
] as const;

export const faculty: FacultyMember[] = [
  {
    id: "faculty-placeholder-1",
    name: "Faculty Profile",
    designation: "Professor",
    qualification: PLACEHOLDER_NOTE,
    specialization: ["AI"],
    email: "—",
    isPlaceholder: true,
  },
  {
    id: "faculty-placeholder-2",
    name: "Faculty Profile",
    designation: "Associate Professor",
    qualification: PLACEHOLDER_NOTE,
    specialization: ["Machine Learning", "Data Science"],
    email: "—",
    isPlaceholder: true,
  },
  {
    id: "faculty-placeholder-3",
    name: "Faculty Profile",
    designation: "Assistant Professor",
    qualification: PLACEHOLDER_NOTE,
    specialization: ["Computer Vision", "NLP"],
    email: "—",
    isPlaceholder: true,
  },
  {
    id: "faculty-placeholder-4",
    name: "Faculty Profile",
    designation: "Assistant Professor",
    qualification: PLACEHOLDER_NOTE,
    specialization: ["Data Analytics"],
    email: "—",
    isPlaceholder: true,
  },
];

/* ------------------------------- Laboratories ----------------------------- */

export interface Laboratory {
  id: string;
  name: string;
  description: string;
  equipment: string;
  experiments: string;
  projects: string;
  confirmed: boolean;
  images: string[];
}

export const laboratories: Laboratory[] = [
  {
    id: "ai-lab",
    name: "Artificial Intelligence Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "ml-lab",
    name: "Machine Learning Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "ds-lab",
    name: "Data Science Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "python-lab",
    name: "Python Programming Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "db-lab",
    name: "Database Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "cv-lab",
    name: "Computer Vision Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "dl-lab",
    name: "Deep Learning Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
  {
    id: "cloud-lab",
    name: "Cloud Computing Lab",
    description: PLACEHOLDER_NOTE,
    equipment: PLACEHOLDER_NOTE,
    experiments: PLACEHOLDER_NOTE,
    projects: PLACEHOLDER_NOTE,
    confirmed: false,
    images: [],
  },
];

/* --------------------------------- Research ------------------------------- */

export const researchAreas = [
  "Artificial Intelligence",
  "Machine Learning",
  "Deep Learning",
  "Natural Language Processing",
  "Computer Vision",
  "Data Analytics",
  "Big Data",
  "Generative AI",
  "Responsible AI",
  "IoT + AI",
  "Healthcare AI",
  "Agriculture AI",
] as const;

export interface ResearchCollection {
  title: string;
  description: string;
}

export const researchCollections: ResearchCollection[] = [
  { title: "Faculty Research", description: PLACEHOLDER_NOTE },
  { title: "Student Research", description: PLACEHOLDER_NOTE },
  { title: "Publications", description: PLACEHOLDER_NOTE },
  { title: "Patents", description: PLACEHOLDER_NOTE },
  { title: "Funded Projects", description: PLACEHOLDER_NOTE },
  { title: "Research Labs", description: PLACEHOLDER_NOTE },
  { title: "Industry Projects", description: PLACEHOLDER_NOTE },
];

/* ----------------------------- Student Projects ---------------------------- */

export type ProjectCategory =
  | "AI"
  | "ML"
  | "Data Science"
  | "Web"
  | "Mobile"
  | "Computer Vision"
  | "NLP"
  | "IoT"
  | "Generative AI";

export interface StudentProject {
  id: string;
  title: string;
  students: string;
  mentor: string;
  technologies: string[];
  problem: string;
  solution: string;
  github?: string;
  demo?: string;
  image?: string;
  category: ProjectCategory;
  isPlaceholder: boolean;
}

export const projectCategories: ProjectCategory[] = [
  "AI",
  "ML",
  "Data Science",
  "Web",
  "Mobile",
  "Computer Vision",
  "NLP",
  "IoT",
  "Generative AI",
];

export const studentProjects: StudentProject[] = (
  [
    "AI",
    "ML",
    "Data Science",
    "Computer Vision",
    "NLP",
    "Generative AI",
  ] as ProjectCategory[]
).map((category, i) => ({
  id: `project-placeholder-${i + 1}`,
  title: "Student Project Showcase",
  students: PLACEHOLDER_NOTE,
  mentor: PLACEHOLDER_NOTE,
  technologies: ["—"],
  problem: PLACEHOLDER_NOTE,
  solution: PLACEHOLDER_NOTE,
  category,
  isPlaceholder: true,
}));

/* --------------------------- Activities & Events --------------------------- */

export type ActivityCategory =
  | "Technical Events"
  | "Hackathons"
  | "Workshops"
  | "Seminars"
  | "Coding Contests"
  | "Project Expo"
  | "Industrial Visits"
  | "Guest Lectures"
  | "AI Competitions"
  | "Club Activities";

export interface Activity {
  id: string;
  name: string;
  date: string;
  location: string;
  description: string;
  category: ActivityCategory;
  photos: string[];
  registrationUrl?: string;
  isPlaceholder: boolean;
}

export const activityCategories: ActivityCategory[] = [
  "Technical Events",
  "Hackathons",
  "Workshops",
  "Seminars",
  "Coding Contests",
  "Project Expo",
  "Industrial Visits",
  "Guest Lectures",
  "AI Competitions",
  "Club Activities",
];

export const activities: Activity[] = [];

/* ----------------------------- AI & DS Club -------------------------------- */

export const club = {
  name: "AI & Data Science Club",
  purpose:
    "To create a collaborative environment where students explore emerging AI technologies, develop projects, participate in competitions and learn from industry experts.",
  features: [
    "Workshops",
    "Hackathons",
    "Coding sessions",
    "AI challenges",
    "Project showcases",
    "Research discussions",
    "Industry interaction",
  ],
};

/* ------------------------------- Achievements ------------------------------ */

export type AchievementCategory =
  | "Academic"
  | "Hackathons"
  | "Coding Competitions"
  | "Project Competitions"
  | "Sports"
  | "Cultural"
  | "Research"
  | "Certifications"
  | "Entrepreneurship";

export interface Achievement {
  id: string;
  studentName: string;
  year: string;
  event: string;
  achievement: string;
  category: AchievementCategory;
  certificateImage?: string;
}

export const achievementCategories: AchievementCategory[] = [
  "Academic",
  "Hackathons",
  "Coding Competitions",
  "Project Competitions",
  "Sports",
  "Cultural",
  "Research",
  "Certifications",
  "Entrepreneurship",
];

export const achievements: Achievement[] = [];

/* --------------------------- Placements & Careers -------------------------- */

export const careerOpportunities = [
  "AI Engineer",
  "Machine Learning Engineer",
  "Data Scientist",
  "Data Analyst",
  "Business Intelligence Analyst",
  "AI Researcher",
  "Computer Vision Engineer",
  "NLP Engineer",
  "Data Engineer",
  "Generative AI Engineer",
] as const;

export const placementSupport = [
  {
    title: "Placement Training",
    description:
      "Structured training programs coordinated with the college Training & Placement cell. Details will be updated by the department.",
  },
  {
    title: "Internships",
    description:
      "Guidance for industry internships and hands-on exposure. Details will be updated by the department.",
  },
  {
    title: "Industry Interaction",
    description:
      "Guest lectures, industry visits and expert sessions. Details will be updated by the department.",
  },
  {
    title: "Resume Preparation",
    description:
      "Support for building professional, placement-ready resumes. Details will be updated by the department.",
  },
  {
    title: "Technical Interviews",
    description:
      "Mock interviews and technical preparation sessions. Details will be updated by the department.",
  },
  {
    title: "Coding Preparation",
    description:
      "Coding practice and problem-solving sessions. Details will be updated by the department.",
  },
  {
    title: "Aptitude Training",
    description:
      "Quantitative, logical and verbal aptitude preparation. Details will be updated by the department.",
  },
];

/* ---------------------------------- Alumni --------------------------------- */

export interface AlumniProfile {
  id: string;
  name: string;
  graduationYear: string;
  company: string;
  role: string;
  journey: string;
  testimonial: string;
  photo?: string;
}

/** The first AI&DS batch graduates after the 2023–24 intake — list starts empty. */
export const alumni: AlumniProfile[] = [];

/* ---------------------------- News & Announcements ------------------------- */

export type NewsCategory =
  | "Department News"
  | "Circulars"
  | "Academic Updates"
  | "Events"
  | "Achievements"
  | "Placement News"
  | "Student Activities";

export interface NewsItem {
  id: string;
  date: string;
  category: NewsCategory;
  title: string;
  summary: string;
  isPlaceholder: boolean;
}

export const newsCategories: NewsCategory[] = [
  "Department News",
  "Circulars",
  "Academic Updates",
  "Events",
  "Achievements",
  "Placement News",
  "Student Activities",
];

export const news: NewsItem[] = [
  {
    id: "welcome-2023",
    date: "2023-08-01",
    category: "Department News",
    title: "B.Tech AI & Data Science program launched",
    summary:
      "SKP Engineering College introduces the B.Tech Artificial Intelligence and Data Science undergraduate program from the academic year 2023–24 with an initial intake of 60 students.",
    isPlaceholder: false,
  },
];

export const announcements: string[] = [
  "Admissions open for B.Tech Artificial Intelligence & Data Science — contact the department for enquiries.",
  "Department announcements, circulars and event updates will be published here.",
];

/* ------------------------------ Events Calendar ---------------------------- */

export type CalendarCategory =
  | "Workshop"
  | "Seminar"
  | "Hackathon"
  | "Exam"
  | "Competition"
  | "Guest Lecture"
  | "Department Event";

export interface CalendarEvent {
  id: string;
  title: string;
  date: string; // ISO date
  category: CalendarCategory;
  description: string;
}

export const calendarCategoryColors: Record<CalendarCategory, string> = {
  Workshop: "bg-electric-500",
  Seminar: "bg-neon-indigo",
  Hackathon: "bg-neon-purple",
  Exam: "bg-rose-500",
  Competition: "bg-amber-500",
  "Guest Lecture": "bg-emerald-500",
  "Department Event": "bg-neon-cyan",
};

export const calendarEvents: CalendarEvent[] = [];

/* ---------------------------------- Gallery -------------------------------- */

export type GalleryCategory =
  | "Campus"
  | "Department"
  | "Laboratories"
  | "Events"
  | "Workshops"
  | "Student Projects"
  | "Industrial Visits"
  | "Achievements";

export interface GalleryImage {
  id: string;
  src: string;
  alt: string;
  category: GalleryCategory;
}

export const galleryCategories: GalleryCategory[] = [
  "Campus",
  "Department",
  "Laboratories",
  "Events",
  "Workshops",
  "Student Projects",
  "Industrial Visits",
  "Achievements",
];

/** Images are admin-replaceable; empty until official photos are supplied. */
export const galleryImages: GalleryImage[] = [];

/* --------------------------------- Downloads ------------------------------- */

export type DownloadCategory =
  | "Syllabus"
  | "Regulations"
  | "Timetable"
  | "Academic Calendar"
  | "Circulars"
  | "Forms"
  | "Department Documents"
  | "Student Resources";

export interface DownloadItem {
  id: string;
  title: string;
  category: DownloadCategory;
  url?: string; // PDF uploaded later by admins
  available: boolean;
}

export const downloadCategories: DownloadCategory[] = [
  "Syllabus",
  "Regulations",
  "Timetable",
  "Academic Calendar",
  "Circulars",
  "Forms",
  "Department Documents",
  "Student Resources",
];

export const downloads: DownloadItem[] = downloadCategories.map(
  (category, i) => ({
    id: `download-${i + 1}`,
    title: `${category} — to be uploaded`,
    category,
    available: false,
  }),
);

/* ----------------------------- Student Resources --------------------------- */

export interface StudentResource {
  name: string;
  url: string;
  description: string;
}

export const studentResources: StudentResource[] = [
  {
    name: "Anna University",
    url: "https://www.annauniv.edu/",
    description: "Affiliating university — regulations, results and academic updates.",
  },
  {
    name: "NPTEL",
    url: "https://nptel.ac.in/",
    description: "Online courses from IITs and IISc across AI, ML and data science.",
  },
  {
    name: "SWAYAM",
    url: "https://swayam.gov.in/",
    description: "Government of India MOOC platform for credit-eligible courses.",
  },
  {
    name: "GitHub",
    url: "https://github.com/",
    description: "Host, review and collaborate on code for projects and portfolios.",
  },
  {
    name: "Kaggle",
    url: "https://www.kaggle.com/",
    description: "Datasets, competitions and notebooks for data science practice.",
  },
  {
    name: "Google Colab",
    url: "https://colab.research.google.com/",
    description: "Free cloud notebooks for Python, ML and deep learning experiments.",
  },
  {
    name: "Microsoft Learn",
    url: "https://learn.microsoft.com/",
    description: "Free learning paths for cloud, AI and developer technologies.",
  },
  {
    name: "AWS",
    url: "https://aws.amazon.com/training/",
    description: "Cloud computing training, certifications and student programs.",
  },
  {
    name: "Cisco Networking Academy",
    url: "https://www.netacad.com/",
    description: "Networking, cybersecurity and IT skills courses.",
  },
  {
    name: "Coursera",
    url: "https://www.coursera.org/",
    description: "University and industry courses across AI and data science.",
  },
];

/* --------------------------------- Curriculum ------------------------------ */

export interface CurriculumSubject {
  code: string;
  title: string;
  type: "Theory" | "Laboratory" | "Project" | "Elective" | "Skill Development";
}

export interface Semester {
  number: number;
  title: string;
  subjects: CurriculumSubject[];
  published: boolean;
  syllabusUrl?: string;
}

export const semesters: Semester[] = Array.from({ length: 8 }, (_, i) => ({
  number: i + 1,
  title: `Semester ${i + 1}`,
  subjects: [],
  published: false,
}));

export const academicDocuments = [
  "Anna University syllabus PDFs",
  "Regulations",
  "Curriculum",
  "Academic calendar",
  "Timetable",
  "Examination information",
] as const;
