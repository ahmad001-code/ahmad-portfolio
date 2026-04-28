import React, { useState } from "react";
import { Link } from "react-router-dom";

const Header = () => {
  const [show, setShow] = useState(false);
  return (
    <>
      <div className="bg-[#E6E6E6] px-[40px] md:px-[80px] lg:px-[155px]">
        <div className=" flex justify-between">
          <div className="flex items-center">
            <img
              className="h-[150px] w-[150px] lg:h-[200px] lg:w-[200px]"
              src="/images/logo.png"
              alt="logo"
            />
          </div>

          <div className="flex items-center">
            <img
              className="h-[40px] w-[40px] cursor-pointer md:hidden"
              src="images/menu.svg"
              alt="menu"
              onClick={() => setShow((prev) => !prev)}
            />
          </div>

          <nav className="hidden md:flex md:gap-[35px] lg:gap-[40px] font-light items-center ">
            <a className="cursor-pointer" href="#home">
              HOME
            </a>
            <a className="cursor-pointer" href="#projects">
              PROJECTS
            </a>
            <a className="cursor-pointer" href="#about">
              ABOUT
            </a>
            <a className="cursor-pointer" href="#contact">
              CONTACT
            </a>
            <div className="h-[40px] w-[40px] bg-black rounded-[20px] relative">
              <img
                className="cursor-pointer h-[25px] w-[25px] absolute top-[8px] left-[5px]"
                src="/images/moon1.png"
                alt="moon1"
              />
            </div>
          </nav>
        </div>
        <nav
          className={` ${show ? `flex` : `hidden`} md:hidden text-[12px] font-light mt-[20px] flex flex-col gap-[20px] items-center justify-center absolute top-[100px] left-0 text-white bg-black w-[100%] h-[230px]`}
        >
          <a className="cursor-pointer" href="#home">
            HOME
          </a>
          <a className="cursor-pointer" href="#projects">
            PROJECTS
          </a>
          <a className="cursor-pointer" href="#about">
            ABOUT
          </a>
          <a className="cursor-pointer" href="#contact">
            CONTACT
          </a>
        </nav>
        <div className="h-full "></div>
      </div>
    </>
  );
};

export default Header;
