import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const SingleProject = ({ project }) => {
  return (
    <motion.div
      variants={fadeIn("top", 0)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: false, amount: 0.1 }}
      className="flex flex-col items-center gap-4 border border-grey rounded-xl p-6 w-[300px] bg-dark"
    >
      <h2 className="text-2xl font-bold text-red mb-2">{project.name}</h2>
      <p className="text-lg text-grey mb-1">{project.type}</p>
      <p className="text-sm text-lightPink mb-2">{project.date}</p>
      <ul className="list-disc pl-5 text-grey text-base">
        {project.description.map((desc, idx) => (
          <li key={idx}>{desc}</li>
        ))}
      </ul>
    </motion.div>
  );
};

export default SingleProject;