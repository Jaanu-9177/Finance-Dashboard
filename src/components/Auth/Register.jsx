import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { Wallet, Mail, Lock, User, Eye, EyeOff, Shield } from "lucide-react";

export default function Register() {
  const navigate = useNavigate();
  const { register, isLoading, error, clearError } = useAuthStore();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "viewer",
  });
  const [showPassword, setShowPassword] = useState(false);
  const [validationErrors, setValidationErrors] = useState({});

  const validateForm = () => {
    const errors = {};
    if (formData.password.length < 6) errors.password = "Min 6 characters";
    if (formData.password !== formData.confirmPassword)
      errors.confirmPassword = "Passwords mismatch";
    if (!formData.email.includes("@")) errors.email = "Invalid email";
    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      await register(
        formData.name,
        formData.email,
        formData.password,
        formData.role,
      );
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center p-4">
      <div
        className="auth-card card border-0 shadow-lg"
        style={{ maxWidth: "500px", width: "100%" }}
      >
        <div className="card-body p-5">
          <div className="text-center mb-4">
            <div className="bg-primary d-inline-flex p-3 rounded-3 mb-3">
              <Wallet size={32} className="text-white" />
            </div>
            <h2 className="fw-bold mb-2">Create Account</h2>
            <p className="text-muted mb-0">Join FinDash today</p>
          </div>

          {error && (
            <div
              className="alert alert-danger d-flex align-items-center gap-2"
              role="alert"
            >
              <span>{error}</span>
              <button
                type="button"
                className="btn-close ms-auto"
                onClick={clearError}
              ></button>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label fw-semibold">Full Name</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <User size={18} className="text-muted" />
                </span>
                <input
                  type="text"
                  className="form-control border-start-0"
                  placeholder="John Doe"
                  value={formData.name}
                  onChange={(e) =>
                    setFormData({ ...formData, name: e.target.value })
                  }
                  required
                />
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <Mail size={18} className="text-muted" />
                </span>
                <input
                  type="email"
                  className={`form-control border-start-0 ${validationErrors.email ? "is-invalid" : ""}`}
                  placeholder="you@example.com"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  required
                />
                {validationErrors.email && (
                  <div className="invalid-feedback">
                    {validationErrors.email}
                  </div>
                )}
              </div>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Account Role</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <Shield size={18} className="text-muted" />
                </span>
                <select
                  className="form-select border-start-0"
                  value={formData.role}
                  onChange={(e) =>
                    setFormData({ ...formData, role: e.target.value })
                  }
                >
                  <option value="viewer">Viewer (Read-only)</option>
                  <option value="admin">Admin (Full Access)</option>
                </select>
              </div>
              <small className="text-muted">
                Note: Admin accounts have full CRUD permissions.
              </small>
            </div>

            <div className="mb-3">
              <label className="form-label fw-semibold">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`form-control border-start-0 ${validationErrors.password ? "is-invalid" : ""}`}
                  placeholder="Min 6 characters"
                  value={formData.password}
                  onChange={(e) =>
                    setFormData({ ...formData, password: e.target.value })
                  }
                  required
                />
                <button
                  type="button"
                  className="btn btn-outline-secondary border-start-0"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {validationErrors.password && (
                <div className="invalid-feedback d-block">
                  {validationErrors.password}
                </div>
              )}
            </div>

            <div className="mb-4">
              <label className="form-label fw-semibold">Confirm Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <Lock size={18} className="text-muted" />
                </span>
                <input
                  type={showPassword ? "text" : "password"}
                  className={`form-control border-start-0 ${validationErrors.confirmPassword ? "is-invalid" : ""}`}
                  placeholder="Re-enter password"
                  value={formData.confirmPassword}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      confirmPassword: e.target.value,
                    })
                  }
                  required
                />
              </div>
              {validationErrors.confirmPassword && (
                <div className="invalid-feedback d-block">
                  {validationErrors.confirmPassword}
                </div>
              )}
            </div>

            <div className="form-check mb-4">
              <input
                className="form-check-input"
                type="checkbox"
                id="terms"
                required
              />
              <label className="form-check-label text-muted" htmlFor="terms">
                I agree to the{" "}
                <a href="#" className="text-primary">
                  Terms
                </a>{" "}
                &{" "}
                <a href="#" className="text-primary">
                  Privacy Policy
                </a>
              </label>
            </div>

            <button
              type="submit"
              className="btn btn-primary w-100 py-2 mb-3"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Creating...
                </>
              ) : (
                "Create Account"
              )}
            </button>

            <div className="text-center text-muted">
              Already have an account?{" "}
              <Link
                to="/login"
                className="text-primary fw-semibold text-decoration-none"
              >
                Sign in
              </Link>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}