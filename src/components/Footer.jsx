import { IoLocationOutline } from "react-icons/io5";
import { MdAlternateEmail } from "react-icons/md";
import { FaPhone } from "react-icons/fa6";
import { TiSocialFacebook } from "react-icons/ti";
import { FaTwitter } from "react-icons/fa";
import { IoLogoLinkedin } from "react-icons/io5";
import { FaInstagram } from "react-icons/fa";
import { IoLogoGithub } from "react-icons/io5";

let Footer = () => {
  return (
    <>
    <h1 className="bg-[#000000] flex items-center justify-around text-white text-[21px] -mt-67 text-white">^</h1>
      <h1 className="bg-[#000000] flex items-center justify-around text-white text-[21px] ">
        Up
      </h1>

      <footer className="bg-[#000000] flex items-center justify-around text-white text-[16px] gap-x-8">
        <aside className="flex flex-col justify-center items-start space-y-3">
          <h4 className="text-[20px] font-semibold">Popular Models</h4>
          <a href="">Electric Cars</a>
          <a href="">SUV</a>
          <a href="">Cabriolets & Roadsters</a>
          <a href="">Coupé</a>
          <a href="">Plug-in Hybrid</a>
        </aside>

        <aside className="flex flex-col justify-center items-start  space-y-3 ">
          <h4 className="text-[20px] font-semibold ">Buy a Vehicle</h4>
          <a href="">Find a new car</a>
          <a href="">Configure your car</a>
          <a href="">All brochures</a>
          <a href="">Model overview</a>
          <a href="">Corporate Program</a>
        </aside>
        <aside className="flex flex-col justify-center items-start -mt-2 space-y-3">
          <h4 className="text-[20px] font-semibold">Shopping Guide</h4>
          <a href="">Book a test drive</a>
          <a href="">Nearest Showroom</a>
          <a href="">Finance</a>
          <a href="">
            Mercedes-Benz <br /> Collection
          </a>
        </aside>
        <aside className="flex flex-col justify-center items-start mt-19 space-y-3">
          <h4 className="text-[20px] font-semibold">Owners</h4>
          <a href="">
            Book a service <br /> appointment
          </a>
          <a href="">Owner's Manuals</a>
          <a href="">
            Service warranty terms <br /> and conditions
          </a>
          <a href="">
            Grievance Redressal <br /> Mechanism
          </a>
          <a href="">FAQ</a>
        </aside>
        <aside className="flex flex-col justify-center -mt-16 items-start space-y-3">
          <h4 className="text-[20px] font-semibold">Technology</h4>
          <a href="">Electric mobility</a>
          <a href="">About Mercedes me</a>
          <a href="">Connect services</a>
        </aside>
        <aside className="flex flex-col justify-center items-start space-y-3">
          <h4 className="text-[20px] mt-46 font-semibold">Discover Mercedes</h4>
          <a href="">Contact</a>
          <a href="">
            Secretarial Compliance <br /> Disclosure
          </a>
          <a href="">Press Release</a>
          <a href="">Careers</a>
          <a href="">Privacy</a>
          <a href="">Fair Practice Code</a>
          <a href="">
            Corporate Governance <br /> Policy (MBFS)
          </a>
          <a href="">
            Ombudsman Scheme <br /> for NBFS
          </a>
        </aside>
      </footer>
     
      <aside className="text-[20px] bg-[#000000] flex justify-center gap-1  items-center text-white py-8">
      
        <aside className="flex justify-between mr-20   gap-13  items-center   ">
          <h3 className="text-[17px] ">
            © 2025. Mercedes-Benz India Pvt. Ltd. All Rights Reserved (provider)
          </h3>
          <h3 className=" text-[16px] ">Cookies</h3>
          <h3 className=" text-[16px] ">Data protection</h3>

          <h3 className="text-[16px] ">Legal notices</h3>
        </aside>

        <a
          href="https://www.facebook.com/princekumar004"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-white rounded-full p-3 text-black hover:text-yellow-500 ">
            <TiSocialFacebook />
          </button>
          &nbsp;
        </a>
        <a href="">
          <button className="bg-white rounded-full p-3 text-black hover:text-yellow-500">
            <FaTwitter />
          </button>
          &nbsp;
        </a>
        <a
          href="https://www.linkedin.com/in/prince-kumar-9b284a254"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-white rounded-full p-3 text-black hover:text-yellow-500">
            <IoLogoLinkedin />
          </button>
          &nbsp;
        </a>
        <a
          href="https://www.instagram.com/_prince_kumar04/"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-white rounded-full p-3 text-black hover:text-yellow-500">
            <FaInstagram />
          </button>
          &nbsp;
        </a>
        <a
          href="https://github.com/princekumar044"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-white rounded-full p-3 text-black hover:text-yellow-500">
            <IoLogoGithub />
          </button>
        </a>
      </aside>

      <footer className="bg-[#000000] text-white -mt-8">
        <p className="ml-11 ">Caution - Fraudulent Job Offerings</p>
      </footer>
    </>
  );
};
export default Footer;
