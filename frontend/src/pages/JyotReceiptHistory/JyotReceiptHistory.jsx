/**
 * Created by - Ashlekh on 26-01-2024
 * Reason - For receipt section
 */

import { useEffect, useState } from "react";
import jyotReceiptHistory from "./jyotReceiptHistory.module.css";
import Constants from "../../constants/Constants";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as yup from "yup";
import JyotReceipt from "../Receipt/JyotReceipt";
import { getJyotReceiptApi } from "../../Api/services";

const JyotReceiptHistory = (props) => {
  const [mobileNumber, setMobileNumber] = useState("");
  const [jyotId, setJyotId] = useState("");

  const navigate = useNavigate();
  useEffect(() => {
    window.scrollTo(0, 0);
    getJyotReceipt();
  }, []);

  const getJyotReceipt = async () => {
    const response = await getJyotReceiptApi(jyotId);
    console.log("response@jyotreceipthistory", response);
  };

  async function submitMobileNumber(values) {}
  const formik = useFormik({
    initialValues: {
      contact_number: "",
    },

    onSubmit: (values) => {
      submitMobileNumber(values);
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
      query: yup.string().required("कृपया सवाल लिखें"),
    }),
  });

  return (
    <div className={`${jyotReceiptHistory.pageContainer}`}>
      <div className={`${jyotReceiptHistory.title}`}>
        {Constants.receiptTitleText}
      </div>
      <div className={`${jyotReceiptHistory.subTitleText}`}>
        {Constants.receiptSubTitleText}
      </div>
      {/* <div className={`${jyotReceiptHistory.inputMobileNumber}`}>
        {Constants.receiptMobileNumber}
        <input
          type="text"
          id="mobileNumber"
          value={mobileNumber}
          onChange={(e) => {
            if (e.target.value.length <= 10)
              setMobileNumber(e.target.value.toString());
          }}
        />
      </div>
      <div className={`${jyotReceiptHistory.submitButton}`}>
        <button >Submit</button>
      </div> */}
      <div className={jyotReceiptHistory.inputHolder}>
        <label className={jyotReceiptHistory.label}>
          <span style={{ color: "red" }}>*</span>
          {" नंबर :"}
        </label>
        <div className={jyotReceiptHistory.inputWithError}>
          <input
            name="contact_number"
            id="contact_number"
            pattern="[1-9]{1}[0-9]{9}"
            {...formik.getFieldProps("contact_number")}
            className={jyotReceiptHistory.inputBox}
          />
          {formik.touched.contact_number && formik.errors.contact_number ? (
            <span style={{ color: "red" }}>{formik.errors.contact_number}</span>
          ) : null}
        </div>
      </div>
      <div className={`${jyotReceiptHistory.buttonContainer}`}>
        <button className={`${jyotReceiptHistory.button}`} type="submit">
          {"सबमिट"}
        </button>
      </div>
    </div>
  );
};

export default JyotReceiptHistory;
