/**
 * Created by - Ashish Dewangan on 27-01-2024
 * Reason - To have jyot receipt page
 */
import { useEffect, useRef, useState } from "react";
import { getJyotReceiptApi } from "../../Api/services";
import { useLocation } from "react-router-dom";
import jyotReceiptStyle from "./JyotReceipt.module.css";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";
import ReactToPrint from "react-to-print";
import { usePDF } from "react-to-pdf";
import { ToWords } from "to-words";


const JyotReceipt = () => {
  const [jyotReceipt, setJyotReceipt] = useState({});

  const location = useLocation();
  const dataReceived = location.state;

  const jyotId = dataReceived.id;
  // Addition by Om Shrivastava on 04-02-24
  // Reaosn : Need to create this const for save the jyot receipt
  const { toPDF, targetRef } = usePDF({ filename: "jyot_receipt.pdf" });
  // End of addition by Om Shrivastava on 04-02-24
  // Reaosn : Need to create this const for save the jyot receipt

  useEffect(() => {
    // notificationObject.dismissAll();
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (jyotId != null && jyotId != "") {
      getJyotReceipt();
    }
  }, [jyotId]);

  const getJyotReceipt = async () => {
    const response = await getJyotReceiptApi(jyotId);
    if (response?.jyot_receipt) {
      setJyotReceipt(response?.jyot_receipt);
    }
  };

  function extractDateTime(format) {
    var date = format?.substring(0, 10);
    var time = format?.substring(11, 19);
    return { date, time };
  }
  const date = new Date();

  let componentRef = useRef();

  let day = date.getDate();
  let month = date.getMonth() + 1;
  let year = date.getFullYear();

  let currentDate = `${day}-${month}-${year}`;
  // Addition by Om Shrivastava on 08-02-24
  // Reason : Need to add the hindi word for the amount section
  var toWords = new ToWords({
    localeCode: "hi-IN",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
      currencyOptions: {
        // can be used to override defaults for the selected locale
        name: "Rupee",
        plural: "रुपये ",
        symbol: "₹",
        fractionalUnit: {
          name: "Paisa",
          plural: "Paise",
          symbol: "",
        },
      },
    },
  });

  var amountInHindi = toWords?.convert(jyotReceipt?.amount != undefined ? jyotReceipt?.amount :0); 
  // End of Modification and addition by Om Shrivastava on 08-02-24
  // Reason : Need to add the hindi word for the amount section


  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */
    <div className={`${jyotReceiptStyle.pageFrame}`}>
      <div className={`${jyotReceiptStyle.coloredBackground}`}>
        {/* End of code addition by - Ashish Dewangan on 01-02-2024
      Reason - To have background image */}
        <div className={`${jyotReceiptStyle.pageContainer}`}>
          {" "}
          {/* Addition by Om Shrivastava on 04-02-24
          Reason : Need to create div for download the receipt */}
          <div ref={targetRef}>
            <div ref={(el) => (componentRef = el)}>
              <div className={`${jyotReceiptStyle.title}`}>
                {Constants.receiptTitleText}
              </div>
              <div className={`${jyotReceiptStyle.content}`}>
                <div className={`${jyotReceiptStyle.borderedContainer}`}>
                  {/* Added by - Ashish Dewangan on 01-02-2024
                Reason - To add watermark on receipt */}
                  <div className={`${jyotReceiptStyle.watermarkBackground}`}>
                    {/* End of addition by - Ashish Dewangan on 01-02-2024
                  Reason - To add watermark on receipt */}
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div
                        className={`${jyotReceiptStyle.row}`}
                        style={{ width: "40%" }}
                      >
                        <div className={`${jyotReceiptStyle.label}`}>
                          {Constants.receiptTitleText}
                        </div>
                        <div className={`${jyotReceiptStyle.value}`}>
                          :&nbsp; &nbsp;
                          {dataReceived?.receipt_number != "" ? (
                            dataReceived.receipt_number
                          ) : (
                            <span style={{ paddingLeft: "13%" }}>-</span>
                          )}
                        </div>
                      </div>
                      <div
                        // className={`${jyotReceiptStyle.row}`}
                        className={`${jyotReceiptStyle.row} ${jyotReceiptStyle.dateField}`}
                      >
                        <div className={`${jyotReceiptStyle.label}`}>
                          {Constants.DATE_TEXT}
                        </div>
                        <div
                          className={`${jyotReceiptStyle.value}`}
                          style={{ wordBreak: "break-all" }}
                        >
                          :&nbsp;&nbsp;{currentDate}
                        </div>
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.JYOT_NUMBER_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt.jyot_number != null ? (
                          <span> {jyotReceipt.jyot_number}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.PARV_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.parv_value != "" ? (
                          <span> {jyotReceipt?.parv_value}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.JYOT_TITLE_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.jyot_kalash_type != "" ? (
                          <span> {jyotReceipt?.jyot_type_value}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.NAME_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.name != "" ||
                        jyotReceipt?.name != null ? (
                          <span> {jyotReceipt?.name}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.AGE_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {/* Code changed by - Ashlekh on 08-02-2024
                        Reason - For displaying (-) in age section */}
                        {/* {jyotReceipt?.dob != null ? ( */}
                        {jyotReceipt?.dob != "" ? (
                        // End of code by - Ashlekh on 08-02-2024
                        // Reason - For displaying (-) in age section
                          <span> {jyotReceipt?.dob}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.GENDER_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.gender != null ? (
                          <span> {jyotReceipt?.gender}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.ADDRESS_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.address != "" ? (
                          <span> {jyotReceipt.address}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.CONTACT_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.contact_number != "" ? (
                          <span> {jyotReceipt?.contact_number}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.RUPEE_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        {jyotReceipt?.amount != "" ? (
                          <span> {jyotReceipt?.amount}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                      {/* Added by - Ashish Dewangan on 01-02-2024
                      Reason - To add watermark on receipt */}
                    </div>
                    {/* End of code addition by - Ashish Dewangan on 01-02-2024
                      Reason - To add watermark on receipt */}
                    {/* Addition by Om Shrivastava on 08-02-24
                    Reason : Need to show the rupees in word  */}
                    <div className={`${jyotReceiptStyle.row}`}>
                      <div className={`${jyotReceiptStyle.label}`}>
                        {Constants.RUPEE_IN_WORD}
                      </div>
                      
                      <div className={`${jyotReceiptStyle.value}`}>
                        :&nbsp;
                        ( {amountInHindi})
                      </div>

                      {/* End of addition by Om Shrivastava on 08-02-24
                    Reason : Need to show the rupees in word  */}
                     
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* End of addition by Om Shrivastava on 04-02-24
          Reason : Need to create div for download the receipt */}
          <div className={`${jyotReceiptStyle.title}`}>
            <div className={jyotReceiptStyle.buttonContainer}>
              <ReactToPrint
                trigger={() => (
                  <button
                    className={jyotReceiptStyle.button}
                    // style={{ width: "10%" }}
                    type="submit"
                  >
                    {Constants.PRINT_RECEIPT}
                  </button>
                )}
                content={() => componentRef}
              ></ReactToPrint>

              <button
                className={jyotReceiptStyle.button}
                // style={{ width: "10%" }}
                type="submit"
                onClick={() => toPDF()}
              >
                {Constants.DOWNLOAD_TEXT}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JyotReceipt;
