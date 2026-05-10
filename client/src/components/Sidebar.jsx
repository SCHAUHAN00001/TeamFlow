import {
  LayoutDashboard,
  FolderKanban,
  CheckSquare,
  LogOut,
} from "lucide-react";

import { Link, useNavigate } from "react-router-dom";

function Sidebar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div className="w-[260px] bg-slate-900 border-r border-slate-800 min-h-screen p-6 fixed">
      <h1 className="text-3xl font-bold text-blue-400 mb-10">
        TeamFlow
      </h1>

      <div className="flex flex-col gap-4">
        <Link
          to="/dashboard"
          className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 transition"
        >
          <LayoutDashboard />
          Dashboard
        </Link>

        <Link
          to="/projects"
          className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 transition"
        >
          <FolderKanban />
          Projects
        </Link>

        <Link
          to="/tasks"
          className="flex items-center gap-3 p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 transition"
        >
          <CheckSquare />
          Tasks
        </Link>

        <button
          onClick={logout}
          className="flex items-center gap-3 p-4 rounded-2xl bg-red-600 hover:bg-red-700 transition mt-10"
        >
          <LogOut />
          Logout
        </button>
      </div>
    </div>
  );
}

export default Sidebar;