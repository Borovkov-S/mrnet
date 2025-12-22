import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function SloganSection() {
  return (
    <section className="flex gap-x-(--gap-basis) mt-[5vw] max-md:mt-[11.47vw] max-md:flex-col">
      <div className="w-full max-md:!space-y-[5vw]">
        <SectionTitle>НЕ БАЛАНСИРУЕМ</SectionTitle>
        <Image
          src="/images/slogan/1.png"
          alt="image"
          width={678}
          height={452}
          unoptimized={true}
          className="w-full"
        />
      </div>
      <div className="w-full max-md:!space-y-[5vw] max-md:mt-[11.47vw]">
        <SectionTitle>А СУММИРУЕМ</SectionTitle>
        <Image
          src="/images/slogan/2.png"
          alt="image"
          width={678}
          height={452}
          unoptimized={true}
          className="w-full"
        />
      </div>
    </section>
  );
}
