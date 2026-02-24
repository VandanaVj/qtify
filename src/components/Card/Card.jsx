import { Chip } from "@mui/material";
import styles from "./Card.module.css";

function Card({ data, type = "album" }) {
  return (
    <div className={styles.card}>
      <div className={styles.imageWrapper}>
        <img src={data.image} alt={data.title} />
      </div>

      <div className={styles.cardFooter}>
        <Chip
          label={
            type === "song"
              ? `${data.likes} Likes`
              : `${data.follows} Follows`
          }
          size="small"
          className={styles.chip}
        />
        <p className={styles.title}>{data.title}</p>
      </div>
    </div>
  );
}


export default Card;
