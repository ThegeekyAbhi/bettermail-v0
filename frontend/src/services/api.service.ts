// src/features/auth/auth.service.ts
import { apiClient } from './apiClient';

export const loginUser = async (email: string, password: string) => {
    return apiClient('/user/login', {
        method: 'POST',
        body: JSON.stringify({ email, password }),
        auth: false,
    });
};

export const signupUser = async (name: string, email: string, password: string) => {
    return apiClient('/user/register', {
        method: 'POST',
        body: JSON.stringify({ name, email, password }),
        auth: false,
    });
};

