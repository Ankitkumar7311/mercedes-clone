import { Link } from "react-router-dom";
import { CiStar } from "react-icons/ci";
import { CiLocationOn } from "react-icons/ci";
import { CgProfile } from "react-icons/cg";

let Navbar = () => {
  return (
    <>
            <section className="w-full bg-black text-[34px] h-20 flex items-center justify-between text-white">
        <nav className="flex gap-6 items-center ml-160">
          <a href="">
            <img
              src="https://assets.oneweb.mercedes-benz.com/plugin/hp-assets/latest/images/brands/mercedes-benz/logo.svg"
              alt="Mercedes Logo"
             
            />
          </a>
 </nav>
          <aside className="flex flex-row mr-25   items-center gap-4">
            <a href="" className="flex items-center justify-center hover:text-white">
              <CiStar />
            </a>

            <a href="" className="flex items-center justify-center hover:text-white">
              <CiLocationOn />
            </a>

            <a
              href=""
              className="flex items-center gap-2 hover:text-white"
            >
              <CgProfile />
              <p className="text-lg m-0">Login</p>
            </a>
          </aside>
       
      </section>
    </>
  );
};
export default Navbar;
