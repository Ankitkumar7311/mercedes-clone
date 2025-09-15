import React from "react";
import video from "../assets/video.mp4";

const Banner = () => {
  
  return (
    <>
      <section className="flex justify-around items-center ">
        <aside className="flex flex-col  items-center ">
          <h1 className="text-[35px] ">DEFINING CLASS since 1886.</h1>
          <p className="mt-2 py-2">
            A lot has changed since the invention of the automobile in 1886.{" "}
            <br /> With each decade, we have been able to further develop the{" "}
            <br /> technology that began with us - and still do today. This is
            how a <br /> car became more than a car.
          </p>

          <button className=" bg-[#1A8BE3] p-[0.8rem] px-8 py-3 mr-80 text-white mt-4 hover:bg-[#006ABC]">
            Learn more
          </button>
        </aside>

        <video
          src={video}
          controls
          autoPlay
          loop
        
          className="h-90 w-150 mt-10"
        ></video>
      </section>

      <section className="flex justify-around items-center mt-4">
        <img
          src="https://www.mercedes-benz.co.in/content/dam/india/passengercars/new-homepage/7798202_DefiningClass_still_KV2_300SL_Gullwing_high_RGB.jpg/1746543608983.jpg?im=Crop,rect=(0,135,1080,810);Resize=(800,600)"
          frameborder="0"
          className="h-90 w-150 mt-10"
        ></img>

        <aside className="flex flex-col  items-center ">
          <h1 className="text-[35px] ">History and brand world.</h1>
          <p className="mt-2 ">
            The Mercedes star is more than just a logo. Mercedes-Benz <br />{" "}
            stands for exciting experiences based on timeless design, <br />{" "}
            cutting-edge technology and attention to detail.
          </p>

          <button className=" bg-[#1A8BE3] p-[0.8rem] px-8 py-3  text-white mt-4 hover:bg-[#006ABC]">
            Learn more
          </button>
        </aside>
      </section>

      <article className="mt-9 ml-23">
        <h1 className="text-[#767676]">Disclaimer</h1>
        <p className="text-[10px] text-[#767676]">
          Accessories, colors and fitments shown may not be a part of standard
          specifications. For detailed technical specification and price of the
          model available in India, please refer to the product
        </p>
        <p className="text-[10px] text-[#767676]">
          brochure or contact the nearest Mercedes-Benz Franchise Partner.
        </p>
      </article>
    </>
  );
};

export default Banner;
