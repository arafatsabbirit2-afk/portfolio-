
"use client";

import { Globe } from "lucide-react";
import { useLocale } from "next-intl";
import { useRouter } from "next/navigation";

export default function LanguageSwitcher() {
  const locale = useLocale();
  const router = useRouter();

  function changeLanguage() {
    const nextLocale = locale === "en" ? "bn" : "en";

    document.cookie = `NEXT_LOCALE=${nextLocale}; path=/; max-age=31536000; SameSite=Lax`;

    router.refresh();
  }

  return (
    <button
      type="button"
      onClick={changeLanguage}
      aria-label={locale === "en"
        ? "Switch to Bengali"
        : "Switch to English"}
      className="language-switcher"
    >
      <Globe size={18} />

      <span>{locale === "en" ? "EN" : "BN"}</span>
    </button>
  );
}
