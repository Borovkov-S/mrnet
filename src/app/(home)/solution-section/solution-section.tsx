import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import { OrangeCards } from "./orange-cards/orange-cards";
import Image from "next/image";
import { Button } from "@/src/components/button/Button";
import { SwiperBlock } from "./swiper-block/swiper-block";

export function SolutionSection() {
  return (
    <section
      className="mt-[5vw] max-md:mt-[11.47vw] scroll-mt-(--header-height) max-md:scroll-mt-[28vw]"
      id="solution"
    >
      <div className="max-md:mb-[5vw]">
        <SectionTitle>
          РЕШЕНИЕ, СОЗДАННОЕ АЙТИШНИКАМИ
          <br /> ДЛЯ АЙТИШНИКОВ
        </SectionTitle>
      </div>
      <div className="max-md:hidden">
        <OrangeCards />
      </div>
      <div className="md:hidden">
        <SwiperBlock />
      </div>
      <div className="flex max-md:flex-col gap-x-(--gap-basis) max-md:gap-y-[2.67vw] w-full mb-[2.36vw] max-md:mt-[11.47vw]">
        <div className="triple-gradient flex flex-col justify-between text-(--black-color) rounded-(--border-radius) px-[2.1vw] py-[1.25vw] max-md:p-[4vw] w-[50%] max-md:w-full max-md:h-[82.67vw]">
          <h3 className="text-45 font-medium max-md:!text-[6.40vw] max-md:!leading-[8.53vw]">
            ПОПРОБУЙТЕ <br />
            14 ДНЕЙ БЕСПЛАТНО
          </h3>
          <p className="text-24 max-md:!text-[4.80vw] max-md:!leading-[5.87vw]">
            Развивайте свою инфру с <b>mrnet.</b> Без лишних затрат и костылей.
            Высокоскоростной интернет — удобно, эффективно!
          </p>
        </div>
        <Image
          src="/images/solution/router.png"
          alt="image"
          width={678}
          height={398}
          unoptimized={true}
          className="w-[50%] max-md:-order-1 max-md:w-full"
        />
      </div>
      <div className="flex justify-center">
        <Button color="gradient">НАЧАТЬ!</Button>
      </div>
    </section>
  );
}
