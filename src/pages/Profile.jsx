import { useState } from "react";
import { useAuthStore } from "../store/authStore";
import { User, Mail, Calendar, Shield } from "lucide-react";

export default function Profile() {
  const { user, updateProfile } = useAuthStore();
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState({ name: user?.name || "" });

  const handleSave = () => {
    updateProfile(formData);
    setIsEditing(false);
  };

  return (
    <div className="py-4">
      <div className="row justify-content-center">
        <div className="col-12 col-lg-8">
          <div className="card border-0 shadow-sm">
            <div className="card-header bg-transparent border-bottom d-flex justify-content-between align-items-center py-3">
              <h4 className="mb-0 fw-bold">Profile Settings</h4>
              {!isEditing ? (
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </button>
              ) : (
                <div className="d-flex gap-2">
                  <button
                    className="btn btn-outline-secondary btn-sm"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </button>
                  <button
                    className="btn btn-primary btn-sm"
                    onClick={handleSave}
                  >
                    Save Changes
                  </button>
                </div>
              )}
            </div>
            <div className="card-body p-4">
              <div className="text-center mb-4">
                <div
                  className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3"
                  style={{ width: "100px", height: "100px", fontSize: "40px" }}
                >
                  <User size={40} />
                </div>
                <h3 className="fw-bold mb-1">{user?.name}</h3>
                <span
                  className={`badge ${user?.role === "admin" ? "bg-primary" : "bg-secondary"} text-capitalize`}
                >
                  {user?.role}
                </span>
              </div>

              <div className="row g-3">
                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    Full Name
                  </label>
                  {isEditing ? (
                    <input
                      type="text"
                      className="form-control"
                      value={formData.name}
                      onChange={(e) =>
                        setFormData({ ...formData, name: e.target.value })
                      }
                    />
                  ) : (
                    <div className="d-flex align-items-center gap-2 p-2 bg-light rounded">
                      <User size={18} className="text-muted" />
                      <span>{user?.name}</span>
                    </div>
                  )}
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    Email Address
                  </label>
                  <div className="d-flex align-items-center gap-2 p-2 bg-light rounded">
                    <Mail size={18} className="text-muted" />
                    <span>{user?.email}</span>
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    Account Type
                  </label>
                  <div className="d-flex align-items-center gap-2 p-2 bg-light rounded">
                    <Shield size={18} className="text-muted" />
                    <span className="text-capitalize">{user?.role}</span>
                  </div>
                </div>

                <div className="col-md-6">
                  <label className="form-label text-muted small fw-semibold">
                    Member Since
                  </label>
                  <div className="d-flex align-items-center gap-2 p-2 bg-light rounded">
                    <Calendar size={18} className="text-muted" />
                    <span>
                      {new Date(user?.createdAt).toLocaleDateString()}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
