import { useState, useEffect } from "react";
import axios from "axios";
import { toast } from "react-hot-toast";
import {
  Package,
  Clock,
  CheckCircle,
  XCircle,
  AlertCircle,
  AlertTriangle,
} from "lucide-react";

const HospitalRequests = () => {
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [processingId, setProcessingId] = useState(null);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    fetchRequests();
  }, []);

  const fetchRequests = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get(
        "/api/lab_technician/hospital-requests",
        {
          withCredentials: true,
        },
      );
      setRequests(data.data || []);
    } catch (error) {
      console.error("Error fetching requests:", error);
      toast.error("Failed to load requests");
      setRequests([]);
    } finally {
      setLoading(false);
    }
  };

  const updateRequestStatus = async (requestId, newStatus) => {
    if (newStatus === "Fulfilled") {
      const confirm = window.confirm(
        "Issue blood from inventory? This will reduce stock permanently.",
      );
      if (!confirm) return;
    }

    setProcessingId(requestId);

    try {
      const { data } = await axios.put(
        `/api/lab_technician/hospital-requests/${requestId}/status`,
        { status: newStatus },
        { withCredentials: true },
      );

      if (data.success) {
        toast.success(data.msg);
        fetchRequests();
      }
    } catch (error) {
      const msg = error.response?.data?.msg || "Operation failed";
      toast.error(msg);
    } finally {
      setProcessingId(null);
    }
  };

  const getStatus = (status) => {
    const map = {
      Pending: { icon: Clock, color: "text-yellow-600", bg: "bg-yellow-100" },
      Fulfilled: {
        icon: CheckCircle,
        color: "text-green-600",
        bg: "bg-green-100",
      },
      Rejected: { icon: XCircle, color: "text-red-600", bg: "bg-red-100" },
    };
    return (
      map[status] || {
        icon: AlertCircle,
        color: "text-gray-600",
        bg: "bg-gray-100",
      }
    );
  };

  const filteredRequests = requests.filter((r) =>
    filter === "All" ? true : r.status === filter,
  );

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-red-600"></div>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-4xl font-black text-gray-900 dark:text-white">
            Hospital Blood Requests
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">
            Approve or reject blood supply requests with real-time inventory
            control
          </p>
        </div>
        <button
          onClick={fetchRequests}
          className="px-6 py-3 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl shadow-lg flex items-center gap-3 transition"
        >
          <Package className="w-5 h-5" />
          Refresh Requests
        </button>
      </div>

      {/* Filter Tabs */}
      <div className="flex gap-4 flex-wrap">
        {["All", "Pending", "Fulfilled", "Rejected"].map((f) => {
          const count = requests.filter((r) => r.status === f).length;
          return (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-6 py-3 rounded-xl font-bold transition ${
                filter === f
                  ? "bg-red-600 text-white"
                  : "bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-300 dark:hover:bg-gray-600"
              }`}
            >
              {f} {f !== "All" && <span className="ml-2">({count})</span>}
            </button>
          );
        })}
      </div>

      {/* Requests List */}
      <div className="space-y-6">
        {filteredRequests.length === 0 ? (
          <div className="text-center py-20 bg-gray-50 dark:bg-gray-800 rounded-2xl">
            <Package className="w-20 h-20 text-gray-400 mx-auto mb-4" />
            <p className="text-xl text-gray-500">No requests found</p>
          </div>
        ) : (
          filteredRequests.map((req) => {
            const Status = getStatus(req.status);
            return (
              <div
                key={req._id}
                className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 border-l-8 border-gray-300 hover:border-red-500 transition-all"
              >
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-4">
                      <Status.icon className={`w-8 h-8 ${Status.color}`} />
                      <div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {req.hospitalName}
                        </h3>
                        <p className="text-gray-600">
                          by {req.requestedBy?.name || "Unknown"}
                        </p>
                      </div>
                      <span
                        className={`px-4 py-2 rounded-full text-sm font-bold ${Status.bg} ${Status.color}`}
                      >
                        {req.status}
                      </span>
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-6">
                      <div>
                        <p className="text-sm text-gray-500">Blood Type</p>
                        <p className="text-3xl font-black text-red-600">
                          {req.bloodType}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Units Requested</p>
                        <p className="text-3xl font-black text-gray-800 dark:text-white">
                          {req.quantityRequested}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Request Date</p>
                        <p className="font-bold">
                          {new Date(
                            req.requestDate || req.createdAt,
                          ).toLocaleDateString()}
                        </p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-500">Urgency</p>
                        <p className="font-bold text-orange-600">
                          {req.urgency || "Normal"}
                        </p>
                      </div>
                    </div>

                    {req.remarks && (
                      <div className="mt-6 p-4 bg-blue-50 dark:bg-blue-900/30 rounded-xl">
                        <p className="font-medium text-blue-800 dark:text-blue-200">
                          Remarks: {req.remarks}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* Action Buttons */}
                  {req.status === "Pending" && (
                    <div className="flex flex-col gap-4 ml-8">
                      <button
                        onClick={() =>
                          updateRequestStatus(req._id, "Fulfilled")
                        }
                        disabled={processingId === req._id}
                        className="px-8 py-4 bg-green-600 hover:bg-green-700 disabled:bg-green-400 text-white font-bold rounded-xl flex items-center justify-center gap-3 shadow-lg transition"
                      >
                        {processingId === req._id ? (
                          <div className="w-5 h-5 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
                        ) : (
                          <CheckCircle className="w-6 h-6" />
                        )}
                        Approve & Issue
                      </button>

                      <button
                        onClick={() => updateRequestStatus(req._id, "Rejected")}
                        className="px-8 py-4 bg-red-600 hover:bg-red-700 text-white font-bold rounded-xl flex items-center justify-center gap-3 shadow-lg transition"
                      >
                        <XCircle className="w-6 h-6" />
                        Reject
                      </button>
                    </div>
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
        {["Pending", "Fulfilled", "Rejected"].map((status) => (
          <div
            key={status}
            className="bg-white dark:bg-gray-800 p-6 rounded-2xl shadow-xl text-center"
          >
            <p className="text-gray-600 dark:text-gray-400">{status}</p>
            <p className="text-5xl font-black mt-3 text-gray-900 dark:text-white">
              {requests.filter((r) => r.status === status).length}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HospitalRequests;
