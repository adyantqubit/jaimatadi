/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have component that will contain image indicating flow of jyot booking
 */

import jyotFlowContainerStyle from "./JyotFlowContainer.module.css";
import Constants from "../../constants/Constants";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import jyotFlowImg from "../Images/formpath.jpg";
import Collapsible from "react-collapsible";

const JyotFlowContainer = () => {

const date = new Date();

let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();

let currentDate = `${day}-${month}-${year}`;

  return (
    <div className={`${jyotFlowContainerStyle.contactUsDetailsContainer}`}>
      <div className={`${jyotFlowContainerStyle.imageContainer}`}>
        <img
          className={`${jyotFlowContainerStyle.image}`}
          src={jyotFlowImg}
          alt=""
        />
      </div>

      <div className={`${jyotFlowContainerStyle.parentCollapse}`} >
        <div style={{display:'flex'}}>
        <Collapsible
          className={`${jyotFlowContainerStyle.collapseContent}`}
          trigger="पूजा फॉर्म "
        >
          <img
          className={`${jyotFlowContainerStyle.image}`}
          src={jyotFlowImg}
          alt=""
        />
        </Collapsible>
        <div style={{fontWeight:'bold',fontSize:'13px'}}>
            {currentDate}
        </div>
        </div>
      </div>
    </div>
  );
};

export default JyotFlowContainer;
