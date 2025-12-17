import { Button } from "@/src/components/button/Button";
import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function TechnologySection() {
  return (
    <div className="mt-[3.5vw]">
      <SectionTitle>ТЕХНОЛОГИЯ</SectionTitle>
      <div className="flex gap-x-(--gap-basis)">
        <Image
          src="/images/technology/router.png"
          alt="image"
          width={793}
          height={308}
          unoptimized={true}
          className="min-w-[55.07vw]"
        />
        <div className="orange-card flex flex-col justify-between">
          <p className="text-24">
            Прокачайте свой интернет с высокоскоростными технологиями mrnet. Наш
            мультироутер суммирует несколько каналов связи в один (технология
            бондинг), значительно повышая устойчивость и скорость соединения!
          </p>
          <Button color="accent">УЗНАТЬ БОЛЬШЕ</Button>
        </div>
      </div>
    </div>
  );
}
