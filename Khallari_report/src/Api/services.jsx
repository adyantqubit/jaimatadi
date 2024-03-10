// Created by Om Shrivastava on 01-03-24
import API from "./api";

/**
 * Added by - Om Shrivastava on 01-03-24
 * Reason - To get all Jyot details
 */
export const getAllJyotDetailsApi = async () => {
  const response = await API.get(`/get_jyot/`, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};
/**
 * End of code addition by - Om Shrivastava on 01-03-24
 * Reason - To get all To get all Jyot details
 */

/**
 * Added by - Om Shrivastava on 01-03-24
 * Reason - To get details of the jyot request, according to their selected jyot  
 */
export const getDetailsOfSelectedJyot = async (jyotId) => {
  const response = await API.get(`/get_filtered_jyot_details/${jyotId}`, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};
/**
 * End of code addition by - Om Shrivastava on 01-03-24
 * Reason - To get details of the jyot request, according to their selected jyot  
 */

/**
 * Added by - Om Shrivastava on 01-03-24
 * Reason - To get details of filtered data 
 */
export const JyotFilterQueryAPI = async ( query) => {
  const response = await API.post(`/post_filtered_jyot_details/`, query, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};
/**
 * End of code addition by - Om Shrivastava on 01-03-24
 * Reason - To get details of filtered data 
 */
// Addition by Om Shrivastava on 08-03-24
// Reason : Need to get all donation type data

export const getAllDonationTypeDetailsApi = async () => {
  const response = await API.get(`/get_donation_type_details/`, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};

export const donationFilterQueryAPI = async ( query) => {
  const response = await API.post(`/post_filtered_donation_details/`, query, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};