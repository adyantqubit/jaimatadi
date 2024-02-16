/**
 * Created by - Ashlekh on 12-02-2024
 * Reason - To have Temple Trustee page
 */
import React, { useContext, useEffect, useState } from "react";
import templeTrusteeStyle from "./TempleTrustee.module.css";
import { getTempleTrusteeDetailsApi } from "../../Api/services";
import Constants from "../../constants/Constants";
import config from "../../Api/config";
import parse from "html-react-parser";
import { GlobalContext } from "../../context/Context";
import { useLocation } from "react-router-dom";

const TempleTrustee = () => {
  const [templeTrusteeDetails, setTempleTrusteeDetails] = useState("");
  // Added by - Ashlekh on 14-02-2024
  // Reason - To have context
  var {globalCurrentRoute, setGlobalCurrentRoute} = useContext(GlobalContext);
  const location = useLocation();
  // End of code - Ashlekh on 14-02-2024
  // Reason - To have context
  useEffect(() => {
    window.scrollTo(0, 0);
    getTempleTrusteeDetails();
    // Added by - Ashlekh on 14-02-2024
    // Reason - For storing currentRoute
    // localStorage.setItem("currentRoute", location.pathname);
    setGlobalCurrentRoute(location.pathname);
    // End of code by - Ashlekh on 14-02-2024
    // Reason - For storing currentRoute
  }, []);


  const getTempleTrusteeDetails = async () => {
    const response = await getTempleTrusteeDetailsApi();
    setTempleTrusteeDetails(response?.temple_trustees);
  };
  // console.log("templeTrusteeDetailssss", templeTrusteeDetails);

  return (
    <div className={`${templeTrusteeStyle.pageFrame}`}>
      <div className={`${templeTrusteeStyle.coloredBackground}`}>
        <div className={`${templeTrusteeStyle.pageContainer}`}>
          {" "}
          <div className={`${templeTrusteeStyle.title}`}>
            {Constants.templeTrusteeTitle}
          </div>
          <div>
            {templeTrusteeDetails !== null &&
            templeTrusteeDetails?.length > 0 ? (
              templeTrusteeDetails?.map((templeTrustee, index) => (
                <div key={index}>
                  {window.innerWidth > 720 ? (<div>{index % 2 == 0 ? (
                    <div className={`${templeTrusteeStyle.mainContainer}`}>
                      <div className={`${templeTrusteeStyle.imageContainer}`}>
                        <div
                          className={`${templeTrusteeStyle.imageSubContainer}`}
                        >
                          <img
                            className={`${templeTrusteeStyle.image}`}
                            src={config.baseURL + templeTrustee.image}
                            alt=""
                          />
                          <div className={`${templeTrusteeStyle.templeTrusteeNameAndDesignation}`}>
                            {templeTrustee?.name}
                          </div>
                          <div className={`${templeTrusteeStyle.templeTrusteeNameAndDesignation}`}>
                            {templeTrustee?.designation}
                          </div>
                        </div>
                      </div>
                      <div
                        className={`${templeTrusteeStyle.descriptionContainer}`}
                      >
                        <div
                          className={`${templeTrusteeStyle.descriptionSubContainer}`}
                        >
                          {parse(
                            templeTrustee?.description != null &&
                              templeTrustee?.description?.length > 0
                              ? templeTrustee.description
                              : ""
                          )}
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div className={`${templeTrusteeStyle.mainContainer}`}>
                      <div
                        className={`${templeTrusteeStyle.descriptionContainer}`}
                      >
                        <div
                          className={`${templeTrusteeStyle.descriptionSubContainer}`}
                        >
                          {parse(
                            templeTrustee?.description != null &&
                              templeTrustee?.description?.length > 0
                              ? templeTrustee.description
                              : ""
                          )}
                        </div>
                      </div>
                      <div className={`${templeTrusteeStyle.imageContainer}`}>
                        <div
                          className={`${templeTrusteeStyle.imageSubContainer}`}
                        >
                          <img
                            className={`${templeTrusteeStyle.image}`}
                            src={config.baseURL + templeTrustee.image}
                            alt=""
                          />
                          <div className={`${templeTrusteeStyle.templeTrusteeNameAndDesignation}`}>
                            {templeTrustee?.name}
                          </div>
                          <div className={`${templeTrusteeStyle.templeTrusteeNameAndDesignation}`}>
                            {templeTrustee?.designation}
                          </div>
                        </div>
                      </div>
                    </div>
                  )}</div>) : (<div className={`${templeTrusteeStyle.mainContainer}`}>
                  <div className={`${templeTrusteeStyle.imageContainer}`}>
                    <div
                      className={`${templeTrusteeStyle.imageSubContainer}`}
                    >
                      <img
                        className={`${templeTrusteeStyle.image}`}
                        src={config.baseURL + templeTrustee.image}
                        alt=""
                      />
                      <div className={`${templeTrusteeStyle.templeTrusteeNameAndDesignation}`}>
                        {templeTrustee?.name}
                      </div>
                      <div className={`${templeTrusteeStyle.templeTrusteeNameAndDesignation}`}>
                        {templeTrustee?.designation}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`${templeTrusteeStyle.descriptionContainer}`}
                  >
                    <div
                      className={`${templeTrusteeStyle.descriptionSubContainer}`}
                    >
                      {parse(
                        templeTrustee?.description != null &&
                          templeTrustee?.description?.length > 0
                          ? templeTrustee.description
                          : ""
                      )}
                    </div>
                  </div>
                </div>)}
                  
                </div>
              ))
            ) : (
              <div className={`${templeTrusteeStyle.noContentFoundText}`}>
                {Constants.dataNotFoundText}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TempleTrustee;
