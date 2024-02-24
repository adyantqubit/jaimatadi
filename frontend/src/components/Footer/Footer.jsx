/**
 * Created by - Ashlekh on 10-01-2024
 * Reason - To have footer section
 */

import React, { useEffect, useState } from "react";
import config from "../../Api/config";
import { GiHamburgerMenu } from "react-icons/gi";
import { getAllDetailsApi, getWhatsAppDetailsApi, postEmailRequestApi } from "../../Api/services";
import { Link } from "react-router-dom";
import { TfiAngleDoubleRight } from "react-icons/tfi";
import style from "./footer.module.css";
import { AiOutlineSend } from "react-icons/ai";
import { useFormik } from "formik";
import * as yup from "yup";
import notificationObject from "../Widgets/Notification/Notification";
import { FloatingWhatsApp } from "react-floating-whatsapp";

const Footer = () => {
  const [whatsappLogo, setWhatsappLogo] = useState("");
  const [instagramLogo, setInstagramLogo] = useState("");
  const [facebookLogo, setFacebookLogo] = useState("");
  const [email, setEmail] = useState("");
  const [socialMediaDetails, setSocialMediaDetails] = useState([]);
  //Added by - Ashlekh on 02-02-2024
  const [whatsAppDetails, setWhatsAppDetails] = useState([]);
  const [logo, setLogo] = useState([]);
  //End of code addition by - Ashlekh on 02-02-2024

  useEffect(() => {
    getFooterLogo();
    //Added by - Ashlekh on 02-02-2024
    getWhatsAppDetails();
    //End of code addition by - Ashlekh on 02-02-2024
  }, []);

  const formik = useFormik({
    initialValues: {
      email: "",
    },

    onSubmit: (values) => {
      submitEmailRequest(values);
    },
    validationSchema: yup.object({
      email: yup
        .string()
        .trim()
        .email("कृपया सही फार्मेट में ईमेल दर्ज करें")
        .required("कृपया ई-मेल दर्ज करें"),
    }),
  });
/**
   * Addition by - Om Shrivastava on 31-01-24
   * Reason - Added method to Submit the email post functionality
   */

  async function submitEmailRequest(values) {
    const requestData = {
      email: values.email,
    };
    formik.resetForm();

    const response = await postEmailRequestApi(requestData);
    if (response.message) {
      
      document.getElementById("form").reset();
      notificationObject.success(response.message);
    } else if (response.error) {
      notificationObject.error(response.error);
    }
  }
/**
   * End of code addition by - Om Shrivastava on 31-01-24
   * Reason - Added method to Submit the email post functionality
   */

  const getFooterLogo = async () => {
    const response = await getAllDetailsApi();
    // console.log("response", response);
    if (response?.social_links != null) {
      //Commented by - Ashlekh on 21-12-2024
      //Reason - To change footer section
      // var socialPlatforms = response.social_links;

      // const whatsapp = socialPlatforms.find(
      //   (platform) => platform.name === "Whatsapp"
      // )?.logo;
      // const instagram = socialPlatforms.find(
      //   (platform) => platform.name === "Instagram"
      // )?.logo;
      // const facebook = socialPlatforms.find(
      //   (platform) => platform.name === "Facebook"
      // )?.logo;

      // setWhatsappLogo(whatsapp);
      // setInstagramLogo(instagram);
      // setFacebookLogo(facebook);
      setSocialMediaDetails(response.social_links);
      //End of comment by - Ashlekh on 21-01-2024
      //Reason - To change footer section

      // console.log("aaaaaaaaaa", whatsappLogo, instagramLogo, facebookLogo);
    }
    // console.log(socialPlatforms,'linkkkkkk')
  };

  //Added by - Ashlekh on 01-02-2024
  const getWhatsAppDetails = async() => {
    const response = await getWhatsAppDetailsApi();
    // console.log("response@footer", response);
    if(response != null) {
      setWhatsAppDetails(response);
      setLogo(response?.header_logo);
    }
  }
  //End of code addition by - Ashlekh on 01-02-2024

  return (
    <div className={`${style.footerContainer}`}>
      <div className={`${style.footerSection1} ${style.element}`}>
        <div className={`${style.footerSection1Text}`}>
          {/* <Link to="" className={`${style.footerLink}`}>� 2024 All Rights Reserved. </Link> */}
          <div
            className={`${style.footerLink}`}
            // Addition by om Shrivastav on 22-01-24
            // Reason : set the font size
            // style={{ fontSize: "11px" }}
            // Addition by om Shrivastav on 22-01-24
            // Reason : set the font size
          >
            © 2024 All Rights Reserved.{" "}
          </div>
        </div>
      </div>

      <div className={`${style.combined}`}>
        <div className={`${style.footerSection2} ${style.element}`}>
          {/* <div className={`${style.subFooterSection2}`}> */}
          <Link to="/privacy_policy" className={`${style.footerLink}`}>
            {/* Privacy Policy |{" "} */}
            प्राइवेसी पॉलिसी
          </Link>
          {/* Addition by Om Shrivastava on 22-01-24 
          Reason : Create new div  */}
          <div>|</div>
          {/* End of addition by Om Shrivastava on 22-01-24 
          Reason : Create new div   */}
          <Link to="/terms_and_conditions" className={`${style.footerLink}`}>
            {/* Terms & Conditions */}
            नियम और शर्तें
          </Link>
          {/* </div> */}
        </div>

        <div className={`${style.footerSection3} ${style.element2}`}>
          {/* <div className={`${style.socialLinks}`}> */}
          {/* Code commented by - Ashlekh on 21-01-2024
          Reason - To fix social links */}
          {/* {whatsappLogo && whatsappLogo.length > 0 ? (
            <Link to="https://adyant.co.in/">
              <img
                src={config.baseURL + whatsappLogo}
                alt=""
                className={`${style.logo}`}
              />
            </Link>
          ) : (
            ""
          )}

          {facebookLogo && facebookLogo.length > 0 ? (
            <Link to="https://adyant.co.in/">
              <img
                src={config.baseURL + facebookLogo}
                alt=""
                className={`${style.logo}`}
              />
            </Link>
          ) : (
            ""
          )}

          {instagramLogo && instagramLogo.length > 0 ? (
            <Link to="https://adyant.co.in/">
              <img
                src={config.baseURL + instagramLogo}
                alt=""
                className={`${style.logo}`}
              />
            </Link>
          ) : (
            ""
          )} */}
          {socialMediaDetails?.map((socialMedia, index) => (
            <Link key={index} to={socialMedia.link} target="blank">
              <img
                src={config.baseURL + socialMedia.logo}
                alt={socialMedia.name}
                className={`${style.logo}`}
              />
            </Link>
          ))}
          {/* End of comment by - Ashlekh on 21-01-2024
          Reason - To fix social links */}
          {/* </div> */}
        </div>
      </div>

      <div className={`${style.footerSection4}`}>
        <form
          // className={contactUsFormStyle.form}
        id="form"
        onSubmit={formik.handleSubmit}
        noValidate={true}
        >
          {/* <div className={`${style.subscribe}`}> */}
          {/* Modification and addition by Om Shrivastava on 22-01-24
          Reason : Need to design the email button and apply the post functionality */}
          {/* <img src="" alt="" className={`${style.emailLogo}`} />
          <input
            className={`${style.emailInput}`}
            type="email"
            maxLength="30"
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <img src="" alt="" className={`${style.emailLogo}`} /> */}
          <div className={`${style.wrapper}`}>
            <input
            // Modification and addition by Om Shrivastava on 02-02-24
            // Reason : Need to fix the height
              // className={formik.touched.email && formik.errors.email ? `${style.inputBtn2}`:`${style.inputBtn}`}
              className={`${style.inputBtn2}`}
              // End of modification and addition by Om Shrivastava on 02-02-24
            // Reason : Need to fix the height
              type="text"
              name="email"
              {...formik.getFieldProps("email")}
              placeholder="
                अपना ई-मेल दर्ज करें"
            />
             {formik.touched.email && formik.errors.email ? (
              <div style={{ color: "red", fontSize:'10px',paddingLeft:'2%' }}>{formik.errors.email}</div>
            ) : null}
            {/* When we apply formik then we need to apply height 40%,
         but when error not show then button height will be 80px */}
            {/* <p style={{ color: "red" }}>
          {formik.errors.query}
          </p> */}
            <button  
             className={formik.touched.email && formik.errors.email ? `${style.submitBtn}`:`${style.submitBtn2}`}
            // style={{height:"40%"}}
             type="submit">
              {/* <svg
                xmlns="http://www.w3.org/2000/svg"
                // width="20"
                // height="25"
                width={formik.touched.email && formik.errors.email?"25":"25"}
                height={formik.touched.email && formik.errors.email?"23":"10"}
                paddingtop
                color="white"
                viewBox="0 0 24 24"
                stroke-width="2"
                stroke="currentColor"
                fill="none"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path stroke="none" d="M0 0h24v24H0z" fill="none"></path>
                <path d="M5 12l14 0"></path>
                <path d="M13 18l6 -6"></path>
                <path d="M13 6l6 6"></path>
              </svg> */}
               <AiOutlineSend className={`${style.emailBtnn}`} color="black"  
              //  style={{marginTop:'-50%',border:'2px solid red',fontSize:'20px'}}
            // onClick={closeDrawer}
            // className={`${style.button}`}
          />
            </button>
          </div>
        </form>
        {/* End of modification and addition by Om Shrivastava on 22-01-24
          Reason : Need to design the email button and apply the post functionality */}
        {/* </div> */}
      </div>

      <div className={`${style.footerSection5} ${style.element}`}>
        <div
          // Addition by om Shrivastav on 22-01-24
          // Reason : set the font size
          style={{ fontSize: "11px" }}
          // Addition by om Shrivastav on 22-01-24
          // Reason : set the font size
          className={`${style.responsiveCopyRight}`}
        >
          © 2024 All Rights Reserved.
        </div>
        <a
          // Addition by om Shrivastav on 22-01-24
          // Reason : set the font size
          style={{ color: "black", textDecoration: "none" }}
          href="https://adyant.co.in/"
          target="blank"
          // Addition by om Shrivastav on 22-01-24
          // Reason : set the font size
          className={`${style.footerSection5Text}`}
        >
          Powered By Adyant
        </a>
      </div>
      {/* Added by - Ashlekh on 02-02-2024
      Reason - For whatsapp  */}
      {whatsAppDetails.contact_number1 != null && whatsAppDetails?.contact_number1?.length > 0 ?
        <div className={`${style.whatsAppIcon}`} draggable={true}>
          <FloatingWhatsApp
            style={{right: -30}}
            buttonStyle={{width: 40, height: 40, bottom: "8%"}}
            phoneNumber={whatsAppDetails?.contact_number1}
            avatar={config.baseURL+logo}
            accountName="Khallari Mata Mandir"
          />
        </div>
       :null}
       {/* End of code addition by - Ashlekh on 02-02-2024
       Reason - For whatsapp */}
    </div>
  );
};
export default Footer;
