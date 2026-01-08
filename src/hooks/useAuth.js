import { useContext } from "react";
import { AuthContext } from "../auth/AuthContent";


const useAuth = () => useContext(AuthContext);
export default useAuth;