import About from "@/sections/About";
import Blogs from "@/sections/Blogs";
import Contact from "@/sections/Contact";
import Education from "@/sections/Education";
import Hero from "@/sections/Hero";
import Experience from "@/sections/Experience";
import Highlights from "@/sections/Highlights";
import WorkGallery from "@/sections/WorkGallery";

export default function Home() {
  return (
    <>
      <Hero />
      <About />
      <Experience />
      <Education />
      <WorkGallery />
      <Highlights />
      <Blogs />
      <Contact />
    </>
  );
}
