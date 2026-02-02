import { motion } from "framer-motion";
import { Github, Linkedin, Twitter, Mail } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative mt-20 bg-gradient-to-br from-gray-950 via-gray-900 to-black text-gray-300">
      {/* Top border glow */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500 to-transparent" />

      <div className="max-w-7xl mx-auto px-6 py-16">
        {/* GRID */}
        <div className="grid gap-12 md:grid-cols-4">
          {/* BRAND */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl font-bold text-white">
              Zen<span className="text-indigo-500">Dashboard</span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-gray-400">
              Smart project, client & payment management system built for
              freelancers and agencies.
            </p>
          </motion.div>

          {/* LINKS */}
          <FooterColumn
            title="Product"
            links={["Dashboard", "Projects", "Payments", "Analytics"]}
          />

          <FooterColumn
            title="Company"
            links={["About", "Careers", "Privacy Policy", "Terms"]}
          />

          {/* CONTACT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
              Contact
            </h3>

            <div className="mt-4 space-y-3 text-sm">
              <p className="flex items-center gap-2">
                <Mail size={16} /> support@zendashboard.app
              </p>
            </div>

            {/* SOCIAL */}
            <div className="mt-6 flex gap-4">
              <SocialIcon Icon={Github} />
              <SocialIcon Icon={Linkedin} />
              <SocialIcon Icon={Twitter} />
            </div>
          </motion.div>
        </div>

        {/* BOTTOM */}
        <div className="mt-16 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} ZenDashboard. All rights reserved.
          </p>
          <p className="mt-2 md:mt-0">
            Built with ❤️ using React & Tailwind
          </p>
        </div>
      </div>
    </footer>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function FooterColumn({ title, links }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.1 }}
    >
      <h3 className="text-sm font-semibold uppercase tracking-wider text-gray-400">
        {title}
      </h3>
      <ul className="mt-4 space-y-3 text-sm">
        {links.map((l) => (
          <li
            key={l}
            className="hover:text-white transition cursor-pointer"
          >
            {l}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function SocialIcon({ Icon }) {
  return (
    <motion.a
      whileHover={{ scale: 1.15 }}
      whileTap={{ scale: 0.9 }}
      href="#"
      className="p-2 rounded-full bg-white/5 hover:bg-indigo-500/20 transition"
    >
      <Icon size={18} />
    </motion.a>
  );
}
