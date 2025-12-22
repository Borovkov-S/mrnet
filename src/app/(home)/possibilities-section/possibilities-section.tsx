import { Button } from "@/src/components/button/Button";
import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function PossibilitiesSection() {
  return (
    <section className="mt-[5vw] scroll-mt-(--header-height) max-md:scroll-mt-[28vw] max-md:mt-[11.47vw]" id='possibility'>
      <SectionTitle>
        НАСТРАИВАЙТЕ СЕТЬ И УПРАВЛЯЙТЕ ВСЕМИ
        <br />
        УСТРОЙСТВАМИ ЧЕРЕЗ ЕДИНЫЙ ЛИЧНЫЙ КАБИНЕТ
      </SectionTitle>
      <div className="flex gap-x-(--gap-basis) max-md:gap-y-[2.67vw] max-md:flex-col max-md:mt-[5vw]">
        <div className="flex flex-col gap-y-(--gap-basis) max-md:gap-y-[2.67vw] w-full">
          <div className="accent-card h-full max-md:h-[58.67vw] flex flex-col justify-between max-md:!p-[4vw]">
            <h3 className="text-26 max-md:!text-[5.07vw]">МОНИТОРИНГ</h3>
            <div className="text-18 space-y-[2vw] max-md:!text-[4.80vw] max-md:!leading-[5.87vw]">
              <p>Графики потребления трафика</p>
              <p>Просмотр подключенных к мультироутеру сетевых устройств</p>
            </div>
          </div>
          <div className="accent-card h-full max-md:h-[58.67vw] flex flex-col justify-between max-md:!p-[4vw]">
            <h3 className="text-26 max-md:!text-[5.07vw]">ТОНКАЯ НАСТРОЙКА</h3>
            <div className="text-18 space-y-[2vw] max-md:!text-[4.80vw] max-md:!leading-[5.87vw]">
              <p>Настройка тоннелей PPTP, L2TP, GRE, IPIP</p>
              <p>Настройка пробросов портов</p>
            </div>
          </div>
        </div>
        <Image
          src="/images/possibilities/macbook.png"
          alt="image"
          width={793}
          height={452}
          unoptimized={true}
          className="w-full min-w-[55.07vw] max-md:hidden"
        />
        <Image
          src="/images/possibilities/macbook-mobile.png"
          alt="image"
          width={335}
          height={310}
          unoptimized={true}
          className="w-full min-w-[55.07vw] md:hidden"
        />
      </div>
      <div className="flex justify-center mt-[2.36vw] max-md:mt-[8.80vw]">
        <Button color="accent">ИСПЫТАТЬ ВСЕ ВОЗМОЖНОСТИ</Button>
      </div>
    </section>
  );
}
