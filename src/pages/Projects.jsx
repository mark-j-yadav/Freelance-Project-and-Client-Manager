import { useSelector } from "react-redux";

export default function Projects() {
  const projects = useSelector(
    (state) => state.projects?.items ?? []
  );

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Projects</h1>

      <div className="card">
        {projects.length === 0 ? (
          <p className="text-gray-500 text-sm">
            No projects yet.
          </p>
        ) : (
          <ul className="divide-y">
            {projects.map((p) => (
              <li key={p.id} className="py-4 flex justify-between">
                <div>
                  <p className="font-medium">{p.name}</p>
                  <p className="text-sm text-gray-500">{p.client}</p>
                </div>
                <span className="text-sm font-semibold text-indigo-600">
                  ₹{p.amount}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
