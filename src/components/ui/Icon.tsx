type IconProps = {
  name: string;
  className?: string;
};

const Icon = ({ name, className = '' }: IconProps) => (
  <span className={`material-symbols-outlined ${className}`.trim()} aria-hidden>
    {name}
  </span>
);

export default Icon;
