
"use client";

import { useRef } from "react";
import type { CSSProperties } from "react";
import Image from "next/image";
import { ArrowUpRight, CodeXml } from "lucide-react";
import { useTranslations } from "next-intl";

import {
    motion,
    useScroll,
    useTransform,
    useSpring,
    useReducedMotion,
} from "motion/react";

type Project = {
    id: string;
    image: string;
    technologies: string[];
    live: string;
    github: string;
};

// ====================================
// PROJECT DATA
// ====================================

const projects: Project[] = [
    {
        id: "ecommerce",
        image: "/projects/project-1.webp",
        technologies: [],
        live: "",
        github: "",
    },
    {
        id: "management",
        image: "/projects/project-2.webp",
        technologies: [],
        live: "",
        github: "",
    },
    {
        id: "education",
        image: "/projects/project-3.webp",
        technologies: [],
        live: "",
        github: "",
    },
    {
        id: "service",
        image: "/projects/project-4.webp",
        technologies: [],
        live: "",
        github: "",
    },
    {
        id: "project5",
        image: "",
        technologies: [],
        live: "",
        github: "",
    },
    {
        id: "project6",
        image: "",
        technologies: [],
        live: "",
        github: "",
    },
];

// ====================================
// PROJECT CARD
// ====================================

function ProjectCard({
    project,
    index,
}: {
    project: Project;
    index: number;
}) {
    const t = useTranslations("Projects");

    const markerRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();

    const { scrollYProgress } = useScroll({
        target: markerRef,
        offset: ["start 90%", "start 30%"],
    });

    const targetScale = useTransform(
        scrollYProgress,
        [0, 1],
        [1, 0.95]
    );

    const scale = useSpring(targetScale, {
        stiffness: 120,
        damping: 26,
        mass: 0.5,
    });

    const isLast = index === projects.length - 1;

    return (
        <>
            <div
                className="project-stack-item"
                style={
                    {
                        "--stack-top": `${24 + index * 22}px`,
                        zIndex: index + 1,
                    } as CSSProperties
                }
            >
                <motion.div
                    className="project-motion-layer"
                    style={{
                        scale: reduceMotion || isLast ? 1 : scale,
                        transformOrigin: "top center",
                    }}
                >
                    <article className="project-card group">

                        {/* Animated Border */}

                        <svg
                            className="project-border"
                            aria-hidden="true"
                        >
                            <rect
                                width="100%"
                                height="100%"
                                rx="8"
                                pathLength="100"
                            />
                        </svg>

                        {/* Project Header */}

                        <div className="project-header">
                            <div className="project-label">

                                <span className="project-number">
                                    {String(index + 1).padStart(2, "0")}
                                </span>

                                <span className="project-label-line" />

                                <span>{t("label")}</span>

                            </div>

                            <span className="project-count">
                                {String(index + 1).padStart(2, "0")}
                                {" / "}
                                {String(projects.length).padStart(2, "0")}
                            </span>
                        </div>

                        {/* Project Image */}

                        <div className="project-media">

                            {project.image ? (
                                <Image
                                    src={project.image}
                                    alt={t(`${project.id}.title`)}
                                    width={1600}
                                    height={900}
                                    sizes="(max-width: 1024px) 100vw, 700px"
                                    className="project-image"
                                />
                            ) : (
                                <div className="project-placeholder">
                                    <CodeXml
                                        size={32}
                                        strokeWidth={1}
                                    />

                                    <span>
                                        {t("previewPending")}
                                    </span>
                                </div>
                            )}

                        </div>

                        {/* Project Information */}

                        <div className="project-content">

                            <h3 className="project-title">
                                {t(`${project.id}.title`)}
                            </h3>

                            <p className="project-description">
                                {t(`${project.id}.description`)}
                            </p>

                            {/* Technologies */}

                            {project.technologies.length > 0 && (
                                <ul className="project-technologies">

                                    {project.technologies.map((tech) => (
                                        <li key={tech}>
                                            {tech}
                                        </li>
                                    ))}

                                </ul>
                            )}

                            {/* Project Footer */}

                            {(project.live || project.github) && (
                                <div className="project-footer">

                                    {project.live && (
                                        <a
                                            href={project.live}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link"
                                        >
                                            {t("live")}

                                            <ArrowUpRight size={16} />
                                        </a>
                                    )}

                                    {project.github && (
                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="project-link"
                                        >
                                            <CodeXml size={16} />

                                            {t("source")}
                                        </a>
                                    )}

                                </div>
                            )}

                        </div>

                    </article>
                </motion.div>
            </div>

            {/* Scroll Animation Target */}

            <div
                ref={markerRef}
                className="project-scroll-marker"
                aria-hidden="true"
            />
        </>
    );
}

// ====================================
// MAIN PROJECTS SECTION
// ====================================

export default function Projects() {
    return (
        <div className="project-stack">

            {projects.map((project, index) => (
                <ProjectCard
                    key={project.id}
                    project={project}
                    index={index}
                />
            ))}

        </div>
    );
}
