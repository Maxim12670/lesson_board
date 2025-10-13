import type { ComponentProps } from "react";
import styles from "./Icon.module.scss";

type IconName =
  | "search"
  | "chevron-up"
  | "chevron-down"
  | "check"
  | "arrow-up-right"
  | "close"
  | "arrow-right"
  | "arrow-left";

interface IconProps extends ComponentProps<"svg"> {
  name: IconName;
  size?: number;
  className?: string;
}

const Icon = ({ name, size = 24, className = "", ...props }: IconProps) => {
  return (
    <svg
      className={`${styles.icons} ${className}`}
      style={{
        width: size,
        height: size,
      }}
      {...props}
    >
      <use href={`/sprite.svg#${name}`} />
    </svg>
  );
};

export default Icon;
