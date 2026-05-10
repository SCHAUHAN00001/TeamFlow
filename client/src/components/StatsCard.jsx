function StatsCard({
  title,
  value,
  color,
}) {
  return (
    <div
      className={`p-6 rounded-3xl ${color} border border-slate-800`}
    >
      <h2 className="text-lg">
        {title}
      </h2>

      <p className="text-5xl font-bold mt-4">
        {value}
      </p>
    </div>
  );
}

export default StatsCard;