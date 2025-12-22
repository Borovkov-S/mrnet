import Image from "next/image";

function Footer() {
  return (
    <footer className="py-[7.5vw] max-md:py-[12vw] text-[0.83vw] leding-[1.35vw] font-[300]">
      <p className="text-20 max-md:!text-[3.73vw] mb-[4vw] max-md:mb-[12vw]">
        ДЕФОЛТНЫЙ ПОДВАЛ
      </p>
      <div className="flex gap-x-[8vw] max-md:hidden">
        <div className="flex flex-col justify-between">
          <p>
            ООО «Ньюком Дистрибьюшн»,
            <br />
            ОГРН: 1207700420784,
            <br />
            Юридический адрес: 119017, Российская
            <br />
            Федерация, г. Москва,
            <br />
            ул. Большая Ордынка, д. 54 стр. 2
          </p>
          <div className="flex flex-col gap-y-[1vw]">
            <a href="#">
              <Image
                src="/images/logo.svg"
                alt="logo"
                width={185}
                height={41}
                className="w-[12.9vw]"
                unoptimized={true}
              />
            </a>
            <p>
              КАТЕГОРИЧЕСКИ НОВЫЙ
              <br />
              ИНТЕРНЕТ ДЛЯ БИЗНЕСА
            </p>
          </div>
        </div>
        <div className="flex flex-col justify-between">
          <div className="space-y-[1.5vw]">
            <p>
              Почта:{" "}
              <a
                href="mailto:info@mrnet.ru"
                className="underline hover:text-(--accent-color)"
              >
                info@mrnet.ru
              </a>
              <br />
              График работы: по будням
              <br />с 9:00 до 19:00 по Москве
            </p>
            <p>
              Служба поддержки:
              <br />
              Тел:{" "}
              <a
                href="tel:+74953084151"
                className="underline hover:text-(--accent-color)"
              >
                8 (495) 308-41-51
              </a>
              <br />
              Тел:{" "}
              <a
                href="tel:+78006003538"
                className="underline hover:text-(--accent-color)"
              >
                8 (800) 600-35-38
              </a>
              <br />
              Почта: helpdesk@mrnet.ru
              <br />
              График работы: 24/7
            </p>
          </div>
          <p>©2025 mrnet.ru Все права защищены</p>
        </div>
        <div className="underline space-y-[1.5vw] ">
          <p>
            <a href="#" className="hover:text-(--accent-color)">
              Пользовательское соглашение
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Политика в отношении обработки персональных данных
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Соглашение об обработке данных
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Соглашение о порядке оказания услуг
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Соглашение о технической поддержке
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Требования по эксплуатации оборудования mrnet
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Требования к серверным ресурсам для установки ПО
            </a>
          </p>
          <p>
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по работе с личным кабинетом
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 04
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 05
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 06
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 07
            </a>
          </p>
        </div>
      </div>
      <div className="md:hidden text-[2.93vw] mb-[70vw]">
        <div className="flex mb-[5vw] justify-between">
          <div className="space-y-[5vw]">
            <p>
              ООО «Ньюком Дистрибьюшн»,
              <br />
              ОГРН: 1207700420784,
              <br />
              Юридический адрес: 119017,
              <br />
              Российская Федерация,
              <br />
              г. Москва, ул. Большая
              <br />
              Ордынка, д. 54 стр. 2
            </p>
            <p>
              Почта:{" "}
              <a href="mailto:info@mrnet.ru" className="underline">
                info@mrnet.ru
              </a>
              <br />
              График работы: по будням
              <br />с 9:00 до 19:00 по Москве
            </p>
          </div>
          <p>
            Служба поддержки:
            <br />
            Тел:{" "}
            <a
              href="tel:+74953084151"
              className="underline hover:text-(--accent-color)"
            >
              8 (495) 308-41-51
            </a>
            <br />
            Тел:{" "}
            <a
              href="tel:+78006003538"
              className="underline hover:text-(--accent-color)"
            >
              8 (800) 600-35-38
            </a>
            <br />
            Почта:{" "}
            <a href="mailto:helpdesk@mrnet.ru" className="underline">
              helpdesk@mrnet.ru
            </a>
            <br />
            График работы: 24/7
          </p>
        </div>
        <div className="space-y-[5vw] underline mb-[12vw]">
          <p>
            <a href="#" className="hover:text-(--accent-color)">
              Пользовательское соглашение
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Политика в отношении обработки персональных данных
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Соглашение об обработке данных
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Соглашение о порядке оказания услуг
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Соглашение о технической поддержке
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Требования по эксплуатации оборудования mrnet
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Требования к серверным ресурсам для установки ПО
            </a>
          </p>
          <p>
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по работе с личным кабинетом
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 04
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 05
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 06
            </a>
            <br />
            <a href="#" className="hover:text-(--accent-color)">
              Инструкция по эксплуатации мультироутера 07
            </a>
          </p>
        </div>
        <div className="flex gap-x-[10vw]">
          <div className="flex flex-col gap-y-[4vw]">
            <a href="#">
              <Image
                src="/images/logo.svg"
                alt="logo"
                width={185}
                height={41}
                className="w-[43.47vw]"
                unoptimized={true}
              />
            </a>
            <p>
              КАТЕГОРИЧЕСКИ НОВЫЙ
              <br />
              ИНТЕРНЕТ ДЛЯ БИЗНЕСА
            </p>
          </div>
          <p className='mt-[1.87vw]'>
            ©2025 mrnet.ru
            <br />
            Все права защищены
          </p>
        </div>
      </div>
      <Image
        src="/images/footer-image.png"
        alt="image"
        width={368}
        height={327}
        className="absolute bottom-0 w-[25.56vw] right-0 max-md:hidden"
      />
      <Image
        src="/images/footer-image-mobile.png"
        alt="image"
        width={375}
        height={269}
        unoptimized={true}
        className="absolute bottom-0 w-full right-0 md:hidden"
      />
    </footer>
  );
}

export default Footer;
