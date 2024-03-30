/**
 * Created by - Ashlekh on 11-02-2024
 * Reason - For storing
 */
import { useState, useEffect } from "react";
import { createContext } from "react";
import { useLocation } from "react-router-dom";
import { getAllDetailsApi } from "../Api/services";

export const GlobalContext = createContext();

export default function Context(props) {
  const location = useLocation();
  var [globalJyotReceiptList, setGlobalJyotReceiptList] = useState([]);
  // Added by - Ashlekh on 14-02-2024
  // Reason - For storing currentRoute in context
  const [globalCurrentRoute, setGlobalCurrentRoute] = useState("");
  const [globalJyotReceiptHistoryMobileNumber, setGlobalJyotReceiptHistoryMobileNumber] = useState("");
  // End of code - Ashlekh on 14-02-2024
  // Reason - For storing currentRoute in context
  
  // Added by - Ashlekh on 29-03-2024
  // Reason - For storing donation receipt history list & mobile number
  var [globalDonationReceiptList, setGlobalDonationReceiptList] = useState([]);
  var [
    globalDonationReceiptHistoryMobileNumber,
    setGlobalDonationReceiptHistoryMobileNumber,
  ] = useState("");
  // End of code - Ashlekh on 29-03-2024
  // Reason - For storing donation receipt history list & mobile number

  
  // Addition by Om Shrivastava on 30-03-24
  // Reason : Need to set logo in from backend
  const [logo, setLogo] = useState("");
  
  useEffect(() => {
    getHeaderLogo();
  },[]);

  const getHeaderLogo = async () => {
    const response = await getAllDetailsApi();
    if (response?.website_contents.header_logo != null) {
      setLogo(response?.website_contents?.header_logo);
    }
  };
 // End of addition by Om Shrivastava on 30-03-24
// Reason : Need to set logo in usestate

  return (
    <>
      <GlobalContext.Provider
        value={{
          globalJyotReceiptList,
          setGlobalJyotReceiptList,
          location,
          // Added by - Ashlekh on 14-02-2024
          // Reason - To make globalCurrentRoute setGlobalCurrentRoute globalJyotReceiptHistoryMobileNumber setGlobalJyotReceiptHistoryMobileNumber available to other components
          globalCurrentRoute,
          setGlobalCurrentRoute,
          globalJyotReceiptHistoryMobileNumber,
          setGlobalJyotReceiptHistoryMobileNumber,
          // End of code - Ashlekh on 14-02-2024
          // Reason - To make globalCurrentRoute setGlobalCurrentRoute globalJyotReceiptHistoryMobileNumber setGlobalJyotReceiptHistoryMobileNumber available to other components
          
          // Added by - Ashlekh on 29-03-2024
          // Reason - To make globalDonationReceiptList, setGlobalDonationReceiptList, globalDonationReceiptHistoyrMobileNumber, setGlobalDonationReceiptHistoryMobileNumber available to other components
          globalDonationReceiptList,
          setGlobalDonationReceiptList,
          globalDonationReceiptHistoryMobileNumber,
          setGlobalDonationReceiptHistoryMobileNumber,
          // End of code - Ashlekh on 29-03-2024
          // Reason - To make globalDonationReceiptList, setGlobalDonationReceiptList, globalDonationReceiptHistoyrMobileNumber, setGlobalDonationReceiptHistoryMobileNumber available to other components
          
          // Addition by Om Shrivastava on 30-03-24
          // Reason : Set the logo in context 
          logo, setLogo
          // End of Addition by Om Shrivastava on 30-03-24
          // Reason : Set the logo in context 
        }}
      >
        {props.children}
      </GlobalContext.Provider>
    </>
  );
}
