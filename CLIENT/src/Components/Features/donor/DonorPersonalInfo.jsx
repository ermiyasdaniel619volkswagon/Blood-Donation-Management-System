
import React, { useState, useEffect } from "react";
import axios from "axios";
// Import the necessary icons
import { User, Calendar, MapPin, Phone, CreditCard } from "lucide-react";

// Utility function to fetch the JWT token from storage (e.g., localStorage)
const getToken = () => localStorage.getItem("token");

const DonorPersonalInfo = () => {
  const [info, setInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchInfo = async () => {
      const token = getToken();
      if (!token) {
        setError("You must be logged in to view your info.");
        setLoading(false);
        return;
      }

      try {
        // Hitting the new endpoint
        const response = await axios.get("/api/donor/me/personal-info", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        setInfo(response.data.data);
      } catch (err) {
        console.error("Fetch error:", err);
        // The 404 handler from the controller
        if (err.response && err.response.status === 404) {
          setError("Your personal information is not fully registered.");
        } else {
          setError("Failed to fetch personal information.");
        }
      } finally {
        setLoading(false);
      }
    };

    fetchInfo();
  }, []);

  // --- Loading, Error, and Missing Info States ---
  if (loading) {
    return (
      <div className="p-8 max-w-lg mx-auto bg-gray-50 rounded-lg shadow-xl animate-pulse text-center">
        <div className="h-4 bg-gray-200 rounded w-1/4 mx-auto mb-4"></div>
        <div className="h-10 bg-gray-300 rounded w-full"></div>
        <p className="mt-4 text-gray-500">Loading personal data...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="p-8 max-w-lg mx-auto bg-red-50 border border-red-300 rounded-lg text-red-700 text-center shadow-md">
        <p className="font-semibold text-lg">⚠️ Error: {error}</p>
        {error === "Your personal information is not fully registered." && (
          <p className="mt-2 text-sm">
            Please ask the nurse to complete your registration.
          </p>
        )}
      </div>
    );
  }

  if (!info) {
    return (
      <div className="p-4 max-w-lg mx-auto text-gray-700 bg-yellow-100 rounded-lg shadow-md">
        No data available.
      </div>
    );
  }
  // -----------------------------------------------

  // Helper function for consistent data display rows
  const DataRow = ({ icon, title, value }) => (
    <div className="flex items-start py-2 border-b border-gray-100 last:border-b-0">
      <div className="flex-shrink-0 mr-3 text-indigo-500">
        {React.createElement(icon, { size: 20 })}
      </div>
      <div>
        <span className="font-semibold text-sm block text-gray-500">
          {title}
        </span>
        <span className="text-gray-800 font-medium">{value}</span>
      </div>
    </div>
  );

  return (
    <div className="bg-white shadow-2xl hover:shadow-indigo-300/50 transition-shadow duration-300 rounded-xl p-8 max-w-xl mx-auto border-t-4 border-indigo-600">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-extrabold text-gray-900 flex items-center justify-center">
          <User size={30} className="mr-3 text-indigo-600" />
          My Personal Profile
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Details as recorded by the hospital staff.
        </p>
      </div>

      {/* Donor Number Card (Highlighted) */}
      <div className="bg-indigo-50 p-4 mb-6 rounded-lg flex items-center justify-between shadow-inner">
        <div className="flex items-center">
          <CreditCard size={24} className="text-indigo-600 mr-3" />
          <span className="font-semibold text-base text-indigo-700">
            Donor Registration ID:
          </span>
        </div>
        <span className="text-2xl font-extrabold text-indigo-900 tracking-wider">
          {info.donorNumber}
        </span>
      </div>

      {/* Main Info Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6 gap-y-2">
        <DataRow
          icon={User}
          title="Full Name"
          value={`${info.title} ${info.fatherName} ${info.surname}`}
        />

        <DataRow
          icon={Calendar}
          title="Date of Birth (Sex)"
          value={`${info.dateOfBirth} (${info.sex})`}
        />
      </div>

      {/* Address Section */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="font-bold text-lg text-gray-700 mb-3 flex items-center">
          <MapPin size={20} className="mr-2 text-red-500" />
          Registered Address
        </h3>
        <p className="bg-gray-50 p-3 rounded-md text-gray-800 font-mono text-sm shadow-inner">
          **Kebele:** {info.address.kebele}, **Woreda:** {info.address.woreda}
          <br />
          **Zone:** {info.address.zone}, **Region:** {info.address.region}
        </p>
      </div>

      {/* Contact Section */}
      <div className="mt-6 pt-4 border-t border-gray-200">
        <h3 className="font-bold text-lg text-gray-700 mb-3 flex items-center">
          <Phone size={20} className="mr-2 text-green-500" />
          Contact Information
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="p-3 bg-green-50 rounded-md">
            <span className="font-semibold text-sm block text-gray-600">
              Mobile
            </span>
            <span className="text-green-800 font-mono font-medium">
              {info.contact.mobile || "Not Provided"}
            </span>
          </div>
          <div className="p-3 bg-green-50 rounded-md">
            <span className="font-semibold text-sm block text-gray-600">
              Telephone
            </span>
            <span className="text-green-800 font-mono font-medium">
              {info.contact.telephone || "N/A"}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DonorPersonalInfo;
