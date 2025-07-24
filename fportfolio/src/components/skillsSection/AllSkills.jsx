import SingleSkill from "./SingleSkill";
import { FaHtml5 } from "react-icons/fa";
import { FaPython } from "react-icons/fa";
import { IoLogoJavascript } from "react-icons/io";
import { SiMysql } from "react-icons/si";
import { FaReact } from "react-icons/fa";
import { FaCss3Alt } from "react-icons/fa";
import { IoLogoFirebase } from "react-icons/io5";
import { RiTailwindCssFill } from "react-icons/ri";

const skills = [
  {
    skill: "HTML",
    icon: FaHtml5,
  },
  {
    skill: "Python",
    icon: FaPython,
  },
  {
    skill: "JavaScript",
    icon: IoLogoJavascript,
  },
  {
    skill: "MySQL",
    icon: SiMysql,
  },
  {
    skill: "ReactJS",
    icon: FaReact,
  },
  {
    skill: "CSS",
    icon: FaCss3Alt,
  },
  {
    skill: "Firebase",
    icon: IoLogoFirebase,
  },
  {
    skill: "TailwindCSS",
    icon: RiTailwindCssFill,
  },
];

const AllSkills = () => {
  return (
    <div>
      <div className="flex items-center justify-center relative gap-2 max-w-[1200px] mx-auto">
        {skills.map((item, index) => {
          return (
            <div key={index}>
              <SingleSkill
                text={item.skill}
                imgSvg={<item.icon />}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default AllSkills;