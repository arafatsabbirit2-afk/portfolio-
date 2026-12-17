
import { useTranslations } from "next-intl";

export default function Experience() {
  const t = useTranslations("Experience");

  const technologies = [
    "React",
    "Next.js",
    "TypeScript",
    "Redux",
    "Node.js",
    "Express.js",
    "MongoDB",
    "PostgreSQL",
    "Supabase",
    "Prisma",
    "Git",
  ];

  return (
    <article className="experience-card group grid gap-4 sm:grid-cols-[115px_1fr]">

      {/* Animated Border */}
      <svg
        className="experience-border"
        aria-hidden="true"
      >
        <rect
          x="0"
          y="0"
          width="100%"
          height="100%"
          rx="8"
          pathLength="100"
        />
      </svg>

      {/* Duration */}
      <div className="pt-1 text-xs font-medium uppercase tracking-wider text-muted">
        <p>{t("duration")}</p>
        <p className="mt-1">{t("type")}</p>
      </div>

      {/* Experience Details */}
      <div>
        <h3 className="text-xl font-semibold transition-colors duration-300 group-hover:text-accent-text">
          {t("role")}
        </h3>

        <p className="mt-1 text-sm text-muted">
          {t("organization")}
        </p>

        <p className="mt-4 text-base leading-[1.85] text-muted md:text-lg">
          {t("description")}
        </p>

        {/* Technologies */}
        <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-3">
          {technologies.map((technology) => (
            <li
              key={technology}
              className="text-sm font-medium text-accent-text"
            >
              {technology}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
