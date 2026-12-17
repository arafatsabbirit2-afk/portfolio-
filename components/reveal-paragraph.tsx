
"use client";

import type { ReactNode } from "react";
import {
  motion,
  useReducedMotion,
} from "motion/react";

export default function RevealParagraph({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();

  return (
    <motion.p
      className={className}

      initial={
        reduced
          ? false
          : {
              filter: "blur(10px)",
              opacity: 0.4,
            }
      }

      whileInView={{
        filter: "blur(0px)",
        opacity: 1,
      }}

      viewport={{
        once: true,
        amount: 0.5,
        margin: "0px 0px -15% 0px",
      }}

      transition={{
        duration: reduced ? 0 : 0.9,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {children}
    </motion.p>
  );
}
