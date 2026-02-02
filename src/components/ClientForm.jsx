import { useState } from "react";
import { useDispatch } from "react-redux";
import { addClient } from "../features/clients/clientSlice";

export default function ClientForm() {
  const [name, setName] = useState("");
  const dispatch = useDispatch();

  const submit = () => {
    if (!name) return;
    dispatch(addClient({ id: Date.now(), name }));
    setName("");
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border">
      <h3 className="font-semibold mb-4">Add New Client</h3>

      <div className="flex gap-3">
        <input
          className="flex-1 border rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-500 outline-none"
          placeholder="Client name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <button
          onClick={submit}
          className="bg-indigo-600 text-white px-5 rounded-lg hover:bg-indigo-700"
        >
          Add
        </button>
      </div>
    </div>
  );
}
