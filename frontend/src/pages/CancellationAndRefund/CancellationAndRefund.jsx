/**
 * Added by - Ashlekh on 16-09-2024
 * Reason - To have section for Cancellation and Refund
 */

import { useEffect, useState } from "react";
import { getCancellationAndRefundDetailsApi } from "../../Api/services";
import cancellationAndRefundStyle from "./cancellationAndRefund.module.css";
import notificationObject from "../../components/Widgets/Notification/Notification";
import Constants from "../../constants/Constants";
import parse from "html-react-parser";

const CancellationAndRefund = () => {
  const [cancellationRefundDetails, setCancellationAndRefundDetails] =
    useState("");
  const [isLoading, setIsLoading] = useState(true);
  // Added by - Ashlekh on 16-09-2024
  // Reason - This useEffect will executes when page reloads
  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getCancellationAndRefund();
  }, []);
  // End of code - Ashlekh on 16-09-2024
  // Reason - This useEffect will executes when page reloads

  // Added by - Ashlekh on 16-09-2024
  // Reason - To get details from backend
  const getCancellationAndRefund = async () => {
    try {
      const response = await getCancellationAndRefundDetailsApi();
      setCancellationAndRefundDetails(response?.website_content);
    } catch (error) {
      console.error("Error fetching Cancellation And Refund details", error);
    } finally {
      setIsLoading(false);
    }
  };
  // End of code - Ashlekh on 16-09-2024
  // Reason - To get details from backend
  return (
    <div className={`${cancellationAndRefundStyle.pageFrame}`}>
      {isLoading ? (
        <div
          className={`${cancellationAndRefundStyle.loaderDiv}`}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "93vh",
          }}
        >
          <img style={{ height: "30vh" }} src="adyant_loader.gif" />
        </div>
      ) : (
        <div className={`${cancellationAndRefundStyle.coloredBackground}`}>
          <div className={`${cancellationAndRefundStyle.pageContainer}`}>
            {" "}
            <div className={`${cancellationAndRefundStyle.title}`}>
              {Constants.cancellationAndRefundTitleText}
            </div>
            <div className={`${cancellationAndRefundStyle.content}`}>
              {parse(
                cancellationRefundDetails?.cancellation_and_refund != null &&
                  cancellationRefundDetails?.cancellation_and_refund?.trim()?.length > 0
                  ? `<div >
                ${cancellationRefundDetails?.cancellation_and_refund}
              </div>`
                  : ""
              )}
              {(cancellationRefundDetails?.cancellation_and_refund == null ||
                cancellationRefundDetails?.cancellation_and_refund?.trim().length == 0) && (
                <div
                  className={`${cancellationAndRefundStyle.noContentFoundText}`}
                >
                  {Constants.dataNotFoundText}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
export default CancellationAndRefund;
