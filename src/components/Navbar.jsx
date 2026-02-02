import { NavLink } from "react-router-dom";
import { motion } from "framer-motion";

/**
 * Single source of truth for navbar items
 */
const NAV_ITEMS = [
  { label: "Dashboard", path: "/" },
  { label: "Clients", path: "/clients" },
  { label: "Projects", path: "/projects" },
  { label: "Payments", path: "/payments" },
];

export default function Navbar() {
  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur border-b">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="h-9 w-9 bg-indigo-600 text-white rounded-xl flex items-center justify-center font-bold">
            FM
          </div>
          <span className="font-semibold text-lg text-gray-800">
            Freelance Manager
          </span>
        </div>

        {/* Nav */}
        <nav className="flex gap-1">
          {NAV_ITEMS.map((item) => (
            <NavLink key={item.path} to={item.path} end>
              {({ isActive }) => (
                <motion.div
                  layout
                  className={`relative px-4 py-2 rounded-lg text-sm font-medium transition
                    ${
                      isActive
                        ? "text-indigo-600"
                        : "text-gray-600 hover:text-gray-900"
                    }`}
                >
                  {item.label}

                  {isActive && (
                    <motion.span
                      layoutId="active-pill"
                      className="absolute inset-0 bg-indigo-100 rounded-lg -z-10"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 30,
                      }}
                    />
                  )}
                </motion.div>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  );
}
