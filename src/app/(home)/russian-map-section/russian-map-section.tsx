import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";
import { ContactBlock } from "./contact-block";
import { citiesData } from "./citiesData";
import { lightsData } from "./lights-data";
import { AnimatedImage } from "./animated-image";
import { transformPhoneNumber } from "@/src/utils/transformPhoneNumber";

export function RussianMapSection() {
  return (
    <section
      className="mt-[50vw] max-md:mt-[210vw] scroll-mt-(--header-height) max-md:scroll-mt-[28vw]"
      id="russian-map"
    >
      <SectionTitle>
        ПОДКЛЮЧАЕМ К СТАБИЛЬНОМУ ИНТЕРНЕТУ ПО ВСЕЙ РОССИИ
      </SectionTitle>
      <div className="relative max-md:mt-[7vw] max-md:h-[82.67vw] max-md:flex max-md:items-center border border-(--orange-color) rounded-(--border-radius)  shadow-[0_0_7px_4px_rgba(255,76,0,0.6)] inset-shadow-[0_0_7px_4px_rgba(255,76,0,0.6)]">
        <div className="md:hidden absolute top-[3%] left-[3%] flex items-center">
          <AnimatedImage />
          <p className="text-[3.20vw] ml-[2vw]">НАШИ КЛИЕНТЫ</p>
        </div>
        <div className="relative px-[2.78vw] pt-[2.22vw] pb-[3.61vw]">
          <Image
            src="/images/Map_Russia.png"
            alt="map-image"
            width={1287}
            height={707}
            className="w-full"
          />
          {citiesData.map((data, i) => (
            <ContactBlock
              key={i}
              id={data.id}
              city={data.city}
              phone={data.phone}
              top={data.positionTop}
              left={data.positionLeft}
              type={data.type === "info-bottom" ? data.type : undefined}
            />
          ))}
          {lightsData.map((data, i) => (
            <AnimatedImage
              key={i}
              position={"absolute"}
              top={data.top}
              left={data.left}
            />
          ))}
        </div>
      </div>
      <div className="max-md:hidden mt-[2.78vw] flex text-[1.25vw] gap-x-[5vw] justify-center">
        <div className="flex items-center gap-x-[0.97vw]">
          <div className="w-[0.69vw] h-[0.69vw] bg-(--orange-color) rotate-45"></div>
          <p>Наши клиенты</p>
        </div>
        <div className="flex items-center gap-x-[0.97vw]">
          <div className="w-[0.69vw] h-[0.69vw] bg-(--white-color)"></div>
          <p>Отделы продаж</p>
        </div>
      </div>
      <div className="md:hidden mt-[9.07vw]">
        <p className='text-[3.20vw] mb-[5vw]'>ОТДЕЛЫ ПРОДАЖ:</p>
        <ul className="columns-2">
          {citiesData.map(({ id, city, phone }) => (
            <li key={id} className='flex gap-x-[2.5vw] mb-[6vw]'>
              <p className='bg-(--accent-color) text-[3.20vw] w-[4vw] h-[4vw] text-(--black-color) flex items-center justify-center'>{id}</p>
              <div className="text-[4.27vw] leading-[100%] space-y-[2vw]">
                <p>{city}</p>
                <a href={"tel:" + transformPhoneNumber(phone)}>{phone}</a>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
