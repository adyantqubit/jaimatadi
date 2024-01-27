/**
 * Created by - Ashish Dewangan on 24-01-2024
 * Reason - To have jyot form
 */
import jyotFormStyle from "./JyotForm.module.css";
import { postContactUsRequestApi } from "../../Api/services";
import notificationObject from "../../components/Widgets/Notification/Notification";
import { useFormik } from "formik";
import * as yup from "yup";
import Constants from "../../constants/Constants";

const JyotForm = (props) => {
  const formik = useFormik({
    initialValues: {
      name: "",
      contact_number: "",
      query: "",
    },

    onSubmit: (values) => {
      submitContactUsRequest(values);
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
  console.log(props);

  async function submitContactUsRequest(values) {
    const requestData = {
      name: values.name,
      contact_number: values.contact_number,
      query: values.query,
    };

    const response = await postContactUsRequestApi(requestData);

    if (response.message) {
      formik.resetForm();
      document.getElementById("form").reset();
      notificationObject.success(response.message);
    } else if (response.error) {
      notificationObject.error(response.error);
    }
  }

  return (
    <div className={`${jyotFormStyle.formContainer}`}>
      <form
        className={jyotFormStyle.form}
        id="form"
        onSubmit={formik.handleSubmit}
        noValidate={true}
      >
        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>*</span>
            {Constants.parvText}
          </label>
          <div className={jyotFormStyle.inputWithError}>
            <select className={jyotFormStyle.inputBox} name="" id="">
              <option selected value="">
                पर्व 1
              </option>
            </select>
            {formik.touched.name && formik.errors.name ? (
              <span style={{ color: "red" }}>{formik.errors.name}</span>
            ) : null}
          </div>
        </div>

        {/* <div
          className={jyotFormStyle.inputHolder}
          style={{ border: "1px solid red" }}
        >
          <div
            className={jyotFormStyle.label}
            style={{ border: "1px solid yellow" }}
          >
            <input type="radio" id="age1" name="age" value="30" />
            <label for="age1"> 0 - 30</label>
          </div>
          <div
            className={jyotFormStyle.inputWithError}
            style={{ border: "1px solid green" }}
          >
            <select className={jyotFormStyle.inputBox} name="" id="">
              <option selected value="">
                पर्व766 1
              </option>
            </select>
            {formik.touched.name && formik.errors.name ? (
              <span style={{ color: "red" }}>{formik.errors.name}</span>
            ) : null}
          </div>
        </div> */}

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>
            {Constants.nameText}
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
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>
            {Constants.dobText}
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
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>
            {Constants.genderText}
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
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>
            {Constants.addressText}
          </label>
          <div className={jyotFormStyle.inputWithError}>
            <textarea
              type="text"
              name="query"
              {...formik.getFieldProps("query")}
              className={`${jyotFormStyle.inputBox} ${jyotFormStyle.textArea}`}
            />
            {formik.touched.query && formik.errors.query ? (
              <span style={{ color: "red" }}>{formik.errors.query}</span>
            ) : null}
          </div>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>

            {Constants.contactText}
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
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>

            {Constants.dateText}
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
          <label className={jyotFormStyle.label}>
            <span style={{ color: "red" }}>* </span>
            {Constants.rupeeText}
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
          <label
            className={jyotFormStyle.label}
            style={{ width: "100%", fontSize: "12px" }}
          >
            <span style={{ color: "black" }}>• </span>
            मंदिर निजाम सरका रच्या काळा त अस्थि त्वात हो ते
          </label>
          {/* <div className={jyotFormStyle.inputWithError}>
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
          </div> */}
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label
            className={jyotFormStyle.label}
            style={{ width: "100%", fontSize: "12px" }}
          >
            <span style={{ color: "black" }}>• </span>
            पूजा-याच्या भांडणातून सार्वजनिक शांतता भंग होण्या चा धोका असल्या
            मुळे निजाम
          </label>
        </div>

        <div className={jyotFormStyle.inputHolder}>
          <label
            className={jyotFormStyle.label}
            style={{ width: "100%", fontSize: "12px" }}
          >
            <span style={{ color: "black" }}>• </span>
            सरकारने मंदिर व्यवस्थापनासाठी १९०९ साली आपल्या ताब्या त घेतले..
          </label>
        </div>
        <br />
        <div className={jyotFormStyle.inputHolder}>
          <label
            className={jyotFormStyle.label}
            style={{ width: "100%", fontSize: "12px" }}
          >
            <span style={{ color: "black" }}>• </span>
            कृपया भुगतान के बाद पुष्टि करें :-
          </label>
        </div>
        <div className={jyotFormStyle.buttonContainer}>
          <button className={jyotFormStyle.button} type="submit">
            {"जमा करे"}
          </button>
        </div>
      </form>
      <div className={jyotFormStyle.mapContainer}>
        {" "}
        {props?.contactUsDetails?.google_map_link?.length > 0 && (
          <iframe
            title="Map"
            src={props?.contactUsDetails?.google_map_link}
            width="100%"
            height="100%"
            allowfullscreen=""
            loading="lazy"
            referrerpolicy="no-referrer-when-downgrade"
            style={{ border: "0", outline: "none" }}
          ></iframe>
        )}
      </div>
    </div>
  );
};

export default JyotForm;
