import React from "react";

function Contact() {
  const contacts = [
    { tittle: "Name", type:"text" },
    { tittle: "Email", type: "email" },
    { tittle: "Subject" , type: "text" },
    { tittle: "Message" , type: "textarea" },
  ];

  return (
    <>
      <section id="contact">
        <div className="h-[100%] gap-[30px] bg-[#E6E6E6] py-[70px] px-[40px] md:px-[80px] lg:px-[155px] lg:grid grid-cols-2 grid-rows-1">
          <div className="flex flex-col gap-[30px]">
            <div>
              <h2 className="font-black text-[35px]">contact</h2>
              <p className="">
                If you want to say anything to me, feel free to contact me on
                the form below.
              </p>
            </div>
            <form className="flex flex-col gap-[20px]" action="">
              <div className="flex flex-col gap-2">
                {contacts.map((contact) => (
                  <div>
                    <p className="font-bold">{contact.tittle}</p>{" "}
                    <input
                      className="border-2 w-[250px] md:w-[300px] lg:w-[400px]"
                      type="text"
                    />
                  </div>
                ))}
                <div className="flex flex-col gap-6">
                
                  <button className="font-bold cursor-pointer border-2 w-[170px]">
                    Send Message
                  </button>
                </div>
              </div>
            </form>
          </div>

          <div className=" justify-center items-end hidden lg:flex">
            <img
              className=" h-[400px] "
              src="/images/contact-image.png"
              alt=""
            />
          </div>
        </div>
      </section>
    </>
  );
}

export default Contact;
