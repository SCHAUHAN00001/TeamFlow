import React, {
  useState,
} from "react"

import {
  Link,
  useNavigate,
} from "react-router-dom"

import toast from "react-hot-toast"

import API from "../api/axios"

function Signup() {
  const navigate = useNavigate()

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "member",
  })

  const handleSubmit = async (e) => {
    e.preventDefault()

    try {
      await API.post(
        "/auth/signup",
        form
      )

      toast.success(
        "Signup successful"
      )

      navigate("/")
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message ||
          "Signup failed"
      )
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950">
      <div className="w-[450px] bg-slate-900 border border-slate-700 p-10 rounded-3xl shadow-2xl">
        <h1 className="text-4xl font-bold text-center mb-2">
          Create Account
        </h1>

        <p className="text-slate-400 text-center mb-8">
          Signup to continue
        </p>

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-4 rounded-2xl bg-slate-800 outline-none"
            onChange={(e) =>
              setForm({
                ...form,
                name: e.target.value,
              })
            }
          />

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

          <select
            className="w-full p-4 rounded-2xl bg-slate-800 outline-none"
            onChange={(e) =>
              setForm({
                ...form,
                role: e.target.value,
              })
            }
          >
            <option value="member">
              Member
            </option>

            <option value="admin">
              Admin
            </option>
          </select>

          <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 p-4 rounded-2xl font-semibold hover:scale-105 transition">
            Signup
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?
          <Link
            to="/"
            className="text-blue-400 ml-2"
          >
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup