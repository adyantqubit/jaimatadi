/**
 * Created by - Ashish Dewangan on 18-01-2024
 * Reason - To have contact us page
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi, postContactUsRequestApi } from "../../Api/services";

import contactUsStyle from "./ContactUs.module.css";
import parse from "html-react-parser";
import Constants from "../../constants/Constants";
import VerticalLine from "../../components/Widgets/VerticalLine";
import ContactUsDetails from "./ContactUsDetails";
import ContactUsForm from "./ContactUsForm";

const ContactUs = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`${contactUsStyle.pageContainer}`}>
      {" "}
      <div className={`${contactUsStyle.title}`}>
        {Constants.contactUsTitleText}
      </div>
      <div className={`${contactUsStyle.content} ${contactUsStyle.row}`}>
        <ContactUsDetails />
        <VerticalLine />
        <ContactUsForm/>
      </div>
    </div>
  );
};

export default ContactUs;
