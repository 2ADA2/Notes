import { FunctionComponent, InputHTMLAttributes } from "react";
import styles from "./input.module.css";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
  icon?: React.ReactNode;
  title?: string;
}

const Input: FunctionComponent<InputProps> = ({
  error,
  icon,
  title,
  ...props
}) => {
  return (
    <div className={styles.inputContainer}>
      {title && icon && (
        <div className={styles.inputHeader}>
          {icon}
          <span>{title}</span>
        </div>
      )}
      <input {...props} className={styles.input}/>
    </div>
  );
};

export default Input;
