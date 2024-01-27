/**
 * Created by - Ashish Dewangan on 27-01-2024
 * Reason - To have jyot receipt page
 */
import { useEffect, useState } from "react";
import {  getJyotReceiptApi } from "../../Api/services";

import jyotReceiptStyle from "./JyotReceipt.module.css";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";

const JyotReceipt = () => {
  const [jyotReceipt, setJyotReceipt] = useState({});

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getJyotReceipt();
  }, []);

  const getJyotReceipt = async () => {

    const response = await getJyotReceiptApi(30);

    if (response?.jyot_receipt) {
      setJyotReceipt(response?.jyot_receipt);
    }
  };
  return (
    <div className={`${jyotReceiptStyle.pageContainer}`}>
      {" "}
      <div className={`${jyotReceiptStyle.title}`}>
        {Constants.receiptTitleText}
      </div>
      <div className={`${jyotReceiptStyle.content}`}>
        <div className={`${jyotReceiptStyle.borderedContainer}`}>
          <div className={`${jyotReceiptStyle.row}`} >
            <div className={`${jyotReceiptStyle.row}`} style={{width:"45%"}} >
              <div className={`${jyotReceiptStyle.label}`} >
                {Constants.receiptTitleText}
              </div>
              <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.receipt_number}</div>
            </div>
            <div className={`${jyotReceiptStyle.row}`} style={{width:"45%"}} >
              <div className={`${jyotReceiptStyle.label}`} >
                {Constants.dateText}
              </div>
              <div className={`${jyotReceiptStyle.value}`}  style={{wordBreak:"break-all"}}>{jyotReceipt.date}</div>
            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.parvText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.parv}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.jyotTitleText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.jyot_type}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.nameText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.name}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.dobText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.dob}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.genderText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.gender}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.addressText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.address}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.contactText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.contact_number}</div>
          </div>
          {/* <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.dateText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.date}</div>
          </div> */}
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.rupeeText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.amount}</div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.jyotNumberText}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>{jyotReceipt.jyot_number}</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JyotReceipt;
