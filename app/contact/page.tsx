
"use client";

import Link from "next/link";
import { useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { useTranslations } from "next-intl";

import {
  motion,
  AnimatePresence,
  useReducedMotion,
} from "motion/react";

import {
  ArrowLeft,
  Send,
  LoaderCircle,
  CheckCircle,
  CircleAlert,
  ShieldCheck,
} from "lucide-react";

import ThemeToggle from "../../components/theme-toggle";
import LanguageSwitcher from "../../components/language-switcher";

type FormValues = {
  name: string;
  email: string;
  subject: string;
  message: string;
  website: string;
};

export default function ContactPage() {
  const t = useTranslations("ContactPage");
  const reducedMotion = useReducedMotion();

  const [status, setStatus] = useState<
    "idle" | "success" | "error"
  >("idle");

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      email: "",
      subject: "",
      message: "",
      website: "",
    },
  });

  const message =
    useWatch({ control, name: "message" }) || "";

  async function onSubmit(data: FormValues) {
    setStatus("idle");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",

        headers: {
          "Content-Type": "application/json",
        },

        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error("Email failed");
      }

      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  const fields = [
    {
      name: "name",
      type: "text",
      number: "01",
      min: 2,
      max: 100,
      autoComplete: "name",
    },
    {
      name: "email",
      type: "email",
      number: "02",
      min: 3,
      max: 254,
      autoComplete: "email",
    },
    {
      name: "subject",
      type: "text",
      number: "03",
      min: 3,
      max: 150,
      autoComplete: "off",
    },
  ] as const;

  return (
    <main className="email-page">

      {/* Header */}

      <header className="email-page-header">

        <Link href="/" className="email-back-link">
          <ArrowLeft size={18} />
          {t("back")}
        </Link>

        <div className="flex items-center gap-2">
          <LanguageSwitcher />
          <ThemeToggle />
        </div>

      </header>

      <div className="email-page-container">

        {/* Cinematic Introduction */}

        <motion.div
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 18 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <div className="email-eyebrow">
            <span />
            {t("eyebrow")}
          </div>
        </motion.div>

        <div className="overflow-hidden">

          <motion.h1
            className="email-page-title"
            initial={
              reducedMotion
                ? false
                : { y: "110%" }
            }
            animate={{ y: 0 }}
            transition={{
              duration: 0.75,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {t("title")}
            <span>.</span>
          </motion.h1>

        </div>

        <motion.p
          className="email-page-description"
          initial={
            reducedMotion
              ? false
              : { opacity: 0, y: 12 }
          }
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          {t("description")}
        </motion.p>

        {/* Contact Form */}

        <form
          className="email-form"
          onSubmit={handleSubmit(onSubmit)}
          noValidate
        >

          {fields.map((field, index) => (
            <motion.div
              key={field.name}
              className="email-field"
              initial={
                reducedMotion
                  ? false
                  : { opacity: 0, y: 20 }
              }
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.45,
                delay: reducedMotion
                  ? 0
                  : index * 0.08,
              }}
            >

              <label htmlFor={field.name}>
                <span>{field.number}</span>
                {t(field.name)}
              </label>

              <div className="email-input-wrapper">

                <input
                  id={field.name}
                  type={field.type}
                  autoComplete={field.autoComplete}
                  placeholder={
                    t(`${field.name}Placeholder`)
                  }
                  maxLength={field.max}
                  aria-invalid={!!errors[field.name]}
                  aria-describedby={
                    errors[field.name]
                      ? `${field.name}-error`
                      : undefined
                  }
                  {...register(field.name, {
                    required: t("required"),

                    minLength: {
                      value: field.min,
                      message: t("invalid"),
                    },

                    maxLength: {
                      value: field.max,
                      message: t("invalid"),
                    },

                    validate: (value) =>
                      field.name === "email"
                        ? /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
                            value.trim()
                          ) || t("invalidEmail")
                        : value.trim().length >= field.min
                          || t("invalid"),
                  })}
                />

                <span className="email-input-line" />

              </div>

              {errors[field.name] && (
                <p
                  id={`${field.name}-error`}
                  className="email-error"
                >
                  {errors[field.name]?.message}
                </p>
              )}

            </motion.div>
          ))}

          {/* Message Field */}

          <motion.div
            className="email-field"
            initial={
              reducedMotion
                ? false
                : { opacity: 0, y: 20 }
            }
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.45,
              delay: reducedMotion ? 0 : 0.24,
            }}
          >

            <label htmlFor="message">
              <span>04</span>
              {t("message")}
            </label>

            <div className="email-input-wrapper">

              <textarea
                id="message"
                rows={5}
                maxLength={2000}
                placeholder={t("messagePlaceholder")}
                aria-invalid={!!errors.message}
                aria-describedby="message-count message-error"
                {...register("message", {
                  required: t("required"),

                  validate: (value) =>
                    value.trim().length >= 10
                      || t("messageMin"),

                  maxLength: {
                    value: 2000,
                    message: t("invalid"),
                  },
                })}
              />

              <span className="email-input-line" />

            </div>

            <div className="flex justify-between gap-3">

              <p
                id="message-error"
                className="email-error"
              >
                {errors.message?.message}
              </p>

              <span
                id="message-count"
                className="email-counter"
              >
                {message.length} / 2000
              </span>

            </div>
          </motion.div>

          {/* Hidden Spam Trap */}

          <div hidden aria-hidden="true">
            <input
              type="text"
              tabIndex={-1}
              autoComplete="off"
              {...register("website")}
            />
          </div>

          {/* Submit Button */}

          <motion.button
            type="submit"
            disabled={isSubmitting}
            className="email-submit"
            whileHover={
              reducedMotion || isSubmitting
                ? undefined
                : { y: -3 }
            }
            whileTap={
              reducedMotion
                ? undefined
                : { scale: 0.97 }
            }
          >

            {isSubmitting ? (
              <>
                <LoaderCircle
                  size={19}
                  className="animate-spin"
                />
                {t("sending")}
              </>
            ) : (
              <>
                {t("send")}
                <Send size={18} />
              </>
            )}

          </motion.button>

          {/* Success & Error Notification */}

          <div role="status" aria-live="polite">

            <AnimatePresence>

              {status !== "idle" && (
                <motion.div
                  initial={
                    reducedMotion
                      ? false
                      : { opacity: 0, y: 10 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className={`email-feedback ${status}`}
                >

                  {status === "success" ? (
                    <CheckCircle size={22} />
                  ) : (
                    <CircleAlert size={22} />
                  )}

                  <div>
                    <strong>
                      {t(
                        status === "success"
                          ? "successTitle"
                          : "errorTitle"
                      )}
                    </strong>

                    <p>
                      {t(
                        status === "success"
                          ? "successDescription"
                          : "errorDescription"
                      )}
                    </p>
                  </div>

                </motion.div>
              )}

            </AnimatePresence>

          </div>

          {/* Privacy */}

          <div className="email-privacy">
            <ShieldCheck size={17} />
            <p>{t("privacy")}</p>
          </div>

        </form>
      </div>
    </main>
  );
}
