/**
 * Created by - Ashlekh on 10-01-2024
 * Reason - To have footer section
 */

import React, { useEffect, useState } from "react";
import config from "../../Api/config";
import { GiHamburgerMenu } from 'react-icons/gi';
import { getAllDetailsApi } from '../../Api/services';
import { Link } from "react-router-dom";
import { TfiAngleDoubleRight } from "react-icons/tfi";
import style from './footer.module.css';

const Footer = () => {

    const [whatsappLogo, setWhatsappLogo] = useState("");
    const [instagramLogo, setInstagramLogo] = useState("");
    const [facebookLogo, setFacebookLogo] = useState("");
    const [email, setEmail] = useState("");

    useEffect(() => {
        getFooterLogo();
    }, []);
    const getFooterLogo = async () => {
        const response = await getAllDetailsApi();
        // console.log("response", response);
        if (response?.social_links != null) {
            const socialPlatforms = response.social_links;

            const whatsapp = socialPlatforms.find(platform => platform.name === "Whatsapp")?.logo;
            const instagram = socialPlatforms.find(platform => platform.name === "Instagram")?.logo;
            const facebook = socialPlatforms.find(platform => platform.name === "Facebook")?.logo;

            setWhatsappLogo(whatsapp);
            setInstagramLogo(instagram);
            setFacebookLogo(facebook);
            // console.log("aaaaaaaaaa", whatsappLogo, instagramLogo, facebookLogo);
        }
    }
    return (
        <div className={`${style.footerContainer}`}>
            <div className={`${style.footerSection1} ${style.element}`}>
                <div className={`${style.footerSection1Text}`}>
                <Link to="" className={`${style.footerLink}`}>© 2024 All Rights Reserved. </Link>
                </div>
            </div>

            <div className={`${style.combined}`}>

                <div className={`${style.footerSection2} ${style.element}`}>
                    {/* <div className={`${style.subFooterSection2}`}> */}
                        <Link to="/privacy_policy" className={`${style.footerLink}`}>Privacy Policy | </Link>
                        <Link to="/terms_and_conditions" className={`${style.footerLink}`}>Terms & Conditions</Link>
                    {/* </div> */}
                </div>

                <div className={`${style.footerSection3} ${style.element2}`}>
                    {/* <div className={`${style.socialLinks}`}> */}
                            {whatsappLogo && whatsappLogo.length > 0 ?
                                <Link to="https://adyant.co.in/" >
                                    <img src={config.baseUrl + whatsappLogo} alt="" className={`${style.logo}`} />
                                </Link>
                                :
                                "Whatsapp"
                            }

                            {facebookLogo && facebookLogo.length > 0 ?
                                <Link to="https://adyant.co.in/" >
                                    <img src={config.baseUrl + facebookLogo} alt="" className={`${style.logo}`} />
                                </Link>
                                :
                                "Facebook"
                            }

                            {instagramLogo && instagramLogo.length > 0 ?
                                <Link to="https://adyant.co.in/" >
                                    <img src={config.baseUrl + instagramLogo} alt="" className={`${style.logo}`} />
                                </Link>
                                :
                                "Instagram"
                            }
                    {/* </div> */}
                </div>
            </div>
            
            <div className={`${style.footerSection4}`}>
                <div className={`${style.subscribe}`}>
                    <img src="https://aptemples.ap.gov.in/static/media/mail.b4285510.svg" alt="" className={`${style.emailLogo}`} />
                    {/* <img src="" alt="" /> */}
                    <input className={`${style.emailInput}`} type="email" maxLength="30" placeholder="Enter your email"  value={email} onChange={(e) => setEmail(e.target.value)} />
                    <img src="https://aptemples.ap.gov.in/static/media/MDI%20-%20send.101dbbdc.svg" alt="" className={`${style.emailLogo}`} />
                    {/* <img src="" alt="" /> */}
                </div>
            </div>

            <div className={`${style.footerSection5} ${style.element}`}>
                <div className={`${style.responsiveCopyRight}`}>© 2024 All Rights Reserved.</div>
                <div className={`${style.footerSection5Text}`}>Powered By Adyant</div>
            </div>
        </div>
    );
};
export default Footer;