/**
 * Created by - Ashlekh on 10-01-2024
 * Reason - To have footer section
 */

import React, { useEffect, useState } from "react";
import config from "../../Api/config";
import { GiHamburgerMenu } from "react-icons/gi";
import { getAllDetailsApi } from "../../Api/services";
import { Link } from "react-router-dom";
import { TfiAngleDoubleRight } from "react-icons/tfi";
import style from "./footer.module.css";
import { AiOutlineSend } from "react-icons/ai";

const Footer = () => {
  const [whatsappLogo, setWhatsappLogo] = useState("");
  const [instagramLogo, setInstagramLogo] = useState("");
  const [facebookLogo, setFacebookLogo] = useState("");
  const [email, setEmail] = useState("");
  const [socialMediaDetails, setSocialMediaDetails] = useState([]);

  useEffect(() => {
    getFooterLogo();
  }, []);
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

  return (
    <div className={`${style.footerContainer}`}>
      <div className={`${style.footerSection1} ${style.element}`}>
        <div className={`${style.footerSection1Text}`}>
          {/* <Link to="" className={`${style.footerLink}`}>� 2024 All Rights Reserved. </Link> */}
          <div
            className={`${style.footerLink}`}
            // Addition by om Shrivastav on 22-01-24
            // Reason : set the font size
            style={{ fontSize: "11px" }}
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
            <Link key={index} to={socialMedia.link}>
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
            className={`${style.inputBtn}`}
            type="text"
            placeholder="
                अपना ईमेल दर्ज करें"
            required
          />
          {/* When we apply formik then we need to apply height 40%,
         but when error not show then button height will be 80px */}
          {/* <p style={{ color: "red" }}>
          {formik.errors.query}
          </p> */}
          <button className={`${style.submitBtn}`} type="submit">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="20"
              height="25"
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
            </svg>
          </button>
        </div>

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
          style={{ fontSize: "11px",color:'black', textDecoration:'none'}}
          href="https://adyant.co.in/"
          target="blank"
          // Addition by om Shrivastav on 22-01-24
          // Reason : set the font size
          className={`${style.footerSection5Text}`}
        >
          Powered By Adyant
        </a>
      </div>
    </div>
  );
};
export default Footer;
