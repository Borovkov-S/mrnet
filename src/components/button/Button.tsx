import { ReactNode } from "react";

interface Props {
  children: ReactNode;
  color: "accent" | "gradient";
}

export function Button({ children, color }: Props) {
  const accentStyles =
    "bg-(--accent-color) w-[23.655vw] h-[2.55vw] rounded-[30px] text-(--black-color) text-14 font-medium";
  const gradientStyles =
    "triple-gradient w-[23.655vw] h-[3.61vw] rounded-[30px] text-(--black-color) text-20 font-medium";
  return (
    <button
      className={color === "accent" ? accentStyles : gradientStyles}
      type="button"
    >
      {children}
    </button>
  );
}
