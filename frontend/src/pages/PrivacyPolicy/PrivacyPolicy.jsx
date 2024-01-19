/**
 * Created by - Ashish Dewangan on 11-01-2024
 * Reason - To have privacy policy page
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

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
    const response = await getAllDetailsApi();

    if (response?.website_contents != null) {
      setPrivacyPolicyDetails(response?.website_contents?.privacy_policy);
    }
  };
  return (
    <div className={`${privacyPolicyStyle.pageContainer}`}>
      {" "}
      <div className={`${privacyPolicyStyle.title}`}>
        {Constants.privacyPolicyTitleText}
      </div>
      <div className={`${privacyPolicyStyle.content}`}>
        {parse(
          privacyPolicyDetails != null && privacyPolicyDetails.length > 0
            ? privacyPolicyDetails
            : ""
        )}
        {(privacyPolicyDetails == null || privacyPolicyDetails.length == 0) && (
          <div className={`${privacyPolicyStyle.noContentFoundText}`}>
            {Constants.dataNotFoundText}
          </div>
        )}
      </div>
    </div>
  );
};

export default PrivacyPolicy;
