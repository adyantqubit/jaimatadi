import "./App.css";
import { Route, Routes } from "react-router-dom";
import JyotReport from "./Home/JyotReport";
import { useState } from "react";
import DonationReport from "./Home/DonationReport";

var Message=0;

function App() {
  const [isSuccessfull,setSuccessfull]=useState(false)

  const [notificationType,setNotification]=useState("success")
  const [notificationText,setNotificationText]=useState("SuccessFully")

  Message= (text,type)=> {
    setNotificationText(text)
    setNotification(type)
    setSuccessfull(true)
    setTimeout(()=>{setSuccessfull(false)},3000)
  }

  return (
    
    <div>
      {/* <Header /> */}
      <Routes>
        <Route path="/jyot_report" element={<JyotReport />} />
        <Route path="/donation_report" element={<DonationReport />} />

      </Routes>
      {/* <Footer /> */}
    </div>
    
  );
}

export default App;

export { Message}

