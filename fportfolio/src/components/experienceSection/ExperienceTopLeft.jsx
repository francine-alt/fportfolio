import ExperienceInfo from "./ExperienceInfo";

const ExperienceTopLeft = () => {
  return (
    <div className="flex flex-col gap-6 w-[300px]">
      <p className="text-red font-bold uppercase text-3xl font-special text-center">
        2024-2025
      </p>
      <div className="flex justify-center items-center gap-4">
        <ExperienceInfo number="1st" text="Sem" />
        <p className="font-bold text-6xl text-lightPink">-</p>
        <ExperienceInfo number="2nd" text="Sem" />
      </div>
      <p className="text-center text-grey">
        Welcome to my project page! This section features three projects that showcase my skills in web development, problem-solving, and design. 
      </p>
      <ExperienceInfo number="3rd Yr" text="Projects" />
    </div>
  );
};

export default ExperienceTopLeft;