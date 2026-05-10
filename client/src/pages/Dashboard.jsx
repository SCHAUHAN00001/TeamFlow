import React, {
  useEffect,
  useState,
} from "react"

import Sidebar from "../components/Sidebar"

import Navbar from "../components/Navbar"

import StatsCard from "../components/StatsCard"

import API from "../api/axios"

import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  ResponsiveContainer,
} from "recharts"

function Dashboard() {
  const [stats, setStats] =
    useState({
      totalTasks: 0,
      completedTasks: 0,
      pendingTasks: 0,
      overdueTasks: 0,
    })

  useEffect(() => {
    fetchStats()
  }, [])

  const fetchStats = async () => {
    try {
      const { data } =
        await API.get(
          "/dashboard/stats"
        )

      setStats(data)
    } catch (error) {
      console.log(error)
    }
  }

  const chartData = [
    {
      name: "Completed",
      value:
        stats.completedTasks,
    },

    {
      name: "Pending",
      value: stats.pendingTasks,
    },

    {
      name: "Overdue",
      value: stats.overdueTasks,
    },
  ]

  const COLORS = [
    "#22c55e",
    "#eab308",
    "#ef4444",
  ]

  return (
    <div className="flex bg-slate-950 min-h-screen text-white">
      <Sidebar />

      <div className="ml-[260px] w-full p-8">
        <Navbar />

        <div className="grid md:grid-cols-4 gap-6">
          <StatsCard
            title="Total Tasks"
            value={
              stats.totalTasks
            }
            color="bg-slate-900"
          />

          <StatsCard
            title="Completed"
            value={
              stats.completedTasks
            }
            color="bg-green-900/20"
          />

          <StatsCard
            title="Pending"
            value={
              stats.pendingTasks
            }
            color="bg-yellow-900/20"
          />

          <StatsCard
            title="Overdue"
            value={
              stats.overdueTasks
            }
            color="bg-red-900/20"
          />
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-10">
          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-5">
              Task Analytics
            </h2>

            <ResponsiveContainer
              width="100%"
              height={300}
            >
              <PieChart>
                <Pie
                  data={chartData}
                  cx="50%"
                  cy="50%"
                  outerRadius={100}
                  dataKey="value"
                  label
                >
                  {chartData.map(
                    (
                      entry,
                      index
                    ) => (
                      <Cell
                        key={index}
                        fill={
                          COLORS[
                            index
                          ]
                        }
                      />
                    )
                  )}
                </Pie>

                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6">
            <h2 className="text-2xl font-bold mb-5">
              Productivity
            </h2>

            <div className="space-y-6">
              <div>
                <div className="flex justify-between mb-2">
                  <span>
                    Completion Rate
                  </span>

                  <span>
                    {stats.totalTasks >
                    0
                      ? Math.round(
                          (stats.completedTasks /
                            stats.totalTasks) *
                            100
                        )
                      : 0}
                    %
                  </span>
                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{
                      width: `${
                        stats.totalTasks >
                        0
                          ? (stats.completedTasks /
                              stats.totalTasks) *
                            100
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>
                    Pending Work
                  </span>

                  <span>
                    {
                      stats.pendingTasks
                    }
                  </span>
                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">
                  <div
                    className="bg-yellow-500 h-3 rounded-full"
                    style={{
                      width: `${
                        stats.totalTasks >
                        0
                          ? (stats.pendingTasks /
                              stats.totalTasks) *
                            100
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>

              <div>
                <div className="flex justify-between mb-2">
                  <span>
                    Overdue Tasks
                  </span>

                  <span>
                    {
                      stats.overdueTasks
                    }
                  </span>
                </div>

                <div className="w-full bg-slate-700 h-3 rounded-full">
                  <div
                    className="bg-red-500 h-3 rounded-full"
                    style={{
                      width: `${
                        stats.totalTasks >
                        0
                          ? (stats.overdueTasks /
                              stats.totalTasks) *
                            100
                          : 0
                      }%`,
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard