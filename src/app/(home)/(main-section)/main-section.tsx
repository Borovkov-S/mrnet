import Image from "next/image";
import { OrangeCard } from "./(orange-card)/orange-card";
import { AccentCard } from "./(accent-card)/accent-card";

export function MainSection() {
  return (
    <div>
      <div className="flex gap-x-(--gap-basis) mb-[0.83vw]">
        <OrangeCard />
        <Image
          src="/images/main-section/router.png"
          alt="image"
          width={563}
          height={525}
          unoptimized={true}
          className="rounded-[10px] max-w-[39.2vw] w-full"
        />
      </div>
      <ul className="flex gap-x-(--gap-basis) h-[15.28vw] text-20">
        <AccentCard>
          <Image
            src="/images/main-section/wifi.svg"
            alt="image"
            width={82}
            height={60}
            className='w-[5.695vw]'
          />

          <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
        </AccentCard>
        <AccentCard>
          <Image
            src="/images/main-section/controllers.svg"
            alt="image"
            width={106}
            height={60}
            className='w-[7.362vw]'
          />

          <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
        </AccentCard>
        <AccentCard>
          <Image
            src="/images/main-section/square.svg"
            alt="image"
            width={64}
            height={60}
            className='w-[4.445vw]'
          />

          <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
        </AccentCard>
      </ul>
    </div>
  );
}