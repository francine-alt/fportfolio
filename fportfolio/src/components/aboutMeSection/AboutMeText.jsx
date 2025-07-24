
import { Link } from "react-scroll";

const AboutMeText = () => {
  return (
    <div className="flex flex-col md:items-start sm:items-center md:text-left sm:text-center">
      <h2 className="text-6xl text-red mb-10">About Me</h2>
      <p className="text-grey text-justify">
        Hello! I'm F, a 4th-year Bachelor of Science in Information Technology student at San Pablo Colleges.
        I'm passionate about learning and progressing in the IT industry. Throughout my academic career, I've been 
        committed to laying a solid foundation in IT through hands-on experience and ongoing study.  
        I'm always determined to learn new technologies, hone my skills, and contribute to worthwhile initiatives.  
        Apart from academics, I enjoy exploring new ideas that motivate personal and professional development.
      </p>
      <button className="border border-pink rounded-full py-2 px-4 text-lg flex gap-2 items-center mt-10 hover:bg-lightRed transition-all duration-500 cursor-pointer md:self-start sm:self-center">
        <Link
          spy={true}
          smooth={true}
          duration={500}
          offset={-120}
          to="projects"
          className="cursor-pointer text-red hover:text-pastel transition-all duration-500"
        >
          My Projects
        </Link>
      </button>
    </div>
  );
};

export default AboutMeText;
