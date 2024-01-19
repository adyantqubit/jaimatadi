/**
 * Created by - Ashish Dewangan on 12-01-2024
 * Reason - To have about us page
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import aboutUsStyle from "./AboutUs.module.css";
import parse from "html-react-parser";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";

const AboutUs = () => {
  const [aboutUsDetails, setAboutUsDetails] = useState("");

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getAboutUsDetails();
  }, []);

  const getAboutUsDetails = async () => {
    const response = await getAllDetailsApi();

    if (response?.website_contents != null) {
      setAboutUsDetails(response?.website_contents?.about_us);
    }
  };
  return (
    <div className={`${aboutUsStyle.pageContainer}`}>
      {" "}
      <div className={`${aboutUsStyle.title}`}>
        {Constants.aboutUsTitleText}
      </div>
      <div className={`${aboutUsStyle.content}`}>
        {parse(
          aboutUsDetails != null && aboutUsDetails.length > 0
            ? aboutUsDetails
            : ""
        )}
        {(aboutUsDetails == null || aboutUsDetails.length == 0) && (
          <div className={`${aboutUsStyle.noContentFoundText}`}>
            {Constants.noContentFoundText}
          </div>
        )}
      </div>
    </div>
  );
};

export default AboutUs;
