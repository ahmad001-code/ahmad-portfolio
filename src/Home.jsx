import React from "react";
import { motion } from "framer-motion";
const Home = () => {
  const medias = [
    {
      id: 1,
      link: "mailto:rahimirokhan@gmail.com",
      image: "/images/email.png",
    },
    {
      id: 2,
      link: "https://www.instagram.com/rahimiahmad43/",
      image: "/images/insta.png",
    },
    {
      id: 3,
      link: "https://www.linkedin.com/in/ahmadullah-rokhan-a4bb7a3a0/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BE9lYZ%2BXoQ9mxSpc8bbVgcg%3D%3D",
      image: "/images/linkedin.png",
    },
    {
      id: 4,
      link: "https://www.facebook.com/ahmad.r.rahimi",
      image: "/images/facebook.png",
    },
  ];
  return (
    <>
      <section id="home">
        <div className=" bg-[#E6E6E6] h-[100vh] ">
          <div className="grid grid-cols-1 grid-rows-2 lg:grid-cols-2 lg:grid-rows-1">
            <div className=" flex flex-col items-center justify-center h-[40vh] lg:h-[80vh] lg:justify-end lg:pb-[100px]">
              <div className="text-left flex flex-col gap-[50px]">
                <motion.div 
                  initial={{ opacity: 0, x: -30 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 2, delay: 0 }}
                  className=""
                >
                  <p className="text-4 font-semibold lg:text-[20px]">
                    Hi, I am
                  </p>
                  <h1 className="font-bold text-[24px] lg: text-[30px] ">
                    Ahmadullah Rahimi
                  </h1>
                  <p className="font-light">
                    Web developer & student at kabul university
                  </p>
                </motion.div>
                <div className="flex gap-5">
                  {medias.map((media) => (
                    <motion.div key={media.id}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 1.5, delay:media.id* 0.2 }}
                      className="flex justify-center lg:justify-start  gap-[30px]  lg:items-center"
                    >
                      <a href={media.link}>
                        <img
                          className="cursor-pointer h-[30px] transform hover:scale-150 transition duration-300"
                          src={media.image}
                          alt="Media"
                        />
                      </a>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>
            <div className=" flex justify-center h-[40vh] lg:h-[100vh] lg:items-center ">
              <img
                className="h-[300px]"
                src="/images/home.png"
                alt="My Photo"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
