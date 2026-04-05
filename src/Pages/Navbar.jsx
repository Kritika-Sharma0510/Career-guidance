import { RiRemixFill } from "@remixicon/react";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="fixed top-6 left-0 w-full flex justify-center z-50">
      <nav className="w-[85%] flex items-center justify-between px-10 py-3 rounded-2xl backdrop-blur-md bg-white/30 shadow-md  border border-white/20 font-poppins">
        <div className="flex items-center gap-2">
          <RiRemixFill className="text-2xl text-gray-900" />
          <h1 className="text-xl font-semibold text-gray-900 tracking-wide">
            CareerAI
          </h1>
        </div>
        <Link to="/chat">
          <button className="text-gray-900 px-5 py-2 rounded-xl hover:bg-white/40 transition font-medium cursor-pointer">
            Start Session
          </button>{" "}
        </Link>
      </nav>
    </div>
  );
};

export default Navbar;
