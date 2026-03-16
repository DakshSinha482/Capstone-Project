import { useState } from "react";
import { createContext, useContext } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem("token"));
    const [role, setRole] = useState(localStorage.getItem("role"));


    const login = (jwtToken) => {
        const decoded = jwtDecode(jwtToken);
        const userRole = decoded.role;
        localStorage.setItem("token", jwtToken);
        localStorage.setItem("role", userRole);
        setToken(jwtToken);
        setRole(userRole);
    };

    const logout = () => {
        localStorage.removeItem("token");
        localStorage.removeItem("role");
        setToken(null);
        setRole(null);
    }
    return (
        <AuthContext.Provider value={{ token, role, login, logout }}>
            {children}
        </AuthContext.Provider>
    );
};
export const useAuth = () => {
    return useContext(AuthContext);
}