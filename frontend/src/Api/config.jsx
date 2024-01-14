/**
 * Created by - Ashlekh on 10-01-2024
 * 
 */

const baseURL = "http://192.168.1.36:8000";

const config = {
  baseURL : baseURL,
  apiBaseURL: `${baseURL}/api`,
  staticBaseURL: `${baseURL}/static/`,
  apiTimeout: 500000,
};

export default config;
