import Button from "../Button/Button";
import Logo from "../Logo/Logo";
import Search from "../Search/Search";
import styles from "./Navbar.module.css";

function Navbar({ searchData }) {
  return (
    <nav className={styles.navbar}>
      {/* IMPORTANT: direct wrapper around img */}
      <div className={styles.logoWrapper}>
        <Logo />
      </div>

      <Search
        placeholder="Search a song of your choice"
        searchData={searchData}
      />

      <Button text="Give Feedback" />
    </nav>
  );
}

export default Navbar;
