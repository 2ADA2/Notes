import React, { FC } from "react";

interface ButtonProps extends React.PropsWithChildren {
  className?: string;
}

const Button: FC<ButtonProps> = ({ children, className }) => {
  return <button className={`${className} h-[44px] w-full text-(--color-primary-static) bg-(--color-accent) rounded-[8px]`}>{children}</button>;
};

export default Button;
