import SidekickLogo from "./sidekick-logo.svg";
import styles from "./header.module.css";

const MainHeader = () => {
  return (
    <header className={`${styles.header}`}>
      <div>
        <SidekickLogo /> sidekick
      </div>
    </header>
  );
};

export default MainHeader;
