"use client";

import { getRandomDelay } from "@/src/utils/getRandomDelay";
import Image from "next/image";
import { CSSProperties, useMemo, useSyncExternalStore } from "react";

interface Props {
  position?: "absolute";
  top?: string;
  left?: string;
}

export const AnimatedImage = ({ position, top, left }: Props) => {
  const cachedDelay = useMemo(() => getRandomDelay(), []);

  const delay = useSyncExternalStore(
    () => () => {},
    () => cachedDelay,
    () => "0s"
  );

  const inlineStyles: CSSProperties = {
    animationDelay: delay,
    position: position,
    top,
    left,
  };

  return (
    <Image
      src="/images/russian-map/light.svg"
      alt="light-image"
      width={160}
      height={160}
      className="w-[11.11vw] h-[11.11vw] max-md:scale-200 animate-lights"
      style={inlineStyles}
    />
  );
};
