import React, { useState, useEffect } from "react";
import axios from "axios";
import {
  List,
  Loader2,
  Users,
  Search,
  ChevronUp,
  ChevronDown,
  User,
  HeartHandshake,
  Stethoscope,
  Edit,
  Trash2,
  Clock3,
} from "lucide-react";
import { toast } from "react-toastify";
import UpdateUser from "./updateUser";

const formatRole = (role) => {
  return role.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase());
};

const getRoleStyle = (role) => {
  switch (role) {
    case "admin":
      return "bg-red-500/10 text-red-600 dark:bg-red-800/30 dark:text-red-400 border border-red-500/20";
    case "donor":
      return "bg-blue-500/10 text-blue-600 dark:bg-blue-800/30 dark:text-blue-400 border border-blue-500/20";
    case "nurse":
    case "lab_technician":
    case "post_counselor":
    case "hospital_staff":
      return "bg-green-500/10 text-green-600 dark:bg-green-800/30 dark:text-green-400 border border-green-500/20";
    default:
      return "bg-gray-500/10 text-gray-600 dark:bg-gray-700/30 dark:text-gray-400 border border-gray-500/20";
  }
};

const TableSkeleton = () => (
  <div className="animate-pulse">
    {[...Array(5)].map((_, i) => (
      <div
        key={i}
        className="grid grid-cols-5 gap-4 py-4 px-6 border-b border-gray-100 dark:border-gray-700 last:border-b-0"
      >
        <div className="col-span-1 h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/4"></div>
        <div className="col-span-2 h-4 bg-gray-200 dark:bg-gray-700 rounded w-3/4"></div>
        <div className="col-span-1 h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
        <div className="col-span-1 h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/3 ml-auto"></div>
      </div>
    ))}
  </div>
);

const UserListPage = () => {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortConfig, setSortConfig] = useState({
    key: "name",
    direction: "ascending",
  });
  const [userToEdit, setUserToEdit] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await axios.get("/api/admins/getAllUsers", {
          withCredentials: true,
        });
        setUsers(res.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching users:", err);
        const errorMessage =
          err.response?.data?.message ||
          err.response?.data ||
          "Failed to fetch users. Please check server status.";
        setError(errorMessage);
        toast.error(errorMessage);
      } finally {
        setIsLoading(false);
      }
    };

    fetchUsers();
  }, []);

  const handleEditClick = (user) => setUserToEdit(user);
  const handleCloseModal = () => setUserToEdit(null);
  const handleUserUpdated = (updatedUser) => {
    setUsers((currentUsers) =>
      currentUsers.map((user) =>
        user._id === updatedUser._id ? updatedUser : user,
      ),
    );
  };

  const handleDelete = async (userId, userName) => {
    if (
      window.confirm(
        `Are you sure you want to delete the user: ${userName}? This action cannot be undone.`,
      )
    ) {
      try {
        await axios.delete(`/api/admins/users/${userId}`, {
          withCredentials: true,
        });
        toast.success(`User '${userName}' deleted successfully.`);
        setUsers((currentUsers) =>
          currentUsers.filter((user) => user._id !== userId),
        );
      } catch (err) {
        console.error("Error deleting user:", err);
        const errorMessage =
          err.response?.data?.msg || "Failed to delete user. Server error.";
        toast.error(errorMessage);
      }
    }
  };

  // Removed unused helper 'getTotalStaffCount' since it's not referenced in this file.
  const sortedUsers = React.useMemo(() => {
    let sortableItems = [...users];
    if (sortConfig.key !== null) {
      sortableItems.sort((a, b) => {
        const aValue = String(a[sortConfig.key] || "").toLowerCase();
        const bValue = String(b[sortConfig.key] || "").toLowerCase();
        if (aValue < bValue)
          return sortConfig.direction === "ascending" ? -1 : 1;
        if (aValue > bValue)
          return sortConfig.direction === "ascending" ? 1 : -1;
        return 0;
      });
    }
    return sortableItems;
  }, [users, sortConfig]);

  const requestSort = (key) => {
    let direction = "ascending";
    if (sortConfig.key === key && sortConfig.direction === "ascending") {
      direction = "descending";
    }
    setSortConfig({ key, direction });
  };

  const getSortIcon = (key) => {
    if (sortConfig.key !== key)
      return (
        <List className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity" />
      );
    return sortConfig.direction === "ascending" ? (
      <ChevronDown className="h-4 w-4 inline ml-1" />
    ) : (
      <ChevronUp className="h-4 w-4 inline ml-1" />
    );
  };

  const filteredUsers = sortedUsers.filter(
    (user) =>
      user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      formatRole(user.role).toLowerCase().includes(searchTerm.toLowerCase()),
  );

  if (error && !isLoading) {
    return (
      <div className="p-8 bg-red-50 dark:bg-red-950 rounded-xl shadow-2xl border-l-8 border-red-500 max-w-5xl mx-auto my-8">
        <h1 className="text-2xl font-bold text-red-700 dark:text-red-300 mb-4 flex items-center gap-3">
          <List className="w-7 h-7" /> Data Retrieval Error
        </h1>
        <p className="text-red-700 dark:text-red-300 font-medium">
          **Server Message:** {error}
        </p>
        <p className="text-red-500 dark:text-red-400 mt-2">
          Failed to fetch user data. Please ensure the backend service is
          running and accessible.
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 md:p-8 lg:p-10 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto">
        {/* --- HEADER & METRICS SECTION (unchanged) --- */}
        {/* ... keep your metric cards here exactly as before ... */}

        {/* Search / Filter */}
        <section className="my-6">
          <div className="relative max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400 dark:text-gray-500" />
            <input
              type="text"
              placeholder="Search by name, email or role..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border rounded-md bg-white dark:bg-gray-700 dark:text-white text-sm focus:outline-none focus:ring-2 focus:ring-red-500"
            />
          </div>
        </section>

        {/* --- MAIN TABLE --- */}
        <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-gray-700 border-b border-red-500 dark:border-red-700">
                <tr>
                  <th className="px-4 py-4 text-center text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    #
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider cursor-pointer group hover:bg-red-50 dark:hover:bg-gray-600 transition duration-150"
                    onClick={() => requestSort("name")}
                  >
                    <span className="flex items-center justify-start">
                      Name {getSortIcon("name")}
                    </span>
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider cursor-pointer group hover:bg-red-50 dark:hover:bg-gray-600 transition duration-150 hidden md:table-cell"
                    onClick={() => requestSort("email")}
                  >
                    <span className="flex items-center justify-start">
                      Email {getSortIcon("email")}
                    </span>
                  </th>
                  <th
                    className="px-6 py-4 text-left text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider cursor-pointer group hover:bg-red-50 dark:hover:bg-gray-600 transition duration-150"
                    onClick={() => requestSort("role")}
                  >
                    <span className="flex items-center justify-start">
                      Role {getSortIcon("role")}
                    </span>
                  </th>
                  <th className="px-6 py-4 text-center text-xs font-bold text-gray-600 dark:text-gray-300 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-gray-100 dark:divide-gray-700">
                {isLoading ? (
                  <tr>
                    <td colSpan="5">
                      <TableSkeleton />
                    </td>
                  </tr>
                ) : filteredUsers.length > 0 ? (
                  filteredUsers.map((user, index) => (
                    <tr
                      key={user._id}
                      className="hover:bg-red-50/50 dark:hover:bg-gray-700/70 transition duration-150"
                    >
                      <td className="px-4 py-4 whitespace-nowrap text-sm font-medium text-gray-500 dark:text-gray-400 text-center">
                        {index + 1}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-semibold text-gray-900 dark:text-white">
                        {user.name}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-400 hidden md:table-cell">
                        {user.email}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span
                          className={`px-3 py-1 inline-flex text-xs leading-5 font-bold rounded-full ${getRoleStyle(
                            user.role,
                          )}`}
                        >
                          {formatRole(user.role)}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-center text-sm font-medium">
                        {user.role === "admin" || user.role === "donor" ? (
                          <span className="text-gray-400 italic">
                            Restricted
                          </span>
                        ) : (
                          <div className="flex justify-center space-x-3">
                            <button
                              title="Edit User"
                              className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 transition duration-150 p-2 rounded-full hover:bg-red-100 dark:hover:bg-gray-700"
                              onClick={() => handleEditClick(user)}
                            >
                              <Edit className="w-5 h-5" />
                            </button>
                            <button
                              title="Delete User"
                              className="text-gray-500 hover:text-red-600 dark:text-gray-400 dark:hover:text-red-500 transition duration-150 p-2 rounded-full hover:bg-red-100 dark:hover:bg-gray-700"
                              onClick={() => handleDelete(user._id, user.name)}
                            >
                              <Trash2 className="w-5 h-5" />
                            </button>
                          </div>
                        )}
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td
                      colSpan="5"
                      className="px-6 py-10 text-center text-gray-500 dark:text-gray-400 text-lg"
                    >
                      {users.length > 0
                        ? "No users match your search criteria. Try a different search term."
                        : "No users found in the system. The database appears empty."}
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {userToEdit && (
        <UpdateUser
          user={userToEdit}
          onClose={handleCloseModal}
          onUserUpdated={handleUserUpdated}
        />
      )}
    </div>
  );
};

export default UserListPage;
