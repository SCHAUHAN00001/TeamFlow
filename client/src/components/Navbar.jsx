function Navbar() {
  const user = JSON.parse(
    localStorage.getItem("user")
  );

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-3xl p-5 flex justify-between items-center mb-8">
      <div>
        <h1 className="text-2xl font-bold">
          Welcome Back 👋
        </h1>

        <p className="text-slate-400 mt-1">
          Manage your team efficiently
        </p>
      </div>

      <div className="bg-blue-600 px-5 py-3 rounded-2xl">
        {user?.name}
      </div>
    </div>
  );
}

export default Navbar;