/**
 * Added by - Ashlekh on 16-09-2024
 * Reason - To have section for Shipping Delivery
 */

import { useEffect, useState } from "react";
import { getShippingAndDeliveryDetailsApi } from "../../Api/services";
import shippingAndDeliveryStyle from "./shippingAndDelivery.module.css";
import notificationObject from "../../components/Widgets/Notification/Notification";
import Constants from "../../constants/Constants";
import parse from "html-react-parser";

const ShippingAndDelivery = () => {
  const [shippingAndDeliveryDetails, setShippingAndDeliveryDetails] =
    useState("");
  const [isLoading, setIsLoading] = useState(true);
  // Added by - Ashlekh on 16-09-2024
  // Reason - This useEffect will executes when page reloads
  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getShippingAndDelivery();
  }, []);
  // End of code - Ashlekh on 16-09-2024
  // Reason - This useEffect will executes when page reloads

  // Added by - Ashlekh on 16-09-2024
  // Reason - To get details from backend
  const getShippingAndDelivery = async () => {
    try {
      const response = await getShippingAndDeliveryDetailsApi();
      setShippingAndDeliveryDetails(response?.website_content);
    } catch (error) {
      console.error("Error fetching Shipping Delivery details", error);
    } finally {
      setIsLoading(false);
    }
  };
  // End of code - Ashlekh on 16-09-2024
  // Reason - To get details from backend
  return (
    <div className={`${shippingAndDeliveryStyle.pageFrame}`}>
      {isLoading ? (
        <div
          className={`${shippingAndDeliveryStyle.loaderDiv}`}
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
        <div className={`${shippingAndDeliveryStyle.coloredBackground}`}>
          <div className={`${shippingAndDeliveryStyle.pageContainer}`}>
            {" "}
            <div className={`${shippingAndDeliveryStyle.title}`}>
              {Constants.shippingAndDeliveryTitleText}
            </div>
            <div className={`${shippingAndDeliveryStyle.content}`}>
              {parse(
                shippingAndDeliveryDetails?.shipping_delivery != null &&
                shippingAndDeliveryDetails?.shipping_delivery?.trim().length > 0
                  ? `<div >
                ${shippingAndDeliveryDetails?.shipping_delivery}
              </div>`
                  : ""
              )}
              {(shippingAndDeliveryDetails?.shipping_delivery == null ||
                shippingAndDeliveryDetails?.shipping_delivery?.trim().length == 0) && (
                <div
                  className={`${shippingAndDeliveryStyle.noContentFoundText}`}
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
export default ShippingAndDelivery;
