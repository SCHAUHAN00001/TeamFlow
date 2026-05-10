import React, {
  useEffect,
  useState,
} from "react"

import Sidebar from "../components/Sidebar"

import API from "../api/axios"

function Tasks() {
  const [tasks, setTasks] =
    useState([])

  const [search, setSearch] =
    useState("")

  const [filter, setFilter] =
    useState("all")

  const [form, setForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
  })

  const user = JSON.parse(
    localStorage.getItem("user")
  )

  useEffect(() => {
    fetchTasks()
  }, [])

  const fetchTasks = async () => {
    try {
      const { data } =
        await API.get("/tasks")

      setTasks(data)
    } catch (error) {
      console.log(error)
    }
  }

  const createTask = async (e) => {
    e.preventDefault()

    try {
      await API.post(
        "/tasks",
        form
      )

      setForm({
        title: "",
        description: "",
        priority: "medium",
        dueDate: "",
      })

      fetchTasks()
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message
      )
    }
  }

  const updateStatus = async (
    id,
    status
  ) => {
    try {
      await API.put(
        `/tasks/${id}`,
        {
          status,
        }
      )

      fetchTasks()
    } catch (error) {
      console.log(error)
    }
  }

  const deleteTask = async (
    id
  ) => {
    try {
      await API.delete(
        `/tasks/${id}`
      )

      fetchTasks()
    } catch (error) {
      toast.error(
        error.response?.data
          ?.message
      )
    }
  }

  const filteredTasks =
    tasks.filter((task) => {
      const matchesSearch =
        task.title
          .toLowerCase()
          .includes(
            search.toLowerCase()
          )

      const matchesFilter =
        filter === "all"
          ? true
          : task.status === filter

      return (
        matchesSearch &&
        matchesFilter
      )
    })

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />

      <div className="ml-[260px] w-full p-8">
        <h1 className="text-4xl font-bold mb-8">
          Tasks
        </h1>

        {user?.role ===
          "admin" && (
          <form
            onSubmit={
              createTask
            }
            className="bg-slate-900 border border-slate-800 p-6 rounded-3xl mb-10"
          >
            <div className="grid md:grid-cols-2 gap-5">
              <input
                type="text"
                placeholder="Task Title"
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

              <select
                className="p-4 rounded-2xl bg-slate-800 outline-none"
                value={
                  form.priority
                }
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    priority:
                      e.target
                        .value,
                  })
                }
              >
                <option value="low">
                  Low
                </option>

                <option value="medium">
                  Medium
                </option>

                <option value="high">
                  High
                </option>
              </select>

              <input
                type="date"
                value={
                  form.dueDate
                }
                className="p-4 rounded-2xl bg-slate-800 outline-none"
                onChange={(
                  e
                ) =>
                  setForm({
                    ...form,
                    dueDate:
                      e.target
                        .value,
                  })
                }
              />
            </div>

            <button className="mt-5 bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-2xl">
              Create Task
            </button>
          </form>
        )}

        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Search tasks..."
            className="bg-slate-800 p-4 rounded-2xl outline-none w-full"
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

          <select
            className="bg-slate-800 p-4 rounded-2xl outline-none"
            value={filter}
            onChange={(e) =>
              setFilter(e.target.value)
            }
          >
            <option value="all">
              All
            </option>

            <option value="pending">
              Pending
            </option>

            <option value="in-progress">
              In Progress
            </option>

            <option value="completed">
              Completed
            </option>
          </select>
        </div>

        <div className="grid gap-6">
          {filteredTasks.length ===
            0 && (
            <div className="bg-slate-900 border border-slate-800 p-10 rounded-3xl text-center text-slate-400">
              No tasks found
            </div>
          )}

          {filteredTasks.map(
            (task) => (
              <div
                key={task._id}
                className="bg-slate-900 border border-slate-800 p-6 rounded-3xl"
              >
                <div className="flex justify-between items-start">
                  <div>
                    <h2 className="text-2xl font-bold">
                      {
                        task.title
                      }
                    </h2>

                    <p className="text-slate-400 mt-2">
                      {
                        task.description
                      }
                    </p>

                    <div className="flex gap-3 mt-4">
                      <span className="bg-purple-600 px-3 py-1 rounded-xl text-sm">
                        {
                          task.priority
                        }
                      </span>

                      <span className="bg-blue-600 px-3 py-1 rounded-xl text-sm">
                        {
                          task.status
                        }
                      </span>
                    </div>
                  </div>

                  <div className="flex flex-col gap-3">
                    <select
                      className="bg-slate-800 p-2 rounded-xl"
                      value={
                        task.status
                      }
                      onChange={(
                        e
                      ) =>
                        updateStatus(
                          task._id,
                          e.target
                            .value
                        )
                      }
                    >
                      <option value="pending">
                        Pending
                      </option>

                      <option value="in-progress">
                        In Progress
                      </option>

                      <option value="completed">
                        Completed
                      </option>
                    </select>

                    {user?.role ===
                      "admin" && (
                      <button
                        onClick={() =>
                          deleteTask(
                            task._id
                          )
                        }
                        className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded-xl"
                      >
                        Delete
                      </button>
                    )}
                  </div>
                </div>
              </div>
            )
          )}
        </div>
      </div>
    </div>
  )
}

export default Tasks