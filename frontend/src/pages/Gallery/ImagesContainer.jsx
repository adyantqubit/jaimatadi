/**
 * Created by - Ashish Dewangan on 13-01-2024
 * Reason - To have a container to hold images
 */
import { useEffect, useState } from "react";

import imagesContainerStyle from "./ImagesContainer.module.css";
import config from "../../Api/config";
import { saveAs } from "file-saver";
import { IoMdDownload } from "react-icons/io";
import { MdDownloadForOffline } from "react-icons/md";

const ImagesContainer = (props) => {
  const [images, SetImages] = useState([]);

  const downloadImage = (url) => {
    saveAs(url, "image.jpg");
  };

  return (
    <div>
      <hr className={`${imagesContainerStyle.horizontalLine}`} />
      <div
        className={`${imagesContainerStyle.subTitle} ${imagesContainerStyle.extraBottomMargin}`}
      >
        {"फोटो"}
      </div>
      <div className={`${imagesContainerStyle.imagesContainer}`}>
        {props?.images.map((imageData, index) => {
          return imageData?.image?.length > 0 ? (
            <div>
              <img
                key={index}
                src={config.baseURL + imageData?.image}
                className={`${imagesContainerStyle.image}`}
              />
              {/* Added by - Ashish Dewangan on 14-01-2024
              Reason - Added download icon */}
              <IoMdDownload
                className={`${imagesContainerStyle.downloadIcon}`}
                onClick={(e) => {
                  downloadImage(config.baseURL + imageData?.image);
                }}
              />
              {/* <MdDownloadForOffline className={`${imagesContainerStyle.downloadIcon}`} style={{}} onClick={e=>{downloadImage(config.baseURL + imageData?.image)}}/> */}
              {/* End of code addition by - Ashish Dewangan on 14-01-2024
              Reason - Added download icon */}
            </div>
          ) : null;
        })}
      </div>
    </div>
  );
};

export default ImagesContainer;
