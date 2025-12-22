import { Button } from "@/src/components/button/Button";
import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function TechnologySection() {
  return (
    <section className="mt-[3.5vw] scroll-mt-(--header-height) max-md:scroll-mt-[28vw]" id="technology">
      <div className="max-md:hidden">
        <SectionTitle>ТЕХНОЛОГИЯ</SectionTitle>
      </div>
      <div className="flex gap-x-(--gap-basis) max-md:flex-col max-md:gap-y-[2.67vw]">
        <Image
          src="/images/technology/router.png"
          alt="image"
          width={793}
          height={308}
          unoptimized={true}
          className="min-w-[55.07vw] max-md:hidden"
        />
        <Image
          src="/images/technology/router-mobile.png"
          alt="image"
          width={335}
          height={220}
          className="w-full md:hidden"
          unoptimized
        />
        <div className="orange-card flex flex-col justify-between max-md:!p-[4vw] max-md:gap-y-[10vw]">
          <p className="text-24 max-md:!text-[4.80vw] max-md:!leading-[5.87vw]">
            Прокачайте свой интернет с высокоскоростными технологиями mrnet. Наш
            мультироутер суммирует несколько каналов связи в один (технология
            бондинг), значительно повышая устойчивость и скорость соединения!
          </p>
          <Button color="accent">УЗНАТЬ БОЛЬШЕ</Button>
        </div>
      </div>
    </section>
  );
}
