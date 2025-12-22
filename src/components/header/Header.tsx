"use client";

import Image from "next/image";
import { BurgerButton } from "../burger-button/burger-button";
import { useState } from "react";

function Header() {
  const [menuIsOpen, setMenuIsOpen] = useState<boolean>(false);
  return (
    <>
      <header className=" fixed w-full top-0 left-0 px-[2.5vw] max-md:px-[5.33vw] pb-[2vw] h-(--header-height) max-md:h-[28vw] flex items-center justify-between text-12 bg-(--color-black) z-300">
        <div className="flex items-end h-full gap-[3.89vw] max-md:flex-col max-md:justify-center">
          <a href="#">
            <Image
              src="/images/Logo.svg"
              alt="logo"
              width={185}
              height={41}
              className="w-[12.9vw] max-md:w-[44.53vw]"
            />
          </a>
          <a
            href="tel:+78006003538"
            className="text-(--accent-color) max-md:text-[3.73vw] max-md:leading-[140%]"
          >
            + 7 (800) 600-35-38
          </a>
        </div>
        <nav className="h-full max-md:hidden">
          <ul className="flex h-full w-[55vw] justify-between items-end">
            <li>
              <a href="#technology" className="hover:underline">
                ТЕХНОЛОГИЯ
              </a>
            </li>
            <li>
              <a href="#possibility" className="hover:underline">
                ПЛАТФОРМА УПРАВЛЕНИЯ
              </a>
            </li>
            <li>
              <a href="#solution" className="hover:underline">
                ТЕСТ-ДРАЙВ
              </a>
            </li>
            <li>
              <a href="#russian-map" className="hover:underline">
                НАША СЕТЬ
              </a>
            </li>
            <li>
              <a href="#form" className="text-(--accent-color) hover:underline">
                ОСТАВИТЬ ЗАЯВКУ
              </a>
            </li>
          </ul>
        </nav>
        <BurgerButton setIsOpen={setMenuIsOpen} isOpen={menuIsOpen} />
      </header>
      {menuIsOpen && (
        <nav className="fixed left-0 top-[28vw] h-[100vh] w-full bg-(--black-color) z-1000 md:hidden">
          <ul className="text-[5vw] flex flex-col gap-y-[5vw] pt-[20vw] items-center" onClick={() => setMenuIsOpen((prev) => !prev)}>
            <li>
              <a href="#technology" className="hover:underline">
                ТЕХНОЛОГИЯ
              </a>
            </li>
            <li>
              <a href="#possibility" className="hover:underline">
                ПЛАТФОРМА УПРАВЛЕНИЯ
              </a>
            </li>
            <li>
              <a href="#solution" className="hover:underline">
                ТЕСТ-ДРАЙВ
              </a>
            </li>
            <li>
              <a href="#russian-map" className="hover:underline">
                НАША СЕТЬ
              </a>
            </li>
            <li>
              <a href="#form" className="text-(--accent-color) hover:underline">
                ОСТАВИТЬ ЗАЯВКУ
              </a>
            </li>
          </ul>
        </nav>
      )}
    </>
  );
}

export default Header;
