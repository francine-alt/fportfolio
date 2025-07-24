import SingleContactSocial from "./SingleContactSocial";
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";

const ContactSocial = () => {
  return (
    <div className="flex gap-4">
      <SingleContactSocial link="https://www.facebook.com/mfrancineBraceros" Icon={FaFacebook} />
      <SingleContactSocial link="https://www.instagram.com/francine3laiza?igsh=ZWQ2MWRjY3Rhb3Z3" Icon={FaInstagram} />
      <SingleContactSocial link="#" Icon={FaLinkedin} />

    </div>
  );
};

export default ContactSocial;