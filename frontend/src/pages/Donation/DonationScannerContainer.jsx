/**
 * Created by - Om Shrivastava on 14-02-24
 * Reason - To have component that will contain scanner details
 */

import donationScannerConatainerStyle from "./DonationScannerContainer.module.css";
import Constants from "../../constants/Constants";
import config from "../../Api/config";

const DonationScannerContainer = (props) => {
    console.log(props)
  return (
    <div className={`${donationScannerConatainerStyle.contactUsDetailsContainer}`}>
      <div className={`${donationScannerConatainerStyle.qrDataConatainer}`}>
        <div>
          <img
            className={`${donationScannerConatainerStyle.qrImage}`}
            src={config.baseURL + props.bankDetails.scanner_image}
            alt=""
          />
        </div>
        {/* Modification and addition by Om Shrivastava on 28-01-24
        Reason : Need to add condition when data is not present */}
        {props?.bankDetails?.name ? (
          <div className={`${donationScannerConatainerStyle.dataContainer}`}>
            <div className={`${donationScannerConatainerStyle.row1}`}>
              {Constants.NAME_TEXT}
            </div>
            <div className={`${donationScannerConatainerStyle.row2}`}> - </div>
            <div className={`${donationScannerConatainerStyle.row3}`}>
              {" "}
              {props?.bankDetails?.name}
            </div>
          </div>
        ) : null}
        {props?.bankDetails?.contact_number ? (
          <div className={`${donationScannerConatainerStyle.dataContainer}`}>
            <div className={`${donationScannerConatainerStyle.row1}`}>
              {Constants.contactUsTitleText}
            </div>
            <div className={`${donationScannerConatainerStyle.row2}`}> - </div>
            <div className={`${donationScannerConatainerStyle.row3}`}>
              {props?.bankDetails?.contact_number}
            </div>
          </div>
        ) : null}
        {props?.bankDetails?.bank_name ? (
          <div className={`${donationScannerConatainerStyle.dataContainer}`}>
            <div className={`${donationScannerConatainerStyle.row1}`}>UPI ID</div>
            <div className={`${donationScannerConatainerStyle.row2}`}> - </div>
            <div className={`${donationScannerConatainerStyle.row3}`}>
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

export default DonationScannerContainer;
