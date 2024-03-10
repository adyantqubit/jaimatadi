/**
 * Created by - Ashish Dewangan on 27-01-2024
 * Reason - To have jyot receipt page
 */
import { useEffect, useRef, useState } from "react";
import { getContactUsDetailsApi, getJyotReceiptApi } from "../../Api/services";
import { useLocation } from "react-router-dom";
import jyotReceiptStyle from "./JyotReceipt.module.css";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";
import ReactToPrint from "react-to-print";
import { usePDF } from "react-to-pdf";
import { ToWords } from "to-words";
import { GlobalContext } from "../../context/Context";
import { useContext } from "react";

const JyotReceipt = () => {
  const [jyotReceipt, setJyotReceipt] = useState({});

  const [contactUsDetails, setContactUsDetails] = useState({});

  const location = useLocation();
  const dataReceived = location.state;
  /**
   * Modified by - Ashish Dewangan on 10-03-2024
   * Reason - Because jyot request id is coming in location.state directly
   */
  // const jyotId = dataReceived.id;
  const jyotId = location.state;
  /**
   * End of modification by - Ashish Dewangan on 10-03-2024
   * Reason - Because jyot request id is coming in location.state directly
   */
  // Addition by Om Shrivastava on 04-02-24
  // Reaosn : Need to create this const for save the jyot receipt
  const { toPDF, targetRef } = usePDF({ filename: "jyot_receipt.pdf" });
  // End of addition by Om Shrivastava on 04-02-24
  // Reaosn : Need to create this const for save the jyot receipt

  // Added by - Ashlekh on 14-02-2024
  // Reason - To have context
  var { globalCurrentRoute, setGlobalCurrentRoute } = useContext(GlobalContext);
  // End of code - Ashlekh on 14-02-2024
  // Reason - To have context

  useEffect(() => {
    // notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getContactUsDetails();
  }, []);

  // Addition by Om Shrivastava on 10-02-24
  // Reason : Need to get admin details
  const getContactUsDetails = async () => {
    const response = await getContactUsDetailsApi();
    if (response?.contact_us_details != null) {
      setContactUsDetails(response?.contact_us_details);
    }
  };
  // End of addition by Om Shrivastava on 10-02-24
  // Reason : Need to get admin details

  useEffect(() => {
    if (jyotId != null && jyotId != "") {
      getJyotReceipt();
    }
    // Added by - Ashlekh on 14-02-2024
    // Reason - To store current Route
    // localStorage.setItem("currentRoute", location.pathname);
    setGlobalCurrentRoute(location.pathname);
    // End of code - Ashlekh on 14-02-2024
    // Reason - To store current Route
  }, [jyotId]);

  const getJyotReceipt = async () => {
    const response = await getJyotReceiptApi(jyotId);
    if (response?.jyot_receipt) {
      setJyotReceipt(response?.jyot_receipt);
    }
  };

  function ExtractDateTime(format) {
    var d = new Date(format);
    var date = format?.substring(0, 10).split("-").reverse().join("/");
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
        plural: "रुपये मात्र ",
        symbol: "₹",
        fractionalUnit: {
          name: "Paisa",
          plural: "Paise",
          symbol: "",
        },
      },
    },
  });

  var amountInHindi = toWords?.convert(
    jyotReceipt?.amount != undefined ? jyotReceipt?.amount : 0
  );
  // End of Modification and addition by Om Shrivastava on 08-02-24
  // Reason : Need to add the hindi word for the amount section

  return (
    /**
     * Added by - Ashish Dewangan on 01-02-2024
     * Reason - To have background image
     */

    // Commnted by Om Shrivastava on 11-02-24
    // Reason : Need to remove this design
    // <div className={`${jyotReceiptStyle.pageFrame}`}>
    //   <div className={`${jyotReceiptStyle.coloredBackground}`}>

    //     <div className={`${jyotReceiptStyle.pageContainer}`}>
    //       {" "}

    //       <div ref={targetRef}>
    //         <div ref={(el) => (componentRef = el)}>
    //           <div className={`${jyotReceiptStyle.title}`}>
    //             {Constants.receiptTitleText}
    //           </div>
    //           <div className={`${jyotReceiptStyle.content}`}>
    //             <div className={`${jyotReceiptStyle.borderedContainer}`}>

    //               <div className={`${jyotReceiptStyle.watermarkBackground}`}>

    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div
    //                     className={`${jyotReceiptStyle.row}`}
    //                     style={{ width: "40%" }}
    //                   >
    //                     <div className={`${jyotReceiptStyle.label}`}>
    //                       {Constants.receiptTitleText}
    //                     </div>
    //                     <div className={`${jyotReceiptStyle.value}`}>
    //                       :&nbsp; &nbsp;
    //                       {dataReceived?.receipt_number != "" ? (
    //                         dataReceived.receipt_number
    //                       ) : (
    //                         <span style={{ paddingLeft: "13%" }}>-</span>
    //                       )}
    //                     </div>
    //                   </div>
    //                   <div
    //                     className={`${jyotReceiptStyle.row} ${jyotReceiptStyle.dateField}`}
    //                   >
    //                     <div className={`${jyotReceiptStyle.label}`}>
    //                       {Constants.DATE_TEXT}
    //                     </div>
    //                     <div
    //                       className={`${jyotReceiptStyle.value}`}
    //                       style={{ wordBreak: "break-all" }}
    //                     >
    //                       :&nbsp;&nbsp;{currentDate}
    //                     </div>
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.JYOT_NUMBER_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt.jyot_number != null ? (
    //                       <span> {jyotReceipt.jyot_number}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.PARV_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.parv_value != "" ? (
    //                       <span> {jyotReceipt?.parv_value}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.JYOT_TITLE_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.jyot_kalash_type != "" ? (
    //                       <span> {jyotReceipt?.jyot_type_value}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.NAME_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.name != "" ||
    //                     jyotReceipt?.name != null ? (
    //                       <span> {jyotReceipt?.name}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.AGE_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;

    //                     {jyotReceipt?.dob != "" ? (

    //                       <span> {jyotReceipt?.dob}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.GENDER_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.gender != null ? (
    //                       <span> {jyotReceipt?.gender}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.ADDRESS_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.address != "" ? (
    //                       <span> {jyotReceipt.address}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.CONTACT_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.contact_number != "" ? (
    //                       <span> {jyotReceipt?.contact_number}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>
    //                 </div>
    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.RUPEE_TEXT}
    //                   </div>
    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     {jyotReceipt?.amount != "" ? (
    //                       <span> {jyotReceipt?.amount}</span>
    //                     ) : (
    //                       <span style={{ paddingLeft: "13%" }}>-</span>
    //                     )}
    //                   </div>

    //                 </div>

    //                 <div className={`${jyotReceiptStyle.row}`}>
    //                   <div className={`${jyotReceiptStyle.label}`}>
    //                     {Constants.RUPEE_IN_WORD}
    //                   </div>

    //                   <div className={`${jyotReceiptStyle.value}`}>
    //                     :&nbsp;
    //                     ( {amountInHindi})
    //                   </div>

    //                 </div>
    //               </div>
    //             </div>
    //           </div>
    //         </div>
    //       </div>

    //       <div className={`${jyotReceiptStyle.title}`}>
    //         <div className={jyotReceiptStyle.buttonContainer}>
    //           <ReactToPrint
    //             trigger={() => (
    //               <button
    //                 className={jyotReceiptStyle.button}
    //                 type="submit"
    //               >
    //                 {Constants.PRINT_RECEIPT}
    //               </button>
    //             )}
    //             content={() => componentRef}
    //           ></ReactToPrint>

    //           <button
    //             className={jyotReceiptStyle.button}
    //             type="submit"
    //             onClick={() => toPDF()}
    //           >
    //             {Constants.DOWNLOAD_TEXT}
    //           </button>
    //         </div>
    //       </div>
    //     </div>
    //   </div>
    // </div>
    // End of commnted by Om Shrivastava on 11-02-24
    // Reason : Need to remove this design

    <div className={`${jyotReceiptStyle.pageFrame}`}>
      <div className={`${jyotReceiptStyle.coloredBackground}`}>
        <div className={`${jyotReceiptStyle.pageContainer}`}>
          {" "}
          <div ref={targetRef}>
            <div ref={(el) => (componentRef = el)}>
              <div className={`${jyotReceiptStyle.title}`}>
                {Constants.receiptTitleText}
              </div>

              <div className={`${jyotReceiptStyle.receiptContainer}`}>
                <div className={`${jyotReceiptStyle.receiptFirstRowContainer}`}>
                  <div className={`${jyotReceiptStyle.receiptImgContainer}`}>
                    <img
                      className={`${jyotReceiptStyle.receiptImg}`}
                      src="project_logo.png"
                      alt=""
                    />
                  </div>

                  <div className={`${jyotReceiptStyle.adminDetailsContainer}`}>
                    {/* Addition by Om Shrivastava on 15-02-24
                    Reason : Need to add the current date */}
                    <div
                      className={`${jyotReceiptStyle.headingDateConatainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.heading}`}
                        // style={{ border: "1px solid red", marginLeft: "6.5%" }}
                      >
                        <img
                          className={`${jyotReceiptStyle.receiptHeadingImg}`}
                          src="jyot_heading.png"
                          alt=""
                        />
                      </div>
                      <div style={{ fontSize: "12px", fontWeight: "bold" }}>
                        {" "}
                        {currentDate}
                      </div>
                    </div>
                    {/* End of addition by Om Shrivastava on 15-02-24
                    Reason : Need to add the current date */}
                    {/* Addition by Om Shrivastava on 15-02-24
                    Reason : Need to add condtion when address is null then no need to so this div */}
                    {contactUsDetails.address !== null ? (
                      <div className={`${jyotReceiptStyle.receiptAddress}`}>
                        {contactUsDetails?.address
                          ? contactUsDetails.address
                          : ""}
                      </div>
                    ) : null}
                    {/* End of addition by Om Shrivastava on 15-02-24
                    Reason : Need to add condtion when address is null then no need to so this div */}
                    {console.log(contactUsDetails)}
                    {/* Addition by Om Shrivastava on 15-02-24
                    Reason : Need to set the contact data when its null  */}
                    {/* {contactUsDetails!=undefined||contactUsDetails!=null|| contactUsDetails.length>0?  */}

                    {contactUsDetails.contact_number1 != null ||
                    contactUsDetails.contact_number1 != undefined ? (
                      <div className={`${jyotReceiptStyle.receiptContact}`}>
                        <>
                          {Constants.contactUsTitleText}{" "}
                          {contactUsDetails.contact_number1}
                        </>

                        {contactUsDetails.contact_number2 !== null ? (
                          <>-{contactUsDetails.contact_number2}</>
                        ) : null}
                      </div>
                    ) : null}
                    {/* // :null} */}
                    {/* End of addition by Om Shrivastava on 15-02-24
                    Reason : Need to set the contact data when its null */}
                    <div className={`${jyotReceiptStyle.parvData}`}>
                      {dataReceived.parv_name} (
                      {ExtractDateTime(dataReceived.fromDate).date} -{" "}
                      {ExtractDateTime(dataReceived.endDate).date})
                    </div>
                  </div>
                </div>

                <div
                  className={`${jyotReceiptStyle.receiptSecondRowContainer}`}
                  style={{ padding: "0.5% 0% 0% 2%" }}
                >
                  <div className={`${jyotReceiptStyle.receiptDataContainer}`}>
                    <div
                      className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.receiptTitleText}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {dataReceived?.receipt_number != "" ? (
                          dataReceived.receipt_number
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div
                      className={`${jyotReceiptStyle.receiptSecondColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.JYOT_NUMBER_TEXT}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {jyotReceipt.jyot_number != null ? (
                          <span> {jyotReceipt.jyot_number}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                  </div>
                  {/* Added by - Ashlekh on 26-02-2024
                  Reason - For having jyot section */}
                  <div className={`${jyotReceiptStyle.receiptDataContainer}`} style={{paddingTop: "1%"}}>
                    <div className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}>
                      <div className={`${jyotReceiptStyle.receiptAddressFirstColumnData}`}>
                        {Constants.JYOT_TITLE_TEXT}
                      </div>
                      <div className={`${jyotReceiptStyle.receiptAddressSecondColumnData}`}> : </div>
                      <div
                        className={`${jyotReceiptStyle.receiptAddressThirdColumnData}`}
                      >
                        {jyotReceipt?.jyot_value != "" ? (
                          <span> {jyotReceipt?.jyot_value}</span>
                        ) : (
                          <span style={{ paddingLeft: "5.6%" }}>-</span>
                        )}
                      </div>  
                    </div>
                  </div>
                  {/* End of code - Ashlekh on 26-02-2024
                  Reason - For have jyot section */}
                  <div
                    className={`${jyotReceiptStyle.receiptDataContainer}`}
                    // style={{
                    //   display: "flex",
                    //   border: "1px solid green",
                    //   flexWrap: "wrap",
                    // }}
                    style={{ paddingTop: "1%" }}
                  >
                    <div
                      className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}
                    >
                      <div
                        // className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                        className={`${jyotReceiptStyle.receiptAddressFirstColumnData}`}
                      >
                        {/* {Constants.JYOT_TITLE_TEXT}{" "} */}
                        {Constants.JYOTTYPE_TEXT}{" "}
                      </div>
                      <div
                        // className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                        className={`${jyotReceiptStyle.receiptAddressSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        // className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                        className={`${jyotReceiptStyle.receiptAddressThirdColumnData}`}
                      >
                        {jyotReceipt?.jyot_kalash_type != "" ? (
                          <span> {jyotReceipt?.jyot_type_value}</span>
                        ) : (
                          <span style={{ paddingLeft: "5.6%" }}>-</span>
                        )}
                      </div>
                    </div>
                    {/* Commented by Om Shrivastava on 15-02-24
                    Reason : Need to remove this date and set the top of the page */}
                    {/* <div
                      className={`${jyotReceiptStyle.receiptSecondColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.DATE_TEXT}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {currentDate}
                      </div>
                    </div> */}
                    {/* End of commented by Om Shrivastava on 15-02-24
                    Reason : Need to remove this date and set the top of the page */}
                  </div>
                  <div
                    className={`${jyotReceiptStyle.receiptDataContainer}`}
                    style={{ paddingTop: "1%" }}
                  >
                    <div
                      className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.NAME_TEXT}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {jyotReceipt?.name != "" ||
                        jyotReceipt?.name != null ? (
                          <span> {jyotReceipt?.name}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div
                      className={`${jyotReceiptStyle.receiptSecondColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.receiptMobileNumber}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {jyotReceipt?.contact_number != "" ? (
                          <span> {jyotReceipt?.contact_number}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div className={`${jyotReceiptStyle.receiptDataContainer}`}>
                    <div
                      className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.AGE_TEXT}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {jyotReceipt?.dob != "" ? (
                          <span> {jyotReceipt?.dob}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                    <div
                      className={`${jyotReceiptStyle.receiptSecondColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.GENDER_TEXT}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData}`}
                      >
                        {jyotReceipt?.gender != null && jyotReceipt.gender != "" ? (
                          <span> {jyotReceipt.gender}</span>
                        ) : (
                          <span style={{ paddingLeft: "13%" }}>-</span>
                        )}
                      </div>
                    </div>
                  </div>
                  <div
                    className={`${jyotReceiptStyle.receiptDataContainer}`}
                    style={{ paddingTop: "1%" }}
                  >
                    <div
                      className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}
                    >
                      <div
                        // className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                        className={`${jyotReceiptStyle.receiptAddressFirstColumnData}`}
                      >
                        {Constants.ADDRESS_TEXT}{" "}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptAddressSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptAddressThirdColumnData}`}
                      >
                        {jyotReceipt?.address != "" ? (
                          <span> {jyotReceipt.address}</span>
                        ) : (
                          <span style={{ paddingLeft: "5.1%" }}>-</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div
                    className={`${jyotReceiptStyle.receiptDataContainer}`}
                    style={{ paddingTop: "1%" }}
                  >
                    <div
                      className={`${jyotReceiptStyle.receiptFirstColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.RUPEE_TEXT}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData} ${jyotReceiptStyle.receiptThirdColumnBtn}`}
                      >
                        <button
                          style={{
                            paddingLeft: "3px",
                            height: "40px",
                            cursor: "none",
                          }}
                          className={`${jyotReceiptStyle.donation_button}`}
                        >
                          {jyotReceipt?.amount != "" ? (
                            <span> {jyotReceipt?.amount} /-</span>
                          ) : (
                            <span style={{ paddingLeft: "12%" }}>-</span>
                          )}
                        </button>
                      </div>
                    </div>
                    <div
                      className={`${jyotReceiptStyle.receiptSecondColumnDataContainer}`}
                    >
                      <div
                        className={`${jyotReceiptStyle.receiptFirstColumnData}`}
                      >
                        {Constants.RUPEE_IN_WORD}
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptSecondColumnData}`}
                      >
                        :
                      </div>
                      <div
                        className={`${jyotReceiptStyle.receiptThirdColumnData} ${jyotReceiptStyle.receiptThirdColumnBtn}`}
                      >
                        <button
                          style={{ cursor: "none" }}
                          className={`${jyotReceiptStyle.donation_button}`}
                        >
                          {amountInHindi}
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={`${jyotReceiptStyle.receiptThirdRowContainer}`} style={{paddingBottom:'1.5%'}}>
                  <div
                    className={`${jyotReceiptStyle.receiptSignatureFirstColumnData}`}
                  >
                    {Constants.RECIEVER_SIGNATURE_TEXT}
                  </div>
                  <div
                    className={`${jyotReceiptStyle.receiptSignatureSecondColumnData}`}
                  >
                    :
                  </div>
                  <div
                    className={`${jyotReceiptStyle.receiptSignatureThirdColumnData}`}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div className={`${jyotReceiptStyle.title}`}>
            <div className={jyotReceiptStyle.buttonContainer}>
              <ReactToPrint
                trigger={() => (
                  <button className={jyotReceiptStyle.button} type="submit">
                    {Constants.PRINT_RECEIPT}
                  </button>
                )}
                content={() => componentRef}
              ></ReactToPrint>

              <button
                className={jyotReceiptStyle.button}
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
