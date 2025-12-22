import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function AccentCard({ children }: Props) {
  return (
    <li className="accent-card w-full flex flex-col justify-between max-md:h-[58.67vw] max-md:!p-[4vw]">
      {children}
    </li>
  );
}
