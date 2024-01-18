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


const GodsPhotoContainer = (props) => {

    const [godDetails, setGodDetails] = useState([]);

    useEffect(() => {
        getDetails();
    }, []);

    const getDetails = async() =>{
        const response = await getAllDetailsApi();
        console.log("response@GodsPhotoContainer", response);
        if(response != null) {
            setGodDetails(response?.details_of_gods);
        }
    }

    return(
        <div className={`${godsPhotoContainerStyle.godsPhotoContainer}`}>
            {godDetails?.map((god, index) => (
              <div key={index} 
              
              // style={{border:'2px solid black',cursor:'pointer'}} 
             
              className={`${godsPhotoContainerStyle.godsPhotoSubContainer}`}>
                <Link to={`/about_god`} state={god.id}>
                <img  className={`${godsPhotoContainerStyle.godImage}`} src={`${config.baseURL}${god.image}`} alt="" />
                </Link>
                <br />
                <p className={`${godsPhotoContainerStyle.textName}`}>{god.name}</p>
              </div>
            ))}
            <hr />
          </div>
    );
};

export default GodsPhotoContainer;