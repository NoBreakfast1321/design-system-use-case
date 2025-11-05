import clsx from "clsx";
import { type ButtonProps, buttonTv } from "./tv";

export const Button = ({ label, className, ...restProps }: ButtonProps) => {
  const slots = buttonTv(restProps);

  return (
    <button className={clsx(slots.base, className)} {...restProps}>
      {label}
    </button>
  );
};
