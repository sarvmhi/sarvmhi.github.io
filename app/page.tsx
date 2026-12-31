import type { ReactNode } from "react";
import { CaseStudyLink } from "@/components/case-study/CaseStudyLink";
import { ProjectDeck } from "@/components/ProjectDeck";
import { AboutContent } from "@/components/sections/About";
import { ExperienceContent } from "@/components/sections/Experience";
import { HomeContent } from "@/components/sections/Home";
import { IntroContent } from "@/components/sections/Intro";
import { ResearchContent } from "@/components/sections/Research";
import { moreProjects, projects } from "@/lib/content";

// One Figma frame. It keeps 74px at its top for the fixed header, so jumping to it from the nav
// shows it like its Figma frame. Spacing is the same everywhere: each section's title starts
// 40px below that header space, sits 32px above its content, and every section ends with the
// same bottom padding here, so the gap between any two sections is equal. Section titles are
// 28px on screen everywhere: inside a zoomed section --section-zoom scales the font back up. The side margins sit here; the content inside is laid out at
// its Figma width and then scaled down by --ui-scale to fit them (see globals.css).
function Frame({ children }: { children: ReactNode }) {
  return (
    <div className="px-page pb-10 pt-[74px] md:pb-20">
      <div className="ui-scale mx-auto max-w-[1280px]">{children}</div>
    </div>
  );
}

export default function Page() {
  return (
    <>
      <section id="home" aria-label="Home">
        <Frame>
          <HomeContent />
        </Frame>
      </section>
      {/* "About Me" in the nav: the intro, then Education / Certificates / How I Work */}
      <section id="about" aria-label="About me">
        <Frame>
          <IntroContent />
        </Frame>
        <Frame>
          <AboutContent />
        </Frame>
      </section>
      <section id="experience" aria-label="Experience">
        <Frame>
          <ExperienceContent />
        </Frame>
      </section>
      <section id="projects" aria-label="Projects">
        <Frame>
          <ProjectDeck projects={projects} title="What I’ve done" />
          {/* a second deck right under the first, same layout, its own projects */}
          <ProjectDeck projects={moreProjects} label="More projects" className="mt-24 md:mt-28" />
        </Frame>
      </section>
      <section id="research" aria-label="Research">
        <Frame>
          <ResearchContent />
        </Frame>
      </section>
      <CaseStudyLink />
    </>
  );
}
