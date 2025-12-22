"use client";

import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import Image from "next/image";
import { Navigation, Pagination } from "swiper/modules";

const testimonials = [
  {
    id: 1,
    firm: "ШОКОЛАДНИЦА",
    author: "Чистяков Марк",
    position: "Начальник управления",
    department: "Управление эксплуатации и развития ИТ-сервисов",
    text: "Мы обратились к mrnet, поскольку нам было необходимо обеспечить стабильный сигнал для видеонаблюдения, эквайринга и работы кафе в проблемных точках. Сотрудники компании предложили отличное решение: разделить сигнал на офис и зал, что повысило качество и отказоустойчивость. Сейчас мультироутеры mrnet стали основным интернет-каналом в некоторых точках, а в других локациях mrnet рассматривается в качестве резервного канала для надежности. На наш взгляд, ребята предлагают... ",
  },
  {
    id: 2,
    firm: "ЕРМОЛИНО",
    author: "Тараканов Михаил",
    position: "Руководитель",
    department: "СИТ АО «Подмосковия» ",
    text: "У нас много торговых точек, и стабильный интернет — постоянная проблема. Мы пробовали разные решения, но это только усложняло ситуацию, добавляя путаницу со счетами с увеличением количества контрагентов. С mrnet мы смогли упорядочить документооборот и организовать управление оборудованием в одном удобном личном кабинете. Оперативная техническая поддержка стала для нас надежным помощником. Теперь более 150 наших точек продаж используют mrnet как основной канал связи, и это только начало!",
  },
  {
    id: 3,
    firm: "АПТЕКИ 36,6",
    author: "Константин Старцев",
    position: "Руководитель департамента информационных технологий",
    text: "Когда бизнес расширяется, особенно важна скорость партнёров и готовность помочь. Когда у провайдера в Великом Новгороде случилась авария, mrnet за несколько часов доставили мультироутер и удаленно настроили соединение в 8 из 12 наших аптек. Удобство подключения, возможность удаленного контроля всех точек из одного кабинета  и реактивная поддержка в telegram — важные преимущества mrnet!",
  },
];

export function TestimonialsSection() {
  return (
    <section className="mt-[5vw] max-md:mt-[11.47vw] absolute w-[100vw] left-0">
      <div className="pl-[2.50vw]">
        <SectionTitle>
          95% КЛИЕНТОВ ВЫБИРАЮТ{" "}
          <p className="text-[3.3vw] max-md:!text-[8vw] inline">mrnet</p>
          <br />
          ПОСЛЕ ТЕСТ-ДРАЙВА{" "}
        </SectionTitle>
      </div>
      <Swiper
        slidesPerView={2.3}
        spaceBetween={30}
        navigation={true}
        pagination={{
          clickable: true,
        }}
        modules={[Pagination, Navigation]}
        breakpoints={{
          320: {
            slidesPerView: 1,
          },
          767: {
            slidesPerView: 2.3,
          },
        }}
        className=" pr-[5.5vw]! mb-[8.33vw] max-md:mb-[23vw] mySwiper h-[25vw] max-md:h-fit static! max-md:!pt-[3vw]"
      >
        {testimonials.map((testimonial, i) => (
          <SwiperSlide
            key={testimonial.id}
            className={`accent-card flex flex-col h-full max-md:!py-[5.33vw] max-md:!px-[4vw] ${
              i === 0 ? "ml-[2.5vw]" : ""
            }`}
          >
            <header className="flex gap-x-[2.2vw] max-md:!justify-between items-center mb-[2.2vw] max-md:mb-[10vw]">
              <div className="text-(--accent-color) text-12 max-md:!text-[3.20vw] max-md:!leading-[4.27vw] space-y-3 max-md:space-y-1">
                <p className="font-[500] max-md:mt-[-4vw]">
                  {testimonial.firm}
                </p>
                <p>{testimonial.author}</p>
              </div>
              <div className="text-14 max-md:!text-[3.20vw] max-md:!leading-[4.27vw] max-md:max-w-[45vw]">
                <p>{testimonial.position}</p>
                {testimonial.department && <p>{testimonial.department}</p>}
              </div>
            </header>
            <p className="text-18 max-md:!text-[4.80vw] max-md:!leading-[5.87vw] ">
              {testimonial.text}
            </p>
            {i === 0 && (
              <button
                className="float-right cursor-pointer p-[1vw] flex justify-center"
                type="button"
              >
                <Image
                  src="/images/arrow-bottom.svg"
                  alt="arrow-bottom"
                  width={18}
                  height={9}
                />
              </button>
            )}
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
