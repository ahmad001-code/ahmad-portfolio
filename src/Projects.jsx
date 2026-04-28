import React from "react";

function Projects() {
  const projects = [
    {
      id: 1,
      tittle: "Reiki Website",
      image: "/images/reiki.png",
      desc: "Life coaching web",
    },
 
  ];
  return (
    <>
      <section id="projects">
        <div className="h-[80vh] bg-[#E6E6E6] flex flex-col gap-5 lg:h-[100vh] px-[40px] md:px-[80px] lg:px-[155px]">
          <div className="flex flex-col">
            <h1 className="text-[35px] font-black md:text-[40px] lg:text-[60px]">
              My Projects
            </h1>
            <p className="text-[20px] lg:text-[30px]">
              A sample of my works.
            </p>
          </div>
          <div className=" lg:flex justify-around ">
            {projects.map((project) => (
              <div
                className="flex flex-col gap-3 items-center "
                key={project.id}
              >
                <img
                  className="h-[100px] w-[200px] mt-[40px] md:h-[150px] md:w-[300px] lg:h-[200px] lg:w-[400px]"
                  src={project.image}
                  alt={project.tittle}
                />
                <div className="text-center flex flex-col gap-[10px]">
                  <h2 className="font-extrabold">{project.tittle}</h2>
                  <p>{project.desc}</p>
                  <a
                    className=" border-2 w-[200px] "
                    href="https://myreiki.netlify.app/"
                  >
                    <button className="cursor-pointer w-[100px]">
                      Click to see
                    </button>
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}

export default Projects;
