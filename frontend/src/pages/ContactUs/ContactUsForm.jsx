/**
 * Created by - Ashish Dewangan on 18-01-2024
 * Reason - To have contact us form
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import contactUsFormStyle from "./ContactUsForm.module.css";
import parse from "html-react-parser";
import Constants from "../../constants/Constants";

const ContactUsForm = () => {
  // const [aboutUsDetails, setAboutUsDetails] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    // getAboutUsDetails();
  }, []);

  // const getAboutUsDetails = async () => {
  //   const response = await getAllDetailsApi();

  //   if (response?.website_contents != null) {
  //     setAboutUsDetails(response?.website_contents?.about_us);
  //   }
  // };
  return (
    <div className={`${contactUsFormStyle.formContainer}`}>




    </div>
  );
};

export default ContactUsForm;
