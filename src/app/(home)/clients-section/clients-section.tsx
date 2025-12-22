import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function ClientsSection() {
  const images = Array.from(
    { length: 5 },
    (_, i) => `/images/clients/${i + 1}.png`
  );

  let moreImages: string[] = [];

  for (let i = 0; i < 10; i++) {
    moreImages = [...moreImages, ...images];
  }

  return (
    <section className="overflow-hidden mt-[5.2vw]">
      <SectionTitle>
        500+ КЛИЕНТОВ УЖЕ С НАМИ
      </SectionTitle>
      <div className="flex animate-marquee">
        {moreImages.map((src, i) => (
          <div key={`first-${i}`} className="flex-shrink-0">
            <Image
              src={src}
              width={220}
              height={80}
              alt={`Slide ${i}`}
              className="w-[15.28vw] max-md:w-[37.33vw]"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
