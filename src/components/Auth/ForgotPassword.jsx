import { useState } from "react";
import { Link } from "react-router-dom";
import { useAuthStore } from "../../store/authStore";
import { Mail, ArrowLeft, CheckCircle } from "lucide-react";

export default function ForgotPassword() {
  const { requestPasswordReset, isLoading, error, clearError, resetToken } =
    useAuthStore();
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await requestPasswordReset(email);
      setSuccess(true);
    } catch (err) {
      console.error(err);
    }
  };

  if (success) {
    return (
      <div className="auth-bg d-flex align-items-center justify-content-center p-4">
        <div
          className="auth-card card border-0 shadow-lg text-center p-5"
          style={{ maxWidth: "450px", width: "100%" }}
        >
          <div className="bg-success bg-opacity-10 d-inline-flex p-4 rounded-circle mb-3">
            <CheckCircle size={48} className="text-success" />
          </div>
          <h3 className="fw-bold mb-2">Check Your Email</h3>
          <p className="text-muted mb-4">
            We've sent a password reset link to <strong>{email}</strong>
          </p>
          <div className="alert alert-info mb-4">
            <small>
              🔗 <strong>Reset Token:</strong> {resetToken}
            </small>
            <br />
            <Link
              to={`/reset-password?token=${resetToken}`}
              className="btn btn-sm btn-outline-primary mt-2"
            >
              Use Reset Link
            </Link>
          </div>
          <Link to="/login" className="btn btn-outline-secondary w-100">
            Back to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="auth-bg d-flex align-items-center justify-content-center p-4">
      <div
        className="auth-card card border-0 shadow-lg"
        style={{ maxWidth: "450px", width: "100%" }}
      >
        <div className="card-body p-5">
          <Link
            to="/login"
            className="d-inline-flex align-items-center gap-2 text-muted mb-4 text-decoration-none"
          >
            <ArrowLeft size={18} /> Back to Login
          </Link>
          <h3 className="fw-bold mb-2">Forgot Password?</h3>
          <p className="text-muted mb-4">
            Enter your email and we'll send you a reset link.
          </p>

          {error && <div className="alert alert-danger">{error}</div>}

          <form onSubmit={handleSubmit}>
            <div className="mb-4">
              <label className="form-label fw-semibold">Email Address</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0">
                  <Mail size={18} className="text-muted" />
                </span>
                <input
                  type="email"
                  className="form-control border-start-0"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <button
              type="submit"
              className="btn btn-primary w-100 py-2"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <span className="spinner-border spinner-border-sm me-2"></span>
                  Sending...
                </>
              ) : (
                "Send Reset Link"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
