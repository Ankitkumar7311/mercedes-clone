import React from "react";
import Footer from "./Footer";

const Home = () => {
  return (
    <>
      <section className="min-h-screen w-full bg-[url('https://www.mercedes-benz.co.in/content/dam/retail/india/dreamdays_banner.jpg/1756814273488.jpg?im=Crop,rect=(5,0,3829,1702);Resize=(2730,1213)')] bg-cover bg-center flex flex-col items-center justify-center text-white">
        <aside className="flex flex-col items-center justify-center mr-230 mb-40">
          <h2 className="text-[50px]">
            Dream Days by <br /> Mercedes-Benz
          </h2>

          <p className="ml-13 ">
            This festive season drive home the Mercedes-Benz of your dreams.
          </p>
        </aside>

        <aside className="mr-280  -mt-35">
          <button className=" bg-[#1A8BE3] p-[0.8rem] px-8 py-3 hover:bg-[#006ABC]">
            Learn more
          </button>
        </aside>

        <section className=" text-[28px] flex flex-row  items-center mr-6  -mb-90  gap-0.5">
          <h2 className="bg-black/80 p-3 shadow-xl/30 ">Mercedes-Benz</h2>
          <h2 className="bg-white text-black px-9 py-3 shadow-xl/30 hover:bg-[#F1F5F7]  ">AMG</h2>
          <h2 className="bg-white text-black  px-9 py-3 shadow-xl/30 hover:bg-[#F1F5F7]">
            MAYBACH
          </h2>
        </section>
      </section>
    </>
  );
};
export default Home;
