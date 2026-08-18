import type { Metadata } from "next";
import { Inter, Poppins } from "next/font/google";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { Ticker } from "@/components/Ticker";
import { site } from "@/data/site";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.siteUrl),
  title: {
    default:
      "B.Tech Artificial Intelligence & Data Science | SKP Engineering College",
    template: "%s | AI&DS — SKP Engineering College",
  },
  description:
    "Official Department of Artificial Intelligence and Data Science at SKP Engineering College, Tiruvannamalai. Explore academics, faculty, laboratories, research, student projects, events and career opportunities.",
  keywords: [
    "B.Tech Artificial Intelligence",
    "Data Science",
    "SKP Engineering College",
    "AI&DS",
    "Tiruvannamalai",
    "Anna University",
  ],
  openGraph: {
    type: "website",
    siteName: "AI&DS — SKP Engineering College",
    title:
      "B.Tech Artificial Intelligence & Data Science | SKP Engineering College",
    description:
      "Official Department of Artificial Intelligence and Data Science at SKP Engineering College, Tiruvannamalai. Explore academics, faculty, laboratories, research, student projects, events and career opportunities.",
    url: site.siteUrl,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${poppins.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col font-sans">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:z-[70] focus:bg-electric-500 focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <div className="bg-navy-950">
          <Navbar />
          <Ticker />
        </div>
        <main id="main-content" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
