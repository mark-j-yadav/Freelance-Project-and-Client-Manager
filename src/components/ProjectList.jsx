import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { updateStatus } from "../features/projects/projectSlice";
import { useState, useDeferredValue, useMemo } from "react";

export default function ProjectList() {
  const projects = useSelector((s) => s.projects.list);
  const dispatch = useDispatch();

  const [search, setSearch] = useState("");
  const deferredSearch = useDeferredValue(search);

  const filteredProjects = useMemo(() => {
    return projects.filter(
      (p) =>
        p.title.toLowerCase().includes(deferredSearch.toLowerCase()) ||
        p.client.toLowerCase().includes(deferredSearch.toLowerCase())
    );
  }, [projects, deferredSearch]);

  return (
    <div>
      <input
        className="w-full mb-4 border rounded-lg px-4 py-2"
        placeholder="Search project or client..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="grid md:grid-cols-2 gap-6">
        {filteredProjects.map((p) => (
          <motion.div
            key={p.id}
            whileHover={{ y: -4 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="bg-white p-6 rounded-xl shadow-sm border"
          >
            <h3 className="font-semibold text-lg">{p.title}</h3>
            <p className="text-sm text-gray-500">Client: {p.client}</p>

            <div className="mt-4 flex justify-between items-center">
              <span
                className={`text-sm px-3 py-1 rounded-full ${
                  p.status === "completed"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {p.status}
              </span>

              <button
                onClick={() => dispatch(updateStatus(p.id))}
                className="text-indigo-600 hover:underline"
              >
                Toggle Status
              </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
