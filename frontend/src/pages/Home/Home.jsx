/**
 * Created by - Ashish Dewangan on 12-01-2024
 * Reason - To have about gods page
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import homeStyle from "./Home.module.css";
import parse from "html-react-parser";
import config from "../../Api/config";

const Home = (props) => {
  useEffect(() => {
    window.scrollTo(0, 0);
}, []);
  return (
    <div className={`${homeStyle.pageFrame}`}>
      <div className={`${homeStyle.coloredBackground}`}>
        <div className={`${homeStyle.pageContainer}`}> </div>
      </div>
    </div>
  );
};

export default Home;
