import { transformPhoneNumber } from "@/src/utils/transformPhoneNumber";
import { AnimatedImage } from "./animated-image";

interface Props {
  id: number;
  city: string;
  phone: string;
  top: string;
  left: string;
  type?: "info-bottom";
}

export function ContactBlock({ id, city, phone, top, left, type }: Props) {
  const correctNumber = transformPhoneNumber(phone);

  return (
    <div
      className=" text-(--black-color) absolute z-100"
      style={{ top: top, left: left }}
    >
      <AnimatedImage />
      <p
        className="md:hidden absolute top-[35%] left-[33%] bg-(--accent-color) text-[3.20vw] w-[4vw] h-[3.73vw] flex items-center justify-center"
        style={{ top: type === "info-bottom" ? "48%" : "35%" }}
      >
        {id}
      </p>
      <div
        className="max-md:hidden text-[1.11vw] absolute left-[53.5%] text-nowrap"
        style={{ top: type === "info-bottom" ? "54.5%" : "17%" }}
      >
        <p className="bg-(--accent-color) w-fit px-[0.28vw] font-bold">
          {city}
        </p>
        <a
          href={`tel:${correctNumber}`}
          className="bg-(--accent-color) px-[0.28vw] block w-fit"
        >
          {phone}
        </a>
      </div>
      <div className="max-md:hidden w-[0.83vw] h-[0.83vw] bg-(--white-color) absolute top-[47%] left-[46%]"></div>
    </div>
  );
}
