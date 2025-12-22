import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function SectionTitle({ children }: Props) {
  return <h2 className="text-32 max-md:!text-[6.40vw] max-md:!leading-[8.53vw] mb-[2.22vw]">{children}</h2>;
}
