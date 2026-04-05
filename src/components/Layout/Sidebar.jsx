import { LayoutDashboard, List, User, Wallet } from "lucide-react";
import { useAuthStore } from "../../store/authStore";

export default function Sidebar({ activeView, setActiveView }) {
  const { user } = useAuthStore();

  const menuItems = [
    {
      id: "dashboard",
      label: "Dashboard",
      icon: LayoutDashboard,
      path: "/dashboard",
    },
    {
      id: "transactions",
      label: "Transactions",
      icon: List,
      path: "/transactions",
    },
    {
      id: "profile",
      label: "Profile",
      icon: User,
      path: "/profile",
    },
  ];

  return (
    <div
      className="d-none d-md-flex flex-column bg-dark text-white h-screen sticky-top"
      style={{ width: "260px", minWidth: "260px" }}
    >
      {/* Logo */}
      <div className="p-4 border-bottom border-secondary">
        <div className="d-flex align-items-center gap-3">
          <div className="bg-primary p-2 rounded-3">
            <Wallet size={24} className="text-white" />
          </div>
          <h4 className="mb-0 fw-bold">FinDash</h4>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-grow-1 p-3">
        <div className="d-flex flex-column gap-2">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeView === item.id;

            return (
              <button
                key={item.id}
                onClick={() => setActiveView(item.id)}
                className={`btn d-flex align-items-center gap-3 px-3 py-3 text-start ${
                  isActive ? "btn-primary" : "btn-dark text-white border-0"
                }`}
                style={{
                  borderRadius: "8px",
                  fontWeight: isActive ? "600" : "400",
                }}
              >
                <Icon size={20} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* User Info */}
      <div className="p-3 border-top border-secondary">
        <div className="d-flex align-items-center gap-3 p-2 rounded-3 bg-dark-subtle">
          <div className="bg-primary bg-opacity-25 p-2 rounded-circle">
            <User size={20} className="text-primary" />
          </div>
          <div className="flex-grow-1 overflow-hidden">
            <div className="fw-semibold text-truncate small">{user?.name}</div>
            <div className="text-muted small text-truncate">{user?.email}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
