import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { User, LogOut, Settings, ChevronDown, Moon, Sun } from "lucide-react";
import { useAuthStore } from "../../store/authStore";
import { useFinanceStore } from "../../store/financeStore";

export default function Navbar() {
  const navigate = useNavigate();
  const { user, logout, updateUserRole } = useAuthStore();
  const { role, setRole, darkMode, toggleDarkMode } = useFinanceStore();
  const [showDropdown, setShowDropdown] = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };
  const handleRoleChange = (newRole) => {
    setRole(newRole);
    updateUserRole(newRole);
    setShowDropdown(false);
  };

  return (
    <nav
      className="navbar navbar-expand bg-body border-bottom sticky-top px-3 px-md-4 py-2"
      style={{ zIndex: 1030 }}
    >
      <div className="container-fluid d-flex justify-content-end gap-3">
        {/* Dark/Light Toggle */}
        <button
          className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
          style={{ width: "38px", height: "38px", borderRadius: "50%" }}
          onClick={toggleDarkMode}
          title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
        >
          {darkMode ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {/* Role Switcher (Admin Only) */}
        {user?.role === "admin" && (
          <div className="dropdown">
            <button
              className="btn btn-outline-secondary d-flex align-items-center gap-2 dropdown-toggle"
              onClick={() => setShowDropdown(!showDropdown)}
            >
              <Settings size={16} />{" "}
              <span className="d-none d-sm-inline">Viewing as:</span>{" "}
              <span className="fw-semibold text-capitalize">{role}</span>
            </button>
            <ul
              className={`dropdown-menu dropdown-menu-end ${showDropdown ? "show" : ""}`}
            >
              <li>
                <button
                  className={`dropdown-item d-flex align-items-center gap-2 ${role === "admin" ? "active" : ""}`}
                  onClick={() => handleRoleChange("admin")}
                >
                  Admin (Full Access)
                </button>
              </li>
              <li>
                <button
                  className={`dropdown-item d-flex align-items-center gap-2 ${role === "viewer" ? "active" : ""}`}
                  onClick={() => handleRoleChange("viewer")}
                >
                  Viewer (Read Only)
                </button>
              </li>
            </ul>
          </div>
        )}

        {/* User Menu */}
        <div className="dropdown">
          <button
            className="btn btn-light d-flex align-items-center gap-2 dropdown-toggle"
            onClick={() => setShowUserMenu(!showUserMenu)}
          >
            <div
              className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: "32px", height: "32px" }}
            >
              <User size={16} />
            </div>
            <span className="d-none d-md-inline fw-semibold">{user?.name}</span>
            <ChevronDown size={16} />
          </button>
          <ul
            className={`dropdown-menu dropdown-menu-end ${showUserMenu ? "show" : ""}`}
            style={{ minWidth: "200px" }}
          >
            <li className="px-3 py-2 border-bottom">
              <div className="small text-muted">Signed in as</div>
              <div className="fw-semibold text-truncate">{user?.email}</div>
              <span
                className={`badge ${user?.role === "admin" ? "bg-primary" : "bg-secondary"} text-capitalize mt-1`}
              >
                {user?.role}
              </span>
            </li>
            <li>
              <button
                className="dropdown-item d-flex align-items-center gap-2"
                onClick={() => {
                  navigate("/profile");
                  setShowUserMenu(false);
                }}
              >
                <User size={16} /> Profile
              </button>
            </li>
            <li>
              <hr className="dropdown-divider" />
            </li>
            <li>
              <button
                className="dropdown-item d-flex align-items-center gap-2 text-danger"
                onClick={handleLogout}
              >
                <LogOut size={16} /> Logout
              </button>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}


