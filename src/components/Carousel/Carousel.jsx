import { useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";

import LeftNavigation from "./LeftNavigation";
import RightNavigation from "./RightNavigation";
import styles from "./Carousel.module.css";

function Carousel({ items, renderItem }) {
  const [swiperRef, setSwiperRef] = useState(null);
  const [isBeginning, setIsBeginning] = useState(true);
  const [isEnd, setIsEnd] = useState(false);

  return (
    <div className={styles.wrapper}>
      <LeftNavigation
        onClick={() => swiperRef.slidePrev()}
        disabled={isBeginning}
      />

      <Swiper
        onSwiper={setSwiperRef}
        onSlideChange={(swiper) => {
          setIsBeginning(swiper.isBeginning);
          setIsEnd(swiper.isEnd);
        }}
        spaceBetween={20}
        breakpoints={{
          640: { slidesPerView: 2 },
          768: { slidesPerView: 3 },
          1024: { slidesPerView: 5 },
        }}
      >
        {items.map((item) => (
          <SwiperSlide key={item.id}>
            {renderItem(item)}
          </SwiperSlide>
        ))}
      </Swiper>

      <RightNavigation
        onClick={() => swiperRef.slideNext()}
        disabled={isEnd}
      />
    </div>
  );
}

export default Carousel;
