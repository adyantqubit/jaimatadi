/**
 * Created by - Ashish Dewangan on 27-01-2024
 * Reason - To have jyot receipt page
 */
import { useEffect, useState } from "react";
import { getJyotReceiptApi } from "../../Api/services";
import { useLocation } from "react-router-dom";
import jyotReceiptStyle from "./JyotReceipt.module.css";
import Constants from "../../constants/Constants";
import notificationObject from "../../components/Widgets/Notification/Notification";

const JyotReceipt = () => {
  const [jyotReceipt, setJyotReceipt] = useState({});

  const location = useLocation();
  const dataReceived = location.state;


const jyotId = dataReceived.id;


  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
  }, []);


  useEffect(() => {
    if (jyotId != null && jyotId != "") {
      // getJyotReceipt();
    }
  }, [jyotId]);

  // const getJyotReceipt = async () => {
  //   const response = await getJyotReceiptApi(jyotId);
  //   if (response?.jyot_receipt) {
  //     setJyotReceipt(response?.jyot_receipt);
  //   }
  // };

  function extractDateTime(format) {
    var date = format?.substring(0, 10);
    var time = format?.substring(11, 19);
    return { date, time };
  }
  const date = new Date();

let day = date.getDate();
let month = date.getMonth() + 1;
let year = date.getFullYear();

let currentDate = `${day}-${month}-${year}`;

  return (
    <div className={`${jyotReceiptStyle.pageContainer}`}>
      {" "}
      <div className={`${jyotReceiptStyle.title}`}>
        {Constants.receiptTitleText}
      </div>
      <div className={`${jyotReceiptStyle.content}`}>
        <div className={`${jyotReceiptStyle.borderedContainer}`}>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.row}`} style={{ width: "40%" }}>
              <div className={`${jyotReceiptStyle.label}`}>
                {Constants.receiptTitleText}
              </div>
              <div className={`${jyotReceiptStyle.value}`}>
                : 
                {dataReceived?.receipt_number!=''?dataReceived.receipt_number :
 <span style={{paddingLeft:'13%'}}>
 -
 </span>
 }

              </div>
            </div>
            <div className={`${jyotReceiptStyle.row}`} style={{ width: "40%" }}>
              <div className={`${jyotReceiptStyle.label}`}>
                {Constants.DATE_TEXT}
              </div>
              <div
                className={`${jyotReceiptStyle.value}`}
                style={{ wordBreak: "break-all" }}
              >
                : {currentDate}
              </div>
            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.JYOT_NUMBER_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived.jyot_number!=""?dataReceived.jyot_type :
              <span style={{paddingLeft:'13%'}}>
              -
              </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.PARV_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.parv_name!=''?dataReceived?.parv_name :
              
              <span style={{paddingLeft:'13%'}}>
              -
              </span> }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.JYOT_TITLE_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.jyot_kalash_type!=''?dataReceived?.jyot_kalash_type :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.NAME_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.name!=''||dataReceived?.name!=null?dataReceived?.name :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.AGE_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.dob!=''?dataReceived?.dob :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.GENDER_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.gender!=''?dataReceived?.gender :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.ADDRESS_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.address!=''?dataReceived.address :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.CONTACT_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.contact_number!=''?dataReceived?.contact_number :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
          <div className={`${jyotReceiptStyle.row}`}>
            <div className={`${jyotReceiptStyle.label}`}>
              {Constants.RUPEE_TEXT}
            </div>
            <div className={`${jyotReceiptStyle.value}`}>
              : 
              {dataReceived?.amount!=''?dataReceived?.amount :
               <span style={{paddingLeft:'13%'}}>
               -
               </span>
              }

            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JyotReceipt;
