
"use client";

import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
} from "react";

import {
  motion,
  animate,
  useInView,
  useReducedMotion,
} from "motion/react";

import { useLocale } from "next-intl";
import type { IconType } from "react-icons";

import {
  FaHtml5,
  FaCss3Alt,
  FaCode,
  FaServer,
  FaDatabase,
  FaTools,
  FaLock,
  FaGlobe,
  FaMobileAlt,
  FaMagic,
  FaExchangeAlt,
  FaCheckCircle,
  FaCloud,
} from "react-icons/fa";

import {
  SiJavascript,
  SiTypescript,
  SiReact,
  SiNextdotjs,
  SiTailwindcss,
  SiBootstrap,
  SiRedux,
  SiShadcnui,
  SiNodedotjs,
  SiExpress,
  SiMongodb,
  SiMongoose,
  SiPostgresql,
  SiSupabase,
  SiPrisma,
  SiFirebase,
  SiGit,
  SiGithub,
  SiPostman,
  SiVercel,
  SiDocker,
  SiNpm,
  SiFramer,
  SiReacthookform,
  SiZod,
  SiAxios,
} from "react-icons/si";

import "./skills.css";

// ===================================
// TYPES
// ===================================

type Skill = [
  name: string,
  icon: IconType,
  color: string,
  en: string,
  bn: string,
];

type Category = {
  name: string;
  bn: string;
  short: string;
  shortBn: string;
  icon: IconType;
  x: number;
  y: number;
  skills: Skill[];
};

// ===================================
// ALL TECHNOLOGIES
// ===================================

const categories: Category[] = [
  {
    name: "Frontend Development",
    bn: "ফ্রন্টএন্ড ডেভেলপমেন্ট",
    short: "Frontend",
    shortBn: "ফ্রন্টএন্ড",
    icon: FaCode,
    x: 18,
    y: 20,

    skills: [
      ["HTML5", FaHtml5, "#E34F26",
        "Semantic web structure.",
        "ওয়েবসাইটের কাঠামো তৈরি।"],

      ["CSS3", FaCss3Alt, "#1572B6",
        "Modern styling and layouts.",
        "আধুনিক ডিজাইন ও লেআউট।"],

      ["JavaScript", SiJavascript, "#E0B900",
        "Interactive application logic.",
        "ইন্টারঅ্যাকটিভ অ্যাপ্লিকেশন লজিক।"],

      ["TypeScript", SiTypescript, "#3178C6",
        "Type-safe application development.",
        "টাইপ-সেফ অ্যাপ্লিকেশন তৈরি।"],

      ["React.js", SiReact, "#149ECA",
        "Reusable component-based interfaces.",
        "কম্পোনেন্টভিত্তিক ইউজার ইন্টারফেস।"],

      ["Next.js", SiNextdotjs, "currentColor",
        "Full-stack React applications.",
        "ফুল-স্ট্যাক রিঅ্যাক্ট অ্যাপ্লিকেশন।"],

      ["Tailwind CSS", SiTailwindcss, "#0891B2",
        "Utility-first responsive styling.",
        "রেসপন্সিভ ডিজাইন ও স্টাইলিং।"],

      ["Bootstrap", SiBootstrap, "#7952B3",
        "Responsive UI development.",
        "রেসপন্সিভ ইউজার ইন্টারফেস।"],

      ["Redux Toolkit", SiRedux, "#764ABC",
        "Application state management.",
        "অ্যাপ্লিকেশন স্টেট ম্যানেজমেন্ট।"],

      ["Shadcn UI", SiShadcnui, "currentColor",
        "Customizable UI components.",
        "কাস্টমাইজযোগ্য ইউআই কম্পোনেন্ট।"],
    ],
  },

  {
    name: "Backend Development",
    bn: "ব্যাকএন্ড ডেভেলপমেন্ট",
    short: "Backend",
    shortBn: "ব্যাকএন্ড",
    icon: FaServer,
    x: 82,
    y: 20,

    skills: [
      ["Node.js", SiNodedotjs, "#339933",
        "Server-side JavaScript.",
        "সার্ভার-সাইড জাভাস্ক্রিপ্ট।"],

      ["Express.js", SiExpress, "currentColor",
        "Backend servers and middleware.",
        "ব্যাকএন্ড সার্ভার ও মিডলওয়্যার।"],

      ["REST API", FaExchangeAlt, "#28783D",
        "Client-server communication.",
        "ক্লায়েন্ট ও সার্ভারের যোগাযোগ।"],

      ["Authentication", FaLock, "#D97706",
        "User identity and protected routes.",
        "ইউজার পরিচয় যাচাই ও সুরক্ষিত রুট।"],

      ["Next.js API", SiNextdotjs, "currentColor",
        "Server-side API route handlers.",
        "সার্ভার-সাইড এপিআই তৈরি।"],
    ],
  },

  {
    name: "Database & ORM",
    bn: "ডেটাবেজ ও ওআরএম",
    short: "Database",
    shortBn: "ডেটাবেজ",
    icon: FaDatabase,
    x: 85,
    y: 73,

    skills: [
      ["MongoDB", SiMongodb, "#269E45",
        "Document-oriented databases.",
        "ডকুমেন্টভিত্তিক ডেটাবেজ।"],

      ["Mongoose", SiMongoose, "#880000",
        "MongoDB schema and data modeling.",
        "মঙ্গোডিবি স্কিমা ও ডেটা মডেলিং।"],

      ["PostgreSQL", SiPostgresql, "#4169E1",
        "Relational databases and SQL.",
        "রিলেশনাল ডেটাবেজ ও এসকিউএল।"],

      ["Supabase", SiSupabase, "#16A368",
        "PostgreSQL and backend services.",
        "পোস্টগ্রেএসকিউএল ও ব্যাকএন্ড সার্ভিস।"],

      ["Prisma", SiPrisma, "currentColor",
        "Type-safe ORM and database access.",
        "টাইপ-সেফ ডেটাবেজ অ্যাক্সেস।"],

      ["Firebase", SiFirebase, "#D97706",
        "Cloud application services.",
        "ক্লাউড অ্যাপ্লিকেশন সার্ভিস।"],
    ],
  },

  {
    name: "Tools & Deployment",
    bn: "টুলস ও ডেপ্লয়মেন্ট",
    short: "Dev Tools",
    shortBn: "ডেভ টুলস",
    icon: FaTools,
    x: 50,
    y: 89,

    skills: [
      ["Git", SiGit, "#F05032",
        "Source code version control.",
        "সোর্স কোড ভার্সন কন্ট্রোল।"],

      ["GitHub", SiGithub, "currentColor",
        "Code hosting and collaboration.",
        "কোড হোস্টিং ও সহযোগিতা।"],

      ["VS Code", FaCode, "#007ACC",
        "Code editing and development.",
        "কোড এডিটিং ও ডেভেলপমেন্ট।"],

      ["Postman", SiPostman, "#EF5B25",
        "API testing and debugging.",
        "এপিআই টেস্টিং ও ডিবাগিং।"],

      ["Vercel", SiVercel, "currentColor",
        "Web application deployment.",
        "ওয়েব অ্যাপ্লিকেশন ডেপ্লয়মেন্ট।"],

      ["Render", FaCloud, "#6554C0",
        "Application and backend hosting.",
        "অ্যাপ্লিকেশন ও ব্যাকএন্ড হোস্টিং।"],

      ["Docker", SiDocker, "#2496ED",
        "Containerized application workflows.",
        "কন্টেইনারভিত্তিক অ্যাপ্লিকেশন।"],

      ["npm / pnpm", SiNpm, "#CB3837",
        "Package and dependency management.",
        "প্যাকেজ ও ডিপেন্ডেন্সি ম্যানেজমেন্ট।"],
    ],
  },

  {
    name: "Animation & Additional Skills",
    bn: "অ্যানিমেশন ও অন্যান্য দক্ষতা",
    short: "Additional",
    shortBn: "অন্যান্য",
    icon: FaMagic,
    x: 15,
    y: 73,

    skills: [
      ["Motion / Framer Motion", SiFramer, "#C026D3",
        "Interactive motion and transitions.",
        "ইন্টারঅ্যাকটিভ মোশন ও ট্রানজিশন।"],

      ["GSAP", FaMagic, "#568B15",
        "Timeline-based web animation.",
        "টাইমলাইনভিত্তিক ওয়েব অ্যানিমেশন।"],

      ["Responsive Design", FaMobileAlt, "#28783D",
        "Adaptive layouts for all devices.",
        "সব ডিভাইসের উপযোগী ডিজাইন।"],

      ["React Hook Form", SiReacthookform, "#EC5990",
        "React form management.",
        "রিঅ্যাক্ট ফর্ম ম্যানেজমেন্ট।"],

      ["Zod", SiZod, "#3068B7",
        "Schema-based validation.",
        "স্কিমাভিত্তিক ডেটা ভ্যালিডেশন।"],

      ["Axios", SiAxios, "#671DDF",
        "HTTP requests and API integration.",
        "এইচটিটিপি রিকোয়েস্ট ও এপিআই ইন্টিগ্রেশন।"],

      ["Next-intl", FaGlobe, "#28783D",
        "Multilingual web applications.",
        "বহুভাষিক ওয়েব অ্যাপ্লিকেশন।"],
    ],
  },
];

const allSkills = categories.flatMap(
  (category) => category.skills
);

const relatedSets = [
  ["HTML5", "CSS3", "Responsive Design",
    "Tailwind CSS", "Bootstrap"],

  ["JavaScript", "TypeScript", "React.js",
    "Next.js", "Redux Toolkit"],

  ["React.js", "Shadcn UI",
    "Motion / Framer Motion", "GSAP"],

  ["Node.js", "Express.js", "REST API",
    "Next.js API", "Authentication", "Axios"],

  ["MongoDB", "Mongoose"],

  ["PostgreSQL", "Supabase", "Prisma"],

  ["React Hook Form", "Zod"],

  ["Git", "GitHub", "Vercel",
    "Render", "Docker"],
];

// ===================================
// SKILL ITEM
// ===================================

function SkillItem({
  skill,
  index,
  selected,
  related,
  onHover,
  onSelect,
}: {
  skill: Skill;
  index: number;
  selected: boolean;
  related: boolean;
  onHover: (skill: Skill | null) => void;
  onSelect: () => void;
}) {
  const [name, Icon, color] = skill;

  const reduced = useReducedMotion();

  return (
    <motion.button
      type="button"
      className="skill-item"
      data-active={selected}
      data-related={related}
      aria-pressed={selected}

      initial={
        reduced
          ? false
          : { opacity: 0, y: 12, scale: 0.96 }
      }

      animate={{
        opacity: 1,
        y: 0,
        scale: 1,
      }}

      transition={{
        duration: reduced ? 0 : 0.35,
        delay: reduced
          ? 0
          : Math.min(index * 0.035, 0.35),
      }}

      style={{
        "--skill-brand": color,
      } as CSSProperties}

      onPointerEnter={() => onHover(skill)}
      onFocus={() => onHover(skill)}
      onBlur={() => onHover(null)}

      onClick={onSelect}

      onPointerMove={(e) => {
        if (
          reduced ||
          e.pointerType === "touch"
        ) return;

        const el = e.currentTarget;
        const rect = el.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        el.style.setProperty("--mx", `${x}px`);
        el.style.setProperty("--my", `${y}px`);

        el.style.setProperty(
          "--tx",
          `${(x - rect.width / 2) * 0.13}px`
        );

        el.style.setProperty(
          "--ty",
          `${(y - rect.height / 2) * 0.13}px`
        );
      }}

      onPointerLeave={(e) => {
        onHover(null);

        e.currentTarget.style.setProperty(
          "--tx", "0px"
        );

        e.currentTarget.style.setProperty(
          "--ty", "0px"
        );
      }}
    >
      <svg
        className="skill-border"
        aria-hidden="true"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
      >
        <rect
          x="1"
          y="1"
          width="98"
          height="98"
          rx="6"
          pathLength="1"
        />
      </svg>

      <span className="skill-item-inner">
        <Icon
          className="skill-brand-icon"
          aria-hidden="true"
        />

        <span>{name}</span>
      </span>
    </motion.button>
  );
}

// ===================================
// MAIN SKILLS SECTION
// ===================================

export default function Skills() {
  const locale = useLocale();
  const bn = locale === "bn";

  const headingRef = useRef<HTMLDivElement>(null);

  const inView = useInView(headingRef, {
    once: true,
    amount: 0.4,
  });

  const reduced = useReducedMotion();

  const [category, setCategory] = useState(0);
  const [count, setCount] = useState(0);

  const [hovered, setHovered] =
    useState<Skill | null>(null);

  const [selected, setSelected] =
    useState<Skill | null>(null);

  const [paused, setPaused] = useState(false);

  const currentSkill = hovered || selected;

  const skills =
    category === -1
      ? allSkills
      : categories[category].skills;

  const format = (value: number) =>
    new Intl.NumberFormat(
      bn ? "bn-BD" : "en",
      {
        minimumIntegerDigits: 2,
        useGrouping: false,
      }
    ).format(value);

  useEffect(() => {
    if (!inView || reduced) return;

    const controls = animate(
      0,
      allSkills.length,
      {
        duration: 1.4,
        ease: "easeOut",

        onUpdate: (value) => {
          setCount(Math.round(value));
        },
      }
    );

    return () => controls.stop();
  }, [inView, reduced]);

  function changeCategory(index: number) {
    setCategory(index);
    setSelected(null);
    setHovered(null);
  }

  function isRelated(skill: Skill) {
    if (!currentSkill) return false;

    if (currentSkill[0] === skill[0]) {
      return false;
    }

    return relatedSets.some(
      (set) =>
        set.includes(currentSkill[0]) &&
        set.includes(skill[0])
    );
  }

  const DetailIcon = currentSkill
    ? currentSkill[1]
    : FaCheckCircle;

  return (
    <section
      id="skills"
      className="skills-section"
      data-paused={paused}
      aria-labelledby="skills-title"
    >
      {/* SECTION HEADING */}

      <motion.div
        ref={headingRef}
        initial={
          reduced
            ? false
            : { opacity: 0, y: 18 }
        }
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.4,
        }}
        transition={{
          duration: reduced ? 0 : 0.5,
        }}
      >
        <span className="skills-eyebrow">
          {bn
            ? "আমার কাজের পেছনের প্রযুক্তি"
            : "THE TOOLS BEHIND MY WORK"}
        </span>

        

        <p className="skills-description">
          {bn
            ? "আধুনিক ওয়েব অ্যাপ্লিকেশন তৈরিতে আমার ব্যবহৃত বিভিন্ন প্রযুক্তি ও টুলস।"
            : "An interconnected ecosystem of technologies I use to build modern web applications."}
        </p>

        <div className="skills-stats">
          <div>
            <strong aria-hidden="true">
              {format(
                reduced
                  ? allSkills.length
                  : count
              )}
            </strong>

            <span className="skills-sr-only">
              {format(allSkills.length)}
            </span>

            <small>
              {bn ? "প্রযুক্তি" : "Technologies"}
            </small>
          </div>

          <div>
            <strong>
              {format(categories.length)}
            </strong>

            <small>
              {bn ? "বিভাগ" : "Categories"}
            </small>
          </div>
        </div>
      </motion.div>

      {/* TECHNOLOGY NETWORK */}

      <div className="skills-network">
        <svg
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
          className="skills-network-svg"
          aria-hidden="true"
        >
          <ellipse
            cx="50"
            cy="47"
            rx="39"
            ry="34"
            className="skills-orbit"
          />

          <ellipse
            cx="50"
            cy="47"
            rx="26"
            ry="22"
            className="skills-orbit"
          />

          {categories.map((item, index) => (
            <g key={item.name}>
              <path
                d={`M 50 47 L ${item.x} ${item.y}`}
                className="skills-wire"
              />

              <path
                d={`M 50 47 L ${item.x} ${item.y}`}
                pathLength="100"
                className="skills-signal"
                data-active={
                  category === index ||
                  category === -1
                }
              />
            </g>
          ))}
        </svg>

        <div className="skills-core">
          <FaCode aria-hidden="true" />

          <small>
            {bn ? "আমার স্ট্যাক" : "MY STACK"}
          </small>
        </div>

        {categories.map((item, index) => {
          const Icon = item.icon;

          return (
            <button
              type="button"
              key={item.name}
              className="skills-node"
              data-active={category === index}
              aria-pressed={category === index}

              style={{
                left: `${item.x}%`,
                top: `${item.y}%`,
              }}

              onClick={() =>
                changeCategory(index)
              }
            >
              <Icon aria-hidden="true" />

              <span>
                {bn ? item.shortBn : item.short}
              </span>

              <small>
                {format(item.skills.length)}
              </small>
            </button>
          );
        })}
      </div>

      {/* CATEGORY HEADER */}

      <div className="skills-category-header">
        <div>
          <h3>
            {category === -1
              ? bn
                ? "সকল প্রযুক্তি"
                : "All Technologies"
              : bn
                ? categories[category].bn
                : categories[category].name}
          </h3>

          <p>
            {format(skills.length)}{" "}
            {bn ? "প্রযুক্তি" : "Technologies"}
          </p>
        </div>

        <button
          type="button"
          className="skills-view-all"
          aria-pressed={category === -1}
          onClick={() => changeCategory(-1)}
        >
          {bn ? "সব দেখুন" : "View all"}
          {" "}
          {format(allSkills.length)}
        </button>
      </div>

      {/* TECHNOLOGY ITEMS */}

      {inView && (
        <div
          key={category}
          className="skills-grid"
        >
          {skills.map((skill, index) => (
            <SkillItem
              key={skill[0]}
              skill={skill}
              index={index}
              selected={
                selected?.[0] === skill[0]
              }
              related={isRelated(skill)}
              onHover={setHovered}

              onSelect={() => {
                setSelected(skill);
              }}
            />
          ))}
        </div>
      )}

      {/* TECHNOLOGY DETAILS */}

      <div
        className="skills-details"
        aria-live="polite"
      >
        <DetailIcon
          className="skills-detail-icon"
          aria-hidden="true"
        />

        <div>
          <h4>
            {currentSkill
              ? currentSkill[0]
              : bn
                ? "প্রযুক্তিগুলো দেখুন"
                : "Explore my technologies"}
          </h4>

          <p>
            {currentSkill
              ? currentSkill[bn ? 4 : 3]
              : bn
                ? "বিস্তারিত জানতে কোনো প্রযুক্তির ওপর মাউস রাখুন অথবা ক্লিক করুন।"
                : "Hover or select a technology to explore its purpose."}
          </p>
        </div>
      </div>

    </section>
  );
}
