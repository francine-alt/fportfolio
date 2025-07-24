import AllProjects from "./AllProjects";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const ProjectsMain = () => {
  return (
    <section id="projects" className="max-w-[1200px] mx-auto px-4 mt-24">
      <motion.div
        variants={fadeIn("top", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
      >
        <div className="flex flex-col items-center mb-12">
          <h2 className="text-6xl text-red mb-6">Projects</h2>
          <p className="text-lg text-center text-grey max-w-[700px]">
            Here are some of the projects I’ve worked on, showcasing my skills in web and app development, UI/UX design, and practical IT solutions.
          </p>
        </div>
        {/* Removed the ProjectsInfo stats section */}
      </motion.div>
      <AllProjects />
    </section>
  );
};

export default ProjectsMain;