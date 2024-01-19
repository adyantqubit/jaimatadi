/**
 * Created by - Ashish Dewangan on 11-01-2024
 * Reason - To have terms and conditions page
 */

import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import TermsAndConditionsStyle from "./TermsAndConditions.module.css";
import parse from "html-react-parser";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";

const TermsAndConditions = () => {
  const [termsAndConditionsDetails, setTermsAndConditionsDetails] =
    useState("");

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getTermsAndConditionsDetails();
  }, []);

  const getTermsAndConditionsDetails = async () => {
    const response = await getAllDetailsApi();

    if (response?.website_contents != null) {
      setTermsAndConditionsDetails(
        response?.website_contents?.terms_and_conditions
      );
    }
  };
  return (
    <div className={`${TermsAndConditionsStyle.pageContainer}`}>
      {" "}
      <div className={`${TermsAndConditionsStyle.title}`}>
        {Constants.termsAndConditionsTitleText}
      </div>
      <div className={`${TermsAndConditionsStyle.content}`}>
        {parse(
          termsAndConditionsDetails != null &&
            termsAndConditionsDetails.length > 0
            ? termsAndConditionsDetails
            : ""
        )}
        {(termsAndConditionsDetails == null ||
          termsAndConditionsDetails.length == 0) && (
          <div className={`${TermsAndConditionsStyle.noContentFoundText}`}>
            {Constants.dataNotFoundText}
          </div>
        )}
      </div>
    </div>
  );
};

export default TermsAndConditions;
