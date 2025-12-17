import Image from "next/image";

function Header() {
  return (
    <header className="fixed w-full left-0 px-[2.5vw]  pb-[2vw] h-(--header-height) flex items-center justify-between text-12 bg-(--color-black)">
      <div className="flex items-end h-full gap-x-[3.89vw]">
        <Image
          src="/images/Logo.svg"
          alt="logo"
          width={185}
          height={41}
          className="w-[12.9vw]"
        />
        <a href="tel:+78006003538" className="text-(--accent-color)">
          + 7 (800) 600-35-38
        </a>
      </div>
      <nav className="h-full">
        <ul className="flex h-full w-[55vw] justify-between items-end">
          <li>
            <a href="#">ТЕХНОЛОГИЯ</a>
          </li>
          <li>
            <a href="#">ПЛАТФОРМА УПРАВЛЕНИЯ</a>
          </li>
          <li>
            <a href="#">ТЕСТ-ДРАЙВ</a>
          </li>
          <li>
            <a href="#">НАША СЕТЬ</a>
          </li>
          <li>
            <a href="#" className="text-(--accent-color)">
              ОСТАВИТЬ ЗАЯВКУ
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}

export default Header;
