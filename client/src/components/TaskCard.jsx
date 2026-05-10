function TaskCard({ task }) {
  return (
    <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-semibold">
            {task.title}
          </h2>

          <p className="text-slate-400 mt-2">
            {task.description}
          </p>
        </div>

        <div>
          <span className="bg-blue-600 px-4 py-2 rounded-xl">
            {task.status}
          </span>
        </div>
      </div>
    </div>
  );
}

export default TaskCard;