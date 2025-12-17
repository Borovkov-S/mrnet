import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import { OrangeCards } from "./orange-cards/orange-cards";
import Image from "next/image";
import { Button } from "@/src/components/button/Button";

export function SolutionSection() {
  return (
    <div className="mt-[5vw]">
      <SectionTitle>
        РЕШЕНИЕ, СОЗДАННОЕ АЙТИШНИКАМИ
        <br /> ДЛЯ АЙТИШНИКОВ
      </SectionTitle>
      <OrangeCards />
      <div className="flex gap-x-(--gap-basis) w-full mb-[2.36vw]">
        <div className="triple-gradient text-(--black-color) rounded-(--border-radius) px-[2.1vw] py-[1.25vw] w-[50%]">
          <h3 className="text-45 font-medium">
            ПОПРОБУЙТЕ <br />
            14 ДНЕЙ БЕСПЛАТНО
          </h3>
          <p className="text-24">
            Развивайте свою инфру с mrnet. Без лишних затрат и костылей.
            Высокоскоростной интернет — удобно, эффективно!
          </p>
        </div>
        <Image
          src="/images/solution/router.png"
          alt="image"
          width={678}
          height={398}
          unoptimized={true}
          className="w-[50%]"
        />
      </div>
      <div className='flex justify-center'>
        <Button color="gradient">НАЧАТЬ!</Button>
      </div>
    </div>
  );
}
