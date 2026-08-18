import Link from "next/link";
import { site } from "@/data/site";
import { Icon } from "./Icon";

const quickLinks = [
  { label: "About", href: "/about" },
  { label: "Academics", href: "/academics" },
  { label: "Faculty", href: "/faculty" },
  { label: "Labs", href: "/laboratories" },
  { label: "Research", href: "/research" },
  { label: "Projects", href: "/projects" },
  { label: "Events", href: "/events" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
];

const collegeLinks = [
  { label: "Main Website", href: site.collegeWebsite, external: true },
  { label: "Admissions", href: "/contact#admission-enquiry", external: false },
  { label: "Training & Placement", href: "/placements", external: false },
  { label: "Library", href: site.collegeWebsite, external: true },
  { label: "Alumni", href: "/alumni", external: false },
];

export function Footer() {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:px-8">
        <div>
          <div className="flex items-center gap-3">
            <span
              className="grid size-10 place-items-center rounded-xl bg-gradient-to-br from-electric-500 via-neon-indigo to-neon-purple font-display text-sm font-bold text-white"
              aria-hidden="true"
            >
              AI
            </span>
            <p className="font-display text-lg font-semibold text-white">
              {site.departmentCode} Department
            </p>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-slate-400">
            {site.departmentName}, {site.collegeName}. Approved by{" "}
            {site.approvedBy}, affiliated to {site.affiliatedTo}.
          </p>
          <p className="mt-3 text-sm text-slate-500 italic">{site.tagline}</p>
        </div>

        <nav aria-label="Quick links">
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            Quick Links
          </h2>
          <ul className="mt-4 grid grid-cols-2 gap-2 text-sm sm:grid-cols-1">
            {quickLinks.map((link) => (
              <li key={link.href + link.label}>
                <Link
                  href={link.href}
                  className="text-slate-400 transition-colors hover:text-neon-cyan"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="College links">
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            College
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {collegeLinks.map((link) => (
              <li key={link.label}>
                {link.external ? (
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-slate-400 transition-colors hover:text-neon-cyan"
                  >
                    {link.label}
                    <Icon name="external" className="size-3.5" />
                  </a>
                ) : (
                  <Link
                    href={link.href}
                    className="text-slate-400 transition-colors hover:text-neon-cyan"
                  >
                    {link.label}
                  </Link>
                )}
              </li>
            ))}
          </ul>
          <h2 className="mt-6 font-display text-sm font-semibold tracking-wide text-white uppercase">
            Social Media
          </h2>
          <p className="mt-2 text-xs text-slate-500">
            Official department social media links will be added here when
            available.
          </p>
        </nav>

        <div>
          <h2 className="font-display text-sm font-semibold tracking-wide text-white uppercase">
            Address
          </h2>
          <address className="mt-4 text-sm leading-relaxed text-slate-400 not-italic">
            <strong className="text-slate-200">{site.collegeNameUpper}</strong>
            <br />
            {site.address.line1}
            <br />
            {site.address.line2}
            <br />
            {site.address.line3}
          </address>
          <p className="mt-4 flex items-center gap-2 text-sm text-slate-400">
            <Icon name="mail" className="size-4 shrink-0" />
            {site.departmentEmail}
          </p>
        </div>
      </div>

      <div className="border-t border-white/10">
        <p className="mx-auto max-w-7xl px-4 py-5 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
          © 2026 SKP Engineering College – Department of Artificial Intelligence
          &amp; Data Science. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
