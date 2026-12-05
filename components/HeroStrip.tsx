import Link from "next/link";
import { site } from "@/data/site";
import { categories } from "@/lib/categories";
import type { Category } from "@/lib/types";

const words: [string, Category][] = [
  ["Data", "data"],
  ["Development", "fullstack"],
  ["Design", "design"],
];

export default function HeroStrip() {
  return (
    <div className="mb-10 grid items-center gap-5 border-t border-line pt-5 text-sm lg:grid-cols-12">
      <ul className="flex flex-wrap gap-x-5 gap-y-1 font-medium lg:col-span-4">
        {words.map(([word, cat]) => (
          <li key={word}>
            <span className={categories[cat].text}>●</span> {word}
          </li>
        ))}
      </ul>

      <p className="max-w-[44ch] text-dim lg:col-span-4">{site.hero.lead}</p>

      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 lg:col-span-4 lg:justify-end">
        <a href={site.github} className="text-dim transition-colors hover:text-text">GitHub</a>
        <a href={site.linkedin} className="text-dim transition-colors hover:text-text">LinkedIn</a>
        <a href={`mailto:${site.email}`} className="text-dim transition-colors hover:text-text">Email</a>
        {site.resume ? (
          <a href={site.resume} className="rounded-full bg-lavender px-4 py-2 font-medium text-ink transition-transform hover:-translate-y-0.5">
            My Resume
          </a>
        ) : (
          <Link href="/about" className="rounded-full bg-lavender px-4 py-2 font-medium text-ink">
            About me
          </Link>
        )}
      </div>
    </div>
  );
}
