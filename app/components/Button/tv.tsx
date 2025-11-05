import { type VariantProps, tv } from "tailwind-variants";
import React from "react";

export const buttonTv = tv({
  slots: {
    base: "px-4 py-2 rounded-md font-medium focus:outline-none focus:ring-2 focus:ring-offset-2",
  },
});

export type ButtonTvProps = VariantProps<typeof buttonTv>;

export type NativeButtonProps = Omit<
  React.ComponentPropsWithRef<"button">,
  "children"
>;

export type ButtonOwnProps = {
  label: string;
};

export type ButtonProps = ButtonTvProps & NativeButtonProps & ButtonOwnProps;
