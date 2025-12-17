import { Button } from "@/src/components/button/Button";
import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function PossibilitiesSection() {
  return (
    <div className="mt-[5vw]">
      <SectionTitle>
        НАСТРАИВАЙТЕ СЕТЬ И УПРАВЛЯЙТЕ ВСЕМИ
        <br />
        УСТРОЙСТВАМИ ЧЕРЕЗ ЕДИНЫЙ ЛИЧНЫЙ КАБИНЕТ
      </SectionTitle>
      <div className="flex gap-x-(--gap-basis)">
        <div className="flex flex-col gap-y-(--gap-basis) w-full">
          <div className="accent-card h-full flex flex-col justify-between">
            <h3 className="text-26">МОНИТОРИНГ</h3>
            <div className="text-18 space-y-[2vw]">
              <p>Графики потребления трафика</p>
              <p>Просмотр подключенных к мультироутеру сетевых устройств</p>
            </div>
          </div>
          <div className="accent-card h-full flex flex-col justify-between">
            <h3 className="text-26">МОНИТОРИНГ</h3>
            <div className="text-18 space-y-[2vw]">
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
          className="w-full min-w-[55.07vw]"
        />
      </div>
      <div className="flex justify-center mt-[2.36vw]">
        <Button color="accent">ИСПЫТАТЬ ВСЕ ВОЗМОЖНОСТИ</Button>
      </div>
    </div>
  );
}
