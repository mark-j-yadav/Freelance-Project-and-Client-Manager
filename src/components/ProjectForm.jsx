import { useState, useId } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addProject } from "../features/projects/projectSlice";

export default function ProjectForm() {
  const id = useId();
  const dispatch = useDispatch();
  const clients = useSelector((s) => s.clients.list);

  const [title, setTitle] = useState("");
  const [client, setClient] = useState("");

  const submitHandler = () => {
    if (!title || !client) return;

    dispatch(
      addProject({
        id: Date.now(),
        title,
        client,
        status: "active",
        createdAt: new Date().toISOString(),
      })
    );

    setTitle("");
    setClient("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="font-semibold mb-4">Add New Project</h3>

      {/* Project Title */}
      <label htmlFor={id} className="text-sm text-gray-600">
        Project Title
      </label>
      <input
        id={id}
        className="w-full mt-1 mb-4 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
        placeholder="Website Redesign"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      {/* Client Select */}
      <label className="text-sm text-gray-600">Client</label>
      <select
        className="w-full mt-1 mb-4 border rounded-lg px-4 py-2"
        value={client}
        onChange={(e) => setClient(e.target.value)}
      >
        <option value="">Select client</option>
        {clients.map((c) => (
          <option key={c.id} value={c.name}>
            {c.name}
          </option>
        ))}
      </select>

      <button
        onClick={submitHandler}
        className="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition"
      >
        Add Project
      </button>
    </div>
  );
}
