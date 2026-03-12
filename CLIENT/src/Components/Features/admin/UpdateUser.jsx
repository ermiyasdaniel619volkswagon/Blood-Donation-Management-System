import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";
import { X, Save, Loader2 } from "lucide-react";

const ALLOWED_ROLES = [
  "admin",
  "nurse",
  "lab_technician",
  "post_counselor",
  "hospital_staff",
  "donor",
];

// Format role for dropdown
const formatRole = (role) => {
  return role.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

const inputStyle =
  "w-full p-3 border border-gray-300 rounded-lg bg-white text-gray-900 shadow-sm focus:border-red-500 focus:ring-2 focus:ring-red-500 transition duration-150";

const UpdateUser = ({ user, onClose, onUserUpdated }) => {
  // Initialize state with phone added
  const [formData, setFormData] = useState({
    name: user.name || "",
    email: user.email || "",
    role: user.role || "donor",
    phone: user.phone || "",
    password: "",
  });

  const [isLoading, setIsLoading] = useState(false);

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Submit update
  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      if (!formData.name || !formData.email || !formData.role) {
        toast.error("Name, Email, and Role are required.");
        setIsLoading(false);
        return;
      }

      // Optional password validation
      if (formData.password && formData.password.length < 8) {
        toast.error("Password must be at least 8 characters.");
        setIsLoading(false);
        return;
      }

      // Validate phone (E.164 minimal front-end check)
      if (formData.phone && !/^\+?[1-9]\d{1,14}$/.test(formData.phone)) {
        toast.error("Phone number must be in valid international format.");
        setIsLoading(false);
        return;
      }

      const updateData = {
        name: formData.name,
        email: formData.email,
        role: formData.role,
        phone: formData.phone,
      };

      if (formData.password) {
        updateData.password = formData.password;
      }

      const res = await axios.put(`/api/admins/users/${user._id}`, updateData, {
        withCredentials: true,
      });

      toast.success(`User '${res.data.name}' updated successfully!`);
      onUserUpdated(res.data);
      onClose();
    } catch (err) {
      console.error(err);
      toast.error(
        err.response?.data?.msg || "Failed to update user. Server error.",
      );
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-gray-900 bg-opacity-75 transition-opacity"
        onClick={() => {
          toast.info("Edit cancelled");
          onClose();
        }}
      ></div>

      <div className="flex items-center justify-center min-h-screen p-4">
        <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg relative">
          <div className="p-6 border-b border-gray-200 flex justify-between items-center">
            <h2 className="text-2xl font-bold text-gray-900">
              Edit User: {user.name}
            </h2>
            <button
              onClick={() => {
                toast.info("Edit cancelled");
                onClose();
              }}
              className="text-gray-400 hover:text-gray-600"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {/* Name */}
            <div>
              <label className="label">
                <span className="label-text font-medium">Name</span>
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            {/* Email */}
            <div>
              <label className="label">
                <span className="label-text font-medium">Email</span>
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className={inputStyle}
                required
              />
            </div>

            {/* Phone (NEW) */}
            <div>
              <label className="label">
                <span className="label-text font-medium">Phone Number</span>
              </label>
              <input
                type="text"
                name="phone"
                placeholder="+1234567890"
                value={formData.phone}
                onChange={handleChange}
                className={inputStyle}
              />
            </div>

            {/* Role */}
            <div>
              <label className="label">
                <span className="label-text font-medium">Role</span>
              </label>
              <select
                name="role"
                value={formData.role}
                onChange={handleChange}
                className={inputStyle + " appearance-none"}
                required
              >
                {ALLOWED_ROLES.map((role) => (
                  <option key={role} value={role}>
                    {formatRole(role)}
                  </option>
                ))}
              </select>
            </div>

            {/* Password */}
            <div>
              <label className="label">
                <span className="label-text font-medium">
                  New Password (optional)
                </span>
              </label>
              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="********"
                className={inputStyle}
              />
            </div>

            {/* Submit */}
            <div className="pt-4 border-t border-gray-200">
              <button
                type="submit"
                disabled={isLoading}
                className={`w-full py-3 px-4 rounded-lg text-white font-semibold flex items-center justify-center gap-3
                  ${
                    isLoading
                      ? "bg-gray-400"
                      : "bg-green-600 hover:bg-green-700"
                  }`}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="animate-spin h-5 w-5" /> Updating...
                  </>
                ) : (
                  <>
                    <Save className="h-5 w-5" /> Save Changes
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
};

export default UpdateUser;
