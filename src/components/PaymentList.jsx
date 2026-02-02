import { useSelector, useDispatch } from "react-redux";
import {
  togglePaymentStatus,
  removePayment,
} from "../features/payments/paymentSlice";
import { motion, AnimatePresence } from "framer-motion";

export default function PaymentList() {
  const payments = useSelector(s => s.payments.list);
  const dispatch = useDispatch();

  return (
    <div className="bg-white rounded-xl shadow-sm border">
      <AnimatePresence>
        {payments.map(p => (
          <motion.div
            key={p.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="flex justify-between items-center px-6 py-4 border-b"
          >
            <div>
              <p className="font-medium">{p.projectTitle}</p>
              <p className="text-sm text-gray-500">
                ₹{p.amount} • {new Date(p.date).toLocaleDateString()}
              </p>
            </div>

            <div className="flex items-center gap-4">
              <button
                onClick={() => dispatch(togglePaymentStatus(p.id))}
                className={`text-sm px-3 py-1 rounded-full ${
                  p.status === "paid"
                    ? "bg-green-100 text-green-700"
                    : "bg-yellow-100 text-yellow-700"
                }`}
              >
                {p.status}
              </button>

              <button
                onClick={() => dispatch(removePayment(p.id))}
                className="text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
