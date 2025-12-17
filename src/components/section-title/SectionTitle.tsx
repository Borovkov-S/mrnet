import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function SectionTitle({ children }: Props) {
  return <h2 className="text-32 mb-[2.22vw]">{children}</h2>;
}
