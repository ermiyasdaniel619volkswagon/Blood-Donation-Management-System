import React, { useState, useEffect, useCallback } from "react";
import { AuthContext } from "./AuthContext";
import apiClient from "./apiClient";
import { useNavigate } from "react-router-dom";
import { toast } from "react-toastify";

export const AuthProvider = ({ children }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    isAuthenticated: !!localStorage.getItem("token"),
    role: localStorage.getItem("userRole") || null,
    userName: localStorage.getItem("userName") || null,
    isLoading: true,
  });

  useEffect(() => {
    const timer = setTimeout(() => {
      setUser((current) => ({ ...current, isLoading: false }));
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  const login = (token, role, userName) => {
    localStorage.setItem("token", token);
    localStorage.setItem("userRole", role);
    localStorage.setItem("userName", userName);
    setUser({
      isAuthenticated: true,
      role: role,
      userName: userName,
    });
  };

  // Centralized function for client-side state cleanup and redirection
  const performClientLogout = useCallback(() => {
    // 1. Clear all local state. This action triggers the 'storage' event in other tabs.
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    localStorage.removeItem("userName");

    // 2. Update React state
    setUser({
      isAuthenticated: false,
      userName: null,
      role: null,
      isLoading: false,
    });

    // 3. Navigate to the sign-in page if not already there
    if (window.location.pathname !== "/sign-in") {
      navigate("/sign-in");
    }
  }, [navigate]);

  // Cross-tab logout synchronization using the 'storage' event
  useEffect(() => {
    const handleStorageChange = (e) => {
      // Only trigger action if the 'token' key was cleared by another tab (e.newValue is null)
      if (e.key === "token" && e.newValue === null) {
        console.log("Logout detected in another tab. Forcing local cleanup.");
        // Force a local, client-side logout in this tab
        performClientLogout();
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, [performClientLogout]); // Run only once on mount unless performClientLogout changes

  // UPDATED LOGOUT FUNCTION to use the centralized cleanup
  const logout = async () => {
    try {
      // 1. Call the backend API: This clears the HTTP-only cookie.
      await apiClient.post("/logout");
      toast.success("Successfully logged out.", { toastId: "logout-success" });
    } catch (error) {
      console.error(
        "Backend Logout failed, forcing client-side logout:",
        error.response?.data?.msg || error.message,
      );
      toast.warning("Server error during logout. Logged out locally.", {
        toastId: "logout-warning",
      });
    }

    // 2. Perform the client-side state cleanup and trigger cross-tab sync
    performClientLogout();
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
