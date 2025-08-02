
import React from "react";
import { Navigate } from "react-router-dom";

const ProtectedRoute = ({ role, children }) => {
  const userRole = localStorage.getItem("role");
  if (userRole === role) return children;
  return <Navigate to="/login" />;
};

export default ProtectedRoute;
