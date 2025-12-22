"use client";

import { Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";
import { OrangeCard } from "../orange-card/orange-card";

export function SwiperBlock() {
  return (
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
        <OrangeCard
          title="ЦЕНИМ ВАШЕ ВРЕМЯ"
          text1={`Подключите мультироутер с быстрым интернетом всего за 7 минут. Наши
            устройства работают по принципу {"Plug'n'Play"} (подключи и
            пользуйся).`}
          text2="Вы получаете надёжную связь и отсутствие головной боли в виде
            договоров с разными провайдерами"
        />
      </SwiperSlide>
      <SwiperSlide>
        <OrangeCard
          title="БЕЗГРАНИЧНЫЕ ВОЗМОЖНОСТИ"
          text1="Подберём оборудование для новых точек и оперативно подключим к
            интернету по любому адресу."
          text2="Всё это — без необходимости заключения дополнительных контрактов"
        />
      </SwiperSlide>
      <SwiperSlide>
        <OrangeCard
          title="ИНДИВИДУАЛЬНЫЙ ПОДХОД"
          text1="Мы всегда идем навстречу клиенту, предлагая оптимальное по стоимости
            решение."
          text2="Заполните заявку, и в рабочее время мы за 1 час сделаем расчёт"
        />
      </SwiperSlide>
    </Swiper>
  );
}
