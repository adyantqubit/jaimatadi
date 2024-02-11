/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have jyot form
 */
import jyotFormStyle from "./JyotForm.module.css";
import { postJyotRequestApi } from "../../Api/services";
import notificationObject from "../../components/Widgets/Notification/Notification";
import { useFormik } from "formik";
import * as yup from "yup";
import Constants from "../../constants/Constants";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToWords } from "to-words";

const JyotForm = (props) => {
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [parvDataId, setParvDataId] = useState("");
  const nav = useNavigate();
  // Addition by Om Shrivastava on 03-02-24
  // Reason : Need to create genderData
  const [genderDetails, setGenderDetails] = useState([
    { id: 0, name: Constants.MALE_TEXT },
    { id: 1, name: Constants.FEMALE_TEXT },
    { id: 2, name: Constants.OTHER_TEXT },
  ]);
  const [genderSelect, setGenderSelect] = useState(genderDetails[0]?.name);
  // End of addition by Om Shrivastava on 03-02-24
  // Reason : Need to create genderData

  const [selectedJyotTypeOption, setSelectedJyotTypeOption] = useState(
    props.jyotData[0]?.id
  );

  const handleJyotOptionChange = (event) => {
    setSelectedJyotTypeOption(event.target.value);
    // rupeeConverter();
  };

  const handleGenderValueChange = (event) => {
    setGenderSelect(event.target.value);
    // rupeeConverter();
  };

  var selectedJyotOptionData = props.jyotData.find(
    (option) => parseInt(option.id) === parseInt(selectedJyotTypeOption)
  );

  useEffect(() => {
    setSelectedJyotTypeOption(props.jyotData[0]?.id);
  }, [props.jyotData[0]?.id]);
  // Addition by Om Shrivastava on 03-02-24
  // Reason : Need to Set the gender name
  useEffect(() => {
    setGenderSelect(genderDetails[0]?.name);
  }, [genderDetails[0]?.name]);
  // Addition by Om Shrivastava on 03-02-24
  // Reason : Need to Set the gender name
  useEffect(() => {
    setParvDataId(props.parvData?.id);
  }, [props.parvData?.id]);

  useEffect(() => {
    setIsDataLoaded(true);
  }, []);

  var toWords = new ToWords({
    localeCode: "hi-IN",
    converterOptions: {
      currency: true,
      ignoreDecimal: false,
      ignoreZeroCurrency: false,
      doNotAddOnly: false,
      currencyOptions: {
        // can be used to override defaults for the selected locale
        name: "Rupee",
        plural: "रुपये ",
        symbol: "₹",
        fractionalUnit: {
          name: "Paisa",
          plural: "Paise",
          symbol: "",
        },
      },
    },
  });

  var amountInHindi = toWords?.convert(
    selectedJyotOptionData?.amount != undefined
      ? selectedJyotOptionData?.amount
      : 0
  );

  // const amountInHindi = toWords;
  // function rupeeConverter() {
  //   if (amountInHindi != undefined) {
  // toWords.convert(selectedJyotOptionData?.amount);
  //   }
  // }

  // console.log(amountInHindi, "dfdsf");

  const formik = useFormik({
    initialValues: {
      parv: parvDataId,
      jyot_type: selectedJyotTypeOption,
      // Modification and addition by Om Shrivastava on 02-02-24
      // Reason : Need to assign value
      // name: "",
      // dob: "",
      // gender: "",
      // address: "",
      // contact_number: "",
      name: document.getElementById("userName")?.value,
      dob: document.getElementById("userAge")?.value,
      // Addition by Om Shrivastava on 03-02-24
      // Reason : Need to create genderData
      // gender: "",
      gender: genderSelect,
      // Addition by Om Shrivastava on 03-02-24
      // Reason : Need to create genderData
      address: document.getElementById("userAddress")?.value,
      contact_number: document.getElementById("userContact")?.value,
      // End of modification and addition by Om Shrivastava on 02-02-24
      // Reason : Need to assign value
      amount: selectedJyotOptionData?.amount,
      fromDate: props.parvData.fromDate,
      endDate: props.parvData.endDate,
    },
    // Addition by Om Shrivastava on 29-01-24
    // Reason : Set the reinitalize data
    enableReinitialize: true,
    // End of Addition by Om Shrivastava on 29-01-24
    // Reason : Set the reinitalize data

    onSubmit: (values) => {
      // alert(JSON.stringify(values));
      submitJyotRequest(values);
    },
    validationSchema: yup.object({
      // Modification and addition by Om Shrivastava on 07-02-24
      // Reason : Need to add validation when user enter symbolic characters for name field
      // name: yup.string().required("कृपया नाम दर्ज करें"),
      name: yup
        .string()
        // Modification and addition by Om Shrivastava on 11-02-24
        // Reason : Need to set the regex for hindi word also
        // .matches(/^[a-zA-Z0-9\s]+$/, "कृपया सही प्रारूप में नाम दर्ज करे")
        .matches(/^[a-zA-Z0-9\u0900-\u097F\s]+$/, "कृपया सही प्रारूप में नाम दर्ज करे")
        // End of Modification and addition by Om Shrivastava on 11-02-24
        // Reason : Need to set the regex for hindi word also
        .required("कृपया नाम दर्ज करें"),
      // End of Modification and addition by Om Shrivastava on 07-02-24
      // Reason : Need to add validation when user enter symbolic characters for name field

      contact_number: yup
        .number()
        .transform((value, originalValue) =>
          /\s/.test(originalValue) ? NaN : value
        )
        .integer()
        .typeError("कृपया 10 अंको का मोबाइल नंबर दर्ज करें")
        .required("कृपया मोबाइल नंबर दर्ज करें")
        .min(1000000000, "कृपया 10 अंको का मोबाइल नंबर दर्ज करें")
        .max(9999999999, "कृपया 10 अंको का मोबाइल नंबर दर्ज करें"),
    }),
  });

  /**
   * Added by - Om Shrivastava on 29-01-2024
   * Reason - Added method to submit jyot query to backend
   */
  async function submitJyotRequest(values) {
    const requestData = {
      parv: values.parv,
      jyot_type: values.jyot_type,
      name: values.name,
      dob: values.dob,
      gender: values.gender,
      address: values.address,
      contact_number: values.contact_number,
      amount: values.amount,
      fromDate: values.fromDate,
      endDate: values.endDate,
    };

    const response = await postJyotRequestApi(requestData);

    if (response.message) {
      formik.resetForm();
      document.getElementById("form").reset();
      notificationObject.dismissAll();
      notificationObject.success(response.message);
      nav("/jyot_receipt", { state: response.jyot_request_details });
    } else if (response.error) {
      notificationObject.dismissAll();
      notificationObject.error(response.error);
    }
  }
  /**
   * End of code addition by - Om Shrivastava on 29-01-2024
   * Reason - Added method to submit jyot query to backend
   */

  function ExtractDateTime(format) {
    var d = new Date(format);
    var date = format?.substring(0, 10).split("-").reverse().join("/");
    var time = format?.substring(11, 19);

    return { date, time };
  }

  return (
    <div className={`${jyotFormStyle.formContainer}`}>
      {/* {isDataLoaded == true ? ( */}
      <form
        className={jyotFormStyle.form}
        id="form"
        onSubmit={formik.handleSubmit}
        noValidate={true}
      >
        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label} style={{ paddingLeft: "1px" }}>
            {/* <span style={{ color: "red" }}>*</span> */}
            {Constants.PARV_TEXT}
          </label>
          {/* Added by - Ashlekh on 10-02-2024
              Reason - For colon after parv */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024
              Reason - For colon after parv */}
          <div className={jyotFormStyle.inputWithError}>
            <input
              type="text"
              name="parv"
              id="parv"
              disabled
              {...formik.getFieldProps("parv")}
              maxLength={50}
              className={jyotFormStyle.inputBox}
              value={props.parvData.name}
            />
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label} style={{ paddingLeft: "1px" }}>
            {/* <span style={{ color: "red" }}>* </span> */}
            {Constants.JYOTTYPE_TEXT}
          </label>
          {/* Added by - Ashlekh on 10-02-2024
              Reason - For colon after jyot type */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024 
              Reason - For colon after jyot type */}
          <div
            className={jyotFormStyle.label}
            style={{ width: "60%", display: "flex", flexWrap: "wrap" }}
          >
            {props.jyotData.map((option) => (
              <div
                key={option.id}
                style={{
                  paddingLeft: "2%",
                  display: "flex",
                  alignItems: "center",
                }}
              >
                <input
                  type="radio"
                  name="jyot_type"
                  {...formik.getFieldProps("jyot_type")}
                  id="jyot_type"
                  value={option.id}
                  checked={parseInt(selectedJyotTypeOption) === option.id}
                  onChange={handleJyotOptionChange}
                />
                &nbsp;{" "}
                <label style={{ marginTop: "1%" }} htmlFor="html">
                  {option.name.charAt(0).toUpperCase() + option.name.slice(1)}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label}>
            {/* Code commented by - Ashlekh on 08-02-2024
            Reason - To align {*} sign with name age address etc */}
            {/* <span style={{ color: "red" }}>* </span> */}
            {Constants.NAME_TEXT}
            <span style={{ color: "red" }}> * </span>
            {/* End of comment by - Ashlekh on 08-02-2024
            Reason - To align {*} sign with name age address etc */}
          </label>
          {/* Added by - Ashlekh on 10-02-2024 
              Reason - For colon after jyot type */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024 
              Reason - For colon after jyot type */}
          <div className={jyotFormStyle.inputWithError}>
            <input
              type="text"
              name="name"
              id="userName"
              {...formik.getFieldProps("name")}
              maxLength={50}
              className={jyotFormStyle.inputBox}
            />
            {formik.touched.name && formik.errors.name ? (
              <span
                //              Modification and addition by Om Shrivastav on 08-02-24
                // Reason : Need to set the error font size globally
                // style={{ color: "red" }}
                className={`${jyotFormStyle.validationMsgContainer}`}
                //              Modification and addition by Om Shrivastav on 08-02-24
                // Reason : Need to set the error font size globally
              >
                {formik.errors.name}
              </span>
            ) : null}
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label} style={{ paddingLeft: "1px" }}>
            {/* <span style={{ color: "red" }}>* </span> */}
            {Constants.AGE_TEXT}
          </label>
          {/* Added by - Ashlekh on 10-02-2024
              Reason - For adding colon after age */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024
              Reason - For adding colon after age */}
          <div className={jyotFormStyle.inputWithError}>
            <input
              type="number"
              name="dob"
              // Code changed by - Ashlekh on 08-02-2024
              // Reason - To decrease input width (of age)
              // style={{ width: "30%"}}
              // End of code - Ashlekh on 08-02-2024
              // Reason - To decrease input width (of age)
              // id="dob"
              id="userAge"
              {...formik.getFieldProps("dob")}
              maxLength={50}
              // Code changed by - Ashlekh on 08-02-2024
              // Reason - To change div for age input
              // className={jyotFormStyle.inputBox}
              className={jyotFormStyle.ageInputBox}
              // End of code - Ashlekh on 08-02-2024
              // Reason - To change div for age input
            />
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label} style={{ paddingLeft: "1px" }}>
            {/* <span style={{ color: "red" }}>* </span> */}
            {Constants.GENDER_TEXT}
          </label>
          {/* Modification and addition by Om Shrivastava on 04-02-24
Reason : Need to create hardcode gender data, so I need to mapped the data */}
          {/* <div
            // className={jyotFormStyle.label}
            className={`${jyotFormStyle.label} ${jyotFormStyle.radioWidth1}`}
            // style={{ width: "13%" }}
          >
            <input
              type="radio"
              id="Male"
              name="gender"
              {...formik.getFieldProps("gender")}
              value="पुरुष"
            />{" "}
            <label for="gender"> {Constants.MALE_TEXT} </label>
          </div>
          <div
            //  className={jyotFormStyle.label} style={{ width: "17%" }}
            className={`${jyotFormStyle.label} ${jyotFormStyle.radioWidth2}`}
          >
            <input
              type="radio"
              id="Female"
              name="gender"
              {...formik.getFieldProps("gender")}
              value="महिला"
            />{" "}
            <label for="gender">{Constants.FEMALE_TEXT} </label>
          </div>
          <div
            //  className={jyotFormStyle.label} style={{ width: "17%" }}
            className={`${jyotFormStyle.label} ${jyotFormStyle.radioWidth3}`}
          >
            <input
              type="radio"
              id="Other"
              name="gender"
              {...formik.getFieldProps("gender")}
              value="अन्य"
            />{" "}
            <label for="gender"> {Constants.OTHER_TEXT} </label>
          </div> */}
          {/* Added by - Ashlekh on 10-02-2024
              Reason - For adding colon after gender details */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024
              Reason - For adding colon after gender details */}
          {genderDetails.map((option) => (
            <div
              key={option.id}
              style={{
                // Code changed by - Ashlekh on 10-02-2024
                // Reason - To shift gender details
                // paddingLeft: "2%",
                paddingLeft: "1%",
                // End of code - Ashlekh on 10-02-2024
                // Reason - To shift gender details
                display: "flex",
                alignItems: "center",
                marginTop: "1%",
              }}
            >
              <input
                type="radio"
                name="gender"
                {...formik.getFieldProps("gender")}
                id="gender"
                value={option.name}
                checked={genderSelect === option.name}
                onChange={handleGenderValueChange}
              />
              &nbsp;
              <label htmlFor="html" style={{ fontWeight: "bold" }}>
                {option.name.charAt(0).toUpperCase() + option.name.slice(1)}
              </label>
            </div>
          ))}
        </div>
        {/* End of Modification and addition by Om Shrivastava on 04-02-24
Reason : Need to create hardcode gender data, so I need to mapped the data */}
        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label} style={{ paddingLeft: "1px" }}>
            {/* <span style={{ color: "red" }}>* </span> */}
            {Constants.ADDRESS_TEXT}
          </label>
          {/* Added by - Ashlekh on 10-02-2024
              Reason - For adding colon after address */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024
              Reason - For adding colon after address */}
          <div className={jyotFormStyle.inputWithError}>
            <textarea
              type="text"
              name="address"
              id="userAddress"
              {...formik.getFieldProps("address")}
              className={`${jyotFormStyle.inputBox} ${jyotFormStyle.textArea}`}
            />
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label}>
            {/* Code commented by - Ashlekh on 08-02-2024
            Reason - To align (*) with name age address etc */}
            {/* <span style={{ color: "red" }}>* </span> */}

            {Constants.CONTACT_TEXT}
            <span style={{ color: "red" }}> * </span>
            {/* End of comment by - Ashlekh on 08-02-2024
            Reason - To align (*) with name age address etc */}
          </label>
          {/* Added by - Ashlekh on 10-02-2024 
              Reason - For adding colon after contact number */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024 
              Reason - For adding colon after contact number */}
          <div className={jyotFormStyle.inputWithError}>
            <input
              name="contact_number"
              // id="contact_number"
              id="userContact"
              pattern="[1-9]{1}[0-9]{9}"
              {...formik.getFieldProps("contact_number")}
              className={jyotFormStyle.inputBox}
            />
            {formik.touched.contact_number && formik.errors.contact_number ? (
              <span
                //              Modification and addition by Om Shrivastav on 08-02-24
                // Reason : Need to set the error font size globally
                // style={{ color: "red" }}
                className={`${jyotFormStyle.validationMsgContainer}`}
                //              Modification and addition by Om Shrivastav on 08-02-24
                // Reason : Need to set the error font size globally
              >
                {formik.errors.contact_number}
              </span>
            ) : null}
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label} style={{ paddingLeft: "1px" }}>
            {/* <span style={{ color: "red" }}>* </span> */}

            {Constants.DATE_TEXT}
          </label>
          {/* Added by - Ashlekh on 10-02-2024 
              Reason - For adding colon after date */}
          <div className={`${jyotFormStyle.colon}`}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024 
              Reason - For adding colon after date */}
          <div className={jyotFormStyle.inputWithError}>
            <div
              className={jyotFormStyle.dateContainer}
              // style={{ display: "flex", flexDirection: "row" }}
            >
              <input
                name="fromDate"
                // id="fromDate"
                disabled
                // pattern="[1-9]{1}[0-9]{9}"
                {...formik.getFieldProps("fromDate")}
                // value={props.parvData.fromDate}

                value={ExtractDateTime(props.parvData.fromDate).date}
                className={jyotFormStyle.inputBox}
                style={{ width: "50%" }}
              />
              {/* {ExtractDateTime(props.parvData.fromDate).date} */}
              <input
                name="endDate"
                // id="endDate"
                disabled
                // pattern="[1-9]{1}[0-9]{9}"
                {...formik.getFieldProps("endDate")}
                // value={props.parvData.endDate}
                value={ExtractDateTime(props.parvData.endDate).date}
                className={jyotFormStyle.inputBox}
                style={{ width: "50%" }}
              />
            </div>
          </div>
        </div>

        <div
          // Addition by Om Shrivastava on 04-02-24
          // Reason : Need to add one classname for amount section
          // className={jyotFormStyle.inputHolder} style={{margin:'15px 15px 0px 15px'}}
          className={`${jyotFormStyle.inputHolder} ${jyotFormStyle.inputHolderamount}`}
          // End of  Addition by Om Shrivastava on 04-02-24
          // Reason : Need to add one classname for amount section
        >
          <label className={jyotFormStyle.label} style={{ paddingLeft: "3px" }}>
            {/* <span style={{ color: "red" }}>* </span> */}
            {Constants.RUPEE_TEXT}
          </label>
          {/* Added by - Ashlekh on 10-02-2024 
              Reason - For adding colon after Rashii */}
          <div className={`${jyotFormStyle.colon}`} style={{paddingLeft: "2px"}}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024 
              Reason - For adding colon after Rashii */}
          {/* Code changed by - Ashlekh on 10-02-2024
          Reason - To shift input box towards left side */}
          {/* <div className={jyotFormStyle.inputWithError} style={{paddingLeft: "2px"}}> */}
          <div className={jyotFormStyle.inputWithError} style={{paddingLeft: "1px"}}>
          {/* End of code - Ashlekh on 10-02-2024
          Reason - To shift input box towards left side */}
            <input
              type="text"
              name="amount"
              style={{ width: "50%" }}
              disabled
              // id="amount"
              {...formik.getFieldProps("amount")}
              maxLength={50}
              className={jyotFormStyle.inputBox}
              value={
                selectedJyotOptionData ? selectedJyotOptionData.amount : ""
              }
            />
          </div>
        </div>
        {/* Addition by Om Shrivastava on 01-02-24
          Reason : Add the rupees in word section */}
        <div
          // Addition by Om Shrivastava on 04-02-24
          // Reason : Need to add one classname for amount section
          // className={jyotFormStyle.inputHolder} style={{margin:'15px 15px 0px 15px'}}
          className={`${jyotFormStyle.inputHolder} ${jyotFormStyle.inputHolderamountInWord}`}
          // End of  Addition by Om Shrivastava on 04-02-24
          // Reason : Need to add one classname for amount section
        >
          <label className={jyotFormStyle.label} style={{ paddingLeft: "3px" }}>
            {Constants.RUPEE_IN_WORD}
          </label>
          {/* Added by - Ashlekh on 10-02-2024 
              Reason - For adding colon after rupees in words */}
          <div className={`${jyotFormStyle.colon}`} style={{paddingLeft: "2px"}}> : </div>
          {/* End of code by - Ashlekh on 10-02-2024 
              Reason - For adding colon after rupees in words */}
          <div className={jyotFormStyle.inputWithError}>
            {/* <input
              type="text"
              name="amount"
              disabled
              // id="amount"
              {...formik.getFieldProps("amount")}
              maxLength={50}
              className={jyotFormStyle.inputBox}
              value={amountInHindi}
            /> */}
            ( {amountInHindi})
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ color: "black", fontWeight: "bold" }}>
            कृपया भुगतान के बाद पुष्टि करें :-
          </div>
        </div>
        <div
          className={jyotFormStyle.buttonContainer}
          style={{
            paddingTop: "2%",
            display: "flex",
            justifyContent: "center",
            // paddingTop:'2%'
          }}
        >
          <button
            className={jyotFormStyle.button}
            // style={{ width: "30%" }}
            type="submit"
          >
            {Constants.SUBMIT_TEXT}
          </button>
        </div>

        <div
          className={jyotFormStyle.label}
          style={{
            width: "100%",
            fontSize: "12px",
            fontWeight: "500",
            color: "red",
            paddingLeft: "1%",
            display: "flex",
            paddingTop: "1%",

            // alignItems:'center'
          }}
        >
          {/* Code changed by - Ashlekh on 08-02-2024
          Reason - To increase font size of dot and to reduce vertical gap */}
          {/* <span style={{ color: "red" }}>• </span>
          <span style={{ paddingLeft: "1%" }}> */}
          <span style={{ color: "red", fontSize: "18px" }}>• </span>
          <span style={{ paddingLeft: "1%", paddingTop: "4px" }}>
            {/* End of code - Ashlekh on 08-02-2024
          Reason - To increase font size of dot and to reduce vertical gap */}{" "}
            तेल ज्योति कलश को प्रज्वलित करने के लिए तेल का उपयोग किया जाता हैं,
            जिसका मूल्य 1001/- होगा।
          </span>
        </div>

        <div
          className={jyotFormStyle.label}
          style={{
            width: "100%",
            fontSize: "12px",
            fontWeight: "500",
            color: "red",
            paddingLeft: "1%",
            // Code commented by - Ashlekh on 08-02-2024
            // Reason - To decrease gapping from top
            // paddingTop: "1%",
            // End of comment by - Ashlekh on 08-02-2024
            // Reason - To decrease gapping from top
            display: "flex",
          }}
        >
          {/* Code changed by - Ashlekh on 08-02-2024
          Reason - To increase size of dot and to reduce some vertical gap */}
          {/* <span style={{ color: "red" }}>• </span>
          <span style={{ paddingLeft: "1%" }}> */}
          <span style={{ color: "red", fontSize: "18px" }}>• </span>
          <span style={{ paddingLeft: "1%", paddingTop: "4px" }}>
            {/* End of code addition by - Ashlekh on 08-02-2024
          Reason - To increase size of dot and to reduce some vertical gap */}{" "}
            घी ज्योति कलश को प्रज्वलित करने के लिए देशी घी का उपयोग किया जाता
            हैं,जिसका मूल्य 2001/- होगा।
          </span>
        </div>

        <div
          className={jyotFormStyle.label}
          style={{
            width: "100%",
            fontSize: "12px",
            fontWeight: "500",
            color: "red",
            paddingLeft: "1%",
            // Code commented by - Ashlekh on 08-02-2024
            // Reason - To decrease gapping from top
            // paddingTop: "1%",
            // End of comment by - Ashlekh on 08-02-2024
            // Reason - To decrease gapping from top
            display: "flex",
          }}
        >
          {/* Code changed by - Ashlekh on 08-02-2024
          Reason - To increase size of dot and to reduce some vertical gap */}
          {/* <span style={{ color: "red" }}>• </span>
          <span style={{ paddingLeft: "1%" }}> */}
          <span style={{ color: "red", fontSize: "18px" }}>• </span>
          <span style={{ paddingLeft: "1%", paddingTop: "4px" }}>
            {/* End of comment by - Ashlekh on 08-02-2024
          Reason - To increase size of dot and to reduce some vertical gap */}{" "}
            ऊपर उल्लेखित ज्योति कलशों में से किसी को भी आपके नाम पर आजीवन जलाए
            रखने का विकल्प चुना जा सकता हैं।
          </span>
        </div>

        {/* <br /> */}
      </form>
      {/* ) : (
        <div>Loading...</div> // Or any loading indicator
      )} */}
    </div>
  );
};

export default JyotForm;
