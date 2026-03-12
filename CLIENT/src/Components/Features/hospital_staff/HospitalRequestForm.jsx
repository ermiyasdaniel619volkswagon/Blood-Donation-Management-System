import React, { useState, useEffect } from "react"; // Added useEffect for potential future use
import axios from "axios";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

// Default export React component
export default function HospitalRequestForm() {
  const [form, setForm] = useState({
    // hospitalName and requestDate REMOVED from state
    bloodType: "O+",
    quantityRequested: "",
    remarks: "",
  });
  const [loading, setLoading] = useState(false);

  // State to potentially store the auto-filled info for display
  const [autoInfo, setAutoInfo] = useState({
    hospitalName: "Loading Hospital Name...",
    requestDate: new Date().toLocaleDateString(), // Use current date for display
  });

  const bloodTypes = ["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"];

  // Placeholder function to fetch the user's name (hospital name) on component load
  useEffect(() => {
    // In a real application, you would fetch the user profile here
    // For this example, we use a placeholder until you integrate the /me route
    const fetchHospitalInfo = async () => {
      // You would typically call axios.get('/api/hospital_staff/me') here
      await new Promise((resolve) => setTimeout(resolve, 500)); // Simulate loading
      setAutoInfo({
        hospitalName: "Central Blood Bank Dispatch", // Placeholder name
        requestDate: new Date().toLocaleDateString(),
      });
    };
    fetchHospitalInfo();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    // REMOVED: hospitalName and requestDate validation
    if (!form.bloodType) return "Blood type is required.";
    if (!form.quantityRequested || Number(form.quantityRequested) <= 0)
      return "Quantity requested must be a number greater than 0.";
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const err = validate();
    if (err) {
      toast.error(err);
      return;
    }

    setLoading(true);
    try {
      const payload = {
        // REMOVED: hospitalName and requestDate from payload
        bloodType: form.bloodType,
        quantityRequested: Number(form.quantityRequested),
        remarks: form.remarks?.trim() || undefined,
      };

      // NOTE: The backend will automatically add hospitalName and requestDate
      const res = await axios.post(
        "http://localhost:5000/api/hospital_staff/requests",
        payload,
        { withCredentials: true },
      );

      if (res?.data?.success) {
        toast.success(res.data.message || "Request created successfully!");
        // clear form
        setForm({
          bloodType: "O+",
          quantityRequested: "",
          remarks: "",
        });
      } else {
        toast.error(res?.data?.message || "Unexpected response from server.");
      }
    } catch (error) {
      const msg =
        error?.response?.data?.message ||
        error?.message ||
        "Server error. Could not create hospital request.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mx-auto lg:p-4">
      <ToastContainer
        position="top-right"
        hideProgressBar={false}
        newestOnTop
        theme="dark"
      />

      <div className="bg-gray-900 shadow-2xl rounded-2xl p-6 md:p-10 border border-red-900/50">
        {/* Header Section */}
        <div className="flex items-center mb-8 border-b border-red-900 pb-4">
          <span className="p-2 bg-red-700 rounded-full mr-4 shadow-lg">
            {/* SVG icon remains... */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6 text-white"
              viewBox="0 0 24 24"
              fill="currentColor"
            >
              <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
            </svg>
          </span>
          <h2 className="text-3xl font-extrabold text-red-500 tracking-wide">
            EMERGENCY BLOOD REQUEST
          </h2>
        </div>

        {/* New: Auto-filled Information Display */}
        <div className="bg-red-900/40 p-4 rounded-lg mb-6 shadow-inner text-sm">
          <p className="text-red-300 font-medium mb-1">
            Requesting Hospital:{" "}
            <span className="text-white font-bold">
              {autoInfo.hospitalName}
            </span>
          </p>
          <p className="text-red-300 font-medium">
            Submission Date:{" "}
            <span className="text-white font-bold">{autoInfo.requestDate}</span>
            <span className="ml-3 text-xs opacity-70">
              (Automatically set by server)
            </span>
          </p>
        </div>

        {/* Form Fields */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* REMOVED: Hospital Name Input */}
          {/* REMOVED: Request Date Input */}

          {/* Blood Type and Quantity Group (Combined/Adjusted for better flow) */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-red-300 mb-1">
                Blood Type<span className="text-red-500"> *</span>
              </label>
              <select
                name="bloodType"
                value={form.bloodType}
                onChange={handleChange}
                className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition duration-150 ease-in-out shadow-inner appearance-none pr-8"
              >
                {bloodTypes.map((bt) => (
                  <option key={bt} value={bt}>
                    {bt}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-red-300 mb-1">
                Quantity Requested (Units)
                <span className="text-red-500"> *</span>
              </label>
              <input
                name="quantityRequested"
                value={form.quantityRequested}
                onChange={handleChange}
                type="number"
                min="1"
                placeholder="e.g. 10"
                className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition duration-150 ease-in-out shadow-inner"
              />
            </div>
          </div>

          {/* Remarks Textarea */}
          <div>
            <label className="block text-sm font-medium text-red-300 mb-1">
              Remarks (Reason for Request)
            </label>
            <textarea
              name="remarks"
              value={form.remarks}
              onChange={handleChange}
              rows={4}
              placeholder="Optional notes (e.g. urgent surgery, specific patient ID, contact person)"
              className="w-full px-4 py-3 border border-gray-700 bg-gray-800 text-white rounded-lg placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-red-600 focus:border-red-600 transition duration-150 ease-in-out shadow-inner"
            />
          </div>

          {/* Submit Button */}
          <div className="flex items-center justify-end pt-8">
            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center gap-2 bg-red-700 text-white font-extrabold text-lg px-8 py-3 rounded-xl shadow-red-700/50 shadow-2xl transition-all duration-300 hover:bg-red-600 disabled:opacity-50 disabled:cursor-not-allowed focus:outline-none focus:ring-4 focus:ring-red-500/50 transform hover:scale-[1.02] active:scale-[0.98]"
            >
              {loading ? (
                // SVG spinner...
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                  ></path>
                </svg>
              ) : (
                <span>Send Urgent Request</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
