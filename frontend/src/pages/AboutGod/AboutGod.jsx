/**
 * Created by - Ashish Dewangan on 12-01-2024
 * Reason - To have about gods page
 */
import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import aboutGodStyle from "./AboutGod.module.css";
import parse from "html-react-parser";
import config from "../../Api/config";
import { useLocation } from "react-router-dom";
import notificationObject from "../../components/Widgets/Notification/Notification";

const AboutGod = (props) => {
  const [detailId, setDetailId] = useState("");
  const [detailsOfGod, setDetailsOfGod] = useState({});
  var state=useLocation();


  useEffect(() => {
    notificationObject.dismissAll();
    window.scrollTo(0, 0);
    // setDetailId(props?.id);
    setDetailId(state.state);


  }, []);

  useEffect(() => {
    if (detailId != "") {
      getDetailsOfGod();
    }
  }, [detailId]);

  const getDetailsOfGod = async () => {
    const response = await getAllDetailsApi();

    if (response?.website_contents != null) {
      var detailList = [];
      detailList = response?.details_of_gods;
      if (detailList.length > 0) {
        setDetailsOfGod(
          detailList.filter((e) => {
            // return e.id == 2;
            return e.id == detailId;
          })[0]
        );
      }
    }
  };
  return (
    <div className={`${aboutGodStyle.pageContainer}`}>
      {" "}
      <div className={`${aboutGodStyle.title}`}>{detailsOfGod?.name} </div>
      <div className={`${aboutGodStyle.content}`}>
        <div className={`${aboutGodStyle.detailsContainer}`}>
          <div className={`${aboutGodStyle.imageSection}`}>
            {detailsOfGod?.image != null && detailsOfGod?.image?.length > 0 && (
              <img
                className={`${aboutGodStyle.image}`}
                src={config.baseURL + detailsOfGod?.image}
              />
            )}
          </div>
          <div className={`${aboutGodStyle.descriptionSection}`}>
            {parse(
              detailsOfGod?.description?.length > 0
                ? detailsOfGod?.description
                : ""
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AboutGod;
