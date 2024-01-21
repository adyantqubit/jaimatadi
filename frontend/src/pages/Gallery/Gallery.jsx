/**
 * Created by - Ashish Dewangan on 13-01-2024
 * Reason - To have gallery page
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi, getGalleryContentsApi } from "../../Api/services";
import galleryStyle from "./Gallery.module.css";
import ImagesContainer from "./ImagesContainer";
import LiveVideoContainer from "./LiveVideoContainer";
import Constants from "../../constants/Constants";
import VideosContainer from "./VideosContainer";
import notificationObject from "../../components/Widgets/Notification/Notification";

const Gallery = () => {
  const [images, setImages] = useState([]);
  const [videos, setVideos] = useState([]);
  const [liveVideo, setLiveVideo] = useState(null);

  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    getGalleryData();
  }, []);

  const getGalleryData = async () => {
    /**
     * Modified by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */
    // const response = await getAllDetailsApi();
    const response = await getGalleryContentsApi();
    /**
     * End of modification by - Ashish Dewangan on 20-01-2024
     * Reason - Called relevant api for this page rather than calling api that gets details of other pages also
     */

    if (
      response?.gallery_images != null &&
      response?.gallery_images?.length > 0
    ) {
      setImages(response?.gallery_images);
    }
    if (
      response?.gallery_videos != null &&
      response?.gallery_videos?.length > 0
    ) {
      setVideos(response?.gallery_videos);
    }
    if (response?.live_video != null) {
      setLiveVideo(response?.live_video);
    }
  };
  return (
    <div className={`${galleryStyle.pageContainer}`}>
      {" "}
      <div className={`${galleryStyle.title}`}>
        {Constants.galleryTitleText}
      </div>
      <div className={`${galleryStyle.content}`}>
        {images.length > 0 || videos.length > 0 || liveVideo != null ? (
          <div>
            {images.length > 0 && <ImagesContainer images={images} />}
            {liveVideo != null && <LiveVideoContainer liveVideo={liveVideo} />}
            {videos.length > 0 && <VideosContainer videos={videos} />}
          </div>
        ) : (
          <div className={`${galleryStyle.noContentFoundText}`}>
            {Constants.dataNotFoundText}
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;
