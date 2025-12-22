import { Button } from "@/src/components/button/Button";

export function OrangeCard() {
  return (
    <div className="orange-card min-w-[55.07vw] max-md:!p-[4vw]">
      <div className="mb-[3vw] max-md:mb-[12vw] space-y-[1.5vw] max-md:space-y-[4vw]">
        <h2 className="text-[3.47vw] max-md:text-[8vw] leading-[3.82vw] max-md:leading-[9.07vw] tracking-[0.03rem]">
          БЕСПРОВОДНОЙ ИНТЕРНЕТ ДЛЯ БИЗНЕСА
        </h2>
        <p className="text-26 max-md:!text-[4.8vw] max-md:!leading-[6.67vw]">
          ОТ <b>2 990</b> РУБЛЕЙ* В МЕСЯЦ!
          <br />
          УСТАНОВКА ПО ЛЮБОМУ АДРЕСУ В РФ!
        </p>
      </div>
      <Button color="accent">ПОПРОБОВАТЬ</Button>
      <ul className="mt-[2.5vw] max-md:mt-[12vw] text-18 max-md:!text-[4.80vw] max-md:!leading-[5.87vw] list-disc list-inside max-md:list-outside max-md:pl-[7vw] mb-[1.74vw] max-md:mb-[9.07vw]">
        <li>
          Мультироутер с технологией суммирования нескольких каналов связи в
          один
        </li>
        <li>Высокая скорость и отказоустойчивость интернет-соединения </li>
        <li>Единый договор на ПО, оборудование и связь</li>
        <li>Простое подключение за 7 минут</li>
        <li>Моментальная техподдержка 24/7 в Telegram</li>
      </ul>
      <p className="text-12 max-md:!text-[3.20vw] max-md:!leading-[4.27vw] text-[#b0b0b0]">
        * Без учета стоимости оборудования, возможен выкуп оборудования или
        аренда, стоимость будет зависеть от модели мультироутера
      </p>
    </div>
  );
}
