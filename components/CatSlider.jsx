"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/navigation";
import { Navigation } from "swiper/modules";
import Link from "next/link";

const CatSlider = () => {
  return (
    <div className="py-4">
      <div className="container">
        <Swiper
          slidesPerView={10}
          spaceBetween={20}
          navigation={true}
          modules={[Navigation]}
          className="mySwiper"
        >
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-1.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Fruits & Vegetables
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-2.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Meats & Seafood
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-4.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Breaksfast & Dairy
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-5.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Breads & Bakery
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-6.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Beverages
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-7.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Frozen Foods
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-8.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Biscuits & Snacks
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-9.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Grocery & Staples
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center  group-hover:bg-gray-100 transition">
                <img
                  src="/cat-10.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Baby & Pregnancy
              </h4>
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link href={"/"} className="group">
              <div className="bg-white p-3 w-full h-[110px] rounded-md shadow-md flex items-center justify-center transition group-hover:bg-gray-100">
                <img
                  src="/cat-11.png"
                  alt="category"
                  className="w-16 h-16 object-contain transition group-hover:scale-105"
                />
              </div>
              <h4 className="text-[15px] font-[600] text-center mt-3 text-gray-700 group-hover:text-primary">
                Healthcare
              </h4>
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </div>
  );
};

export default CatSlider;
