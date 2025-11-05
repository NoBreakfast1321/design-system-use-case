import { tv, type VariantProps } from "tailwind-variants";

export const buttonTv = tv({
  slots: {
    base: [
      "rounded-[--buttonSlotsBaseBorderRadius]",
      "outline-[--buttonSlotsBaseOutlineWidth]",
      "outline-[--buttonSlotsBaseOutlineColor]",
      "-outline-offset-[--buttonSlotsBaseOutlineOffset]",
      "inline-flex",
      "items-center",
      "justify-center",
      "cursor-pointer",
      "transition-colors",
      "focus-visible:outline",
      "disabled:pointer-events-none",
    ],
    label: [
      "text-[--buttonSlotsLabelTypography]",
      "font-[--buttonSlotsLabelFontWeight]",
    ],
  },
  variants: {
    size: {
      "24dp": {
        base: [
          "px-[--buttonVariantsSize24dpBasePx]",
          "h-[--buttonVariantsSize24dpBaseHeight]",
          "gap-[--buttonVariantsSize24dpBaseGap]",
        ],
        label: [
          "text-[--buttonVariantsSize24dpLabelTypography]",
          "font-[--buttonVariantsSize24dpLabelFontWeight]",
        ],
      },
      "32dp": {
        base: [
          "px-[--buttonVariantsSize32dpBasePx]",
          "h-[--buttonVariantsSize32dpBaseHeight]",
          "gap-[--buttonVariantsSize32dpBaseGap]",
        ],
        label: [
          "text-[--buttonVariantsSize32dpLabelTypography]",
          "font-[--buttonVariantsSize32dpLabelFontWeight]",
        ],
      },
      "36dp": {
        base: [
          "px-[--buttonVariantsSize36dpBasePx]",
          "h-[--buttonVariantsSize36dpBaseHeight]",
          "gap-[--buttonVariantsSize36dpBaseGap]",
        ],
        label: [
          "text-[--buttonVariantsSize36dpLabelTypography]",
          "font-[--buttonVariantsSize36dpLabelFontWeight]",
        ],
      },
      "40dp": {
        base: [
          "px-[--buttonVariantsSize40dpBasePx]",
          "h-[--buttonVariantsSize40dpBaseHeight]",
          "gap-[--buttonVariantsSize40dpBaseGap]",
        ],
        label: [
          "text-[--buttonVariantsSize40dpLabelTypography]",
          "font-[--buttonVariantsSize40dpLabelFontWeight]",
        ],
      },
      "48dp": {
        base: [
          "px-[--buttonVariantsSize48dpBasePx]",
          "h-[--buttonVariantsSize48dpBaseHeight]",
          "gap-[--buttonVariantsSize48dpBaseGap]",
        ],
        label: [
          "text-[--buttonVariantsSize48dpLabelTypography]",
          "font-[--buttonVariantsSize48dpLabelFontWeight]",
        ],
      },
      "56dp": {
        base: [
          "px-[--buttonVariantsSize56dpBasePx]",
          "h-[--buttonVariantsSize56dpBaseHeight]",
          "gap-[--buttonVariantsSize56dpBaseGap]",
        ],
        label: [
          "text-[--buttonVariantsSize56dpLabelTypography]",
          "font-[--buttonVariantsSize56dpLabelFontWeight]",
        ],
      },
    },
    style: {
      filled: {},
      outlined: {
        base: [
          "outline-[--buttonVariantsStyleOutlinedBaseOutlineWidth]",
          "-outline-offset-[--buttonVariantsStyleOutlinedBaseOutlineOffset]",
        ],
      },
      tonal: {},
      text: {},
    },
    semantic: {
      brand: {},
      info: {},
      error: {},
      warning: {},
      success: {},
      neutral: {},
    },
    state: {
      default: {},
      hover: {},
      focus: {},
      active: {},
      disabled: {},
    },
  },
  compoundVariants: [
    // Filled variants
    {
      style: "filled",
      semantic: "brand",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndSemanticBrandBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndSemanticBrandLabelColor]",
      },
    },
    {
      style: "filled",
      semantic: "info",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndSemanticInfoBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndSemanticInfoLabelColor]",
      },
    },
    {
      style: "filled",
      semantic: "error",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndSemanticErrorBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndSemanticErrorLabelColor]",
      },
    },
    {
      style: "filled",
      semantic: "warning",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndSemanticWarningBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndSemanticWarningLabelColor]",
      },
    },
    {
      style: "filled",
      semantic: "success",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndSemanticSuccessBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndSemanticSuccessLabelColor]",
      },
    },
    {
      style: "filled",
      semantic: "neutral",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndSemanticNeutralBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndSemanticNeutralLabelColor]",
      },
    },
    // Outlined variants
    {
      style: "outlined",
      semantic: "brand",
      class: {
        base: "outline-[--buttonCompoundVariantsStyleOutlinedAndSemanticBrandBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndSemanticBrandLabelColor]",
      },
    },
    {
      style: "outlined",
      semantic: "info",
      class: {
        base: "outline-[--buttonCompoundVariantsStyleOutlinedAndSemanticInfoBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndSemanticInfoLabelColor]",
      },
    },
    {
      style: "outlined",
      semantic: "error",
      class: {
        base: "outline-[--buttonCompoundVariantsStyleOutlinedAndSemanticErrorBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndSemanticErrorLabelColor]",
      },
    },
    {
      style: "outlined",
      semantic: "warning",
      class: {
        base: "outline-[--buttonCompoundVariantsStyleOutlinedAndSemanticWarningBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndSemanticWarningLabelColor]",
      },
    },
    {
      style: "outlined",
      semantic: "success",
      class: {
        base: "outline-[--buttonCompoundVariantsStyleOutlinedAndSemanticSuccessBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndSemanticSuccessLabelColor]",
      },
    },
    {
      style: "outlined",
      semantic: "neutral",
      class: {
        base: "outline-[--buttonCompoundVariantsStyleOutlinedAndSemanticNeutralBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndSemanticNeutralLabelColor]",
      },
    },
    // Tonal variants
    {
      style: "tonal",
      semantic: "brand",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndSemanticBrandBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndSemanticBrandLabelColor]",
      },
    },
    {
      style: "tonal",
      semantic: "info",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndSemanticInfoBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndSemanticInfoLabelColor]",
      },
    },
    {
      style: "tonal",
      semantic: "error",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndSemanticErrorBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndSemanticErrorLabelColor]",
      },
    },
    {
      style: "tonal",
      semantic: "warning",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndSemanticWarningBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndSemanticWarningLabelColor]",
      },
    },
    {
      style: "tonal",
      semantic: "success",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndSemanticSuccessBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndSemanticSuccessLabelColor]",
      },
    },
    {
      style: "tonal",
      semantic: "neutral",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndSemanticNeutralBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndSemanticNeutralLabelColor]",
      },
    },
    // Text variants
    {
      style: "text",
      semantic: "brand",
      class: {
        label:
          "text-[--buttonCompoundVariantsStyleTextAndSemanticBrandLabelColor]",
      },
    },
    {
      style: "text",
      semantic: "info",
      class: {
        label:
          "text-[--buttonCompoundVariantsStyleTextAndSemanticInfoLabelColor]",
      },
    },
    {
      style: "text",
      semantic: "error",
      class: {
        label:
          "text-[--buttonCompoundVariantsStyleTextAndSemanticErrorLabelColor]",
      },
    },
    {
      style: "text",
      semantic: "warning",
      class: {
        label:
          "text-[--buttonCompoundVariantsStyleTextAndSemanticWarningLabelColor]",
      },
    },
    {
      style: "text",
      semantic: "success",
      class: {
        label:
          "text-[--buttonCompoundVariantsStyleTextAndSemanticSuccessLabelColor]",
      },
    },
    {
      style: "text",
      semantic: "neutral",
      class: {
        label:
          "text-[--buttonCompoundVariantsStyleTextAndSemanticNeutralLabelColor]",
      },
    },
    // Disabled states
    {
      state: "disabled",
      style: "filled",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleFilledAndStateDisabledBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleFilledAndStateDisabledLabelColor]",
      },
    },
    {
      state: "disabled",
      style: "outlined",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleOutlinedAndStateDisabledBaseBgColor] outline-[--buttonCompoundVariantsStyleOutlinedAndStateDisabledBaseOutlineColor]",
        label:
          "text-[--buttonCompoundVariantsStyleOutlinedAndStateDisabledLabelColor]",
      },
    },
    {
      state: "disabled",
      style: "tonal",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTonalAndStateDisabledBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTonalAndStateDisabledLabelColor]",
      },
    },
    {
      state: "disabled",
      style: "text",
      class: {
        base: "bg-[--buttonCompoundVariantsStyleTextAndStateDisabledBaseBgColor]",
        label:
          "text-[--buttonCompoundVariantsStyleTextAndStateDisabledLabelColor]",
      },
    },
  ],
  defaultVariants: {
    size: "40dp",
    style: "filled",
    semantic: "brand",
    state: "default",
  },
});

export type ButtonTvProps = Omit<VariantProps<typeof buttonTv>, "children">;

export type NativeButtonProps = React.ComponentPropsWithRef<"button">;

export type ButtonOwnProps = {
  label: string;
};

export type ButtonProps = ButtonTvProps & NativeButtonProps & ButtonOwnProps;
