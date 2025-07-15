import { useState } from 'react';
import apiClient from '@/services/api';
import { useAuthStore } from '@/store/authStore';

interface LoginResponse {
    message: string;
    user: {
        id: string;
        name: string;
        email: string;
        avatar?: string;
        provider?: string;
        [key: string]: any;
    };
    token: string;
}

interface SignupData {
    name: string;
    email: string;
    password: string;
}


const useAuth = () => {
    const { setUser, setToken, logout } = useAuthStore();
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const login = async (email: string, password: string): Promise<void> => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await apiClient.post<LoginResponse>('/user/login', {
                email,
                password,
            });

            const { user, token } = response.data;

            setUser(user);
            setToken(token);
            localStorage.setItem('token', token);

        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to login';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const signup = async (data: SignupData): Promise<void> => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await apiClient.post<LoginResponse>('/user/register', data);
            console.log("Got resposne from signup", response.data);

            const { user, token } = response.data;

            setUser(user);
            setToken(token);
            localStorage.setItem('token', token);

        } catch (err: any) {
            const errorMessage = err.response?.data?.message || 'Failed to create account';
            setError(errorMessage);
            throw new Error(errorMessage);
        } finally {
            setIsLoading(false);
        }
    };

    const handleLogout = () => {
        localStorage.removeItem('token');
        logout();
    };

    return {
        login,
        signup,
        logout: handleLogout,
        isLoading,
        error,
    };
};

export default useAuth;
