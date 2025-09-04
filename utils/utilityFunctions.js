import { Flip, toast } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';


export const showWarningToast = (text, rest) => {
  toast.warn(text, {
    position: "top-center",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Flip,
    ...rest,
  });
}

export const showSuccessToast = (text, rest) => {
  toast.success(text, {
    position: "top-center",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Flip,
    ...rest,
  });
}

export const showErrorToast = (text, rest) => {
  toast.error(text, {
    position: "top-center",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Flip,
    ...rest,
  });
}

export const showInfoToast = (text, rest) => {
  toast.info(text, {
    position: "top-center",
    autoClose: 2000,
    hideProgressBar: false,
    closeOnClick: true,
    pauseOnHover: true,
    draggable: true,
    progress: undefined,
    theme: "colored",
    transition: Flip,
    ...rest,
  });
}


export const getDaysPassed = (timeInSeconds) => {
  // var dateFuture = new Date(new Date().getFullYear() + 1, 0, 1);
  var dateNow = new Date() / 1000; // in ms

  var seconds = Math.floor((dateNow - timeInSeconds));
  var minutes = Math.floor(seconds / 60);
  var hours = Math.floor(minutes / 60);
  var days = Math.floor(hours / 24);

  hours = hours - (days * 24);
  minutes = minutes - (days * 24 * 60) - (hours * 60);
  seconds = seconds - (days * 24 * 60 * 60) - (hours * 60 * 60) - (minutes * 60);

  return days;
}