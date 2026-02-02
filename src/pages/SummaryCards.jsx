// import { useSelector } from "react-redux";
// import { motion } from "framer-motion";

// export default function SummaryCards() {
//   // 🔒 SAFE SELECTORS (array guaranteed)
//   const projects =
//     useSelector((s) => s.projects?.items) || [];

//   const clients =
//     useSelector((s) => s.clients?.items) || [];

//   const payments =
//     useSelector((s) => s.payments?.items) || [];

//   // 🔒 SAFE FILTERS
//   const completedProjects = Array.isArray(projects)
//     ? projects.filter((p) => p.status === "completed")
//     : [];

//   const totalEarnings = Array.isArray(payments)
//     ? payments.reduce(
//         (sum, p) => sum + Number(p.amount || 0),
//         0
//       )
//     : 0;

//   const stats = [
//     { label: "Projects", value: projects.length },
//     { label: "Completed", value: completedProjects.length },
//     { label: "Clients", value: clients.length },
//     { label: "Earnings", value: `₹${totalEarnings}` },
//   ];

//   return (
//     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
//       {stats.map((s, i) => (
//         <motion.div
//           key={s.label}
//           initial={{ opacity: 0, y: 16 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ delay: i * 0.08 }}
//           className="card card-hover"
//         >
//           <p className="text-sm text-gray-500">{s.label}</p>
//           <h2 className="mt-2 text-3xl font-bold text-gray-900">
//             {s.value}
//           </h2>
//         </motion.div>
//       ))}
//     </div>
//   );
// }


import { useSelector } from "react-redux";
import { motion } from "framer-motion";

export default function SummaryCards() {
  const projectsState = useSelector((s) => s.projects);
  const clientsState = useSelector((s) => s.clients);
  const paymentsState = useSelector((s) => s.payments);

  // ✅ HARD SAFE ARRAYS
  const projects = Array.isArray(projectsState?.items)
    ? projectsState.items
    : [];

  const clients = Array.isArray(clientsState?.items)
    ? clientsState.items
    : [];

  const payments = Array.isArray(paymentsState?.items)
    ? paymentsState.items
    : [];

  const completedProjects = projects.filter(
    (p) => p?.status === "completed"
  );

  const totalEarnings = payments.reduce(
    (sum, p) => sum + Number(p?.amount || 0),
    0
  );

  const stats = [
    { label: "Projects", value: projects.length },
    { label: "Completed", value: completedProjects.length },
    { label: "Clients", value: clients.length },
    { label: "Earnings", value: `₹${totalEarnings}` },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
      {stats.map((s, i) => (
        <motion.div
          key={s.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: i * 0.08 }}
          className="card card-hover"
        >
          <p className="text-sm text-gray-500">{s.label}</p>
          <h2 className="mt-2 text-3xl font-bold">
            {s.value}
          </h2>
        </motion.div>
      ))}
    </div>
  );
}
