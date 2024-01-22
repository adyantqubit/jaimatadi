/**
 * Added by - Ashish Dewangan on 19-01-2024
 * Reason - Added configuration for notification
 */
import { Notyf } from "notyf";
import "notyf/notyf.min.css";

const notificationObject = new Notyf({
  duration: 5000,
  position: {
    x: "right",
    y: "top",
  },
  types: [
    {
      type: "success",
      // background: '#68de7c',
    },
  ],
});

export default notificationObject;
