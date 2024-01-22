/**
 * Created by - Ashish Dewangan on 13-01-2024
 * Reason - To have container for holding live video
 */
import { useEffect, useState } from "react";
import ReactPlayer from "react-player";

import liveVideoContainerStyle from "./LiveVideoContainer.module.css";

const LiveVideoContainer = (props) => {
  const [videoWidth, setVideoWidth] = useState(500);
  const [videoHeight, setVideoHeight] = useState(290);

  /**
   * Added by - Ashish Dewangan on 22-01-2024
   * Reason - To set height of in responsive
   */
  useEffect(() => {
    if (window.innerWidth < 720) {
      setVideoHeight(200);
    } else {
      setVideoHeight(290);
    }
  }, [window.innerWidth]);
  /**
   * End of code addition by - Ashish Dewangan on 22-01-2024
   * Reason - To set height of in responsive
   */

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
          /**
           * Modified by - Ashish Dewangan on 22-01-2024
           * Reason - To adjust size of video according to responsive
           */
          // width={500}
          // height={290}
          width={videoWidth}
          height={videoHeight}
          /**
           * End of code modification by - Ashish Dewangan on 22-01-2024
           * Reason - To adjust size of video according to responsive
           */
        />
      </div>
    </div>
  );
};

export default LiveVideoContainer;
