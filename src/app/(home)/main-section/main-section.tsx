"use client";

import Image from "next/image";
import { OrangeCard } from "./orange-card/orange-card";
import { AccentCard } from "./accent-card/accent-card";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";

export function MainSection() {
  return (
    <section>
      <div className="flex gap-x-(--gap-basis) max-md:gap-y-[2.67vw] mb-[0.83vw] max-md: mb-[2.67vw] max-md:flex-col">
        <OrangeCard />
        <Image
          src="/images/main-section/router.png"
          alt="image"
          width={563}
          height={525}
          unoptimized={true}
          className="max-w-[39.2vw] w-full max-md:max-w-full max-md:-order-1"
        />
      </div>

      <ul className="flex gap-x-(--gap-basis) h-[15.28vw] text-20 max-md:hidden">
        <AccentCard>
          <Image
            src="/images/main-section/wifi.svg"
            alt="image"
            width={82}
            height={60}
            className="w-[5.695vw]"
          />

          <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
        </AccentCard>
        <AccentCard>
          <Image
            src="/images/main-section/controllers.svg"
            alt="image"
            width={106}
            height={60}
            className="w-[7.362vw]"
          />

          <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
        </AccentCard>
        <AccentCard>
          <Image
            src="/images/main-section/square.svg"
            alt="image"
            width={64}
            height={60}
            className="w-[4.445vw]"
          />

          <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
        </AccentCard>
      </ul>
      <div className='md:hidden'>
        <Swiper
          slidesPerView={1}
          spaceBetween={30}
          navigation={true}
          pagination={{
            clickable: true,
          }}
          modules={[Pagination, Navigation]}
          className="text-[5.07vw] !pb-[20vw]"
        >
          <SwiperSlide>
            <AccentCard>
              <Image
                src="/images/main-section/wifi.svg"
                alt="image"
                width={82}
                height={60}
                className="w-[21.60vw]"
              />
              <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
            </AccentCard>
          </SwiperSlide>
          <SwiperSlide>
            <AccentCard>
              <Image
                src="/images/main-section/controllers.svg"
                alt="image"
                width={106}
                height={60}
                className="w-[21.60vw]"
              />
              <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
            </AccentCard>
          </SwiperSlide>
          <SwiperSlide>
            <AccentCard>
              <Image
                src="/images/main-section/square.svg"
                alt="image"
                width={64}
                height={60}
                className="w-[21.60vw]"
              />
              <p>НАДЕЖНЫЙ И БЫСТРЫЙ ИНТЕРНЕТ, КОТОРЫЙ НЕ ПАДАЕТ</p>
            </AccentCard>
          </SwiperSlide>
        </Swiper>
      </div>
    </section>
  );
}
