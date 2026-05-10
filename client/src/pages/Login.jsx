import React, {
  useState,
  useContext,
} from "react"

import {
  Link,
  useNavigate,
} from "react-router-dom"

import toast from "react-hot-toast"

import API from "../api/axios"

import { AuthContext } from "../context/AuthContext"

function Login() {
  const navigate = useNavigate()

  const { setUser } =
    useContext(AuthContext)

  const [form, setForm] = useState({
    email: "",
    password: "",
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      const { data } = await API.post(
        "/auth/login",
        form
      )

      localStorage.setItem(
        "token",
        data.token
      )

      localStorage.setItem(
        "user",
        JSON.stringify(data.user)
      )

      setUser(data.user)

      toast.success(
        "Login successful"
      )

      navigate("/dashboard")
    } catch (error) {
      toast.error("Login failed")
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="w-[420px] bg-slate-900 border border-slate-700 p-10 rounded-3xl shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-2">
          TeamFlow
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Login to continue
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="email"
            placeholder="Email"
            className="w-full p-4 rounded-2xl bg-slate-800 outline-none"
            onChange={(e) =>
              setForm({
                ...form,
                email: e.target.value,
              })
            }
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-4 rounded-2xl bg-slate-800 outline-none"
            onChange={(e) =>
              setForm({
                ...form,
                password:
                  e.target.value,
              })
            }
          />

          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl font-semibold hover:scale-105 transition">
            Login
          </button>
        </form>

        <p className="text-center mt-6">
          Don't have an account?
          <Link
            to="/signup"
            className="text-blue-400 ml-2"
          >
            Signup
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login