import SidekickLogo from "./sidekick-logo.svg";
import styles from "./header.module.css";

const AuthHeader = () => {
  return (
    <header className={`${styles.header}`}>
      <div className='text-[10px] flex gap-1 items-center'>
        <SidekickLogo /> sidekick
      </div>
    </header>
  );
};

export default AuthHeader;
