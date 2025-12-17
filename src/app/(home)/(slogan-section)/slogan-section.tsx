import { SectionTitle } from "@/src/components/section-title/SectionTitle";
import Image from "next/image";

export function SloganSection() {
  return (
    <div className="flex gap-x-(--gap-basis) mt-[5vw]">
      <div className="w-full">
        <SectionTitle>НЕ БАЛАНСИРУЕМ</SectionTitle>
        <Image
          src="/images/slogan/1.png"
          alt="image"
          width={678}
          height={452}
          unoptimized={true}
          className="w-full"
        />
      </div>
      <div className="w-full">
        <SectionTitle>А СУММИРУЕМ</SectionTitle>
        <Image
          src="/images/slogan/2.png"
          alt="image"
          width={678}
          height={452}
          unoptimized={true}
          className="w-full"
        />
      </div>
    </div>
  );
}
