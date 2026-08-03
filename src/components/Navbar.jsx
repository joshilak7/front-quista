import { useEffect, useState } from "react";
import { useLocation, Link } from "react-router-dom";
import {
  Home,
  Bookmark,
  PlusCircle,
  UserPlus,
  LogIn,
  Shield,
  User,
  Menu,
  X,
} from "lucide-react";
import { isAdminLoggedIn } from "../utils/auth";

const Navbar = () => {
  const location = useLocation();
  const [admin, setAdmin] = useState(isAdminLoggedIn());
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    setAdmin(isAdminLoggedIn());
    setMobileMenuOpen(false);
  }, [location]);

  const navLinks = [
    { to: "/", label: "Home", icon: Home },
    { to: "/saved", label: "Saved", icon: Bookmark },
    ...(admin
      ? [{ to: "/create/food", label: "Create", icon: PlusCircle }]
      : []),
    { to: "/user/login", label: "User Login", icon: LogIn },
    { to: "/user/register", label: "User Register", icon: UserPlus },
    { to: "/admin/login", label: "Admin Login", icon: Shield },
    { to: "/admin/register", label: "Admin Register", icon: User },
  ];

  return (
    <header className="fixed inset-x-0 top-0 z-50 mx-auto flex w-full items-center justify-center px-3 py-3 sm:px-4 backdrop-blur-xl">
      <nav className="w-full max-w-7xl rounded-2xl sm:rounded-3xl border border-white/10 bg-white/10 px-3 sm:px-4 py-3 shadow-2xl shadow-black/10 backdrop-blur-2xl backdrop-saturate-150">
        <div className="flex items-center justify-between">
          {/* Logo/Home Button */}
          <Link
            to="/"
            className="inline-flex items-center gap-1 sm:gap-2 rounded-full bg-white/10 px-2 sm:px-4 py-2 text-xs sm:text-sm text-white transition hover:bg-white/20 flex-shrink-0"
          >
            <Home size={14} className="sm:w-4 sm:h-4" />
            <span className="hidden sm:inline">Home</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex flex-wrap items-center justify-center gap-1 lg:gap-2 flex-1 mx-2">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex items-center gap-1 lg:gap-2 rounded-full bg-white/10 px-2 lg:px-4 py-2 text-xs lg:text-sm text-white transition hover:bg-white/20 whitespace-nowrap"
              >
                <Icon size={14} className="lg:w-4 lg:h-4" />
                <span className="hidden lg:inline">{label}</span>
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden inline-flex items-center justify-center rounded-full bg-white/10 p-2 text-white transition hover:bg-white/20"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
            {navLinks.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                className="inline-flex flex-col sm:flex-row items-center gap-1 rounded-xl bg-white/10 px-2 py-2 text-center text-xs sm:text-sm text-white transition hover:bg-white/20"
              >
                <Icon size={16} />
                <span>{label}</span>
              </Link>
            ))}
          </div>
        )}
      </nav>
    </header>
  );
};

export default Navbar;
