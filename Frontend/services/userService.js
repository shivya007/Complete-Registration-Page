import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL || "http://localhost:5500";

export const signupUser = async(data) =>{
    try {
        const response = await axios.post(`${API_URL}/api/users/register`, data, {
            withCredentials: true,
        });

         const { token, user } = response.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        
        return response.data;
    } catch (error) {
        throw error.response || { message: "Signup failed" };
    }
}

export const loginUser = async(data) =>{
    try {
        const response = await axios.post(`${API_URL}/api/users/login`, data, {
            withCredentials: true,
        });
        const { token, user } = response.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));
        return response.data;
    } catch (error) {
        throw error.response || { message: "login failed" };
    }
}

export const dashboard = async() =>{
     try {
        const response = await axios.get(`${API_URL}/api/users/dashboard`, {
            withCredentials: true,
        });
        return response;

    } catch (error) {
        throw { 
            message: error?.response?.data?.message || error.message,
            status: error?.response?.status || 500,
        };
        
    }
}