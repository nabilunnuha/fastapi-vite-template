import axios from "axios"

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 30000, // 30 second
  withCredentials: true
})

api.interceptors.response.use(
  res => res,
  err => Promise.reject(err)
)

export default api