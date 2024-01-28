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
  console.log(props.bankDetails)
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

        <div className={`${scannerContainerStyle.dataContainer}`}>
          <div className={`${scannerContainerStyle.row1}`}>
          {Constants.NAME_TEXT}
          </div>
          <div className={`${scannerContainerStyle.row2}`}> - </div>
          <div className={`${scannerContainerStyle.row3}`}> {props.bankDetails.name}</div>
        </div>

        <div className={`${scannerContainerStyle.dataContainer}`}>
          <div className={`${scannerContainerStyle.row1}`}>
            {Constants.contactUsTitleText}
          </div>
          <div className={`${scannerContainerStyle.row2}`}> - </div>
          <div className={`${scannerContainerStyle.row3}`}> 
          {props.bankDetails.contact_number}
          
           </div>
        </div>

        <div className={`${scannerContainerStyle.dataContainer}`}>
          <div className={`${scannerContainerStyle.row1}`}>
            {Constants.ACCOUNT_TEXT}
          </div>
          <div className={`${scannerContainerStyle.row2}`}> - </div>
          <div className={`${scannerContainerStyle.row3}`}>
            {" "}
            123456789123456789{" "}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ScannerContainer;
