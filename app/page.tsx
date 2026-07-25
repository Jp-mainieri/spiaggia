import AboutSection from "./about_section/About_Section";
import HeroSection from "./hero_section/Hero_Section";
import TestimonialSection from "./testimonial_section.tsx/Testimonial_Section";

export default function Home() {
  return (
    <main className="scroll-smooth">
      <HeroSection></HeroSection>
      <AboutSection></AboutSection>
      <TestimonialSection></TestimonialSection>
    </main>
  );
}
