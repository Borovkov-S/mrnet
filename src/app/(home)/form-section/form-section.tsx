import { Button } from "@/src/components/button/Button";
import { Input } from "@/src/components/input/input";

export function FormSection() {
  return (
    <section
      className="flex max-md:flex-col gap-(--gap-basis) max-md:gap-y-[2.67vw] mt-[5vw] max-md:mt-[10.67vw] scroll-mt-(--header-height) max-md:scroll-mt-[28vw]"
      id="form"
    >
      <p className="text-32 max-md:!text-[5.07vw] max-md:!leading-[6.67vw] triple-gradient text-(--black-color) max-w-[31.11vw] max-md:max-w-full w-full max-md:h-[55.20vw] rounded-(--border-radius) py-[0.69vw] px-[0.69vw] max-md:p-[4vw] font-[500]">
        ХОТИТЕ УЗНАТЬ БОЛЬШЕ,
        <br />
        РАССЧИТАТЬ СТОИМОСТЬ
        <br />
        ИЛИ ЗАБРАТЬ
        <br />
        УСТРОЙСТВО
        <br />
        НА БЕCПЛАТНЫЙ ТЕСТ?
      </p>
      <form className="accent-card w-full max-md:!p-[4vw]">
        <p className="text-20 mb-[1.5vw] max-md:mb-[7vw] max-md:!text-[5.07vw]">
          УСЛУГА ДОСТУПНА ТОЛЬКО ДЛЯ ЮРИДИЧЕСКИХ ЛИЦ
        </p>
        <Input placeholder="Ваше имя*" type="text" />
        <p className="text-18 max-md:!text-[4.27vw] max-md:!leading-[5.07vw] mt-[1.11vw] mb-[1.2vw max-md:my-[4.3vw] ml-[2.05vw] max-md:ml-[11.73vw]">
          Оставьте ваши контакты
        </p>
        <div className="space-y-(--gap-basis) max-md:space-y-[2.67vw]">
          <Input placeholder="Ваш телефон +7 (___)___-__-__ *" type="tel" />
          <Input placeholder="Ваш ник в tg" type="text" />
        </div>
        <div className="flex mt-[1.18vw] max-md:mt-[4.80vw] mb-[1vw] max-md:mb-[15vw]">
          <label className="border border-(--accent-color) max-w-[1.39vw] max-md:max-w-[4.53vw] w-full h-[1.39vw] max-md:h-[4.53vw] cursor-pointer flex items-center justify-center">
            <input
              type="checkbox"
              id="checkbox"
              className="appearance-none w-[0.69vw] max-md:w-[2.40vw] h-[0.69vw] max-md:h-[2.40vw] cursor-pointer checked:bg-(--accent-color)"
            />
          </label>
          <div className="leading-[1.32vw] max-md:!leading-[4.27vw] text-[0.83vw] max-md:!text-[3.20vw] text-[#B0B0B0]">
            <p className="ml-[0.63vw] max-md:ml-[4.27vw] mb-[1vw] max-md:mb-[10vw]">
              Я даю{" "}
              <a href="#" className="underline">
                согласие
              </a>{" "}
              на обработку моих персональных данных в форме обращения на
              странице сайта. Ознакомиться с условиями <br />
              <a href="#" className="underline">
                Политики обработки персональных данных ООО «НЬЮКОМ ДИСТРИБЬЮШН»
              </a>
            </p>
            <p className='max-md:ml-[1.5vw]'>* Поля, обязательные для заполнения</p>
          </div>
        </div>
        <Button color="gradient">НАЧАТЬ!</Button>
      </form>
    </section>
  );
}
