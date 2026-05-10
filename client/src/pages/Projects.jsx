import React, {
  useEffect,
  useState,
} from "react"

import Sidebar from "../components/Sidebar"

import API from "../api/axios"

function Projects() {
  const [projects, setProjects] =
    useState([])

  const [form, setForm] = useState({
    title: "",
    description: "",
  })

  const user = JSON.parse(
    localStorage.getItem("user")
  )

  useEffect(() => {
    fetchProjects()
  }, [])

  const fetchProjects = async () => {
    try {
      const { data } =
        await API.get("/projects")

      setProjects(data)
    } catch (error) {
      console.log(error)
    }
  }

  const createProject = async (e) => {
    e.preventDefault()

    try {
      await API.post(
        "/projects",
        form
      )

      setForm({
        title: "",
        description: "",
      })

      fetchProjects()
    } catch (error) {
      alert(
        error.response?.data
          ?.message
      )
    }
  }

  const deleteProject = async (
    id
  ) => {
    try {
      await API.delete(
        `/projects/${id}`
      )

      fetchProjects()
    } catch (error) {
      alert(
        error.response?.data
          ?.message
      )
    }
  }

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />

      <div className="ml-[260px] w-full p-8">
        <h1 className="text-4xl font-bold mb-8">
          Projects
        </h1>

        {/* ADMIN ONLY */}

        {user?.role ===
          "admin" && (
          <form
            onSubmit={
              createProject
            }
            className="bg-slate-900 border border-slate-800 p-6 rounded-3xl mb-10"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Project Title"
                value={
                  form.title
                }
                className="p-4 rounded-2xl bg-slate-800 outline-none"
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    title:
                      e.target
                        .value,
                  })
                }
              />

              <input
                type="text"
                placeholder="Description"
                value={
                  form.description
                }
                className="p-4 rounded-2xl bg-slate-800 outline-none"
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    description:
                      e.target
                        .value,
                  })
                }
              />
            </div>

            <button className="mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl">
              Create Project
            </button>
          </form>
        )}

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map(
            (project) => (
              <div
                key={
                  project._id
                }
                className="bg-slate-900 border border-slate-800 p-6 rounded-3xl"
              >
                <h2 className="text-2xl font-bold">
                  {
                    project.title
                  }
                </h2>

                <p className="text-slate-400 mt-3">
                  {
                    project.description
                  }
                </p>

                <div className="mt-5 flex justify-between items-center">
                  <span className="text-sm text-slate-500">
                    {
                      project
                        ?.createdBy
                        ?.name
                    }
                  </span>

                  {/* ADMIN ONLY */}

                  {user?.role ===
                    "admin" && (
                    <button
                      onClick={() =>
                        deleteProject(
                          project._id
                        )
                      }
                      className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl"
                    >
                      Delete
                    </button>
                  )}
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}

export default Projects