import { useSelector } from "react-redux";
import { useMemo } from "react";

export default function SummaryCards() {
  // ✅ CORRECT REDUX PATH + SAFE FALLBACK
  const projects = useSelector(
    (s) => s.projects?.items
  ) || [];

  const stats = useMemo(() => {
    const completed = projects.filter(
      (p) => p?.status === "completed"
    ).length;

    return {
      total: projects.length,
      completed,
      active: projects.length - completed,
    };
  }, [projects]);

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {[
        { label: "Total Projects", value: stats.total },
        { label: "Active Projects", value: stats.active },
        { label: "Completed Projects", value: stats.completed },
      ].map((item, i) => (
        <div
          key={i}
          className="bg-white rounded-xl shadow-sm p-6 border rounded-2xl transition hover:shadow-lg"
        >
          <p className="text-gray-500 text-sm">
            {item.label}
          </p>
          <h2 className="text-3xl font-bold mt-2">
            {item.value}
          </h2>
        </div>
      ))}
    </div>
  );
}
