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
  console.log(props.bankDetails);
  return (
    <div className={`${scannerContainerStyle.contactUsDetailsContainer}`}>
      <div className={`${scannerContainerStyle.qrDataConatainer}`}>
        <div>
          <img
            className={`${scannerContainerStyle.qrImage}`}
            src={config.baseURL + props.bankDetails.scanner_image}
            alt=""
          />
        </div>
        {/* Modification and addition by Om Shrivastava on 28-01-24
        Reason : Need to add condition when data is not present */}
        {props?.bankDetails?.name ? (
          <div className={`${scannerContainerStyle.dataContainer}`}>
            <div className={`${scannerContainerStyle.row1}`}>
              {Constants.NAME_TEXT}
            </div>
            <div className={`${scannerContainerStyle.row2}`}> - </div>
            <div className={`${scannerContainerStyle.row3}`}>
              {" "}
              {props?.bankDetails?.name}
            </div>
          </div>
        ) : null}
        {props?.bankDetails?.contact_number ? (
          <div className={`${scannerContainerStyle.dataContainer}`}>
            <div className={`${scannerContainerStyle.row1}`}>
              {Constants.contactUsTitleText}
            </div>
            <div className={`${scannerContainerStyle.row2}`}> - </div>
            <div className={`${scannerContainerStyle.row3}`}>
              {props?.bankDetails?.contact_number}
            </div>
          </div>
        ) : null}
        {props?.bankDetails?.bank_name ? (
          <div className={`${scannerContainerStyle.dataContainer}`}>
            <div className={`${scannerContainerStyle.row1}`}>UPI Id</div>
            <div className={`${scannerContainerStyle.row2}`}> - </div>
            <div className={`${scannerContainerStyle.row3}`}>
              {props?.bankDetails?.bank_name}
            </div>
          </div>
        ) : null}

         {/* End of modification and addition by Om Shrivastava on 28-01-24
        Reason : Need to add condition when data is not present */}
      </div>
    </div>
  );
};

export default ScannerContainer;
