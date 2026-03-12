import { useAuth } from "../../context/useAuth.js";
import { LogOut, LayoutDashboard, HeartHandshake } from "lucide-react"; // Heart icon for blood donation theme

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const userName = user?.userName || "User";
  const userRole = user?.role || "guest";
  const capitalizedRole = userRole.charAt(0).toUpperCase() + userRole.slice(1);

  return (
    <div className="font-inter min-h-screen bg-gradient-to-br from-red-50 via-white to-red-100 dark:from-gray-900 dark:via-gray-800 dark:to-red-900 transition-colors duration-500">
      {/* Floating Navigation Bar */}
      <nav
        className={`
          fixed top-4 left-1/2 transform -translate-x-1/2 z-50
          w-fit py-3 px-6
          bg-blue-700/90 backdrop-blur-lg text-white
          shadow-2xl shadow-red-900/40
          rounded-2xl border border-white/10
          transition-all duration-500 ease-out
          hover:scale-[1.02]
        `}
      >
        <div className="flex justify-between items-center space-x-12">
          {/* Dashboard Title */}
          <div className="flex items-center space-x-3">
            <LayoutDashboard className="w-6 h-6 text-yellow-300" />
            <h1 className="text-xl font-extrabold tracking-tight whitespace-nowrap">
              {capitalizedRole} Dashboard
            </h1>
          </div>

          {/* Right-side Content */}
          <div className="flex items-center space-x-6">
            <span className="text-sm font-medium hidden md:inline-block whitespace-nowrap">
              Welcome,{" "}
              <span className="font-bold text-yellow-300">{userName}</span>!
            </span>

            {/* Blood Donation Theme Icon */}
            <div className="hidden sm:flex items-center space-x-2 border-l border-white/20 pl-4">
              <HeartHandshake className="w-5 h-5 text-pink-300" />
              <span className="text-sm font-semibold text-pink-200">
                Donate Life
              </span>
            </div>

            {/* Logout Button */}
            <button
              onClick={logout}
              className={`
                flex items-center space-x-2
                bg-gradient-to-r from-red-600 to-red-500 hover:from-red-700 hover:to-red-600
                text-white font-medium py-2 px-3 rounded-xl
                transition-all duration-300 shadow-md hover:shadow-lg hover:scale-[1.05]
                whitespace-nowrap
              `}
              title="Logout"
            >
              <LogOut className="w-4 h-4" />
              <span className="hidden sm:inline">Logout</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-24 px-4 md:px-8">{children}</main>
    </div>
  );
};

export default DashboardLayout;
