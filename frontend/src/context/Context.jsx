/**
 * Created by - Ashlekh on 11-02-2024
 * Reason - For storing
 */
import { useState, useEffect } from "react";
import { createContext } from "react";
import { useLocation } from "react-router-dom";

export const GlobalContext = createContext();

export default function Context(props) {
  const location = useLocation();
  var [globalJyotReceiptList, setGlobalJyotReceiptList] = useState([]);
  // Added by - Ashlekh on 14-02-2024
  // Reason - For storing currentRoute in context
  const [globalCurrentRoute, setGlobalCurrentRoute] = useState("");
  const [
    globalJyotReceiptHistoryMobileNumber,
    setGlobalJyotReceiptHistoryMobileNumber,
  ] = useState("");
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

  useEffect(() => {
    
  }, []);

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
        }}
      >
        {props.children}
      </GlobalContext.Provider>
    </>
  );
}
