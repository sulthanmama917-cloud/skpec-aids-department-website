/**
 * Verified college-level facts sourced from SKP Engineering College official
 * information. Department-specific content lives in the other data files and
 * is intentionally placeholder-driven so a CMS can be connected later.
 */
export const site = {
  collegeName: "SKP Engineering College",
  collegeNameUpper: "SKP ENGINEERING COLLEGE",
  departmentName: "B.Tech Artificial Intelligence & Data Science",
  departmentShort: "AI & Data Science",
  departmentCode: "AI&DS",
  tagline: "Learn. Build. Innovate. Lead.",
  heroTagline:
    "Empowering the next generation of AI innovators, data scientists and technology leaders.",
  trust: "Sri. S. Kuppusaamy Memorial Educational Trust",
  approvedBy: "AICTE",
  affiliatedTo: "Anna University, Chennai",
  collegeEstablished: 1999,
  programEstablished: "2023–24",
  initialIntake: 60,
  address: {
    line1: "NH 66, Somasipadi Post,",
    line2: "Chinnakangiyanur, Tiruvannamalai,",
    line3: "Tamil Nadu – 606611",
  },
  collegeWebsite: "https://skpec.edu.in/",
  /** Editable placeholders — replace with verified department contacts. */
  departmentEmail: "aids@skpec.edu.in", // placeholder — update when official
  phone: "+91-XXXXX-XXXXX", // placeholder — update with verified number
  mapsQuery:
    "SKP Engineering College, NH 66, Somasipadi Post, Chinnakangiyanur, Tiruvannamalai, Tamil Nadu 606611",
  siteUrl: "https://aids.skpec.edu.in", // update at deployment
} as const;

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Faculty", href: "/faculty" },
  { label: "Laboratories", href: "/laboratories" },
  { label: "Research", href: "/research" },
  { label: "Student Activities", href: "/student-activities" },
  { label: "Placements", href: "/placements" },
  { label: "Achievements", href: "/achievements" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;
