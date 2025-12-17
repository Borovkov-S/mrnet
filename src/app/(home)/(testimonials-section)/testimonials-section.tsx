"use client";

import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";
import { useState } from "react";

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
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) =>
      prev === testimonials.length - 1 ? 0 : prev + 1
    );
  };

  const prev = () => {
    setCurrentIndex((prev) =>
      prev === 0 ? testimonials.length - 1 : prev - 1
    );
  };

  return (
    <div className="mt-[5vw] relative">
      <SectionTitle>
        95% КЛИЕНТОВ ВЫБИРАЮТ <p className="text-[3.3vw] inline">mrnet</p>
        <br />
        ПОСЛЕ ТЕСТ-ДРАЙВА{" "}
      </SectionTitle>
      <div className="absolute flex gap-x-(--gap-basis) overflow-x-hidden">
        {testimonials.map((testimonial, i) => (
          <div
            key={testimonial.id}
            className="accent-card w-[39.1vw] flex flex-col"
          >
            <header className="flex gap-x-[2.2vw] items-center mb-[2.2vw]">
              <div className="text-(--accent-color) text-12 space-y-3">
                <p>{testimonial.firm}</p>
                <p>{testimonial.author}</p>
              </div>
              <div className="text-14">
                <p>{testimonial.position}</p>
                {testimonial.department && <p>{testimonial.department}</p>}
              </div>
            </header>
            <p className="text-18">{testimonial.text}</p>
            {i === 0 && (
              <button className="mt-[1.2vw] self-end" type="button">
                <Image
                  src="/images/arrow-bottom.svg"
                  alt="arrow-bottom"
                  width={18}
                  height={9}
                />
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="flex justify-between mt-8">
        <button
          onClick={prev}
          className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full"
        >
          ← Назад
        </button>

        <div className="flex gap-2">
          {testimonials.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentIndex(idx)}
              className={`w-3 h-3 rounded-full ${
                idx === currentIndex ? "bg-blue-600" : "bg-gray-300"
              }`}
            />
          ))}
        </div>

        <button
          onClick={next}
          className="px-6 py-2 bg-gray-100 hover:bg-gray-200 rounded-full"
        >
          Вперёд →
        </button>
      </div>
    </div>
  );
}
