"use client";

import { useEffect, useState, useRef } from "react";
import { motion, useReducedMotion, useInView } from "motion/react";
import { ArrowDownRight, Pause, Play } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import HeroBackground from "./hero-background";
import "./hero.css";
import LanguageSwitcher from "./language-switcher";
import ThemeToggle from "./theme-toggle";

// Edit these numbers after checking your real projects and toolkit.
const profile = { startYear: 2026, projects: 6, technologies: 35, learningYears: 1 };
const ease = [0.22, 1, 0.36, 1] as const;


function Counter({
    value,
    digits,
    delay,
    locale,
    suffix = "",
}: {
    value: number;
    digits: number;
    delay: number;
    locale: string;
    suffix?: string;
}) {
    const ref = useRef<HTMLSpanElement>(null);

    const isInView = useInView(ref, {
        once: true,
        amount: 0.6,
    });

    const reduced = useReducedMotion();

    const [count, setCount] = useState(0);

    useEffect(() => {
        if (!isInView || reduced) return;

        let frame = 0;

        const duration = 2000;
        const begin = performance.now() + delay;

        function tick(now: number) {
            const progress = Math.min(
                1,
                Math.max(0, (now - begin) / duration)
            );

            const eased =
                1 - Math.pow(1 - progress, 3);

            setCount(Math.floor(value * eased));

            if (progress < 1) {
                frame = requestAnimationFrame(tick);
            }
        }

        frame = requestAnimationFrame(tick);

        return () => cancelAnimationFrame(frame);
    }, [isInView, value, delay, reduced]);

    const format = (n: number) =>
        new Intl.NumberFormat(
            locale === "bn" ? "bn-BD" : "en",
            {
                minimumIntegerDigits: digits,
                useGrouping: false,
            }
        ).format(n) + suffix;

    return (
        <>
            <span className="portfolio-hero-sr">
                {format(value)}
            </span>

            <span ref={ref} aria-hidden="true">
                {format(reduced ? value : count)}
            </span>
        </>
    );
}


export default function Hero() {
    const t = useTranslations("Hero");
    const locale = useLocale();
    const reduced = useReducedMotion();
    const [paused, setPaused] = useState(false);
    const stats = [
        { key: "started", value: profile.startYear, digits: 4 },
        { key: "projects", value: profile.projects, digits: 2 },
        { key: "technologies", value: profile.technologies, digits: 2, suffix: "+" },
        { key: "learning", value: profile.learningYears, digits: 2 },
    ] as const;
    function reveal(delay = 0) {
        return { initial: reduced ? false as const : { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, transition: { duration: reduced ? 0 : .65, delay: reduced ? 0 : delay, ease } };
    }
    return (
        <>

            <div className="hero-header-actions">
                <LanguageSwitcher />
                <ThemeToggle />
            </div>
            <section className="portfolio-hero" aria-labelledby="portfolio-hero-title" data-paused={paused}>
                <HeroBackground mode="sphere" />
                <div className="portfolio-hero-inner">
                    <motion.div className="portfolio-hero-top" {...reveal()}>
                       
                        <div className="portfolio-hero-top-actions">
                           
                        </div>
                    </motion.div>
                    <div className="portfolio-hero-main">
                        <motion.p className="portfolio-hero-eyebrow" {...reveal(.12)}>{t("eyebrow")}</motion.p>
                        <h1 id="portfolio-hero-title" className="portfolio-hero-heading">
                            {(["think", "build",] as const).map((word, index) => (
                                <span key={word} className="portfolio-hero-mask">
                                    <motion.span className={index === 2 ? "portfolio-hero-accent" : undefined} initial={reduced ? false : { y: "110%" }} animate={{ y: 0 }} transition={{ duration: reduced ? 0 : .85, delay: reduced ? 0 : index * .13, ease }}>{t(word)}</motion.span>
                                </span>
                            ))}
                        </h1>
                        <motion.div className="portfolio-hero-intro" {...reveal(.42)}>
                         <span>—</span> {t("role")}
                            <p className="portfolio-hero-description">{t("description")}</p>
                        </motion.div>
                    </div>
                    <div className="portfolio-hero-stats">
                        {stats.map((stat, i) => (
                            <motion.div key={stat.key} className="portfolio-hero-stat" {...reveal(.35 + i * .11)} whileHover={reduced ? undefined : { y: -4 }}>
                                <div className="portfolio-hero-number"><Counter value={stat.value} digits={stat.digits} delay={400 + i * 130} locale={locale} suffix={"suffix" in stat ? stat.suffix : ""} /></div>
                                <p>{t(stat.key)}</p>
                            </motion.div>
                        ))}
                    </div>
                    <motion.div className="portfolio-hero-footer" {...reveal(.65)}>
                    </motion.div>
                </div>
            </section>
        </>
    );
}
