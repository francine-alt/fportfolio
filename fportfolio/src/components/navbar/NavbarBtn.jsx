import { Link } from "react-scroll";
import { LuArrowDownRight } from "react-icons/lu";

const NavbarBtn = () => {
  return (
    <button className="px-4 py-2 rounded-3xl text-xl font-bold font-body text-lightPink border-red border flex items-center gap-1 bg-gradient-to-r  from-darkRed to-lightRed transition-all duration-500 hover:scale-110 hover:border-lightPink cursor-pointer hover:shadow-redMediumShadow">
      <Link spy={true} smooth={true} duration={500} offset={-120} to="contact">
        Dm ME
      </Link>
      <div className="sm:hidden md:block">
        <LuArrowDownRight />
      </div>
    </button>
  );
};

export default NavbarBtn;