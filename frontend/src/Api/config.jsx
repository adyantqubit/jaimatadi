/**
 * Created by - Ashlekh on 10-01-2024
 * 
 */

const baseURL = "http://192.168.191.45:8000";

const config = {
  baseURL : baseURL,
  apiBaseURL: `${baseURL}/api`,
  staticBaseURL: `${baseURL}/static/`,
  apiTimeout: 500000,
  // Addition by Om Shrivastava on 11-03-24
  // Reason : Need to add the razorpay key id 
  RAZORPAY_KEY_ID : "rzp_test_FU5SNWRBelrZDX"
  // End of addition by Om Shrivastava on 11-03-24
  // Reason : Need to add the razorpay key id 
  // Added by - Ashlekh on 30-09-2024
  // Reason - To add cashfree environment
  CASHFREE_ENVIRONMENT : "sandbox",
  // End of code - Ashlekh on 30-09-2024
  // Reason - To add cashfree environment
};

export default config;
