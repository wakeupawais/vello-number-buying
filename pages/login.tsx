import { homeStyles as styles } from "../constants/style";
import PageWrapper from "@/components/PageWrapper";
import { useContext, useState } from "react";
import Button from "@/components/Button";
import Container from "@/components/Container";
import axios from "axios";
import { LOGIN_USER_URL } from "@/constants/apiUrls";
import { toast } from "react-toastify";
import { INCORRECT_LOGIN_CREDENTIALS, LOGIN_SUCCESS_MSG, USERNAME_OR_PASSOWRD_REQUIRED } from "@/constants/responseMessages";
import { toastConfig } from "@/config/toastConfig";
import { UserAuthContext } from "@/context/UserAuthContext";
import { useRouter } from "next/router";
import { HOME_PAGE } from "@/constants/pageUrls";
import { IS_AUTHENTICATED } from "@/constants/localStorageFieldNames";

export default function Login() {

  const {push} = useRouter()

  const { setIsAuthenticated } = useContext(UserAuthContext);
  
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const loginUser = async () => {

    setLoading(true)
    
    const body = {
      username,
      password
    }

    if(!username.trim() || !password.trim()) {
      
      toast.error(USERNAME_OR_PASSOWRD_REQUIRED, toastConfig)
      
      setLoading(false)

    } else {

      try {
  
        setLoading(false)
        
        const res = await axios.post(LOGIN_USER_URL, body)
  
        setIsAuthenticated(true)
        
        toast.success(LOGIN_SUCCESS_MSG, toastConfig)

        localStorage.setItem(IS_AUTHENTICATED, "true")

        push(HOME_PAGE)
  
      } catch (e) {
        
        toast.error(INCORRECT_LOGIN_CREDENTIALS, toastConfig)
        
        setLoading(false)
      }
    }

  }
  
  return (
    <PageWrapper title="Dial Buy App">
      <Container>
        <div className="md:p-10 flex justify-center items-center min-h-[100svh]">
          <div className={styles.home__wrapper}>
            <div className="flex flex-col gap-5 md:flex-row">
              <div className="flex flex-col gap-2">
                <p className="text-white">Username</p>
                <input
                  type="text"
                  id=""
                  onChange={(e) => setUsername(e.target.value)}
                  value={username}
                  className="p-2 outline-none border bg-black text-white rounded-md focus:border-primary transition"
                />
              </div>
              <div className="flex flex-col gap-2">
                <p className="whitespace-nowrap text-white">Password</p>

                <input
                  type="password"
                  id=""
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  className="p-2 outline-none border bg-black text-white rounded-md focus:border-primary transition"
                />
              </div>
            </div>

            <div className="flex justify-cente items-start pt-3">
              <Button
                title="Login"
                onClick={loginUser}
                isLoading={loading}
                className="py-2 px-2 md:py-2 rounded-lg w-[160px] bg-primary border border-primary text-white hover:bg-black hover:text-white transition"
              />
            </div>

          </div>
        </div>
      </Container>
    </PageWrapper>
  );
}
