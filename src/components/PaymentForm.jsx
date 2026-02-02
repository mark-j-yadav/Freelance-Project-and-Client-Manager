import { useSelector } from "react-redux";

export default function PaymentForm() {
  const clients =
    useSelector((s) => s.clients?.items) || [];

  return (
    <div className="space-y-4">
      <label className="text-sm font-medium">
        Select Client
      </label>

      <select className="w-full border rounded-lg p-2">
        {clients.length === 0 ? (
          <option>No clients found</option>
        ) : (
          clients.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))
        )}
      </select>
    </div>
  );
}
