import clsx from "clsx";

export type CatalystAppProps = React.ComponentPropsWithoutRef<"div">;

export const CatalystApp = ({ className, ...restProps }: CatalystAppProps) => {
  return <div {...restProps} className={clsx(className, "catalyst-app")} />;
};
