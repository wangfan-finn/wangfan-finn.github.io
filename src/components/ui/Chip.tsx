import type { ReactNode } from 'react';

type ChipProps = {
  children: ReactNode;
};

const Chip = ({ children }: ChipProps) => (
  <span className="rounded-full bg-[#7EE3D8]/20 px-3 py-1 text-[10px] font-bold tracking-wider text-[#005047] uppercase">
    {children}
  </span>
);

export default Chip;
