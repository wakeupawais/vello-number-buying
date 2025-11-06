import { homeStyles as styles } from "../constants/style";
import PageWrapper from "@/components/PageWrapper";
import { ReactEventHandler, useContext, useEffect, useState } from "react";
import Button from "@/components/Button";
import { showSuccessToast, showWarningToast } from "../utils/utilityFunctions";
import Link from "next/link";
import Container from "@/components/Container";
import { UserAuthContext } from "@/context/UserAuthContext";
import { useRouter } from "next/router";
import { LOGIN_PAGE } from "@/constants/pageUrls";
import useAuthenticated from "@/hooks/useAuthenticated";

export default function Home() {
  
  const [count, setCount] = useState("");
  const [areaCode, setAreaCode] = useState("");
  const [numbersRes, setNumbersRes] = useState([]);
  const [loading, setLoading] = useState(false);

  useAuthenticated()

  const onCountChange = (e: any) => {
    e.preventDefault();
    setCount(e.target.value);
  };

  const onAreaCodeChange = (e: any) => {
    e.preventDefault();
    setAreaCode(e.target.value);
  };

  const buyNumbers = async () => {
    setLoading(true);

    let url = count
      ? `/api/dial?count=${count}&areaCode=${areaCode}`
      : `/api/dial`;

    await fetch(url)
      .then((res) => res.json())
      .then((data) => {
        console.log(`Response Front: ${JSON.stringify(data)}`);
        setNumbersRes(data["numbersList"]);
        if (data["numbersList"].length > 0 && count && areaCode) {
          showSuccessToast("Numbers Bought Successfully");
        } else {
          showWarningToast(data["result"]);
        }

        setLoading(false);
        setCount("");
        setAreaCode("");
      });
  };

  const copyNumbers = () => {
    const nums = numbersRes.toString();
    // navigator.clipboard.writeText(nums.substring(1, nums.length - 1));
    navigator.clipboard.writeText(nums);
    showSuccessToast("Numbers copied to clipboard!");
  };

  return (
    <PageWrapper title="Dial Buy App">
      <Container>
        <div className="md:p-10 flex justify-center items-center min-h-[100svh]">
          <div className={styles.home__wrapper}>
            <div className="text-white  flex flex-col gap-4">
              {/* <h1 className="text-2xl leading-tight">
                Hello Dialers, You can Buy numbers in bulk here
              </h1> */}

              {/* <Link href="/numbers">
                <h2 className="text-primary text-lg underline">
                  To check active numbers, click here
                </h2>
              </Link> */}
            </div>

            <div className="flex flex-col gap-5 md:flex-row">
              <div className="flex flex-col gap-2">
                <p className="text-white">Quantity</p>
                <input
                  type="text"
                  name="count"
                  id=""
                  onChange={onCountChange}
                  value={count}
                  className="p-2 outline-none border bg-black text-white rounded-md focus:bg-white focus:text-black transition"
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="whitespace-nowrap text-white">Area code</p>

                <input
                  type="text"
                  name="areaCode"
                  id=""
                  onChange={onAreaCodeChange}
                  value={areaCode}
                  className="p-2 outline-none border bg-black text-white rounded-md focus:bg-white focus:text-black transition"
                />
              </div>
            </div>

            <div className="flex justify-cente items-start pt-3">
              <Button
                title="Buy"
                onClick={buyNumbers}
                isLoading={loading}
                className="py-2 px-2 md:py-2 rounded-lg w-[160px] bg-primary border border-primary text-white hover:bg-black hover:text-white transition"
              />
            </div>

            <div className="flex flex-col gap-2 pt-2">
              <Link href="/numbers">
                <h2 className="text-primary text-lg underline text-center">
                  Active Numbers
                </h2>
              </Link>
              <Link href="/delete-numbers">
                <h2 className="text-red-400 text-lg underline text-center">
                  Delete Numbers
                </h2>
              </Link>
            </div>

            <div className="flex flex-col justify-center items-center">
              {numbersRes.map((n, ind) => {
                return (
                  <div
                    key={ind}
                    className="flex flex-col justify-center items-center w-[50%]"
                  >
                    {ind === 0 ? (
                      <Button
                        title="Copy To Clipboard"
                        onClick={copyNumbers}
                        className="p-2 m-4 md:py-2 rounded-lg w-[160px] bg-aqua text-white"
                      />
                    ) : (
                      <span></span>
                    )}
                    <p className="text-white whitespace-nowrap">{n}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </Container>
    </PageWrapper>
  );
}
