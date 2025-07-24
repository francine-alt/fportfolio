import SingleProject from "./SingleProject";
import { FaArrowRightLong } from "react-icons/fa6";

const projects = [
  {
    name: "PAW-sitive",
    type: "Figma",
    date: "November 2024",
    description: [
      "PAW-Sitive is an online store focused on helping abandoned dogs. What sets us apart is our dedication to giving back: with each product sold, a percentage of the earnings goes straight to help stray dogs.",
    ],
  },
  {
    name: "CandleLA",
    type: "Website",
    date: "June 2025",
    description: [
      "CandleLA is an e-commerce site for buying scented candles, designed to offer a simple and soothing shopping experience with a variety of unique fragrances.",
    ],
  },
  {
    name: "Firebase Authentication",
    type: "Android App",
    date: "June 2025",
    description: [
      "A demo web app built with Firebase that focuses on user authentication, email verification, and form validation—highlighting secure login workflows and real-time user management.",
    ],
  },
];

const AllProjects = () => {
  return (
    <div className="flex md:flex-row sm:flex-col text-grey items-center justify-between">
      {projects.map((project, index) => (
        <>
          <SingleProject key={index} project={project} />
          {index < 2 ? (
            <div>
              <FaArrowRightLong className="text-6xl text-orange lg:block sm:hidden" />
            </div>
          ) : (
            ""
          )}
        </>
      ))}
    </div>
  );
};

export default AllProjects;