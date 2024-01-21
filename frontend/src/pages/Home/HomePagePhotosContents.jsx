/**
 * Created by - Ashlekh on 18-01-2024
 * Reason - To import Home page photo
 */

import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import homePagePhotosContentsStyle from "./homePagePhotosContents.module.css";
import parse from "html-react-parser";
import config from "../../Api/config";
import Carousel from "react-bootstrap/Carousel";
import "../../../node_modules/bootstrap/dist/css/bootstrap.css";
import "react-responsive-carousel/lib/styles/carousel.min.css";
import Constants from "../../constants/Constants";

const HomePagePhotosContents = (props) => {
  const [homePagePhotos, setHomePagePhotos] = useState([]);
  const [homeContent, setHomeContent] = useState("");

  useEffect(() => {
    window.scrollTo(0, 0);
    // getDetails();
  }, []);

  // const getDetails = async () => {
  //   const response = await getAllDetailsApi();
  //   console.log("responseee", response);
  //   if(response != null) {
  //       setHomePagePhotos(response?.home_page_photos);
  //       setHomeContent(response?.website_contents?.home_content);
  //   }
  // }
  return (
    <div className={`${homePagePhotosContentsStyle.photoAndContentContainer}`}>
      <div className={`${homePagePhotosContentsStyle.sliderContent}`}>
        <Carousel autoPlay={true} transitionTime={1} infiniteLoop={true}>
          {/* {homePagePhotos.map(photo => ( */}
          {props?.homePagePhotos.map((photo) => (
            <Carousel.Item key={photo.id}>
              <img src={config.baseURL + photo.photo} alt="" />
            </Carousel.Item>
          ))}
        </Carousel>
      </div>
      {/* <div className={`${homePagePhotosContentsStyle.contentContainer}`}>
              {parse(
                homeContent != null && homeContent.length > 0
                  ? homeContent
                  : ""
              )}
              {(homeContent == null || homeContent.length == 0) && (
                <div className={`${homePagePhotosContentsStyle.noContentFoundText}`}>
                  {Constants.dataNotFoundText}
                </div>
              )}
            </div> */}
      <div className={`${homePagePhotosContentsStyle.contentContainer}`}>
        {parse(
          props?.homeContent != null && props?.homeContent.length > 0
            ? props.homeContent
            : ""
        )}
        {(props?.homeContent == null || props?.homeContent.length == 0) && (
          <div className={`${homePagePhotosContentsStyle.noContentFoundText}`}>
            {Constants.dataNotFoundText}
          </div>
        )}
      </div>
    </div>
  );
};

export default HomePagePhotosContents;
