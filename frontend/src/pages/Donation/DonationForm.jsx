/**
 * Created by - Om Shrivastava on 14-02-24
 * Reason - To have donation form
 */
import donationFormStyle from "./DonationForm.module.css";
import { postDonationRequestApi } from "../../Api/services";
import notificationObject from "../../components/Widgets/Notification/Notification";
import { useFormik } from "formik";
import * as yup from "yup";
import Constants from "../../constants/Constants";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import parse from "html-react-parser";

const JyotForm = (props) => {
  const nav = useNavigate();

  const [genderDetails, setGenderDetails] = useState([
    { id: 0, name: Constants.MALE_TEXT },
    { id: 1, name: Constants.FEMALE_TEXT },
    { id: 2, name: Constants.OTHER_TEXT },
  ]);
  const [genderSelect, setGenderSelect] = useState(genderDetails[0]?.name);

  const [selectedDonationType, setSelectedDonationType] = useState(
    props.donationTypeData[0]?.id
  );

  const handleJyotOptionChange = (event) => {
    setSelectedDonationType(event.target.value);
  };

  const handleGenderValueChange = (event) => {
    setGenderSelect(event.target.value);
  };

  useEffect(() => {
    setSelectedDonationType(props.donationTypeData[0]?.id);
  }, [props.donationTypeData[0]?.id]);

  useEffect(() => {
    setGenderSelect(genderDetails[0]?.name);
  }, [genderDetails[0]?.name]);

  const formik = useFormik({
    initialValues: {
      name: document.getElementById("usrName")?.value,
      donation_type: selectedDonationType,
      gender: genderSelect,
      address: document.getElementById("usrAddress")?.value,
      comment: document.getElementById("userComment")?.value,
      contact_number: document.getElementById("usrContact")?.value,
      amount: document.getElementById("userAmount")?.value,
      email: document.getElementById("userEmail")?.value,
    },
    enableReinitialize: true,

    onSubmit: (values) => {
      submitJyotRequest(values);
    },
    validationSchema: yup.object({
      name: yup
        .string()
        .matches(
          /^[a-zA-Z0-9\u0900-\u097F\s]+$/,
          "कृपया सही प्रारूप में नाम दर्ज करे"
        )
        .required("कृपया नाम दर्ज करें"),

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

      amount: yup.string().required("कृपया राशि दर्ज करें"),
      // Addiiton by Om Shrivastava on 17-02-24
      // Reason : Need to add the validation for email 
      email: yup
        .string()
        .trim()
        .email("कृपया सही फार्मेट में ईमेल दर्ज करें")
        // End of addition by Om Shrivastava on 17-02-24
      // Reason : Need to add the validation for email 
    }),
  });

  async function submitJyotRequest(values) {
    const requestData = {
      name: values.name,
      donation_type: values.donation_type,
      gender: values.gender,
      email: values.email,
      address: values.address,
      contact_number: values.contact_number,
      amount: values.amount,
      comment: values.comment,
    };

    const response = await postDonationRequestApi(requestData);
    if (response.message) {
      formik.resetForm();
      document.getElementById("form").reset();
      notificationObject.dismissAll();
      notificationObject.success(response.message);
      nav("/donation_receipt");
    } else if (response.error) {
      notificationObject.dismissAll();
      notificationObject.error(response.error);
    }
  }
  return (
    <div className={`${donationFormStyle.formContainer}`}>
      <form
        className={donationFormStyle.form}
        id="form"
        onSubmit={formik.handleSubmit}
        noValidate={true}
      >
        <div className={donationFormStyle.inputHolder}>
          <label className={donationFormStyle.label}>
            {Constants.NAME_TEXT}
            <span style={{ color: "red" }}> * </span>
          </label>
          <div className={`${donationFormStyle.colon}`}> : </div>
          <div className={donationFormStyle.inputWithError}>
            <input
              type="text"
              name="name"
              id="usrName"
              {...formik.getFieldProps("name")}
              maxLength={50}
              className={donationFormStyle.inputBox}
            />
            {formik.touched.name && formik.errors.name ? (
              <span className={`${donationFormStyle.validationMsgContainer}`}>
                {formik.errors.name}
              </span>
            ) : null}
          </div>
        </div>

        <div className={donationFormStyle.inputHolder}>
          <label
            className={donationFormStyle.label}
            style={{ paddingLeft: "1px" }}
          >
            {Constants.DONATION_TYPE_TEXT}
          </label>
          <div className={`${donationFormStyle.colon}`}> : </div>
          <div
            className={donationFormStyle.label}
            style={{ width: "60%", display: "flex", flexWrap: "wrap" }}
          >
            {props.donationTypeData.map((option) => (
              <div
                key={option.id}
                style={{
                  paddingLeft: "2%",
                  display: "flex",
                  alignItems: "center",
                  fontSize: "13px",
                }}
              >
                <input
                  type="radio"
                  name="donation_type"
                  {...formik.getFieldProps("donation_type")}
                  id="donation_type"
                  value={option.id}
                  checked={parseInt(selectedDonationType) === option.id}
                  onChange={handleJyotOptionChange}
                />
                &nbsp;{" "}
                <label style={{ marginTop: "1%" }} htmlFor="html">
                  {option.donation_type.charAt(0).toUpperCase() +
                    option.donation_type.slice(1)}
                </label>
              </div>
            ))}
          </div>
        </div>

        <div className={donationFormStyle.inputHolder}>
          <label
            className={donationFormStyle.label}
            style={{ paddingLeft: "1px" }}
          >
            {Constants.GENDER_TEXT}
          </label>

          <div className={`${donationFormStyle.colon}`}> : </div>

          {genderDetails.map((option) => (
            <div
              key={option.id}
              style={{
                paddingLeft: "1%",
                display: "flex",
                alignItems: "center",
                marginTop: "1%",
                fontSize: "13px",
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

        <div className={donationFormStyle.inputHolder}>
          <label
            className={donationFormStyle.label}
            style={{ paddingLeft: "1px" }}
          >
            {Constants.ADDRESS_TEXT}
          </label>

          <div className={`${donationFormStyle.colon}`}> : </div>

          <div className={donationFormStyle.inputWithError}>
            <textarea
              type="text"
              name="address"
              id="usrAddress"
              {...formik.getFieldProps("address")}
              className={`${donationFormStyle.inputBox} ${donationFormStyle.textArea}`}
            />
          </div>
        </div>

        <div className={donationFormStyle.inputHolder}>
          <label className={donationFormStyle.label}>
            {Constants.CONTACT_TEXT}
            <span style={{ color: "red" }}> * </span>
          </label>

          <div className={`${donationFormStyle.colon}`}> : </div>

          <div className={donationFormStyle.inputWithError}>
            <input
              name="contact_number"
              id="usrContact"
              pattern="[1-9]{1}[0-9]{9}"
              {...formik.getFieldProps("contact_number")}
              className={donationFormStyle.inputBox}
            />
            {formik.touched.contact_number && formik.errors.contact_number ? (
              <span className={`${donationFormStyle.validationMsgContainer}`}>
                {formik.errors.contact_number}
              </span>
            ) : null}
          </div>
        </div>

        <div className={donationFormStyle.inputHolder}>
          <label
            className={donationFormStyle.label}
            style={{ paddingLeft: "1px" }}
          >
            {Constants.EMAIL_ADDRESS_TEXT}
          </label>
          <div className={`${donationFormStyle.colon}`}> : </div>
          <div className={donationFormStyle.inputWithError}>
            <input
              type="text"
              name="email"
              id="userEmail"
              {...formik.getFieldProps("email")}
              maxLength={50}
              className={donationFormStyle.inputBox}
            />
            {/* Addition by Om Shrivastava on 17-02-24 
            Reason : Need to show the validation for the email field  */}
            {formik.touched.email && formik.errors.email ? (
              <span className={`${donationFormStyle.validationMsgContainer}`}>
                {formik.errors.email}
              </span>
            ) : null}
            {/* End of addition by Om Shrivastava on 17-02-24 
            Reason : Need to show the validation for the email field  */}
          </div>
        </div>

        <div className={donationFormStyle.inputHolder}>
          <label
            className={donationFormStyle.label}
            style={{ paddingLeft: "1px" }}
          >
            {Constants.COMMENT_TEXT}
          </label>

          <div className={`${donationFormStyle.colon}`}> : </div>

          <div className={donationFormStyle.inputWithError}>
            <textarea
              type="text"
              name="comment"
              id="userComment"
              {...formik.getFieldProps("comment")}
              className={`${donationFormStyle.inputBox} ${donationFormStyle.textArea}`}
            />
          </div>
        </div>

        <div className={donationFormStyle.inputHolder}>
          <label className={donationFormStyle.label}>
            {Constants.RUPEE_TEXT}
            <span style={{ color: "red" }}> * </span>
          </label>
          <div className={`${donationFormStyle.colon}`}> : </div>
          <div className={donationFormStyle.inputWithError}>
            <input
              type="number"
              name="amount"
              id="userAmount"
              {...formik.getFieldProps("amount")}
              maxLength={50}
              className={donationFormStyle.inputBox}
            />
            {formik.touched.amount && formik.errors.amount ? (
              <span className={`${donationFormStyle.validationMsgContainer}`}>
                {formik.errors.amount}
              </span>
            ) : null}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ color: "black", fontWeight: "bold" }}>
            कृपया भुगतान के बाद पुष्टि करें :-
          </div>
        </div>
        <div
          className={donationFormStyle.buttonContainer}
          style={{
            paddingTop: "2%",
            display: "flex",
            justifyContent: "center",
          }}
        >
          <button className={donationFormStyle.button} type="submit">
            {Constants.SUBMIT_TEXT}
          </button>
        </div>

        <div
        // Modification and addition by Om Shrivastava on 17-02-24
        // Reason : Need to change the classname for the donation description section 
          // className={donationFormStyle.label}
          className={donationFormStyle.descriptionContainer}
          // style={{
          //   width: "100%",
          //   fontSize: "12px",
          //   fontWeight: "500",
          //   color: "red",
          //   paddingLeft: "1%",
          //   paddingTop: "1%",
          // }}
        >
          {parse(
            props.donationDescription != null &&
              props.donationDescription.length > 0
              ? props.donationDescription
              : ""
          )}
        </div>
      </form>
    </div>
  );
};

export default JyotForm;
