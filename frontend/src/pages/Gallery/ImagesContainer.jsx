/**
 * Created by - Ashish Dewangan on 13-01-2024
 * Reason - To have a container to hold images
 */
import { useEffect, useState } from "react";

import imagesContainerStyle from "./ImagesContainer.module.css";
import config from "../../Api/config";

const ImagesContainer = (props) => {
  const [images, SetImages] = useState([]);

  return (
    <div>
      <hr className={`${imagesContainerStyle.horizontalLine}`} />
      <div className={`${imagesContainerStyle.subTitle}`}>{"फोटो"}</div>
      <div className={`${imagesContainerStyle.imagesContainer}`}>
        {props?.images.map((imageData, index) => {
          return (
            <img
              key={index}
              src={config.baseURL + imageData?.image}
              className={`${imagesContainerStyle.image}`}
            />
          );
        })}
      </div>
    </div>
  );
};

export default ImagesContainer;
