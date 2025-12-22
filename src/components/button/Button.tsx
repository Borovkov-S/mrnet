"use client";

import { ReactNode, useState } from "react";

interface Props {
  children: ReactNode;
  color: "accent" | "gradient";
}

export function Button({ children, color }: Props) {
  const [hoverGradient, setHoverGradien] = useState<boolean>(false);

  const accentStyles =
    "bg-(--accent-color) h-[2.55vw] max-md:h-[9.60vw] text-14 max-md:!text-[3.73vw] hover:shadow-[0_0_16px_3px_rgba(0,228,240,0.8)]";
  const gradientStyles = "triple-gradient--reverse h-[3.61vw] max-md:h-[13.87vw] text-20 max-md:!text-[5.33vw]";
  return (
    <div
      className="relative z-1 w-fit max-md:w-full"
      onMouseEnter={() => {
        if (color === "gradient" && window.innerWidth > 767) {
          setHoverGradien(true);
        }
      }}
      onMouseLeave={() => {
        if (color === "gradient") {
          setHoverGradien(false);
        }
      }}
    >
      <button
        className={`${
          color === "accent" ? accentStyles : gradientStyles
        } cursor-pointer w-[23.655vw] max-md:w-full rounded-[2.08vw] max-md:rounded-[8vw] text-(--black-color) font-medium`}
        type="button"
      >
        {children}
      </button>
      {hoverGradient && (
        <div className="absolute w-full h-full triple-gradient--reverse blur-md absolute top-0 rounded-[2.08vw] z-[-1]"></div>
      )}
    </div>
  );
}
