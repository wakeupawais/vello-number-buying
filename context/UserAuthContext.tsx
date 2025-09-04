import { createContext, ReactNode, useState, Dispatch, SetStateAction } from "react";

type UserAuthContextProps = {
  isAuthenticated: boolean,
  setIsAuthenticated: Dispatch<SetStateAction<boolean>>,
}

const initalValue: UserAuthContextProps = {
  isAuthenticated: false,
  setIsAuthenticated: () => {},
}

export const UserAuthContext = createContext<UserAuthContextProps>(initalValue);

function UserAuthContextProvider ({ children }: { children: ReactNode }) {

  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);

  return (
    <UserAuthContext.Provider
      value={{
        isAuthenticated,
        setIsAuthenticated,
      }}
    >
      {children}
    </UserAuthContext.Provider>
  )
}

export default UserAuthContextProvider;