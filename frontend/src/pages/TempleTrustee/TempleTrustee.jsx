/**
 * Created by - Ashlekh on 12-02-2024
 * Reason - To have Temple Trustee page
 */
import React, { useEffect, useState } from "react";
import templeTrusteeStyle from "./TempleTrustee.module.css";
import { getTempleTrusteeDetailsApi } from "../../Api/services";
import Constants from "../../constants/Constants";
import config from "../../Api/config";
import parse from "html-react-parser";

const TempleTrustee = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
    getTempleTrusteeDetails();
  }, []);

  const [templeTrusteeDetails, setTempleTrusteeDetails] = useState("");

  const getTempleTrusteeDetails = async () => {
    const response = await getTempleTrusteeDetailsApi();
    setTempleTrusteeDetails(response.temple_trustees);
  };
  console.log("templeTrusteeDetailssss", templeTrusteeDetails);

  return (
    <div className={`${templeTrusteeStyle.pageFrame}`}>
      <div className={`${templeTrusteeStyle.coloredBackground}`}>
        <div className={`${templeTrusteeStyle.pageContainer}`}>
          {" "}
          <div className={`${templeTrusteeStyle.title}`}>
            {Constants.templeTrusteeTitle}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default TempleTrustee;
