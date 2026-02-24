import styles from "./Navigation.module.css";

function LeftNav() {
  return <button className={`swiper-button-prev-custom ${styles.left}`} />;
}

export default LeftNav;
