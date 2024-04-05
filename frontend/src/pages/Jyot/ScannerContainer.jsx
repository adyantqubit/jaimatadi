/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have component that will contain scanner details
 */

import scannerContainerStyle from "./ScannerContainer.module.css";
import Constants from "../../constants/Constants";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";
import config from "../../Api/config";

const ScannerContainer = (props) => {
  return (
    // Commented by - Ashlekh on 19-03-2024
    // Reason - To remove scanner & its details
    // <div className={`${scannerContainerStyle.contactUsDetailsContainer}`}>
    //   <div className={`${scannerContainerStyle.qrDataConatainer}`}>
    //     <div>
    //       <img
    //         className={`${scannerContainerStyle.qrImage}`}
    //         src={config.baseURL + props.bankDetails.scanner_image}
    //         alt=""
    //       />
    //     </div>
    //     {/* Modification and addition by Om Shrivastava on 28-01-24
    //     Reason : Need to add condition when data is not present */}
    //     {props?.bankDetails?.name ? (
    //       <div className={`${scannerContainerStyle.dataContainer}`}>
    //         <div className={`${scannerContainerStyle.row1}`}>
    //           {Constants.NAME_TEXT}
    //         </div>
    //         <div className={`${scannerContainerStyle.row2}`}> - </div>
    //         <div className={`${scannerContainerStyle.row3}`}>
    //           {" "}
    //           {props?.bankDetails?.name}
    //         </div>
    //       </div>
    //     ) : null}
    //     {props?.bankDetails?.contact_number ? (
    //       <div className={`${scannerContainerStyle.dataContainer}`}>
    //         <div className={`${scannerContainerStyle.row1}`}>
    //           {Constants.contactUsTitleText}
    //         </div>
    //         <div className={`${scannerContainerStyle.row2}`}> - </div>
    //         <div className={`${scannerContainerStyle.row3}`}>
    //           {props?.bankDetails?.contact_number}
    //         </div>
    //       </div>
    //     ) : null}
    //     {props?.bankDetails?.bank_name ? (
    //       <div className={`${scannerContainerStyle.dataContainer}`}>
    //         <div className={`${scannerContainerStyle.row1}`}>UPI ID</div>
    //         <div className={`${scannerContainerStyle.row2}`}> - </div>
    //         <div className={`${scannerContainerStyle.row3}`}>
    //           {props?.bankDetails?.bank_name}
    //         </div>
    //       </div>
    //     ) : null}

    //      {/* End of modification and addition by Om Shrivastava on 28-01-24
    //     Reason : Need to add condition when data is not present */}
    //   </div>
    // </div>
    //End of comment - Ashlekh on 19-03-2024
    //Reason - To remove scanner & its details
    <div>
    <h3 style={{fontSize:'17px',color:'#f5781f',fontWeight:"bold", textAlign:'left',paddingLeft:'1%'}}>{Constants.noteTitleText} : </h3>

      <div
        className={scannerContainerStyle.label}
        style={{
          width: "100%",
          fontSize: "12px",
          fontWeight: "500",
          color: "red",
          paddingLeft: "1%",
          display: "flex",
          paddingTop: "1%",
        }}
      >
        <span style={{ color: "red", fontSize: "18px" }}>• </span>
        <span style={{ paddingLeft: "1%", paddingTop: "4px" }}>
          मनोकामना ज्योति कलश का मूल्य 651रु हैं।
        </span>
      </div>
      <div
        className={scannerContainerStyle.label}
        style={{
          width: "100%",
          fontSize: "12px",
          fontWeight: "500",
          color: "red",
          paddingLeft: "1%",

          display: "flex",
        }}
      >
        <span style={{ color: "red", fontSize: "18px" }}>• </span>
        <span style={{ paddingLeft: "1%", paddingTop: "4px" }}>
          अखण्ड ज्योति कलश का मूल्य 25001 रू हैं
        </span>
      </div>
      <div
        className={scannerContainerStyle.label}
        style={{
          width: "100%",
          fontSize: "12px",
          fontWeight: "500",
          color: "red",
          paddingLeft: "1%",

          display: "flex",
        }}
      >
        <span style={{ color: "red", fontSize: "18px" }}>• </span>
        <span style={{ paddingLeft: "1%", paddingTop: "4px" }}>
          ऊपर उल्लेखित ज्योति कलशों में से किसी को भी आपके नाम पर आजीवन जलाए
          रखने का विकल्प चुना जा सकता हैं।
        </span>
      </div>
    </div>
  );
};

export default ScannerContainer;
