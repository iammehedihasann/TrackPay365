import { useState } from "react";
import { NavLink } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

import Logout from "../auth/Logout";

const adminLinks = [
  { to: "/dashboard", label: "ড্যাশবোর্ড" },
  { to: "/members", label: "সদস্য" },
  { to: "/contributions", label: "অনুদান" },
  { to: "/ledger", label: "লেজার" },
  { to: "/analytics", label: "Analytics" },
];
const memberLinks = [
  { to: "/dashboard", label: "ড্যাশবোর্ড" },
  { to: "/ledger", label: "লেজার" },
  { to: "/member-contribution", label: "অনুদান জমা দিন" },
];

const Navbar = () => {
  const { user } = useContext(AuthContext);
  const [open, setOpen] = useState(false);

  const links = user?.role === "admin" ? adminLinks : memberLinks;
  if (!user) return null;
  return (
    <header className="sticky top-0 z-30 w-full bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          {/* Left Section: Logo & Brand */}
          <div className="flex items-center gap-4">
            <div className="shrink-0">
              <div className="w-10 h-10 rounded-xl bg-linear-to-br from-emerald-500 to-green-600 flex items-center justify-center text-white font-bold shadow-lg shadow-green-200">
                CF
              </div>
            </div>
            <div className="hidden sm:block">
              <h1 className="text-sm font-bold text-gray-900 leading-tight">
                কমিউনিটি ফান্ড
              </h1>
              <p className="text-[10px] uppercase tracking-wider text-gray-400 font-semibold">
                Local Cooperative
              </p>
            </div>
          </div>

          {/* Middle Section: Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                className={({ isActive }) =>
                  `px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700 shadow-sm ring-1 ring-emerald-100"
                      : "text-gray-500 hover:text-gray-900 hover:bg-gray-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </nav>

          {/* Right Section: Actions */}
          <div className="flex items-center gap-3">
            <div className="hidden md:block h-6 w-px bg-gray-200 mx-2"></div>
            <Logout />

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <button
                onClick={() => setOpen((v) => !v)}
                className="p-2 rounded-lg text-gray-500 hover:bg-gray-100 focus:ring-2 focus:ring-emerald-500 transition-colors"
              >
                <svg
                  className="w-6 h-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  {open ? (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M6 18L18 6M6 6l12 12"
                    />
                  ) : (
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 6h16M4 12h16M4 18h16"
                    />
                  )}
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {open && (
        <div className="md:hidden bg-white border-b border-gray-100 animate-in slide-in-from-top duration-200">
          <div className="px-4 pt-2 pb-6 space-y-1">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `block px-4 py-3 rounded-xl text-base font-medium ${
                    isActive
                      ? "bg-emerald-50 text-emerald-700"
                      : "text-gray-600 hover:bg-gray-50"
                  }`
                }
              >
                {l.label}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
