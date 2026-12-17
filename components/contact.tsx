"use client";

import { useEffect, useId, useState } from "react";
import type { ReactNode, PointerEvent } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  AnimatePresence, motion, useMotionValue, useSpring, useReducedMotion,
} from "motion/react";
import {
  ArrowUpRight, Mail, Copy, Check, Clock, MapPin, FileText, Download,
  QrCode, ChevronDown, CalendarDays, Share2, X, Maximize2, Link2,
} from "lucide-react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa6";
import { QRCodeSVG } from "qrcode.react";
import * as Dialog from "@radix-ui/react-dialog";
import * as Tooltip from "@radix-ui/react-tooltip";
import * as Popover from "@radix-ui/react-popover";
import { Toaster, toast } from "sonner";
import { useTheme } from "next-themes";
import "./contact.css";

// Fill in your public information here. Empty links are not clickable.
const contact = {
  email: "arafatsabbir.it@gmail.com",
  github: "https://github.com/arafat-sabbir",
  linkedin: "https://www.linkedin.com/in/arafat-sabbir-70301241a?utm_source=share_via&utm_content=profile&utm_medium=member_android",
  whatsapp: "01615368485", 
  resume: "/arafat%20sabbiradobe.pdf",
  siteUrl: "", 
  meeting15: "https://cal.com/arafat-sabbir-tnpzov/15min", 
  meeting30: "https://cal.com/arafat-sabbir-tnpzov/30min",
  available: true,
  emailPage: "/contact",
};

function Tip({ label, children }: { label: string; children: ReactNode }) {
  return (
    <Tooltip.Root>
      <Tooltip.Trigger asChild>{children}</Tooltip.Trigger>
      <Tooltip.Portal>
        <Tooltip.Content className="pc-tooltip" sideOffset={8}>
          {label}<Tooltip.Arrow className="pc-tooltip-arrow" />
        </Tooltip.Content>
      </Tooltip.Portal>
    </Tooltip.Root>
  );
}

function IconButton({ label, children, onClick }: {
  label: string; children: ReactNode; onClick: () => void;
}) {
  return (
    <Tip label={label}>
      <button type="button" aria-label={label} className="pc-icon-button" onClick={onClick}>
        {children}
      </button>
    </Tip>
  );
}

function ContactRow({ icon, title, description, index, href, external, onClick,
  resumeTrigger, expanded, controls, action, unavailableLabel, children,
}: {
  icon: ReactNode; title: string; description: string; index: number;
  href?: string; external?: boolean; onClick?: () => void; resumeTrigger?: boolean;
  expanded?: boolean; controls?: string; action?: ReactNode;
  unavailableLabel: string; children?: ReactNode;
}) {
  const reduced = useReducedMotion();
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 300, damping: 28, mass: 0.45 });
  const y = useSpring(my, { stiffness: 300, damping: 28, mass: 0.45 });
  const enabled = Boolean(href || onClick || resumeTrigger);

  function move(event: PointerEvent<HTMLDivElement>) {
    if (reduced || event.pointerType !== "mouse") return;
    const rect = event.currentTarget.getBoundingClientRect();
    mx.set(((event.clientX - rect.left) / rect.width - 0.5) * 10);
    my.set(((event.clientY - rect.top) / rect.height - 0.5) * 8);
  }

  const content = (
    <>
      <span className="pc-row-icon" aria-hidden="true">{icon}</span>
      <span className="pc-row-text">
        <span className="pc-row-title">{title}</span>
        <span className="pc-row-description">{description}</span>
      </span>
      {enabled ? (
        <motion.span className="pc-magnetic" style={reduced ? undefined : { x, y }} aria-hidden="true">
          <span className="pc-rolling-arrow">
            <ArrowUpRight size={19} />
            <ArrowUpRight size={19} />
          </span>
        </motion.span>
      ) : <span className="pc-unavailable">{unavailableLabel}</span>}
    </>
  );

  const main = href ? (
    <a className="pc-row-main" href={href} target={external ? "_blank" : undefined}
      rel={external ? "noopener noreferrer" : undefined}>{content}</a>
  ) : resumeTrigger ? (
    <Dialog.Trigger asChild><button type="button" className="pc-row-main">{content}</button></Dialog.Trigger>
  ) : onClick ? (
    <button type="button" className="pc-row-main" onClick={onClick}
      aria-expanded={expanded} aria-controls={controls}>{content}</button>
  ) : <div className="pc-row-main">{content}</div>;

  return (
    <motion.div className="pc-row-wrap" layout={reduced ? false : "position"}
      initial={reduced ? false : { opacity: 0, y: 16, filter: "blur(4px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: reduced ? 0 : 0.45, delay: reduced ? 0 : index * 0.045 }}>
      <motion.div className="pc-row" data-enabled={enabled}
        whileHover={enabled && !reduced ? { y: -3 } : undefined}
        transition={{ type: "spring", stiffness: 380, damping: 30 }}
        onPointerMove={move} onPointerLeave={() => { mx.set(0); my.set(0); }}>
        <svg className="pc-drawing" aria-hidden="true">
          <rect width="100%" height="100%" rx="8" pathLength="100" />
        </svg>
        {enabled && !resumeTrigger ? <Tip label={description}>{main}</Tip> : main}
        {action}
      </motion.div>
      {children}
      <motion.div className="pc-divider" initial={reduced ? false : { scaleX: 0 }}
        whileInView={{ scaleX: 1 }} viewport={{ once: true }}
        transition={{ duration: reduced ? 0 : 0.4, delay: reduced ? 0 : index * 0.045 }} />
    </motion.div>
  );
}

function Expand({ open, id, children }: { open: boolean; id: string; children: ReactNode }) {
  const reduced = useReducedMotion();
  return (
    <div id={id}>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div className="pc-expand" key="panel"
            initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={reduced ? { duration: 0 } : {
              height: { type: "spring", stiffness: 260, damping: 32 }, opacity: { duration: 0.2 },
            }}>
            <div className="pc-expand-inner">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function Contact() {
  const t = useTranslations("Contact");
  const locale = useLocale();
  const reduced = useReducedMotion();
  const { resolvedTheme } = useTheme();
  const qrId = useId();
  const meetingId = useId();
  const [now, setNow] = useState<Date | null>(null);
  const [qrOpen, setQrOpen] = useState(false);
  const [meetingOpen, setMeetingOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const [resumeOpen, setResumeOpen] = useState(false);
  const [full, setFull] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [url, setUrl] = useState("");

  useEffect(() => {
    const tick = () => setNow(new Date());
    // A zero-delay timer avoids synchronous state changes in the effect.
    const first = window.setTimeout(tick, 0);
    const interval = window.setInterval(tick, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(interval); };
  }, []);

  useEffect(() => {
    if (!copied) return;
    const timer = window.setTimeout(() => setCopied(false), 2200);
    return () => window.clearTimeout(timer);
  }, [copied]);

  function publicUrl() {
    const value = new URL(contact.siteUrl || window.location.href);
    value.hash = "";
    value.search = "";
    return value.toString();
  }

  async function copy(value: string, email = false) {
    try {
      await navigator.clipboard.writeText(value);
      if (email) setCopied(true);
      toast.success(t(email ? "emailCopied" : "linkCopied"));
      return true;
    } catch {
      toast.error(t("copyFailed"));
      return false;
    }
  }

  function toggleQR() {
    if (!qrOpen) setUrl(publicUrl());
    setQrOpen(!qrOpen);
  }

  async function nativeShare() {
    const link = publicUrl();
    if (navigator.share) {
      try {
        await navigator.share({ title: t("shareTitle"), url: link });
        setShareOpen(false);
        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") return;
      }
    }
    if (await copy(link)) setShareOpen(false);
  }

  const localTime = now ? new Intl.DateTimeFormat(locale === "bn" ? "bn-BD" : "en-GB", {
    timeZone: "Asia/Dhaka", hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: true,
  }).format(now) : "--:--:--";
  const emailHref = contact.emailPage || (contact.email ? `mailto:${contact.email}` : undefined);
  const phone = contact.whatsapp.replace(/\D/g, "");
  const missing = t("notConfigured");

  return (
    <Tooltip.Provider delayDuration={200} skipDelayDuration={100}>
      <Dialog.Root open={resumeOpen} onOpenChange={(open) => { setResumeOpen(open); if (!open) setFull(false); }}>
        <div className="pc-contact">
          <motion.div className="pc-eyebrow" initial={reduced ? false : { opacity: 0 }}
            whileInView={{ opacity: 1 }} viewport={{ once: true }}>
            <motion.span initial={reduced ? false : { scaleX: 0 }} whileInView={{ scaleX: 1 }}
              viewport={{ once: true }} transition={{ duration: reduced ? 0 : 0.6 }} />
            {t("eyebrow")}
          </motion.div>
          
          <motion.p className="pc-description" initial={reduced ? false : { opacity: 0, y: 8 }}
            whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
            transition={{ duration: reduced ? 0 : 0.45 }}>{t("description")}</motion.p>

          <div className="pc-directory">
            <ContactRow index={0} icon={<Mail size={23} />} title={t("email")}
              description={contact.email || t("emailDesc")} href={emailHref} unavailableLabel={missing}
              action={contact.email ? (
                <IconButton label={copied ? t("emailCopied") : t("copyEmail")} onClick={() => void copy(contact.email, true)}>
                  <AnimatePresence initial={false} mode="wait">
                    <motion.span key={copied ? "check" : "copy"} className="pc-copy-icon"
                      initial={{ opacity: 0, scale: reduced ? 1 : 0.7 }} animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: reduced ? 1 : 0.7 }} transition={{ duration: reduced ? 0 : 0.1 }}>
                      {copied ? <Check size={18} /> : <Copy size={18} />}
                    </motion.span>
                  </AnimatePresence>
                </IconButton>
              ) : undefined} />
            <ContactRow index={1} icon={<FaGithub size={23} />} title="GitHub" description={t("githubDesc")}
              href={contact.github} external unavailableLabel={missing} />
            <ContactRow index={2} icon={<FaLinkedin size={23} />} title="LinkedIn" description={t("linkedinDesc")}
              href={contact.linkedin} external unavailableLabel={missing} />
            <ContactRow index={3} icon={<FaWhatsapp size={24} />} title="WhatsApp" description={t("whatsappDesc")}
              href={phone ? `https://wa.me/${phone}` : undefined} external unavailableLabel={missing} />
            <ContactRow index={4} icon={<FileText size={23} />} title={t("resume")} description={t("resumeDesc")}
              resumeTrigger={Boolean(contact.resume)} unavailableLabel={missing}
              action={contact.resume ? (
                <Tip label={t("download")}><a className="pc-icon-button" href={contact.resume} download aria-label={t("download")}>
                  <Download size={18} />
                </a></Tip>
              ) : undefined} />
            <ContactRow index={5} icon={<CalendarDays size={23} />} title={t("meeting")} description={t("meetingDesc")}
              onClick={() => setMeetingOpen(!meetingOpen)} expanded={meetingOpen} controls={meetingId} unavailableLabel={missing}>
              <Expand id={meetingId} open={meetingOpen}>
                <div className="pc-meeting-grid">
                  {[{ url: contact.meeting15, name: t("minutes15"), desc: t("minutes15Desc") },
                    { url: contact.meeting30, name: t("minutes30"), desc: t("minutes30Desc") }].map((event) => (
                    event.url ? <a className="pc-meeting-option" key={event.name} href={event.url} target="_blank" rel="noopener noreferrer">
                      <Clock size={18} /><strong>{event.name}</strong><span>{event.desc}</span><ArrowUpRight size={16} />
                    </a> : <div className="pc-meeting-option" key={event.name}>
                      <Clock size={18} /><strong>{event.name}</strong><span>{event.desc}</span><small>{missing}</small>
                    </div>
                  ))}
                </div>
                <p className="pc-small">{t("meetingTimezone")}</p>
              </Expand>
            </ContactRow>
          </div>

          <motion.div layout={reduced ? false : "position"} className="pc-meta">
            <div className="pc-availability">
              <span className={contact.available ? "pc-dot pc-dot-active" : "pc-dot"} aria-hidden="true" />
              {t(contact.available ? "availability" : "unavailable")}
            </div>
            <div><MapPin size={17} /><span>{t("location")}</span></div>
            <div><Clock size={17} /><span>{t("localTime")}:</span><time className="pc-clock">{localTime}</time><span>UTC+6</span></div>
          </motion.div>

          <motion.div layout={reduced ? false : "position"} className="pc-tools">
            <button type="button" className="pc-tool" onClick={toggleQR} aria-expanded={qrOpen} aria-controls={qrId}>
              <QrCode size={19} />{t("qr")}
              <motion.span className="pc-copy-icon" animate={{ rotate: reduced ? 0 : qrOpen ? 180 : 0 }} transition={{ duration: 0.2 }}><ChevronDown size={15} /></motion.span>
            </button>
            <Popover.Root open={shareOpen} onOpenChange={setShareOpen}>
              <Popover.Trigger asChild><button type="button" className="pc-tool"><Share2 size={18} />{t("share")}</button></Popover.Trigger>
              <Popover.Portal>
                <Popover.Content className="pc-popover" sideOffset={8} align="start" collisionPadding={12}>
                  <p>{t("share")}</p>
                  <button type="button" className="pc-tool" onClick={() => void nativeShare()}><Share2 size={17} />{t("shareNative")}</button>
                  <button type="button" className="pc-tool" onClick={async () => { if (await copy(publicUrl())) setShareOpen(false); }}><Link2 size={17} />{t("copyLink")}</button>
                  <Popover.Close className="pc-icon-button pc-popover-close" aria-label={t("close")}><X size={17} /></Popover.Close>
                </Popover.Content>
              </Popover.Portal>
            </Popover.Root>
          </motion.div>
          <Expand id={qrId} open={qrOpen}>
            {url && <div className="pc-qr">
              <QRCodeSVG value={url} size={156} level="M" marginSize={4} bgColor="#FFFFFF" fgColor="#181C19" />
              <p>{t("qrDesc")}</p>
              {!contact.siteUrl && /^(localhost|127\.0\.0\.1|\[::1\])$/.test(new URL(url).hostname) && <small>{t("localQrWarning")}</small>}
            </div>}
          </Expand>
        </div>

        {contact.resume && (
          <Dialog.Portal>
            <Dialog.Overlay className="pc-overlay" />
            <Dialog.Content className={`pc-dialog${full ? " pc-dialog-full" : ""}`}>
              <div className="pc-dialog-header">
                <Dialog.Title className="pc-dialog-title"><FileText size={19} />{t("resume")}</Dialog.Title>
                <div className="pc-dialog-actions">
                  <Tip label={t("download")}><a href={contact.resume} download className="pc-icon-button" aria-label={t("download")}><Download size={19} /></a></Tip>
                  <IconButton label={t(full ? "restore" : "fullscreen")} onClick={() => setFull(!full)}><Maximize2 size={19} /></IconButton>
                  <Dialog.Close asChild><button type="button" className="pc-icon-button" aria-label={t("close")}><X size={20} /></button></Dialog.Close>
                </div>
              </div>
              <Dialog.Description className="pc-dialog-description">{t("resumeDesc")}</Dialog.Description>
              {resumeOpen && <iframe className="pc-pdf" title={t("resume")} src={contact.resume} tabIndex={-1} />}
              <a className="pc-pdf-fallback" href={contact.resume} target="_blank" rel="noopener noreferrer">{t("openPdf")} <ArrowUpRight size={15} /></a>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </Dialog.Root>
      <Toaster position="bottom-right" theme={resolvedTheme === "dark" ? "dark" : "light"} />
    </Tooltip.Provider>
  );
}
