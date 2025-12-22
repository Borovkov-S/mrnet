interface Props {
  title: string;
  text1: string;
  text2: string;
}

export function OrangeCard({ title, text1, text2 }: Props) {
  return (
    <li className="orange-card w-full h-[21.389vw] max-md:h-[90.67vw] relative max-md:!p-[4vw]">
      <h3 className="text-26 max-md:!text-[5.07vw] max-md:!leading-[6vw]">{title}</h3>
      <div className="text-18 max-md:!text-[4.80vw] max-md:!leading-[5.87vw] space-y-[2vw] max-md:space-y-[6vw] absolute top-[7vw] max-md:top-[28vw] pr-[1.7vw]">
        <p>{text1}</p>
        <p>{text2}</p>
      </div>
    </li>
  );
}
