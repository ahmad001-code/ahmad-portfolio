import React from "react";

function Footer() {
  const medias = [
    { link: "mailto:rahimirokhan@gmail.com", image: "/images/email2.png" },
    {
      link: "https://www.instagram.com/rahimiahmad43/",
      image: "/images/insta2.png",
    },
    {
      link: "https://www.linkedin.com/in/ahmadullah-rokhan-a4bb7a3a0/?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_view_base%3BE9lYZ%2BXoQ9mxSpc8bbVgcg%3D%3D",
      image: "/images/in2.png",
    },
    {
      link: "https://www.facebook.com/ahmad.r.rahimi",
      image: "/images/facebook2.png",
    },
  ];
  return (
    <div className="bg-black h-[20vh] flex flex-col justify-around items-center md:flex-row">
      <div className="text-[#EFEFEF]">
        Developed by <span className="font-black">Ahmadullah Rahimi.</span>
      </div>
      <div className="flex gap-5 justify-center">
        {medias.map((media) => (
          <div className="">
            <a href={media.link}>
              <img
                className="h-[70px] w-[70px]"
                src={media.image}
                alt="Media"
              />
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Footer;
