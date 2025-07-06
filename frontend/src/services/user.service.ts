import apiClient from './api';

export interface UserProfile {
    id: string;
    name: string;
    email: string;
}

export interface UpdateProfileData {
    name: string;
}

export const userService = {
    // Get current user profile
    async getProfile(): Promise<UserProfile> {
        const response = await apiClient.get<{ user: UserProfile }>('/user/profile');
        return response.data.user;
    },

    // Update user profile
    async updateProfile(data: UpdateProfileData): Promise<UserProfile> {
        const response = await apiClient.put<{ user: UserProfile; message: string }>('/user/profile', data);
        return response.data.user;
    },
};
