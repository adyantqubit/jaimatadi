/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have jyot page
 */
import { useEffect, useState } from "react";
import { getContactUsDetailsApi } from "../../Api/services";

import jyotStyle from "./Jyot.module.css";
import Constants from "../../constants/Constants";
import VerticalLine from "../../components/Widgets/Line/VerticalLine";
import notificationObject from "../../components/Widgets/Notification/Notification";
import JyotFlowContainer from "./JyotFlowContainer";
import JyotForm from "./JyotForm";
import ScannerContainer from "./ScannerContainer";

const Jyot = () => {
  const [contactUsDetails, setContactUsDetails] = useState({});

  const [currentDateTime, setCurrentDateTime] = useState(new Date());

  useEffect(() => {
    // Update the currentDateTime state every second
    const intervalId = setInterval(() => {
      setCurrentDateTime(new Date());
    }, 1000);

    // Clean up the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, []); // Empty dependency array means this effect runs once after the initial render

  // Define your custom date and time format
  const options = {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false, // 24-hour clock format
  };

  const formattedDateTime = currentDateTime.toLocaleString(undefined, options);

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getContactUsDetails();
  }, []);

  const getContactUsDetails = async () => {
    const response = await getContactUsDetailsApi();

    if (response?.contact_us_details != null) {
      setContactUsDetails(response?.contact_us_details);
    }
  };

  return (
    <div className={`${jyotStyle.pageContainer}`}>
      {" "}
      <div className={`${jyotStyle.title}`}>
        <div className={`${jyotStyle.heading}`}> {Constants.jyotTitleText}</div>
        <div className={`${jyotStyle.currentTimeData}`}>
          {formattedDateTime}
        </div>
      </div>
      <div className={`${jyotStyle.content} ${jyotStyle.section}`}>
        <JyotFlowContainer contactUsDetails={contactUsDetails} />
        <VerticalLine />
        <JyotForm />
        <VerticalLine />
        <ScannerContainer contactUsDetails={contactUsDetails} />
      </div>
    </div>
  );
};

export default Jyot;
