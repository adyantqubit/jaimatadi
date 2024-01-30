/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have jyot form
 */
import jyotFormStyle from "./JyotForm.module.css";
import {
  postJyotRequestApi,
} from "../../Api/services";
import notificationObject from "../../components/Widgets/Notification/Notification";
import { useFormik } from "formik";
import * as yup from "yup";
import Constants from "../../constants/Constants";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

const JyotForm = (props) => {
  const [isDataLoaded, setIsDataLoaded] = useState(false);
  const [parvDataId, setParvDataId] = useState("");
  const nav = useNavigate();

  const [selectedJyotTypeOption, setSelectedJyotTypeOption] = useState(
    props.jyotData[0]?.id
  ); 

  const handleJyotOptionChange = (event) => {
    setSelectedJyotTypeOption(event.target.value);
  };

  var selectedJyotOptionData = props.jyotData.find(
    (option) => parseInt(option.id) === parseInt(selectedJyotTypeOption)
  );

  useEffect(() => {
    setSelectedJyotTypeOption(props.jyotData[0]?.id);
  }, [props.jyotData[0]?.id]);

  useEffect(() => {
    setParvDataId(props.parvData?.id);
  }, [props.parvData?.id]);

  useEffect(() => {
    setIsDataLoaded(true);
  }, []);

  const formik = useFormik({
    initialValues: {
      parv: parvDataId,
      jyot_type: selectedJyotTypeOption,
      name: "",
      dob: "",
      gender: "",
      address: "",
      contact_number: "",
      amount:  selectedJyotOptionData?.amount,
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
      name: yup.string().required("कृपया नाम दर्ज करें"),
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
      notificationObject.success(response.message);
      nav('/jyot_receipt', { state: response.jyot_request_details });

    } else if (response.error) {
      notificationObject.error(response.error);
    }
  }
  /**
   * End of code addition by - Om Shrivastava on 29-01-2024
   * Reason - Added method to submit jyot query to backend
   */

  function ExtractDateTime(format) {
    var d = new Date(format);
    var date = format?.substring(0, 10)
    var time = format?.substring(11, 19)

    return { date, time }
}

  return (
    <div className={`${jyotFormStyle.formContainer}`}>
      {isDataLoaded == true ? (
        <form
          className={jyotFormStyle.form}
          id="form"
          onSubmit={formik.handleSubmit}
          noValidate={true}
        >
          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>*</span> */}
              {Constants.PARV_TEXT}
            </label>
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
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>* </span> */}
              {Constants.JYOTTYPE_TEXT}
            </label>

            <div
              className={jyotFormStyle.label}
              style={{ width: "60%", display: "flex", flexWrap: "wrap" }}
            >
              {props.jyotData.map((option) => (
                <div key={option.id} style={{ paddingLeft: "2%" }}>
                  <input
                    type="radio"
                    name="jyot_type"
                    {...formik.getFieldProps("jyot_type")}
                    id="jyot_type"
                    value={option.id}
                    checked={parseInt(selectedJyotTypeOption) === option.id}
                    onChange={handleJyotOptionChange}
                  />{" "}
                  <span style={{ marginBottom: "4%" }}>
                    {option.name.charAt(0).toUpperCase() + option.name.slice(1)}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} >
              <span style={{ color: "red" }}>* </span>
              {Constants.NAME_TEXT}
            </label>
            <div className={jyotFormStyle.inputWithError}>
              <input
                type="text"
                name="name"
                {...formik.getFieldProps("name")}
                maxLength={50}
                className={jyotFormStyle.inputBox}
              />
              {formik.touched.name && formik.errors.name ? (
                <span style={{ color: "red" }}>{formik.errors.name}</span>
              ) : null}
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>* </span> */}
              {Constants.AGE_TEXT}
            </label>
            <div className={jyotFormStyle.inputWithError}>
              <input
                type="number"
                name="dob"
                id="dob"
                {...formik.getFieldProps("dob")}
                maxLength={50}
                className={jyotFormStyle.inputBox}
              />
             
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>* </span> */}
              {Constants.GENDER_TEXT}
            </label>

            <div className={jyotFormStyle.label} style={{ width: "17%" }}>
              <input
                type="radio"
                id="gender"
                name="gender"
                {...formik.getFieldProps("gender")}
                value="Male"
              />{" "}
              <label for="gender"> {Constants.MALE_TEXT} </label>
            </div>
            <div className={jyotFormStyle.label} style={{ width: "17%" }}>
              <input
                type="radio"
                id="gender"
                name="gender"
                {...formik.getFieldProps("gender")}
                value="Female"
              />{" "}
              <label for="gender">{Constants.FEMALE_TEXT} </label>
            </div>
            <div className={jyotFormStyle.label} style={{ width: "17%" }}>
              <input
                type="radio"
                id="gender"
                name="gender"
                {...formik.getFieldProps("gender")}
                value="Others"
              />{" "}
              <label for="gender"> {Constants.OTHER_TEXT} </label>
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>* </span> */}
              {Constants.ADDRESS_TEXT}
            </label>
            <div className={jyotFormStyle.inputWithError}>
              <textarea
                type="text"
                name="address"
                {...formik.getFieldProps("address")}
                className={`${jyotFormStyle.inputBox} ${jyotFormStyle.textArea}`}
              />
             
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label}>
              <span style={{ color: "red" }}>* </span>

              {Constants.CONTACT_TEXT}
            </label>
            <div className={jyotFormStyle.inputWithError}>
              <input
                name="contact_number"
                id="contact_number"
                pattern="[1-9]{1}[0-9]{9}"
                {...formik.getFieldProps("contact_number")}
                className={jyotFormStyle.inputBox}
              />
              {formik.touched.contact_number && formik.errors.contact_number ? (
                <span style={{ color: "red" }}>
                  {formik.errors.contact_number}
                </span>
              ) : null}
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>* </span> */}

              {Constants.DATE_TEXT}
            </label>
            <div className={jyotFormStyle.inputWithError}>
              <div className={jyotFormStyle.dateContainer} 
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
                  style={{width:'50%'}}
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
                  style={{width:'50%'}}

                />
              </div>
            </div>
          </div>

          <div className={jyotFormStyle.inputHolder}>
            <label className={jyotFormStyle.label} style={{paddingLeft:'1px'}}>
              {/* <span style={{ color: "red" }}>* </span> */}
              {Constants.RUPEE_TEXT}
            </label>
            <div className={jyotFormStyle.inputWithError}>
              <input
                type="text"
                name="amount"
                disabled
                // id="amount"
                {...formik.getFieldProps("amount")}
                maxLength={50}
                className={jyotFormStyle.inputBox}
                value={
                  selectedJyotOptionData ? selectedJyotOptionData.amount : "N/A"
                }
              />
            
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
            }}
          >
            <button
              className={jyotFormStyle.button}
              style={{ width: "30%" }}
              type="submit"
            >
              {Constants.SUBMIT_TEXT}
            </button>
          </div>

          <label
            className={jyotFormStyle.label}
            style={{
              width: "100%",
              fontSize: "12px",
              fontWeight: "500",
              color: "red",
              padding:'1%'
            }}
          >
            <span style={{ color: "#ffc107" }}>• </span>
            महासमुन्द से 25 किमी दक्षिण की ओर खल्लारी गांव की पहाड़ी के शीर्ष पर
            खल्लारी माता का मंदिर स्थित है। 
          </label>

          <label
            className={jyotFormStyle.label}
            style={{
              width: "100%",
              fontSize: "12px",
              fontWeight: "500",
              color: "red",
              padding:'1%'
            }}
          >
            <span style={{ color: "#ffc107" }}>• </span>
            हर साल चैत्र मास की पूर्णिमा के अवसर पर वार्षिक मेले का आयोजन किया
            जाता है।
          </label>

          <label
            className={jyotFormStyle.label}
            style={{
              width: "100%",
              fontSize: "12px",
              fontWeight: "500",
              color: "red",
              padding:'1%'
            }}
          >
            <span style={{ color: "#ffc107" }}>• </span>
            ऐसा माना जाता है कि महाभारत युग में पांडव अपनी यात्रा के दौरान इस
            पहाड़ी की चोटी पर आये थे।
          </label>

          <br />
        </form>
      ) : (
        <div>Loading...</div> // Or any loading indicator
      )}
    </div>
  );
};

export default JyotForm;
