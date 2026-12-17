
import { useTranslations } from "next-intl";
import RevealParagraph from "./reveal-paragraph";

export default function About() {
  const t = useTranslations("About");

  const paragraphs = [
    "paragraph1",
    "paragraph2",
    "paragraph3",
    "paragraph4",
    "paragraph5",
  ] as const;

  return (
    <div className="space-y-5 text-xl md:text-2xl leading-[1.65] text-muted">
      {paragraphs.map((paragraph) => (
        <RevealParagraph key={paragraph}>
          {t(paragraph)}
        </RevealParagraph>
      ))}
    </div>
  );
}
