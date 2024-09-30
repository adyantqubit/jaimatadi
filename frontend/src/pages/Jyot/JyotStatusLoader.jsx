/**
 * Created by - Ashlekh on 29-09-2024
 * Reason - To add JyotStatusLoader page
 */

import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import {
  jyotPaymentStatusAPI,
  postCashfreeJyotOrderApi,
} from "../../Api/services";
import jyotStyle from "./Jyot.module.css";
import loader from "./adyant_loader.gif";
import Constants from "../../constants/Constants";
import { Modal } from "antd";

const JyotStatusLoader = () => {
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
    nav("/jyot");
  };

  // Added by - Ashlekh on 29-09-2024
  // Reason - This useEffect will run when page loads and to post cashfree order_id
  useEffect(() => {
    const search = window.location.search;
    const params = new URLSearchParams(search);
    const order_id = params.get("order_id");
    const postCashfreeJyotOrderId = async (order_id) => {
      const response = await jyotPaymentStatusAPI(order_id);
      // alert(JSON.stringify(response))
      if (response?.payment_status == "कंप्लीटेड") {
        nav("/jyot_receipt", { state: response?.jyot_request_id });
      }
      if (response?.payment_status == "फेल्ड") {
        // nav("/jyot");
        // showModal("Jyot failed");
        showModal(response?.payment_failure_reason);
      }
      if (response?.payment_status == "कैंसल्ड") {
        // nav("/jyot");
        // showModal("Jyot cancellled");
        showModal(response?.payment_failure_reason);
      }
      if (response?.payment_status == "पेंडिंग") {
        setIsLoading(false);
        // alert(
        //   "Please click on link for navigation in Donation Receipt History"
        // );
      }
      if (response?.payment_status == "USER_DROPPED") {
        showModal(response?.payment_failure_reason);
      }
    };
    setTimeout(() => {
      postCashfreeJyotOrderId(order_id);
    }, 10000);
  }, []);
  // End of code - Ashlekh on 29-09-2024
  // Reason - This useEffect will run when page loads and to post cash free order_id
  return (
    <div className={`${jyotStyle.pageFrame}`}>
      {isLoading ? (
        <div
          className={`${jyotStyle.loaderDiv}`}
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
        <div className={`${jyotStyle.pageContainer}`}>
          <div className={`${jyotStyle.messageContainer}`}>
            <div>
              {Constants.jyotStatusLoaderMessage}{" "}
              <Link
                className={`${jyotStyle.navigationLink}`}
                to="/jyot_receipt_history"
              >
                {Constants.jyotStatusLoaderMessage2}
              </Link>
            </div>
          </div>
        </div>
      )}
      {/* Added by - Ashlekh on 29-09-2024
      Reason - To display antd modal message for cancelled and failed */}
      <Modal
        open={isModalOpen}
        onOk={handleOk}
        footer={null}
        closable={false}
        title=""
      >
        {modalMessage}
        <div className={`${jyotStyle.buttonContainer}`}>
          <button className={`${jyotStyle.button}`} onClick={handleOk}>
            OK
          </button>
        </div>
      </Modal>
      {/* End of code - Ashlekh on 29-09-2024
      Reason - To display antd modal message for cancelled and failed */}
    </div>
  );
};
export default JyotStatusLoader;
