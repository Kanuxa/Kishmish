import { createContext, useContext } from "react";

export const UserContext = createContext({
  userData: null,
  loading: true,
  reloadUser: () => {},
  updateUser: () => {},
});

export const useUser = () => useContext(UserContext);
