import AchievementsText from "./AchievementsText";
import SingleAchievement from "./SingleAchievement";
import { motion } from "framer-motion";
import { fadeIn } from "../../framerMotion/variants";

const achievements = [
  {
    name: "NCII PASSER",
    year: "Jun2024",
    align: "right",
    image: "../../images/ncII.jpg",
    link: "#",
  },
  {
    name: "TOPCIT TAKER",
    year: "2023",
    align: "left",
    image: "../../images/topcit.jpg",
    link: "#",
  },
  {
    name: "3RD HONOR AWARDEE",
    year: "Jun2025",
    align: "right",
    image: "../../images/award.jpg",
    link: "#",
  },
  {
    name: "CAPSTONE TITLE DEFENDED",
    year: "Jul2025",
    align: "left",
    image: "../../images/defense.jpg",
    link: "#",
  },
];

const AchievementsMain = () => {
  return (
    <div id="achievements" className="max-w-[1200px] mx-auto px-4">
      <motion.div
        variants={fadeIn("top", 0)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: false, amount: 0.7 }}
      >
        <AchievementsText />
      </motion.div>
      <div className="flex flex-col gap-20 max-w-[900px] mx-auto mt-12">
        {achievements.map((achievement, index) => {
          return (
            <SingleAchievement
              key={index}
              name={achievement.name}
              year={achievement.year}
              align={achievement.align}
              image={achievement.image}
            />
          );
        })}
      </div>
    </div>
  );
};

export default AchievementsMain;