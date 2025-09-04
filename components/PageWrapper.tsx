import { AnimatePresence } from "framer-motion";
import Head from "next/head";
import React, { ReactNode } from "react";
import { ToastContainer } from "react-toastify";

type PageWrapperProps = {
  children: ReactNode;
  headerProps?: ReactNode;
  title?: string;
};

const PageWrapper = ({ children, headerProps, title }: PageWrapperProps) => {
  return (
    <>
      <Head>
        {title && <title>{title}</title>}
        {headerProps}
      </Head>
      <ToastContainer />
      {children}
    </>
  );
};

export default PageWrapper;
