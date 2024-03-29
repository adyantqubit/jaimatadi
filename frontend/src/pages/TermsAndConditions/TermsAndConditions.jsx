/**
 * Created by - Ashish Dewangan on 11-01-2024
 * Reason - To have terms and conditions page
 */

import { useEffect, useState } from "react";
import {
  getAllDetailsApi,
  getTermsAndConditionsDetailsApi,
} from "../../Api/services";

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
    /**
     * Modified by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */
    // const response = await getAllDetailsApi();
    const response = await getTermsAndConditionsDetailsApi();
    /**
     * End of modification by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */

    if (response?.terms_and_conditions != null) {
      setTermsAndConditionsDetails(response?.terms_and_conditions);
    }
  };
  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */
    <div className={`${TermsAndConditionsStyle.pageFrame}`}>
      <div className={`${TermsAndConditionsStyle.coloredBackground}`}>
        {/* End of code addition by - Ashish Dewangan on 01-02-2024
      Reason - To have background image */}
        <div className={`${TermsAndConditionsStyle.pageContainer}`}>
          {" "}
          <div className={`${TermsAndConditionsStyle.title}`}>
            {Constants.termsAndConditionsTitleText}
          </div>
          <div className={`${TermsAndConditionsStyle.content}`}>
            {parse(
              termsAndConditionsDetails != null &&
                termsAndConditionsDetails.trim().length > 0
                ? // Modification and commented by Om shrivastava on 18-03-24
                  // Reason : Need to add this section in div
                  // termsAndConditionsDetails
                  `<div >
                ${termsAndConditionsDetails}
              </div>`
                : // End of modification and commented by Om shrivastava on 18-03-24
                  // Reason : Need to add this section in div
                  ""
            )}
            {(termsAndConditionsDetails == null ||
              termsAndConditionsDetails.trim().length == 0) && (
              <div className={`${TermsAndConditionsStyle.noContentFoundText}`}>
                {Constants.dataNotFoundText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TermsAndConditions;
