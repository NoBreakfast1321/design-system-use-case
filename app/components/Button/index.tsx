import * as React from "react";
import clsx from "clsx";
import { type ButtonProps, buttonTv } from "./tv";
import "../../tokens/button.css";

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (props, ref) => {
    const { className, label, disabled, ...rest } = props;
    const slots = buttonTv({
      ...rest,
      state: disabled ? "disabled" : rest.state,
    });

    return (
      <button
        ref={ref}
        className={clsx(slots.base(), className)}
        disabled={disabled}
        {...rest}
      >
        {label && <span className={clsx(slots.label())}>{label}</span>}
      </button>
    );
  },
);

Button.displayName = "Button";
