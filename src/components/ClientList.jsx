import { motion, AnimatePresence } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { removeClient } from "../features/clients/clientSlice";

export default function ClientList() {
  const clients = useSelector((s) => s.clients.list);
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-sm border mt-6">
      <AnimatePresence>
        {clients.map((c) => (
          <motion.div
            key={c.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.25 }}
            className="flex justify-between items-center px-6 py-4 border-b"
          >
            <span className="font-medium">{c.name}</span>
            <button
              onClick={() => dispatch(removeClient(c.id))}
              className="text-red-500 hover:underline"
            >
              Remove
            </button>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
