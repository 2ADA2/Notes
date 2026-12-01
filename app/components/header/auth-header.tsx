import SidekickLogo from "./sidekick-logo.svg";
import styles from "./auth-header.module.css";

const AuthHeader = () => {
  return (
    <header className={styles.authHeader}>
      header
      <SidekickLogo/>
    </header>
  );
};

export default AuthHeader;
