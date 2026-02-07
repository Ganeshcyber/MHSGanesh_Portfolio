import Hero from "@/components/sections/Hero";
import WhatIBuild from "@/components/sections/WhatIBuild";
import FeaturedProjects from "@/components/sections/FeaturedProjects";
import Experience from "@/components/sections/Experience";
import Skills from "@/components/sections/Skills";
import Achievements from "@/components/sections/Achievements";
import AllProjects from "@/components/sections/AllProjects";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <main className="min-h-screen bg-bg-primary">
      <Hero />
      <WhatIBuild />
      <FeaturedProjects />
      <Experience />
      <Skills />
      <Achievements />
      <AllProjects />
      <Contact />
    </main>
  );
}
