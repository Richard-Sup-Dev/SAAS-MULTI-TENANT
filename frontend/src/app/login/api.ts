import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000';

export async function loginRequest(email: string, password: string) {
  return axios.post(`${API_URL}/auth/login`, { email, password });
}

export async function registerRequest(name: string, email: string, password: string, companyName: string, code: string) {
  return axios.post(`${API_URL}/auth/register`, { name, email, password, companyName, code });
}

export async function sendVerificationCode(email: string) {
  return axios.post(`${API_URL}/auth/send-verification`, { email });
}
