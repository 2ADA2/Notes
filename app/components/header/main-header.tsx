import SidekickLogo from "./sidekick-logo.svg";
import styles from "./header.module.css";
import NavigationButton from "./ui/navigation/auth-navigation";

const MainHeader = () => {
  return (
    <header className={`${styles.header}`}>
      <div className="text-[10px] flex gap-1 items-center">
        <SidekickLogo /> sidekick
      </div>

      <NavigationButton />
    </header>
  );
};

export default MainHeader;
