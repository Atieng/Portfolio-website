import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { site } from "@/data/site";
import { projects } from "@/data/projects";

const explore = [
  { href: "/", label: "Home" },
  { href: "/projects", label: "Projects" },
  { href: "/design", label: "Gallery" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Footer() {
  const connect = [
    site.github && { label: "GitHub", href: site.github },
    site.linkedin && { label: "LinkedIn", href: site.linkedin },
    site.email && { label: "Email", href: `mailto:${site.email}` },
    ...site.otherLinks,
  ].filter(Boolean) as { label: string; href: string }[];

  const colTitle = "font-display text-base font-semibold text-text";
  const link = "text-dim transition-colors hover:text-text";

  return (
    <footer className="mt-28 border-t border-lavender/40">
      <div className="mx-auto grid max-w-[1240px] gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-5">
        <div className="lg:col-span-2">
          <p className="font-display text-2xl font-bold">{site.name}</p>
          <p className="mt-4 max-w-[34ch] text-dim">{site.hero.lead}</p>
          <Link
            href="/contact"
            className="mt-6 inline-block rounded-full bg-lavender px-5 py-3 font-medium text-ink transition-transform hover:-translate-y-0.5"
          >
            Start a project
          </Link>
        </div>

        <nav aria-label="Footer">
          <h2 className={colTitle}>Explore</h2>
          <ul className="mt-4 space-y-2.5">
            {explore.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className={link}>{n.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className={colTitle}>Featured work</h2>
          <ul className="mt-4 space-y-2.5">
            {projects.map((p) => (
              <li key={p.slug}>
                <Link href={`/projects/${p.slug}`} className={link}>{p.title}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className={colTitle}>Connect</h2>
          <ul className="mt-4 space-y-2.5">
            {connect.map((l) => (
              <li key={l.label}>
                <a href={l.href} target="_blank" rel="noreferrer" className={link}>{l.label}</a>
              </li>
            ))}
            {site.resume && (
              <li>
                <a href={site.resume} className={link}>Resume</a>
              </li>
            )}
          </ul>
          <p className="mt-6 text-dim">Nairobi, Kenya</p>
        </div>
      </div>

      <div className="border-t border-line">
        <div className="mx-auto flex max-w-[1240px] items-center justify-between gap-4 px-4 py-6 text-sm text-dim sm:px-6">
          <p>© {new Date().getFullYear()} {site.name}. All rights reserved.</p>
          <p className="hidden sm:block">Built in Nairobi, Kenya</p>
          <a
            href="#"
            aria-label="Back to top"
            className="grid size-10 place-items-center rounded-full border border-line transition-colors hover:border-lavender"
          >
            <ArrowUp size={16} aria-hidden />
          </a>
        </div>
      </div>
    </footer>
  );
}
