import LeftArrow from "../../assets/left-arrow.svg";
import styles from "./Navigation.module.css";

function LeftNavigation({ onClick, disabled }) {
  if (disabled) return null;

  return (
    <button className={styles.left} onClick={onClick}>
      <img src={LeftArrow} alt="previous" />
    </button>
  );
}

export default LeftNavigation;
