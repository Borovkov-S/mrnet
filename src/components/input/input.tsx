import { ReactElement } from "react";

export const Input = ({ ...props }): ReactElement<HTMLInputElement> => {
  return (
    <input
      className="border border-(--accent-color) bg-(--black-color) w-full rounded-[2.08vw] max-md:rounded-[8vw] px-[2.01vw] max-md:px-[8vw] py-[0.90vw] max-md:py-[4vw] text-18 max-md:!text-[4.27vw]"
      {...props}
    />
  );
};
