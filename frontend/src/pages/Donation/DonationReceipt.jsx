/**
 * Created by - Ashlekh on 12-02-2024
 * Reason - To have Temple Trustee page
 */
import React, { useEffect, useState } from "react";
import donationReceiptStyle from "./DonationReceipt.module.css";
import Constants from "../../constants/Constants";

const DonationReceipt = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className={`${donationReceiptStyle.pageFrame}`}>
      <div className={`${donationReceiptStyle.coloredBackground}`}>
        <div className={`${donationReceiptStyle.pageContainer}`}>
          {" "}
          <div className={`${donationReceiptStyle.title}`}>
            {Constants.receiptTitleText}
          </div>
          
        </div>
      </div>
    </div>
  );
};

export default DonationReceipt;
