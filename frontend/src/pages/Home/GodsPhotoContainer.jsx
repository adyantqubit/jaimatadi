/**
 * Created by - Ashlekh on 18-01-2024
 * Reason - For Details of God container
 */

import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import godsPhotoContainerStyle from "./godsPhotoContainer.module.css";
import parse from "html-react-parser";
import config from "../../Api/config";
// import config from "../../Api/config";

import Constants from "../../constants/Constants";
import { Link } from "react-router-dom";
import Carousel from "react-grid-carousel";

const GodsPhotoContainer = (props) => {

  
  const [godDetails, setGodDetails] = useState([]);

  // useEffect(() => {
  //   getDetails();
  // }, []);

  // const getDetails = async () => {
  //   const response = await getAllDetailsApi();
  //   // console.log("response@GodsPhotoContainer", response);
  //   if (response != null) {
  //     setGodDetails(response?.details_of_gods);
  //   }
  // }

  return (
    <div className={`${godsPhotoContainerStyle.godsPhotoContainer}`}>
      <Carousel
        cols={6}
        rows={1}
        gap={20}
        // showDots={true}
        autoplay={true}
      >
        {/* {godDetails?.map((god, index) => ( */}
        {props?.godDetails.map((god, index) => (
          <Carousel.Item key={index}>
            <div
              key={index}
              className={`${godsPhotoContainerStyle.godsPhotoSubContainer}`}
            >
              <Link to={`/about_god`} state={god.id}>
                <img
                  className={`${godsPhotoContainerStyle.godImage}`}
                  src={`${config.baseURL}${god.image}`}
                  alt=""
                />
              </Link>
              <br />
              <p className={`${godsPhotoContainerStyle.textName}`}>
                {god.name}
              </p>
            </div>
          </Carousel.Item>
        ))}
      </Carousel>
      <hr />
    </div>
  );
};

export default GodsPhotoContainer;
