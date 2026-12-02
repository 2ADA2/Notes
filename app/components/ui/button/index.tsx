import React, { FC } from "react";
import styles from "./button.module.css";

interface ButtonProps extends React.PropsWithChildren {
  className?: string;
}

const Button: FC<ButtonProps> = ({ children, className }) => {
  return <button className={styles.button}>{children}</button>;
};

export default Button;
