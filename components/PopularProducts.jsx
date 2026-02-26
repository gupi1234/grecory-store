"use client";

import React from "react";

import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Box from "@mui/material/Box";

const PopularProducts = () => {
  const [value, setValue] = React.useState(0);

  const handleChange = (event, newValue) => {
    setValue(newValue);
  };

  return (
    <section className="bg-[#f1f1f1] py-5">
      <div className="container">
        <div className="flex items-center justify-between">
          <div className="cal1 w-[30%]">
            <h2 className="text-[25px] text-gray-500 font-600">
              popular products
            </h2>
            <p className="text-[16px] text-gray-800">
              Do not miss the current offers
            </p>
          </div>
          <div className="col2 w-[70%] flex items-center justify-end">
            <Tabs
              value={value}
              onChange={handleChange}
              variant="scrollable"
              scrollButtons="auto"
              aria-label="scrollable auto tabs example"
            >
              <Tab label="Breads & Bakery" />
              <Tab label="Breads & Bakery" />
              <Tab label="Breaksfast & Dairy" />
              <Tab label="Meats & Seafood" />
              <Tab label="Fruits & Vegetables" />
            </Tabs>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PopularProducts;
