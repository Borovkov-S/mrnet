import { ClientsSection } from "./clients-section/clients-section";
import { TestimonialsSection } from "./testimonials-section/testimonials-section";
import { MainSection } from "./main-section/main-section";
import { PossibilitiesSection } from "./possibilities-section/possibilities-section";
import { SloganSection } from "./slogan-section/slogan-section";
import { SolutionSection } from "./solution-section/solution-section";
import { TechnologySection } from "./technology-section/technology-section";
import { RussianMapSection } from "./russian-map-section/russian-map-section";
import { FormSection } from "./form-section/form-section";

export default function Home() {
  return (
    <div>
      <MainSection />
      <ClientsSection />
      <TechnologySection />
      <SloganSection />
      <PossibilitiesSection />
      <SolutionSection />
      <TestimonialsSection />
      <RussianMapSection />
      <FormSection />
    </div>
  );
}
