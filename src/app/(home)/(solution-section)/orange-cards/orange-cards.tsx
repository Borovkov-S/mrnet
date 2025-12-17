export function OrangeCards() {
  return (
    <ul className="flex gap-x-(--gap-basis) w-full mb-(--gap-basis)">
      <li className="orange-card w-full h-[21.389vw] relative">
        <h3 className="text-26">ЦЕНИМ ВАШЕ ВРЕМЯ</h3>
        <div className="text-18 space-y-[2vw] absolute top-[7vw] pr-[1.7vw]">
          <p>
            Подключите мультироутер с быстрым интернетом всего за 7 минут. Наши
            устройства работают по принципу {"Plug'n'Play"} (подключи и
            пользуйся).
          </p>
          <p>
            Вы получаете надёжную связь и отсутствие головной боли в виде
            договоров с разными провайдерами
          </p>
        </div>
      </li>
      <li className="orange-card w-full h-[21.389vw] relative">
        <h3 className="text-26">БЕЗГРАНИЧНЫЕ ВОЗМОЖНОСТИ</h3>
        <div className="text-18 space-y-[2vw] absolute top-[7vw] pr-[1.7vw]">
          <p>
            Подберём оборудование для новых точек и оперативно подключим к
            интернету по любому адресу.
          </p>
          <p>
            Всё это — без необходимости заключения дополнительных контрактов
          </p>
        </div>
      </li>
      <li className="orange-card w-full h-[21.389vw] relative">
        <h3 className="text-26">ИНДИВИДУАЛЬНЫЙ ПОДХОД</h3>
        <div className="text-18 space-y-[2vw] absolute top-[7vw] pr-[1.7vw]">
          <p>
            Мы всегда идем навстречу клиенту, предлагая оптимальное по стоимости
            решение.
          </p>
          <p>Заполните заявку, и в рабочее время мы за 1 час сделаем расчёт</p>
        </div>
      </li>
    </ul>
  );
}
