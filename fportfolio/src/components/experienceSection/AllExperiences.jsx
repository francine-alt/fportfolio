import SingleExperience from "./SingleExperience";
import { FaArrowRightLong } from "react-icons/fa6";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";


const experiences = [
  {
    job: "PAW-sitive",
    company: "Figma",
    date: "November 2024",
    responsibilities: [
      "PAW-Sitive is an online store focused on helping abandoned dogs. What sets us apart is our dedication to giving back: with each product sold, a percentage of the earnings goes straight to help stray dogs.",
      
    ],
  },
  {
    job: "CandleLA",
    company: "Website",
    date: "June 2025",
    responsibilities: [
      "CandleLA is an e-commerce site for buying scented candles, designed to offer a simple and soothing shopping experience with a variety of unique fragrances.",
    ],
  },
  {
    job: "Firebase Authentication",
    company: "Android App",
    date: "June 2025",
    responsibilities: [
      "A demo web app built with Firebase that focuses on user authentication, email verification, and form validation—highlighting secure login workflows and real-time user management.",
    ],
  },
];

const AllExperiences = () => {
  return (
    <div className="flex md:flex-row sm:flex-col text-grey items-center justify-between">
      {experiences.map((experience, index) => {
        return (
          <>
            <SingleExperience key={index} experience={experience} />
            {index < 2 ? (
              <motion.div
                variants={fadeIn("right", 0)}
                initial="hidden"
                whileInView="show"
                viewport={{ once: false, amount: 0.7 }}
              >
                <FaArrowRightLong className="text-6xl text-orange lg:block sm:hidden" />
              </motion.div>
            ) : (
              ""
            )}
          </>
        );
      })}
    </div>
  );
};

export default AllExperiences;