import { site } from "@/data/site";
import { projects } from "@/data/projects";

const isReal = (v: string) => !v.startsWith("TODO");

export default function HeroStats() {
  const years = Math.max(1, new Date().getFullYear() - site.stats.since);
  const roles = site.community.filter(
    (c) => isReal(c.title) && isReal(c.place) && isReal(c.when)
  ).length;

  const stats = [
    { value: `${years}`, label: "Years learning and building" },
    { value: `${projects.length}`, label: "Projects" },
    { value: `${roles}`, label: "Community roles" },
  ];

  return (
    <dl className="hero-stats">
      {stats.map((s) => (
        <div key={s.label}>
          <dd>{s.value}</dd>
          <dt>{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
