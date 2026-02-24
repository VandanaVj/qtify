import styles from "./Grid.module.css";

function Grid({ items, renderItem }) {
  return (
    <div className={styles.grid}>
      {items.map((item) => renderItem(item))}
    </div>
  );
}

export default Grid;
