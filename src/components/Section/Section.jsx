import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../Card/Card";
import Carousel from "../Carousel/Carousel";
import Grid from "../Grid/Grid";
import styles from "./Section.module.css";

function Section({ title, apiUrl, isSongsSection = false }) {
  const [data, setData] = useState([]);
  const [collapsed, setCollapsed] = useState(true);

  useEffect(() => {
    async function fetchData() {
      const response = await axios.get(apiUrl);
      setData(response.data);
    }
    fetchData();
  }, [apiUrl]);

  const toggleCollapse = () => {
    setCollapsed((prev) => !prev);
  };

  return (
    <section className={styles.section}>
      <div className={styles.header}>
        <h3>{title}</h3>

        {!isSongsSection && (
          <button className={styles.toggle} onClick={toggleCollapse}>
            {collapsed ? "Show All" : "Collapse"}
          </button>
        )}
      </div>

      {/* ⭐ THIS PART IS THE MOST IMPORTANT */}
      {collapsed ? (
        <Carousel
          items={data}
          renderItem={(item) => <Card data={item} />}
        />
      ) : (
        <Grid
          items={data}
          renderItem={(item) => <Card data={item} />}
        />
      )}
    </section>
  );
}

export default Section;


// import { useEffect, useState } from "react";
// import axios from "axios";
// import Card from "../Card/Card";
// import Carousel from "../Carousel/Carousel";
// import styles from "./Section.module.css";

// // function Section({ title, apiUrl }) {
// //   const [data, setData] = useState([]);
// //   const [collapsed, setCollapsed] = useState(false);

// //   useEffect(() => {
// //     axios.get(apiUrl).then((res) => setData(res.data));
// //   }, [apiUrl]);

// //   return (
// //     <section className={styles.section}>
// //       <div className={styles.header}>
// //         <h3>{title}</h3>
// //         <button
// //           className={styles.toggle}
// //           onClick={() => setCollapsed(!collapsed)}
// //         >
// //           {collapsed ? "Show All" : "Collapse"}
// //         </button>
// //       </div>

// //       {collapsed ? (
// //         <Carousel
// //           items={data}
// //           renderItem={(album) => <Card data={album} />}
// //         />
// //       ) : (
// //         <div className={styles.grid}>
// //           {data.map((album) => (
// //             <Card key={album.id} data={album} />
// //           ))}
// //         </div>
// //       )}
// //     </section>
// //   );
// // }

// function Section({ title, children, hideToggle = false }) {
//   const [collapsed, setCollapsed] = useState(true);

//   return (
//     <section>
//       <div className={styles.header}>
//         <h3>{title}</h3>

//         {!hideToggle && (
//           <span onClick={() => setCollapsed(!collapsed)}>
//             {collapsed ? "Show All" : "Collapse"}
//           </span>
//         )}
//       </div>

//       {children}
//     </section>
//   );
// }


// export default Section;
