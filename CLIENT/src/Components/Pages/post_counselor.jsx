import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Menu,
  X,
  Home,
  MessageSquare,
  UserCheck,
  Settings,
  Heart,
} from "lucide-react";

import DashboardLayout from "./DashboardLayout";
import PostCounselorDashboardContent from "../Features/post_counselor/PostCounselorDashboardContent";
import PostCounselorProfile from "../Features/post_counselor/PostCounselorProfile";
import PostCounselorSettings from "../Features/post_counselor/PostCounselorSettings";
import FinalizedNotificationsList from "../Features/post_counselor/FinalizedNotificationsList";
// ==================== Sidebar Button ====================
const SidebarButton = ({ onClick, icon, label, isExpanded, isActive }) => {
  const base = `relative flex items-center h-12 w-full rounded-lg group font-medium text-white hover:bg-red-700/50 transition-all`;
  const active = isActive
    ? "bg-red-800/80 shadow-inner ring-2 ring-white/50"
    : "";
  const padding = isExpanded ? "px-5 justify-start" : "justify-center";

  return (
    <button
      onClick={onClick}
      className={`${base} ${active} ${padding}`}
      aria-label={label}
    >
      {isActive && isExpanded && (
        <span className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-8 bg-white rounded-r-full -translate-x-1" />
      )}
      <span className="flex-shrink-0">
        {React.cloneElement(icon, {
          className: `w-5 h-5 ${
            isActive ? "text-white" : "text-red-300 group-hover:text-white"
          }`,
        })}
      </span>
      {isExpanded && (
        <span className="ml-4 text-sm whitespace-nowrap">{label}</span>
      )}
      {!isExpanded && (
        <div className="absolute left-full ml-4 p-2 min-w-max bg-gray-900 text-white text-xs rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-10">
          {label}
        </div>
      )}
    </button>
  );
};

// ==================== Sidebar ====================
const Sidebar = ({ isOpen, onClose, isDesktop, children }) => (
  <>
    <aside
      className={`fixed inset-y-0 left-0 z-50 bg-gradient-to-br from-[#A51B27] to-red-900 text-white shadow-2xl transition-all duration-300 flex flex-col
        ${
          isDesktop
            ? isOpen
              ? "w-72"
              : "w-20"
            : isOpen
              ? "w-72"
              : "-translate-x-full"
        } h-full`}
    >
      <div className="p-6 space-y-8 flex-shrink-0">
        <div className="flex items-center justify-between">
          <h1
            className={`text-2xl font-black uppercase flex items-center ${
              isOpen ? "block" : "hidden"
            }`}
          >
            {/* <Heart className="h-7 w-7 mr-2 fill-white" /> */}
            POST-COUNSELOR
          </h1>
          {!isDesktop && (
            <button onClick={onClose} className="text-red-200 hover:text-white">
              <X className="w-6 h-6" />
            </button>
          )}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto space-y-4 px-4 pb-6">
        {children}
      </div>
    </aside>

    {/* Mobile Overlay */}
    {!isDesktop && isOpen && (
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black bg-opacity-60 z-40"
        aria-hidden="true"
      />
    )}
  </>
);

// ==================== Main Dashboard ====================
const PostCounselorDashboard = () => {
  const navigate = useNavigate();
  const [currentPage, setCurrentPage] = useState("/post_counselor/dashboard");
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isDesktop, setIsDesktop] = useState(window.innerWidth >= 1024);

  useEffect(() => {
    const handleResize = () => {
      const desktop = window.innerWidth >= 1024;
      setIsDesktop(desktop);
      setIsSidebarOpen(desktop);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const handleNavigate = (path) => {
    setCurrentPage(path);
    navigate(path);
    if (!isDesktop) setIsSidebarOpen(false);
  };

  const RenderPage = () => {
    switch (currentPage) {
      case "/post_counselor/dashboard":
      case "/post_counselor/notifications":
        return <PostCounselorDashboardContent />;
      case "/post_counselor/profile":
        return <PostCounselorProfile />;
      case "/post_counselor/finalized-notifications":
        return <FinalizedNotificationsList />;
      default:
        return <PostCounselorDashboardContent />;
    }
  };

  return (
    <div className="flex h-screen bg-gray-100 font-inter">
      <Sidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        isDesktop={isDesktop}
      >
        {/* <SidebarButton
          onClick={() => handleNavigate("/post_counselor/dashboard")}
          icon={<Home />}
          label="Dashboard"
          isExpanded={isSidebarOpen}
          isActive={currentPage === "/post_counselor/dashboard"}
        /> */}
        <SidebarButton
          onClick={() => handleNavigate("/post_counselor/notifications")}
          icon={<MessageSquare />}
          label="SMS Queue"
          isExpanded={isSidebarOpen}
          isActive={currentPage === "/post_counselor/notifications"}
        />
        <SidebarButton
          onClick={() => handleNavigate("/post_counselor/profile")}
          icon={<UserCheck />}
          label="My Profile"
          isExpanded={isSidebarOpen}
          isActive={currentPage === "/post_counselor/profile"}
        />
        <SidebarButton
          onClick={() =>
            handleNavigate("/post_counselor/finalized-notifications")
          }
          icon={<Settings />}
          label="Finalized Notifications"
          isExpanded={isSidebarOpen}
          isActive={currentPage === "/post_counselor/finalized-notifications"}
        />
      </Sidebar>

      {/* Mobile Header */}
      {!isDesktop && (
        <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-[#A51B27] to-red-800 text-white p-4 flex items-center z-50 shadow-lg">
          <button onClick={() => setIsSidebarOpen(true)} className="mr-4">
            <Menu className="w-8 h-8" />
          </button>
          <h1 className="text-xl font-bold">Post-Counselor Panel</h1>
        </header>
      )}

      <main
        className={`flex-1 overflow-y-auto transition-all duration-300 p-8 ${
          isDesktop ? (isSidebarOpen ? "ml-72" : "ml-20") : "pt-20"
        }`}
      >
        <div className="max-w-7xl mx-auto">{RenderPage()}</div>
      </main>
    </div>
  );
};

// ==================== Export with Layout ====================
export default function WrappedPostCounselorDashboard(props) {
  return (
    <DashboardLayout>
      <PostCounselorDashboard {...props} />
    </DashboardLayout>
  );
}
