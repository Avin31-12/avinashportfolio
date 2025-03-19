import { HiOutlineMail } from "react-icons/hi";
import { FiPhone } from "react-icons/fi";
import { IoLocationOutline } from "react-icons/io5";
import SingleInfo from "./SingleInfo";

const ContactInfo = () => {
  return (
    <div className="flex flex-col gap-4">
      <SingleInfo text="Avinashpandey587427@gmail.com" Image={HiOutlineMail} />
      <SingleInfo text="+919678971587" Image={FiPhone} />
      <SingleInfo text="GUWAHATI, ASSAM" Image={IoLocationOutline} />
    </div>
  );
};

export default ContactInfo;
