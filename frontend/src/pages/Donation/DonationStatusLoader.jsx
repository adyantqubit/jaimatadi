/**
 * Created by - Ashlekh on 28-09-2024
 * Reason - To have DonationStatusLoader page
 */
import { useContext, useEffect, useState } from "react";
import {
  donationPaymentStatusAPI,
  getCashfreeOerderDetails,
  postCashfreeDonationOrderApi,
} from "../../Api/services";

import donationStyle from "./Donation.module.css";
import loader from "./adyant_loader.gif";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Constants from "../../constants/Constants";
import { Modal } from "antd";

const DonationStatusLoader = () => {
  const location = useLocation();
  const nav = useNavigate();
  const [isLoading, setIsLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMessage, setModalMessage] = useState("");
  const showModal = (message) => {
    setModalMessage(message);
    setIsModalOpen(true);
  };
  const handleOk = () => {
    setIsModalOpen(false);
    nav("/donation");
  };
  // Added by - Ashlekh on 28-09-2024
  // Reason - This useEffect will run when page loads and to post cashfree order_id
  useEffect(() => {
    const search = window.location.search;
    const params = new URLSearchParams(search);
    const order_id = params.get("order_id");
    // const getOrderStatus = async () => {
    //   const response = await getCashfreeOerderDetails(order_id);
    //   console.log("response@getOrderStatus", response);
    // };
    // getOrderStatus();
    const postCashfreeOrderId = async (order_id) => {
      const response = await donationPaymentStatusAPI(order_id);
      // alert(JSON.stringify(response))
      if (response?.payment_status == "कंप्लीटेड") {
        // nav("/donation_receipt", { state:response?.donation_receipt });
        nav("/donation_receipt", { state: response?.donation_request_id });
      }
      if (response?.payment_status == "फेल्ड") {
        // nav("/donation")
        // showModal(Constants.failedMessage);
        showModal(response?.payment_failure_reason)
      }
      if (response?.payment_status == "कैंसल्ड") {
        // nav("/donation");
        showModal(response?.payment_failure_reason);
      }
      if (response?.payment_status == "पेंडिंग") {
        setIsLoading(false);
        // alert(
        //   "Please click on link for navigation in Donation Receipt History"
        // );
      }
      if (response?.payment_status == "USER_DROPPED") {
        showModal(response?.payment_failure_reason)
      }
    };
    setTimeout(() => {
      postCashfreeOrderId(order_id);
    }, 10000);
  }, []);
  // End of code - Ashlekh on 28-09-2024
  // Reason - This useEffect will run when page loads and to post cash free order_id

  return (
    <div className={`${donationStyle.pageFrame}`}>
      {isLoading ? (
        <div
          className={`${donationStyle.loaderDiv}`}
          style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "93vh",
          }}
        >
          <img style={{ height: "30vh" }} src={loader} />
        </div>
      ) : (
        <div className={`${donationStyle.pageContainer}`}>
          <div className={`${donationStyle.messageContainer}`}>
            <div>
              {Constants.donationStatusLoaderMessage}{" "}
              <Link
                className={`${donationStyle.navigationLink}`}
                to="/donation_receipt_history"
              >
                {Constants.donationStatusLoaderMessage2}
              </Link>
            </div>
          </div>
        </div>
      )}
      {/* Added by - Ashlekh on 29-09-2024
      Reason - To display message for cancelled and failed in antd modal */}
      <Modal
        open={isModalOpen}
        onOk={handleOk}
        footer={null}
        closable={false}
        title=""
      >
        {modalMessage}
        <div className={`${donationStyle.buttonContainer}`}>
          <button
            className={`${donationStyle.button}`}
            onClick={handleOk}
          >
            OK
          </button>
        </div>
      </Modal>
      {/* End of code - Ashlekh on 29-09-2024
      Reason - To display antd modal message for cancelled and failed */}
    </div>
  );
};

export default DonationStatusLoader;
