import "../styles/globals.scss";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

import type { AppProps } from "next/app";
import UserAuthContextProvider from "@/context/UserAuthContext";

const AppProvider = ({ children }: any) => {
  return children;
};
//
// pass above toast container as prop before components
export default function App({ Component, pageProps }: AppProps) {
        
  return (
    <UserAuthContextProvider>
      <ToastContainer />
      <Component {...pageProps} />;
    </UserAuthContextProvider>

  ) 
}
