import RightArrow from "../../assets/right-arrow.svg";
import styles from "./Navigation.module.css";

function RightNavigation({ onClick, disabled }) {
  if (disabled) return null;

  return (
    <button className={styles.right} onClick={onClick}>
      <img src={RightArrow} alt="next" />
    </button>
  );
}

export default RightNavigation;
