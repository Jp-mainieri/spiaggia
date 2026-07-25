import HeroSection from "./hero_section/Hero_Section";
import TestimonialSection from "./testimonial_section.tsx/Testimonial_Section";

export default function Home() {
  return (
    <main className="scroll-smooth">
      <HeroSection></HeroSection>
      <TestimonialSection></TestimonialSection>
    </main>
  );
}
