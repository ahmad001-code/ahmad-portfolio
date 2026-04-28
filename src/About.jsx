import React from "react";

function About() {
  return (
    <>
      <section id="about">
        <div className="h-[100%] bg-[#E6E6E6] px-[40px] md:px-[80px] lg:px-[155px] pb-[70px]">
          <div className="  flex flex-col gap-[40px] ">
            <div className="felx flex-col justify-center">
              <h2 className="text-[35px] font-black md:text-[40px] lg:text-[60px]">About me</h2>
              <p className="text-[20px]">Who I Am</p>
            </div>
            <div className="felx flex-col md:grid md:grid-cols-2 md:grid-rows-1">
              <div className="justify-center mb-[30px] items-center text-justify">
                My name is
                <samp className="font-bold"> Ahmadullah Rahimi</samp> , and I am
                from Afghanistan. Currently I am studying computer science in
                Kabul university. I graduated from school in 2023 and got
                accepted into Kabul University through the kankor exam. During
                my time at university, my interest grew in web development and I
                started working in this feild. Now I am a frontend developer and
                am working in this feild. My goal is to become a full stack web
                developer. Besides web development, I want to become an AI
                specialist in the future.I have skills like: Problem solving,
                fast learning, teamwork, management and etc. <br /> <br /> I
                have been interested in techenology since childhood and always
                thought how different things work. In school my teachers and my
                family were aware about my skills in techenology so they adviced
                me to choose this feild.
              </div>
              <div className="flex justify-center md:justify-end md:items-start">
                <img
                  className=" h-[270px] w-[250px] md:h-[300px] md:w-[250px] lg:h-[380px] lg:w-[300px]"
                  src="/images/me.png"
                  alt=""
                />
              </div>
            </div>

            <div className="flex flex-col gap-[20px] w-[100%]">
              <h2 className="text-center font-bold text-[20px]">
                Skills & Tools I use
              </h2>
              <div className=" flex gap-[40px] w-[100%] justify-center">
                <img className="h-[30px] w-[30px] md:h-[50px] md:w-[50px]" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/html5/html5-original-wordmark.svg" />

                <img className="h-[30px] w-[30px] md:h-[50px] md:w-[50px]" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/css3/css3-original-wordmark.svg" />

                <img className="h-[30px] w-[30px] md:h-[50px] md:w-[50px]" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" />

                <img className="h-[30px] w-[30px] md:h-[50px] md:w-[50px]" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original-wordmark.svg" />

                <img className="h-[30px] w-[30px] md:h-[50px] md:w-[50px]" src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg" />
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
