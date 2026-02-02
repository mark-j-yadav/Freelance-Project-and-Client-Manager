import { useSelector } from "react-redux";
import { useMemo } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function EarningsChart() {
  // ✅ SAFE REDUX SELECTOR
  const projects =
    useSelector((s) => s.projects?.items) || [];

  const data = useMemo(() => {
    return projects
      .filter((p) => p?.status === "completed")
      .map((p, i) => ({
        name: `Project ${i + 1}`,
        earnings: p?.price || 0,
      }));
  }, [projects]);

  return (
    <div className="bg-white p-6 rounded-2xl border shadow-sm">
      <h3 className="font-semibold mb-4">
        Earnings Overview
      </h3>

      {data.length === 0 ? (
        <p className="text-gray-500 text-sm">
          No completed projects yet
        </p>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <LineChart data={data}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Line
              type="monotone"
              dataKey="earnings"
              strokeWidth={2}
            />
          </LineChart>
        </ResponsiveContainer>
      )}
    </div>
  );
}
