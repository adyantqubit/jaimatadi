/**
 * Created by - Ashlekh on 10-01-2024\
 * Reason - To have header section
 */

import React, { useEffect, useState } from "react";
import style from "./header.module.css";
import config from "../../Api/config";
import { GiHamburgerMenu } from "react-icons/gi";
import { GrClose } from "react-icons/gr";
import { getAllDetailsApi } from "../../Api/services";
import { Link } from "react-router-dom";
import "./Header.css";
import { Drawer } from "antd";
// import 'antd/dist/antd.css';

const Header = () => {
  const [logo, setLogo] = useState("");
  const [isOpen, setIsOpen] = React.useState(false);
  const [visible, setVisible] = useState(false);
  const closeDrawer = () => {
    setIsOpen((prevState) => !prevState);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    getHeaderLogo();
  }, []);

  const getHeaderLogo = async () => {
    const response = await getAllDetailsApi();
    if (response?.website_contents != null) {
      setLogo(response?.website_contents?.header_logo);
    }
  };

  function drawerMenu() {
    setIsOpen(true);
  }

  return (
    <div>
      <div className={`${style.mainHeaderContainer} `}>
        <div className={`${style.logoContainer} `}>
          <div>
            {logo?.length > 0 ? (
              <Link to="">
                <img
                  src={config.baseURL + logo}
                  alt=""
                  className={`${style.logo}`}
                />
                {/* {console.log("aaaaaaaaaaaaaaa", (config.baseUrl) + logo)}
                                {console.log("bbbbbbbbbbbbbbb", (config.apiBaseURL))} */}
              </Link>
            ) : (
              ""
            )}
          </div>
        </div>
        <div className={`${style.navigationContainer}`} id="navigationLink">
          {/* Code added by - Ashlekh on 24-01-2024
          Reason - To have home jyot gallery about contact in one div */}
          <div className={`${style.navigationSubContainer1}`}>
            <Link to="/" className={`${style.navigation} `}>
              होम
            </Link>
            <Link to="/jyot" className={`${style.navigation} `}>
              ज्योत
            </Link>
            {/* Commented by - Ashlekh on 24-01-2024
          Reason - To remove aarti section */}
            {/* <Link to="" className={`${style.navigation} `}>
            आरती
          </Link> */}
            {/* End of comment by - Ashlekh on 24-01-2024
          Reason - To remove aarti section */}
            <Link to="/gallery" className={`${style.navigation} `}>
              गैलरी
            </Link>
            <Link to="/about_us" className={`${style.navigation} `}>
              परिचय
            </Link>
            <Link to="/contact_us" className={`${style.navigation} `}>
              संपर्क करें
            </Link>
          </div>
          {/* End of code addition by - Ashlekh on 24-01-2024
          Reason - To have home jyot gallery about contact in one div */}
          {/* Added by - Ashlekh on 24-01-2024
          Reason - To have volunteer receipt in one div */}
          <div className={`${style.navigationSubContainer2}`}>
            <Link to="/" className={`${style.navigation} `}>
              वॉलंटियर
            </Link>
            <Link to="/" className={`${style.navigation} `}>
              रिसिप्ट
            </Link>
          </div>
          {/* End of code addition by - Ashlekh on 24-01-2024
          Reason - To have volunteer receipt in one div */}
        </div>

        <div className={`${style.iconContainer} `}>
          {/* <GiHamburgerMenu onClick={drawerMenu} className={`${style.button}`} /> */}
          <GiHamburgerMenu
            onClick={closeDrawer}
            className={`${style.button}`}
          />
        </div>
      </div>
      <Drawer
        open={isOpen}
        onClose={closeDrawer}
        placement="right"
        className={`${style.hamburgerDrawer}`}
        // style={{ background: "linear-gradient(to right, #FFDE59, #FF914D)", }}
      >
        <ul
          style={{
            listStyle: "none",
            padding: 0,
            margin: 0,
          }}
          className={`${style.drawerMenu}}`}
        >
          <li className={style.li}>
            <Link onClick={closeDrawer} to="/" className={style.link}>
              होम
            </Link>
          </li>
          <li className={style.li}>
            {/* Modification and addition by Om Shrivastava on 25-01-24
          Reason : Set the navigation path */}
            {/* <Link onClick={closeDrawer} to="" className={style.link}>
              ज्योत
            </Link> */}
            <Link onClick={closeDrawer} to="/jyot" className={style.link}>
              ज्योत
            </Link>
            {/* End of modification and addition by Om Shrivastava on 25-01-24
          Reason : Set the navigation path */}
          </li>
          {/* Commented by - Ashlekh on 24-01-2024
          Reason - to remove aarti section */}
          {/* <li className={style.li}>
            <Link onClick={closeDrawer} to="" className={style.link}>
              आरती
            </Link>
          </li> */}
          {/* End of comment by - Ashlekh on 24-01-2024
          Reason - to remove aarti section */}
          <li className={style.li}>
            <Link onClick={closeDrawer} to="/gallery" className={style.link}>
              गैलरी
            </Link>
          </li>
          <li className={style.li}>
            <Link onClick={closeDrawer} to="/about_us" className={style.link}>
              परिचय
            </Link>
          </li>
          <li className={style.li}>
            <Link onClick={closeDrawer} to="/contact_us" className={style.link}>
              संपर्क करें
            </Link>
          </li>
          <li className={style.li}>
            <Link onClick={closeDrawer} to="" className={style.link}>
              वॉलंटियर
            </Link>
          </li>
          <li className={style.li}>
            <Link onClick={closeDrawer} to="" className={style.link}>
              रिसिप्ट
            </Link>
          </li>
        </ul>
      </Drawer>
    </div>
  );
};

export default Header;
