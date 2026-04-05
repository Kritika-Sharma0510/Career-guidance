import {
  RiBriefcaseLine,
  RiTargetLine,
  RiUserFollowLine,
} from "@remixicon/react";
const features = [
  {
    icon: <RiBriefcaseLine size={24} />,
    title: "Resume Review",
    description:
      "Get actionable, industry-specific feedback to make your resume stand out to top recruiters.",
  },
  {
    icon: <RiUserFollowLine size={24} />,
    title: "Interview Prep",
    description:
      "Practice with targeted questions and receive constructive critiques to build confidence.",
  },
  {
    icon: <RiTargetLine size={24} />,
    title: "Career Mapping",
    description:
      "Discover long-term strategies and skill gap analysis to reach your professional goals.",
  },
];

const Footer = () => {
  return (
    <>
    <div className="py-37.5">
      <div className="text-center max-w-2xl mx-auto font-serif pb-20 ">
        <h1 className="text-4xl md:text-5xl font-bold text-gray-900">
          Elevate Your Strategy
        </h1>

        <div className="mt-4 space-y-1">
          <p className="text-lg font-light text-gray-500 leading-[0.8]">
            Comprehensive tools designed for modern professionals navigating
          </p>
          <p className="text-lg font-light text-gray-500">complex job markets.</p>
        </div>
  
      </div>
      <div>
         <div className="max-w-6xl mx-auto grid gap-6 md:grid-cols-3">
        {features.map((item, index) => (
          <div
            key={index}
            className="bg-white rounded-2xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition"
          >
            <div className="w-12 h-12 flex items-center justify-center rounded-xl bg-gray-200 text-gray-700 mb-4">
              {item.icon}
            </div>

            <h3 className="text-xl font-semibold text-gray-800 mb-2">
              {item.title}
            </h3>

            <p className="text-gray-500 font-light leading-relaxed">
              {item.description}
            </p>
          </div>
        ))}
      </div>
      </div>
      </div>
      <div className="text-center font-serif mx-auto mt-10 pt-2 pb-2 bg-[#F8F5F1]">
        <h2 className="text-2xl font-bold text-gray-900">Ready to Get Started?</h2>
        <p className="mt-2 text-gray-600">
          Join our community of professionals and take the next step in your career.
        </p>
      </div>
    </>
  );
};

export default Footer;
