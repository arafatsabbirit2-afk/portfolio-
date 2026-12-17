
import { useTranslations } from "next-intl";
import About from "@/components/about";
import Experience from "@/components/experience";
import Projects from "@/components/projects";
import Contact from "@/components/contact";
import Hero from "@/components/hero";
import Skills from "@/components/skills";
import ScrollSpy from "@/components/scroll-spy";
import Footer from "@/components/footer";
import ProfileAvatar from "@/components/profile-avatar";

export default function Home() {
  const t = useTranslations("Navigation");
  const home = useTranslations("Home");

  const sections = [
    "about",
    "skills",
    "experience",
    "projects",
    "contact",
  ] as const;

  return (
    <>

      <Hero />
      <main className="mx-auto max-w-[1200px] px-6 lg:px-12">



        <div className="grid grid-cols-1 gap-16 lg:grid-cols-[2fr_3fr]">



          <aside className="lg:sticky lg:top-16 lg:self-start">

            
            <ProfileAvatar />

            <h2 className="mt-4 text-4xl font-medium">
              Software Developer
            </h2>

            <p className="mt-4 max-w-sm leading-relaxed text-muted">
              {home("description")}
            </p>

            <ScrollSpy />

          </aside>



          {/* Right Content */}
          <div className="min-w-0 space-y-24 pb-24">
            {sections.map((section) => (
              <section
                key={section}
                id={section}
                className="min-h-[240px] scroll-mt-16"
              >
                <h2 className="mb-6 text-2xl font-semibold">
                  {t(section)}
                </h2>

                {section === "about" && <About />}
                {section === "skills" && <Skills />}
                {section === "experience" && <Experience />}
                {section === "projects" && <Projects />}
                {section === "contact" && <Contact />}
              </section>
            ))}
          </div>


        </div>
      </main>

      <Footer />
    </>
  );
}
