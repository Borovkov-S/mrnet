"use client";

import { Dispatch, SetStateAction } from "react";

interface Props {
  isOpen: boolean;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
}

export function BurgerButton({ isOpen, setIsOpen }: Props) {
  return (
    <button
      className="md:hidden relative w-[7.47vw] h-[3.73vw] transition-colors duration-200 "
      onClick={() => setIsOpen(!isOpen)}
    >
      <span
        className={`
            absolute block h-[0.27vw] w-full bg-(--accent-color)
            duration-500 
            ${isOpen ? "rotate-45 " : "top-0"}
          `}
      ></span>
      <span
        className={`
            absolute block h-[0.27vw] w-full bg-(--accent-color)
            duration-500 
            ${isOpen ? "-rotate-45" : "bottom-0"}
          `}
      ></span>
    </button>
  );
}
