/**
 * Created by - Ashlekh on 18-01-2024
 * Reason - For Details of Cover Image
 */

import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import coverImageStyle from "./coverImage.module.css";
import parse from "html-react-parser";
import config from "../../Api/config";

import Carousel from "react-bootstrap/Carousel";
import "../../../node_modules/bootstrap/dist/css/bootstrap.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";

import Constants from "../../constants/Constants";

const CoverImage = (props) => {
  // console.log("props@coverphotos", props);
  const [coverPhotos, setCoverPhotos] = useState([]);
  // useEffect(() =>{
  //     getDetails();
  // }, []);

  // const getDetails = async() => {
  //     const response = await getAllDetailsApi();
  //     if (response != null) {
  //         setCoverPhotos(response?.cover_photos);
  //     }
  // }

  return (
    <div className={`${coverImageStyle.coverImageContainer}`}>
      <div className={`${coverImageStyle.sliderContainer}`}>
        <Carousel autoPlay={true} transitionTime={1} infiniteLoop={true}>
          {/* {coverPhotos.map(e => */}
          {props?.coverPhotos.map((e) => (
            <Carousel.Item key={e.id}>
              <div className={`${coverImageStyle.imageDiv}`}>
                <img
                  className={`${coverImageStyle.image}`}
                  src={config.baseURL + e.photo}
                  alt=""
                />
              </div>
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
    </div>
  );
};
export default CoverImage;
