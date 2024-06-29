import { React, useEffect, useRef, useState } from "react";
import style from "./donationReport.module.css";
import {
  donationFilterQueryAPI,
  getAllDonationTypeDetailsApi,
  getDetailsOfSelectedJyot,
} from "../Api/services";
import { useLocation } from "react-router-dom";
import { usePDF } from "react-to-pdf";
import ReactToPrint from "react-to-print";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import { Message } from "../App";

// import { getContactUsDetailsApi } from "../../Api/services";
// import { MdEmail } from "react-icons/md";
// import { BsFillTelephoneFill } from "react-icons/bs";

// Added by Om Shrivastava on 04-03-23 - To download report in excel sheet
export const ExportToExcel = ({ apiData, fileName }) => {
  const fileType =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
  const fileExtension = ".xlsx";

  // Modification and addition by Om Shrivastava on 28-06-2024
  // Reason : Set the excel data
  // const exportToCSV = (apiData, fileName) => {
  //   var filteredData = apiData.map((e) => {
  //     delete e["address"];
  //     delete e["donation_type"];
  //     delete e["email"];
  //     delete e["id"];
  //     delete e["receipt_number"];
  //     delete e["transaction_id"];
  //     delete e["comment"];
  //     delete e["gender"];
  //     delete e["payment_id"];
  //     delete e["order_id"];
  //     delete e["created_at"];
  //     delete e["payment_mode"];

  //     delete Object.assign(e, { "Donation name": e["donation_type_name"] })["donation_type_name"];

  //     delete Object.assign(e, { "User name": e["name"] })["name"];
  //     delete Object.assign(e, { Amount: e["amount"] })["amount"];
  //     delete Object.assign(e, { "Contact number": e["contact_number"] })[
  //       "contact_number"
  //     ];
  //     delete Object.assign(e, { "Payment status": e["payment_status"] })[
  //       "payment_status"
  //     ];
  //     return e;
  //   });

  //   if (filteredData.length) {
  //     const ws = XLSX.utils.json_to_sheet(filteredData);
  //     const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
  //     const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
  //     const data = new Blob([excelBuffer], { type: fileType });
  //     FileSaver.saveAs(data, fileName + fileExtension);
  //   } else {
  //     Message("No Data is Found", "warning");
  //   }
  // };

  const exportToCSV = () => {
    if (!apiData.length) {
      Message("No Data is Found", "warning");
      return;
    }

    const filteredData = apiData.map((e) => {
      const {
        donation_type_name,
        name,
        amount,
        contact_number,
        payment_status,
        receipt_number,created_at
      } = e;
      // Addition by Om Shrivastava on 29-06-2024
      // Reason : convert the date 
      const formatDate = (dateStr) => {
        const date = new Date(dateStr);
        const day = String(date.getDate()).padStart(2, '0');
        const month = String(date.getMonth() + 1).padStart(2, '0'); // Months are 0-based
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
      };
      // End of addition by Om Shrivastava on 29-06-2024
      // Reason : convert the date 

      return {
        "Donation name": donation_type_name,
        "User name": name,
        Amount: amount,
        "Receipt number": receipt_number,
        "Contact number": contact_number,
        "Payment status": payment_status,
        // Modification and addition by Om Shrivastava on 29-06-2024
        // Reason : Convert the date format 
        // "Created Date": created_at,
        "Created Date": formatDate(created_at),
         // End of modification and addition by Om Shrivastava on 29-06-2024
        // Reason : Convert the date format 
      };
    });

    const ws = XLSX.utils.json_to_sheet(filteredData);
    const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
    const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
    const data = new Blob([excelBuffer], { type: fileType });
    FileSaver.saveAs(data, fileName + fileExtension);
  };
  // End of modification and addition by Om Shrivastava on 28-06-2024
  // Reason : Set the excel data
  return (
    // Modification and addition by Om Shrivastava on 28-06-2024
    // Reason : Set the data in button
    // <button
    //   className={style.button}
    //   onClick={(e) => exportToCSV(apiData, fileName)}
    // >
    <button className={style.button} onClick={exportToCSV}>
      {/* // End of modification and addition by Om Shrivastava on 28-06-2024
 // Reason : Set the data in button  */}
      Export
    </button>
  );
};
// End of code addition - Om Shrivastava on 04-03-23 - To download data in excel sheet

const DonationReport = (props) => {
  const [donationTypeName, setDonationTypeName] = useState([]);
  const [filteredDonationRequestData, setFilteredDonationRequestData] =
    useState([]);

  const [donationSelectedID, setDonationSelectedID] = useState(
    donationTypeName[0]?.id
  );

  const state = useLocation();
  let componentRef = useRef();

  const { toPDF, targetRef } = usePDF({ filename: "donation_report.pdf" });

  const [quickSelect, setQuickSelect] = useState({
    today: false,
    week: true,
    month: false,
    year: false,
  });

  const [paymentStatus, setPaymentStatus] = useState({
    pending: false,
    completed: true,
    // Added by - Ashlekh on 01-04-2024
    // Reason - To add failed payment status
    failed: false,
    // End of code - Ashlekh on 01-04-2024
    // Reason - To add failed payment status
  });

  const [showDiv, setShowDiv] = useState(false);

  function handleClick() {
    setShowDiv(true); // This will hide the div when clicked
  }

  useEffect(() => {
    getDonationTypeData();
    setDonationSelectedID(donationTypeName[0]?.id);
    if (donationTypeName[0]?.id) {
      postDonationFilteredQuery(donationTypeName[0]?.id);
    }
  }, [donationTypeName[0]?.id]);

  function donationClick(donationId) {
    setDonationSelectedID(donationId);
    postDonationFilteredQuery(donationId);
  }

  const getDonationTypeData = async () => {
    const response = await getAllDonationTypeDetailsApi();
    if (response?.donation_type != null) {
      setDonationTypeName(response?.donation_type);
    }
  };

  const postDonationFilteredQuery = async (donationId) => {
    const queryData = {
      quickSelect: quickSelect,
      paymentStatus: paymentStatus,
      donationId: donationId,
    };

    const response = await donationFilterQueryAPI(queryData);
    setFilteredDonationRequestData(response.filteredDonationData);
  };

  var backgroundColor = 1;

  const handleQuickSelect = (e) => {
    if (e == "today") {
      if (document.getElementById("today").checked == true) {
        setQuickSelect((select) => {
          select.today = true;
          select.week = false;
          select.month = false;
          select.year = false;
          return { ...select };
        });
      }
    }
    if (e == "week") {
      if (document.getElementById("week").checked == true) {
        setQuickSelect((select) => {
          select.week = true;
          select.today = false;
          select.month = false;
          select.year = false;
          return { ...select };
        });
      }
    }
    if (e == "month") {
      if (document.getElementById("month").checked == true) {
        setQuickSelect((select) => {
          select.month = true;
          select.week = false;
          select.today = false;
          select.year = false;
          return { ...select };
        });
      }
    }
    if (e == "year") {
      if (document.getElementById("year").checked == true) {
        setQuickSelect((select) => {
          select.year = true;
          select.today = false;
          select.week = false;
          select.month = false;
          return { ...select };
        });
      }
    }
  };
  function handlePaymentStatus(e) {
    if (e == "पेंडिंग") {
      if (document.getElementById("pending").checked == true) {
        setPaymentStatus((paymentStatus) => {
          paymentStatus.pending = true;
          return { ...paymentStatus };
        });
      } else {
        setPaymentStatus((paymentStatus) => {
          paymentStatus.pending = false;
          return { ...paymentStatus };
        });
      }
    }
    if (e == "कंप्लीटेड") {
      if (document.getElementById("completed").checked == true) {
        setPaymentStatus((paymentStatus) => {
          paymentStatus.completed = true;
          return { ...paymentStatus };
        });
      } else {
        document.getElementById("completed").checked = false;
        setPaymentStatus((paymentStatus) => {
          paymentStatus.completed = false;
          return { ...paymentStatus };
        });
      }
    }
    // Added by - Ashlekh on 01-04-2024
    // Reason - To add failed payment status
    if (e == "फेल्ड") {
      if (document.getElementById("failed").checked == true) {
        setPaymentStatus((paymentStatus) => {
          paymentStatus.failed = true;
          return { ...paymentStatus };
        });
      } else {
        setPaymentStatus((paymentStatus) => {
          paymentStatus.failed = false;
          return { ...paymentStatus };
        });
      }
    }
    // End of code - Ashlekh on 01-04-2024
    // Reason - To add failed payment status
  }

  function ExtractDateTime(format) {
    var d = new Date(format);
    var date = format?.substring(0, 10).split("-").reverse().join("/");
    var time = format?.substring(11, 19);

    return { date, time };
  }
  return (
    <div className={`${style.pageFrame}`}>
      <div className={`${style.coloredBackground}`}>
        <div className={`${style.pageContainer}`}>
          {" "}
          <div className={`${style.title}`}>
            {/* {Constants.JyotReportTitleText} */}Donation Report
          </div>
          <div
            // style={{ border: "1px solid red" }}
            className={`${style.subTitle}`}
          >
            <div className={style.tabContainer}>
              {donationTypeName.map((data, index) => (
                <>
                  <input
                    className={style.radioButton}
                    style={{ display: "none" }}
                    type="radio"
                    id={`jyot-${data.id}`}
                    // checked={data.id}
                    name="group"
                    defaultChecked={index === 0}
                    key={data.id}
                    // defaultChecked={donationTypeName[0]?.id}
                  />

                  <label
                    htmlFor={`jyot-${data.id}`}
                    className={style.tabLabel}
                    key={data.id}
                    // onClick={e => { setSelectedOrder(newlyPlaced); localStorage.setItem("selectedTab", "Newly_placed"); uncheckAll({ fade: false }) }}
                    // onClick={() => donationClick(data.id)}
                    onClick={() => {
                      donationClick(data.id);
                    }}
                  >
                    {data.donation_type}
                  </label>
                </>
              ))}
            </div>

            <div className={style.container} style={{ textAlign: "left" }}>
              <div className={style.filterContainer}>
                <div className={style.quickSelectConatiner1}>
                  <div className={style.quickHeading}>Quick Select</div>
                  <div className={style.new}>
                    <div className={style.quickOptions}>
                      <div className={style.parentSelectContainer}>
                        <div className={style.selectContainer}>
                          <div>
                            <input
                              type="radio"
                              id="today"
                              name="quick_select"
                              value="today"
                              checked={quickSelect.today}
                              onChange={(e) =>
                                handleQuickSelect(e.target.value)
                              }
                              style={{ cursor: "pointer" }}
                            />
                          </div>
                          <div className={style.label}>Today</div>
                        </div>
                        <div className={style.selectContainer}>
                          <div>
                            <input
                              type="radio"
                              id="week"
                              name="quick_select"
                              value="week"
                              checked={quickSelect.week}
                              onChange={(e) =>
                                handleQuickSelect(e.target.value)
                              }
                              style={{ cursor: "pointer" }}
                            />
                          </div>
                          <div className={style.label}>This Week</div>
                        </div>
                      </div>
                    </div>

                    <div className={style.quickOptions1}>
                      <div className={style.parentSelectContainer1}>
                        <div
                          className={style.filterRadiobtnContainer}
                          // style={{border:'1px solid red',display:'flex',marginTop:'-0.5%'}}
                        >
                          <div className={style.selectContainer}>
                            <div>
                              <input
                                type="radio"
                                id="month"
                                name="quick_select"
                                value="month"
                                checked={quickSelect.month}
                                onChange={(e) =>
                                  handleQuickSelect(e.target.value)
                                }
                                style={{ cursor: "pointer" }}
                              />
                            </div>
                            <div className={style.label}>This Month</div>
                          </div>
                          <div
                            //  className={style.selectContainer}
                            className={`${style.selectContainer} ${style.selectContainerThisMnth} `}
                          >
                            <div>
                              {/* <input type="checkbox" id="year" defaultChecked={true} onChange={e => setThisYear(e.target.checked)} /> */}
                              <input
                                type="radio"
                                id="year"
                                name="quick_select"
                                value="year"
                                checked={quickSelect.year}
                                onChange={(e) => {
                                  handleQuickSelect(e.target.value);
                                }}
                                style={{ cursor: "pointer" }}
                              />
                            </div>
                            <div className={style.label}>This Year</div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className={style.quickSelectConatiner}>
                  <div className={style.quickHeading}>Payment Status</div>
                  <div className={style.quickOptions1}>
                    <div className={style.parentSelectContainer}>
                      <div className={style.selectContainer}>
                        <div>
                          <input
                            type="checkbox"
                            id="pending"
                            value="पेंडिंग"
                            checked={paymentStatus.pending}
                            onChange={(e) =>
                              handlePaymentStatus(e.target.value)
                            }
                            style={{ cursor: "pointer" }}
                          />
                        </div>
                        <div className={style.label}>Pending</div>
                      </div>
                      <div className={style.selectContainer}>
                        <div>
                          <input
                            type="checkbox"
                            id="completed"
                            checked={paymentStatus.completed}
                            value="कंप्लीटेड"
                            onChange={(e) =>
                              handlePaymentStatus(e.target.value)
                            }
                            style={{ cursor: "pointer" }}
                          />
                        </div>
                        <div className={style.label}>Completed</div>
                      </div>
                      {/* Added by - Ashlekh on 01-04-2024
                      Reason - To add failed payment status */}
                      <div className={style.selectContainer}>
                        <div>
                          <input
                            type="checkbox"
                            id="failed"
                            checked={paymentStatus.failed}
                            value="फेल्ड"
                            onChange={(e) =>
                              handlePaymentStatus(e.target.value)
                            }
                            style={{ cursor: "pointer" }}
                          />
                        </div>
                        <div className={style.label}>Failed</div>
                      </div>
                      {/* End of code - Ashlekh on 01-04-2024
                      Reason - To add failed payment status */}
                    </div>
                  </div>
                </div>
                <div className={style.buttonSelectConatiner}>
                  <div className={style.BtnContainer}>
                    <button
                      className={
                        donationTypeName.length > 0
                          ? `${style.GenerateBtn}`
                          : `${style.disabledGenerateBtn}`
                      }
                      disabled={donationTypeName.length > 0 ? false : true}
                      onClick={(e) => {
                        postDonationFilteredQuery(donationSelectedID);
                      }}
                    >
                      Generate Report
                    </button>
                  </div>
                </div>
              </div>
              <div className={style.itemListSection} ref={targetRef}>
                <div
                  ref={(el) => (componentRef = el)}
                  // style={{ border: "1px solid red" }}
                  className={style.tableContainer}
                >
                  {showDiv && (
                    <div
                      style={{
                        backgroundColor: "white",
                        fontSize: "14px",
                        fontWeight: "bold",
                        padding: "1.3% 0% 1.3% 0%",
                        textAlign: "center",
                      }}
                    >
                      Jyot Report
                    </div>
                  )}
                  <div className={style.table}>
                    <div className={style.tableHeadingContainer}>
                      <div className={style.sNoColumn}>S.No</div>
                      <div className={style.donationColumn}>Donation</div>
                      {/* <div className={style.OrderIdColumn}>Jyot Type</div>
                      <div className={style.orderStatusColumn}>From Date</div>
                      <div className={style.orderStatusColumn}>End date</div>
                      <div className={style.paymentStatusColumn}>
                        Receipt No
                      </div> */}
                      {/* Added by - Ashlekh on 01-04-2024
                      Reason - To display donation receipt number */}
                      <div className={style.donationReceiptNumberColumn}>
                        Receipt Number
                      </div>
                      {/* End of code - Ashlekh on 01-04-2024
                      Reason - To display donation receipt number */}
                      <div className={style.userNameColumn}>User Name</div>
                      <div className={style.amountColumn}>Amount</div>
                      <div className={style.contactNoCoulmn}>Contact No</div>
                      <div className={style.totalColumn}>Payment Status</div>
                      <div className={style.createdDateColumn}>
                        Created Date
                      </div>
                    </div>
                    <div className={style.tableDataContainer}>
                      {filteredDonationRequestData &&
                      filteredDonationRequestData.length > 0 ? (
                        filteredDonationRequestData.map((data, i) => (
                          <div
                            className={style.tableData}
                            style={{
                              marginBottom:
                                filteredDonationRequestData.length == i + 1
                                  ? "2px"
                                  : "0px",
                              background:
                                backgroundColor++ % 2 == 0
                                  ? "white"
                                  : "#1677ff14",
                            }}
                          >
                            <div
                              className={`${style.sNoColumn} ${style.commonColumnData} `}
                            >
                              {i + 1}.
                            </div>

                            <div
                              className={`${style.donationColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.donation_type_name}
                            </div>
                            {/* Added by - Ashlekh on 01-04-2024
                            Reason - To display donation receipt number */}
                            <div
                              className={`${style.donationReceiptNumberColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.receipt_number}
                            </div>
                            {/* End of code - Ashlekh on 01-04-2024
                            Reason - To display donation receipt number */}
                            {/* <div
                              className={`${style.OrderIdColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.jyot_kalash_type}
                            </div>

                            <div
                              className={`${style.orderStatusColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.fromDate).date}
                            </div>
                            <div
                              className={`${style.orderStatusColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.endDate).date}
                            </div>
                            <div
                              className={`${style.paymentStatusColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.receipt_number}
                            </div> */}

                            <div
                              className={`${style.userNameColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.name}
                            </div>

                            <div
                              className={`${style.amountColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.amount}
                            </div>
                            <div
                              className={`${style.contactNoCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.contact_number}
                            </div>
                            <div
                              className={`${style.totalColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.payment_status}
                            </div>
                            <div
                              className={`${style.createdDateColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.created_at).date}
                            </div>
                          </div>
                        ))
                      ) : (
                        <div style={{ textAlign: "center" }}>
                          No Records found
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
              <div className={`${style.title}`}>
                {filteredDonationRequestData.length > 0 ? (
                  <div className={style.buttonContainer}>
                    <ReactToPrint
                      documentTitle="Jyot Report"
                      trigger={() => (
                        <button
                          onClick={() => {
                            handleClick();
                          }}
                          className={style.button}
                          type="submit"
                        >
                          Print
                        </button>
                      )}
                      // onAfterPrint={console.log(filteredDonationRequestData,"fffff")}
                      content={() => componentRef}
                    ></ReactToPrint>

                    <button
                      className={style.button}
                      type="submit"
                      onClick={() => toPDF()}
                    >
                      Download
                    </button>
                    {/* <div className={style.button}> */}
                    <ExportToExcel
                      apiData={filteredDonationRequestData}
                      fileName="Donation report"
                    />
                    {/* </div> */}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonationReport;
