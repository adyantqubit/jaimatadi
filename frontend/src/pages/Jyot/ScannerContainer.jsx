/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have component that will contain scanner details
 */

import scannerContainerStyle from "./ScannerContainer.module.css";
import Constants from "../../constants/Constants";
import { MdEmail } from "react-icons/md";
import { BsFillTelephoneFill } from "react-icons/bs";

const ScannerContainer = (props) => {
  return (
    <div className={`${scannerContainerStyle.contactUsDetailsContainer}`}>
      <div className={`${scannerContainerStyle.qrDataConatainer}`}>
        <div>
          <img
            className={`${scannerContainerStyle.qrImage}`}
            src="https://qrcg-free-editor.qr-code-generator.com/main/assets/images/websiteQRCode_noFrame.png"
            alt=""
          />
        </div>

        <div className={`${scannerContainerStyle.dataContainer}`}>
          <div className={`${scannerContainerStyle.row1}`}>
            {Constants.nameText}
          </div>
          <div className={`${scannerContainerStyle.row2}`}> - </div>
          <div className={`${scannerContainerStyle.row3}`}> {"ईशान "} </div>
        </div>

        <div className={`${scannerContainerStyle.dataContainer}`}>
          <div className={`${scannerContainerStyle.row1}`}>
            {Constants.contactUsTitleText}
          </div>
          <div className={`${scannerContainerStyle.row2}`}> - </div>
          <div className={`${scannerContainerStyle.row3}`}> 91234567832 </div>
        </div>

        <div className={`${scannerContainerStyle.dataContainer}`}>
          <div className={`${scannerContainerStyle.row1}`}>
            {Constants.accountText}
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
