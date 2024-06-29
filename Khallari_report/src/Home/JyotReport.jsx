import { useEffect, useRef, useState } from "react";
import style from "./jyotReport.module.css";
import { JyotFilterQueryAPI, getAllJyotDetailsApi } from "../Api/services";
import { useLocation } from "react-router-dom";
import { usePDF } from "react-to-pdf";
import ReactToPrint from "react-to-print";
import * as FileSaver from "file-saver";
import * as XLSX from "xlsx";
import { Message } from "../App";
// import html2canvas from 'html2canvas';
import jsPDF from "jspdf";
import html2canvas from "jspdf-html2canvas";

// Modification and addition by Om Shrivastava on 28-06-2024
// Reason : Set the data in excel sheet
// Added by Om Shrivastava on 04-03-23 - To download report in excel sheet
// export const ExportToExcel = ({ apiData, fileName }) => {
//   const fileType =
//     "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
//   const fileExtension = ".xlsx";

//   const exportToCSV = (apiData, fileName) => {
//     var filteredData = apiData.map((e) => {
//       delete e["address"];
//       delete e["jyot_type"];
//       delete e["jyot"];
//       delete e["id"];
//       delete e["jyot_number"];
//       // Code commented by - Ashlekh on 24-05-2024
//       // Reason - Need to display date (when we export data into excel sheet)
//       // delete e["date"];
//       // End of code - Ashlekh on 24-05-2024
//       // Reason - Need to display date (when we export data into excel sheet)
//       delete e["dob"];
//       delete e["gender"];
//       // Addition by Om Shrivastava on 04-04-24
//       // Reason : Remove this order id field
//       delete e["order_id"];
//       // End of addition by Om Shrivastava on 04-04-24
//       // Reason : Remove this order id field

//       delete Object.assign(e, { "Jyot name": e["jyot_name"] })["jyot_name"];
//       delete Object.assign(e, {
//         "Jyot type": e["jyot_kalash_type"],
//       })["jyot_kalash_type"];
//       delete Object.assign(e, { "From date": e["fromDate"] })["fromDate"];
//       delete Object.assign(e, { "End date": e["endDate"] })["endDate"];
//       delete Object.assign(e, { "Receipt number": e["receipt_number"] })[
//         "receipt_number"
//       ];

//       delete Object.assign(e, { "User name": e["name"] })["name"];
//       delete Object.assign(e, { Amount: e["amount"] })["amount"];
//       delete Object.assign(e, { "Contact number": e["contact_number"] })[
//         "contact_number"
//       ];
//       delete Object.assign(e, { "Payment status": e["payment_status"] })[
//         "payment_status"
//       ];
//       // Added by - Ashlekh on 24-05-2024
//       // Reason - To add created date
//       delete Object.assign(e, { "Created Date": e["date"] })[
//         "date"
//       ];
//       // End of code - Ashlekh on 24-05-2024
//       // Reason - To add created date
//       return e;
//     });

//     if (filteredData.length) {
//       const ws = XLSX.utils.json_to_sheet(filteredData);
//       const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
//       const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
//       const data = new Blob([excelBuffer], { type: fileType });
//       FileSaver.saveAs(data, fileName + fileExtension);
//     } else {
//       Message("No Data is Found", "warning");
//     }
//   };
const ExportToExcel = ({ apiData, fileName }) => {
  const fileType =
    "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8";
  const fileExtension = ".xlsx";

  // const [data, setData] = useState(apiData); // Store data in local state

  const exportToCSV = () => {
    // Modification and addition by Om Shrivastava on 29-06-2024
    // Reason : need to change this method 
    // const filteredData = data.map((e) => ({
    //   "Jyot name": e["jyot_name"],
    //   "Jyot type": e["jyot_kalash_type"],
    //   "From date": e["fromDate"],
    //   "End date": e["endDate"],
    //   "Receipt number": e["receipt_number"],
    //   "User name": e["name"],
    //   Amount: e["amount"],
    //   "Contact number": e["contact_number"],
    //   "Payment status": e["payment_status"],
    //   "Created Date": e["date"],
    // }));
    if (!apiData.length) {
      Message("No Data is Found", "warning");
      return;
    }
    const filteredData = apiData.map((e) => {
      const {
        jyot_name,
        jyot_kalash_type,
        name,fromDate,endDate,receipt_number,amount,contact_number,payment_status,date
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
        "Jyot name": jyot_name,
        "Jyot type": jyot_kalash_type,
        "From date": fromDate,
        "End date": endDate,
        "Receipt number": receipt_number,
        "User name": name,
        Amount: amount,
        "Contact number": contact_number,
        "Payment status": payment_status,
        // Modification and addition by Om Shrivastava on 29-06-2024
        // Reason : Convert the date format 
        // "Created Date": date,
        "Created Date": formatDate(date),
        // End of modification and addition by Om Shrivastava on 29-06-2024
        // Reason : Convert the date format 
      };
    });
    // End of modification and addition by Om Shrivastava on 29-06-2024
    // Reason : need to change this method 

    // if (filteredData.length) {
      const ws = XLSX.utils.json_to_sheet(filteredData);
      const wb = { Sheets: { data: ws }, SheetNames: ["data"] };
      const excelBuffer = XLSX.write(wb, { bookType: "xlsx", type: "array" });
      const data = new Blob([excelBuffer], { type: fileType });
      FileSaver.saveAs(data, fileName + fileExtension);
    // } else {
    //   alert("No Data is Found");
    // }
  };
  // End of modification and addition by Om Shrivastava on 28-06-2024
  // Reason : Set the data in excel sheet
  return (
    <button
      className={style.button}
      // onClick={(e) => exportToCSV(apiData, fileName)}
      onClick={exportToCSV}

    >
      Export
    </button>
  );
};
// End of code addition - Om Shrivastava on 04-03-23 - To download data in excel sheet

const JyotReport = (props) => {
  const [jyotName, setJyotName] = useState([]);
  const [filteredJyotRequestData, setFilteredJyotRequestData] = useState([]);

  const [jyotSelectedID, setJyotSelectedId] = useState(jyotName[0]?.id);

  const state = useLocation();
  let componentRef = useRef();

  const { toPDF, targetRef } = usePDF({ filename: "jyot_report.pdf" });

  const [quickSelect, setQuickSelect] = useState({
    today: false,
    week: true,
    month: false,
    year: false,
  });
  const [paymentStatus, setPaymentStatus] = useState({
    pending: false,
    completed: true,
    failed: false,
  });

  const [showDiv, setShowDiv] = useState(false);

  function handleClick() {
    setShowDiv(true); // This will hide the div when clicked
  }

  useEffect(() => {
    getJyotData();
    setJyotSelectedId(jyotName[0]?.id);
    if (jyotName[0]?.id) {
      postJyotFilteredQuery(jyotName[0]?.id);
    }
  }, [jyotName[0]?.id]);

  // useEffect(() => {
  //   if (state.state) {
  //     quickSelect = state.state;
  //     setQuickSelect({ ...state.state });

  //     paymentStatus = {
  //       pending: false,
  //       completed: true,
  //     };
  //     setPaymentStatus({
  //       pending: false,
  //       completed: true,
  //     });
  //   }
  // }, []);

  function jyotClick(jyotId) {
    setJyotSelectedId(jyotId);
    postJyotFilteredQuery(jyotId);
  }

  const getJyotData = async () => {
    const response = await getAllJyotDetailsApi();
    if (response?.jyot != null) {
      setJyotName(response?.jyot);
    }
  };

  // async function postJyotFilteredQuery(jyotId) {
  const postJyotFilteredQuery = async (jyotId) => {
    const queryData = {
      quickSelect: quickSelect,
      paymentStatus: paymentStatus,
      jyotId: jyotId,
    };

    // await JyotFilterQueryAPI(queryData).then((r) => {
    //   setFilteredJyotRequestData(r.filteredJyotData);
    // });
    const response = await JyotFilterQueryAPI(queryData);
    setFilteredJyotRequestData(response.filteredJyotData);
  
  }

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
    // if (e == "custom") {
    //   setcustomDisable(true);
    //   if (document.getElementById("custom").checked == true) {
    //     setQuickSelect((select) => {
    //       select.custom = true;
    //       select.year = false;
    //       select.today = false;
    //       select.week = false;
    //       select.month = false;
    //       return { ...select };
    //     });
    //   }
    // }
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
  }

  function ExtractDateTime(format) {
    var d = new Date(format);
    var date = format?.substring(0, 10).split("-").reverse().join("/");
    var time = format?.substring(11, 19);

    return { date, time };
  }

  const downloadPDF = () => {
    // const firstDiv = document.getElementById('first-div');
    // const secondDiv = document.getElementById('second-div');

    // Promise.all([
    //   html2canvas(firstDiv),
    //   html2canvas(secondDiv)
    // ]).then(([firstCanvas, secondCanvas]) => {
    //   const totalWidth = Math.max(firstCanvas.width, secondCanvas.width);
    //   const totalHeight = firstCanvas.height + secondCanvas.height;

    //   const mergedCanvas = document.createElement('canvas');
    //   const context = mergedCanvas.getContext('2d');
    //   mergedCanvas.width = totalWidth;
    //   mergedCanvas.height = totalHeight;

    //   context.drawImage(firstCanvas, 0, 0);
    //   context.drawImage(secondCanvas, 0, firstCanvas.height);

    //   const imgData = mergedCanvas.toDataURL('image/png');
    //   const pdf = new jsPDF();
    //   const pdfWidth = pdf.internal.pageSize.getWidth();
    //   const pdfHeight = pdf.internal.pageSize.getHeight();

    //   pdf.addImage(imgData, 'PNG', 0, 0, pdfWidth, pdfHeight);
    //   pdf.save('merged_content.pdf');
    // });
    html2canvas(document.getElementById("second-div"), {
      onrendered: function (canvas) {},
    });
  };

  return (
    <div className={`${style.pageFrame}`}>
      <div className={`${style.coloredBackground}`}>
        <div className={`${style.pageContainer}`}>
          {" "}
          <div className={`${style.title}`} id="first-div">
            {/* {Constants.JyotReportTitleText} */}Jyot Report
          </div>
          <div
            // style={{ border: "1px solid red" }}
            className={`${style.subTitle}`}
          >
            <div className={style.tabContainer}>
              {jyotName.map((data, index) => (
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
                    // defaultChecked={jyotName[0]?.id}
                  />

                  <label
                    htmlFor={`jyot-${data.id}`}
                    className={style.tabLabel}
                    key={data.id}
                    onClick={() => {
                      jyotClick(data.id);
                    }}
                  >
                    {data.name}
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
                        {/* <div className={style.selectContainer}>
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
                              style={{cursor:'pointer'}}
                            />
                          </div>
                          <div className={style.label}>This Month</div>
                        </div> */}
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
                        {/* <div className={style.selectContainer}>
                          <div>
                            <input
                              type="radio"
                              id="custom"
                              name="quick_select"
                              value="custom"
                              onChange={(e) =>
                                handleQuickSelect(e.target.value)
                              }
                            />
                          </div>
                          <div className={style.label}>Custom</div>
                        </div> */}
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
                    </div>
                  </div>
                </div>
                <div className={style.buttonSelectConatiner}>
                  <div className={style.BtnContainer}>
                    <button
                      className={
                        jyotName.length > 0
                          ? `${style.GenerateBtn}`
                          : `${style.disabledGenerateBtn}`
                      }
                      disabled={jyotName.length > 0 ? false : true}
                      onClick={(e) => {
                        postJyotFilteredQuery(jyotSelectedID);
                      }}
                    >
                      Generate Report
                    </button>
                  </div>
                  {/* <div className={style.BtnContainer}>
          <ExportToExcel apiData={allReportData} fileName="MyFile" />
        </div> */}
                </div>
              </div>
              <div
                className={style.itemListSection}
                ref={targetRef}
                id="second-div"
              >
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
                      <div className={style.jyotCoulmn}>Jyot</div>
                      <div className={style.jyotTypeColumn}>Jyot Type</div>
                      {/* Commented by - Ashlekh on 24-05-2024
                      Reason - From date & end date will come after created date */}
                      {/* <div className={style.fromEndDateCoulmn}>From Date</div>
                      <div className={style.fromEndDateCoulmn}>End date</div> */}
                      {/* End of comment - Ashlekh on 24-05-2024
                      Reason - From date & end date will come after created date */}
                      <div className={style.receiptNumberCoulmn}>
                        Receipt No
                      </div>

                      <div className={style.userNameCoulmn}>User Name</div>
                      <div className={style.amountCoulmn}>Amount</div>
                      <div className={style.contactNoCoulmn}>Contact No</div>
                      <div className={style.paymentStatusColumn}>
                        Payment Status
                      </div>
                      <div className={style.createdDateColumn}>
                        Created Date
                      </div>
                      {/* Added by - Ashlekh on 24-05-2024
                      Reason - From date & end date will come after created date */}
                      <div className={style.fromEndDateCoulmn}>From Date</div>
                      <div className={style.fromEndDateCoulmn}>End date</div>
                      {/* End of code - Ashlekh on 24-05-2024
                      Reason - From date & end date will come after created date */}
                    </div>
                    <div className={style.tableDataContainer}>
                      {filteredJyotRequestData &&
                      filteredJyotRequestData.length > 0 ? (
                        filteredJyotRequestData.map((data, i) => (
                          <div
                            className={style.tableData}
                            style={{
                              marginBottom:
                                filteredJyotRequestData.length == i + 1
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
                              className={`${style.jyotCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.jyot_name}
                            </div>

                            <div
                              className={`${style.jyotTypeColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.jyot_kalash_type}
                            </div>
                            {/* Code commented by - Ashlekh on 24-05-2024
                            Reason - From date & end date will come after created date */}
                            {/* <div
                              className={`${style.fromEndDateCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.fromDate).date}
                            </div>
                            <div
                              className={`${style.fromEndDateCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.endDate).date}
                            </div> */}
                            {/* End of code - Ashlekh on 24-05-2024
                            Reason - From date & end date will come after created date */}
                            <div
                              className={`${style.receiptNumberCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.receipt_number}
                            </div>

                            <div
                              className={`${style.userNameCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.name}
                            </div>

                            <div
                              className={`${style.amountCoulmn} ${style.commonColumnData} `}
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
                              className={`${style.paymentStatusColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {data.payment_status}
                            </div>
                            <div
                              className={`${style.createdDateColumn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.date).date}
                            </div>
                            {/* Added by - Ashlekh on 24-05-2024
                            Reason - From date & end date will come after created date */}
                            <div
                              className={`${style.fromEndDateCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.fromDate).date}
                            </div>
                            <div
                              className={`${style.fromEndDateCoulmn} ${style.commonColumnData} `}
                              style={{ wordBreak: "break-word" }}
                            >
                              {ExtractDateTime(data.endDate).date}
                            </div>
                            {/* End of code - Ashlekh on 24-05-2024
                            Reason - From date & end date will come after created date */}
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
                {filteredJyotRequestData.length > 0 ? (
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
                      apiData={filteredJyotRequestData}
                      fileName="Jyot report"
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

export default JyotReport;
