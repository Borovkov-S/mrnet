import { Button } from "@/src/components/button/Button";

export function OrangeCard() {
  return (
    <div className="orange-card min-w-[55.07vw]">
      <div className="mb-[3vw]">
        <h2 className="text-[3.4725vw] leading-[3.82vw] tracking-[0.03rem] mb-[1.5vw]">
          БЕСПРОВОДНОЙ ИНТЕРНЕТ ДЛЯ БИЗНЕСА
        </h2>
        <p className="text-26">
          ОТ <b>2 990</b> РУБЛЕЙ* В МЕСЯЦ!
          <br />
          УСТАНОВКА ПО ЛЮБОМУ АДРЕСУ В РФ!
        </p>
      </div>
      <Button color="accent">ПОПРОБОВАТЬ</Button>
      <ul className="mt-[2.5vw] text-18 list-disc list-inside mb-[1.74vw]">
        <li>
          Мультироутер с технологией суммирования нескольких каналов связи в
          один
        </li>
        <li>Высокая скорость и отказоустойчивость интернет-соединения </li>
        <li>Единый договор на ПО, оборудование и связь</li>
        <li>Простое подключение за 7 минут</li>
        <li>Моментальная техподдержка 24/7 в Telegram</li>
      </ul>
      <p className="text-12 text-[#b0b0b0]">
        * Без учета стоимости оборудования, возможен выкуп оборудования или
        аренда, стоимость будет зависеть от модели мультироутера
      </p>
    </div>
  );
}
