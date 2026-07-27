import { createContext, useContext, useEffect, useState } from "react";
import * as authService from "../services/authService";

const AuthContext = createContext();

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function loadUser() {
            const token = localStorage.getItem("token");

            if (!token) {
                setLoading(false);
                return;
            }

            try {
                const response = await authService.me();
                setUser(response.data);
            } catch (error) {
                localStorage.removeItem("token");
            } finally {
                setLoading(false);
            }
        }

        loadUser();
    }, []);

    const login = async (credentials) => {
        const response = await authService.login(credentials);

        localStorage.setItem("token", response.data.token);

        const userResponse = await authService.me();

        setUser(userResponse.data);

        return userResponse.data;
    };

   

    const logout = async () => {
        try {
            await authService.logout();
        } catch (e) {}

        localStorage.removeItem("token");
        setUser(null);
    };
    const updateUser = (newUser) => {
        setUser(newUser);
        localStorage.setItem("user", JSON.stringify(newUser));
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                updateUser,
                loading,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}


export const useAuth = () => useContext(AuthContext);