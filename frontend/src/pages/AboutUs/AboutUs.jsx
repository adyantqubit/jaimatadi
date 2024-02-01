/**
 * Created by - Ashish Dewangan on 12-01-2024
 * Reason - To have about us page
 */
import { useEffect, useState } from "react";
import { getAboutUsDetailsApi, getAllDetailsApi } from "../../Api/services";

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
    /**
     * Modified by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */
    // const response = await getAllDetailsApi();
    const response = await getAboutUsDetailsApi();
    /**
     * End of modification by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */
    if (response?.about_us) {
      setAboutUsDetails(response?.about_us);
    }
  };
  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */
    <div className={`${aboutUsStyle.pageFrame}`}>
      <div className={`${aboutUsStyle.coloredBackground}`}>
        {/* End of code addition by - Ashish Dewangan on 01-02-2024
      Reason - To have background image */}
        <div className={`${aboutUsStyle.pageContainer}`}>
          {" "}
          <div className={`${aboutUsStyle.title}`}>
            {Constants.aboutUsTitleText}
          </div>
          <div className={`${aboutUsStyle.content}`}>
            {parse(
              aboutUsDetails != null && aboutUsDetails.trim().length > 0
                ? aboutUsDetails
                : ""
            )}
            {(aboutUsDetails == null || aboutUsDetails.trim().length == 0) && (
              <div className={`${aboutUsStyle.noContentFoundText}`}>
                {Constants.noContentFoundText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
