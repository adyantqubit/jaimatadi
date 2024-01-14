/**
 * Created by - Ashish Dewangan on 13-01-2024
 * Reason - To have container to hold videos
 */

import Carousel from "react-grid-carousel";

import ReactPlayer from "react-player";

import videosContainerStyle from "./VideosContainer.module.css";

const VideosContainer = (props) => {
  return (
    <div>
      <hr className={`${videosContainerStyle.horizontalLine}`} />
      <div className={`${videosContainerStyle.subTitle}`}>{"वीडियो"}</div>
      <div className={`${videosContainerStyle.videosContainer}`}>
        <Carousel cols={4} rows={1} gap={0} showDots={true} autoplay={true}>
          {props?.videos.map((videoData, index) => {
            return (
              <Carousel.Item key={index}>
                <ReactPlayer
                  className={`${videosContainerStyle.video}`}
                  url={videoData?.video}
                  controls={true}
                  width={290}
                  height={200}
                  style={{ margin: "15px" }}
                />
              </Carousel.Item>
            );
          })}
        </Carousel>
      </div>
    </div>
  );
};

export default VideosContainer;
