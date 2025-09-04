/* eslint-disable react-hooks/exhaustive-deps */
import PageWrapper from "@/components/PageWrapper";
import React, { useContext, useEffect, useState } from "react";
import { numbersStyle as styles } from "../constants/style";
import Section1 from "@/components/numberPage/Section1";
import Section2 from "@/components/numberPage/Section2";
import { UserAuthContext } from "@/context/UserAuthContext";
import { useRouter } from "next/router";
import { LOGIN_PAGE } from "@/constants/pageUrls";
import useAuthenticated from "@/hooks/useAuthenticated";

export default function Numbers() {

  useAuthenticated()

  return (
    <PageWrapper title="Dialer numbers">
      <div className={styles.numbers__wrapper}>
        <div className="grid justify-self-center justify-items-center grid-cols-1 ">
          <div className="flex flex-col text-white text-center">
            <Section2 />
          </div>
        </div>
      </div>
    </PageWrapper>
  );
}


