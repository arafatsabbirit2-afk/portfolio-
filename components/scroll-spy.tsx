
"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

const sections = [
  "about",
  "skills",
  "experience",
  "projects",
  "contact",
] as const;

export default function ScrollSpy() {
  const t = useTranslations("Navigation");

  const [active, setActive] = useState("");

  useEffect(() => {
    let frame = 0;

    function handleScroll() {
      const scrollPoint = window.innerHeight * 0.3;

      let current = "";

      for (const section of sections) {
        const element = document.getElementById(section);

        if (
          element &&
          element.getBoundingClientRect().top <= scrollPoint
        ) {
          current = section;
        }
      }

      // Activate contact at the bottom of the page
      if (
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 10
      ) {
        current = "contact";
      }

      setActive(current);
    }

    function onScroll() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(handleScroll);
    }

    window.addEventListener("scroll", onScroll, {
      passive: true,
    });

    window.addEventListener("resize", onScroll);

    handleScroll();

    return () => {
      cancelAnimationFrame(frame);

      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <nav className="mt-12 hidden lg:block">
      <ul className="space-y-5">

        {sections.map((section) => {
          const isActive = active === section;

          return (
            <li key={section}>
              <a
                href={`#${section}`}
                aria-current={
                  isActive ? "location" : undefined
                }
                className={`
                  group flex items-center gap-4
                  text-sm font-medium uppercase
                  tracking-wider transition-colors
                  duration-300 hover:text-accent-text

                  ${
                    isActive
                      ? "text-accent-text"
                      : "text-muted"
                  }
                `}
              >
                <span
                  className={`
                    h-px transition-all duration-300
                    group-hover:w-12
                    group-hover:bg-primary

                    ${
                      isActive
                        ? "w-12 bg-primary"
                        : "w-6 bg-current"
                    }
                  `}
                />

                {t(section)}
              </a>
            </li>
          );
        })}

      </ul>
    </nav>
  );
}
