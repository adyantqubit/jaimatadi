/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have component that will contain image indicating flow of jyot booking
 */

import jyotFlowContainerStyle from "./JyotFlowContainer.module.css";
import Constants from "../../constants/Constants";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import jyotFlowImg from "../Images/formpath.jpg";

const JyotFlowContainer = () => {
  return (
    <div className={`${jyotFlowContainerStyle.contactUsDetailsContainer}`}>
      <div>
        <img
          className={`${jyotFlowContainerStyle.image}`}
          src={jyotFlowImg}
          alt=""
        />
      </div>
    </div>
  );
};

export default JyotFlowContainer;
