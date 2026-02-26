"use client";

import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";
import { Navigation, Autoplay } from "swiper/modules";

const HomeSlider = () => {
  return (
    <div className="homeSlider">
      <div className="container">
        <Swiper
          navigation={true}
          modules={[Navigation, Autoplay]}
          autoplay={{ delay: 3000 }}
          className="mySwiper"
        >
          <SwiperSlide>
            <Image src="/slide-1.png" alt="slide-1" width={1600} height={514} />
          </SwiperSlide>

          <SwiperSlide>
            <Image src="/slide2.webp" alt="slide-1" width={1600} height={514} />
          </SwiperSlide>

          <SwiperSlide>
            <Image src="/slide3.webp" alt="slide-1" width={1600} height={514} />
          </SwiperSlide>

          <SwiperSlide>
            <Image src="/slide-1.png" alt="slide-1" width={1600} height={514} />
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default HomeSlider;
