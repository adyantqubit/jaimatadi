/**
 * Created by - Ashlekh on 25-01-2024
 * Reason - To have volunteer page
 */
import { useEffect, useState } from "react";
import volunteerStyle from "./volunteer.module.css";
import Constants from "../../constants/Constants";
import { getContactUsDetailsApi } from "../../Api/services";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import { Link } from "react-router-dom";

const Volunteer = (props) => {
  const [isLoading, setIsLoading] = useState(true);
  const [contactUsDetails, setContactUsDetails] = useState({});

  useEffect(() => {
    window.scrollTo(0, 0);
    getContactUsDetails();
  }, []);

  const getContactUsDetails = async () => {
    const response = await getContactUsDetailsApi();
    if (response?.contact_us_details != null) {
      setContactUsDetails(response);
    }
    console.log("contactUsDetailsss", contactUsDetails);
  };
  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */
    <div className={`${volunteerStyle.pageFrame}`}>
      <div className={`${volunteerStyle.coloredBackground}`}>
        {/* End of code addition by - Ashish Dewangan on 01-02-2024
      Reason - To have background image */}

        <div className={`${volunteerStyle.pageContainer}`}>
          {" "}
          <div className={`${volunteerStyle.title}`}>
            {Constants.volunteerTitleText}
          </div>
          <div className={`${volunteerStyle.subTitle}`}>
            {Constants.volunteerSubTitleText}
          </div>
          <div className={`${volunteerStyle.content}`}>
            {contactUsDetails?.contact_us_details != null &&
            contactUsDetails?.contact_us_details?.length > 0
              ? Constants.volunteerContact
              : null}
            {/* <div><MdEmail/>{" ई-मेल एड्रेस : "}{contactUsDetails?.contact_us_details?.email}</div>
        <div><BsFillTelephoneFill/>{" दूरभाष क्रमांक 1 : "}
                {"+91-"}{contactUsDetails?.contact_us_details?.contact_number1}</div>
        <div><BsFillTelephoneFill/>{" दूरभाष क्रमांक 2 : "}
                {"+91-"}{contactUsDetails?.contact_us_details?.contact_number2}</div> */}
            {contactUsDetails?.contact_us_details?.email != null &&
            contactUsDetails?.contact_us_details?.email?.length > 0 ? (
              <div
                style={{ paddingTop: "10px" }}
                // style={{ display: "flex", alignItems: "center" }}
              >
                <MdEmail
                // style={{ marginRight: "5px" }}
                />
                {" ई-मेल एड्रेस : "}
                {contactUsDetails?.contact_us_details?.email}
              </div>
            ) : null}
            {contactUsDetails?.contact_us_details?.contact_number1 != null &&
            contactUsDetails?.contact_us_details?.contact_number1?.length >
              0 ? (
              <div style={{ paddingTop: "1px" }}>
                <BsFillTelephoneFill />
                {" मोबाइल नंबर 1 : "}
                {"+91-"}
                {contactUsDetails?.contact_us_details?.contact_number1}
              </div>
            ) : null}
            {contactUsDetails?.contact_us_details?.contact_number2 != null &&
            contactUsDetails?.contact_us_details?.contact_number2?.length >
              0 ? (
              <div style={{ paddingTop: "1px" }}>
                <BsFillTelephoneFill />
                {" मोबाइल नंबर 2 : "}
                {"+91-"}
                {contactUsDetails?.contact_us_details?.contact_number2}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Volunteer;
