/**
 * Created by - Ashish Dewangan on 18-01-2024
 * Reason - To have contact us details component
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import contactUsDetailsStyle from "./ContactUsDetails.module.css";
import Constants from "../../constants/Constants";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";

const ContactUsDetails = () => {
  const [contactUsDetails, setContactUsDetails] = useState({});

  useEffect(() => {
    getContactUsDetails();
  }, []);

  const getContactUsDetails = async () => {
    const response = await getAllDetailsApi();

    if (response?.contact_us_details != null) {
      setContactUsDetails(response?.contact_us_details);
    }
  };
  return (
    <div className={`${contactUsDetailsStyle.contactUsDetailsContainer}`}>
      <div
        className={`${contactUsDetailsStyle.contentTitle} ${contactUsDetailsStyle.paragraph}`}
      >
        {"हमसे संपर्क करे"}
      </div>

      {contactUsDetails?.address != null ||
      contactUsDetails?.contact_number1 != null ||
      contactUsDetails?.contact_number1 != null ||
      contactUsDetails?.email != null ? (
        <div>
          <div className={`${contactUsDetailsStyle.paragraph}`}>
            {"आप निम्न पते पर भी हमसे संपर्क कर सकते हैं : "}
          </div>
          {contactUsDetails?.address != null &&
            contactUsDetails?.address?.length > 0 && (
              <div className={`${contactUsDetailsStyle.paragraph}`}>
                {"पता : "}
                {contactUsDetails?.address}
              </div>
            )}
          {contactUsDetails?.contact_number1 != null &&
            contactUsDetails?.contact_number1?.length > 0 && (
              <div className={`${contactUsDetailsStyle.paragraph}`}>
                <BsFillTelephoneFill />
                {" दूरभाष क्रमांक 1 : "}
                {contactUsDetails?.contact_number1}
              </div>
            )}
          {contactUsDetails?.contact_number2 != null &&
            contactUsDetails?.contact_number2?.length > 0 && (
              <div className={`${contactUsDetailsStyle.paragraph}`}>
                <BsFillTelephoneFill />
                {" दूरभाष क्रमांक 2 : "}
                {contactUsDetails?.contact_number2}
              </div>
            )}
          {contactUsDetails?.email != null &&
            contactUsDetails?.email?.length > 0 && (
              <div className={`${contactUsDetailsStyle.paragraph}`}>
                <MdEmail />
                {" ई-मेल एड्रेस : "}
                {contactUsDetails?.email}
              </div>
            )}
        </div>
      ) : (
        <div className={`${contactUsDetailsStyle.noContentFoundText}`}>
          {Constants.dataNotFoundText}
        </div>
      )}
    </div>
  );
};

export default ContactUsDetails;
