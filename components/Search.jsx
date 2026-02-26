import React from "react";
import { IoSearchOutline } from "react-icons/io5";

const Search = () => {
  return (
    <div className="search bg-[#E6E6E6] w-[600px] h-[50px] rounded-lg px-4 relative border border-[rgba(0,0,0,0.1)] hover:border-[rgba(0,0,0,0.2)]">
      <input
        type="text"
        placeholder="Search for products..."
        className="w-full h-full outline-none border-0"
      />
      <button className="w-10 h-10 rounded-full cursor-pointer absolute top-[5px] right-2 z-50 flex items-center justify-center hover:bg-gray-300">
        <IoSearchOutline size={25} />
      </button>
    </div>
  );
};

export default Search;
