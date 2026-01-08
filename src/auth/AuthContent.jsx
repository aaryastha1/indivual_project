import { createContext, useState, useEffect } from "react";


export const AuthContext = createContext();


export const AuthProvider = ({ children }) => {
const [user, setUser] = useState(null);
const [token, setToken] = useState(localStorage.getItem("token") || "");


useEffect(() => {
if (token) {
const storedUser = JSON.parse(localStorage.getItem("user"));
setUser(storedUser);
}
}, [token]);


const login = (userData, jwt) => {
setUser(userData);
setToken(jwt);
localStorage.setItem("token", jwt);
localStorage.setItem("user", JSON.stringify(userData));
};


const logout = () => {
setUser(null);
setToken("");
localStorage.clear();
};


return (
<AuthContext.Provider value={{ user, token, login, logout }}>
{children}
</AuthContext.Provider>
);
};