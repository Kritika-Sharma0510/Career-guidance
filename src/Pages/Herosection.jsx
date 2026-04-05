import { RiArrowRightLine } from "@remixicon/react";
import { Link } from "react-router-dom";

const Herosection = () => {
  return (
    <div className="bg-[#F3EEE9] min-h-screen flex items-center px-32 gap-12 py-50">
      <div className="w-1/2 max-w-2xl space-y-8">
        <div className="inline-block bg-[#E7DED6] text-[#6B5E55] px-5 py-2 rounded-full text-sm font-medium">
          AI-Powered Mentorship
        </div>

        <h1 className="text-[72px] leading-20 text-[#3E342E] font-serif">
          Navigate your{" "}
          <span className="italic font-light">professional journey.</span>
        </h1>

        <p className="text-[18px] leading-8 text-[#6B5E55]">
          Get personalized, AI-driven guidance tailored to your ambitions.
          Whether you're switching fields or aiming for the next promotion,
          we're here to help you strategize.
        </p>
        <Link to="/chat">
          <button className="flex items-center gap-2 bg-[#5C4B42] text-white px-6 py-4 rounded-2xl shadow-md hover:opacity-90 transition text-lg font-medium cursor-pointer">
            Start Your Free Chat
            <RiArrowRightLine className="text-xl" />
          </button>
        </Link>
      </div>
      <div className="w-1/2">
        <img
          src="src/assets/logo.png"
          alt="Hero"
          className="w-full h-125 object-cover rounded-3xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default Herosection;
