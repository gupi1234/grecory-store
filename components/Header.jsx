import React from "react";
import Link from "next/link";
import Image from "next/image";
import Search from "./Search";
import { FaRegHeart } from "react-icons/fa6";

import { HiOutlineShoppingBag } from "react-icons/hi";
import Nav from "./Nav";

const Header = () => {
  return (
    <>
      <div className="hearderWrapper">
        <header className="py-3 border-b-[1px] border-[rgba(0,0,0,0.1)]">
          <div className="container flex items-center justify-between">
            <div className="logo">
              <Link href="/">
                <Image src={"/logo.png"} width={230} height={61} alt="logo" />
              </Link>
            </div>
            <Search />
            <div className="flex items-center gap-5">
              <div className="flex items-center gap-3">
                <Link href={"/login"} className="hover:text-primary">
                  Login
                </Link>
                <span>|</span>
                <Link href={"/Register"} className="hover:text-primary">
                  Register
                </Link>
              </div>
              <div className="flex items-center gap-8 ">
                <Link href={"/wishlist"} className="relative flex group">
                  <span className="bg-[#dc2626] w-6 h-6 text-7 rounded-full flex items-center justify-center text-white absolute -top-[14px] -right-[17px] z-50">
                    3
                  </span>
                  <FaRegHeart
                    size={30}
                    className="text-gray-900 group-hover:text-primary"
                  />
                </Link>
                <Link href={"/cart"} className="relative flex group">
                  <span className="bg-[#dc2626] w-6 h-6 text-7 rounded-full flex items-center justify-center text-white absolute -top-[14px] -right-[17px] z-50">
                    3
                  </span>
                  <HiOutlineShoppingBag
                    size={30}
                    className="text-gray-900 group-hover:text-primary"
                  />
                </Link>
              </div>
            </div>
          </div>
        </header>
        <Nav />
      </div>
    </>
  );
};

export default Header;
