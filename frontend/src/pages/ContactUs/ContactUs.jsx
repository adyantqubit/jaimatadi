/**
 * Created by - Ashish Dewangan on 18-01-2024
 * Reason - To have contact us page
 */
import { useEffect, useState } from "react";
import {
  getAllDetailsApi,
  getContactUsDetailsApi,
  postContactUsRequestApi,
} from "../../Api/services";

import contactUsStyle from "./ContactUs.module.css";
import parse from "html-react-parser";
import Constants from "../../constants/Constants";
import VerticalLine from "../../components/Widgets/Line/VerticalLine";
import ContactUsDetails from "./ContactUsDetails";
import ContactUsForm from "./ContactUsForm";
import notificationObject from "../../components/Widgets/Notification/Notification";

const ContactUs = () => {
  const [contactUsDetails, setContactUsDetails] = useState({});

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getContactUsDetails();
  }, []);

  const getContactUsDetails = async () => {
    /**
     * Modified by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */
    // const response = await getAllDetailsApi();
    const response = await getContactUsDetailsApi();
    /**
     * End of code modification by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */

    if (response?.contact_us_details != null) {
      setContactUsDetails(response?.contact_us_details);
    }
  };

  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */
    <div className={`${contactUsStyle.pageFrame}`}>
      <div className={`${contactUsStyle.coloredBackground}`}>
        {/* End of code addition by - Ashish Dewangan on 01-02-2024
      Reason - To have background image */}
        <div className={`${contactUsStyle.pageContainer}`}>
          {" "}
          <div className={`${contactUsStyle.title}`}>
            {Constants.contactUsTitleText}
          </div>
          <div
            className={`${contactUsStyle.content} ${contactUsStyle.section}`}
          >
            <ContactUsDetails contactUsDetails={contactUsDetails} />
            {/* <VerticalLine /> */}
            <ContactUsForm contactUsDetails={contactUsDetails} />
          </div>
          {/* Added by - Ashish Dewangan on 31-01-2024
          Reason - To resize map */}
          <div
            className={`${contactUsStyle.content} ${contactUsStyle.section}`}
            style={{ justifyContent: "center" }}
          >
            {" "}
            {contactUsDetails?.google_map_link?.length > 0 && (
              <iframe
                className={`${contactUsStyle.map}`}
                title="Map"
                src={contactUsDetails?.google_map_link}
                allowfullscreen=""
                loading="lazy"
                referrerpolicy="no-referrer-when-downgrade"
                style={{ border: "0", outline: "none" }}
              ></iframe>
            )}
          </div>
          {/* End of addition by - Ashish Dewangan on 31-01-2024
          Reason - To resize map */}
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
