import axios from "axios"

const API = axios.create({
  baseURL:
    "https://server-production-fcee.up.railway.app/api",
})

API.interceptors.request.use(
  (req) => {
    const token =
      localStorage.getItem("token")

    if (token) {
      req.headers.Authorization =
        token
    }

    return req
  }
)

export default API