
"use client";

import Image from "next/image";
import {
  motion,
  useReducedMotion,
} from "motion/react";

export default function ProfileAvatar() {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className="group relative mb-10 mt-5 w-48 h-48"
      initial={{ opacity: 0, scale: 0.85 }}
      animate={
        reduced
          ? { opacity: 1, scale: 1 }
          : {
              opacity: 1,
              scale: 1,
              y: [0, -7, 0],
            }
      }
      transition={{
        opacity: { duration: 0.8 },
        scale: { duration: 0.8 },
        y: {
          duration: 4,
          repeat: Infinity,
          ease: "easeInOut",
        },
      }}
      whileHover={
        reduced
          ? undefined
          : {
              scale: 1.05,
              rotateY: 8,
              rotateX: -5,
            }
      }
      style={{ perspective: 900 }}
    >

      {/* Soft Glow */}

      <div className="
        absolute -inset-5
        rounded-full
        bg-primary/15
        blur-2xl
        opacity-40
        transition-opacity duration-500
        group-hover:opacity-100
      " />

      {/* Outer Orbit */}

      <motion.div
        className="
          absolute -inset-5
          rounded-full
          border border-dashed
          border-primary/40
        "
        animate={
          reduced ? undefined : { rotate: 360 }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Inner Animated Ring */}

      <motion.div
        className="
          absolute -inset-2
          rounded-full
          border-2
          border-primary/60
          border-t-transparent
          border-b-transparent
        "
        animate={
          reduced ? undefined : { rotate: -360 }
        }
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "linear",
        }}
      />

      {/* Orbit Particle */}

      <motion.span
        className="
          absolute -top-3 left-1/2
          z-20 h-3 w-3
          rounded-full
          bg-primary
          shadow-[0_0_12px_rgba(40,120,61,0.6)]
        "
        animate={
          reduced ? undefined : { rotate: 360 }
        }
        transition={{
          duration: 24,
          repeat: Infinity,
          ease: "linear",
        }}
        style={{ transformOrigin: "0px 108px" }}
      />

      {/* Profile Image */}

      <div className="
        relative z-10
        h-full w-full
        overflow-hidden
        rounded-full
        border-[3px]
        border-primary/70
        bg-primary/10
        shadow-xl
        transition-shadow duration-500
        group-hover:shadow-[0_0_35px_rgba(40,120,61,0.35)]
      ">
        <Image
          src="/images/profile-new.webp"
          alt="Profile Photo"
          fill
          priority
          sizes="192px"
          className="
            object-cover
            transition-transform duration-700
            group-hover:scale-110
          "
        />
      </div>

    </motion.div>
  );
}
