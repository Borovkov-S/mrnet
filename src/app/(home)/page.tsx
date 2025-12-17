import { ClientsSection } from "./(clients-section)/clients-section";
import { TestimonialsSection } from "./(testimonials-section)/testimonials-section";
import { MainSection } from "./(main-section)/main-section";
import { PossibilitiesSection } from "./(possibilities-section)/possibilities-section";
import { SloganSection } from "./(slogan-section)/slogan-section";
import { SolutionSection } from "./(solution-section)/solution-section";
import { TechnologySection } from "./(technology-section)/technology-section";

export default function Home() {
  return (
    <div className="mt-7">
      <MainSection />
      <ClientsSection />
      <TechnologySection />
      <SloganSection />
      <PossibilitiesSection />
      <SolutionSection />
      <TestimonialsSection />
    </div>
  );
}
