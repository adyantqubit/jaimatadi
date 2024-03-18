/**
 * Created by - Ashish Dewangan on 11-01-2024
 * Reason - To have privacy policy page
 */
import { useEffect, useState } from "react";
import {
  getAllDetailsApi,
  getPrivacyPolicyDetailsApi,
} from "../../Api/services";

import privacyPolicyStyle from "./PrivacyPolicy.module.css";
import parse from "html-react-parser";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";

const PrivacyPolicy = () => {
  const [privacyPolicyDetails, setPrivacyPolicyDetails] = useState("");

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getPrivacyPolicyDetails();
  }, []);

  const getPrivacyPolicyDetails = async () => {
    /**
     * Modified by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */
    // const response = await getAllDetailsApi();
    const response = await getPrivacyPolicyDetailsApi();
    /**
     * End of modification by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */

    if (response?.privacy_policy != null) {
      setPrivacyPolicyDetails(response?.privacy_policy);
    }
  };
  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */
    <div className={`${privacyPolicyStyle.pageFrame}`}>
      <div className={`${privacyPolicyStyle.coloredBackground}`}>
        {/* End of code addition by - Ashish Dewangan on 01-02-2024
      Reason - To have background image */}
        <div className={`${privacyPolicyStyle.pageContainer}`}>
          {" "}
          <div className={`${privacyPolicyStyle.title}`}>
            {Constants.privacyPolicyTitleText}
          </div>
          <div className={`${privacyPolicyStyle.content}`}>
            {parse(
              privacyPolicyDetails != null &&
                privacyPolicyDetails.trim().length > 0
                ? // Modification and commented by Om shrivastava on 18-03-24
                // Reason : Need to add this section in div
                // privacyPolicyDetails
                `<div >
                  ${privacyPolicyDetails}
                </div>`
              : // End of modification and commented by Om shrivastava on 18-03-24
                // Reason : Need to add this section in div
                ""
            )}
            {(privacyPolicyDetails == null ||
              privacyPolicyDetails.trim().length == 0) && (
              <div className={`${privacyPolicyStyle.noContentFoundText}`}>
                {Constants.dataNotFoundText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPolicy;
