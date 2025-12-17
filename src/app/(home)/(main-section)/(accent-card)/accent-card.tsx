import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function AccentCard({ children }: Props) {
  return (
    <li className="accent-card w-full flex flex-col justify-between">
      {children}
    </li>
  );
}
