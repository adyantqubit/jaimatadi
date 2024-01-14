import API from "./api";

/**
 * Added by - Ashlekh on 11-01-2024
 * Reason - To get all combined data from all tables
 */
export const getAllDetailsApi = async () => {
  const response = await API.get(`/get_all_details/`, {
    headers: {
      "Content-Type": "application/json",
    },
  }).catch((err) => console.log(err));
  return response ? response.data : {};
};
/**
 * End of code addition by - Ashlekh on 11-01-2024
 * Reason - To get all combined data from all tables
 */
