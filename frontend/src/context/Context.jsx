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

  useEffect(() => {
    
  },[]);

  return (
    <>
      <GlobalContext.Provider
        value={{
          globalJyotReceiptList,
          setGlobalJyotReceiptList,
          location,
        }}
      >
        {props.children}
      </GlobalContext.Provider>
    </>
  );
}
