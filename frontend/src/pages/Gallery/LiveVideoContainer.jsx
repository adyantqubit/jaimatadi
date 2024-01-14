/**
 * Created by - Ashish Dewangan on 13-01-2024
 * Reason - To have container for holding live video
 */
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";

import liveVideoContainerStyle from "./LiveVideoContainer.module.css";

const LiveVideoContainer = (props) => {
  return (
    <div>
      <hr className={`${liveVideoContainerStyle.horizontalLine}`} />
      <div className={`${liveVideoContainerStyle.subTitle}`}>
        {"लाइव वीडियो"}
      </div>
      <div className={`${liveVideoContainerStyle.liveVideoContainer}`}>
        <ReactPlayer
          className={`${liveVideoContainerStyle.video}`}
          url={props?.liveVideo?.video}
          controls={true}
          width={500}
          height={290}
        />
      </div>
    </div>
  );
};

export default LiveVideoContainer;
