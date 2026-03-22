import { createContext, useState } from "react";
import type { ReactNode } from "react";
import client from "../src/api/client";

type LoginResponse = {
  access: string;
  refresh: string;
  role: string;
  username: string;
};


interface AuthContextType {
  isAuthenticated: boolean;
  login: (username: string, password: string) => Promise<LoginResponse>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType>({
  isAuthenticated: false,
  login: async () => ({
    access: "",
    refresh: "",
    role: "",
    username: "",
  }),
  logout: () => {},
});


// context/AuthContext.tsx
export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(
    !!localStorage.getItem("access_token")
  );

  const login = async (username: string, password: string): Promise<LoginResponse> => {
    const response = await client.post("/auth/token/", { username, password });
    localStorage.setItem("access_token", response.data.access);
    localStorage.setItem("refresh_token", response.data.refresh);
    localStorage.setItem("role", response.data.role);
    localStorage.setItem("username", response.data.username);
    setIsAuthenticated(true);
    return response.data; 
  };

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("refresh_token");
    localStorage.removeItem("role");
    localStorage.removeItem("username");
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ isAuthenticated, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};