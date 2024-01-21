/**
 * Created by - Ashlekh on 18-01-2024
 * Reason - To have mandir members section
 */

import { useEffect, useState } from "react";
import { getAllDetailsApi } from "../../Api/services";

import mandirMembersStyle from "./mandirMembers.module.css";
import parse from "html-react-parser";
import config from "../../Api/config";

// import Carousel from 'react-bootstrap/Carousel';
// import "../../../node_modules/bootstrap/dist/css/bootstrap.css"
// import "react-responsive-carousel/lib/styles/carousel.min.css";
import Carousel from "react-grid-carousel";

import Constants from "../../constants/Constants";

const MandirMembers = (props) => {
    // console.log("props@mandirMembers", props);
    useEffect(() => {

    }, []);
    return (
        <div className={`${mandirMembersStyle.mandirMembersContainer}`}>
            <Carousel cols={4} rows={1} gap={50} >
                {props?.mandirMemberDetails.map((mandirMember, index) => (
                    // <div key={index} className={`${mandirMembersStyle.mandirMembersSubContainer}`}>
                    //     <img className={`${mandirMembersStyle.memberImage}`}
                    //         src={`${config.baseURL}${mandirMember.image}`} alt="" />
                    //     <p className={`${mandirMembersStyle.memberName}`}>{mandirMember.name}</p>
                    //     <p className={`${mandirMembersStyle.memberDesignation}`}>{mandirMember.description}</p>
                    // </div>
                    <Carousel.Item key={index} >
                        <div className={`${mandirMembersStyle.mandirMembersSubContainer}`}>
                            <img
                                className={`${mandirMembersStyle.memberImage}`}
                                src={`${config.baseURL}${mandirMember.image}`}
                                alt=""
                            />
                            <p className={`${mandirMembersStyle.memberName}`}>{mandirMember.name}</p>
                            <p className={`${mandirMembersStyle.memberDesignation}`}>
                                {mandirMember.description}
                            </p>
                        </div>
                    </Carousel.Item>
                ))}
            </Carousel>
        </div>
    );
};

export default MandirMembers;