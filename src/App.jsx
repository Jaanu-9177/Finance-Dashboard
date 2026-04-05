import { useState, useEffect } from "react";
import ForgotPassword from "./components/Auth/ForgotPassword";
import ResetPassword from "./components/Auth/ResetPassword";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
  useLocation,
  useNavigate,
} from "react-router-dom";
import { useAuthStore } from "./store/authStore";
import { useFinanceStore } from "./store/financeStore";
import Sidebar from "./components/Layout/Sidebar";
import Navbar from "./components/Layout/Navbar";
import DashboardPage from "./pages/Dashboard";
import TransactionsPage from "./pages/Transactions";
import Profile from "./pages/Profile";
import Login from "./components/Auth/Login";
import Register from "./components/Auth/Register";
import ProtectedRoute from "./components/Auth/ProtectedRoute";

function AppContent() {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAuthenticated, isLoading, initializeAuth } = useAuthStore();
  const { role, darkMode, transactions, initializeTransactions } =
    useFinanceStore();
  const [activeView, setActiveView] = useState("dashboard");

  // Initialize on mount
  useEffect(() => {
    const init = async () => {
      await initializeAuth();
      await initializeTransactions();
    };
    init();
  }, []);

  //Sync active view with route
  useEffect(() => {
    const path = location.pathname;
    if (path.includes("/transactions")) {
      setActiveView("transactions");
    } else if (path.includes("/dashboard") || path === "/") {
      setActiveView("dashboard");
    } else if (path.includes("/profile")) {
      setActiveView("profile");
    }
  }, [location]);



  // Handle navigation from sidebar
  const handleNavigation = (view) => {
    setActiveView(view);
    if (view === "dashboard") {
      navigate("/dashboard");
    } else if (view === "transactions") {
      navigate("/transactions");
    } else if (view === "profile") {
      navigate("/profile");
    }
  };

  // Set dark mode theme
  useEffect(() => {
    if (darkMode) {
      document.documentElement.setAttribute("data-bs-theme", "dark");
    } else {
      document.documentElement.setAttribute("data-bs-theme", "light");
    }
  }, [darkMode]);

  // Show loading screen
  if (isLoading) {
    return (
      <div className="d-flex align-items-center justify-content-center min-vh-100 bg-light">
        <div className="text-center">
          <div
            className="spinner-border text-primary mb-3"
            style={{ width: "3rem", height: "3rem" }}
            role="status"
          >
            <span className="visually-hidden">Loading...</span>
          </div>
          <h5 className="text-muted">Loading FinDash...</h5>
        </div>
      </div>
    );
  }

  // Redirect to login if not authenticated
  if (!isAuthenticated) {
    return (
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password" element={<ResetPassword />} />
        <Route path="*" element={<Navigate to="/login" replace />} />
      </Routes>
    );
  }

  return (
    <div className="d-flex h-100 overflow-hidden">
      <Sidebar activeView={activeView} setActiveView={handleNavigation} />
      <div className="d-flex flex-column flex-grow-1 overflow-hidden">
        <Navbar />
        <main className="flex-grow-1 overflow-auto p-3 p-md-4 bg-light">
          <div className="container-fluid p-0" style={{ maxWidth: "1400px" }}>
            <Routes>
              <Route path="/" element={<Navigate to="/dashboard" replace />} />
              <Route path="/dashboard" element={<DashboardPage />} />
              <Route path="/transactions" element={<TransactionsPage />} />
              <Route path="/profile" element={<Profile />} />
              <Route path="*" element={<Navigate to="/dashboard" replace />} />
            </Routes>
          </div>
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}
