import React, { createContext, useState, useEffect } from "react";
import {jwtDecode} from "jwt-decode";
import { baseUrl } from "../utils/constants";
interface AuthContextProps {
  authToken: string | null;
  login: (phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  isAuthenticated: boolean;
  loading: boolean;
  role:"admin"|"editor"|"employee"|"";
  isAdmin:boolean|null;
}

export const AuthContext = createContext<AuthContextProps>({
  authToken: null,
  login: async () => false,
  logout: () => {},
  isAuthenticated: false,
  loading: true,
  role: "",
  isAdmin:null
});

export const AuthProvider = ({ children }: { children: React.JSX.Element }) => {
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const role = "editor";
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) {
      setAuthToken(token);
    }
    setLoading(false);
  }, []);

  const login = async (phone: string, password: string): Promise<boolean> => {
    setLoading(true); 
    try {
        const response = await fetch(`${baseUrl}/user/login`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ phone, password }),
        });
        if (!response.ok) {
            const errorData = await response.json();
            console.error("Login failed:", errorData.message);
            return false; 
        }
        const data = await response.json();
        if(data.token === "employee"){
          return false;}
        setAuthToken(data.token);
        localStorage.setItem("token", data.token);
        return true; 
    } catch (error) {
        console.error("Error logging in:", error);
        return false; 
    } finally {
        setLoading(false); 
    }
};

  const logout = () => {
    setAuthToken(null);
    localStorage.removeItem("token");
  };
  const isAdmin:boolean = (!!authToken)? JSON.parse(JSON.stringify(jwtDecode(authToken))).role === "admin" : false;
  const isAuthenticated = !!authToken;

  return (
    <AuthContext.Provider value={{ authToken, login, logout, isAuthenticated, loading ,role ,isAdmin}}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthContext;
